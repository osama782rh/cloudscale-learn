# GCP DevOps Engineer - Questions complementaires

16 questions supplementaires couvrant des sujets peu traites dans `questions.md` : budget d'erreur, supply chain, Cloud Deploy, observabilite avancee, toil, couts.

## Domaine 2 - CI/CD et supply chain

### Q1
Vous voulez que **seules les images construites par votre pipeline Cloud Build** puissent etre deployees sur GKE en production. Quelle solution ?

- A. Restreindre l'ecriture dans Artifact Registry
- B. Scanner les images avec Artifact Analysis
- C. Exiger une attestation avec Binary Authorization
- D. Reserver le tag `prod` aux images validees

<details><summary>Reponse</summary>

**C.** *Reponse complete :* Activer Binary Authorization avec une politique exigeant une attestation signee par le pipeline. Binary Authorization verifie a l'admission que l'image porte les attestations requises (signees par Cloud Build apres tests). Restreindre le registre limite qui pousse, pas ce qui est deploye ; le scan detecte mais ne bloque pas ; un tag n'est pas un controle.
</details>

### Q2
Une application doit etre promue automatiquement de `dev` vers `staging`, puis **apres approbation manuelle** vers `prod`, avec un historique de releases. Quel service ?

- A. Cloud Scheduler
- B. Cloud Deploy
- C. Cloud Run functions et Pub/Sub
- D. Un script Bash dans Cloud Build

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Cloud Deploy (delivery pipeline avec cibles et approbation). Cloud Deploy modelise une progression de cibles, des approbations, des rollbacks et un historique. Un script Bash est faisable, mais sans ces fonctions natives.
</details>

### Q3
Un deploiement Cloud Run doit envoyer **5 % du trafic** vers la nouvelle revision, puis augmenter si les metriques sont bonnes. Que faites-vous ?

- A. Deployer avec `--no-traffic`, puis `update-traffic`
- B. Creer deux services, puis ponderer avec Cloud DNS
- C. Creer un Load Balancer externe par revision
- D. Reduire `--concurrency` a 5 % sur la revision

<details><summary>Reponse</summary>

**A.** *Reponse complete :* Deployer la nouvelle revision avec `--no-traffic`, puis repartir le trafic avec `gcloud run services update-traffic`. Cloud Run gere nativement la repartition du trafic par revision (canary, rollback instantane). Les autres options ajoutent de la complexite inutile.
</details>

### Q4
Vos builds Cloud Build doivent atteindre une base de donnees **sans IP publique** dans un VPC. Que faire ?

- A. Ouvrir la base a Internet avec une liste d'IP autorisees
- B. Utiliser un **private pool** Cloud Build connecte au VPC
- C. Executer le build en local
- D. Donner le role Owner au compte de service Cloud Build

<details><summary>Reponse</summary>

**B.** Les private pools executent les builds dans un reseau peered avec votre VPC. Ouvrir la base a Internet affaiblit la securite ; le role Owner n'aide pas le reseau.
</details>

## Domaine 3 - SRE

### Q5
Un service a un SLO de **99,9 %** de disponibilite sur 30 jours. Quel est le **budget d'erreur** en indisponibilite ?

- A. Environ 4,3 minutes
- B. Environ 43 minutes
- C. Environ 7 heures
- D. Environ 72 heures

<details><summary>Reponse</summary>

**B.** 30 j x 24 h x 60 min = 43 200 min ; 0,1 % = **43,2 min**. (99,99 % donnerait ~4,3 min ; 99 % ~7,2 h.)
</details>

### Q6
Le budget d'erreur du trimestre est **epuise** alors que l'equipe produit veut livrer de nouvelles fonctions. Que dit l'approche SRE ?

- A. Livrer quand meme et prevenir les clients
- B. Geler les fonctionnalites et prioriser la fiabilite
- C. Baisser le SLO pour retrouver un budget positif
- D. Supprimer les alertes jusqu'au trimestre suivant

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Geler les deploiements de fonctionnalites et prioriser la fiabilite jusqu'au retour dans le budget. La politique de budget d'erreur lie vitesse et fiabilite. C (modifier le SLO apres coup) masque le probleme, sauf revue legitime du SLO.
</details>

### Q7
Quelle alerte detecte le mieux un **epuisement rapide** du budget d'erreur tout en limitant les faux positifs ?

- A. Une alerte sur chaque reponse 5xx
- B. Une alerte sur un seuil de CPU a 80 %
- C. Une alerte de burn rate a fenetres multiples
- D. Une alerte sur la latence moyenne

<details><summary>Reponse</summary>

**C.** *Reponse complete :* Alerte basee sur le burn rate avec fenetres multiples (courte et longue). Le burn rate mesure la vitesse de consommation du budget ; combiner une fenetre courte (reactivite) et longue (fiabilite) reduit le bruit. Les symptomes pour l'utilisateur priment sur les causes (CPU).
</details>

### Q8
Laquelle est un exemple de **toil** ?

- A. Automatiser le renouvellement des certificats
- B. Redemarrer chaque semaine un service qui fuit
- C. Rediger le postmortem d'un incident majeur
- D. Concevoir le SLO d'un nouveau service

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Redemarrer manuellement chaque semaine le meme service qui fuit en memoire. Le toil est manuel, repetitif, automatisable, sans valeur durable et croit avec le service. Automatiser le renouvellement des certificats est de l'ingenierie, qui reduit le toil.
</details>

### Q9
Apres un incident majeur, quelle pratique de postmortem est recommandee ?

- A. Un document qui designe la personne fautive
- B. Un document limite au correctif applique
- C. Un document sans blame, avec des actions suivies
- D. Un document reserve a l'equipe d'astreinte

<details><summary>Reponse</summary>

**C.** *Reponse complete :* Postmortem sans blame : chronologie, causes racines, impact, actions suivies avec responsables. L'objectif est d'apprendre et d'ameliorer les systemes ; le blame decourage la transparence. Les actions doivent etre suivies jusqu'a cloture.
</details>

### Q10
Quels SLI choisir pour un **pipeline de traitement de donnees par lots** ? *(choisir 2)*

- A. Fraicheur des donnees
- B. Taux de requetes HTTP 200
- C. Debit / proportion d'enregistrements traites correctement
- D. Utilisation CPU moyenne

<details><summary>Reponse</summary>

**A et C.** Pour le batch : fraicheur, exactitude/couverture, debit. Disponibilite/latence de requetes conviennent aux services interactifs ; la CPU est une metrique de ressource, pas un SLI utilisateur.
</details>

## Domaine 4 - Supervision

### Q11
Vous devez surveiller **plusieurs projets** depuis un seul tableau de bord Cloud Monitoring. Que configurer ?

- A. Un export manuel des metriques de chaque projet
- B. Un metrics scope dans un projet de supervision
- C. Un compte de service dans chaque projet
- D. Un sink agrege au niveau de l'organisation

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Une portee de metriques (metrics scope) dans un projet de supervision incluant les autres projets. Le projet hote du metrics scope peut lire les metriques des projets surveilles et centraliser tableaux de bord et alertes.
</details>

### Q12
Vous devez garder les logs d'audit **7 ans** au moindre cout, sans besoin de requetes frequentes. Quelle destination de sink ?

- A. BigQuery, en stockage actif
- B. Pub/Sub, avec retention maximale
- C. Cloud Storage, en classe Archive
- D. Cloud Logging, bucket `_Default`

<details><summary>Reponse</summary>

**C.** *Reponse complete :* Cloud Storage (classe Archive / Coldline avec retention). Pour de l'archivage long et peu consulte, Cloud Storage est le plus economique (avec bucket lock si exigence reglementaire). BigQuery convient a l'analyse SQL.
</details>

### Q13
Un service est lent en production et vous voulez savoir **quelle fonction consomme le plus de CPU**, avec un faible surcout. Quel outil ?

- A. Cloud Trace
- B. Cloud Profiler
- C. Error Reporting
- D. Uptime checks

<details><summary>Reponse</summary>

**B.** Cloud Profiler fait du profilage continu (CPU, tas) en production. Trace montre la latence par requete/appel distribue ; Error Reporting regroupe les exceptions.
</details>

### Q14
Votre facture Cloud Logging est elevee a cause de logs de debug tres verbeux et inutiles. Quelle action reduit le cout **sans modifier le code** ?

- A. Une desactivation de Cloud Monitoring
- B. Un filtre d'exclusion sur le sink `_Default`
- C. Un type de VM plus petit pour les applications
- D. Un sink supplementaire vers BigQuery

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Ajouter un filtre d'exclusion sur le routeur de logs (sink `_Default`). Les exclusions evitent de stocker les logs correspondants (les logs d'audit des activites d'administration ne peuvent pas etre exclus). Le meilleur levier reste de reduire le niveau de log applicatif.
</details>

### Q15
Vous collectez des metriques **Prometheus** depuis GKE et voulez eviter d'exploiter votre propre serveur Prometheus. Que choisir ?

- A. Un serveur Prometheus sur un noeud GKE
- B. Managed Service for Prometheus
- C. Un export des metriques en fichiers CSV
- D. Des metriques basees sur les journaux

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Google Cloud Managed Service for Prometheus. Service gere, compatible PromQL, sans operations de stockage a assurer.
</details>

## Domaine 5 - Performance et cout

### Q16
Une charge GKE tres variable ; l'equipe ne veut **pas gerer les noeuds** et paye a la ressource demandee par les pods. Quel mode ?

- A. GKE Standard avec noeuds preemptibles
- B. GKE Autopilot
- C. Compute Engine avec MIG
- D. App Engine Flexible

<details><summary>Reponse</summary>

**B.** Autopilot gere les noeuds et facture les ressources des pods. Standard donne plus de controle mais plus d'exploitation.
</details>
