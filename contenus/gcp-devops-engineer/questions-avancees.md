# GCP DevOps Engineer - Questions avancees

32 questions **plus difficiles** que `questions.md` : plusieurs contraintes, calculs, lecture de configuration, pieges.
A faire **apres** [approfondissement.md](approfondissement.md). Chronometrez-vous : ~2 min / question.

Plan : A. IAM/securite (Q1-6) · B. CI/CD (Q7-14) · C. SRE et calculs (Q15-22) · D. Observabilite (Q23-28) · E. GKE/performance (Q29-32)

---

## A. IAM et securite

### Q1
Un pipeline sur un **fork de depot public** doit etre empeche d'obtenir des identifiants GCP. Votre WIF accepte `assertion.repository_owner == "acme"`. Un attaquant cree un depot `acme-evil/app`. Est-il protege ?

- A. Oui, car le proprietaire commence bien par "acme"
- B. Oui, mais il faut aussi filtrer le depot et la branche
- C. Non, l'attaquant peut usurper `repository_owner`
- D. Non, une condition WIF ne filtre pas les forks

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Oui, `repository_owner` est un nom exact et `acme-evil` != `acme` mais la condition devrait aussi restreindre le depot et la branche/environnement. L'egalite est exacte, donc `acme-evil` ne passe pas. Mais restreindre seulement a l'organisation autorise **tous** les depots de l'organisation (y compris un depot de test compromis). Bonne condition : `assertion.repository == "acme/app" && assertion.ref == "refs/heads/main"` (ou `environment`).
</details>

### Q2
Alice a `roles/iam.serviceAccountUser` sur `sa-prod-deploy` mais pas `serviceAccountTokenCreator`. Que peut-elle faire ?

- A. Generer un jeton, sans l'attacher a une ressource
- B. L'attacher a une ressource, sans generer de jeton
- C. Lister ses permissions, sans pouvoir l'utiliser
- D. Le supprimer ou modifier ses roles IAM

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Attacher `sa-prod-deploy` a une ressource qu'elle cree (VM, Cloud Run, build) et agir ainsi avec ses droits ; mais pas generer directement de jeton. `serviceAccountUser` = droit d'attachement (escalade indirecte possible si elle peut creer des ressources executant du code). `tokenCreator` = impersonation directe. Les deux sont sensibles.
</details>

### Q3
Une deny policy interdit `compute.instances.delete` au niveau du dossier `Prod` a tous sauf au groupe `sre-oncall`. Bob (membre de `sre-oncall`) a `roles/owner` sur un projet du dossier. Peut-il supprimer une VM ?

- A. Non : une deny l'emporte meme sur ses exceptions
- B. Oui : il est exempte de la deny et autorise par Owner
- C. Non : `roles/owner` ne contient pas cette permission
- D. Oui : `roles/owner` contourne toujours une deny

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Oui, car l'exception (`exceptionPrincipals`) l'exclut de la deny et son role Owner l'autorise. La deny s'applique aux principaux non exceptes. Bob est excepte et l'allow Owner s'applique. Sans exception, la deny l'emporterait meme sur Owner.
</details>

### Q4
Une Org Policy `constraints/gcp.resourceLocations` autorise `in:eu-locations` a l'organisation. Un projet pose une policy qui autorise `in:us-locations` **sans** `inheritFromParent`. Resultat dans ce projet ?

- A. EU et US sont autorises
- B. Seul US est autorise
- C. Seul EU est autorise
- D. Aucune region n'est autorisee

<details><summary>Reponse</summary>

**B.** Sans fusion/heritage explicite, la policy enfant remplace celle du parent. Avec `inheritFromParent: true` : EU + US. (Piege : un projet peut ainsi contourner une contrainte si on n'en protege pas l'edition.)
</details>

### Q5
Pour que Cloud Build **n'utilise plus** le compte de service par defaut tres permissif, quelle approche est la meilleure ?

- A. Le SA par defaut, prive de tous ses roles
- B. Un SA dedie, indique dans `serviceAccount`
- C. Un compte utilisateur, reserve aux builds
- D. Des builds lances depuis un poste local

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Creer un SA dedie avec moindre privilege et le specifier dans le trigger/build (`serviceAccount`), avec un bucket de logs configure. Un SA par pipeline/fonction, droits minimaux ; ne pas oublier la configuration des logs (`CLOUD_LOGGING_ONLY` ou bucket dedie).
</details>

### Q6 *(choisir 2)*
Quelles mesures empechent l'exfiltration de donnees BigQuery/Cloud Storage vers un projet externe ?

- A. **VPC Service Controls** (perimetre)
- B. Role Viewer a tous
- C. **Restreindre les domaines IAM** (`iam.allowedPolicyMemberDomains`) et limiter les partages publics
- D. Desactiver Cloud Logging

<details><summary>Reponse</summary>

**A et C.** VPC-SC bloque les flux hors perimetre meme avec des identifiants valides ; l'Org Policy empeche d'accorder l'acces a des identites externes.
</details>

---

## B. CI/CD

### Q7
Lisez ce `cloudbuild.yaml`. Quel est le probleme ?

```yaml
steps:
  - name: gcr.io/cloud-builders/docker
    args: ['build', '-t', 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA', '.']
  - name: gcr.io/cloud-builders/docker
    args: ['push', 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA']
  - name: gcr.io/cloud-builders/gcloud
    args: ['run', 'deploy', 'api', '--image=europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:latest', '--region=europe-west1']
```

- A. Le champ `timeout` manque, donc le build est refuse
- B. Le tag deploye n'est pas celui de l'image poussee
- C. La variable `$PROJECT_ID` n'est pas supportee ici
- D. Le builder Docker ne pousse pas vers Artifact Registry

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Le deploiement utilise le tag `latest` alors que l'image poussee est taggee `$SHORT_SHA` : on deploie une image inattendue / non tracable. Incoherence de tag. Bonnes pratiques : deployer par **digest ou SHA immuable**, jamais `latest` (reproductibilite, rollback). Ici le deploiement prendrait une ancienne image `latest` ou echouerait.
</details>

### Q8
Un build doit utiliser un token npm prive. Quelle configuration est **correcte et sure** ?

- A. Une substitution `_NPM_TOKEN` dans le fichier
- B. `availableSecrets` et `secretEnv` sur l'etape
- C. Une instruction `ENV` dans le Dockerfile
- D. Un `--build-arg NPM_TOKEN` a la construction

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `availableSecrets.secretManager` + `secretEnv` sur l'etape concernee, avec entrypoint `bash` et `$$NPM_TOKEN`. Les secrets sont injectes en variables d'environnement a l'execution de l'etape ; le `$$` echappe pour que le shell (et non Cloud Build) fasse l'expansion. D laisse le secret dans les couches de l'image.
</details>

### Q9
Votre pipeline doit empecher un deploiement en production si une image contient une vulnerabilite **CRITICAL** non corrigee. Quelle architecture ?

- A. Un scan, puis une alerte par email apres le deploiement
- B. Un scan, puis une attestation, puis un controle a l'admission
- C. Une regle Cloud Armor, puis un controle des requetes
- D. Un scan hebdomadaire, puis une correction manuelle

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Artifact Analysis (scan) -> une etape CI verifie le resultat et cree l'attestation seulement si OK -> Binary Authorization n'accepte que les images attestees. Le blocage est applique a l'**admission** (shift-right enforce), l'attestation est conditionnee au scan (shift-left). Prevoir le mode dry-run et le break-glass.
</details>

### Q10
Sur Cloud Run, une revision `v2` recoit 100 % du trafic des qu'elle est deployee. Vous voulez un deploiement qui **ne bascule jamais automatiquement**. Que faites-vous ?

- A. Deployer avec `--no-traffic`, puis `update-traffic`
- B. Supprimer l'ancienne revision avant de deployer
- C. Fixer `--max-instances` a zero sur la revision `v2`
- D. Diriger le trafic vers `latest` apres le deploiement

<details><summary>Reponse</summary>

**A.** *Reponse complete :* `gcloud run deploy --no-traffic` puis `update-traffic` progressif apres verification (ou Cloud Deploy canary). `--no-traffic` cree la revision sans trafic ; avec `--tag` on peut la tester via une URL dediee avant de basculer.
</details>

### Q11
Une migration de BDD supprime une colonne utilisee par l'ancienne version. Vous voulez un deploiement **blue/green sans risque de rollback casse**. Quelle approche ?

- A. Supprimer la colonne en meme temps que le deploiement
- B. Ajouter d'abord, supprimer dans une release ulterieure
- C. Arreter le service pendant toute la migration
- D. Restaurer la base de donnees a chaque rollback

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Pattern expand/contract : ajouter sans casser, deployer, migrer, supprimer la colonne dans une release ulterieure. Chaque etape reste compatible N-1, donc un rollback applicatif est possible a tout moment. Une migration destructive rend le rollback impossible.
</details>

### Q12
Dans Cloud Deploy, vous voulez que seuls certains **ingenieurs seniors** puissent promouvoir en production, mais que tous les developpeurs puissent creer des releases. Quelle approche ?

- A. `approver` pour les devs, `releaser` pour les seniors
- B. `releaser` pour les devs, `approver` pour les seniors
- C. `admin` pour tous, avec une regle ecrite
- D. Un compte partage, reserve a la production

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `clouddeploy.releaser` aux developpeurs ; `requireApproval: true` sur la target prod ; `clouddeploy.approver` uniquement au groupe senior. Separation des taches : creation vs approbation. Le SA d'execution de la target prod a, lui, les droits de deploiement.
</details>

### Q13
Le depot Docker Hub limite vos pulls (rate limit) et un package npm malveillant a un nom proche de votre package interne (**dependency confusion**). Que mettre en place dans Artifact Registry ?

- A. Un depot standard ouvert a toutes les equipes
- B. Des depots remote et un depot virtuel a priorites
- C. Un depot standard par langage, sans priorites
- D. Un blocage complet des packages npm publics

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Des depots remote (cache de Docker Hub/npm/PyPI) et un depot virtuel avec priorites (interne d'abord) pour controler la resolution. Le remote evite les rate limits et fournit un point de controle ; le virtuel avec priorites empeche qu'un package public ecrase un package interne.
</details>

### Q14
`terraform apply` s'execute dans Cloud Build avec le SA `tf-apply` tres puissant. Comment reduire le risque ? *(choisir 2)*

- A. Declencher l'apply uniquement depuis `main` avec **approbation de build** requise
- B. Donner `roles/owner` pour eviter les erreurs
- C. Utiliser un SA different pour `plan` (lecture) et `apply` (ecriture)
- D. Executer Terraform sur le poste de chaque developpeur

<details><summary>Reponse</summary>

**A et C.** Approbation + separation plan/apply. Le role Owner et l'execution depuis un poste de developpeur augmentent le risque.
</details>

---

## C. SRE et calculs

### Q15
SLO : 99,95 % sur 30 jours, trafic de 20 M requetes. Combien de requetes en erreur sont **autorisees** ?

- A. 1 000
- B. **10 000**
- C. 100 000
- D. 20 000

<details><summary>Reponse</summary>

**B.** `0,0005 x 20 000 000 = 10 000`.
</details>

### Q16
SLO 99,9 % sur 30 jours. Pendant 30 minutes, 20 % des requetes echouent. Quelle part du budget est consommee ?

- A. Environ 1,4 %
- B. Environ 13,9 %
- C. Environ 20 %
- D. Environ 50 %

<details><summary>Reponse</summary>

**B.** Burn rate = `0,20 / 0,001 = 200`. Budget consomme = `burn x duree / fenetre = 200 x 0,5 h / 720 h = 13,9 %`.
</details>

### Q17
Meme SLO (99,9 %/30 j). Un taux d'erreur **constant de 0,6 %** depuis 12 heures. Quel burn rate et que faire ?

- A. Un burn rate de 0,6 : rien a faire
- B. Un burn rate de 6 : il faut une page
- C. Un burn rate de 60 : incident majeur
- D. Un burn rate de 1 : un simple ticket

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Burn rate 6 : correspond a la condition "6 h / 30 min" => page. `0,006 / 0,001 = 6`. A ce rythme, 5 % du budget part en 6 h : alerte de page. Si le taux continue 12 h, 10 % du budget est deja consomme.
</details>

### Q18
Votre service depend de 3 services critiques, chacun a 99,9 %, appeles en serie sans degradation. Quelle est la disponibilite maximale theorique ?

- A. Environ 99,9 %
- B. Environ 99,7 %
- C. Environ 99,99 %
- D. Environ 99,0 %

<details><summary>Reponse</summary>

**B.** Produit des disponibilites. Votre SLO de 99,9 % est irrealiste sans redondance ou degradation gracieuse.
</details>

### Q19
Pour rendre un SLO de 99,95 % realiste malgre une dependance a 99,9 %, quelle strategie est la plus efficace ?

- A. Baisser le SLO du service a 99,9 %
- B. Rendre la dependance non critique ou redondante
- C. Doubler les timeouts vers la dependance
- D. Supprimer les alertes liees a la dependance

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Rendre la dependance non critique (cache, mode degrade, appel asynchrone) ou ajouter de la redondance. Decoupler le chemin critique de la dependance (ou la dupliquer) releve le plafond. Baisser le SLO est une option de negociation, pas une solution technique.
</details>

### Q20
Une equipe a 6 mois sans incident et 90 % de budget d'erreur **inutilise**. Quelle conclusion SRE ?

- A. Le SLO est ideal : il ne faut rien changer
- B. Le SLO est trop strict : on peut prendre plus de risque
- C. Le SLO est trop souple : il faut le resserrer
- D. Le SLO est inutile : on peut retirer la supervision

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Le SLO est probablement trop strict : on peut prendre plus de risque (releases plus rapides, experimentation) ou revoir l'objectif. Un budget jamais utilise signale une prudence excessive : l'objectif est d'**utiliser** le budget pour innover.
</details>

### Q21
Lors d'un incident SEV1, l'IC remarque que deux ingenieurs modifient la meme configuration simultanement avec des actions contradictoires. Que fait l'IC ?

- A. Laisser les deux ingenieurs finir leurs actions
- B. Rappeler que seul l'Operations Lead agit en production
- C. Prendre le clavier et corriger la configuration
- D. Clore l'incident et en ouvrir un second

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Rappeler que seul l'Operations Lead modifie la production, redistribuer les roles et faire annoncer chaque action dans le canal. Les actions concurrentes aggravent les incidents ; un seul point de changement et un journal des actions.
</details>

### Q22
Quel element est **le plus important** dans un postmortem ?

- A. Le nom de la personne a l'origine de l'erreur
- B. Des actions assignees, datees et suivies
- C. Un recit chronologique aussi long que possible
- D. Le cout financier detaille de l'incident

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Des actions correctives concretes, assignees, datees et suivies. Sans actions suivies, les incidents se repetent. Le recit et l'impact sont necessaires mais ne protegent de rien en eux-memes.
</details>

---

## D. Observabilite

### Q23
Votre sink agrege d'organisation vers BigQuery ne contient aucune ligne depuis 2 jours. Aucune erreur visible. Cause **la plus probable** ?

- A. Le service BigQuery est en panne dans la region
- B. Le `writer_identity` n'a pas de role sur le dataset
- C. Les journaux d'audit sont desactives dans l'organisation
- D. Le filtre du sink est trop large pour BigQuery

<details><summary>Reponse</summary>

**B.** Erreur classique : creer le sink sans accorder a son identite d'ecriture le droit sur la destination. Verifier la metrique `logging.googleapis.com/exports/error_count`.
</details>

### Q24
Vous voulez une alerte quand une chaine d'erreur precise apparait, **sans creer de metrique** intermediaire. Option ?

- A. Un uptime check avec alerte
- B. Une alerte basee sur les journaux
- C. Une metrique basee sur les journaux
- D. Une analyse dans Cloud Trace

<details><summary>Reponse</summary>

**B.** Alerte de type "log match" avec filtre et limite de notifications. Pour des seuils de frequence, preferer une log-based metric.
</details>

### Q25
Un dashboard Monitoring est tres lent et la facture de metriques explose apres l'ajout d'un label `user_id` sur une metrique personnalisee. Pourquoi ?

- A. Chaque `user_id` cree un nouveau dashboard
- B. Chaque `user_id` cree une serie temporelle distincte
- C. Les labels sont interdits sur les metriques personnalisees
- D. Les labels sont factures comme des journaux

<details><summary>Reponse</summary>

**B.** Eviter les labels non bornes ; mettre ces details dans les **logs/traces**.
</details>

### Q26
Vous voulez une alerte de burn rate **rapide mais sans faux positifs**. Quelle configuration ?

- A. Un taux d'erreur superieur a 0 sur une seule minute
- B. Un meme burn rate sur une fenetre longue et une courte
- C. Un seuil de CPU sur une fenetre longue et une courte
- D. Un burn rate calcule une fois par semaine

<details><summary>Reponse</summary>

**B.** La fenetre longue confirme que c'est significatif ; la courte permet a l'alerte de **s'eteindre vite** quand le probleme est resolu.
</details>

### Q27
Vous devez isoler les logs de l'equipe Paiement : ils ne doivent etre visibles que par cette equipe, sans dupliquer les donnees. Quelle fonction ?

- A. Un projet distinct pour chaque equipe
- B. Une log view, avec un role IAM sur la vue
- C. Un export BigQuery, avec un role sur le dataset
- D. Un filtre d'exclusion pour les autres equipes

<details><summary>Reponse</summary>

**B.** Les vues donnent acces a un sous-ensemble de logs d'un bucket, controle par IAM.
</details>

### Q28
Pour tracer des requetes a travers 12 microservices dont certains sont dans des langages differents, quelle approche ?

- A. Un logger maison, avec un identifiant par service
- B. OpenTelemetry, avec propagation du contexte
- C. Cloud Profiler, avec un agent par langage
- D. Des uptime checks, avec une sonde par service

<details><summary>Reponse</summary>

**B.** *Reponse complete :* OpenTelemetry avec propagation du contexte (`traceparent`) + export vers Cloud Trace, echantillonnage adapte. Standard independant du langage ; le contexte doit etre propage a chaque saut.
</details>

---

## E. GKE et performance

### Q29
HPA cible CPU 50 %. 5 pods, utilisation moyenne 80 %. Combien de replicas voulus ?

- A. 6
- B. **8**
- C. 10
- D. 5

<details><summary>Reponse</summary>

**B.** `ceil(5 x 80/50) = ceil(8) = 8`.
</details>

### Q30
Un Deployment a `maxSurge: 25%`, `maxUnavailable: 0`, 8 replicas. Combien de pods maximum existent pendant la mise a jour et combien sont au minimum disponibles ?

- A. 10 max, 8 min
- B. 8 max, 6 min
- C. 12 max, 6 min
- D. 9 max, 7 min

<details><summary>Reponse</summary>

**A.** `maxSurge 25 % de 8 = 2` (arrondi vers le haut) => 10 pods max ; `maxUnavailable 0` => 8 toujours disponibles.
</details>

### Q31
Des pods sont `OOMKilled` regulierement alors que le noeud a de la memoire libre. Cause ?

- A. Le noeud est defectueux et tue les pods
- B. La limite memoire du conteneur est depassee
- C. La requete CPU du conteneur est trop basse
- D. Le HPA supprime les pods trop rapidement

<details><summary>Reponse</summary>

**B.** *Reponse complete :* La limite memoire du conteneur (`limits.memory`) est depassee : le noyau tue le conteneur meme si le noeud a de la memoire libre. Solution : mesurer l'usage reel (Profiler/metriques), ajuster requests/limits, corriger la fuite.
</details>

### Q32 *(choisir 2)*
Un service Cloud Run subit des **pics brutaux** avec cold starts penalisants et sature sa BDD. Quels reglages ?

- A. `min-instances` > 0 (reduit les cold starts)
- B. `max-instances` illimite
- C. `max-instances` borne en accord avec la capacite de la BDD (+ pooling)
- D. Desactiver la concurrence

<details><summary>Reponse</summary>

**A et C.** Min-instances pour la latence de demarrage ; max-instances (et pooling de connexions) pour proteger la BDD.
</details>

---

## Correction globale

| Score (/32) | Niveau |
|-------------|--------|
| 29-32 | Excellent : pret pour l'examen |
| 24-28 | Bon : cibler les sections ratees d'approfondissement |
| < 24 | Reprendre approfondissement.md, refaire `questions.md` puis ce test |

Pour chaque erreur de calcul (Q15-Q19, Q29-Q30), **refaites le calcul a la main** : l'examen en contient peu mais ils discriminent.
