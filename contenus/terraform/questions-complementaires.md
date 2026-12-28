# Terraform - Questions complémentaires

16 questions supplémentaires : refactoring, import, lifecycle, qualité, secrets, CI.

## A. State et refactoring

### Q1
Vous renommez `aws_instance.web` en `aws_instance.app` dans le code sans détruire la ressource. Quelle méthode déclarative ?

- A. Un `state rm`, suivi d'un `apply`
- B. Un bloc `moved`, de `web` vers `app`
- C. Un bloc `removed`, suivi d'un `import`
- D. Un `terraform refresh`, suivi d'un `plan`

<details><summary>Réponse</summary>

**B.** Le bloc `moved` met à jour l'adresse dans le state lors du plan, versionnable et relu en revue. A ferait recréer la ressource.
</details>

### Q2
Comment importer une ressource existante **en code** (Terraform >= 1.5) et générer une configuration de départ ?

- A. Un bloc `import` et `plan -generate-config-out`
- B. Un bloc `data` et `plan -refresh-only`
- C. Un `terraform init` avec l'option `-import`
- D. Un bloc `moved` et `apply -replace`

<details><summary>Réponse</summary>

**A.** Le bloc `import` est déclaratif ; `-generate-config-out` produit le HCL à relire et nettoyer. L'ancienne CLI `terraform import` reste valide mais impérative.
</details>

### Q3
Une liste de `count = 3` ressources : vous retirez l'élément du **milieu**. Quel est le problème ?

- A. Les indices sont conservés, avec un trou
- B. Les indices se décalent et touchent les suivantes
- C. Terraform refuse de calculer le plan
- D. Terraform détruit uniquement la dernière

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Les indices se décalent : Terraform détruit et recrée les ressources suivantes. `count` identifie par index. Avec `for_each` sur des clés stables, seul l'élément retiré est détruit.
</details>

### Q4
Une variable marquée `sensitive = true` signifie que sa valeur...

- A. Est masquée à l'écran et chiffrée dans le state
- B. Est masquée à l'écran, mais en clair dans le state
- C. Est lue à chaque plan, mais jamais stockée
- D. Est stockée dans Vault, et non dans le state

<details><summary>Réponse</summary>

**B.** *Réponse complète :* N'apparaît pas dans les sorties CLI, mais reste en clair dans le state. `sensitive` masque l'affichage uniquement. Il faut protéger le state (backend chiffré, accès restreint) et préférer des références à un gestionnaire de secrets.
</details>

### Q5
Pourquoi utiliser un backend distant avec **verrouillage** (locking) ?

- A. Accélérer le calcul du plan en équipe
- B. Empêcher deux `apply` d'écrire en même temps
- C. Chiffrer le code avant son envoi
- D. Conserver l'historique des providers

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Empêcher deux `apply` concurrents de corrompre le state. Le verrou sérialise les opérations d'écriture. Il partage aussi le state entre l'équipe et la CI.
</details>

## B. Langage et lifecycle

### Q6
Comment empêcher la suppression accidentelle d'une base de données de production ?

- A. `prevent_destroy = true`
- B. `ignore_changes = all`
- C. `create_before_destroy = true`
- D. `depends_on = [var.prod]`

<details><summary>Réponse</summary>

**A.** Terraform échoue si un plan doit détruire la ressource. C change l'ordre de remplacement ; B ignore la dérive.
</details>

### Q7
Un autoscaler modifie `desired_capacity` en dehors de Terraform. Comment éviter que le plan le "corrige" ?

- A. `ignore_changes = [desired_capacity]`
- B. `prevent_destroy = true`
- C. `replace_triggered_by = [desired_capacity]`
- D. `create_before_destroy = true`

<details><summary>Réponse</summary>

**A.** `ignore_changes` laisse un attribut géré hors Terraform ; à utiliser avec précaution.
</details>

### Q8
Que fait `terraform apply -replace="aws_instance.web"` ?

- A. Il retire la ressource du state, sans la détruire
- B. Il recrée la ressource, même sans changement
- C. Il importe une ressource qui existe déjà
- D. Il rafraîchit le state de cette ressource

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Force la recréation de cette ressource au prochain apply (remplace `taint`). `-replace` est la méthode moderne, visible dans le plan et sans modifier le state avant revue.
</details>

### Q9
Vous devez générer un nombre variable de blocs `ingress` dans une ressource. Quelle construction ?

- A. Un bloc `ingress` avec `count`
- B. Un bloc `dynamic` avec `for_each`
- C. Une boucle `while` dans la ressource
- D. Un fichier `.tf` par bloc `ingress`

<details><summary>Réponse</summary>

**B.** `dynamic` génère des blocs imbriqués répétés à partir d'une collection.
</details>

### Q10
Deux régions du même provider dans un seul module racine. Comment ?

- A. Un second workspace, un par région
- B. Un second bloc `provider` avec un `alias`
- C. Un second backend, un par région
- D. Un second bloc `terraform` par région

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Des `provider` avec `alias` et `provider = google.eu` sur les ressources. Les alias permettent plusieurs configurations du même provider ; les modules les reçoivent via `providers = { ... }`.
</details>

### Q11
Quel est l'intérêt de `precondition` / `postcondition` dans `lifecycle` ?

- A. Accélérer le plan en évitant des appels
- B. Vérifier une hypothèse et échouer tôt
- C. Remplacer les variables d'un module
- D. Chiffrer les outputs après l'apply

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Valider des hypothèses (ex. image non obsolète, CIDR valide) et échouer tôt avec un message clair. Elles vérifient des garanties sur les entrées/sorties d'une ressource ou d'un data source.
</details>

### Q12
La contrainte de version `~> 5.0` pour un provider autorise...

- A. 5.0.x uniquement
- B. Toute version >= 5.0
- C. **>= 5.0 et < 6.0**
- D. Exactement 5.0

<details><summary>Réponse</summary>

**C.** L'opérateur `~>` autorise l'incrémentation du dernier chiffre indiqué ; `~> 5.0` = 5.x, `~> 5.0.1` = 5.0.x.
</details>

## C. Environnements, CI et tests

### Q13
Pourquoi les workspaces ne sont-ils pas toujours adaptés pour isoler dev et prod ?

- A. Ils sont obsolètes depuis Terraform 1.5
- B. Ils partagent le backend et souvent les identifiants
- C. Ils ne conservent pas de state distinct
- D. Ils n'acceptent pas de fichiers de variables

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Ils partagent la même configuration et backend, avec un risque d'erreur de workspace et des identifiants souvent communs. Pour des environnements fortement isolés (comptes/projets distincts, droits différents), préférer des répertoires/états séparés, parfois avec des modules partagés.
</details>

### Q14
Quelles vérifications faire dans la CI **avant** un `apply` ? *(choisir 3)*

- A. `terraform fmt -check`
- B. `terraform validate`
- C. `terraform plan` revu (et scanné par un outil de politique)
- D. `terraform destroy`
- E. Supprimer le state

<details><summary>Réponse</summary>

**A, B, C.** Format, validation syntaxique, plan relu/scanné. `terraform destroy` et la suppression du state sont destructifs.
</details>

### Q15
Quel outil teste un module avec des **assertions** sans créer d'infrastructure réelle (via `command = plan`) ?

- A. `terraform graph`
- B. `terraform test`
- C. `terraform console`
- D. `terraform output`

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `terraform test` (fichiers `.tftest.hcl`). `terraform test` exécute des runs avec des `assert`, en `plan` ou `apply` (ressources temporaires).
</details>

### Q16
Vous voulez retirer une ressource de la gestion Terraform **sans la détruire** dans le cloud. Quelle commande/bloc ?

- A. Un `destroy -target` ou un bloc `moved`
- B. Un `state rm` ou un bloc `removed`
- C. Une suppression du seul fichier `.tf`
- D. Un `terraform refresh` sans le bloc

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `terraform state rm` ou un bloc `removed { lifecycle { destroy = false } }`. Les deux retirent l'adresse du state sans toucher la ressource réelle. Supprimer simplement le code provoquerait une destruction au prochain apply.
</details>
