# Questions Terraform - Associate, avancé et scénarios (GCP / Azure)

58 questions en 6 parties. Les réponses sont masquées : essayez d'abord, **écrivez votre raisonnement**, puis vérifiez.
Quand la question montre du code, **prédisez le résultat du `plan`** avant d'ouvrir la réponse.

| Partie | Questions | Niveau |
|--------|-----------|--------|
| A. Fondamentaux et CLI | Q1-Q12 | Associate |
| B. Langage HCL | Q13-Q26 | Associate / avancé |
| C. State et refactoring | Q27-Q38 | Avancé |
| D. Modules, tests, CI/CD | Q39-Q46 | Avancé |
| E. Scénarios GCP et Azure | Q47-Q54 | Praticien |
| F. Debug | Q55-Q58 | Praticien |

---

## A. Fondamentaux et CLI

### Q1
Que fait `terraform init` ? *(choisir 3)*

- A. Télécharge les providers déclarés
- B. Initialise le backend
- C. Télécharge les modules
- D. Crée les ressources d'infrastructure
- E. Vérifie que les ressources existent dans le cloud

<details><summary>Réponse</summary>

**A, B, C.** `init` prépare le répertoire de travail (providers, backend, modules, `.terraform.lock.hcl`). Il ne crée aucune ressource et n'interroge pas le cloud (c'est le rôle du `plan`/refresh).
</details>

### Q2
Quelle séquence garantit que vous appliquez **exactement** ce qui a été relu en revue de code ?

- A. `terraform apply -auto-approve` après le merge
- B. `terraform plan -out=tfplan`, revue, puis `terraform apply tfplan`
- C. `terraform plan`, puis `terraform apply` quelques heures plus tard
- D. `terraform apply -target=...`

<details><summary>Réponse</summary>

**B.** Un plan sauvegardé est appliqué tel quel (Terraform refuse de l'appliquer si le state a changé depuis). En C, la réalité a pu changer entre-temps ; D contourne le graphe complet.
</details>

### Q3
Vous modifiez à la main un tag dans la console cloud. Au prochain `terraform plan`, que se passe-t-il ?

- A. Il ignore la dérive, car il ne lit que le state
- B. Il détecte la dérive et propose de la corriger
- C. Il supprime la ressource modifiée à la main
- D. Il échoue tant que le tag n'est pas rétabli

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Terraform détecte la dérive pendant le refresh et propose de remettre la valeur de la configuration. Le refresh compare state et réalité ; le diff avec la config propose de corriger. Pour accepter le changement sans toucher l'infra : `-refresh-only` (puis aligner la config).
</details>

### Q4
Quelle commande remplace `terraform taint aws_instance.web` (déprécié) ?

- A. `terraform untaint aws_instance.web`
- B. `terraform apply -replace=aws_instance.web`
- C. `terraform state rm aws_instance.web`
- D. `terraform apply -target=aws_instance.web`

<details><summary>Réponse</summary>

**B.** `-replace` marque la ressource pour remplacement **dans le plan** (visible, revuable), contrairement à `taint` qui modifiait le state.
</details>

### Q5
Pour quoi faut-il committer `.terraform.lock.hcl` ?

- A. Il contient les identifiants des providers
- B. Il fige la version et les checksums des providers
- C. Il verrouille le state pendant un apply
- D. Il dispense d'exécuter `terraform init`

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Il verrouille les versions et checksums des providers pour des runs reproductibles. Le verrou d'état est un mécanisme distinct (backend). Le lock file garantit que CI et collègues utilisent les mêmes providers.
</details>

### Q6
La contrainte `version = "~> 5.2"` autorise :

- A. 5.2.x uniquement
- B. `>= 5.2, < 6.0`
- C. `>= 5.2` sans limite
- D. 5.2 exactement

<details><summary>Réponse</summary>

**B.** `~> 5.2` autorise l'incrément du dernier chiffre spécifié (minor). `~> 5.2.1` serait `>= 5.2.1, < 5.3.0`.
</details>

### Q7
Quelle est la **priorité** correcte des sources de variables (du plus faible au plus fort) ?

- A. default < `terraform.tfvars` < `TF_VAR_*` < `-var`
- B. default < `TF_VAR_*` < `terraform.tfvars` < `-var`
- C. default < `-var` < `TF_VAR_*` < `terraform.tfvars`
- D. `TF_VAR_*` < default < `-var` < `terraform.tfvars`

<details><summary>Réponse</summary>

**B.** Le dernier `-var`/`-var-file` de la ligne de commande l'emporte toujours.
</details>

### Q8
Qu'est-ce que le **state** ?

- A. Une copie du code Terraform déjà appliqué
- B. Le lien entre le code et les ressources réelles
- C. Un cache local des modules téléchargés
- D. Un journal des commandes exécutées

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Le mapping entre les ressources déclarées et les ressources réelles, avec leurs attributs connus. Sans state, Terraform ne sait pas quelles ressources lui appartiennent.
</details>

### Q9
Un collègue lance `terraform apply` pendant que votre pipeline en exécute un sur le même state. Que se passe-t-il avec un backend GCS ou azurerm ?

- A. Les deux s'exécutent et la dernière écriture gagne
- B. Le second échoue avec `Error acquiring the state lock`
- C. Terraform fusionne les states
- D. Le second est mis en file d'attente automatiquement

<details><summary>Réponse</summary>

**B.** Le verrouillage empêche les écritures concurrentes. (`-lock-timeout=5m` permet d'attendre.)
</details>

### Q10
Quel est le rapport entre `terraform refresh` et `terraform apply -refresh-only` ?

- A. Les deux sont identiques et modifient le state
- B. `refresh` est déprécié, l'autre demande confirmation
- C. `refresh` modifie l'infrastructure, pas l'autre
- D. `-refresh-only` supprime les ressources en dérive

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `refresh` est déprécié ; `apply -refresh-only` montre le plan de mise à jour du state et demande confirmation. Ni l'un ni l'autre ne modifie l'infrastructure, mais `-refresh-only` est plus sûr car on **voit** les changements avant de les écrire dans le state.
</details>

### Q11
Que fait `terraform plan -detailed-exitcode` ?

- A. Il renvoie le code 2 en cas d'erreur
- B. Il renvoie le code 2 en cas de changements
- C. Il affiche le détail de chaque appel d'API
- D. Il applique les changements, puis renvoie 0

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Retourne `0` (rien), `1` (erreur) ou `2` (changements) : utile pour détecter le drift en CI.
</details>

### Q12
`terraform validate` vérifie :

- A. L'existence des ressources dans le cloud
- B. La syntaxe et la cohérence de la configuration
- C. Le coût estime des ressources déclarées
- D. La conformité aux politiques de l'équipe

<details><summary>Réponse</summary>

**B.** *Réponse complète :* La validité syntaxique et la cohérence interne de la configuration (pas de credentials requis). Il ne contacte pas les APIs. Les erreurs d'API/permissions n'apparaissent qu'au `plan`/`apply`.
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

- A. `f[1]` est détruit et `f[2]` est conservé
- B. `f[1]` est modifié et `f[2]` est détruit
- C. Aucune ressource n'est modifiée
- D. Les trois ressources sont recréées

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `f[1]` est modifié (devient `c.txt`) et `f[2]` est détruit : les indices se décalent. `count` adresse par **index**. Avec `for_each = toset(var.names)`, seul `f["b"]` serait détruit. C'est LA raison de préférer `for_each` pour des collections.
</details>

### Q14
```hcl
variable "users" { default = ["alice", "bob"] }
resource "x" "u" { for_each = var.users }
```
Résultat ?

- A. Deux ressources, indexées par numéro
- B. Une erreur : `for_each` refuse une liste
- C. Deux ressources, indexées par nom
- D. Une erreur : `default` refuse une liste

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Erreur : `for_each` exige une map ou un set de strings, pas une liste. Corriger : `for_each = toset(var.users)`. Avec un set, `each.key == each.value`.
</details>

### Q15
Quelle est la valeur de `merge({a = 1, b = 2}, {b = 3, c = 4})` ?

- A. `{a=1, b=2, c=4}`
- B. `{a=1, b=3, c=4}`
- C. Erreur : clé dupliquée
- D. `{b=3, c=4}`

<details><summary>Réponse</summary>

**B.** En cas de conflit, la **dernière** map l'emporte.
</details>

### Q16
Valeur de `cidrsubnet("10.0.0.0/16", 8, 5)` ?

- A. `10.0.5.0/24`
- B. `10.0.0.0/24`
- C. `10.5.0.0/16`
- D. `10.0.0.5/24`

<details><summary>Réponse</summary>

**A.** On ajoute 8 bits au préfixe (/16 -> /24) et on prend le sous-réseau n°5 : `10.0.5.0/24`.
</details>

### Q17
Que produit ceci ?
```hcl
locals { servers = [{n="a", z="x"}, {n="b", z="x"}, {n="c", z="y"}] }
output "o" { value = { for s in local.servers : s.z => s.n } }
```

- A. Une map : `{x=["a","b"], y=["c"]}`
- B. Une erreur : la clé `x` apparaît deux fois
- C. Une map : `{x="b", y="c"}`
- D. Une map : `{x="a", y="c"}`

<details><summary>Réponse</summary>

**B.** Un `for` produisant une map exige des clés **uniques**. Pour regrouper, ajouter `...` : `{ for s in local.servers : s.z => s.n... }` -> `{x=["a","b"], y=["c"]}`.
</details>

### Q18
Quel est l'intérêt de `try(var.config.timeout, 30)` ?

- A. Réessayer l'appel d'API 30 fois
- B. Renvoyer 30 si `timeout` est absent
- C. Convertir `timeout` en nombre
- D. Limiter l'exécution à 30 secondes

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Retourner 30 si l'attribut `timeout` n'existe pas ou provoque une erreur. `try` évalue les expressions dans l'ordre et retourne la première sans erreur. `can()` retourne un booléen.
</details>

### Q19
Quand utiliser un bloc `dynamic` ?

- A. Pour créer plusieurs ressources identiques
- B. Pour répéter un bloc imbriqué dans une ressource
- C. Pour lire une data source à chaque apply
- D. Pour déclarer des variables à l'exécution

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Pour générer des blocs imbriqués répétables à l'intérieur d'une ressource (ex. `security_rule`, `ingress`). Pour plusieurs ressources : `count`/`for_each`.
</details>

### Q20
Une variable est déclarée `sensitive = true`. Laquelle des affirmations est **vraie** ?

- A. Elle est masquée à l'écran, chiffrée dans le state
- B. Elle est masquée à l'écran, en clair dans le state
- C. Elle est absente de l'écran et du state
- D. Elle est inutilisable dans une ressource

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Sa valeur est masquée dans la sortie CLI, mais stockée en clair dans le state. Protéger le state est indispensable. Pour éviter la persistance, voir les *ephemeral values* / arguments *write-only* (versions récentes).
</details>

### Q21
Quelle différence entre `validation` dans une variable et `precondition` dans `lifecycle` ?

- A. `precondition` teste une entrée, `validation` un contexte
- B. `validation` teste une entrée, `precondition` un contexte
- C. `validation` bloque le plan, `precondition` avertit
- D. `validation` s'exécute après l'apply, l'autre avant

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `validation` vérifie une valeur d'entrée seule ; `precondition` vérifie une hypothèse dans le contexte d'une ressource (peut référencer d'autres objets, data sources). (`validation` ne peut référencer, historiquement, que la variable elle-même ; `check` est la version non bloquante.)
</details>

### Q22
```hcl
resource "aws_instance" "x" {
  lifecycle { create_before_destroy = true }
  tags = { Name = "web" }
  # ... l'API impose un nom unique de ressource
}
```
Quel piège avec `create_before_destroy` ?

- A. Les deux versions coexistent : le state est verrouillé
- B. Les deux versions coexistent : le nom unique bloque
- C. L'ancienne version n'est jamais détruite
- D. L'ancienne version est détruite en premier

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Les deux versions doivent coexister : si un attribut doit être unique (nom), la création du remplaçant échoue ; utiliser `name_prefix` ou un suffixe aléatoire.
</details>

### Q23
Pourquoi utiliser `ignore_changes = [template[0].containers[0].image]` sur un service Cloud Run ?

- A. Parce que l'image ralentit le calcul du plan
- B. Parce que la CI met l'image à jour hors Terraform
- C. Parce que l'image est chiffrée dans le state
- D. Parce que l'image force un rollback à chaque apply

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Parce que l'image est mise à jour hors Terraform (Cloud Deploy/CI) et Terraform ne doit pas la "remettre en arrière". Partage des responsabilités : Terraform gère l'infrastructure, le pipeline gère la version déployée.
</details>

### Q24
`prevent_destroy = true` est présent sur une base. Un développeur **supprime le bloc `resource`** de la config puis `apply`. Que se passe-t-il ?

- A. La base est protégée : l'apply échoue
- B. La base est détruite : la protection a disparu
- C. La base est conservée, mais sort du state
- D. La base est détruite après une confirmation spéciale

<details><summary>Réponse</summary>

**B.** *Réponse complète :* La base est détruite : `prevent_destroy` n'existe plus dans la config. `prevent_destroy` n'est pas une protection absolue. Compléments : `deletion_protection` du provider, locks Azure, IAM, Org Policy, revue de PR.
</details>

### Q25
Quelle est la différence entre `depends_on` et une référence implicite ?

- A. `depends_on` est automatique, la référence explicite
- B. La référence est automatique, `depends_on` explicite
- C. La référence vaut entre modules, `depends_on` non
- D. `depends_on` supprime tout parallélisme du plan

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Une référence (`x.y.id`) crée une dépendance automatiquement ; `depends_on` sert aux dépendances non visibles et peut rendre le plan plus conservateur.
</details>

### Q26
Pourquoi les provisioners sont-ils considérés comme **dernier recours** ?

- A. Ils exigent une licence HCP Terraform
- B. Ils échappent au plan et se rejouent mal
- C. Ils ne fonctionnent que sur Windows
- D. Ils chiffrent le state à chaque exécution

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Ils ne sont pas déclaratifs, ne sont pas modélisés dans le plan et leurs échecs sont difficiles à rejouer ; il vaut mieux cloud-init, images pré-construites ou ressources natives.
</details>

---

## C. State et refactoring

### Q27
Vous renommez `google_storage_bucket.logs` en `google_storage_bucket.audit` dans le code. Comment éviter la destruction/recréation du bucket ?

- A. Ajouter un bloc `import`, avec l'id de `logs`
- B. Ajouter un bloc `moved`, de `logs` vers `audit`
- C. Lancer `terraform taint` sur `logs`
- D. Supprimer le state, puis relancer un apply

<details><summary>Réponse</summary>

**B.** Le bloc `moved` est déclaratif et revuable (équivalent versionné de `terraform state mv`).
</details>

### Q28
Une ressource existe déjà dans le cloud (créée à la main). Quelle approche **déclarative et revuable** pour l'adopter ?

- A. Un bloc `moved`, puis `terraform plan`
- B. Un bloc `import`, puis `terraform plan`
- C. La commande `terraform state push`
- D. La commande `terraform refresh`

<details><summary>Réponse</summary>

**B.** Disponible depuis 1.5. L'import apparaît dans le plan, donc passe en revue de PR.
</details>

### Q29
Vous voulez que Terraform **cesse de gérer** une ressource sans la détruire. Quelle approche moderne ?

- A. Un bloc `moved` sans destination
- B. Un bloc `removed` avec `destroy = false`
- C. Un argument `prevent_destroy = true`
- D. Une commande `terraform destroy -target`

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Un bloc `removed { from = ... lifecycle { destroy = false } }` (ou `terraform state rm`). Mettre en commentaire sans `removed` **détruirait** la ressource.
</details>

### Q30
Un `terraform apply` a été interrompu (CI tuée) et le verrou persiste. Quand utiliser `force-unlock` ?

- A. Dès que le message de verrou apparaît
- B. Après avoir vérifié qu'aucun run n'est en cours
- C. Jamais : il faut recréer le backend
- D. Seulement avec un backend local

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Seulement après avoir vérifié qu'aucun run n'est réellement en cours sur ce state. Débloquer un verrou actif peut corrompre le state.
</details>

### Q31
Pourquoi le bloc `backend` n'accepte-t-il pas `var.bucket` ?

- A. Il est initialisé après la création des ressources
- B. Il est initialisé avant l'évaluation des variables
- C. Il n'accepte que des variables marquées `sensitive`
- D. Il n'accepte que des variables d'un module enfant

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Le backend est initialisé avant l'évaluation des variables ; utiliser la configuration partielle (`-backend-config`).
</details>

### Q32
Que contient le state qui pose un problème de sécurité ?

- A. Des secrets chiffrés avec une clé locale
- B. Des secrets en clair dans les attributs
- C. Le code source complet des modules
- D. Le journal des connexions au backend

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Les attributs des ressources, dont des secrets en clair (mots de passe, clés) même marqués `sensitive`. D'où : backend chiffré + IAM strict + versioning + jamais dans Git.
</details>

### Q33
Pour un projet avec réseau, plateforme et applications, quelle organisation du state est recommandée ?

- A. Un state unique pour tout le projet
- B. Un state par couche, avec des droits distincts
- C. Un state distinct pour chaque ressource
- D. Un state distinct pour chaque développeur

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Plusieurs states découpés par couche/cycle de vie/équipe, avec des droits distincts. Réduit le rayon d'impact, accélère les plans, permet des droits fins. Éviter l'excès inverse : un state par ressource.
</details>

### Q34
Pour lire l'ID d'un VPC géré dans un **autre state**, quelle option est préférée ?

- A. Un `terraform_remote_state`, dans tous les cas
- B. Une data source native, comme `google_compute_network`
- C. Un ID copié en dur dans `terraform.tfvars`
- D. Un state unique, partagé par les deux projets

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Une data source native (`data "google_compute_network"`) qui lit la réalité, ou un output publié dans un store (couplage faible). `terraform_remote_state` donne accès à **tout** le state source (y compris des secrets) et crée un couplage fort.
</details>

### Q35
Que fait `terraform state rm google_storage_bucket.b` ?

- A. Il détruit le bucket, puis nettoie le state
- B. Il retire le bucket du state, sans le détruire
- C. Il supprime le bloc `resource` du code
- D. Il verrouille le bucket contre la suppression

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Retire le bucket du state ; il continue d'exister, et le prochain plan voudra le recréer s'il est toujours dans la config.
</details>

### Q36
Les workspaces CLI conviennent-ils pour séparer dev et prod ?

- A. Non : ils sont limités à un seul provider
- B. Non : ils partagent le backend et les credentials
- C. Oui : c'est la méthode d'isolation recommandée
- D. Oui : chaque workspace a ses propres credentials

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Non en général : même backend, mêmes credentials, risque d'erreur de workspace ; préférer dossiers/states séparés et comptes/projets/abonnements distincts. Les workspaces CLI sont utiles pour des copies **identiques et éphémères** (tests). Ils diffèrent des workspaces HCP Terraform.
</details>

### Q37
Vous migrez le state du backend local vers GCS. Quelles étapes ?

- A. Déclarer le backend, puis `init -reconfigure`
- B. Déclarer le backend, puis `init -migrate-state`
- C. Copier le fichier à la main, puis `plan`
- D. Déclarer le backend, puis `apply`

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Ajouter le bloc `backend "gcs"` puis `terraform init -migrate-state`. `-reconfigure` **ignore** l'ancien state sans le migrer.
</details>

### Q38
Comment détecter automatiquement le **drift** chaque nuit ?

- A. Un `apply -auto-approve` planifié, sans alerte
- B. Un `plan -detailed-exitcode` planifié, avec alerte
- C. Un `validate -json` planifié, avec alerte
- D. Un `state list` planifié, comparé à la veille

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Un job planifié exécutant `terraform plan -detailed-exitcode` (code 2 = changements) avec alerte, ou la détection de drift de HCP Terraform. Ne pas auto-appliquer : un humain décide si c'est un drift à corriger ou à accepter.
</details>

---

## D. Modules, tests, CI/CD

### Q39
Un module enfant doit-il contenir un bloc `provider` ?

- A. Oui : chaque module configure son provider
- B. Non : la configuration vient du module appelant
- C. Oui, mais seulement pour déclarer des alias
- D. Non, sauf pour les modules Azure

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Non : il déclare `required_providers`, la configuration vient du module appelant (`providers = {...}`), sinon on ne peut plus l'utiliser avec `count/for_each` ni le supprimer proprement.
</details>

### Q40
Quelle est la bonne pratique de versionnement pour un module consommé en production ?

- A. La branche par défaut du dépôt Git
- B. Une version épinglée, comme `?ref=v1.4.0`
- C. Une référence mobile, comme `?ref=main`
- D. Une copie du code dans chaque projet

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `source = "git::https://...git?ref=v1.4.0"` ou `version = "~> 1.4"` (Registry). Un tag immuable rend les déploiements reproductibles.
</details>

### Q41
Quelle commande/fonction teste un module avec des assertions sur le plan, sans outils externes ?

- A. `terraform validate`
- B. `terraform test`
- C. `terraform console`
- D. `terraform graph`

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `terraform test` (fichiers `.tftest.hcl`, `run` + `assert`, `mock_provider`). Disponible depuis 1.6 ; `mock_provider` depuis 1.7.
</details>

### Q42
Quel outil analyse la **sécurité statique** (bucket public, chiffrement absent) de la configuration avant le déploiement ?

- A. `terraform fmt`
- B. Checkov ou Trivy
- C. `terraform show`
- D. `terraform validate`

<details><summary>Réponse</summary>

**B.** tflint cible plutôt les erreurs de provider/convention ; Checkov/Trivy les mauvaises configurations de sécurité.
</details>

### Q43
Dans un pipeline, comment appliquer les changements après approbation en garantissant que le plan appliqué est **celui validé** ?

- A. Rejouer `plan`, puis lancer `apply -auto-approve`
- B. Conserver `tfplan` en artefact et l'appliquer tel quel
- C. Appliquer depuis un poste local après la revue
- D. Appliquer avec `-target` sur les ressources validées

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Sauvegarder `tfplan` en artefact au moment de la PR, puis `terraform apply tfplan` après approbation dans un environnement protégé. Terraform refuse un plan périmé (state changé depuis).
</details>

### Q44
Comment authentifier un pipeline **GitHub Actions** vers GCP et Azure **sans secret statique** ?

- A. Une clé JSON dans les secrets GitHub
- B. Une fédération OIDC avec `id-token: write`
- C. Le mot de passe d'un compte de service
- D. Une clé SSH de déploiement par cloud

<details><summary>Réponse</summary>

**B.** *Réponse complète :* OIDC : Workload Identity Federation (GCP) / federated credentials (Azure) avec `id-token: write`. Jetons courts, liés au dépôt/branche/environnement via des conditions.
</details>

### Q45
Quelle est la différence entre Sentinel (ou OPA) et Azure Policy / Org Policy ?

- A. Azure Policy évalue le plan, Sentinel agit dans le cloud
- B. Sentinel évalue le plan, Azure Policy agit dans le cloud
- C. Sentinel gère les coûts, Azure Policy la sécurité
- D. Sentinel remplace IAM, Azure Policy le complète

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Sentinel/OPA évaluent le plan avant l'apply (shift-left) ; Azure Policy / Org Policy appliquent les règles dans le cloud, quel que soit l'outil (garde-fou final). On combine les deux.
</details>

### Q46
Que signifie OpenTofu ?

- A. Un plugin officiel de Terraform
- B. Un fork open source de Terraform
- C. Un module du registry public
- D. Un service managé par HashiCorp

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Un fork open source (Linux Foundation) de Terraform, créé après le passage de Terraform à la licence BSL 1.1. Globalement compatible ; certaines fonctions divergent (ex. chiffrement natif du state). À connaître pour le contexte, pas pour les examens Terraform Associate (qui portent sur Terraform/HCP).
</details>

---

## E. Scénarios GCP et Azure

### Q47
Un pipeline CI doit appliquer Terraform sur GCP. L'identité utilisée peut créer des SA et modifier l'IAM. Comment réduire le risque ?

- A. Un SA unique avec `roles/owner` sur le projet
- B. Un SA dédié par couche, limité au dépôt par WIF
- C. Un SA administrateur partagé entre les dépôts
- D. Un compte personnel avec MFA pour chaque apply

<details><summary>Réponse</summary>

**B.** *Réponse complète :* SA dédiée par couche avec moindre privilège, accès via WIF conditionné au dépôt/branche, séparation plan (lecture) / apply (écriture, environnement protégé).
</details>

### Q48
Dans quel ordre le risque est-il croissant ? `google_project_iam_member`, `google_project_iam_binding`, `google_project_iam_policy`

- A. `policy` < `binding` < `member`
- B. `member` < `binding` < `policy`
- C. `binding` < `member` < `policy`
- D. `member` < `policy` < `binding`

<details><summary>Réponse</summary>

**B.** *Réponse complète :* `member` (ajoute un membre) < `binding` (remplace tous les membres d'un rôle) < `policy` (remplace toute la policy). `iam_policy` peut vous verrouiller hors du projet. Par défaut, `iam_member`.
</details>

### Q49
`terraform destroy` d'un environnement désactive une API partagée (ex. `compute.googleapis.com`) et casse d'autres ressources. Réglage à appliquer ?

- A. Supprimer `google_project_service`
- B. `disable_on_destroy = false`
- C. `prevent_destroy = true` sur le projet
- D. Rien

<details><summary>Réponse</summary>

**B.** Évite de désactiver l'API lors de la destruction de la ressource.
</details>

### Q50
`terraform apply` retourne `Error 409: ... already exists` pour un bucket GCS créé manuellement. Que faites-vous ?

- A. Supprimer le bucket, puis relancer l'apply
- B. Importer le bucket, puis aligner la configuration
- C. Changer la version du provider, puis relancer
- D. Relancer l'apply avec l'option `-target`

<details><summary>Réponse</summary>

**B.** La suppression pourrait détruire des données. L'import adopte la ressource existante.
</details>

### Q51
Sur Azure, votre pipeline s'authentifie avec un client secret qui expire tous les 6 mois et a déjà fuité une fois. Alternative ?

- A. Un secret plus long, valable deux ans
- B. Une federated credential OIDC, sans secret
- C. Un compte utilisateur, avec MFA désactivé
- D. Une clé d'accès de compte de stockage

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Federated credential (OIDC) sur une identité (app registration ou managed identity) : `ARM_USE_OIDC=true`, pas de secret. Ou **managed identity** si le runner est dans Azure.
</details>

### Q52
Une fonctionnalité Azure toute récente n'est **pas encore supportée** par `azurerm`. Que faire ?

- A. Attendre la prochaine version de `azurerm`
- B. Utiliser le provider `azapi` pour cette ressource
- C. Créer la ressource à la main dans le portail
- D. Maintenir un fork du provider `azurerm`

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Utiliser le provider `azapi` (accès direct à l'API ARM) pour cette ressource, tout en restant dans Terraform. Bicep est l'autre option (jour-0), mais `azapi` évite de quitter Terraform.
</details>

### Q53
Vous gérez le state Azure dans un compte de stockage. Quelles mesures de sécurité ? *(choisir 3)*

- A. Accès par **Entra ID (RBAC)** (`use_azuread_auth`) plutôt que clé de compte
- B. **Soft delete et versioning** des blobs
- C. Compte de stockage public pour faciliter la CI
- D. Restriction réseau (pare-feu / Private Endpoint)
- E. Partager la clé de compte entre tous les développeurs

<details><summary>Réponse</summary>

**A, B, D.** Le state contient des secrets : accès restreint, récupération possible, réseau limité.
</details>

### Q54
Après `terraform apply` sur Azure, une affectation de rôle (`azurerm_role_assignment`) est créée mais la ressource qui en dépend échoue en `AuthorizationFailed` pendant quelques minutes. Pourquoi, et que faire ?

- A. Le provider a un bug : revenir à une version antérieure
- B. La propagation RBAC prend du temps : attendre ou réessayer
- C. Le rôle n'existe pas : en créer un personnalisé
- D. Le state est corrompu : le restaurer puis relancer

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Propagation RBAC (cohérence éventuelle) ; ajouter un délai (`time_sleep`) ou réessayer, et ordonner via `depends_on`.
</details>

---

## F. Debug

### Q55
`Error: Cycle: google_compute_firewall.a, google_compute_instance.b`. Que signifie-t-elle et comment la corriger ?

<details><summary>Réponse</summary>

Une **dépendance circulaire** : `a` dépend de `b` et inversement (ex. règle de pare-feu qui référence l'instance qui référence la règle via un tag/ID). Corriger en **cassant le cycle** : utiliser une valeur statique (tag réseau, nom) au lieu de l'attribut de l'autre ressource, ou extraire la liaison dans une ressource séparée. `terraform graph` aide à visualiser le cycle.
</details>

### Q56
Le plan indique `# aws_db_instance.main must be replaced ... forces replacement` après un changement de variable. Que faites-vous **avant** d'appliquer ?

<details><summary>Réponse</summary>

1. Identifier l'attribut marqué `# forces replacement` dans le plan.
2. Se demander si le changement est voulu ; sinon corriger la valeur / utiliser `ignore_changes`.
3. Si voulu : **sauvegarder les données** (snapshot), vérifier `prevent_destroy`/`deletion_protection`, prévoir `create_before_destroy` et la migration de données, puis relire le plan en PR.
Ne jamais appliquer à l'aveugle un remplacement sur une ressource avec état.
</details>

### Q57
Un `plan` montre un diff **permanent** sur une liste de blocs `rule` alors que rien n'a changé. Pistes ?

<details><summary>Réponse</summary>

Le service API **réordonne ou normalise** la valeur (ordre, casse, valeurs par défaut ajoutées). Pistes : trier/normaliser dans la config (`sort`, `lower`), utiliser des `set` plutôt que des listes si l'ordre n'est pas significatif, `ignore_changes` ciblé sur l'attribut, ou mettre à jour le provider (bug connu). Vérifier avec `terraform show -json` la valeur réelle vs configurée.
</details>

### Q58
Votre `plan` prend 25 minutes et le state fait 80 Mo. Quelles actions, par ordre d'efficacité ?

<details><summary>Réponse</summary>

1. **Découper le state** par couche/équipe (réseau, plateforme, apps).
2. Remplacer les `terraform_remote_state` lourds par des data sources ciblées.
3. Éviter des modules qui instancient des centaines de ressources avec des data sources redondantes.
4. Ajuster `-parallelism` (monter si pas de 429, baisser sinon) ; utiliser `-refresh=false` seulement en dépannage contrôlé.
5. `-target` uniquement comme dépannage ponctuel, pas comme workflow.
</details>

---

## Grille d'auto-évaluation

| Score (58) | Interprétation |
|------------|----------------|
| 52-58 | Prêt pour l'Associate et les entretiens Terraform seniors |
| 44-51 | Solide : revoir state/refactoring et CI/CD |
| 35-43 | Correct : refaire les labs 1-3 puis retenter |
| < 35 | Relire module 08 puis ce cours, refaire les labs |

Après le test : pour chaque erreur, **écrivez un mini exemple HCL** qui illustre le point et exécutez-le avec `terraform plan` (labs en `labs/`).
