# GCP DevOps Engineer - Questions avancées

32 questions **plus difficiles** que `questions.md` : plusieurs contraintes, calculs, lecture de configuration, pièges.
À faire **après** [approfondissement.md](approfondissement.md). Chronométrez-vous : ~2 min / question.

Plan : A. IAM/sécurité (Q1-6) · B. CI/CD (Q7-14) · C. SRE et calculs (Q15-22) · D. Observabilité (Q23-28) · E. GKE/performance (Q29-32)

---

## A. IAM et sécurité

### Q1
Un pipeline sur un **fork de dépôt public** doit être empêché d'obtenir des identifiants GCP. Votre WIF accepte `assertion.repository_owner == "acme"`. Un attaquant crée un dépôt `acme-evil/app`. Est-il protégé ?

- A. Oui, car le propriétaire commence bien par "acme"
- B. Oui, mais il faut aussi filtrer le dépôt et la branche
- C. Non, l'attaquant peut usurper `repository_owner`
- D. Non, une condition WIF ne filtre pas les forks

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Oui, `repository_owner` est un nom exact et `acme-evil` != `acme` mais la condition devrait aussi restreindre le dépôt et la branche/environnement. L'égalité est exacte, donc `acme-evil` ne passe pas. Mais restreindre seulement à l'organisation autorise **tous** les dépôts de l'organisation (y compris un dépôt de test compromis). Bonne condition : `assertion.repository == "acme/app" && assertion.ref == "refs/heads/main"` (ou `environment`).
</details>

### Q2
Alice a `roles/iam.serviceAccountUser` sur `sa-prod-deploy` mais pas `serviceAccountTokenCreator`. Que peut-elle faire ?

- A. Générer un jeton, sans l'attacher à une ressource
- B. L'attacher à une ressource, sans générer de jeton
- C. Lister ses permissions, sans pouvoir l'utiliser
- D. Le supprimer ou modifier ses rôles IAM

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Attacher `sa-prod-deploy` à une ressource qu'elle crée (VM, Cloud Run, build) et agir ainsi avec ses droits ; mais pas générer directement de jeton. `serviceAccountUser` = droit d'attachement (escalade indirecte possible si elle peut créer des ressources exécutant du code). `tokenCreator` = impersonation directe. Les deux sont sensibles.
</details>

### Q3
Une deny policy interdit `compute.instances.delete` au niveau du dossier `Prod` à tous sauf au groupe `sre-oncall`. Bob (membre de `sre-oncall`) a `roles/owner` sur un projet du dossier. Peut-il supprimer une VM ?

- A. Non : une deny l'emporte même sur ses exceptions
- B. Oui : il est exempté de la deny et autorisé par Owner
- C. Non : `roles/owner` ne contient pas cette permission
- D. Oui : `roles/owner` contourne toujours une deny

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Oui, car l'exception (`exceptionPrincipals`) l'exclut de la deny et son rôle Owner l'autorise. La deny s'applique aux principaux non exceptés. Bob est excepté et l'allow Owner s'applique. Sans exception, la deny l'emporterait même sur Owner.
</details>

### Q4
Une Org Policy `constraints/gcp.resourceLocations` autorise `in:eu-locations` à l'organisation. Un projet pose une policy qui autorise `in:us-locations` **sans** `inheritFromParent`. Résultat dans ce projet ?

- A. EU et US sont autorisés
- B. Seul US est autorisé
- C. Seul EU est autorisé
- D. Aucune région n'est autorisée

<details><summary>Réponse</summary>

**B.** Sans fusion/héritage explicite, la policy enfant remplace celle du parent. Avec `inheritFromParent: true` : EU + US. (Piège : un projet peut ainsi contourner une contrainte si on n'en protège pas l'édition.)
</details>

### Q5
Pour que Cloud Build **n'utilise plus** le compte de service par défaut très permissif, quelle approche est la meilleure ?

- A. Le SA par défaut, privé de tous ses rôles
- B. Un SA dédié, indiqué dans `serviceAccount`
- C. Un compte utilisateur, réservé aux builds
- D. Des builds lancés depuis un poste local

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Créer un SA dédié avec moindre privilège et le spécifier dans le trigger/build (`serviceAccount`), avec un bucket de logs configuré. Un SA par pipeline/fonction, droits minimaux ; ne pas oublier la configuration des logs (`CLOUD_LOGGING_ONLY` ou bucket dédié).
</details>

### Q6 *(choisir 2)*
Quelles mesures empêchent l'exfiltration de données BigQuery/Cloud Storage vers un projet externe ?

- A. **VPC Service Controls** (périmètre)
- B. Rôle Viewer à tous
- C. **Restreindre les domaines IAM** (`iam.allowedPolicyMemberDomains`) et limiter les partages publics
- D. Désactiver Cloud Logging

<details><summary>Réponse</summary>

**A et C.** VPC-SC bloque les flux hors périmètre même avec des identifiants valides ; l'Org Policy empêche d'accorder l'accès à des identités externes.
</details>

---

## B. CI/CD

### Q7
Lisez ce `cloudbuild.yaml`. Quel est le problème ?

```yaml
steps:
  - name: gcr.io/cloud-builders/docker
    args: ['build', '-t', 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA', '.']
  - name: gcr.io/cloud-builders/docker
    args: ['push', 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA']
  - name: gcr.io/cloud-builders/gcloud
    args: ['run', 'deploy', 'api', '--image=europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:latest', '--region=europe-west1']
```

- A. Le champ `timeout` manque, donc le build est refusé
- B. Le tag déployé n'est pas celui de l'image poussée
- C. La variable `$PROJECT_ID` n'est pas supportée ici
- D. Le builder Docker ne pousse pas vers Artifact Registry

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Le déploiement utilise le tag `latest` alors que l'image poussée est taggée `$SHORT_SHA` : on déploie une image inattendue / non traçable. Incohérence de tag. Bonnes pratiques : déployer par **digest ou SHA immuable**, jamais `latest` (reproductibilité, rollback). Ici le déploiement prendrait une ancienne image `latest` ou échouerait.
</details>

### Q8
Un build doit utiliser un token npm privé. Quelle configuration est **correcte et sûre** ?

- A. Une substitution `_NPM_TOKEN` dans le fichier
- B. `availableSecrets` et `secretEnv` sur l'étape
- C. Une instruction `ENV` dans le Dockerfile
- D. Un `--build-arg NPM_TOKEN` à la construction

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `availableSecrets.secretManager` + `secretEnv` sur l'étape concernée, avec entrypoint `bash` et `$$NPM_TOKEN`. Les secrets sont injectés en variables d'environnement à l'exécution de l'étape ; le `$$` échappe pour que le shell (et non Cloud Build) fasse l'expansion. D laisse le secret dans les couches de l'image.
</details>

### Q9
Votre pipeline doit empêcher un déploiement en production si une image contient une vulnérabilité **CRITICAL** non corrigée. Quelle architecture ?

- A. Un scan, puis une alerte par email après le déploiement
- B. Un scan, puis une attestation, puis un contrôle à l'admission
- C. Une règle Cloud Armor, puis un contrôle des requêtes
- D. Un scan hebdomadaire, puis une correction manuelle

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Artifact Analysis (scan) -> une étape CI vérifie le résultat et crée l'attestation seulement si OK -> Binary Authorization n'accepte que les images attestées. Le blocage est appliqué à l'**admission** (shift-right enforce), l'attestation est conditionnée au scan (shift-left). Prévoir le mode dry-run et le break-glass.
</details>

### Q10
Sur Cloud Run, une révision `v2` reçoit 100 % du trafic dès qu'elle est déployée. Vous voulez un déploiement qui **ne bascule jamais automatiquement**. Que faites-vous ?

- A. Déployer avec `--no-traffic`, puis `update-traffic`
- B. Supprimer l'ancienne révision avant de déployer
- C. Fixer `--max-instances` à zéro sur la révision `v2`
- D. Diriger le trafic vers `latest` après le déploiement

<details><summary>Réponse</summary>

**A.** *Réponse complète :* `gcloud run deploy --no-traffic` puis `update-traffic` progressif après vérification (ou Cloud Deploy canary). `--no-traffic` crée la révision sans trafic ; avec `--tag` on peut la tester via une URL dédiée avant de basculer.
</details>

### Q11
Une migration de BDD supprime une colonne utilisée par l'ancienne version. Vous voulez un déploiement **blue/green sans risque de rollback cassé**. Quelle approche ?

- A. Supprimer la colonne en même temps que le déploiement
- B. Ajouter d'abord, supprimer dans une release ultérieure
- C. Arrêter le service pendant toute la migration
- D. Restaurer la base de données à chaque rollback

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Pattern expand/contract : ajouter sans casser, déployer, migrer, supprimer la colonne dans une release ultérieure. Chaque étape reste compatible N-1, donc un rollback applicatif est possible à tout moment. Une migration destructive rend le rollback impossible.
</details>

### Q12
Dans Cloud Deploy, vous voulez que seuls certains **ingénieurs seniors** puissent promouvoir en production, mais que tous les développeurs puissent créer des releases. Quelle approche ?

- A. `approver` pour les devs, `releaser` pour les seniors
- B. `releaser` pour les devs, `approver` pour les seniors
- C. `admin` pour tous, avec une règle écrite
- D. Un compte partagé, réservé à la production

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `clouddeploy.releaser` aux développeurs ; `requireApproval: true` sur la target prod ; `clouddeploy.approver` uniquement au groupe senior. Séparation des tâches : création vs approbation. Le SA d'exécution de la target prod a, lui, les droits de déploiement.
</details>

### Q13
Le dépôt Docker Hub limite vos pulls (rate limit) et un package npm malveillant à un nom proche de votre package interne (**dependency confusion**). Que mettre en place dans Artifact Registry ?

- A. Un dépôt standard ouvert à toutes les équipes
- B. Des dépôts remote et un dépôt virtuel à priorités
- C. Un dépôt standard par langage, sans priorités
- D. Un blocage complet des packages npm publics

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Des dépôts remote (cache de Docker Hub/npm/PyPI) et un dépôt virtuel avec priorités (interne d'abord) pour contrôler la résolution. Le remote évite les rate limits et fournit un point de contrôle ; le virtuel avec priorités empêche qu'un package public écrase un package interne.
</details>

### Q14
`terraform apply` s'exécute dans Cloud Build avec le SA `tf-apply` très puissant. Comment réduire le risque ? *(choisir 2)*

- A. Déclencher l'apply uniquement depuis `main` avec **approbation de build** requise
- B. Donner `roles/owner` pour éviter les erreurs
- C. Utiliser un SA différent pour `plan` (lecture) et `apply` (écriture)
- D. Exécuter Terraform sur le poste de chaque développeur

<details><summary>Réponse</summary>

**A et C.** Approbation + séparation plan/apply. Le rôle Owner et l'exécution depuis un poste de développeur augmentent le risque.
</details>

---

## C. SRE et calculs

### Q15
SLO : 99,95 % sur 30 jours, trafic de 20 M requêtes. Combien de requêtes en erreur sont **autorisées** ?

- A. 1 000
- B. **10 000**
- C. 100 000
- D. 20 000

<details><summary>Réponse</summary>

**B.** `0,0005 x 20 000 000 = 10 000`.
</details>

### Q16
SLO 99,9 % sur 30 jours. Pendant 30 minutes, 20 % des requêtes échouent. Quelle part du budget est consommée ?

- A. Environ 1,4 %
- B. Environ 13,9 %
- C. Environ 20 %
- D. Environ 50 %

<details><summary>Réponse</summary>

**B.** Burn rate = `0,20 / 0,001 = 200`. Budget consommé = `burn x duree / fenetre = 200 x 0,5 h / 720 h = 13,9 %`.
</details>

### Q17
Même SLO (99,9 %/30 j). Un taux d'erreur **constant de 0,6 %** depuis 12 heures. Quel burn rate et que faire ?

- A. Un burn rate de 0,6 : rien à faire
- B. Un burn rate de 6 : il faut une page
- C. Un burn rate de 60 : incident majeur
- D. Un burn rate de 1 : un simple ticket

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Burn rate 6 : correspond à la condition "6 h / 30 min" => page. `0,006 / 0,001 = 6`. À ce rythme, 5 % du budget part en 6 h : alerte de page. Si le taux continue 12 h, 10 % du budget est déjà consommé.
</details>

### Q18
Votre service dépend de 3 services critiques, chacun à 99,9 %, appelés en série sans dégradation. Quelle est la disponibilité maximale théorique ?

- A. Environ 99,9 %
- B. Environ 99,7 %
- C. Environ 99,99 %
- D. Environ 99,0 %

<details><summary>Réponse</summary>

**B.** Produit des disponibilités. Votre SLO de 99,9 % est irréaliste sans redondance ou dégradation gracieuse.
</details>

### Q19
Pour rendre un SLO de 99,95 % réaliste malgré une dépendance à 99,9 %, quelle stratégie est la plus efficace ?

- A. Baisser le SLO du service à 99,9 %
- B. Rendre la dépendance non critique ou redondante
- C. Doubler les timeouts vers la dépendance
- D. Supprimer les alertes liées à la dépendance

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Rendre la dépendance non critique (cache, mode dégradé, appel asynchrone) ou ajouter de la redondance. Découpler le chemin critique de la dépendance (ou la dupliquer) relève le plafond. Baisser le SLO est une option de négociation, pas une solution technique.
</details>

### Q20
Une équipe a 6 mois sans incident et 90 % de budget d'erreur **inutilisé**. Quelle conclusion SRE ?

- A. Le SLO est idéal : il ne faut rien changer
- B. Le SLO est trop strict : on peut prendre plus de risque
- C. Le SLO est trop souple : il faut le resserrer
- D. Le SLO est inutile : on peut retirer la supervision

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Le SLO est probablement trop strict : on peut prendre plus de risque (releases plus rapides, expérimentation) ou revoir l'objectif. Un budget jamais utilisé signale une prudence excessive : l'objectif est d'**utiliser** le budget pour innover.
</details>

### Q21
Lors d'un incident SEV1, l'IC remarque que deux ingénieurs modifient la même configuration simultanément avec des actions contradictoires. Que fait l'IC ?

- A. Laisser les deux ingénieurs finir leurs actions
- B. Rappeler que seul l'Operations Lead agit en production
- C. Prendre le clavier et corriger la configuration
- D. Clore l'incident et en ouvrir un second

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Rappeler que seul l'Operations Lead modifie la production, redistribuer les rôles et faire annoncer chaque action dans le canal. Les actions concurrentes aggravent les incidents ; un seul point de changement et un journal des actions.
</details>

### Q22
Quel élément est **le plus important** dans un postmortem ?

- A. Le nom de la personne à l'origine de l'erreur
- B. Des actions assignées, datées et suivies
- C. Un récit chronologique aussi long que possible
- D. Le coût financier détaillé de l'incident

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Des actions correctives concrètes, assignées, datées et suivies. Sans actions suivies, les incidents se répètent. Le récit et l'impact sont nécessaires mais ne protègent de rien en eux-mêmes.
</details>

---

## D. Observabilité

### Q23
Votre sink agrège d'organisation vers BigQuery ne contient aucune ligne depuis 2 jours. Aucune erreur visible. Cause **la plus probable** ?

- A. Le service BigQuery est en panne dans la région
- B. Le `writer_identity` n'a pas de rôle sur le dataset
- C. Les journaux d'audit sont désactivés dans l'organisation
- D. Le filtre du sink est trop large pour BigQuery

<details><summary>Réponse</summary>

**B.** Erreur classique : créer le sink sans accorder à son identité d'écriture le droit sur la destination. Vérifier la métrique `logging.googleapis.com/exports/error_count`.
</details>

### Q24
Vous voulez une alerte quand une chaîne d'erreur précise apparaît, **sans créer de métrique** intermédiaire. Option ?

- A. Un uptime check avec alerte
- B. Une alerte basée sur les journaux
- C. Une métrique basée sur les journaux
- D. Une analyse dans Cloud Trace

<details><summary>Réponse</summary>

**B.** Alerte de type "log match" avec filtre et limite de notifications. Pour des seuils de fréquence, préférer une log-based metric.
</details>

### Q25
Un dashboard Monitoring est très lent et la facture de métriques explose après l'ajout d'un label `user_id` sur une métrique personnalisée. Pourquoi ?

- A. Chaque `user_id` crée un nouveau dashboard
- B. Chaque `user_id` crée une série temporelle distincte
- C. Les labels sont interdits sur les métriques personnalisées
- D. Les labels sont facturés comme des journaux

<details><summary>Réponse</summary>

**B.** Éviter les labels non bornés ; mettre ces détails dans les **logs/traces**.
</details>

### Q26
Vous voulez une alerte de burn rate **rapide mais sans faux positifs**. Quelle configuration ?

- A. Un taux d'erreur supérieur à 0 sur une seule minute
- B. Un même burn rate sur une fenêtre longue et une courte
- C. Un seuil de CPU sur une fenêtre longue et une courte
- D. Un burn rate calculé une fois par semaine

<details><summary>Réponse</summary>

**B.** La fenêtre longue confirme que c'est significatif ; la courte permet à l'alerte de **s'éteindre vite** quand le problème est résolu.
</details>

### Q27
Vous devez isoler les logs de l'équipe Paiement : ils ne doivent être visibles que par cette équipe, sans dupliquer les données. Quelle fonction ?

- A. Un projet distinct pour chaque équipe
- B. Une log view, avec un rôle IAM sur la vue
- C. Un export BigQuery, avec un rôle sur le dataset
- D. Un filtre d'exclusion pour les autres équipes

<details><summary>Réponse</summary>

**B.** Les vues donnent accès à un sous-ensemble de logs d'un bucket, controlé par IAM.
</details>

### Q28
Pour tracer des requêtes à travers 12 microservices dont certains sont dans des langages différents, quelle approche ?

- A. Un logger maison, avec un identifiant par service
- B. OpenTelemetry, avec propagation du contexte
- C. Cloud Profiler, avec un agent par langage
- D. Des uptime checks, avec une sonde par service

<details><summary>Réponse</summary>

**B.** *Réponse complète :* OpenTelemetry avec propagation du contexte (`traceparent`) + export vers Cloud Trace, échantillonnage adapté. Standard indépendant du langage ; le contexte doit être propagé à chaque saut.
</details>

---

## E. GKE et performance

### Q29
HPA cible CPU 50 %. 5 pods, utilisation moyenne 80 %. Combien de replicas voulus ?

- A. 6
- B. **8**
- C. 10
- D. 5

<details><summary>Réponse</summary>

**B.** `ceil(5 x 80/50) = ceil(8) = 8`.
</details>

### Q30
Un Deployment a `maxSurge: 25%`, `maxUnavailable: 0`, 8 replicas. Combien de pods maximum existent pendant la mise à jour et combien sont au minimum disponibles ?

- A. 10 max, 8 min
- B. 8 max, 6 min
- C. 12 max, 6 min
- D. 9 max, 7 min

<details><summary>Réponse</summary>

**A.** `maxSurge 25 % de 8 = 2` (arrondi vers le haut) => 10 pods max ; `maxUnavailable 0` => 8 toujours disponibles.
</details>

### Q31
Des pods sont `OOMKilled` régulièrement alors que le nœud a de la mémoire libre. Cause ?

- A. Le nœud est défectueux et tue les pods
- B. La limite mémoire du conteneur est dépassée
- C. La requête CPU du conteneur est trop basse
- D. Le HPA supprime les pods trop rapidement

<details><summary>Réponse</summary>

**B.** *Réponse complète :* La limite mémoire du conteneur (`limits.memory`) est dépassée : le noyau tue le conteneur même si le nœud a de la mémoire libre. Solution : mesurer l'usage réel (Profiler/métriques), ajuster requests/limits, corriger la fuite.
</details>

### Q32 *(choisir 2)*
Un service Cloud Run subit des **pics brutaux** avec cold starts pénalisants et sature sa BDD. Quels réglages ?

- A. `min-instances` > 0 (réduit les cold starts)
- B. `max-instances` illimité
- C. `max-instances` borné en accord avec la capacité de la BDD (+ pooling)
- D. Désactiver la concurrence

<details><summary>Réponse</summary>

**A et C.** Min-instances pour la latence de démarrage ; max-instances (et pooling de connexions) pour protéger la BDD.
</details>

---

## Correction globale

| Score (/32) | Niveau |
|-------------|--------|
| 29-32 | Excellent : prêt pour l'examen |
| 24-28 | Bon : cibler les sections ratées d'approfondissement |
| < 24 | Reprendre approfondissement.md, refaire `questions.md` puis ce test |

Pour chaque erreur de calcul (Q15-Q19, Q29-Q30), **refaites le calcul à la main** : l'examen en contient peu mais ils discriminent.
