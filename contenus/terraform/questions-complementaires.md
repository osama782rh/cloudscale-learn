# Terraform - Questions complementaires

16 questions supplementaires : refactoring, import, lifecycle, qualite, secrets, CI.

## A. State et refactoring

### Q1
Vous renommez `aws_instance.web` en `aws_instance.app` dans le code sans detruire la ressource. Quelle methode declarative ?

- A. Un `state rm`, suivi d'un `apply`
- B. Un bloc `moved`, de `web` vers `app`
- C. Un bloc `removed`, suivi d'un `import`
- D. Un `terraform refresh`, suivi d'un `plan`

<details><summary>Reponse</summary>

**B.** Le bloc `moved` met a jour l'adresse dans le state lors du plan, versionnable et relu en revue. A ferait recreer la ressource.
</details>

### Q2
Comment importer une ressource existante **en code** (Terraform >= 1.5) et generer une configuration de depart ?

- A. Un bloc `import` et `plan -generate-config-out`
- B. Un bloc `data` et `plan -refresh-only`
- C. Un `terraform init` avec l'option `-import`
- D. Un bloc `moved` et `apply -replace`

<details><summary>Reponse</summary>

**A.** Le bloc `import` est declaratif ; `-generate-config-out` produit le HCL a relire et nettoyer. L'ancienne CLI `terraform import` reste valide mais imperative.
</details>

### Q3
Une liste de `count = 3` ressources : vous retirez l'element du **milieu**. Quel est le probleme ?

- A. Les indices sont conserves, avec un trou
- B. Les indices se decalent et touchent les suivantes
- C. Terraform refuse de calculer le plan
- D. Terraform detruit uniquement la derniere

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Les indices se decalent : Terraform detruit et recree les ressources suivantes. `count` identifie par index. Avec `for_each` sur des cles stables, seul l'element retire est detruit.
</details>

### Q4
Une variable marquee `sensitive = true` signifie que sa valeur...

- A. Est masquee a l'ecran et chiffree dans le state
- B. Est masquee a l'ecran, mais en clair dans le state
- C. Est lue a chaque plan, mais jamais stockee
- D. Est stockee dans Vault, et non dans le state

<details><summary>Reponse</summary>

**B.** *Reponse complete :* N'apparait pas dans les sorties CLI, mais reste en clair dans le state. `sensitive` masque l'affichage uniquement. Il faut proteger le state (backend chiffre, acces restreint) et preferer des references a un gestionnaire de secrets.
</details>

### Q5
Pourquoi utiliser un backend distant avec **verrouillage** (locking) ?

- A. Accelerer le calcul du plan en equipe
- B. Empecher deux `apply` d'ecrire en meme temps
- C. Chiffrer le code avant son envoi
- D. Conserver l'historique des providers

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Empecher deux `apply` concurrents de corrompre le state. Le verrou serialise les operations d'ecriture. Il partage aussi le state entre l'equipe et la CI.
</details>

## B. Langage et lifecycle

### Q6
Comment empecher la suppression accidentelle d'une base de donnees de production ?

- A. `prevent_destroy = true`
- B. `ignore_changes = all`
- C. `create_before_destroy = true`
- D. `depends_on = [var.prod]`

<details><summary>Reponse</summary>

**A.** Terraform echoue si un plan doit detruire la ressource. C change l'ordre de remplacement ; B ignore la derive.
</details>

### Q7
Un autoscaler modifie `desired_capacity` en dehors de Terraform. Comment eviter que le plan le "corrige" ?

- A. `ignore_changes = [desired_capacity]`
- B. `prevent_destroy = true`
- C. `replace_triggered_by = [desired_capacity]`
- D. `create_before_destroy = true`

<details><summary>Reponse</summary>

**A.** `ignore_changes` laisse un attribut gere hors Terraform ; a utiliser avec precaution.
</details>

### Q8
Que fait `terraform apply -replace="aws_instance.web"` ?

- A. Il retire la ressource du state, sans la detruire
- B. Il recree la ressource, meme sans changement
- C. Il importe une ressource qui existe deja
- D. Il rafraichit le state de cette ressource

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Force la recreation de cette ressource au prochain apply (remplace `taint`). `-replace` est la methode moderne, visible dans le plan et sans modifier le state avant revue.
</details>

### Q9
Vous devez generer un nombre variable de blocs `ingress` dans une ressource. Quelle construction ?

- A. Un bloc `ingress` avec `count`
- B. Un bloc `dynamic` avec `for_each`
- C. Une boucle `while` dans la ressource
- D. Un fichier `.tf` par bloc `ingress`

<details><summary>Reponse</summary>

**B.** `dynamic` genere des blocs imbriques repetes a partir d'une collection.
</details>

### Q10
Deux regions du meme provider dans un seul module racine. Comment ?

- A. Un second workspace, un par region
- B. Un second bloc `provider` avec un `alias`
- C. Un second backend, un par region
- D. Un second bloc `terraform` par region

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Des `provider` avec `alias` et `provider = google.eu` sur les ressources. Les alias permettent plusieurs configurations du meme provider ; les modules les recoivent via `providers = { ... }`.
</details>

### Q11
Quel est l'interet de `precondition` / `postcondition` dans `lifecycle` ?

- A. Accelerer le plan en evitant des appels
- B. Verifier une hypothese et echouer tot
- C. Remplacer les variables d'un module
- D. Chiffrer les outputs apres l'apply

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Valider des hypotheses (ex. image non obsolete, CIDR valide) et echouer tot avec un message clair. Elles verifient des garanties sur les entrees/sorties d'une ressource ou d'un data source.
</details>

### Q12
La contrainte de version `~> 5.0` pour un provider autorise...

- A. 5.0.x uniquement
- B. Toute version >= 5.0
- C. **>= 5.0 et < 6.0**
- D. Exactement 5.0

<details><summary>Reponse</summary>

**C.** L'operateur `~>` autorise l'incrementation du dernier chiffre indique ; `~> 5.0` = 5.x, `~> 5.0.1` = 5.0.x.
</details>

## C. Environnements, CI et tests

### Q13
Pourquoi les workspaces ne sont-ils pas toujours adaptes pour isoler dev et prod ?

- A. Ils sont obsoletes depuis Terraform 1.5
- B. Ils partagent le backend et souvent les identifiants
- C. Ils ne conservent pas de state distinct
- D. Ils n'acceptent pas de fichiers de variables

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Ils partagent la meme configuration et backend, avec un risque d'erreur de workspace et des identifiants souvent communs. Pour des environnements fortement isoles (comptes/projets distincts, droits differents), preferer des repertoires/etats separes, parfois avec des modules partages.
</details>

### Q14
Quelles verifications faire dans la CI **avant** un `apply` ? *(choisir 3)*

- A. `terraform fmt -check`
- B. `terraform validate`
- C. `terraform plan` revu (et scanne par un outil de politique)
- D. `terraform destroy`
- E. Supprimer le state

<details><summary>Reponse</summary>

**A, B, C.** Format, validation syntaxique, plan relu/scanne. `terraform destroy` et la suppression du state sont destructifs.
</details>

### Q15
Quel outil teste un module avec des **assertions** sans creer d'infrastructure reelle (via `command = plan`) ?

- A. `terraform graph`
- B. `terraform test`
- C. `terraform console`
- D. `terraform output`

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `terraform test` (fichiers `.tftest.hcl`). `terraform test` execute des runs avec des `assert`, en `plan` ou `apply` (ressources temporaires).
</details>

### Q16
Vous voulez retirer une ressource de la gestion Terraform **sans la detruire** dans le cloud. Quelle commande/bloc ?

- A. Un `destroy -target` ou un bloc `moved`
- B. Un `state rm` ou un bloc `removed`
- C. Une suppression du seul fichier `.tf`
- D. Un `terraform refresh` sans le bloc

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `terraform state rm` ou un bloc `removed { lifecycle { destroy = false } }`. Les deux retirent l'adresse du state sans toucher la ressource reelle. Supprimer simplement le code provoquerait une destruction au prochain apply.
</details>
