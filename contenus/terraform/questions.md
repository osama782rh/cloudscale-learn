# Questions Terraform - Associate, avance et scenarios (GCP / Azure)

58 questions en 6 parties. Les reponses sont masquees : essayez d'abord, **ecrivez votre raisonnement**, puis verifiez.
Quand la question montre du code, **predisez le resultat du `plan`** avant d'ouvrir la reponse.

| Partie | Questions | Niveau |
|--------|-----------|--------|
| A. Fondamentaux et CLI | Q1-Q12 | Associate |
| B. Langage HCL | Q13-Q26 | Associate / avance |
| C. State et refactoring | Q27-Q38 | Avance |
| D. Modules, tests, CI/CD | Q39-Q46 | Avance |
| E. Scenarios GCP et Azure | Q47-Q54 | Praticien |
| F. Debug | Q55-Q58 | Praticien |

---

## A. Fondamentaux et CLI

### Q1
Que fait `terraform init` ? *(choisir 3)*

- A. Telecharge les providers declares
- B. Initialise le backend
- C. Telecharge les modules
- D. Cree les ressources d'infrastructure
- E. Verifie que les ressources existent dans le cloud

<details><summary>Reponse</summary>

**A, B, C.** `init` prepare le repertoire de travail (providers, backend, modules, `.terraform.lock.hcl`). Il ne cree aucune ressource et n'interroge pas le cloud (c'est le role du `plan`/refresh).
</details>

### Q2
Quelle sequence garantit que vous appliquez **exactement** ce qui a ete relu en revue de code ?

- A. `terraform apply -auto-approve` apres le merge
- B. `terraform plan -out=tfplan`, revue, puis `terraform apply tfplan`
- C. `terraform plan`, puis `terraform apply` quelques heures plus tard
- D. `terraform apply -target=...`

<details><summary>Reponse</summary>

**B.** Un plan sauvegarde est applique tel quel (Terraform refuse de l'appliquer si le state a change depuis). En C, la realite a pu changer entre-temps ; D contourne le graphe complet.
</details>

### Q3
Vous modifiez a la main un tag dans la console cloud. Au prochain `terraform plan`, que se passe-t-il ?

- A. Il ignore la derive, car il ne lit que le state
- B. Il detecte la derive et propose de la corriger
- C. Il supprime la ressource modifiee a la main
- D. Il echoue tant que le tag n'est pas retabli

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Terraform detecte la derive pendant le refresh et propose de remettre la valeur de la configuration. Le refresh compare state et realite ; le diff avec la config propose de corriger. Pour accepter le changement sans toucher l'infra : `-refresh-only` (puis aligner la config).
</details>

### Q4
Quelle commande remplace `terraform taint aws_instance.web` (deprecie) ?

- A. `terraform untaint aws_instance.web`
- B. `terraform apply -replace=aws_instance.web`
- C. `terraform state rm aws_instance.web`
- D. `terraform apply -target=aws_instance.web`

<details><summary>Reponse</summary>

**B.** `-replace` marque la ressource pour remplacement **dans le plan** (visible, revuable), contrairement a `taint` qui modifiait le state.
</details>

### Q5
Pour quoi faut-il committer `.terraform.lock.hcl` ?

- A. Il contient les identifiants des providers
- B. Il fige la version et les checksums des providers
- C. Il verrouille le state pendant un apply
- D. Il dispense d'executer `terraform init`

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Il verrouille les versions et checksums des providers pour des runs reproductibles. Le verrou d'etat est un mecanisme distinct (backend). Le lock file garantit que CI et collegues utilisent les memes providers.
</details>

### Q6
La contrainte `version = "~> 5.2"` autorise :

- A. 5.2.x uniquement
- B. `>= 5.2, < 6.0`
- C. `>= 5.2` sans limite
- D. 5.2 exactement

<details><summary>Reponse</summary>

**B.** `~> 5.2` autorise l'increment du dernier chiffre specifie (minor). `~> 5.2.1` serait `>= 5.2.1, < 5.3.0`.
</details>

### Q7
Quelle est la **priorite** correcte des sources de variables (du plus faible au plus fort) ?

- A. default < `terraform.tfvars` < `TF_VAR_*` < `-var`
- B. default < `TF_VAR_*` < `terraform.tfvars` < `-var`
- C. default < `-var` < `TF_VAR_*` < `terraform.tfvars`
- D. `TF_VAR_*` < default < `-var` < `terraform.tfvars`

<details><summary>Reponse</summary>

**B.** Le dernier `-var`/`-var-file` de la ligne de commande l'emporte toujours.
</details>

### Q8
Qu'est-ce que le **state** ?

- A. Une copie du code Terraform deja applique
- B. Le lien entre le code et les ressources reelles
- C. Un cache local des modules telecharges
- D. Un journal des commandes executees

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Le mapping entre les ressources declarees et les ressources reelles, avec leurs attributs connus. Sans state, Terraform ne sait pas quelles ressources lui appartiennent.
</details>

### Q9
Un collegue lance `terraform apply` pendant que votre pipeline en execute un sur le meme state. Que se passe-t-il avec un backend GCS ou azurerm ?

- A. Les deux s'executent et la derniere ecriture gagne
- B. Le second echoue avec `Error acquiring the state lock`
- C. Terraform fusionne les states
- D. Le second est mis en file d'attente automatiquement

<details><summary>Reponse</summary>

**B.** Le verrouillage empeche les ecritures concurrentes. (`-lock-timeout=5m` permet d'attendre.)
</details>

### Q10
Quel est le rapport entre `terraform refresh` et `terraform apply -refresh-only` ?

- A. Les deux sont identiques et modifient le state
- B. `refresh` est deprecie, l'autre demande confirmation
- C. `refresh` modifie l'infrastructure, pas l'autre
- D. `-refresh-only` supprime les ressources en derive

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `refresh` est deprecie ; `apply -refresh-only` montre le plan de mise a jour du state et demande confirmation. Ni l'un ni l'autre ne modifie l'infrastructure, mais `-refresh-only` est plus sur car on **voit** les changements avant de les ecrire dans le state.
</details>

### Q11
Que fait `terraform plan -detailed-exitcode` ?

- A. Il renvoie le code 2 en cas d'erreur
- B. Il renvoie le code 2 en cas de changements
- C. Il affiche le detail de chaque appel d'API
- D. Il applique les changements, puis renvoie 0

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Retourne `0` (rien), `1` (erreur) ou `2` (changements) : utile pour detecter le drift en CI.
</details>

### Q12
`terraform validate` verifie :

- A. L'existence des ressources dans le cloud
- B. La syntaxe et la coherence de la configuration
- C. Le cout estime des ressources declarees
- D. La conformite aux politiques de l'equipe

<details><summary>Reponse</summary>

**B.** *Reponse complete :* La validite syntaxique et la coherence interne de la configuration (pas de credentials requis). Il ne contacte pas les APIs. Les erreurs d'API/permissions n'apparaissent qu'au `plan`/`apply`.
</details>

---

## B. Langage HCL

### Q13
```hcl
variable "names" { default = ["a", "b", "c"] }
resource "local_file" "f" {
  count    = length(var.names)
  filename = "${var.names[count.index]}.txt"
  content  = "x"
}
```
Vous supprimez `"b"` de la liste. Que montre le plan ?

- A. `f[1]` est detruit et `f[2]` est conserve
- B. `f[1]` est modifie et `f[2]` est detruit
- C. Aucune ressource n'est modifiee
- D. Les trois ressources sont recreees

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `f[1]` est modifie (devient `c.txt`) et `f[2]` est detruit : les indices se decalent. `count` adresse par **index**. Avec `for_each = toset(var.names)`, seul `f["b"]` serait detruit. C'est LA raison de preferer `for_each` pour des collections.
</details>

### Q14
```hcl
variable "users" { default = ["alice", "bob"] }
resource "x" "u" { for_each = var.users }
```
Resultat ?

- A. Deux ressources, indexees par numero
- B. Une erreur : `for_each` refuse une liste
- C. Deux ressources, indexees par nom
- D. Une erreur : `default` refuse une liste

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Erreur : `for_each` exige une map ou un set de strings, pas une liste. Corriger : `for_each = toset(var.users)`. Avec un set, `each.key == each.value`.
</details>

### Q15
Quelle est la valeur de `merge({a = 1, b = 2}, {b = 3, c = 4})` ?

- A. `{a=1, b=2, c=4}`
- B. `{a=1, b=3, c=4}`
- C. Erreur : cle dupliquee
- D. `{b=3, c=4}`

<details><summary>Reponse</summary>

**B.** En cas de conflit, la **derniere** map l'emporte.
</details>

### Q16
Valeur de `cidrsubnet("10.0.0.0/16", 8, 5)` ?

- A. `10.0.5.0/24`
- B. `10.0.0.0/24`
- C. `10.5.0.0/16`
- D. `10.0.0.5/24`

<details><summary>Reponse</summary>

**A.** On ajoute 8 bits au prefixe (/16 -> /24) et on prend le sous-reseau n°5 : `10.0.5.0/24`.
</details>

### Q17
Que produit ceci ?
```hcl
locals { servers = [{n="a", z="x"}, {n="b", z="x"}, {n="c", z="y"}] }
output "o" { value = { for s in local.servers : s.z => s.n } }
```

- A. Une map : `{x=["a","b"], y=["c"]}`
- B. Une erreur : la cle `x` apparait deux fois
- C. Une map : `{x="b", y="c"}`
- D. Une map : `{x="a", y="c"}`

<details><summary>Reponse</summary>

**B.** Un `for` produisant une map exige des cles **uniques**. Pour regrouper, ajouter `...` : `{ for s in local.servers : s.z => s.n... }` -> `{x=["a","b"], y=["c"]}`.
</details>

### Q18
Quel est l'interet de `try(var.config.timeout, 30)` ?

- A. Reessayer l'appel d'API 30 fois
- B. Renvoyer 30 si `timeout` est absent
- C. Convertir `timeout` en nombre
- D. Limiter l'execution a 30 secondes

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Retourner 30 si l'attribut `timeout` n'existe pas ou provoque une erreur. `try` evalue les expressions dans l'ordre et retourne la premiere sans erreur. `can()` retourne un booleen.
</details>

### Q19
Quand utiliser un bloc `dynamic` ?

- A. Pour creer plusieurs ressources identiques
- B. Pour repeter un bloc imbrique dans une ressource
- C. Pour lire une data source a chaque apply
- D. Pour declarer des variables a l'execution

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Pour generer des blocs imbriques repetables a l'interieur d'une ressource (ex. `security_rule`, `ingress`). Pour plusieurs ressources : `count`/`for_each`.
</details>

### Q20
Une variable est declaree `sensitive = true`. Laquelle des affirmations est **vraie** ?

- A. Elle est masquee a l'ecran, chiffree dans le state
- B. Elle est masquee a l'ecran, en clair dans le state
- C. Elle est absente de l'ecran et du state
- D. Elle est inutilisable dans une ressource

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Sa valeur est masquee dans la sortie CLI, mais stockee en clair dans le state. Proteger le state est indispensable. Pour eviter la persistance, voir les *ephemeral values* / arguments *write-only* (versions recentes).
</details>

### Q21
Quelle difference entre `validation` dans une variable et `precondition` dans `lifecycle` ?

- A. `precondition` teste une entree, `validation` un contexte
- B. `validation` teste une entree, `precondition` un contexte
- C. `validation` bloque le plan, `precondition` avertit
- D. `validation` s'execute apres l'apply, l'autre avant

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `validation` verifie une valeur d'entree seule ; `precondition` verifie une hypothese dans le contexte d'une ressource (peut referencer d'autres objets, data sources). (`validation` ne peut referencer, historiquement, que la variable elle-meme ; `check` est la version non bloquante.)
</details>

### Q22
```hcl
resource "aws_instance" "x" {
  lifecycle { create_before_destroy = true }
  tags = { Name = "web" }
  # ... l'API impose un nom unique de ressource
}
```
Quel piege avec `create_before_destroy` ?

- A. Les deux versions coexistent : le state est verrouille
- B. Les deux versions coexistent : le nom unique bloque
- C. L'ancienne version n'est jamais detruite
- D. L'ancienne version est detruite en premier

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Les deux versions doivent coexister : si un attribut doit etre unique (nom), la creation du remplacant echoue ; utiliser `name_prefix` ou un suffixe aleatoire.
</details>

### Q23
Pourquoi utiliser `ignore_changes = [template[0].containers[0].image]` sur un service Cloud Run ?

- A. Parce que l'image ralentit le calcul du plan
- B. Parce que la CI met l'image a jour hors Terraform
- C. Parce que l'image est chiffree dans le state
- D. Parce que l'image force un rollback a chaque apply

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Parce que l'image est mise a jour hors Terraform (Cloud Deploy/CI) et Terraform ne doit pas la "remettre en arriere". Partage des responsabilites : Terraform gere l'infrastructure, le pipeline gere la version deployee.
</details>

### Q24
`prevent_destroy = true` est present sur une base. Un developpeur **supprime le bloc `resource`** de la config puis `apply`. Que se passe-t-il ?

- A. La base est protegee : l'apply echoue
- B. La base est detruite : la protection a disparu
- C. La base est conservee, mais sort du state
- D. La base est detruite apres une confirmation speciale

<details><summary>Reponse</summary>

**B.** *Reponse complete :* La base est detruite : `prevent_destroy` n'existe plus dans la config. `prevent_destroy` n'est pas une protection absolue. Complements : `deletion_protection` du provider, locks Azure, IAM, Org Policy, revue de PR.
</details>

### Q25
Quelle est la difference entre `depends_on` et une reference implicite ?

- A. `depends_on` est automatique, la reference explicite
- B. La reference est automatique, `depends_on` explicite
- C. La reference vaut entre modules, `depends_on` non
- D. `depends_on` supprime tout parallelisme du plan

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Une reference (`x.y.id`) cree une dependance automatiquement ; `depends_on` sert aux dependances non visibles et peut rendre le plan plus conservateur.
</details>

### Q26
Pourquoi les provisioners sont-ils consideres comme **dernier recours** ?

- A. Ils exigent une licence HCP Terraform
- B. Ils echappent au plan et se rejouent mal
- C. Ils ne fonctionnent que sur Windows
- D. Ils chiffrent le state a chaque execution

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Ils ne sont pas declaratifs, ne sont pas modelises dans le plan et leurs echecs sont difficiles a rejouer ; il vaut mieux cloud-init, images pre-construites ou ressources natives.
</details>

---

## C. State et refactoring

### Q27
Vous renommez `google_storage_bucket.logs` en `google_storage_bucket.audit` dans le code. Comment eviter la destruction/recreation du bucket ?

- A. Ajouter un bloc `import`, avec l'id de `logs`
- B. Ajouter un bloc `moved`, de `logs` vers `audit`
- C. Lancer `terraform taint` sur `logs`
- D. Supprimer le state, puis relancer un apply

<details><summary>Reponse</summary>

**B.** Le bloc `moved` est declaratif et revuable (equivalent versionne de `terraform state mv`).
</details>

### Q28
Une ressource existe deja dans le cloud (creee a la main). Quelle approche **declarative et revuable** pour l'adopter ?

- A. Un bloc `moved`, puis `terraform plan`
- B. Un bloc `import`, puis `terraform plan`
- C. La commande `terraform state push`
- D. La commande `terraform refresh`

<details><summary>Reponse</summary>

**B.** Disponible depuis 1.5. L'import apparait dans le plan, donc passe en revue de PR.
</details>

### Q29
Vous voulez que Terraform **cesse de gerer** une ressource sans la detruire. Quelle approche moderne ?

- A. Un bloc `moved` sans destination
- B. Un bloc `removed` avec `destroy = false`
- C. Un argument `prevent_destroy = true`
- D. Une commande `terraform destroy -target`

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Un bloc `removed { from = ... lifecycle { destroy = false } }` (ou `terraform state rm`). Mettre en commentaire sans `removed` **detruirait** la ressource.
</details>

### Q30
Un `terraform apply` a ete interrompu (CI tue) et le verrou persiste. Quand utiliser `force-unlock` ?

- A. Des que le message de verrou apparait
- B. Apres avoir verifie qu'aucun run n'est en cours
- C. Jamais : il faut recreer le backend
- D. Seulement avec un backend local

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Seulement apres avoir verifie qu'aucun run n'est reellement en cours sur ce state. Debloquer un verrou actif peut corrompre le state.
</details>

### Q31
Pourquoi le bloc `backend` n'accepte-t-il pas `var.bucket` ?

- A. Il est initialise apres la creation des ressources
- B. Il est initialise avant l'evaluation des variables
- C. Il n'accepte que des variables marquees `sensitive`
- D. Il n'accepte que des variables d'un module enfant

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Le backend est initialise avant l'evaluation des variables ; utiliser la configuration partielle (`-backend-config`).
</details>

### Q32
Que contient le state qui pose un probleme de securite ?

- A. Des secrets chiffres avec une cle locale
- B. Des secrets en clair dans les attributs
- C. Le code source complet des modules
- D. Le journal des connexions au backend

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Les attributs des ressources, dont des secrets en clair (mots de passe, cles) meme marques `sensitive`. D'ou : backend chiffre + IAM strict + versioning + jamais dans Git.
</details>

### Q33
Pour un projet avec reseau, plateforme et applications, quelle organisation du state est recommandee ?

- A. Un state unique pour tout le projet
- B. Un state par couche, avec des droits distincts
- C. Un state distinct pour chaque ressource
- D. Un state distinct pour chaque developpeur

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Plusieurs states decoupes par couche/cycle de vie/equipe, avec des droits distincts. Reduit le rayon d'impact, accelere les plans, permet des droits fins. Eviter l'exces inverse : un state par ressource.
</details>

### Q34
Pour lire l'ID d'un VPC gere dans un **autre state**, quelle option est preferee ?

- A. Un `terraform_remote_state`, dans tous les cas
- B. Une data source native, comme `google_compute_network`
- C. Un ID copie en dur dans `terraform.tfvars`
- D. Un state unique, partage par les deux projets

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Une data source native (`data "google_compute_network"`) qui lit la realite, ou un output publie dans un store (couplage faible). `terraform_remote_state` donne acces a **tout** le state source (y compris des secrets) et cree un couplage fort.
</details>

### Q35
Que fait `terraform state rm google_storage_bucket.b` ?

- A. Il detruit le bucket, puis nettoie le state
- B. Il retire le bucket du state, sans le detruire
- C. Il supprime le bloc `resource` du code
- D. Il verrouille le bucket contre la suppression

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Retire le bucket du state ; il continue d'exister, et le prochain plan voudra le recreer s'il est toujours dans la config.
</details>

### Q36
Les workspaces CLI conviennent-ils pour separer dev et prod ?

- A. Non : ils sont limites a un seul provider
- B. Non : ils partagent le backend et les credentials
- C. Oui : c'est la methode d'isolation recommandee
- D. Oui : chaque workspace a ses propres credentials

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Non en general : meme backend, memes credentials, risque d'erreur de workspace ; preferer dossiers/states separes et comptes/projets/abonnements distincts. Les workspaces CLI sont utiles pour des copies **identiques et ephemeres** (tests). Ils different des workspaces HCP Terraform.
</details>

### Q37
Vous migrez le state du backend local vers GCS. Quelles etapes ?

- A. Declarer le backend, puis `init -reconfigure`
- B. Declarer le backend, puis `init -migrate-state`
- C. Copier le fichier a la main, puis `plan`
- D. Declarer le backend, puis `apply`

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Ajouter le bloc `backend "gcs"` puis `terraform init -migrate-state`. `-reconfigure` **ignore** l'ancien state sans le migrer.
</details>

### Q38
Comment detecter automatiquement le **drift** chaque nuit ?

- A. Un `apply -auto-approve` planifie, sans alerte
- B. Un `plan -detailed-exitcode` planifie, avec alerte
- C. Un `validate -json` planifie, avec alerte
- D. Un `state list` planifie, compare a la veille

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Un job planifie executant `terraform plan -detailed-exitcode` (code 2 = changements) avec alerte, ou la detection de drift de HCP Terraform. Ne pas auto-appliquer : un humain decide si c'est un drift a corriger ou a accepter.
</details>

---

## D. Modules, tests, CI/CD

### Q39
Un module enfant doit-il contenir un bloc `provider` ?

- A. Oui : chaque module configure son provider
- B. Non : la configuration vient du module appelant
- C. Oui, mais seulement pour declarer des alias
- D. Non, sauf pour les modules Azure

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Non : il declare `required_providers`, la configuration vient du module appelant (`providers = {...}`), sinon on ne peut plus l'utiliser avec `count/for_each` ni le supprimer proprement.
</details>

### Q40
Quelle est la bonne pratique de versionnement pour un module consomme en production ?

- A. La branche par defaut du depot Git
- B. Une version epinglee, comme `?ref=v1.4.0`
- C. Une reference mobile, comme `?ref=main`
- D. Une copie du code dans chaque projet

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `source = "git::https://...git?ref=v1.4.0"` ou `version = "~> 1.4"` (Registry). Un tag immuable rend les deploiements reproductibles.
</details>

### Q41
Quelle commande/fonction teste un module avec des assertions sur le plan, sans outils externes ?

- A. `terraform validate`
- B. `terraform test`
- C. `terraform console`
- D. `terraform graph`

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `terraform test` (fichiers `.tftest.hcl`, `run` + `assert`, `mock_provider`). Disponible depuis 1.6 ; `mock_provider` depuis 1.7.
</details>

### Q42
Quel outil analyse la **securite statique** (bucket public, chiffrement absent) de la configuration avant le deploiement ?

- A. `terraform fmt`
- B. Checkov ou Trivy
- C. `terraform show`
- D. `terraform validate`

<details><summary>Reponse</summary>

**B.** tflint cible plutot les erreurs de provider/convention ; Checkov/Trivy les mauvaises configurations de securite.
</details>

### Q43
Dans un pipeline, comment appliquer les changements apres approbation en garantissant que le plan applique est **celui valide** ?

- A. Rejouer `plan`, puis lancer `apply -auto-approve`
- B. Conserver `tfplan` en artefact et l'appliquer tel quel
- C. Appliquer depuis un poste local apres la revue
- D. Appliquer avec `-target` sur les ressources validees

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Sauvegarder `tfplan` en artefact au moment de la PR, puis `terraform apply tfplan` apres approbation dans un environnement protege. Terraform refuse un plan perime (state change depuis).
</details>

### Q44
Comment authentifier un pipeline **GitHub Actions** vers GCP et Azure **sans secret statique** ?

- A. Une cle JSON dans les secrets GitHub
- B. Une federation OIDC avec `id-token: write`
- C. Le mot de passe d'un compte de service
- D. Une cle SSH de deploiement par cloud

<details><summary>Reponse</summary>

**B.** *Reponse complete :* OIDC : Workload Identity Federation (GCP) / federated credentials (Azure) avec `id-token: write`. Jetons courts, lies au depot/branche/environnement via des conditions.
</details>

### Q45
Quelle est la difference entre Sentinel (ou OPA) et Azure Policy / Org Policy ?

- A. Azure Policy evalue le plan, Sentinel agit dans le cloud
- B. Sentinel evalue le plan, Azure Policy agit dans le cloud
- C. Sentinel gere les couts, Azure Policy la securite
- D. Sentinel remplace IAM, Azure Policy le complete

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Sentinel/OPA evaluent le plan avant l'apply (shift-left) ; Azure Policy / Org Policy appliquent les regles dans le cloud, quel que soit l'outil (garde-fou final). On combine les deux.
</details>

### Q46
Que signifie OpenTofu ?

- A. Un plugin officiel de Terraform
- B. Un fork open source de Terraform
- C. Un module du registry public
- D. Un service manage par HashiCorp

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Un fork open source (Linux Foundation) de Terraform, cree apres le passage de Terraform a la licence BSL 1.1. Globalement compatible ; certaines fonctions divergent (ex. chiffrement natif du state). A connaitre pour le contexte, pas pour les examens Terraform Associate (qui portent sur Terraform/HCP).
</details>

---

## E. Scenarios GCP et Azure

### Q47
Un pipeline CI doit appliquer Terraform sur GCP. L'identite utilisee peut creer des SA et modifier l'IAM. Comment reduire le risque ?

- A. Un SA unique avec `roles/owner` sur le projet
- B. Un SA dedie par couche, limite au depot par WIF
- C. Un SA administrateur partage entre les depots
- D. Un compte personnel avec MFA pour chaque apply

<details><summary>Reponse</summary>

**B.** *Reponse complete :* SA dediee par couche avec moindre privilege, acces via WIF conditionne au depot/branche, separation plan (lecture) / apply (ecriture, environnement protege).
</details>

### Q48
Dans quel ordre le risque est-il croissant ? `google_project_iam_member`, `google_project_iam_binding`, `google_project_iam_policy`

- A. `policy` < `binding` < `member`
- B. `member` < `binding` < `policy`
- C. `binding` < `member` < `policy`
- D. `member` < `policy` < `binding`

<details><summary>Reponse</summary>

**B.** *Reponse complete :* `member` (ajoute un membre) < `binding` (remplace tous les membres d'un role) < `policy` (remplace toute la policy). `iam_policy` peut vous verrouiller hors du projet. Par defaut, `iam_member`.
</details>

### Q49
`terraform destroy` d'un environnement desactive une API partagee (ex. `compute.googleapis.com`) et casse d'autres ressources. Reglage a appliquer ?

- A. Supprimer `google_project_service`
- B. `disable_on_destroy = false`
- C. `prevent_destroy = true` sur le projet
- D. Rien

<details><summary>Reponse</summary>

**B.** Evite de desactiver l'API lors de la destruction de la ressource.
</details>

### Q50
`terraform apply` retourne `Error 409: ... already exists` pour un bucket GCS cree manuellement. Que faites-vous ?

- A. Supprimer le bucket, puis relancer l'apply
- B. Importer le bucket, puis aligner la configuration
- C. Changer la version du provider, puis relancer
- D. Relancer l'apply avec l'option `-target`

<details><summary>Reponse</summary>

**B.** La suppression pourrait detruire des donnees. L'import adopte la ressource existante.
</details>

### Q51
Sur Azure, votre pipeline s'authentifie avec un client secret qui expire tous les 6 mois et a deja fuite une fois. Alternative ?

- A. Un secret plus long, valable deux ans
- B. Une federated credential OIDC, sans secret
- C. Un compte utilisateur, avec MFA desactive
- D. Une cle d'acces de compte de stockage

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Federated credential (OIDC) sur une identite (app registration ou managed identity) : `ARM_USE_OIDC=true`, pas de secret. Ou **managed identity** si le runner est dans Azure.
</details>

### Q52
Une fonctionnalite Azure toute recente n'est **pas encore supportee** par `azurerm`. Que faire ?

- A. Attendre la prochaine version de `azurerm`
- B. Utiliser le provider `azapi` pour cette ressource
- C. Creer la ressource a la main dans le portail
- D. Maintenir un fork du provider `azurerm`

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Utiliser le provider `azapi` (acces direct a l'API ARM) pour cette ressource, tout en restant dans Terraform. Bicep est l'autre option (jour-0), mais `azapi` evite de quitter Terraform.
</details>

### Q53
Vous gerez le state Azure dans un compte de stockage. Quelles mesures de securite ? *(choisir 3)*

- A. Acces par **Entra ID (RBAC)** (`use_azuread_auth`) plutot que cle de compte
- B. **Soft delete et versioning** des blobs
- C. Compte de stockage public pour faciliter la CI
- D. Restriction reseau (pare-feu / Private Endpoint)
- E. Partager la cle de compte entre tous les developpeurs

<details><summary>Reponse</summary>

**A, B, D.** Le state contient des secrets : acces restreint, recuperation possible, reseau limite.
</details>

### Q54
Apres `terraform apply` sur Azure, une affectation de role (`azurerm_role_assignment`) est creee mais la ressource qui en depend echoue en `AuthorizationFailed` pendant quelques minutes. Pourquoi, et que faire ?

- A. Le provider a un bug : revenir a une version anterieure
- B. La propagation RBAC prend du temps : attendre ou reessayer
- C. Le role n'existe pas : en creer un personnalise
- D. Le state est corrompu : le restaurer puis relancer

<details><summary>Reponse</summary>

**B.** *Reponse complete :* Propagation RBAC (coherence eventuelle) ; ajouter un delai (`time_sleep`) ou reessayer, et ordonner via `depends_on`.
</details>

---

## F. Debug

### Q55
`Error: Cycle: google_compute_firewall.a, google_compute_instance.b`. Que signifie-t-elle et comment la corriger ?

<details><summary>Reponse</summary>

Une **dependance circulaire** : `a` depend de `b` et inversement (ex. regle de pare-feu qui reference l'instance qui reference la regle via un tag/ID). Corriger en **cassant le cycle** : utiliser une valeur statique (tag reseau, nom) au lieu de l'attribut de l'autre ressource, ou extraire la liaison dans une ressource separee. `terraform graph` aide a visualiser le cycle.
</details>

### Q56
Le plan indique `# aws_db_instance.main must be replaced ... forces replacement` apres un changement de variable. Que faites-vous **avant** d'appliquer ?

<details><summary>Reponse</summary>

1. Identifier l'attribut marque `# forces replacement` dans le plan.
2. Se demander si le changement est voulu ; sinon corriger la valeur / utiliser `ignore_changes`.
3. Si voulu : **sauvegarder les donnees** (snapshot), verifier `prevent_destroy`/`deletion_protection`, prevoir `create_before_destroy` et la migration de donnees, puis relire le plan en PR.
Ne jamais appliquer a l'aveugle un remplacement sur une ressource avec etat.
</details>

### Q57
Un `plan` montre un diff **permanent** sur une liste de blocs `rule` alors que rien n'a change. Pistes ?

<details><summary>Reponse</summary>

Le service API **reordonne ou normalise** la valeur (ordre, casse, valeurs par defaut ajoutees). Pistes : trier/normaliser dans la config (`sort`, `lower`), utiliser des `set` plutot que des listes si l'ordre n'est pas significatif, `ignore_changes` cible sur l'attribut, ou mettre a jour le provider (bug connu). Verifier avec `terraform show -json` la valeur reelle vs configuree.
</details>

### Q58
Votre `plan` prend 25 minutes et le state fait 80 Mo. Quelles actions, par ordre d'efficacite ?

<details><summary>Reponse</summary>

1. **Decouper le state** par couche/equipe (reseau, plateforme, apps).
2. Remplacer les `terraform_remote_state` lourds par des data sources ciblees.
3. Eviter des modules qui instancient des centaines de ressources avec des data sources redondantes.
4. Ajuster `-parallelism` (monter si pas de 429, baisser sinon) ; utiliser `-refresh=false` seulement en depannage controle.
5. `-target` uniquement comme depannage ponctuel, pas comme workflow.
</details>

---

## Grille d'auto-evaluation

| Score (58) | Interpretation |
|------------|----------------|
| 52-58 | Pret pour l'Associate et les entretiens Terraform seniors |
| 44-51 | Solide : revoir state/refactoring et CI/CD |
| 35-43 | Correct : refaire les labs 1-3 puis retenter |
| < 35 | Relire module 08 puis ce cours, refaire les labs |

Apres le test : pour chaque erreur, **ecrivez un mini exemple HCL** qui illustre le point et executez-le avec `terraform plan` (labs en `labs/`).
