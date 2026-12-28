# Questions d'entraînement - GCP Professional Cloud DevOps Engineer

37 questions de type examen, classées par domaine. Cliquez sur "Réponse" pour afficher la correction.
Questions à choix unique sauf mention *(choisir 2)*.

> Méthode : lisez la question, **identifiez la contrainte principale** (sécurité, effort opérationnel, coût, disponibilité),
> éliminez 2 réponses, puis choisissez. Notez celles ratées et relisez le chapitre du cours correspondant.

---

## Domaine 1 - Bootstrapping de l'organisation

### Q1
Votre entreprise exige qu'**aucune VM de l'organisation** n'ait d'adresse IP externe, même si un administrateur de projet dispose du rôle Owner. Que faites-vous ?

- A. Réserver `roles/compute.instanceAdmin` à l'équipe réseau
- B. Définir l'Org Policy `compute.vmExternalIpAccess` à la racine
- C. Créer une règle de pare-feu qui bloque le trafic entrant
- D. Demander par écrit aux équipes de ne pas utiliser d'IP externe

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Définir l'Organization Policy `constraints/compute.vmExternalIpAccess` au niveau organisation. Les Organization Policies imposent des contraintes **indépendamment d'IAM** : même un Owner ne peut pas les contourner. Une règle de pare-feu ne retire pas l'IP, un rôle IAM n'est pas une garantie, et une consigne écrite n'est pas un contrôle technique.
</details>

### Q2
Un pipeline **GitHub Actions** doit déployer sur Cloud Run. La sécurité interdit les clés de compte de service JSON longue durée. Quelle solution ?

- A. Stocker la clé JSON dans les secrets GitHub et la renouveler tous les 90 jours
- B. Utiliser la **Workload Identity Federation** avec le fournisseur OIDC de GitHub
- C. Exécuter le pipeline sur une VM Compute Engine avec le compte par défaut
- D. Donner le rôle Editor à l'utilisateur qui lance le pipeline

<details><summary>Réponse</summary>

**B.** La Workload Identity Federation échange le jeton OIDC de GitHub contre des identifiants GCP **temporaires**, sans aucune clé. Le secret GitHub garde une clé (même renouvelée), la VM change l'architecture et utilise un compte trop permissif, le rôle Editor est trop large.
</details>

### Q3
Une équipe réseau centrale doit gérer **un réseau unique** partagé par 15 projets applicatifs, tandis que chaque équipe garde le contrôle de ses propres ressources. Quelle architecture ?

- A. Un VPC Peering entre les 15 projets
- B. Un VPC par projet, reliés par Cloud VPN
- C. Un Shared VPC avec 15 projets de service
- D. Un seul projet pour les 15 applications

<details><summary>Réponse</summary>

**C.** Shared VPC centralise le réseau et la sécurité réseau dans le projet hôte, tout en laissant chaque équipe gérer ses ressources dans son projet de service (rôle `compute.networkUser` sur les sous-réseaux). Le peering n'est pas transitif et décentralise la gestion ; D détruit l'isolation.
</details>

### Q4
Vous devez conserver les journaux d'audit de **tous les projets** de l'organisation pendant 7 ans, de façon **non modifiable** pour la conformité. Que configurez-vous ?

- A. Un sink par projet vers un dataset BigQuery
- B. Un sink agrégé vers un bucket Cloud Storage verrouillé
- C. Une rétention du bucket `_Required` portée à 7 ans
- D. Un export mensuel des logs, lancé à la main

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Un sink agrégé au niveau organisation (`--include-children`) vers un bucket Cloud Storage avec retention policy verrouillée (Bucket Lock). Le sink agrégé couvre tous les projets (présents et futurs) ; le Bucket Lock rend la rétention irréversible. `_Required` est fixé à 400 jours et non modifiable. Un sink par projet est fastidieux, non garanti pour les futurs projets, et non immuable.
</details>

### Q5
Des développeurs créent des clés JSON de comptes de service et les commitent par erreur dans Git. Quelle mesure **préventive** a le plus d'effet ?

- A. Former les développeurs à la gestion des clés
- B. Interdire la création de clés par une Org Policy
- C. Scanner les dépôts Git toutes les semaines
- D. Renouveler toutes les clés chaque semaine

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Activer la contrainte d'organisation `iam.disableServiceAccountKeyCreation` et utiliser des SA attachés / Workload Identity Federation. On supprime la cause : plus de création de clés possible. Les autres options sont détectives ou palliatives.
</details>

### Q6
Une équipe de développement doit pouvoir déployer des services Cloud Run en non-production mais **ne doit pas pouvoir modifier l'IAM**. Quelle approche respecte le moindre privilège ?

- A. `roles/editor` pour un groupe, sur le projet de dev
- B. `roles/owner` pour un groupe, sur le projet de dev
- C. `roles/run.developer` pour un groupe, sur le non-prod
- D. Un rôle personnalisé pour chaque utilisateur

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Rôle prédéfini `roles/run.developer` accordé à un groupe Google sur le dossier/projet non-prod. Rôle prédéfini précis, accordé à un groupe, à la portée adéquate. Editor et Owner sont trop larges ; accorder à des individus complique la gestion.
</details>

---

## Domaine 2 - CI/CD

### Q7
Un build Cloud Build doit appliquer des migrations sur une base **Cloud SQL à IP privée uniquement**. Quelle solution ?

- A. Ajouter l'IP publique de Cloud Build aux réseaux autorisés
- B. Utiliser un **private pool Cloud Build** connecté à votre VPC
- C. Ouvrir la base à Internet temporairement
- D. Exécuter les migrations à la main

<details><summary>Réponse</summary>

**B.** Les private pools exécutent les builds dans un réseau privé (peering) ayant accès aux ressources VPC. Le pool par défaut n'y a pas accès ; les IP des workers par défaut ne sont pas fixes.
</details>

### Q8
Vous voulez **garantir que seules les images construites par votre pipeline** peuvent être déployées sur GKE. Que mettez-vous en place ?

- A. Artifact Registry avec un accès en écriture restreint
- B. Binary Authorization avec un attestor du pipeline
- C. Artifact Analysis avec un scan de vulnérabilités
- D. Une vérification manuelle avant chaque déploiement

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Binary Authorization avec un attestor : le pipeline signe l'image après les tests, GKE refuse toute image non attestée. Binary Authorization applique une politique à l'admission : pas d'attestation valide = déploiement refusé. L'IAM du registre n'empêche pas de déployer une image d'ailleurs ; le scan détecte mais ne prouve pas la provenance.
</details>

### Q9
Vous devez livrer une application sur dev, puis staging, puis production, avec **approbation manuelle avant la production**, de manière managée et auditable. Quel service ?

- A. Cloud Scheduler avec un job par environnement
- B. Cloud Deploy avec `requireApproval` sur la production
- C. Un script bash lancé depuis un poste d'administration
- D. Une fonction Cloud Run déclenchée par Pub/Sub

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Cloud Deploy avec `requireApproval: true` sur la cible production. Cloud Deploy gère pipelines de livraison, promotions, approbations, rollbacks et historique. Les autres n'offrent pas ces fonctions nativement.
</details>

### Q10
Les builds Docker prennent 25 minutes car toutes les couches sont reconstruites à chaque fois. Que faire en premier ?

- A. Retirer les tests les plus longs du pipeline
- B. Activer le cache de couches et agrandir la machine
- C. Migrer le pipeline vers un autre outil de CI
- D. Désactiver les logs de build les plus verbeux

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Activer le cache de couches (Kaniko `--cache=true`) et augmenter le `machineType`. Le cache évite de reconstruire les couches inchangées ; une machine plus puissante accélère le reste. Réduire les tests dégrade la qualité.
</details>

### Q11
Vous déployez une nouvelle révision de votre service **Cloud Run** et voulez d'abord l'exposer à **10 % du trafic**, avec possibilité de revenir immédiatement en arrière. Comment ?

- A. Déployer à 100 %, puis surveiller les erreurs
- B. Déployer avec `--no-traffic`, puis répartir à 10/90
- C. Créer un second service, puis changer le DNS
- D. Réduire `--max-instances` à 10 % sur la nouvelle révision

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Déployer avec `--no-traffic`, puis `gcloud run services update-traffic --to-revisions=nouvelle=10,ancienne=90`. Cloud Run gère nativement les révisions et le fractionnement du trafic ; le rollback = remettre 100 % sur l'ancienne révision (instantané).
</details>

### Q12
Une étape de build a besoin d'un **token d'API** tiers. Comment le fournir ?

- A. En clair dans une variable de `cloudbuild.yaml`
- B. En substitution `_TOKEN` dans le trigger
- C. Dans Secret Manager, via `availableSecrets`
- D. Dans une couche de l'image Docker de build

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Le stocker dans Secret Manager et le référencer via `availableSecrets`. Secret Manager : chiffré, versionné, contrôle d'accès IAM, audité. Les substitutions apparaissent dans les logs et la configuration ; le texte en clair et la couche d'image exposent le secret.
</details>

### Q13
Vous voulez être alerté automatiquement quand une **image poussée** contient des vulnérabilités critiques, et bloquer son déploiement. Quelle combinaison ?

- A. Artifact Analysis et Binary Authorization
- B. Cloud Monitoring et une alerte par email
- C. Cloud Armor et une règle de blocage
- D. VPC Service Controls et un périmètre

<details><summary>Réponse</summary>

**A.** *Réponse complète :* Artifact Analysis (scan à la poussée) + Binary Authorization (attestation conditionnée au résultat du scan). Le scan détecte, Binary Authorization applique le blocage. Cloud Armor protège des attaques web ; VPC-SC protège contre l'exfiltration.
</details>

### Q14
La configuration d'un cluster GKE **dérive** car des administrateurs appliquent des modifications manuelles avec `kubectl`. Vous voulez que Git soit la source de vérité et que la dérive soit corrigée automatiquement. Que faites-vous ?

- A. Un rôle RBAC qui interdit `kubectl` aux développeurs
- B. Config Sync, qui réconcilie le cluster avec Git
- C. Une recréation du cluster chaque semaine
- D. Un wiki qui documente la configuration attendue

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Adopter Config Sync (ou Argo CD/Flux) : l'agent réconcilie en continu le cluster avec le dépôt Git. GitOps : état désiré dans Git, réconciliation continue, historique et rollback via Git.
</details>

### Q15
Une application critique nécessite un **rollback instantané** et la possibilité de **tester complètement le nouvel environnement** avant d'y envoyer du trafic. Le budget autorise de doubler temporairement les ressources. Quelle stratégie ?

- A. Rolling update
- B. Recreate
- C. **Blue/Green**
- D. Canary à 1 %

<details><summary>Réponse</summary>

**C.** Blue/green : deux environnements complets, bascule du trafic, retour immédiat. Le rolling est plus lent à annuler ; recreate cause une coupure ; le canary ne teste pas un environnement complet avant exposition.
</details>

---

## Domaine 3 - SRE

### Q16
Votre SLO de disponibilité est de **99,9 % sur 30 jours**. Quel est l'error budget en temps d'indisponibilité ?

- A. 4,3 minutes
- B. **43,2 minutes**
- C. 7,2 heures
- D. 8,76 heures

<details><summary>Réponse</summary>

**B.** 0,1 % de 30 j x 24 h x 60 min = 43 200 min x 0,001 = 43,2 min. (8,76 h correspond à 99,9 % **par an**.)
</details>

### Q17
Une équipe a consommé **100 % de l'error budget** du mois, à cause de plusieurs releases défectueuses. Selon les pratiques SRE, que faire ?

- A. Poursuivre les releases promises aux clients
- B. Geler les releases et prioriser la stabilité
- C. Relever le SLO à 99,99 % pour le mois suivant
- D. Supprimer des alertes pour réduire le bruit

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Geler les releases non liées à la fiabilité et se concentrer sur la stabilité/automatisation. C'est le rôle de l'error budget policy : budget épuisé = priorité à la fiabilité. Resserrer le SLO n'aide pas, supprimer l'alerting est dangereux.
</details>

### Q18
Quel est le **meilleur SLI** de disponibilité pour une API publique ?

- A. L'utilisation CPU moyenne des serveurs
- B. Le nombre de pods en état Running
- C. La proportion de requêtes valides réussies
- D. Le temps de réponse moyen de l'API

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Proportion de requêtes valides réussies (non-5xx), mesurée au load balancer. Un bon SLI mesure l'expérience utilisateur : `bons evenements / evenements valides`, au plus près de l'utilisateur (le LB). CPU et nombre de pods sont des causes/ressources, pas des symptômes ; la moyenne masque les latences extrêmes.
</details>

### Q19
Pendant un incident majeur, l'ingénieur d'astreinte le plus senior veut à la fois **coordonner l'équipe, communiquer avec la direction et dépanner**. Que recommande l'approche SRE ?

- A. Garder une seule personne pour aller plus vite
- B. Séparer coordination, action et communication
- C. Attendre que l'incident se résolve de lui-même
- D. Laisser chacun modifier la production librement

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Séparer les rôles : un Incident Commander qui coordonne, un Operations Lead qui agit, un Communications Lead. Le cumul de rôles dégrade la prise de décision. Un seul Operations Lead modifie la production pour éviter les actions concurrentes ; l'IC garde la vue d'ensemble.
</details>

### Q20
Après un incident, la direction demande **qui est responsable** pour le sanctionner. Quelle est la bonne approche de postmortem ?

- A. Un postmortem qui nomme l'ingénieur responsable
- B. Un postmortem sans blâme, avec des actions suivies
- C. Aucun postmortem, pour ne froisser personne
- D. Un postmortem réservé aux membres de la direction

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Postmortem sans blâme : analyser les causes systémiques et définir des actions correctives avec responsables et échéances. Le blâme décourage la transparence. On cherche pourquoi le système a permis l'erreur et on corrige le système.
</details>

### Q21
Un SRE passe 70 % de son temps à redémarrer manuellement des services et à mettre à jour des certificats à la main. Quel est le problème principal et la réponse ?

- A. C'est la norme : garder cette répartition du temps
- B. C'est du toil : automatiser et traiter les causes
- C. C'est un sous-effectif : recruter pour ces tâches
- D. C'est un excès de certificats : les désactiver

<details><summary>Réponse</summary>

**B.** *Réponse complète :* C'est du toil (> 50 %) : il faut automatiser et éliminer les causes. Tâches manuelles, répétitives, automatisables, sans valeur durable = toil. L'objectif est de garder le toil sous 50 % et de le réduire par l'ingénierie.
</details>

### Q22
Un service A appelle un service B qui est partiellement en panne. A réessaie immédiatement et sans limite, et B s'effondre complètement. Quelle amélioration ?

- A. Un nombre de réessais plus élevé, sans délai
- B. Un backoff exponentiel avec jitter et un circuit breaker
- C. Une suppression des timeouts coté A
- D. Un plus grand nombre de threads coté A

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Retries avec backoff exponentiel et jitter, plus circuit breaker et timeouts. Le backoff avec jitter étale les tentatives et évite le "retry storm" ; le circuit breaker laisse B se rétablir.
</details>

### Q23
Une nouvelle version vient d'être déployée et le taux d'erreur monte à 15 %. Une cause possible est identifiée mais pas confirmée. Quelle est la **première action** ?

- A. Confirmer la cause racine, puis revenir en arrière
- B. Revenir à la version précédente, puis investiguer
- C. Rédiger le postmortem, puis corriger le code
- D. Couper la supervision, puis redéployer

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Faire un rollback vers la version précédente pour atténuer l'impact, puis investiguer. Mitigation d'abord, cause racine ensuite. Un rollback est rapide et à faible risque.
</details>

---

## Domaine 4 - Supervision

### Q24
Vous voulez être prévenu **rapidement** quand le service consomme son error budget trop vite, tout en évitant les faux positifs. Quelle alerte ?

- A. Une alerte de CPU > 80 % pendant 1 minute
- B. Une alerte de burn rate à deux fenêtres
- C. Une alerte à chaque réponse 5xx
- D. Une alerte hebdomadaire par email

<details><summary>Réponse</summary>

**B.** Exemple : burn rate 14,4 sur 1 h **et** sur 5 min pour une page. La fenêtre longue limite les faux positifs, la courte permet de s'éteindre vite après résolution. Les alertes sur causes (CPU) ou sur chaque erreur 5xx génèrent du bruit.
</details>

### Q25
L'équipe sécurité veut analyser les journaux d'audit de toute l'organisation avec des **requêtes SQL**. Que faire ?

- A. Lire les logs dans l'explorateur de journaux
- B. Créer un sink agrégé vers BigQuery
- C. Exporter vers Cloud Storage et ouvrir les fichiers
- D. Envoyer les logs vers Cloud Trace

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Créer un sink agrégé vers BigQuery (ou utiliser Log Analytics sur un bucket mis à niveau). Sink vers BigQuery ou Log Analytics = requêtes SQL à grande échelle. Cloud Trace concerne la latence, pas les journaux d'audit.
</details>

### Q26
La facture Cloud Logging est élevée à cause de millions de logs de **health checks** sans valeur. Comment la réduire sans perdre les logs utiles ?

- A. Une désactivation de l'API Cloud Logging
- B. Un filtre d'exclusion sur le sink `_Default`
- C. Une rétention de 1 jour pour tous les logs
- D. Un second sink vers un bucket Cloud Storage

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Ajouter un filtre d'exclusion sur le sink `_Default` pour ces logs. Les exclusions évitent le stockage des entrées ciblées, donc leur coût, sans toucher au reste.
</details>

### Q27
Vous gérez 12 projets (dev, staging, prod de 4 applications) et voulez **un seul tableau de bord** et des alertes couvrant toutes les métriques. Quelle fonction utilisez-vous ?

- A. Un dashboard distinct dans chaque projet
- B. Un metrics scope qui inclut les 12 projets
- C. Un export des métriques vers BigQuery
- D. Un script qui agrège les métriques

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Un projet de scoping avec un metrics scope incluant les 12 projets. Le metrics scope permet à un projet de visualiser et d'alerter sur les métriques de plusieurs projets.
</details>

### Q28
Vous voulez déclencher une alerte quand le message **"payment failed"** apparaît plus de 50 fois par minute dans les logs applicatifs. Comment ?

- A. Un uptime check sur l'API, puis une alerte
- B. Une métrique basée sur les journaux, puis une alerte
- C. Un sink vers Pub/Sub, puis un tableau de bord
- D. Un groupe d'erreurs dans Error Reporting

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Créer une métrique basée sur les journaux (compteur) puis une alerte sur cette métrique. Une log-based metric transforme un motif de log en série temporelle exploitable par Cloud Monitoring.
</details>

### Q29
Des auditeurs signalent qu'ils ne voient **aucune lecture d'objets** Cloud Storage dans les journaux d'audit. Pourquoi ?

- A. Les Admin Activity logs ne sont pas activés par défaut
- B. Les Data Access logs ne sont pas activés par défaut
- C. Cloud Storage ne produit pas de journaux d'audit
- D. Les journaux de lecture expirent après une heure

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Les Data Access audit logs ne sont pas activés par défaut (sauf BigQuery) et doivent être activés explicitement. Seuls Admin Activity et System Event sont activés par défaut. Data Access doit être activé (coûts à anticiper) via IAM > Audit Logs.
</details>

### Q30
Votre équipe utilise déjà **Prometheus** et PromQL sur GKE et veut éviter de gérer des serveurs Prometheus. Quelle solution ?

- A. Héberger Prometheus sur une VM
- B. **Google Cloud Managed Service for Prometheus**
- C. Réécrire tous les tableaux de bord dans un autre outil
- D. Utiliser uniquement Cloud Trace

<details><summary>Réponse</summary>

**B.** Collecte compatible Prometheus, stockage managé, requêtes PromQL, intégré à Cloud Monitoring.
</details>

---

## Domaine 5 - Performance

### Q31
En production, le CPU d'un service est élevé et vous devez savoir **quelles fonctions du code** en sont responsables, avec un impact minimal sur la performance. Quel outil ?

- A. Cloud Trace
- B. **Cloud Profiler**
- C. Error Reporting
- D. Uptime check

<details><summary>Réponse</summary>

**B.** Profilage continu à faible surcoût, par fonction. Trace montre la latence entre services (quel appel), pas quelle fonction consomme le CPU.
</details>

### Q32
Une requête traverse 8 microservices et la latence globale est élevée. Comment trouver **quel service** ajoute le plus de latence ?

- A. Cloud Profiler
- B. Cloud Trace
- C. Cloud Logging
- D. Error Reporting

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Cloud Trace (traces distribuées via OpenTelemetry). Les traces montrent la décomposition en spans par service. On utilise ensuite Profiler pour descendre au niveau du code.
</details>

### Q33
Un MIG démarre des VM qui mettent 4 minutes à être prêtes. L'autoscaler en ajoute beaucoup trop pendant le démarrage car il mesure des VM encore non prêtes. Que configurer ?

- A. Une taille maximale du MIG fixée à 1
- B. Une période d'initialisation plus longue
- C. Une désactivation de l'autoscaler la nuit
- D. Des disques de démarrage plus petits

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Définir une période d'initialisation (cool-down) adaptée au temps de démarrage. La période d'initialisation évite de prendre en compte les métriques des VM en cours de démarrage.
</details>

### Q34
Des pods GKE restent en état **Pending** car aucun nœud n'a assez de ressources. Quel composant doit résoudre cela automatiquement ?

- A. Horizontal Pod Autoscaler
- B. Vertical Pod Autoscaler
- C. Cluster Autoscaler
- D. Cloud NAT

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Cluster Autoscaler (ou node auto-provisioning / Autopilot). Il ajoute des nœuds quand des pods ne peuvent pas être planifiés. HPA ajuste le nombre de replicas, VPA les requests/limits.
</details>

### Q35
Un traitement batch de nuit est **tolérant aux interruptions** et doit coûter le moins possible. Quelle option de compute ?

- A. VM On-Demand standard
- B. **Spot VMs**
- C. Committed Use Discount sur 3 ans
- D. Sole-tenant nodes

<details><summary>Réponse</summary>

**B.** Les Spot VMs offrent de fortes remises pour des charges interruptibles. Un CUD est pertinent pour une charge **continue et prévisible**.
</details>

### Q36
Une application web a des utilisateurs en Europe, Asie et Amérique. Le contenu statique est servi lentement. Quelle architecture réduit la latence et la charge sur l'origine ?

- A. Un seul serveur puissant en Europe
- B. **Load balancer global avec Cloud CDN**
- C. Cloud VPN
- D. Plus de disques SSD

<details><summary>Réponse</summary>

**B.** Anycast + cache en périphérie rapprochent le contenu des utilisateurs et soulagent l'origine.
</details>

### Q37 *(choisir 2)*
Pour **accélérer** un pipeline Cloud Build lent, quelles actions sont pertinentes ?

- A. Exécuter les étapes indépendantes **en parallèle** avec `waitFor`
- B. Supprimer les tests unitaires
- C. Utiliser un **cache** des dépendances/couches et un `machineType` plus puissant
- D. Désactiver Artifact Registry

<details><summary>Réponse</summary>

**A et C.** Parallélisme et cache/machine plus puissante accélèrent sans dégrader la qualité. B dégrade la qualité ; D n'a pas de sens.
</details>

---

## Grille d'auto-évaluation

| Score | Niveau |
|-------|--------|
| 33-37 | Prêt : passez des practice exams officiels |
| 26-32 | Bon : revoyez les domaines où vous avez perdu des points |
| < 26 | Reprenez le cours (surtout SRE et Cloud Build/Deploy) puis refaites le test |

## Pour aller plus loin
- Exam guide officiel et questions d'exemple : page de certification Google Cloud
- Qwiklabs / Cloud Skills Boost : labs *Cloud Build*, *Cloud Deploy*, *SLO monitoring*, *Binary Authorization*
- *The SRE Workbook* : chapitres "Implementing SLOs" et "Alerting on SLOs"
