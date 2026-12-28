# GCP DevOps Engineer - Questions complémentaires

16 questions supplémentaires couvrant des sujets peu traités dans `questions.md` : budget d'erreur, supply chain, Cloud Deploy, observabilité avancée, toil, coûts.

## Domaine 2 - CI/CD et supply chain

### Q1
Vous voulez que **seules les images construites par votre pipeline Cloud Build** puissent être déployées sur GKE en production. Quelle solution ?

- A. Restreindre l'écriture dans Artifact Registry
- B. Scanner les images avec Artifact Analysis
- C. Exiger une attestation avec Binary Authorization
- D. Réserver le tag `prod` aux images validées

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Activer Binary Authorization avec une politique exigeant une attestation signée par le pipeline. Binary Authorization vérifie à l'admission que l'image porte les attestations requises (signées par Cloud Build après tests). Restreindre le registre limite qui pousse, pas ce qui est déployé ; le scan détecte mais ne bloque pas ; un tag n'est pas un contrôle.
</details>

### Q2
Une application doit être promue automatiquement de `dev` vers `staging`, puis **après approbation manuelle** vers `prod`, avec un historique de releases. Quel service ?

- A. Cloud Scheduler
- B. Cloud Deploy
- C. Cloud Run functions et Pub/Sub
- D. Un script Bash dans Cloud Build

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Cloud Deploy (delivery pipeline avec cibles et approbation). Cloud Deploy modélise une progression de cibles, des approbations, des rollbacks et un historique. Un script Bash est faisable, mais sans ces fonctions natives.
</details>

### Q3
Un déploiement Cloud Run doit envoyer **5 % du trafic** vers la nouvelle révision, puis augmenter si les métriques sont bonnes. Que faites-vous ?

- A. Déployer avec `--no-traffic`, puis `update-traffic`
- B. Créer deux services, puis pondérer avec Cloud DNS
- C. Créer un Load Balancer externe par révision
- D. Réduire `--concurrency` à 5 % sur la révision

<details><summary>Réponse</summary>

**A.** *Réponse complète :* Déployer la nouvelle révision avec `--no-traffic`, puis répartir le trafic avec `gcloud run services update-traffic`. Cloud Run gère nativement la répartition du trafic par révision (canary, rollback instantané). Les autres options ajoutent de la complexité inutile.
</details>

### Q4
Vos builds Cloud Build doivent atteindre une base de données **sans IP publique** dans un VPC. Que faire ?

- A. Ouvrir la base à Internet avec une liste d'IP autorisées
- B. Utiliser un **private pool** Cloud Build connecté au VPC
- C. Exécuter le build en local
- D. Donner le rôle Owner au compte de service Cloud Build

<details><summary>Réponse</summary>

**B.** Les private pools exécutent les builds dans un réseau peered avec votre VPC. Ouvrir la base à Internet affaiblit la sécurité ; le rôle Owner n'aide pas le réseau.
</details>

## Domaine 3 - SRE

### Q5
Un service a un SLO de **99,9 %** de disponibilité sur 30 jours. Quel est le **budget d'erreur** en indisponibilité ?

- A. Environ 4,3 minutes
- B. Environ 43 minutes
- C. Environ 7 heures
- D. Environ 72 heures

<details><summary>Réponse</summary>

**B.** 30 j x 24 h x 60 min = 43 200 min ; 0,1 % = **43,2 min**. (99,99 % donnerait ~4,3 min ; 99 % ~7,2 h.)
</details>

### Q6
Le budget d'erreur du trimestre est **épuisé** alors que l'équipe produit veut livrer de nouvelles fonctions. Que dit l'approche SRE ?

- A. Livrer quand même et prévenir les clients
- B. Geler les fonctionnalités et prioriser la fiabilité
- C. Baisser le SLO pour retrouver un budget positif
- D. Supprimer les alertes jusqu'au trimestre suivant

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Geler les déploiements de fonctionnalités et prioriser la fiabilité jusqu'au retour dans le budget. La politique de budget d'erreur lie vitesse et fiabilité. C (modifier le SLO après coup) masque le problème, sauf revue légitime du SLO.
</details>

### Q7
Quelle alerte détecte le mieux un **épuisement rapide** du budget d'erreur tout en limitant les faux positifs ?

- A. Une alerte sur chaque réponse 5xx
- B. Une alerte sur un seuil de CPU à 80 %
- C. Une alerte de burn rate à fenêtres multiples
- D. Une alerte sur la latence moyenne

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Alerte basée sur le burn rate avec fenêtres multiples (courte et longue). Le burn rate mesure la vitesse de consommation du budget ; combiner une fenêtre courte (réactivité) et longue (fiabilité) réduit le bruit. Les symptômes pour l'utilisateur priment sur les causes (CPU).
</details>

### Q8
Laquelle est un exemple de **toil** ?

- A. Automatiser le renouvellement des certificats
- B. Redémarrer chaque semaine un service qui fuit
- C. Rédiger le postmortem d'un incident majeur
- D. Concevoir le SLO d'un nouveau service

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Redémarrer manuellement chaque semaine le même service qui fuit en mémoire. Le toil est manuel, répétitif, automatisable, sans valeur durable et croît avec le service. Automatiser le renouvellement des certificats est de l'ingénierie, qui réduit le toil.
</details>

### Q9
Après un incident majeur, quelle pratique de postmortem est recommandée ?

- A. Un document qui désigne la personne fautive
- B. Un document limité au correctif appliqué
- C. Un document sans blâme, avec des actions suivies
- D. Un document réservé à l'équipe d'astreinte

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Postmortem sans blâme : chronologie, causes racines, impact, actions suivies avec responsables. L'objectif est d'apprendre et d'améliorer les systèmes ; le blâme décourage la transparence. Les actions doivent être suivies jusqu'à clôture.
</details>

### Q10
Quels SLI choisir pour un **pipeline de traitement de données par lots** ? *(choisir 2)*

- A. Fraîcheur des données
- B. Taux de requêtes HTTP 200
- C. Débit / proportion d'enregistrements traités correctement
- D. Utilisation CPU moyenne

<details><summary>Réponse</summary>

**A et C.** Pour le batch : fraîcheur, exactitude/couverture, débit. Disponibilité/latence de requêtes conviennent aux services interactifs ; la CPU est une métrique de ressource, pas un SLI utilisateur.
</details>

## Domaine 4 - Supervision

### Q11
Vous devez surveiller **plusieurs projets** depuis un seul tableau de bord Cloud Monitoring. Que configurer ?

- A. Un export manuel des métriques de chaque projet
- B. Un metrics scope dans un projet de supervision
- C. Un compte de service dans chaque projet
- D. Un sink agrégé au niveau de l'organisation

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Une portée de métriques (metrics scope) dans un projet de supervision incluant les autres projets. Le projet hôte du metrics scope peut lire les métriques des projets surveillés et centraliser tableaux de bord et alertes.
</details>

### Q12
Vous devez garder les logs d'audit **7 ans** au moindre coût, sans besoin de requêtes fréquentes. Quelle destination de sink ?

- A. BigQuery, en stockage actif
- B. Pub/Sub, avec rétention maximale
- C. Cloud Storage, en classe Archive
- D. Cloud Logging, bucket `_Default`

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Cloud Storage (classe Archive / Coldline avec rétention). Pour de l'archivage long et peu consulté, Cloud Storage est le plus économique (avec bucket lock si exigence réglementaire). BigQuery convient à l'analyse SQL.
</details>

### Q13
Un service est lent en production et vous voulez savoir **quelle fonction consomme le plus de CPU**, avec un faible surcoût. Quel outil ?

- A. Cloud Trace
- B. Cloud Profiler
- C. Error Reporting
- D. Uptime checks

<details><summary>Réponse</summary>

**B.** Cloud Profiler fait du profilage continu (CPU, tas) en production. Trace montre la latence par requête/appel distribué ; Error Reporting regroupe les exceptions.
</details>

### Q14
Votre facture Cloud Logging est élevée à cause de logs de debug très verbeux et inutiles. Quelle action réduit le coût **sans modifier le code** ?

- A. Une désactivation de Cloud Monitoring
- B. Un filtre d'exclusion sur le sink `_Default`
- C. Un type de VM plus petit pour les applications
- D. Un sink supplémentaire vers BigQuery

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Ajouter un filtre d'exclusion sur le routeur de logs (sink `_Default`). Les exclusions évitent de stocker les logs correspondants (les logs d'audit des activités d'administration ne peuvent pas être exclus). Le meilleur levier reste de réduire le niveau de log applicatif.
</details>

### Q15
Vous collectez des métriques **Prometheus** depuis GKE et voulez éviter d'exploiter votre propre serveur Prometheus. Que choisir ?

- A. Un serveur Prometheus sur un nœud GKE
- B. Managed Service for Prometheus
- C. Un export des métriques en fichiers CSV
- D. Des métriques basées sur les journaux

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Google Cloud Managed Service for Prometheus. Service géré, compatible PromQL, sans opérations de stockage à assurer.
</details>

## Domaine 5 - Performance et coût

### Q16
Une charge GKE très variable ; l'équipe ne veut **pas gérer les nœuds** et paye à la ressource demandée par les pods. Quel mode ?

- A. GKE Standard avec nœuds préemptibles
- B. GKE Autopilot
- C. Compute Engine avec MIG
- D. App Engine Flexible

<details><summary>Réponse</summary>

**B.** Autopilot gère les nœuds et facture les ressources des pods. Standard donne plus de contrôle mais plus d'exploitation.
</details>
