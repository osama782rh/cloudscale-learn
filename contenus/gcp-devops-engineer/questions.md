# Questions d'entrainement - GCP Professional Cloud DevOps Engineer

37 questions de type examen, classees par domaine. Cliquez sur "Reponse" pour afficher la correction.
Questions a choix unique sauf mention *(choisir 2)*.

> Methode : lisez la question, **identifiez la contrainte principale** (securite, effort operationnel, cout, disponibilite),
> eliminez 2 reponses, puis choisissez. Notez celles ratees et relisez le chapitre du cours correspondant.

---

## Domaine 1 - Bootstrapping de l'organisation

### Q1
Votre entreprise exige qu'**aucune VM de l'organisation** n'ait d'adresse IP externe, meme si un administrateur de projet dispose du role Owner. Que faites-vous ?

- A. Reserver `roles/compute.instanceAdmin` a l'equipe reseau
- B. Definir l'Org Policy `compute.vmExternalIpAccess` a la racine
- C. Creer une regle de pare-feu qui bloque le trafic entrant
- D. Demander par ecrit aux equipes de ne pas utiliser d'IP externe

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Definir l'Organization Policy `constraints/compute.vmExternalIpAccess` au niveau organisation. Les Organization Policies imposent des contraintes **independamment d'IAM** : meme un Owner ne peut pas les contourner. Une regle de pare-feu ne retire pas l'IP, un role IAM n'est pas une garantie, et une consigne ecrite n'est pas un controle technique.
</details>

### Q2
Un pipeline **GitHub Actions** doit deployer sur Cloud Run. La securite interdit les cles de compte de service JSON longue duree. Quelle solution ?

- A. Stocker la cle JSON dans les secrets GitHub et la renouveler tous les 90 jours
- B. Utiliser la **Workload Identity Federation** avec le fournisseur OIDC de GitHub
- C. Executer le pipeline sur une VM Compute Engine avec le compte par defaut
- D. Donner le role Editor a l'utilisateur qui lance le pipeline

<details><summary>Reponse</summary>

**B.** La Workload Identity Federation echange le jeton OIDC de GitHub contre des identifiants GCP **temporaires**, sans aucune cle. Le secret GitHub garde une cle (meme renouvelee), la VM change l'architecture et utilise un compte trop permissif, le role Editor est trop large.
</details>

### Q3
Une equipe reseau centrale doit gerer **un reseau unique** partage par 15 projets applicatifs, tandis que chaque equipe garde le controle de ses propres ressources. Quelle architecture ?

- A. Un VPC Peering entre les 15 projets
- B. Un VPC par projet, relies par Cloud VPN
- C. Un Shared VPC avec 15 projets de service
- D. Un seul projet pour les 15 applications

<details><summary>Reponse</summary>

**C.** Shared VPC centralise le reseau et la securite reseau dans le projet hote, tout en laissant chaque equipe gerer ses ressources dans son projet de service (role `compute.networkUser` sur les sous-reseaux). Le peering n'est pas transitif et decentralise la gestion ; D detruit l'isolation.
</details>

### Q4
Vous devez conserver les journaux d'audit de **tous les projets** de l'organisation pendant 7 ans, de facon **non modifiable** pour la conformite. Que configurez-vous ?

- A. Un sink par projet vers un dataset BigQuery
- B. Un sink agrege vers un bucket Cloud Storage verrouille
- C. Une retention du bucket `_Required` portee a 7 ans
- D. Un export mensuel des logs, lance a la main

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Un sink agrege au niveau organisation (`--include-children`) vers un bucket Cloud Storage avec retention policy verrouillee (Bucket Lock). Le sink agrege couvre tous les projets (presents et futurs) ; le Bucket Lock rend la retention irreversible. `_Required` est fixe a 400 jours et non modifiable. Un sink par projet est fastidieux, non garanti pour les futurs projets, et non immuable.
</details>

### Q5
Des developpeurs creent des cles JSON de comptes de service et les commitent par erreur dans Git. Quelle mesure **preventive** a le plus d'effet ?

- A. Former les developpeurs a la gestion des cles
- B. Interdire la creation de cles par une Org Policy
- C. Scanner les depots Git toutes les semaines
- D. Renouveler toutes les cles chaque semaine

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Activer la contrainte d'organisation `iam.disableServiceAccountKeyCreation` et utiliser des SA attaches / Workload Identity Federation. On supprime la cause : plus de creation de cles possible. Les autres options sont detectives ou palliatives.
</details>

### Q6
Une equipe de developpement doit pouvoir deployer des services Cloud Run en non-production mais **ne doit pas pouvoir modifier l'IAM**. Quelle approche respecte le moindre privilege ?

- A. `roles/editor` pour un groupe, sur le projet de dev
- B. `roles/owner` pour un groupe, sur le projet de dev
- C. `roles/run.developer` pour un groupe, sur le non-prod
- D. Un role personnalise pour chaque utilisateur

<details><summary>Reponse</summary>

**C.** *Reponse complete :* Role predefini `roles/run.developer` accorde a un groupe Google sur le dossier/projet non-prod. Role predefini precis, accorde a un groupe, a la portee adequate. Editor et Owner sont trop larges ; accorder a des individus complique la gestion.
</details>

---

## Domaine 2 - CI/CD

### Q7
Un build Cloud Build doit appliquer des migrations sur une base **Cloud SQL a IP privee uniquement**. Quelle solution ?

- A. Ajouter l'IP publique de Cloud Build aux reseaux autorises
- B. Utiliser un **private pool Cloud Build** connecte a votre VPC
- C. Ouvrir la base a Internet temporairement
- D. Executer les migrations a la main

<details><summary>Reponse</summary>

**B.** Les private pools executent les builds dans un reseau prive (peering) ayant acces aux ressources VPC. Le pool par defaut n'y a pas acces ; les IP des workers par defaut ne sont pas fixes.
</details>

### Q8
Vous voulez **garantir que seules les images construites par votre pipeline** peuvent etre deployees sur GKE. Que mettez-vous en place ?

- A. Artifact Registry avec un acces en ecriture restreint
- B. Binary Authorization avec un attestor du pipeline
- C. Artifact Analysis avec un scan de vulnerabilites
- D. Une verification manuelle avant chaque deploiement

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Binary Authorization avec un attestor : le pipeline signe l'image apres les tests, GKE refuse toute image non attestee. Binary Authorization applique une politique a l'admission : pas d'attestation valide = deploiement refuse. L'IAM du registre n'empeche pas de deployer une image d'ailleurs ; le scan detecte mais ne prouve pas la provenance.
</details>

### Q9
Vous devez livrer une application sur dev, puis staging, puis production, avec **approbation manuelle avant la production**, de maniere managee et auditable. Quel service ?

- A. Cloud Scheduler avec un job par environnement
- B. Cloud Deploy avec `requireApproval` sur la production
- C. Un script bash lance depuis un poste d'administration
- D. Une fonction Cloud Run declenchee par Pub/Sub

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Cloud Deploy avec `requireApproval: true` sur la cible production. Cloud Deploy gere pipelines de livraison, promotions, approbations, rollbacks et historique. Les autres n'offrent pas ces fonctions nativement.
</details>

### Q10
Les builds Docker prennent 25 minutes car toutes les couches sont reconstruites a chaque fois. Que faire en premier ?

- A. Retirer les tests les plus longs du pipeline
- B. Activer le cache de couches et agrandir la machine
- C. Migrer le pipeline vers un autre outil de CI
- D. Desactiver les logs de build les plus verbeux

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Activer le cache de couches (Kaniko `--cache=true`) et augmenter le `machineType`. Le cache evite de reconstruire les couches inchangees ; une machine plus puissante accelere le reste. Reduire les tests degrade la qualite.
</details>

### Q11
Vous deployez une nouvelle revision de votre service **Cloud Run** et voulez d'abord l'exposer a **10 % du trafic**, avec possibilite de revenir immediatement en arriere. Comment ?

- A. Deployer a 100 %, puis surveiller les erreurs
- B. Deployer avec `--no-traffic`, puis repartir a 10/90
- C. Creer un second service, puis changer le DNS
- D. Reduire `--max-instances` a 10 % sur la nouvelle revision

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Deployer avec `--no-traffic`, puis `gcloud run services update-traffic --to-revisions=nouvelle=10,ancienne=90`. Cloud Run gere nativement les revisions et le fractionnement du trafic ; le rollback = remettre 100 % sur l'ancienne revision (instantane).
</details>

### Q12
Une etape de build a besoin d'un **token d'API** tiers. Comment le fournir ?

- A. En clair dans une variable de `cloudbuild.yaml`
- B. En substitution `_TOKEN` dans le trigger
- C. Dans Secret Manager, via `availableSecrets`
- D. Dans une couche de l'image Docker de build

<details><summary>Reponse</summary>

**C.** *Reponse complete :* Le stocker dans Secret Manager et le referencer via `availableSecrets`. Secret Manager : chiffre, versionne, controle d'acces IAM, audite. Les substitutions apparaissent dans les logs et la configuration ; le texte en clair et la couche d'image exposent le secret.
</details>

### Q13
Vous voulez etre alerte automatiquement quand une **image poussee** contient des vulnerabilites critiques, et bloquer son deploiement. Quelle combinaison ?

- A. Artifact Analysis et Binary Authorization
- B. Cloud Monitoring et une alerte par email
- C. Cloud Armor et une regle de blocage
- D. VPC Service Controls et un perimetre

<details><summary>Reponse</summary>

**A.** *Reponse complete :* Artifact Analysis (scan a la poussee) + Binary Authorization (attestation conditionnee au resultat du scan). Le scan detecte, Binary Authorization applique le blocage. Cloud Armor protege des attaques web ; VPC-SC protege contre l'exfiltration.
</details>

### Q14
La configuration d'un cluster GKE **derive** car des administrateurs appliquent des modifications manuelles avec `kubectl`. Vous voulez que Git soit la source de verite et que la derive soit corrigee automatiquement. Que faites-vous ?

- A. Un role RBAC qui interdit `kubectl` aux developpeurs
- B. Config Sync, qui reconcilie le cluster avec Git
- C. Une recreation du cluster chaque semaine
- D. Un wiki qui documente la configuration attendue

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Adopter Config Sync (ou Argo CD/Flux) : l'agent reconcilie en continu le cluster avec le depot Git. GitOps : etat desire dans Git, reconciliation continue, historique et rollback via Git.
</details>

### Q15
Une application critique necessite un **rollback instantane** et la possibilite de **tester completement le nouvel environnement** avant d'y envoyer du trafic. Le budget autorise de doubler temporairement les ressources. Quelle strategie ?

- A. Rolling update
- B. Recreate
- C. **Blue/Green**
- D. Canary a 1 %

<details><summary>Reponse</summary>

**C.** Blue/green : deux environnements complets, bascule du trafic, retour immediat. Le rolling est plus lent a annuler ; recreate cause une coupure ; le canary ne teste pas un environnement complet avant exposition.
</details>

---

## Domaine 3 - SRE

### Q16
Votre SLO de disponibilite est de **99,9 % sur 30 jours**. Quel est l'error budget en temps d'indisponibilite ?

- A. 4,3 minutes
- B. **43,2 minutes**
- C. 7,2 heures
- D. 8,76 heures

<details><summary>Reponse</summary>

**B.** 0,1 % de 30 j x 24 h x 60 min = 43 200 min x 0,001 = 43,2 min. (8,76 h correspond a 99,9 % **par an**.)
</details>

### Q17
Une equipe a consomme **100 % de l'error budget** du mois, a cause de plusieurs releases defectueuses. Selon les pratiques SRE, que faire ?

- A. Poursuivre les releases promises aux clients
- B. Geler les releases et prioriser la stabilite
- C. Relever le SLO a 99,99 % pour le mois suivant
- D. Supprimer des alertes pour reduire le bruit

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Geler les releases non liees a la fiabilite et se concentrer sur la stabilite/automatisation. C'est le role de l'error budget policy : budget epuise = priorite a la fiabilite. Resserrer le SLO n'aide pas, supprimer l'alerting est dangereux.
</details>

### Q18
Quel est le **meilleur SLI** de disponibilite pour une API publique ?

- A. L'utilisation CPU moyenne des serveurs
- B. Le nombre de pods en etat Running
- C. La proportion de requetes valides reussies
- D. Le temps de reponse moyen de l'API

<details><summary>Reponse</summary>

**C.** *Reponse complete :* Proportion de requetes valides reussies (non-5xx), mesuree au load balancer. Un bon SLI mesure l'experience utilisateur : `bons evenements / evenements valides`, au plus pres de l'utilisateur (le LB). CPU et nombre de pods sont des causes/ressources, pas des symptomes ; la moyenne masque les latences extremes.
</details>

### Q19
Pendant un incident majeur, l'ingenieur d'astreinte le plus senior veut a la fois **coordonner l'equipe, communiquer avec la direction et depanner**. Que recommande l'approche SRE ?

- A. Garder une seule personne pour aller plus vite
- B. Separer coordination, action et communication
- C. Attendre que l'incident se resolve de lui-meme
- D. Laisser chacun modifier la production librement

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Separer les roles : un Incident Commander qui coordonne, un Operations Lead qui agit, un Communications Lead. Le cumul de roles degrade la prise de decision. Un seul Operations Lead modifie la production pour eviter les actions concurrentes ; l'IC garde la vue d'ensemble.
</details>

### Q20
Apres un incident, la direction demande **qui est responsable** pour le sanctionner. Quelle est la bonne approche de postmortem ?

- A. Un postmortem qui nomme l'ingenieur responsable
- B. Un postmortem sans blame, avec des actions suivies
- C. Aucun postmortem, pour ne froisser personne
- D. Un postmortem reserve aux membres de la direction

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Postmortem sans blame : analyser les causes systemiques et definir des actions correctives avec responsables et echeances. Le blame decourage la transparence. On cherche pourquoi le systeme a permis l'erreur et on corrige le systeme.
</details>

### Q21
Un SRE passe 70 % de son temps a redemarrer manuellement des services et a mettre a jour des certificats a la main. Quel est le probleme principal et la reponse ?

- A. C'est la norme : garder cette repartition du temps
- B. C'est du toil : automatiser et traiter les causes
- C. C'est un sous-effectif : recruter pour ces taches
- D. C'est un exces de certificats : les desactiver

<details><summary>Reponse</summary>

**B.** *Reponse complete :* C'est du toil (> 50 %) : il faut automatiser et eliminer les causes. Taches manuelles, repetitives, automatisables, sans valeur durable = toil. L'objectif est de garder le toil sous 50 % et de le reduire par l'ingenierie.
</details>

### Q22
Un service A appelle un service B qui est partiellement en panne. A reessaie immediatement et sans limite, et B s'effondre completement. Quelle amelioration ?

- A. Un nombre de reessais plus eleve, sans delai
- B. Un backoff exponentiel avec jitter et un circuit breaker
- C. Une suppression des timeouts cote A
- D. Un plus grand nombre de threads cote A

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Retries avec backoff exponentiel et jitter, plus circuit breaker et timeouts. Le backoff avec jitter etale les tentatives et evite le "retry storm" ; le circuit breaker laisse B se retablir.
</details>

### Q23
Une nouvelle version vient d'etre deployee et le taux d'erreur monte a 15 %. Une cause possible est identifiee mais pas confirmee. Quelle est la **premiere action** ?

- A. Confirmer la cause racine, puis revenir en arriere
- B. Revenir a la version precedente, puis investiguer
- C. Rediger le postmortem, puis corriger le code
- D. Couper la supervision, puis redeployer

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Faire un rollback vers la version precedente pour attenuer l'impact, puis investiguer. Mitigation d'abord, cause racine ensuite. Un rollback est rapide et a faible risque.
</details>

---

## Domaine 4 - Supervision

### Q24
Vous voulez etre prevenu **rapidement** quand le service consomme son error budget trop vite, tout en evitant les faux positifs. Quelle alerte ?

- A. Une alerte de CPU > 80 % pendant 1 minute
- B. Une alerte de burn rate a deux fenetres
- C. Une alerte a chaque reponse 5xx
- D. Une alerte hebdomadaire par email

<details><summary>Reponse</summary>

**B.** Exemple : burn rate 14,4 sur 1 h **et** sur 5 min pour une page. La fenetre longue limite les faux positifs, la courte permet de s'eteindre vite apres resolution. Les alertes sur causes (CPU) ou sur chaque erreur 5xx generent du bruit.
</details>

### Q25
L'equipe securite veut analyser les journaux d'audit de toute l'organisation avec des **requetes SQL**. Que faire ?

- A. Lire les logs dans l'explorateur de journaux
- B. Creer un sink agrege vers BigQuery
- C. Exporter vers Cloud Storage et ouvrir les fichiers
- D. Envoyer les logs vers Cloud Trace

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Creer un sink agrege vers BigQuery (ou utiliser Log Analytics sur un bucket mis a niveau). Sink vers BigQuery ou Log Analytics = requetes SQL a grande echelle. Cloud Trace concerne la latence, pas les journaux d'audit.
</details>

### Q26
La facture Cloud Logging est elevee a cause de millions de logs de **health checks** sans valeur. Comment la reduire sans perdre les logs utiles ?

- A. Une desactivation de l'API Cloud Logging
- B. Un filtre d'exclusion sur le sink `_Default`
- C. Une retention de 1 jour pour tous les logs
- D. Un second sink vers un bucket Cloud Storage

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Ajouter un filtre d'exclusion sur le sink `_Default` pour ces logs. Les exclusions evitent le stockage des entrees ciblees, donc leur cout, sans toucher au reste.
</details>

### Q27
Vous gerez 12 projets (dev, staging, prod de 4 applications) et voulez **un seul tableau de bord** et des alertes couvrant toutes les metriques. Quelle fonction utilisez-vous ?

- A. Un dashboard distinct dans chaque projet
- B. Un metrics scope qui inclut les 12 projets
- C. Un export des metriques vers BigQuery
- D. Un script qui agrege les metriques

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Un projet de scoping avec un metrics scope incluant les 12 projets. Le metrics scope permet a un projet de visualiser et d'alerter sur les metriques de plusieurs projets.
</details>

### Q28
Vous voulez declencher une alerte quand le message **"payment failed"** apparait plus de 50 fois par minute dans les logs applicatifs. Comment ?

- A. Un uptime check sur l'API, puis une alerte
- B. Une metrique basee sur les journaux, puis une alerte
- C. Un sink vers Pub/Sub, puis un tableau de bord
- D. Un groupe d'erreurs dans Error Reporting

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Creer une metrique basee sur les journaux (compteur) puis une alerte sur cette metrique. Une log-based metric transforme un motif de log en serie temporelle exploitable par Cloud Monitoring.
</details>

### Q29
Des auditeurs signalent qu'ils ne voient **aucune lecture d'objets** Cloud Storage dans les journaux d'audit. Pourquoi ?

- A. Les Admin Activity logs ne sont pas actives par defaut
- B. Les Data Access logs ne sont pas actives par defaut
- C. Cloud Storage ne produit pas de journaux d'audit
- D. Les journaux de lecture expirent apres une heure

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Les Data Access audit logs ne sont pas actives par defaut (sauf BigQuery) et doivent etre actives explicitement. Seuls Admin Activity et System Event sont actives par defaut. Data Access doit etre active (couts a anticiper) via IAM > Audit Logs.
</details>

### Q30
Votre equipe utilise deja **Prometheus** et PromQL sur GKE et veut eviter de gerer des serveurs Prometheus. Quelle solution ?

- A. Heberger Prometheus sur une VM
- B. **Google Cloud Managed Service for Prometheus**
- C. Reecrire tous les tableaux de bord dans un autre outil
- D. Utiliser uniquement Cloud Trace

<details><summary>Reponse</summary>

**B.** Collecte compatible Prometheus, stockage manage, requetes PromQL, integre a Cloud Monitoring.
</details>

---

## Domaine 5 - Performance

### Q31
En production, le CPU d'un service est eleve et vous devez savoir **quelles fonctions du code** en sont responsables, avec un impact minimal sur la performance. Quel outil ?

- A. Cloud Trace
- B. **Cloud Profiler**
- C. Error Reporting
- D. Uptime check

<details><summary>Reponse</summary>

**B.** Profilage continu a faible surcout, par fonction. Trace montre la latence entre services (quel appel), pas quelle fonction consomme le CPU.
</details>

### Q32
Une requete traverse 8 microservices et la latence globale est elevee. Comment trouver **quel service** ajoute le plus de latence ?

- A. Cloud Profiler
- B. Cloud Trace
- C. Cloud Logging
- D. Error Reporting

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Cloud Trace (traces distribuees via OpenTelemetry). Les traces montrent la decomposition en spans par service. On utilise ensuite Profiler pour descendre au niveau du code.
</details>

### Q33
Un MIG demarre des VM qui mettent 4 minutes a etre pretes. L'autoscaler en ajoute beaucoup trop pendant le demarrage car il mesure des VM encore non pretes. Que configurer ?

- A. Une taille maximale du MIG fixee a 1
- B. Une periode d'initialisation plus longue
- C. Une desactivation de l'autoscaler la nuit
- D. Des disques de demarrage plus petits

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Definir une periode d'initialisation (cool-down) adaptee au temps de demarrage. La periode d'initialisation evite de prendre en compte les metriques des VM en cours de demarrage.
</details>

### Q34
Des pods GKE restent en etat **Pending** car aucun noeud n'a assez de ressources. Quel composant doit resoudre cela automatiquement ?

- A. Horizontal Pod Autoscaler
- B. Vertical Pod Autoscaler
- C. Cluster Autoscaler
- D. Cloud NAT

<details><summary>Reponse</summary>

**C.** *Reponse complete :* Cluster Autoscaler (ou node auto-provisioning / Autopilot). Il ajoute des noeuds quand des pods ne peuvent pas etre planifies. HPA ajuste le nombre de replicas, VPA les requests/limits.
</details>

### Q35
Un traitement batch de nuit est **tolerant aux interruptions** et doit couter le moins possible. Quelle option de compute ?

- A. VM On-Demand standard
- B. **Spot VMs**
- C. Committed Use Discount sur 3 ans
- D. Sole-tenant nodes

<details><summary>Reponse</summary>

**B.** Les Spot VMs offrent de fortes remises pour des charges interruptibles. Un CUD est pertinent pour une charge **continue et previsible**.
</details>

### Q36
Une application web a des utilisateurs en Europe, Asie et Amerique. Le contenu statique est servi lentement. Quelle architecture reduit la latence et la charge sur l'origine ?

- A. Un seul serveur puissant en Europe
- B. **Load balancer global avec Cloud CDN**
- C. Cloud VPN
- D. Plus de disques SSD

<details><summary>Reponse</summary>

**B.** Anycast + cache en peripherie rapprochent le contenu des utilisateurs et soulagent l'origine.
</details>

### Q37 *(choisir 2)*
Pour **accelerer** un pipeline Cloud Build lent, quelles actions sont pertinentes ?

- A. Executer les etapes independantes **en parallele** avec `waitFor`
- B. Supprimer les tests unitaires
- C. Utiliser un **cache** des dependances/couches et un `machineType` plus puissant
- D. Desactiver Artifact Registry

<details><summary>Reponse</summary>

**A et C.** Parallelisme et cache/machine plus puissante accelerent sans degrader la qualite. B degrade la qualite ; D n'a pas de sens.
</details>

---

## Grille d'auto-evaluation

| Score | Niveau |
|-------|--------|
| 33-37 | Pret : passez des practice exams officiels |
| 26-32 | Bon : revoyez les domaines ou vous avez perdu des points |
| < 26 | Reprenez le cours (surtout SRE et Cloud Build/Deploy) puis refaites le test |

## Pour aller plus loin
- Exam guide officiel et questions d'exemple : page de certification Google Cloud
- Qwiklabs / Cloud Skills Boost : labs *Cloud Build*, *Cloud Deploy*, *SLO monitoring*, *Binary Authorization*
- *The SRE Workbook* : chapitres "Implementing SLOs" et "Alerting on SLOs"
