# GCP DevOps Engineer - Approfondissement (théorie et compétences)

À lire **après** le [cours](README.md). Ce document descend d'un niveau : mécanismes internes, calculs, configurations concrètes.
Chaque section se termine par **"Savoir-faire"** : ce que vous devez être capable de faire sans aide.

## Sommaire
1. [IAM : évaluation des droits et identités](#1-iam--évaluation-des-droits-et-identités)
2. [Cloud Build en profondeur](#2-cloud-build-en-profondeur)
3. [Cloud Deploy et livraison progressive](#3-cloud-deploy-et-livraison-progressive)
4. [GKE pour un DevOps](#4-gke-pour-un-devops)
5. [Mathématiques des SLO](#5-mathématiques-des-slo)
6. [Monitoring et logging : mécanismes](#6-monitoring-et-logging--mécanismes)
7. [Fiabilité : pannes en cascade et capacité](#7-fiabilité--pannes-en-cascade-et-capacité)
8. [Réseau, load balancers et performance](#8-réseau-load-balancers-et-performance)
9. [Terraform pour cette certification](#9-terraform-pour-cette-certification)
10. [Études de cas type examen](#10-études-de-cas-type-examen)

---

## 1. IAM : évaluation des droits et identités

### 1.1 Ordre d'évaluation d'une requête

```
Requete (principal, permission, ressource)
   |
   1. Principal Access Boundary (PAB)  -> la ressource est-elle dans le perimetre du principal ?
   2. Deny policies (heritees)         -> un DENY applicable ? => REFUSE (prioritaire)
   3. Allow policies (heritees, union) -> une liaison accorde-t-elle la permission (conditions evaluees) ? => AUTORISE
   4. Sinon                             => REFUSE (implicite)
```

Points clés :
- Les **allow** s'**additionnent** le long de la hiérarchie (org + dossier + projet + ressource) : on ne peut **pas retirer** par un allow plus bas un droit accordé plus haut. Pour retirer : **deny policy** ou ne pas l'accorder en haut.
- Les **deny** l'emportent toujours sur les allow.
- **IAM Conditions** : expressions CEL (ex. `request.time < timestamp("2026-12-31T00:00:00Z")`, `resource.name.startsWith("projects/_/buckets/dev-")`, `resource.matchTag(...)`).
- **Org Policy** n'est PAS de l'IAM : elle contraint **ce qui peut être configuré**. Les listes (allowed/denied values) **héritent** avec option `inheritFromParent`/`merge`, les booléennes se **remplacent** ou se fusionnent selon la règle.

### 1.2 Les types de comptes de service

| Type | Créé par | Usage |
|------|----------|-------|
| **Géré par l'utilisateur** | Vous | Vos workloads/pipelines |
| **Par défaut** (Compute/App Engine) | Google à l'activation de l'API | **À éviter** (rôle Editor historique) ; désactiver l'octroi automatique par Org Policy |
| **Agents de service** (service agents) | Google | Permettent à un service Google d'agir dans votre projet (ex. Cloud Build SA, `service-PROJECTNUM@gcp-sa-...`) : **ne pas modifier à la légère** |

### 1.3 Impersonation et chaînes de délégation

- `roles/iam.serviceAccountTokenCreator` : permet de **générer des jetons** pour un SA (impersonation). Plus puissant qu'il n'y paraît : équivaut à "être" ce SA.
- `roles/iam.serviceAccountUser` : permet d'**attacher** le SA à une ressource (VM, Cloud Run, build) => agir **indirectement** avec ses droits.
- **Délégation** : A impersonne B qui impersonne C (`--impersonate-service-account=B,C`) ; utile pour des séparations strictes.
- **Jetons de courte durée** (1 h par défaut, max 12 h avec politique) plutôt que des clés.

### 1.4 Workload Identity Federation (WIF) : mécanique

```
GitHub (OIDC token, sub=repo:org/app:ref:refs/heads/main)
     |  1. echange STS
     v
Workload Identity Pool + Provider  (attribute_mapping + attribute_condition)
     |  2. jeton federe -> "principal://..." / "principalSet://..."
     v
roles/iam.workloadIdentityUser sur le SA cible  -> 3. generateAccessToken (jeton SA court)
```

- **attribute_condition** (CEL) est le filtre de sécurité : sans lui, tout dépôt du même fournisseur OIDC pourrait s'authentifier.
- On peut accorder des rôles **directement au principal fédéré** (principalSet) sans passer par un SA pour les services qui le supportent.
- **WIF for GKE (Workload Identity)** : `pod KSA` -> identité `principal://iam.googleapis.com/projects/NUM/locations/global/workloadIdentityPools/PROJECT.svc.id.goog/subject/ns/NAMESPACE/sa/KSA` ; à préférer à l'annotation KSA->GSA historique quand possible.

**Savoir-faire** : écrire un `attribute_condition` limitant à un dépôt **et** une branche ; expliquer pourquoi `serviceAccountUser` != `tokenCreator` ; diagnostiquer un `PERMISSION_DENIED` avec **Policy Troubleshooter** et les **audit logs**.

---

## 2. Cloud Build en profondeur

### 2.1 Fonctionnement

- Chaque build s'exécute sur une **VM éphémère** ; chaque étape = un conteneur ; le répertoire `/workspace` est **partagé** entre étapes (c'est le seul lien de données entre étapes, avec les volumes).
- Les étapes **séquentielles par défaut** ; `waitFor` crée un DAG ; `waitFor: ['-']` = démarrer immédiatement.
- Une étape en échec **arrête** le build (sauf `allowFailure: true` / `allowExitCodes`).

```yaml
steps:
  - id: deps                        # etapes paralleles
    name: node:20
    entrypoint: npm
    args: ['ci']
    waitFor: ['-']
  - id: lint
    name: node:20
    entrypoint: npm
    args: ['run', 'lint']
    waitFor: ['deps']
  - id: unit
    name: node:20
    entrypoint: npm
    args: ['test']
    waitFor: ['deps']
  - id: image
    name: gcr.io/kaniko-project/executor
    args: ['--destination=${_REGION}-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA', '--cache=true']
    waitFor: ['lint', 'unit']       # attend les DEUX
availableSecrets:
  secretManager:
    - versionName: projects/$PROJECT_ID/secrets/npm-token/versions/latest
      env: NPM_TOKEN
substitutions:
  _REGION: europe-west1
options:
  machineType: E2_HIGHCPU_8
  logging: CLOUD_LOGGING_ONLY
  substitutionOption: ALLOW_LOOSE
timeout: 1800s
```

### 2.2 Sécurité et réseau

| Sujet | À savoir |
|-------|----------|
| **Compte de service du build** | Utiliser un SA **spécifié** (`serviceAccount:` dans le build/trigger) avec droits minimaux ; par défaut un SA historique (évolution des comptes par défaut : vérifier la doc) |
| **Private pool** | Workers dans un VPC Google peerable à votre VPC : accès à ressources privées, **egress contrôlable**, taille de machine configurable ; **pas** d'IP publique fixe par défaut (utiliser Cloud NAT pour une IP stable) |
| **VPC Service Controls** | Cloud Build peut être placé dans un périmètre ; private pools recommandés |
| **Secrets** | `availableSecrets` -> **variables d'env** par étape ; jamais en substitution |
| **Provenance SLSA** | Cloud Build génère une provenance signée des images (attestation) ; vérifiable par Binary Authorization |
| **Approbation de build** | `--require-approval` sur le trigger (pour apply, deploy prod) |
| **Pull Requests externes** | Contrôle de commentaire (`/gcbrun`) pour éviter l'exécution de code non revu avec des droits élevés |
| **Logs** | `CLOUD_LOGGING_ONLY`, bucket de logs dédié (nécessaire avec SA spécifié) |

### 2.3 Performance du build

- **Cache de couches** : Kaniko (`--cache=true`, `--cache-ttl`) ou `docker build --cache-from` (pull de l'image précédente).
- **Cache de dépendances** : bucket Cloud Storage restauré/sauvegardé via étapes (gsutil) ou volumes ; ou images de base contenant les deps.
- **Machine** : `E2_HIGHCPU_8/32`, `N1_HIGHCPU_32` ; plus de CPU accélère builds parallèles ; le coût est à la minute.
- **Éviter** les `pull` inutiles ; images d'étapes **épinglées par digest**.

### 2.4 Cloud Build + gouvernance

- **Triggers** : déclarés en Terraform (`google_cloudbuild_trigger`) ; filtres `included_files` pour ne builder que ce qui change (monorepo).
- **Notifications** : Pub/Sub topic `cloud-builds` -> Slack / Cloud Function / alerte d'échec.
- **Builds approuvés** et **séparation des SA** : SA "build" (écrit Artifact Registry) != SA "deploy" (déploie).

**Savoir-faire** : écrire un `cloudbuild.yaml` avec parallélisme + secret + cache ; choisir entre pool par défaut et private pool ; expliquer comment empêcher qu'une PR d'un fork exfiltre un secret.

---

## 3. Cloud Deploy et livraison progressive

### 3.1 Cycle de vie

```
Release (immuable, images + manifestes RENDUS par Skaffold)
  -> Rollout #1 vers target dev   (auto)
  -> Promotion -> Rollout vers staging (verification post-deploy)
  -> Promotion -> [approbation requise] -> Rollout prod (canary 10% -> 50% -> 100%)
```

- Un **release** = rendu (render) des manifestes **une seule fois** : tous les environnements déploient **les mêmes artefacts** (la différence vient des **profils** Skaffold/Kustomize), ce qui garantit "build once, deploy many".
- **Rollback** = nouveau rollout d'un **release précédent** (immuable) ; plus fiable qu'un `kubectl rollout undo` car il repasse par le pipeline et conserve l'historique.
- **Verify** : job (conteneur) après le déploiement ; échec => rollout en échec (et éventuel rollback via automation).
- **Deploy hooks** : jobs avant/après déploiement (migrations de BDD, notifications).
- **Automations** : `PromoteRelease` (auto-promotion après N minutes), `AdvanceRollout`, `RepairRollout` (retry/rollback sur échec).
- **Deploy policies** : fenêtres de maintenance (pas de déploiement le vendredi soir), restrictions.
- **IAM** : `clouddeploy.releaser`, `clouddeploy.approver` (séparer qui crée/qui approuve), `execution service account` par target.

### 3.2 Canary : ce que fait Cloud Deploy

- **Cloud Run** : répartit le trafic entre révisions (`automaticTrafficControl: true`), phases `percentages: [10, 50]` puis stable.
- **GKE** : via service mesh/Gateway API (traffic splitting) ou **ajustement de replicas** (canary "naïf" : proportion de pods).
- Chaque phase peut avoir `verify: true`.

### 3.3 Décider : quelle stratégie ?

| Question | Réponse |
|----------|---------|
| Rollback **instantané** exigé ? | Blue/green (ou révision précédente Cloud Run) |
| Budget **infra limité** ? | Rolling / canary (pas de doublement) |
| Exposer à **peu d'utilisateurs d'abord** ? | Canary |
| Migration de schéma **incompatible** ? | Découper : expand/contract (changements rétrocompatibles), puis blue/green ; la BDD est le vrai point dur |
| Tester sans impact utilisateur ? | Shadow traffic (mirroring) |

**Expand/contract** : (1) ajouter la nouvelle colonne/table sans casser l'ancien code, (2) déployer le code qui écrit les deux, (3) migrer les données, (4) déployer le code qui lit le nouveau, (5) supprimer l'ancien. Chaque étape est compatible avec N-1 -> rollback sûr.

**Savoir-faire** : écrire un pipeline Cloud Deploy 3 étapes avec approbation prod et canary Cloud Run ; expliquer pourquoi un rollback d'application n'annule pas une migration destructive.

---

## 4. GKE pour un DevOps

### 4.1 Composants à connaître

| Notion | Détail |
|--------|--------|
| **Standard vs Autopilot** | Standard : vous gérez les node pools ; Autopilot : Google gère nœuds, facturation par ressources de pod, durcissement par défaut |
| **Zonal vs régional** | Régional = control plane et nœuds répartis sur 3 zones (HA) |
| **Release channels** | Rapid / Regular / Stable / Extended : mises à jour automatiques du cluster |
| **Maintenance windows / exclusions** | Contrôler quand les mises à jour automatiques ont lieu |
| **Private cluster** | Nœuds sans IP publique ; control plane via endpoint privé/authorized networks |
| **Workload Identity** | Identité GCP par pod, sans clé |
| **Network Policy / Dataplane V2** | Isolation réseau entre pods |
| **Binary Authorization** | Contrôle d'admission des images |
| **Config Sync / Policy Controller** | GitOps + OPA Gatekeeper |

### 4.2 Déploiements sans interruption

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: api }
spec:
  replicas: 6
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%          # pods supplementaires pendant la maj
      maxUnavailable: 0      # jamais moins de 6 pods Ready -> zero downtime
  template:
    spec:
      containers:
        - name: api
          image: europe-west1-docker.pkg.dev/prj/apps/api:1.4.2
          resources:
            requests: { cpu: 250m, memory: 256Mi }   # base du scheduling ET de l'HPA
            limits:   { memory: 256Mi }              # limite memoire = requests (evite OOM surprise)
          readinessProbe:                             # le pod n'RECOIT du trafic que s'il est Ready
            httpGet: { path: /healthz/ready, port: 8080 }
            periodSeconds: 5
          livenessProbe:                              # redemarre le conteneur s'il est bloque
            httpGet: { path: /healthz/live, port: 8080 }
            initialDelaySeconds: 20
          startupProbe:                               # laisse le temps de demarrer
            httpGet: { path: /healthz/live, port: 8080 }
            failureThreshold: 30
            periodSeconds: 2
      terminationGracePeriodSeconds: 30
      topologySpreadConstraints:                      # repartit sur les zones
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: ScheduleAnyway
          labelSelector: { matchLabels: { app: api } }
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata: { name: api }
spec:
  minAvailable: 4                                      # protege lors des drains/upgrades de noeuds
  selector: { matchLabels: { app: api } }
```

Comprendre :
- **readiness** != **liveness** : readiness = "puis-je recevoir du trafic ?" (retiré du Service) ; liveness = "dois-je être redémarré ?" (une liveness trop agressive cause des **boucles de redémarrage**).
- **PDB** protège contre les interruptions **volontaires** (drain, upgrade), pas contre une panne de nœud.
- **Requests** déterminent le **scheduling**, l'**HPA** et les **QoS classes** (Guaranteed / Burstable / BestEffort ; ordre d'éviction : BestEffort d'abord).
- Pods tués par OOM : `limits.memory` dépassé -> `OOMKilled` (exit 137).

### 4.3 Autoscaling : formules

**HPA** : `replicas = ceil( replicasActuels x (metriqueActuelle / cible) )`
Exemple : 4 pods, CPU moyen 90 %, cible 60 % => `ceil(4 x 90/60) = 6`.
- La métrique CPU est en **% des requests** (donc requests irréalistes = HPA inefficace).
- **Cluster Autoscaler** réagit aux pods **Pending** par manque de ressources et réduit quand les nœuds sont sous-utilisés (et si les pods peuvent migrer ; PDB/annotations `safe-to-evict`).
- **VPA** ajuste requests/limits (mode `Off` = recommandations seulement) ; **ne pas** combiner VPA et HPA sur la même métrique CPU/mémoire.
- **Autopilot** : pas de gestion de nœuds ; HPA/VPA restent utiles.

### 4.4 Diagnostic rapide

| Symptôme | Commande / piste |
|----------|------------------|
| `Pending` | `kubectl describe pod` : insuffisance de ressources, taints, PVC, quotas |
| `CrashLoopBackOff` | `kubectl logs --previous`, probes trop strictes, config manquante |
| `ImagePullBackOff` | Droits Artifact Registry (SA des nœuds), nom/tag de l'image |
| `OOMKilled` | Augmenter la mémoire / corriger la fuite (Profiler) |
| Service injoignable | Selector/labels, readiness, NetworkPolicy, firewall, NEG/health check du LB |
| Mise à jour bloquée | `kubectl rollout status`, readiness qui échoue, `maxUnavailable` |

**Savoir-faire** : écrire un Deployment zéro-downtime avec probes, PDB, requests/limits ; calculer un HPA ; diagnostiquer un pod Pending/OOMKilled.

---

## 5. Mathématiques des SLO

### 5.1 Définitions chiffrées

- **SLI** (ratio) = bons événements / événements valides.
- **Error budget** = `1 - SLO`, exprimé en **événements** (requêtes) ou en **temps**.
- **Burn rate** = `taux d'erreur observe / (1 - SLO)`. Burn rate **1** = vous consommez exactement le budget sur la fenêtre ; **10** = vous l'épuisez 10 fois plus vite.

### 5.2 Exemple complet

SLO : **99,9 %** de requêtes réussies sur **30 jours**. Trafic : 10 000 000 requêtes / 30 jours.
- Budget en requêtes : `0,001 x 10 000 000 = 10 000` requêtes en erreur autorisées.
- Budget en temps (pour un service 100 % indisponible) : 43,2 min.
- Incident : pendant 1 h, 5 % des requêtes échouent => taux d'erreur 5 % => burn rate = `0,05 / 0,001 = 50`. À ce rythme le budget est épuisé en `30 jours / 50 = 14,4 heures`.
- Budget consommé pendant cette heure : `burn x duree / fenetre = 50 x 1 h / 720 h = 6,9 %`.

**Seuils d'alerte multi-fenêtres** (budget consommé -> burn rate = `% budget x fenetre / duree`) :

| % du budget en... | Burn rate | Fenêtre longue / courte |
|-------------------|-----------|-------------------------|
| 2 % en 1 h | `0,02 x 720 / 1 = 14,4` | 1 h / 5 min |
| 5 % en 6 h | `0,05 x 720 / 6 = 6` | 6 h / 30 min |
| 10 % en 3 j | `0,10 x 720 / 72 = 1` | 3 j / 6 h |

**Savoir-faire** : retrouver ces nombres par calcul ; convertir un SLO en minutes/requêtes ; justifier "page" vs "ticket".

### 5.3 SLO composés et dépendances

- Service dépendant de N composants **en série** : disponibilité maximale ~ **produit** des disponibilités. 3 dépendances à 99,9 % => `0,999^3 = 99,7 %` : votre SLO de 99,9 % est **impossible** sans redondance/dégradation.
- **Redondance en parallèle** : `1 - (1-A)(1-B)`.
- Une **dégradation gracieuse** (cache, mode lecture seule) permet un SLO supérieur à celui de la dépendance la plus faible.

### 5.4 Fenêtres et choix

| Fenêtre | Avantages | Inconvénients |
|---------|-----------|---------------|
| **Glissante** (rolling 28/30 jours) | Reflète l'expérience récente, pas de "reset" | Moins alignée avec les rapports mensuels |
| **Calendaire** (mois) | Alignée avec les contrats/SLA | Le budget se "réinitialise" -> comportement opportuniste en fin de mois |

SLI **par requête** (request-based) vs **par fenêtre** (window-based : "% de minutes bonnes") : le premier est plus précis ; le second plus simple à expliquer.

### 5.5 Choisir un seuil de latence

SLO de latence : `95 % des requetes < 300 ms` ET `99 % < 1 s` (plusieurs paliers). Mesurer en **distribution** (histogramme/percentiles), jamais en moyenne.

---

## 6. Monitoring et logging : mécanismes

### 6.1 Métriques

| Notion | Détail |
|--------|--------|
| **Kinds** | `GAUGE` (valeur instantanée), `DELTA` (variation sur l'intervalle), `CUMULATIVE` (compteur croissant) |
| **Types de valeur** | INT64, DOUBLE, BOOL, STRING, **DISTRIBUTION** |
| **Alignement** | `alignment_period` + `per_series_aligner` (ex. `ALIGN_RATE` convertit un cumulatif en taux) |
| **Réduction** | `cross_series_reducer` + `group_by_fields` (agréger plusieurs séries) |
| **Cardinalité** | Chaque combinaison de labels = une série : **éviter** les labels à forte cardinalité (id utilisateur) -> coût et lenteur |

### 6.2 Alertes : comportement

- Condition **seuil**, **absence de données** (`condition_absent`), **taux de croissance**, **prévision** (forecast), **SLO burn rate**, **log match** (alerte sur un motif de log).
- **Duration** : la condition doit être vraie pendant X minutes -> réduit les faux positifs mais **retarde** la détection.
- **Incidents** : ouverture automatique ; **auto-close** après une période sans violation ; **notification rate limit** (log-match) ; regroupement.
- **Canaux** : email, SMS, Slack, PagerDuty, Pub/Sub (-> automatisation : Cloud Function de remédiation), webhook.
- Chaque alerte doit avoir une **documentation** (runbook) et une **sévérité**.

### 6.3 Cloud Logging : architecture détaillée

- Chaque entrée traverse le **Log Router** : évaluée contre **tous les sinks** (plusieurs destinations possibles) ; `_Required` et `_Default` sont des sinks par défaut.
- **Exclusions** s'appliquent **par sink** ; une entrée exclue de `_Default` peut quand même être routée vers un autre sink.
- **Log buckets** : région, rétention, CMEK, **Log Analytics** (SQL) possible ; **log views** : accès par sous-ensemble (par équipe) sans copier les données.
- **Sinks agrégés** (org/dossier) avec `--include-children`, `unique-writer-identity`, **droits d'écriture sur la destination** (erreur classique : sink qui n'exporte rien car le writer n'a pas le rôle).
- **Log-based metrics** : **counter** (nombre de matches) ou **distribution** (extraire une valeur numérique par regex/champ) + **labels extraits** ; ne rétroagissent pas sur les logs déjà passés (s'appliquent aux nouveaux).
- **Audit logs** : `protoPayload.methodName`, `authenticationInfo.principalEmail`, `resourceName` ; Data Access désactivé par défaut sauf BigQuery (activable par service, avec exemptions de principaux).
- **Coûts** : ingestion au-delà du quota gratuit ; `_Required` gratuit ; exclusions et sampling réduisent la facture.

### 6.4 Prometheus et OpenTelemetry

- **Managed Service for Prometheus** : collecteurs managés par nœud (`PodMonitoring`), stockage Monarch, **PromQL** ; compatible Grafana (via frontend).
- **OpenTelemetry** : standard d'instrumentation (traces, métriques, logs) ; **Collector** exporte vers Cloud Trace/Monitoring/Logging.
- Pour le tracing : **propagation de contexte** (W3C `traceparent`) entre services ; **échantillonnage** (head/tail) pour maîtriser le coût.

**Savoir-faire** : créer une métrique basée sur les logs avec label, une alerte dessus et un runbook ; expliquer pourquoi un sink n'exporte rien (droits du writer) ; choisir entre Log Analytics et export BigQuery.

---

## 7. Fiabilité : pannes en cascade et capacité

### 7.1 Pannes en cascade

Mécanisme : un composant saturé -> latences -> **retries** des clients -> charge **amplifiée** -> effondrement.
Défenses :
- **Retries limités** : backoff exponentiel + **jitter** + **retry budget** (ex. max 10 % de trafic supplémentaire) ; ne retenter que les erreurs **idempotentes/transitoires**.
- **Timeouts** adaptés et propagation de **deadlines** (ne pas continuer un travail dont le client est parti).
- **Load shedding** : rejeter proprement (503/429) au-delà de la capacité ; priorités (critique vs best-effort).
- **Circuit breaker**, **bulkheads** (pools de ressources isolés par dépendance).
- **Graceful dégradation** : cache, contenu réduit, mode lecture seule.
- **Quotas par client**, **rate limiting**.

### 7.2 Capacité et charge

- **N+2** : prévoir de quoi absorber la perte d'une zone **pendant** une maintenance.
- Tests de charge : mesurer le **point de saturation**, valider l'autoscaling (temps de réaction vs vitesse de montée de charge).
- **Quotas** (CPU, IP, API) : alerter à 80 %, demander les hausses à l'avance ; les pics prédictibles (soldes) -> **pré-chauffer** (min instances/replicas).
- **Cold starts** : `min-instances` (Cloud Run), pods warm.

### 7.3 Gestion d'incident : détails

| Notion | Détail |
|--------|--------|
| **Sévérité** | SEV1 (indisponibilité majeure/perte de données), SEV2 (dégradation significative), SEV3 (impact mineur) : définit qui est réveillé, délai de communication |
| **Déclaration** | Déclarer **tôt** ; mieux vaut sur-déclarer et clore |
| **Canal unique** + document d'incident | Journal horodaté des actions |
| **Escalade** | Quand ? (pas de progrès en X min, impact > Y) |
| **Passation (handoff)** | Explicite ("tu es maintenant IC") |
| **Mitigation** | Rollback, bascule de trafic, désactivation de feature flag, ajout de capacité, blocage d'un client abusif |
| **Fin** | Impact résolu -> fermeture ; postmortem planifié |

**Contenu d'un postmortem** : résumé ; impact (utilisateurs, durée, budget consommé) ; **chronologie** ; **cause racine et facteurs** ; détection (qu'est-ce qui l'a détecté ? délai ?) ; ce qui a bien/mal marché ; **actions** (prévenir / détecter / atténuer) avec **responsable + date + priorité** ; leçons.

### 7.4 Releases et fiabilité

- **Freeze** temporaire (périodes critiques) vs error budget policy (freeze **conditionnel**).
- **Canary analysis** : comparer les SLI du canary et de la base ; seuils ; **rollback automatique**.
- **Feature flags** : désactivation instantanée sans déploiement ; dette à gérer (nettoyage).
- **Dark launch** : activer en production **sans exposer** (shadow).

**Savoir-faire** : proposer un plan anti-cascade pour un service qui s'effondre sous retry ; rédiger les actions d'un postmortem ; définir une error budget policy en 5 lignes.

---

## 8. Réseau, load balancers et performance

### 8.1 Choisir le load balancer

| Besoin | LB |
|--------|----|
| HTTP(S) global, CDN, Cloud Armor, anycast | **Global external Application LB** |
| HTTP(S) régional (résidence/coût) | Régional external Application LB |
| HTTP(S) interne (microservices) | Internal Application LB |
| TCP/SSL global | External proxy Network LB |
| TCP/UDP passthrough, IP source préservée, très bas niveau | External passthrough Network LB |
| TCP/UDP interne | Internal passthrough Network LB |

- **Backends** : MIG, **NEG** (zonal/serverless/internet), buckets (CDN).
- **Health checks** : protocole/port/chemin ; ajuster `check-interval`, `unhealthy-threshold`, `timeout` ; **firewall** doit autoriser les plages de health check Google (`130.211.0.0/22`, `35.191.0.0/16`).
- **Connection draining** (délai de grâce à la suppression de backend) ; **timeout** du backend adapté aux requêtes longues.
- **Cloud Armor** : WAF/DDoS, règles, rate limiting.
- **Premium vs Standard tier** : Premium = backbone Google, LB global ; Standard = Internet public, régional.

### 8.2 Cloud Run : paramètres de performance

| Paramètre | Effet |
|-----------|-------|
| `concurrency` | Requêtes simultanées par instance (défaut 80) : monter si le code est asynchrone/léger |
| `min-instances` | Évite les cold starts (coût) |
| `max-instances` | Protège les backends (BDD) et le budget |
| `cpu-boost`, `cpu always allocated` | Démarrage plus rapide / traitements d'arrière-plan |
| `timeout` | Durée max d'une requête |
| **Exécution environment** gen1/gen2 | gen2 : compatibilité Linux complète, réseau |

### 8.3 Optimisation de coût (dans un cadre DevOps)

- **Recommender** : right-sizing VM, IAM, disques inactifs, IP non utilisées.
- **CUD** (engagement) pour la base stable ; **Spot** pour tolérant ; **arrêt planifié** pour dev/test.
- **Labels + export BigQuery** de la facturation => FinOps (coût par équipe/service).
- Logs : **exclusions**, rétention adaptée ; Artifact Registry : **cleanup policies**.

---

## 9. Terraform pour cette certification

L'examen ne demande pas d'écrire du HCL, mais les scénarios supposent de savoir **gérer l'organisation en code**. Le [cours Terraform](../terraform/README.md) et le lab 4 couvrent :
- État distant GCS, impersonation, WIF pour la CI.
- `google_project_iam_member` vs `binding` vs `policy`.
- Org policies, sinks, alertes, Cloud Run avec `ignore_changes`.
- Pipeline Terraform dans Cloud Build (SA dédié, approbation).

**Réponses-types à connaître** :
| Question | Réponse |
|----------|---------|
| Où stocker l'état ? | Bucket GCS, versioning, accès restreint |
| Comment la CI s'authentifie ? | WIF (externe) / SA attaché (Cloud Build) |
| Comment éviter la dérive ? | Org Policy + IAM strict + plan planifié |
| Création de projets standardisés ? | Project factory (module) |

---

## 10. Études de cas type examen

### Cas 1 - "Fintech Orion"
**Contexte** : Orion exploite une API de paiement sur GKE régional. SLA client 99,9 %. Déploiements 3 fois/semaine. Incidents récents : 2 régressions en production détectées par des clients. L'équipe supervise le CPU des nœuds. Les logs d'audit ne sont conservés que 30 jours et la conformité exige 7 ans.

**Questions**
1. Quel SLO proposer ? *Réponse : SLO interne de 99,95 % de requêtes de paiement réussies (< SLA 99,9 %), plus un SLO de latence p99.*
2. Comment détecter les régressions avant les clients ? *Canary via Cloud Deploy avec vérification + alerte de burn rate ; rollback automatique.*
3. Comment remplacer l'alerte CPU ? *Alertes sur symptômes : burn rate multi-fenêtres sur le SLI de requêtes ; CPU en dashboard.*
4. Audit 7 ans ? *Sink agrégé org -> bucket Cloud Storage avec retention policy verrouillée ; ou log bucket à rétention personnalisée ; Data Access logs activés sur les services concernés.*
5. Pas de clés SA : *WIF pour la CI, Workload Identity pour les pods, Org Policy `disableServiceAccountKeyCreation`.*

### Cas 2 - "Retail Atlas"
**Contexte** : pipeline Jenkins auto-hébergé, builds de 40 min, images sur Docker Hub (rate limits), déploiement manuel via `kubectl`, secrets dans des variables de pipeline.

**Plan de migration attendu** : Cloud Build (cache Kaniko, parallélisme) ; **Artifact Registry** avec dépôt **remote** pour Docker Hub (fiabilité, pas de rate limit) ; **Cloud Deploy** (dev -> staging -> prod avec approbation) ; secrets dans **Secret Manager** ; Binary Authorization (images signées) ; Terraform pour tout l'amorçage.

### Cas 3 - "Media Helios" (incident)
**Contexte** : pic de trafic ; un service de recommandation lent fait monter la latence du front ; les clients du front réessaient ; la BDD sature ; le site tombe.

**Analyse** : panne en **cascade** par retry storm. Mitigation immédiate : **shed load** (désactiver les recommandations via feature flag / dégradation gracieuse), augmenter la capacité, limiter les retries. Action durable : retries avec backoff + jitter + budget, timeouts/deadlines, circuit breaker sur le service de recommandation, **tests de charge** et capacity planning, postmortem sans blâme avec actions suivies.
