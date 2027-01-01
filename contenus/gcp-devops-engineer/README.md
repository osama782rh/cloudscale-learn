# Cours - Google Cloud Professional Cloud DevOps Engineer

> Parcours : ce cours -> [questions.md](questions.md) -> [approfondissement.md](approfondissement.md) -> [questions-avancees.md](questions-avancees.md).
> Terraform (outil d'IaC du parcours) : [../terraform/README.md](../terraform/README.md), lab 4.

## Table des matières

1. [Présentation de l'examen](#1-présentation-de-lexamen)
2. [Domaine 1 - Bootstrapping de l'organisation](#2-domaine-1---bootstrapping-de-lorganisation-18-)
3. [Domaine 2 - CI/CD](#3-domaine-2---pipelines-cicd-30-)
4. [Domaine 3 - SRE](#4-domaine-3---pratiques-sre-18-)
5. [Domaine 4 - Observabilité](#5-domaine-4---observabilité-22-)
6. [Domaine 5 - Performance et coût](#6-domaine-5---performance-et-coût-12-)
7. [Aide-mémoire gcloud et exemples](#7-aide-mémoire)
8. [Pièges classiques et conseils](#8-pièges-classiques-et-conseils)

---

## 1. Présentation de l'examen

Cet examen valide la capacité à **construire des pipelines de livraison, opérer des services de manière fiable (SRE) et les superviser** sur Google Cloud.

État d'esprit attendu : *"Comment livrer vite **et** de manière fiable, en mesurant la fiabilité avec des SLO, et en automatisant tout ce qui est répétitif ?"*

Le vocabulaire **SRE de Google** (SLI, SLO, error budget, toil, postmortem sans blâme) est au cœur de l'examen. Les réponses qui suivent la philosophie SRE de Google sont presque toujours les bonnes.

### Ce que le guide du 23 novembre 2026 ajoute

Les pourcentages de ce cours suivent le [guide officiel](https://services.google.com/fh/files/misc/112326_professional_cloud_devops_engineer_exam_guide_english.pdf) en vigueur depuis cette date. Il ajoute surtout les agents IA, le machine learning et le coût des modèles :

| Sujet | À retenir | Dom. |
|-------|-----------|------|
| [Gemini Cloud Assist](https://docs.cloud.google.com/cloud-assist/overview) | Assistant IA intégré à Google Cloud : conception, commandes, recherche de cause. On vérifie toujours sa réponse. | 1 et 4 |
| [Serveurs MCP](https://docs.cloud.google.com/mcp/overview) | Protocole qui relie une application IA à des outils. L'appel exige `roles/mcp.toolUser` **et** les droits sur la ressource. | 1 |
| [GKE Agent Sandbox](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/machine-learning/agent-sandbox) | Isole du noyau (gVisor ou micro-VM) le code écrit par une IA. | 1 |
| [Application Design Center](https://docs.cloud.google.com/application-design-center/docs/overview) | Catalogue de modèles d'application approuvés, déployés en libre-service. | 1 |
| [Provisioned Throughput](https://docs.cloud.google.com/gemini/platform/models/consumption-options/provisioned-throughput) | Débit réservé sur un modèle, à prix fixe. Par défaut, le surplus est facturé à l'usage. | 1 et 5 |
| [CI/CD pour le ML](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) | On teste aussi les données et les modèles. CT = réentraînement automatique. | 2 |
| [Parameter Manager](https://docs.cloud.google.com/secret-manager/parameter-manager/docs/overview) | Configuration en YAML, JSON ou texte, avec des références vers Secret Manager. Pas de rotation. | 2 |
| [Dynamic Workload Scheduler](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/dws) | Flex-start : GPU ou TPU quand la capacité se libère, 7 jours au plus. Mode calendrier : date fixée, 90 jours au plus. | 3 |
| [Moniteurs synthétiques](https://docs.cloud.google.com/monitoring/uptime-checks/introduction) | Rejouent un parcours complet, là où l'uptime check envoie une requête. | 4 |
| Coût en jetons | [Cache de contexte](https://docs.cloud.google.com/gemini/platform/models/capabilities/context-caching) pour ce qui se répète, [inférence par lots](https://docs.cloud.google.com/gemini/platform/models/consumption-options/batch-inference) pour ce qui peut attendre. | 5 |

---

## 2. Domaine 1 - Bootstrapping de l'organisation (~18 %)

### 2.1 Hiérarchie des ressources

```
Organisation (example.com)            <- Org Policies, IAM, audit logs agreges
 |-- Dossier : Production
 |     |-- Projet : app-prod
 |     |-- Projet : network-host-prod   (Shared VPC host)
 |-- Dossier : Non-production
 |     |-- Projet : app-dev
 |     |-- Projet : app-staging
 |-- Dossier : Shared-services
       |-- Projet : cicd-tools         (Cloud Build, Artifact Registry)
       |-- Projet : logging-central    (sinks agreges)
```

Règles de base :
- **IAM et Org Policies sont héritées** de haut en bas. Une permission accordée à l'organisation s'applique à tout.
- Le **projet** est l'unité de facturation, de quotas, d'activation d'API et d'isolation.
- Bonne pratique : **un projet par environnement et par application/équipe** (isolation des blast radius).
- Utiliser des **dossiers** pour appliquer des politiques par groupe (prod / non-prod).

### 2.2 IAM

| Concept | Détail |
|---------|--------|
| **Principal** | Compte Google, groupe Google, compte de service, domaine Workspace, `allAuthenticatedUsers`, `allUsers` |
| **Rôle primitif** | Owner / Editor / Viewer : **à éviter** en production (trop larges) |
| **Rôle prédéfini** | Granulaire, maintenu par Google (ex. `roles/cloudbuild.builds.editor`) |
| **Rôle personnalisé** | Pour un besoin précis, défini au niveau projet ou organisation |
| **Deny policies** | Interdisent explicitement des permissions, évaluées **avant** les allow |
| **IAM Conditions** | Accès conditionnel (heure, ressource, tag...) |
| **Policy Troubleshooter / Recommender** | Debug des accès et suppression des permissions inutilisées |

Bonnes pratiques :
- Accorder des rôles à des **groupes**, pas à des individus.
- **Moindre privilège**, à la portée la plus basse possible.
- Séparer les rôles (separation of duties) : celui qui déploie n'est pas celui qui administre l'IAM.

### 2.3 Comptes de service (Service Accounts)

- Identité pour une **application / un pipeline**, pas pour un humain.
- Un compte de service est à la fois une **identité** (on lui donne des rôles) et une **ressource** (on donne à d'autres le droit de l'utiliser : `roles/iam.serviceAccountUser`, `roles/iam.serviceAccountTokenCreator`).
- **Éviter les clés JSON** (risque de fuite, pas d'expiration). Alternatives :

| Besoin | Solution |
|--------|----------|
| Workload sur GCE / Cloud Run / GKE | **Service account attaché** à la ressource (metadata server) |
| Pod GKE | **Workload Identity Federation for GKE** (KSA -> GSA ou accès direct) |
| Pipeline externe (GitHub Actions, GitLab, Azure DevOps, AWS) | **Workload Identity Federation** (OIDC / SAML) : pas de clé |
| Utilisateur qui doit agir comme SA | **Impersonation** (`--impersonate-service-account`) |

- Org Policy utile : `constraints/iam.disableServiceAccountKeyCreation`.
- Créer des SA **dédiées par workload**, jamais le compte Compute Engine par défaut avec le rôle Editor.

### 2.4 Organization Policies

Contraintes appliquées à toute la hiérarchie, indépendantes d'IAM (elles limitent **ce qui est possible**, même pour un Owner).

| Contrainte | Effet |
|------------|-------|
| `constraints/compute.vmExternalIpAccess` | Interdit les IP externes sur les VM |
| `constraints/gcp.resourceLocations` | Limite les régions utilisables (résidence des données) |
| `constraints/iam.disableServiceAccountKeyCreation` | Interdit la création de clés SA |
| `constraints/iam.allowedPolicyMemberDomains` | Restreint les domaines des membres IAM |
| `constraints/storage.uniformBucketLevelAccess` | Impose l'accès uniforme sur les buckets |
| `constraints/compute.requireOsLogin` | Impose OS Login |
| `constraints/compute.requireShieldedVm` | Impose les Shielded VM |

### 2.5 Réseau : Shared VPC et connectivité

- **Shared VPC** : un projet **hôte** possède le réseau, des projets **de service** y attachent leurs ressources. Gestion réseau centralisée, équipes applicatives autonomes (rôle `compute.networkUser` sur les sous-réseaux).
- **VPC Peering** : connecte deux VPC (non transitif).
- **Cloud NAT** : sortie Internet pour des VM sans IP externe.
- **Private Google Access** : accès aux API Google depuis des VM sans IP externe.
- **VPC Service Controls** : périmètre de sécurité contre l'exfiltration de données (BigQuery, Cloud Storage...).
- **Cloud VPN / Interconnect** : connectivité hybride.

### 2.6 Infrastructure as Code et bootstrap

- **Terraform** est l'outil de référence. Le **backend d'état** doit être distant : bucket Cloud Storage avec versioning (et verrouillage natif).
- **Cloud Foundation Toolkit / Terraform blueprints** : modules de référence (org bootstrap, projets, réseau).
- **Project factory** : module qui crée des projets standardisés (APIs, budgets, labels, SA, Shared VPC).
- Appliquer l'IaC via un **pipeline** (Cloud Build) : `plan` sur Pull Request, `apply` après merge, avec revue.
- Les labels (`env`, `team`, `cost-center`) permettent le suivi des coûts.
- **Budgets et alertes** de facturation, export de la facturation vers BigQuery.
- **Config Connector / Config Controller** : gérer des ressources GCP via des manifestes Kubernetes.

### 2.7 Journaux d'audit

| Type | Activé par défaut | Contenu | Rétention bucket |
|------|-------------------|---------|------------------|
| **Admin Activity** | Oui, non désactivable | Modifications de config/metadata | 400 jours (`_Required`) |
| **System Event** | Oui, non désactivable | Actions système Google | 400 jours (`_Required`) |
| **Data Access** | **Non** (sauf BigQuery) | Lecture/écriture de données | 30 jours (`_Default`) |
| **Policy Denied** | Oui | Refus par VPC-SC / Org Policy | 30 jours (`_Default`) |

Pour conserver plus longtemps ou centraliser : **sink agrégé** au niveau organisation/dossier (`--include-children`) vers Cloud Storage (avec **retention policy / Bucket Lock** pour conformité), BigQuery ou un bucket de logs central.

---

## 3. Domaine 2 - Pipelines CI/CD (~30 %)

### 3.1 Vue d'ensemble

```
 Git push --> [Cloud Build] --> build + test --> [Artifact Registry]
                                                     |
                                       scan de vulnerabilites + attestation
                                                     v
              [Cloud Deploy]  dev --> staging --> (approbation) --> prod
                                                     |
                                    [Binary Authorization] verifie la signature
                                                     v
                                          GKE / Cloud Run / GCE
```

### 3.2 Cloud Build

Service CI managé, serverless. Chaque étape est un **conteneur**.

```yaml
# cloudbuild.yaml
steps:
  # 1. Tests
  - id: test
    name: 'python:3.12-slim'
    entrypoint: bash
    args: ['-c', 'pip install -r requirements.txt && pytest']

  # 2. Build + push de l'image (avec cache)
  - id: build
    name: 'gcr.io/kaniko-project/executor:latest'
    args:
      - '--destination=europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA'
      - '--cache=true'

  # 3. Creation d'une release Cloud Deploy
  - id: release
    name: 'gcr.io/google.com/cloudsdktool/cloud-sdk'
    entrypoint: gcloud
    args:
      - deploy
      - releases
      - create
      - rel-$SHORT_SHA
      - --delivery-pipeline=api-pipeline
      - --region=europe-west1
      - --images=api=europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA

options:
  logging: CLOUD_LOGGING_ONLY
  machineType: E2_HIGHCPU_8
timeout: 1200s
```

Points clés :
| Sujet | À retenir |
|-------|-----------|
| **Triggers** | Push, Pull Request, tag, Pub/Sub, webhook, manuel, planifié (Cloud Scheduler) |
| **Substitutions** | Variables intégrées (`$PROJECT_ID`, `$COMMIT_SHA`, `$SHORT_SHA`, `$BRANCH_NAME`, `$TAG_NAME`, `$BUILD_ID`) et personnalisées (`_MA_VAR`, doivent commencer par `_`) |
| **Compte de service** | Utiliser un **SA spécifié par l'utilisateur** avec moindre privilège plutôt que le compte par défaut |
| **Private pools** | Workers dans un réseau privé (accès à des ressources VPC : Cloud SQL privé, GKE privé, dépôts on-prem) |
| **Secrets** | `availableSecrets` + Secret Manager. **Jamais** de secret en clair dans le YAML ou les substitutions |
| **Cache** | Kaniko `--cache=true`, `--cache-from` Docker, ou cache dans Cloud Storage ; machine plus puissante (`machineType`) |
| **Durée** | Timeout par défaut 10 minutes (`timeout` modifiable, max 24 h) |
| **Parallélisme** | `waitFor: ['-']` pour démarrer immédiatement, `waitFor: [id]` pour créer un graphe |
| **Artefacts** | `images:` (poussés à la fin) et `artifacts:` (fichiers vers Cloud Storage) |
| **Approbation** | Trigger avec **approbation manuelle** requise avant exécution |
| **Pull Requests** | Trigger PR (GitHub/GitLab/Bitbucket) avec `comment-control` pour les contributeurs externes |

### 3.3 Artifact Registry

Remplace Container Registry (GCR, déprécié). Stocke **images Docker/OCI, Helm, Maven, npm, Python, Apt, Yum, Go, Generic**.

| Fonction | Détail |
|----------|--------|
| **Dépôts standard** | Tes propres artefacts |
| **Dépôts remote** | Proxy/cache de dépôts publics (Docker Hub, PyPI, npm, Maven Central) : fiabilité, pas de rate limit |
| **Dépôts virtuels** | Un point d'entrée qui agrège plusieurs dépôts (priorités) : protection contre le *dependency confusion* |
| **Artifact Analysis** | Scan de vulnérabilités automatique à la poussée, SBOM, métadonnées de provenance |
| **IAM** | Par dépôt : `artifactregistry.reader / writer / admin` |
| **Cleanup policies** | Suppression automatique des anciennes versions (coût) |
| **Régional / multi-régional** | Placer le dépôt **près du runtime** pour la vitesse et la sortie réseau |

### 3.4 Cloud Deploy

Livraison continue **gérée** vers GKE, Cloud Run, GKE Enterprise (et plus). Basée sur **Skaffold**.

```yaml
# clouddeploy.yaml
apiVersion: deploy.cloud.google.com/v1
kind: DeliveryPipeline
metadata:
  name: api-pipeline
serialPipeline:
  stages:
    - targetId: dev
    - targetId: staging
    - targetId: prod
      strategy:
        canary:
          runtimeConfig:
            cloudRun:
              automaticTrafficControl: true
          canaryDeployment:
            percentages: [10, 50]
            verify: true
---
apiVersion: deploy.cloud.google.com/v1
kind: Target
metadata:
  name: prod
requireApproval: true
run:
  location: projects/my-prod/locations/europe-west1
```

| Concept | Description |
|---------|-------------|
| **Delivery pipeline** | Séquence de cibles (stages) |
| **Target** | Environnement de déploiement (cluster, service Cloud Run), `requireApproval` pour la prod |
| **Release** | Instantané immuable (manifestes rendus + images) créé à chaque build |
| **Rollout** | Déploiement d'une release vers une cible |
| **Promotion** | Passage de la release à l'étape suivante |
| **Stratégies** | Standard, **canary**, (blue/green via configuration) |
| **Vérification** | Tests post-déploiement (job conteneur), échec = rollback |
| **Automations** | Promotion automatique, réparation (relance/rollback) |
| **Rollback** | Redéployer une release précédente (immuable, donc fiable) |

### 3.5 Stratégies de déploiement

| Stratégie | Principe | Avantages | Inconvénients |
|-----------|----------|-----------|---------------|
| **Recreate** | On arrête l'ancienne version, on démarre la nouvelle | Simple | Interruption de service |
| **Rolling update** | Remplacement progressif des instances | Sans interruption, pas de surcoût | Deux versions coexistent, rollback lent |
| **Blue/Green** | Deux environnements complets, bascule du trafic | **Rollback instantané**, test complet avant bascule | Double de ressources |
| **Canary** | Une petite part du trafic (1-10 %) vers la nouvelle version, augmentation progressive | Risque limité, validation sur trafic réel | Complexité, nécessite de bonnes métriques |
| **A/B testing** | Routage selon des critères utilisateurs | Test de fonctionnalités | Pas une stratégie de sécurité de livraison |
| **Shadow (mirror)** | Copie du trafic vers la nouvelle version sans impact | Test sans risque | Coût, effets de bord sur les écritures |

Implémentation sur GCP :
- **Cloud Run** : révisions + `gcloud run services update-traffic --to-revisions=api-v2=10` ; tags pour tester une révision (`--tag`).
- **GKE** : `RollingUpdate` (`maxSurge`, `maxUnavailable`), Cloud Deploy canary, Gateway API / service mesh (Cloud Service Mesh) pour le fractionnement de trafic.
- **MIG (Compute Engine)** : *rolling update* avec `maxSurge`/`maxUnavailable`, **canary** via deux templates (`--canary-version`).
- **App Engine** : répartition de trafic entre versions (`gcloud app services set-traffic --splits`).

### 3.6 Sécurité de la chaîne d'approvisionnement

| Outil | Rôle |
|-------|------|
| **Artifact Analysis** | Détecte les vulnérabilités (CVE) des images |
| **Binary Authorization** | **Politique de déploiement** : seules les images **attestées** (signées) par des *attestors* peuvent tourner sur GKE/Cloud Run |
| **Attestations** | Signature cryptographique (clé KMS) émise par le pipeline après tests/scan |
| **SLSA / provenance** | Cloud Build produit une provenance vérifiable (niveau SLSA 3) |
| **Mode dry-run** | Journalise les violations sans bloquer (pour déployer progressivement) |
| **Break-glass** | Annotation permettant un déploiement d'urgence, journalisé |
| **Continuous validation** | Vérifie en continu que les pods en cours respectent encore la politique |
| **Secret Manager** | Stockage des secrets (versions, rotation, IAM, audit) |
| **Cloud KMS** | Clés de signature et de chiffrement |

Flux type : build -> scan -> tests OK -> **attestation signée** -> Binary Authorization vérifie à l'admission dans GKE -> déploiement.

### 3.7 GitOps et configuration

- **Config Sync** (GKE Enterprise) / **Argo CD / Flux** : l'état désiré est dans Git, un agent dans le cluster **réconcilie** en continu (corrige la dérive de configuration).
- **Policy Controller** (OPA Gatekeeper) : refuse les manifestes non conformes.
- Pull Request = revue + historique + rollback via `git revert`.
- Séparer **dépôt applicatif** (code) et **dépôt de configuration** (manifestes / environnements).

### 3.8 Tests dans le pipeline

Pyramide : tests unitaires (rapides, nombreux) > intégration > bout-en-bout (lents, peu nombreux).
Ajouter : analyse statique / SAST, scan de dépendances, scan d'images, tests de charge en pré-prod, **tests de fumée** après déploiement, validation des politiques (OPA/conftest), `terraform validate/plan`.

---

## 4. Domaine 3 - Pratiques SRE (~18 %)

### 4.1 Vocabulaire fondamental

| Terme | Définition | Exemple |
|-------|------------|---------|
| **SLI** (Service Level Indicator) | **Mesure** quantitative de la qualité du service | % de requêtes réussies, latence p95 |
| **SLO** (Service Level Objective) | **Objectif** cible pour un SLI sur une fenêtre | 99,9 % de requêtes réussies sur 30 jours |
| **SLA** (Service Level Agreement) | **Contrat** avec pénalités si non respecté | Remboursement si < 99,5 % |
| **Error budget** | `100 % - SLO` : fiabilité que l'on peut "dépenser" | 0,1 % = ~43 min / 30 jours |
| **Toil** | Travail manuel, répétitif, automatisable, tactique, sans valeur durable, qui croît avec le service | Redémarrer à la main un service |

Règle : **SLO plus strict que le SLA** (marge de sécurité). SLA = affaire commerciale, SLO = affaire d'ingénierie.

### 4.2 Choisir de bons SLI

Forme générique : `SLI = evenements bons / evenements valides x 100`

| Type de service | SLI typiques |
|-----------------|--------------|
| **Service requête/réponse** | Disponibilité (réponses non 5xx), latence (% < seuil) |
| **Pipeline de données** | Fraîcheur, exactitude, couverture, débit |
| **Stockage** | Durabilité, disponibilité, latence |

Conseils :
- Mesurer **du point de vue de l'utilisateur** (au load balancer plutôt que sur le serveur).
- Préférer les **percentiles** (p95, p99) aux moyennes.
- Peu de SLI, reliés à l'expérience utilisateur (parcours critiques / CUJ).
- Exclure les erreurs client (4xx) du calcul de disponibilité.

### 4.3 Tableau de disponibilité

| SLO | Indisponibilité / 30 jours | / an |
|-----|----------------------------|------|
| 99 % | 7,2 h | 3,65 j |
| 99,5 % | 3,6 h | 1,8 j |
| 99,9 % | 43,2 min | 8,76 h |
| 99,95 % | 21,6 min | 4,38 h |
| 99,99 % | 4,32 min | 52,6 min |

### 4.4 Error budget et politique

L'**error budget policy** définit ce qu'on fait selon la consommation :

| État du budget | Action |
|----------------|--------|
| Budget **restant** | On livre des fonctionnalités, on prend des risques, on expérimente |
| Budget **épuisé** | **Gel des releases** non liées à la fiabilité ; priorité aux correctifs, à l'automatisation, aux postmortems |
| Budget épuisé à cause d'une dépendance externe | Escalade, ajustement de l'architecture, revoir le SLO |

L'error budget **aligne développeurs et SRE** : fin du conflit "livrer vite / être stable".

### 4.5 Gestion des incidents

Priorité n°1 : **atténuer l'impact (mitigation)**, ensuite trouver la cause racine.
> *Rollback d'abord, enquête ensuite.*

Rôles (modèle inspiré de l'ICS) :

| Rôle | Responsabilité |
|------|----------------|
| **Incident Commander (IC)** | Coordonne, décide, délègue. **Ne dépanne pas lui-même.** Maintient la vue d'ensemble |
| **Operations Lead** | Seul(e) à modifier le système en production (évite les actions concurrentes) |
| **Communications Lead** | Communique aux parties prenantes / clients, met à jour la page de statut |
| **Planning Lead** | Suit les tâches, prépare la passation, notes |

Bonnes pratiques :
- Déclarer l'incident tôt, avec une **sévérité** claire, un canal dédié, un document partagé d'incident.
- **Passation explicite** du rôle d'IC lors d'un changement d'équipe.
- Runbooks / playbooks, alertes **actionnables** (qui contiennent le lien du runbook).
- Escalade rapide en cas de doute.

### 4.6 Postmortem

- **Sans blâme** (*blameless*) : on cherche les failles du **système et des processus**, pas un coupable.
- Contenu : résumé, impact, chronologie, cause(s) racine(s) et facteurs contributifs, ce qui a bien marché, ce qui a mal marché, **actions correctives avec responsable et échéance**, leçons.
- Rédiger après tout incident significatif (impact utilisateur, consommation importante du budget, intervention manuelle).
- Partager largement, suivre l'avancement des actions.
- **Wheel of Misfortune** : jeux de rôle pour s'entraîner ; **Game days / chaos engineering** : injection de pannes contrôlées.

### 4.7 Réduction du toil

- Cible Google : le toil **ne doit pas dépasser 50 %** du temps d'un SRE ; le reste = ingénierie.
- Méthode : mesurer -> automatiser (scripts, Cloud Functions, Cloud Scheduler, Workflows, IaC) -> supprimer la cause (améliorer le service).
- Auto-réparation (health checks + autohealing des MIG, probes Kubernetes).

### 4.8 Conception pour la fiabilité

| Pattern | But |
|---------|-----|
| **Retries avec backoff exponentiel + jitter** | Éviter les "retry storms" qui aggravent une panne |
| **Circuit breaker** | Arrêter d'appeler une dépendance défaillante |
| **Timeouts et deadlines** | Ne jamais attendre indéfiniment |
| **Load shedding** | Rejeter une partie de la charge pour protéger le service (429/503) |
| **Dégradation gracieuse** | Fournir un service réduit plutôt qu'une panne totale |
| **Idempotence** | Rejouer sans effet de bord |
| **Redondance multi-zone / multi-région** | Résister aux pannes de zone/région |
| **Health checks** (liveness / readiness) | Retirer ou redémarrer les instances malades |
| **Limitation du rayon d'impact** | Cellules, releases progressives, feature flags |

### 4.9 Livraison et fiabilité

- Petits changements fréquents = moins de risque que de gros changements rares.
- **Feature flags** : découpler déploiement et activation.
- Releases progressives (canary) avec **analyse automatique** des métriques (SLI) et rollback automatique.
- **Capacity planning** : prévisions organique + inorganique, tests de charge, quotas vérifiés avant les pics.
- **Quotas** : surveiller et demander des augmentations à l'avance ; alerter à 80 %.

### 4.10 Reprise après sinistre

| Stratégie | RTO/RPO | Coût |
|-----------|---------|------|
| Sauvegarde / restauration | Heures | $ |
| Pilot light | Dizaines de minutes | $$ |
| Warm standby | Minutes | $$$ |
| Actif-actif multi-région | Proche de zéro | $$$$ |

Outils : snapshots planifiés, Backup and DR Service, réplication Cloud Storage dual/multi-région, Cloud SQL HA + replicas cross-region, GKE multi-cluster, Cloud Load Balancing global avec bascule automatique.

---

## 5. Domaine 4 - Observabilité (~22 %)

### 5.1 Les piliers de l'observabilité

| Pilier | Outil Google Cloud |
|--------|--------------------|
| **Métriques** | Cloud Monitoring, Managed Service for Prometheus |
| **Logs** | Cloud Logging |
| **Traces** | Cloud Trace (OpenTelemetry) |
| **Profils** | Cloud Profiler |
| **Erreurs** | Error Reporting |
| **Disponibilité externe** | Uptime checks |

L'**Ops Agent** (collecte métriques et logs sur Compute Engine) remplace les anciens agents Monitoring/Logging. GKE a la collecte intégrée (logs système/workloads, métriques système, Managed Prometheus).

### 5.2 Cloud Monitoring

- **Metrics scope** : un projet "scoping" peut afficher les métriques de **plusieurs projets** (vue unique multi-projets, ex. tous les environnements).
- **Types de métriques** : système (GCP), agent, **personnalisées** (API / OpenTelemetry), **basées sur les journaux** (log-based).
- **Requêtes** : MQL (en transition) et **PromQL** (recommandé).
- **Alert policies** : condition (seuil, absence de données, taux de croissance, SLO burn rate), canaux de notification (email, SMS, Slack, PagerDuty, Pub/Sub, webhook), documentation (runbook) incluse, regroupement des alertes.
- **Uptime checks** : HTTP/HTTPS/TCP depuis plusieurs régions ; **private uptime checks** pour des ressources internes.
- **Dashboards** : personnalisés ou pré-construits, partageables.
- **Snooze** : mettre en sourdine pendant les maintenances.

### 5.3 SLO monitoring et burn rate

Cloud Monitoring permet de définir un **SLO** (service + SLI + objectif + fenêtre) et d'alerter sur le **burn rate** (vitesse de consommation du budget).

> **Burn rate** = (taux d'erreur observé) / (taux d'erreur autorisé). Burn rate 1 = on consomme exactement le budget sur la fenêtre.

Alerting multi-fenêtres recommandé (SLO 30 jours) :

| Fenêtre longue | Fenêtre courte | Burn rate | Budget consommé | Action |
|----------------|----------------|-----------|-----------------|--------|
| 1 h | 5 min | 14,4 | 2 % | **Page** (urgence) |
| 6 h | 30 min | 6 | 5 % | **Page** |
| 3 jours | 6 h | 1 | 10 % | **Ticket** (non urgent) |

Pourquoi deux fenêtres ? La longue évite les faux positifs, la courte permet de **se résoudre vite** quand le problème est terminé.

Alerter sur les **symptômes** (impact utilisateur, SLO) plutôt que sur les **causes** (CPU à 90 %).

### 5.4 Cloud Logging

```
 Sources (GCE, GKE, Cloud Run, audit...)
          |
   [ Log Router ]  --- sinks (filtres d'inclusion) ---> Cloud Storage (archive)
          |                                          --> BigQuery (analyse SQL)
          |                                          --> Pub/Sub (SIEM, streaming)
          |                                          --> Log bucket (autre projet)
   exclusions (reduction de cout)
          v
   Log buckets : _Required (400 j, gratuit), _Default (30 j), personnalises
```

| Notion | Détail |
|--------|--------|
| **Log Router** | Évalue chaque entrée contre les **sinks** ; l'entrée est stockée dans `_Default` sauf **exclusion** |
| **Sink agrégé** | Au niveau organisation/dossier (`--include-children`) pour centraliser |
| **Exclusion filters** | Ne pas stocker (ex. logs de debug, health checks) pour **réduire les coûts** |
| **Rétention** | Configurable par bucket ; `_Required` fixé à 400 jours |
| **Log Analytics** | Requêtes **SQL** sur les buckets mis à niveau, sans export BigQuery |
| **Log-based metrics** | **Compteur** ou **distribution** à partir d'un filtre (ex. nombre d'erreurs "payment failed") -> alerte |
| **Droit d'accès** | `logging.viewer`, `logging.privateLogViewer` (Data Access), vues de logs par équipe |
| **Champs sensibles** | Éviter de journaliser PII/secrets ; masquage via Sensitive Data Protection |

Filtre exemple :
```
resource.type="k8s_container"
resource.labels.cluster_name="prod"
severity>=ERROR
jsonPayload.message:"timeout"
```

### 5.5 Trace, Profiler, Error Reporting

- **Cloud Trace** : latence de bout en bout d'une requête à travers les microservices (spans). Instrumenter via **OpenTelemetry**. Trouve **quel service/appel** ralentit.
- **Cloud Profiler** : profilage **continu**, à faible surcoût (~quelques %), en production : montre **quelles fonctions** consomment CPU/mémoire/temps. Trouve **quelle ligne de code**.
- **Error Reporting** : regroupe et compte les exceptions, alerte sur les nouvelles erreurs.
- **Cloud Debugger** est déprécié ; utiliser logs, snapshots via autres outils.

Règle d'or : métriques (*qu'est-ce qui ne va pas ?*) -> traces (*ou ?*) -> logs/profils (*pourquoi ?*).

### 5.6 Supervision de GKE

- **Managed Service for Prometheus** (PodMonitoring / ClusterPodMonitoring) : collecte compatible Prometheus, stockage Monarch, requêtes PromQL, sans gérer de serveur Prometheus.
- Métriques clés : CPU/mémoire (requests vs usage), `restart count`, pods `Pending` / `CrashLoopBackOff`, saturation des nœuds, latence et erreurs de l'Ingress.
- **GKE dashboards** et **Cloud Service Mesh** (SLO automatiques par service).
- Alertes sur : OOMKilled, nœuds NotReady, quota, volumes presque pleins.

### 5.7 Les 4 signaux dorées (SRE)

**Latence**, **Trafic**, **Erreurs**, **Saturation**. Méthodes : **RED** (Rate, Errors, Duration) pour les services, **USE** (Utilization, Saturation, Errors) pour les ressources.

---

## 6. Domaine 5 - Performance et coût (~12 %)

### 6.1 Démarche

1. **Mesurer** (métriques, traces, profils) avant d'optimiser.
2. Identifier le **goulot d'étranglement**.
3. Corriger, **remesurer**.
4. Équilibrer **performance / coût / fiabilité**.

### 6.2 Autoscaling

| Cible | Mécanisme | Détail |
|-------|-----------|--------|
| **MIG** (Compute Engine) | Autoscaler | Selon CPU, métrique Cloud Monitoring, utilisation du LB, **planning**, mode prédictif. **Cool-down / initialization period** pour les VM lentes à démarrer |
| **GKE pods** | **HPA** (Horizontal Pod Autoscaler) | Nombre de replicas selon CPU/mémoire/métriques custom |
| **GKE pods** | **VPA** (Vertical) | Ajuste requests/limits (ne pas combiner HPA et VPA sur la même métrique) |
| **GKE nœuds** | **Cluster Autoscaler** / auto-provisioning | Ajoute des nœuds quand des pods sont **Pending** faute de ressources |
| **GKE** | **Autopilot** | Google gère les nœuds ; facturation par ressources de pod |
| **Cloud Run** | Autoscaling natif | Concurrence par instance, `min-instances` (évite cold start), `max-instances` (protège les backends) |

Piège : un cluster autoscaler ne s'active que si les pods ont des **requests** définis.

### 6.3 Réseau et distribution

- **Load Balancer global** (Application LB externe) : anycast, un seul IP, routage vers la région la plus proche.
- **Cloud CDN** : cache en périphérie pour le contenu statique (réduit latence et charge).
- Choisir le LB selon : externe/interne, L7/L4, global/régional, proxy/passthrough.
- **Niveau de service réseau** : Premium (réseau Google) vs Standard (Internet public, moins cher).
- **Connection draining**, **health checks** bien calibrés, **timeout** de backend adaptés.
- Placer les ressources **près des utilisateurs** et **près des données** (réduire la latence inter-régions et les coûts de sortie).

### 6.4 Compute et stockage

- **Right-sizing** : suivre les recommandations (**Recommender / Active Assist**) ; machines **personnalisées** possibles.
- Familles : E2 (rentable), N2/N4 (général), C3 (compute), M (mémoire), A/G (GPU).
- Disques : pd-balanced (défaut), pd-ssd (IOPS), Hyperdisk (perf configurable) ; **Local SSD** pour le très faible latence (volatile).
- **Cloud Storage** : classes Standard / Nearline / Coldline / Archive + **lifecycle rules** automatiques.
- Bases de données : read replicas, cache (Memorystore), index, pooling de connexions (**Cloud SQL Auth Proxy**, PgBouncer).

### 6.5 Optimisation des coûts

| Levier | Détail |
|--------|--------|
| **Remises automatiques d'utilisation continue** (SUD) | Appliquées automatiquement à certaines familles |
| **Committed Use Discounts** (CUD) | Engagement 1 ou 3 ans (ressources ou dépense), jusqu'à ~55-70 % |
| **Spot VMs** | Jusqu'à ~60-91 % moins cher, interruptibles (pas de durée max) : batch, CI, workloads tolérants |
| **Arrêt programmé** | Instance schedules pour dev/test |
| **Right-sizing** | Recommendations de taille |
| **Labels + export facturation BigQuery** | Allocation des coûts par équipe |
| **Budgets et alertes** | Notification à 50/90/100 % |
| **Journaux** | Exclusion des logs à faible valeur |
| **Artifact Registry cleanup**, **lifecycle Cloud Storage** | Réduire le stockage inutile |

### 6.6 Performance du pipeline CI/CD

- Cache des dépendances et des couches Docker (Kaniko cache).
- Étapes en **parallèle** (`waitFor`).
- Machines plus grosses (`E2_HIGHCPU_32`) ou **private pools** dimensionnés.
- Images de build légères et pré-construites ; builds incrémentaux ; tests sélectifs.

---

## 7. Aide-mémoire

### gcloud

```bash
# Contexte
gcloud config set project mon-projet
gcloud auth login
gcloud auth application-default login
gcloud config list

# IAM
gcloud projects add-iam-policy-binding mon-projet \
  --member="group:devs@example.com" --role="roles/run.developer"
gcloud iam service-accounts create deployer --display-name="Deployer"
gcloud iam service-accounts add-iam-policy-binding deployer@mon-projet.iam.gserviceaccount.com \
  --member="user:alice@example.com" --role="roles/iam.serviceAccountTokenCreator"

# Org Policy
gcloud resource-manager org-policies enable-enforce \
  constraints/compute.requireOsLogin --organization=123456789

# Cloud Build
gcloud builds submit --config=cloudbuild.yaml .
gcloud builds triggers create github --repo-name=app --repo-owner=org \
  --branch-pattern='^main$' --build-config=cloudbuild.yaml
gcloud builds list --ongoing

# Artifact Registry
gcloud artifacts repositories create apps --repository-format=docker --location=europe-west1
gcloud auth configure-docker europe-west1-docker.pkg.dev

# Cloud Deploy
gcloud deploy apply --file=clouddeploy.yaml --region=europe-west1
gcloud deploy releases promote --release=rel-abc123 --delivery-pipeline=api-pipeline --region=europe-west1
gcloud deploy rollouts approve ROLLOUT --release=rel-abc123 --delivery-pipeline=api-pipeline --region=europe-west1

# Cloud Run : canary et rollback
gcloud run deploy api --image=IMAGE --no-traffic --tag=canary
gcloud run services update-traffic api --to-revisions=api-00002=10,api-00001=90
gcloud run services update-traffic api --to-latest

# GKE
gcloud container clusters get-credentials prod --region=europe-west1
kubectl rollout status deployment/api
kubectl rollout undo deployment/api

# MIG
gcloud compute instance-groups managed rolling-action start-update web-mig \
  --version=template=tpl-v2 --max-surge=3 --max-unavailable=0

# Logging
gcloud logging read 'severity>=ERROR AND resource.type="cloud_run_revision"' --limit=20 --freshness=1h
gcloud logging sinks create audit-sink \
  bigquery.googleapis.com/projects/logs-prj/datasets/audit \
  --organization=123456789 --include-children --log-filter='logName:"cloudaudit.googleapis.com"'
gcloud logging metrics create payment_errors \
  --description="Paiements en erreur" --log-filter='jsonPayload.event="payment_failed"'

# Monitoring
gcloud monitoring policies list
gcloud alpha monitoring policies create --policy-from-file=policy.json
```

### Exemple Binary Authorization (politique)

```yaml
# policy.yaml
globalPolicyEvaluationMode: ENABLE
defaultAdmissionRule:
  evaluationMode: REQUIRE_ATTESTATION
  enforcementMode: ENFORCED_BLOCK_AND_AUDIT_LOG
  requireAttestationsBy:
    - projects/cicd-tools/attestors/built-by-cloud-build
```

### Exemple SLO (alerte burn rate, concept)

```
Condition 1 : burn_rate(1h)  > 14.4  ET  burn_rate(5m)  > 14.4   -> PAGE
Condition 2 : burn_rate(6h)  > 6     ET  burn_rate(30m) > 6      -> PAGE
Condition 3 : burn_rate(3d)  > 1     ET  burn_rate(6h)  > 1      -> TICKET
```

### Arbre de décision rapide

| Besoin | Réponse |
|--------|---------|
| Pas de clé SA depuis GitHub Actions | Workload Identity Federation |
| Empêcher les images non signées | Binary Authorization |
| Pipeline multi-environnements avec approbation | Cloud Deploy |
| Accéder à une ressource VPC depuis le build | Cloud Build private pool |
| Interdire les IP publiques sur toute l'org | Org Policy `vmExternalIpAccess` |
| Centraliser les logs de toute l'org | Sink agrégé (include-children) |
| Réduire le coût des logs | Exclusion filters |
| Compteur à partir de logs | Log-based metric |
| Vue de plusieurs projets dans Monitoring | Metrics scope |
| Quelle fonction consomme le CPU en prod | Cloud Profiler |
| Quel microservice ralentit | Cloud Trace |
| Budget d'erreur épuisé | Gel des releases, priorité à la fiabilité |
| Alerter sur la consommation du budget | Alerte de burn rate multi-fenêtres |
| Rollback instantané | Blue/green (ou révision précédente Cloud Run) |
| Validation sur trafic réel limité | Canary |
| Batch tolérant aux interruptions | Spot VMs |
| Pods en Pending | Cluster Autoscaler |

---

## 8. Pièges classiques et conseils

1. **IAM** : "le plus restrictif possible", groupes, pas de rôle primitif, pas de clés SA.
2. **Mitigation avant cause racine** pendant un incident (rollback, bascule de trafic).
3. **Postmortem toujours sans blâme**, avec actions suivies.
4. **L'IC coordonne, il ne dépanne pas.** Un seul Operations Lead modifie la production.
5. **Alertes sur symptômes (SLO)**, pas sur causes ; peu d'alertes, toutes actionnables.
6. **Error budget épuisé = gel des releases** (sauf correctifs de fiabilité).
7. **Services managés** (Cloud Build, Cloud Deploy, Cloud Run, Managed Prometheus) > solutions auto-hébergées quand les deux répondent au besoin.
8. **Pas de secret en clair** : Secret Manager.
9. **Data Access logs** : désactivés par défaut (sauf BigQuery) : à activer pour l'audit des lectures.
10. **Audit Admin Activity** : toujours actif, non désactivable, 400 jours.
11. **Container Registry est déprécié** : réponse = Artifact Registry.
12. **Cloud Debugger est déprécié** ; Stackdriver = ancien nom de Cloud Operations (Monitoring/Logging).
13. Lis les mots-clés : *"minimiser l'effort opérationnel"*, *"sans interruption"*, *"le moins cher"*, *"conformité"*, *"sans clés"*. Ils désignent la bonne réponse.
14. Pour les QCM multiples, lis combien de réponses sont demandées (*Choose 2*).
15. Gère ton temps : ~2 min par question, marque et reviens.

> Le livre **Site Reliability Engineering** et **The SRE Workbook** (sre.google) sont les meilleures sources pour le domaine 3 : lis au moins les chapitres sur les SLO, l'alerting sur les SLO, la gestion des incidents et les postmortems.
