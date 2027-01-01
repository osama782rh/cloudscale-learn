/**
 * Version anglaise de certifs/terraform/index.html.
 *
 * Seuls les textes sont ici. Le niveau, le type, le code et l'indice de la bonne
 * réponse viennent de la page française : `choices` et `steps` gardent donc le même
 * ordre qu'elle. `accept` s'ajoute aux réponses françaises, qui restent acceptées ;
 * sa première valeur est celle affichée dans la correction.
 * tools/anglais.js arrête le build si une question manque ou ne correspond plus.
 */
module.exports = {
  /* Textes propres à cette page ; les textes communs sont dans en/interface.js. */
  page: {
    "Terraform Associate 004 — Quiz": "Terraform Associate 004 — Practice quiz",
    "Certification obtenue le 27 juillet 2026 — entretiens le savoir : le state, l'IaC et le workflow reviennent dans l'AZ-400 et le DOP-C02.":
      "Certification passed on July 27, 2026 — keep it fresh: state, IaC and workflow come back in AZ-400 and DOP-C02.",
    "L'examen HCTA-004 est <b>closed book</b> : aucun accès à la doc, contrairement à l'AZ-204. 57 questions / 60 min / ≈ 70 % requis / valable 2 ans. Formats : QCM, choix multiples, vrai-faux, texte à compléter.":
      "The HCTA-004 exam is <b>closed book</b>: no access to the docs, unlike AZ-204. 57 questions / 60 min / ≈ 70% to pass / valid for 2 years. Formats: single choice, multiple choice, true/false, fill in the blank.",
    "Niveau 1 — Concepts &amp; vocabulaire": "Level 1 — Concepts &amp; vocabulary",
    "IaC, HCL, provider, state, backend, workflow de base": "IaC, HCL, provider, state, backend, core workflow",
    "Niveau 2 — Commandes &amp; faits d'examen": "Level 2 — Commands &amp; exam facts",
    "CLI, variables, state, lifecycle, modules — le par-cœur": "CLI, variables, state, lifecycle, modules — what to know by heart",
    "Niveau 3 — Scénarios &amp; pièges": "Level 3 — Scenarios &amp; traps",
    "« Que fais-tu quand… » — comme les vraies questions": "“What do you do when…” — like the real questions",
    "HCL à compléter": "Complete the HCL",
    "Blocs resource, module, lifecycle, import… avec des trous": "resource, module, lifecycle and import blocks with blanks to fill",
    "Scénarios d'équipe + workflows à remettre dans l'ordre": "Team scenarios + workflows to put in order",
    "≈ 40 questions, tous formats mélangés — vise 85 %+": "≈ 40 questions, all formats mixed — aim for 85%+",
    "Terraform en local (gratuit) + ton abonnement Azure": "Terraform on your machine (free) + your Azure subscription",
    "Labs express — Terraform en local": "Quick labs — Terraform on your machine",
    "Terraform tourne gratuitement sur ta machine (télécharge le binaire ou <code>winget install Hashicorp.Terraform</code>). Les labs utilisent le provider azurerm avec ton abonnement — termine toujours par <code>terraform destroy</code> pour ne rien payer.":
      "Terraform runs on your machine for free (download the binary or use <code>winget install Hashicorp.Terraform</code>). The labs use the azurerm provider with your own subscription — always finish with <code>terraform destroy</code> so you pay nothing.",
    "Prêt pour la certification — continue comme ça !": "Ready for the certification — keep it up!",
    "Au-dessus du seuil de réussite (~70 %) — consolide !": "Above the passing score (~70%) — keep consolidating!"
  },

  domaines: {
    "HCL — références": "HCL — references",
    "Étude de cas": "Case study"
  },

  questions: {
    /* ---------- LEVEL 1 — CONCEPTS & VOCABULARY ---------- */
    "v-iac": {
      q: "Practice of describing infrastructure in versioned files instead of creating it by hand. What is the term (or acronym)?",
      accept: ["IaC", "infrastructure as code"],
      explain: "Infrastructure as Code: reproducible, versionable, reviewable. Terraform is the most widely used tool for it." },
    "v-hcl": {
      q: "Terraform's configuration language (blocks, arguments, expressions). What is the acronym?",
      accept: ["HCL", "hashicorp configuration language"],
      explain: "HCL = HashiCorp Configuration Language. An alternative JSON syntax also exists (.tf.json files)." },
    "v-declaratif": {
      q: "Terraform is declarative. What does that mean?",
      choices: ["You describe the desired result, not the steps", "You describe the steps, in the order they run", "You declare the variables before the resources", "You declare the resources in creation order"],
      explain: "<b>Full answer:</b> You describe the desired END state, and Terraform works out the actions needed to reach it. Declarative = the WHAT (target state), not the HOW. Terraform compares the desired state with the known state and derives the plan. A bash script is imperative." },
    "v-provider": {
      q: "Plugin that lets Terraform talk to a platform's API (azurerm, aws, google…). What is it called?",
      explain: "The provider. Downloaded from the registry by terraform init, declared in required_providers." },
    "v-resource": {
      q: "What is the difference between a “resource” block and a “data” block?",
      choices: ["resource manages an object, data reads an existing one", "data manages an object, resource reads an existing one", "resource creates an object, data modifies it", "resource describes the cloud, data describes databases"],
      explain: "<b>Full answer:</b> resource creates and manages an object; data reads an existing object WITHOUT managing it. data source = read-only (e.g. get the ID of an existing image). resource = full lifecycle managed by Terraform." },
    "v-module": {
      q: "Reusable set of .tf files, called with input variables and exposing outputs. What is it called?",
      explain: "A module. Any configuration folder is a module; the folder where you run terraform is the root module." },
    "v-state": {
      q: "File where Terraform keeps the mapping between your config and the real resources (terraform.tfstate by default). What is it called?",
      explain: "The state. It is THE centerpiece: without it, Terraform no longer knows what it manages. It can contain secrets in plain text!" },
    "v-backend": {
      q: "Configuration that determines WHERE the state is stored (local, azurerm, s3, HCP…). What is it called?",
      explain: "The backend. Default: local (terraform.tfstate on disk). In a team: a remote backend with locking." },
    "v-plan": {
      q: "What exactly does “terraform plan” do?",
      choices: ["It shows the changes without modifying anything", "It applies the changes after a confirmation", "It checks the syntax without reading the state", "It updates the state without showing anything"],
      explain: "<b>Full answer:</b> It computes and shows the required actions WITHOUT changing anything. plan = preview (dry run): + create, - destroy, ~ modify, -/+ replace. Only apply changes the infrastructure." },
    "v-registry": {
      q: "HashiCorp's public platform where providers and modules are published (registry.terraform.io). What is it called?",
      explain: "The Terraform Registry. HCP Terraform also offers a private registry for an organization's internal modules." },
    "v-output": {
      q: "What is an “output” block for?",
      choices: ["Exposing a value after the apply", "Asking for a value before the plan", "Writing a value to the logs", "Computing an intermediate value"],
      explain: "<b>Full answer:</b> Exposing a value after apply (shown in the CLI, usable by other configs/modules). output = an output value: created IP, generated name… A parent module reads module.name.output; terraform output displays them." },
    "v-locals": {
      q: "Block that defines computed intermediate values, then referenced with local.name. What is the keyword?",
      explain: "locals { prefix = \"app-${var.env}\" } — avoids repetition. Declared as “locals”, referenced as “local.prefix” (no s)." },
    "v-drift": {
      q: "Gap between the REAL infrastructure and what the state/config believes (e.g. a manual change in the portal). What is the term?",
      explain: "Drift. Detected by terraform plan (or plan -refresh-only): Terraform then offers to bring reality back in line with the config." },
    "v-dag": {
      q: "How does Terraform determine the order in which resources are created?",
      choices: ["It follows the references between resources", "It follows the order written in the file", "It follows the alphabetical order of names", "It follows the order of files in the folder"],
      explain: "Implicit references (resource_a.id used by resource_b) build the graph; whatever is independent runs in parallel. depends_on forces an explicit dependency." },
    "v-provisioner": {
      q: "What is HashiCorp's official position on provisioners (remote-exec, local-exec)?",
      choices: ["Use them only as a last resort", "Use them for any VM configuration", "Avoid them, as they were removed", "Put them on every critical resource"],
      explain: "<b>Full answer:</b> Last resort only — prefer cloud-init, Packer or configuration management tools. “Provisioners are a last resort” — an almost guaranteed exam question. They break the declarative model and are not tracked in the state." },
    "v-workspace": {
      q: "CLI mechanism that gives SEVERAL isolated states for the same configuration (e.g. dev / prod). What is it called?",
      explain: "CLI workspaces: terraform workspace new/select/list. Each workspace has its own state. The initial one is called “default”." },
    "v-init": {
      q: "What does “terraform init” do?",
      choices: ["It installs providers, modules and backend", "It creates the declared resources", "It resets the state to zero", "It formats the files in the folder"],
      explain: "<b>Full answer:</b> Downloads providers and modules, initializes the backend — mandatory before any plan/apply. init prepares the folder: plugins in .terraform/, lock file, backend. Run it again after adding a provider/module or changing the backend." },
    "v-destroy": {
      q: "Which command destroys ALL the resources managed by the configuration?",
      explain: "terraform destroy (= apply -destroy). Run it at the end of every lab so you don't pay! prevent_destroy can protect a critical resource." },
    "v-fmt": {
      q: "Which command automatically reformats .tf files to follow the conventions?",
      explain: "terraform fmt (-recursive for subfolders, -check in CI to verify without modifying)." },
    "v-validate": {
      q: "What does “terraform validate” check?",
      choices: ["The syntax and consistency of the configuration", "The gap between the state and the infrastructure", "The validity of the provider credentials", "The compliance with Sentinel policies"],
      explain: "<b>Full answer:</b> The syntax and internal consistency of the config — WITHOUT contacting the APIs or the remote state. validate = local static check (after init). It detects neither drift nor API errors — that is the job of plan/apply." },
    "v-tfvars": {
      q: "Extension of the files that assign VALUES to input variables (loaded automatically when named terraform.____ )?",
      explain: "terraform.tfvars (and *.auto.tfvars) are loaded automatically; the others are passed with -var-file=prod.tfvars." },
    "v-tfvar-env": {
      q: "Which ENVIRONMENT variable prefix passes a value to a Terraform variable (e.g. for “region”)?",
      accept: ["TF_VAR_"],
      explain: "TF_VAR_region=westeurope — handy in CI so that nothing is written to files." },
    "v-pessimistic": {
      q: "What does the version constraint “~> 4.10” mean?",
      choices: ["4.10 and above, but not 5.0", "4.10.x only, but not 4.11", "4.10 and above, including 5.0", "Exactly 4.10"],
      explain: "<b>Full answer:</b> Allows 4.10, 4.11, 4.x… but NEVER 5.0 (pessimistic constraint). ~> only lets the LAST number given increase. ~> 4.10 = >= 4.10 and < 5.0. THE classic version question." },
    "v-hcp": {
      q: "What does HCP Terraform (formerly Terraform Cloud) add to the open source CLI?",
      choices: ["Remote state, remote runs, team policies", "A richer language than HCL, with an editor", "Exclusive providers, with support included", "VM hosting, with monitoring"],
      explain: "<b>Full answer:</b> Managed remote state, remote runs, VCS integration, private registry, Sentinel policies, team management. HCP Terraform = the SaaS platform: collaboration, secured state, speculative plans on PRs, Sentinel, team RBAC." },
    "v-sentinel": {
      q: "HashiCorp's “policy as code” framework that allows or blocks runs based on rules (e.g. forbid a region). What is it called?",
      accept: ["Sentinel"],
      explain: "Sentinel — runs between plan and apply in HCP Terraform. Levels: advisory, soft-mandatory, hard-mandatory." },
    "v-console": {
      q: "What is “terraform console” for?",
      choices: ["Testing HCL expressions", "Opening a shell on a created VM", "Reading the provider's logs", "Administering HCP Terraform"],
      explain: "<b>Full answer:</b> Interactively testing HCL expressions and functions (with the values from the state). A REPL to experiment with: lookup(), for expressions, resource references… Ideal for debugging an expression." },
    "v-lockfile": {
      q: "What is the role of the .terraform.lock.hcl file, and what should you do with it?",
      choices: ["It pins provider versions: commit it", "It pins provider versions: ignore it", "It locks the state: never commit it", "It contains the secrets: encrypt it"],
      explain: "<b>Full answer:</b> It pins the exact provider versions; you must COMMIT it to Git. The dependency lock file guarantees the same provider versions for the whole team. Commit it — unlike .terraform/ and *.tfstate." },
    "v-immutable": {
      q: "Some changes show “-/+ destroy and then create replacement” in the plan. Why?",
      choices: ["The modified argument forces a replacement", "The modified argument is deprecated", "The state is locked by another run", "The provider changed its major version"],
      explain: "<b>Full answer:</b> The modified argument cannot be changed in place: the resource must be destroyed and then recreated. Example: renaming an Azure VM forces a replacement (~ = in-place change; -/+ = replacement). create_before_destroy reverses the order." },
    "v-secrets-state": {
      q: "Do the passwords and secrets present in the config end up in the state?",
      choices: ["Yes, in plain text", "Yes, but encrypted", "Yes, but as a hash", "No, never"],
      explain: "<b>Full answer:</b> Yes, IN PLAIN TEXT — the state must be treated as sensitive data. sensitive = true hides the DISPLAY (CLI), but the state contains the value in plain text. Hence: encrypted backend + restricted access." },
    "v-parallel": {
      q: "Does Terraform create resources one by one?",
      choices: ["No, ten in parallel by default", "No, all in parallel with no limit", "Yes, in the order of the file", "Yes, except with HCP Terraform"],
      explain: "<b>Full answer:</b> No — independent resources are created in parallel (10 by default). The dependency graph makes parallelism possible (adjustable with -parallelism=n). Only dependencies impose an order." },
    "v-multicloud": {
      q: "Why is Terraform said to be “cloud-agnostic”?",
      choices: ["The same tool drives many providers", "The same code deploys to every cloud", "The same state serves several clouds", "The same module adapts to each cloud"],
      explain: "<b>Full answer:</b> One tool/language drives hundreds of providers (Azure, AWS, GitHub, Datadog…) — but each config stays specific to its provider. Classic trap: Terraform is multi-cloud through its ecosystem, but an azurerm_* block does not magically become an aws_* block." },
    "v-binary": {
      q: "How is Terraform installed?",
      choices: ["With a single binary", "With a server and an agent", "With a Python module", "With a VS Code extension"],
      explain: "<b>Full answer:</b> A single binary to put in your PATH (or a package manager). One executable written in Go. Providers are downloaded separately by terraform init." },
    "v-apply-approve": {
      q: "What happens when you run “terraform apply” without a plan file?",
      choices: ["It shows the plan and waits for “yes”", "It applies the changes right away", "It shows the plan, then stops", "It refuses to run without a plan"],
      explain: "apply = plan + interactive confirmation + execution. -auto-approve skips the confirmation (CI). apply myplan.tfplan runs a saved plan without asking." },
    "v-gitignore": {
      q: "What should go in the .gitignore of a Terraform project?",
      choices: [".terraform/ and *.tfstate", "*.tf and *.tfvars.example", ".terraform.lock.hcl and *.tf", "versions.tf and outputs.tf"],
      explain: "The state (secrets!) and the plugin folder are not versioned. The lock file is. .tfvars files with secrets are not either." },

    /* ---------- LEVEL 2 — COMMANDS & EXAM FACTS ---------- */
    "f-var-prec": {
      q: "Several sources define the same variable. Which one WINS (highest precedence)?",
      choices: ["-var / -var-file on the command line", "The TF_VAR_x environment variable", "terraform.tfvars", "The default value in the variable block"],
      explain: "Ascending order: default < TF_VAR_ < terraform.tfvars < *.auto.tfvars (alphabetical) < -var/-var-file (the last one passed wins). The command line overrides everything." },
    "f-var-types": {
      q: "Which of these are valid Terraform variable types?",
      choices: ["string, number, bool, list, map, object", "string, int, float, array, dict, null", "text, decimal, boolean, json, table", "varchar, integer, bool, set, struct"],
      explain: "Primitive types: string/number/bool. Collections: list/set/map. Structural: object/tuple. any = unconstrained." },
    "f-var-validation": {
      q: "How do you require a variable to follow a rule (e.g. length < 10)?",
      choices: ["With a validation block in the variable", "With a lifecycle block in the variable", "With a more precise type argument", "With a provisioner that checks it"],
      explain: "validation { condition = length(var.name) < 10, error_message = \"...\" } — the error shows up at plan time." },
    "f-sensitive": {
      q: "What does “sensitive = true” do on a variable or an output?",
      choices: ["It hides the value on screen, not in the state", "It hides the value on screen and in the state", "It encrypts the value in the state", "It deletes the value after the apply"],
      explain: "<b>Full answer:</b> Hides the value in CLI/plan output — but it stays IN PLAIN TEXT in the state. sensitive = display masking only. To read a sensitive output: terraform output name (or -json)." },
    "f-init-upgrade": {
      q: "Which terraform init option updates the providers to the latest versions allowed by the constraints?",
      accept: ["-upgrade"],
      explain: "terraform init -upgrade re-evaluates the constraints and updates the lock file. Without it, init respects the existing lock file." },
    "f-plan-out": {
      q: "In CI, how do you guarantee that the apply runs EXACTLY what the plan showed?",
      choices: ["plan -out=myplan, then apply myplan", "plan -refresh-only, then apply", "plan, then apply -auto-approve", "plan -target=myplan, then apply"],
      explain: "The saved plan file is executed as is (no new confirmation). If the infrastructure changed in the meantime, the apply fails — by design." },
    "f-replace": {
      q: "terraform taint is deprecated. Which modern option forces the REPLACEMENT of a resource on the next apply? terraform apply ____=address",
      explain: "terraform apply -replace=azurerm_linux_vm.web — plans a destroy+create of that specific resource." },
    "f-refreshonly": {
      q: "terraform refresh is deprecated. Which plan option updates the state from reality WITHOUT proposing config changes? terraform plan ____",
      explain: "terraform plan/apply -refresh-only — detects drift and syncs the state, without touching the infrastructure." },
    "f-state-list": {
      q: "Which command lists all the resources present in the state?",
      explain: "terraform state list. For the details of one resource: terraform state show &lt;address&gt;." },
    "f-state-mv": {
      q: "Which command renames/moves a resource IN the state without destroying it (ancestor of the moved block)?",
      explain: "terraform state mv old.address new.address. The modern declarative alternative: the moved {} block." },
    "f-state-rm": {
      q: "Which command removes a resource from the state WITHOUT destroying it (Terraform stops managing it)?",
      explain: "terraform state rm address — the real resource survives but becomes “unmanaged”. The opposite of an import." },
    "f-import": {
      q: "How do you bring a manually created resource under Terraform (v1.5+)?",
      choices: ["With an import block and its id", "With a moved block and its id", "With a data block and its id", "With terraform state mv and its id"],
      explain: "<b>Full answer:</b> An import { to = ..., id = \"...\" } block + plan/apply — or the terraform import command. The import block is declarative and can even generate the config with plan -generate-config-out. The older method: terraform import address id." },
    "f-moved": {
      q: "What is the “moved { from = ..., to = ... }” block for?",
      choices: ["Renaming a resource without recreating it", "Moving a VM to another region", "Moving the state to another backend", "Moving a .tf file into a module"],
      explain: "<b>Full answer:</b> Refactoring/renaming a resource or moving it into a module WITHOUT destroy/recreate. moved = a declarative rename, versioned in the code and applied on the next apply. Replaces state mv for refactorings." },
    "f-forceunlock": {
      q: "A crash left the state locked. Which command releases the lock (with the lock ID)?",
      explain: "terraform force-unlock &lt;LOCK_ID&gt; — only after checking that no run is actually in progress." },
    "f-ws-cmd": {
      q: "Which command creates a new CLI workspace named “prod”?",
      explain: "terraform workspace new prod (then select/list/show/delete). The initial workspace is called “default” and cannot be deleted." },
    "f-ws-interp": {
      q: "Which HCL expression gives the name of the current workspace (e.g. to suffix resource names)?",
      explain: "name = \"app-${terraform.workspace}\" — allows a single config that varies per workspace." },
    "f-tflog": {
      q: "Which environment variable turns on Terraform's detailed logs (TRACE, DEBUG, INFO, WARN, ERROR)?",
      accept: ["TF_LOG"],
      explain: "TF_LOG=TRACE (the most verbose) + TF_LOG_PATH=file.log to write to a file. TF_LOG_CORE / TF_LOG_PROVIDER to narrow it down." },
    "f-detailed-exit": {
      q: "With terraform plan -detailed-exitcode, what does exit code 2 mean?",
      choices: ["The plan succeeded, with changes", "The plan succeeded, with no changes", "The plan failed with an error", "The plan waited for a lock"],
      explain: "<b>Full answer:</b> The plan succeeded AND there are changes to apply. 0 = success with no changes, 1 = error, 2 = success with changes. Widely used in CI to detect drift." },
    "f-backend-lock": {
      q: "Why is state locking crucial in a team?",
      choices: ["It prevents two simultaneous writes", "It prevents secrets from being read", "It prevents manual changes", "It prevents the backend's deletion"],
      explain: "Two concurrent writes = a corrupted state. The azurerm backend locks with a lease on the blob; HCP Terraform locks natively." },
    "f-migrate": {
      q: "You add a remote backend block to a config that already has a local state. Which option copies the state to the new backend? terraform init ____",
      explain: "terraform init -migrate-state offers to copy the existing state. -reconfigure, on the contrary, ignores the old backend without migrating." },
    "f-count-foreach": {
      q: "What is the difference between count and for_each?",
      choices: ["count uses a number, for_each a stable key", "for_each uses a number, count a stable key", "count creates modules, for_each resources", "count accepts a map, for_each a number"],
      explain: "<b>Full answer:</b> count indexes by number (risk of recreation if the list changes); for_each indexes by map/set key (stable). Removing element 0 of a count shifts every index → cascading recreations. for_each = addressing by key, stable. They are mutually exclusive on the same block." },
    "f-foreach-types": {
      q: "Which types of values does for_each accept?",
      choices: ["A map or a set of strings", "A list or a tuple", "A number or a boolean", "A string or a list"],
      explain: "<b>Full answer:</b> A map or a set of strings (a list must go through toset()). for_each = var.my_map or toset(var.my_list). Inside the block: each.key and each.value." },
    "f-lifecycle": {
      q: "What are the main arguments of the lifecycle block?",
      choices: ["create_before_destroy, prevent_destroy, ignore_changes", "depends_on, count, for_each, provider, provisioner", "retry_on_failure, timeout, backoff, max_attempts", "before_apply, after_apply, on_error"],
      explain: "lifecycle controls the resource's life cycle: replace without downtime, forbid destruction, ignore attributes, force a linked replacement." },
    "f-dependson": {
      q: "When should you use depends_on?",
      choices: ["When a dependency appears in no reference", "When a resource references another one's id", "When you want resources created faster", "When you want the next apply to skip a resource"],
      explain: "<b>Full answer:</b> When a dependency exists but does NOT show through a reference (hidden dependency). References (a.id in b) already create implicit dependencies. depends_on = only for invisible links (e.g. an IAM role required before an action)." },
    "f-dynamic": {
      q: "What is a “dynamic” block for?",
      choices: ["Generating repeated nested blocks", "Generating resources based on a condition", "Loading variables at run time", "Computing an output after the apply"],
      explain: "<b>Full answer:</b> Generating several repetitive nested blocks (e.g. ip_restriction) from a collection. dynamic \"ip_restriction\" { for_each = var.rules  content { ... } } — the for_each of inner blocks, not of resources." },
    "f-splat": {
      q: "What does the expression azurerm_subnet.subnets[*].id return?",
      choices: ["The list of ids of all the subnets", "The id of the first subnet only", "The total number of subnets", "A map of the subnets by name"],
      explain: "<b>Full answer:</b> The list of ids of all the instances created with count. The splat operator [*] collects one attribute across all instances. With for_each: values(azurerm_subnet.subnets)[*].id." },
    "f-conditional": {
      q: "How do you create a resource ONLY if var.enabled is true?",
      choices: ["count = var.enabled ? 1 : 0", "if var.enabled { resource ... }", "enabled = true in the block", "when = var.enabled"],
      explain: "HCL has no block-level “if”: a ternary on count (or for_each on an empty collection) is THE conditional pattern." },
    "f-functions": {
      q: "Which function reads a file's content and injects variables into it (e.g. a cloud-init script)?",
      choices: ["templatefile()", "file()", "filebase64()", "format()"],
      explain: "templatefile = file() + ${port} interpolation in the template. file() reads it raw, without variables." },
    "f-lookup": {
      q: "Which function gets a value from a map, with a DEFAULT value if the key does not exist?",
      explain: "lookup(var.sizes, var.env, \"Standard_B1s\"). Without a default, var.sizes[var.env] is enough (but it fails if the key is missing)." },
    "f-reqprov": {
      q: "Where do you declare a provider's source and version constraint?",
      choices: ["In required_providers", "In the provider block", "In terraform.tfvars", "In the backend block"],
      explain: "<b>Full answer:</b> In terraform { required_providers { azurerm = { source = \"hashicorp/azurerm\", version = \"~&gt; 4.0\" } } }. required_providers (source + version) goes in the terraform block. The provider block only holds the configuration (features, region…)." },
    "f-reqversion": {
      q: "Which argument of the terraform {} block requires a minimum version of Terraform ITSELF?",
      explain: "terraform { required_version = \">= 1.5.0\" } — not to be confused with required_providers." },
    "f-module-source": {
      q: "Which source format references a module from the PUBLIC registry?",
      choices: ["Azure/vnet/azurerm", "azurerm/Azure/vnet", "registry/vnet/Azure", "./modules/vnet"],
      explain: "<b>Full answer:</b> namespace/name/provider (e.g. Azure/vnet/azurerm) + the version argument. source = \"Azure/vnet/azurerm\", version = \"~> 4.0\". The version argument ONLY works with registries (not git/local)." },
    "f-module-out": {
      q: "How do you reference the “vnet_id” output of the “network” module? (type the expression)",
      explain: "module.&lt;name&gt;.&lt;output&gt;. A child module's values are only visible through its outputs." },
    "f-module-naming": {
      q: "What is the MANDATORY repo naming convention to publish a module on the registry?",
      choices: ["terraform-azurerm-vnet", "azurerm-terraform-vnet", "module-vnet-azurerm", "tf-module-vnet"],
      explain: "<b>Full answer:</b> terraform-&lt;PROVIDER&gt;-&lt;NAME&gt; (e.g. terraform-azurerm-vnet) + semver tags. Public repo (or private registry), releases tagged x.y.z. A recurring question." },
    "f-provider-alias": {
      q: "How do you use the SAME provider with two configurations (e.g. two regions/subscriptions)?",
      choices: ["With alias in a second provider block", "With count in a single provider block", "With a second required_providers block", "With one workspace per region"],
      explain: "<b>Full answer:</b> Two provider blocks, one of them with alias = \"west\", then provider = azurerm.west in the resource. provider \"azurerm\" { alias = \"west\" ... } and in the resource: provider = azurerm.west. Modules receive providers through the providers = {} argument." },
    "f-output-cmd": {
      q: "Which command displays the outputs from the state (-json option for integrations)?",
      explain: "terraform output [name] [-json] [-raw]. Handy in scripts: terraform output -raw public_ip." },
    "f-show": {
      q: "What does “terraform show” do?",
      choices: ["It displays the state or a saved plan", "It displays a provider's documentation", "It displays the list of workspaces", "It displays the dependency graph"],
      explain: "<b>Full answer:</b> Displays the readable content of the state or of a plan file (-json for machines). terraform show [myplan.tfplan] — human inspection or JSON (for plan analysis tools)." },
    "f-graph": {
      q: "Which command exports the dependency graph (DOT/Graphviz format)?",
      explain: "terraform graph | dot -Tpng > graph.png — visualizes the computed creation order." },
    "f-state-pull": {
      q: "Which command downloads the REMOTE state and prints it as JSON to standard output?",
      explain: "terraform state pull (and state push for the reverse — dangerous). Useful to back up or inspect a remote backend." },
    "f-cloud-block": {
      q: "How do you connect a CLI configuration to HCP Terraform?",
      choices: ["With a cloud block and terraform login", "With an hcp provider block and terraform init", "With a local backend block and an API key", "With a module block and the private registry"],
      explain: "<b>Full answer:</b> A cloud { organization = \"...\" workspaces { name = \"...\" } } block in terraform {} + terraform login. terraform login stores the API token; the cloud block ties the config to the organization/workspace. Runs can then execute remotely." },
    "f-hcp-state": {
      q: "Where is the state stored when you use HCP Terraform?",
      choices: ["In the workspace, encrypted and versioned", "In the Git repo linked to the workspace", "On the machine that runs the apply", "In a bucket you create yourself"],
      explain: "<b>Full answer:</b> In the HCP workspace, encrypted, versioned, with automatic locking. Each HCP workspace holds its own state: version history, native locking, access control per team." },
    "f-sentinel-levels": {
      q: "What are the 3 enforcement levels of a Sentinel policy?",
      choices: ["advisory, soft-mandatory, hard-mandatory", "info, soft-warning, critical-stop", "optional, recommended, required", "audit, deny, block-mandatory"],
      explain: "advisory = warns; soft-mandatory = blocks but an admin can override; hard-mandatory = always blocks." },
    "f-plan-symbols": {
      q: "In a plan's output, what does the “-/+” symbol in front of a resource mean?",
      choices: ["A replacement of the resource", "An in-place modification", "A deletion, without recreation", "A creation, without destruction"],
      explain: "<b>Full answer:</b> A replacement: destruction, then creation. + create, - destroy, ~ modify in place, -/+ replace, <= read (data). Knowing how to read a plan = several exam questions." },
    "f-remote-state-ds": {
      q: "Which data source reads the OUTPUTS from the state of ANOTHER Terraform configuration? data \"terraform_____\" ...",
      explain: "data \"terraform_remote_state\" \"net\" { backend = \"azurerm\" config = {...} } then data.terraform_remote_state.net.outputs.vnet_id." },
    "f-null-alt": {
      q: "Assigning “null” to an optional argument is the same as:",
      choices: ["Not setting the argument", "Setting the argument to zero", "Setting the argument to an empty string", "Removing the resource from the state"],
      explain: "<b>Full answer:</b> Not setting it at all (the provider applies its default). null = “argument omitted”. Handy in ternaries: value != \"\" ? value : null." },
    "f-apply-target": {
      q: "What is terraform apply -target=address for, and what is the recommendation?",
      choices: ["Targeting a resource, in exceptional cases", "Targeting a resource, on every deployment", "Targeting a workspace, before an apply", "Targeting a backend, during a migration"],
      explain: "<b>Full answer:</b> Applying only one resource and its dependencies — EXCEPTIONAL use (debugging), not routine. -target creates inconsistent states when used routinely. HashiCorp: reserved for exceptional situations." },
    "f-tfplan-secret": {
      q: "Can a saved plan file (plan -out) contain sensitive data?",
      choices: ["Yes, protect it like the state", "Yes, but only if exported as JSON", "No, it only contains addresses", "No, it is encrypted by default"],
      explain: "<b>Full answer:</b> Yes — it embeds the values (secrets included): protect it like the state. The .tfplan contains the resolved config and the values. Same treatment as the state: don't commit it, protect it." },

    /* ---------- LEVEL 3 — SCENARIOS & TRAPS ---------- */
    "s-team-state": {
      q: "Two colleagues overwrote each other's local state and the infrastructure is inconsistent. What is the lasting fix?",
      choices: ["A remote backend with locking", "One state per developer, merged every evening", "A state committed to Git", "A state copied to a network share"],
      explain: "<b>Full answer:</b> A shared remote backend WITH locking (azurerm, HCP Terraform…). Remote backend + locking = a single source of truth, never two concurrent writes. Git does not lock and exposes the secrets." },
    "s-secrets": {
      q: "Your state contains database passwords. What is the right approach?",
      choices: ["Encrypt the backend and limit access", "Mark the variables as sensitive", "Encode the passwords in base64", "Delete the state after each apply"],
      explain: "<b>Full answer:</b> Treat the state as a secret: backend encrypted at rest, restricted access, no Git commit. sensitive only hides the display. Real protection = a secured backend (encryption + RBAC) and the state kept out of Git. Base64 is not encryption." },
    "s-preventdestroy": {
      q: "Nobody should be able to destroy the prod database through Terraform, even by accident. Which lifecycle argument?",
      explain: "lifecycle { prevent_destroy = true } — any plan that would destroy it fails with an error." },
    "s-ignorechanges": {
      q: "An external tool modifies the tags on your resources, and every plan wants to “fix” them. Which lifecycle argument stops this loop?",
      explain: "lifecycle { ignore_changes = [tags] } — Terraform stops watching that specific attribute." },
    "s-cbd": {
      q: "Replacing a critical resource must create the NEW one before destroying the old one (zero downtime). Which lifecycle argument?",
      explain: "create_before_destroy = true reverses the default destroy→create order. Watch out for name uniqueness constraints." },
    "s-corrupted": {
      q: "A VM managed by Terraform is corrupted; its config has not changed. How do you recreate it cleanly?",
      choices: ["With terraform apply -replace", "With terraform apply -refresh-only", "With terraform state rm", "With terraform destroy"],
      explain: "-replace plans the replacement of that single resource. Deleting it by hand would also work (drift), but it is less clean and riskier." },
    "s-adopt": {
      q: "An old resource group was created in the portal. You want to manage it with Terraform WITHOUT recreating it. What do you do?",
      choices: ["Import it with an import block", "Read it with a data block", "Move it with a moved block", "Recreate it with a resource block"],
      explain: "<b>Full answer:</b> Write the resource block + an import { to, id } block (or terraform import), then plan until there is zero diff. Import = adoption into the state. A data source only READS — it does not manage. After the import, iterate on the config until the plan is empty." },
    "s-rename": {
      q: "You rename azurerm_storage_account.old to .main in the code. Without precautions, what will the next apply do?",
      choices: ["Destroy the old one and create a new one", "Rename the resource without recreating it", "Change nothing in the infrastructure", "Fail with a reference error"],
      explain: "<b>Full answer:</b> Destroy the old one and create a new one — hence the moved { from, to } block to avoid it. Terraform thinks in addresses: new name = new resource. moved (or state mv) preserves the real object during refactoring." },
    "s-envs": {
      q: "Same infrastructure in dev, staging and prod, with different sizes. What is the idiomatic approach?",
      choices: ["A shared module and one state per environment", "A shared module and a single state", "A Git branch and one state per environment", "A copy of the code and one state per environment"],
      explain: "<b>Full answer:</b> A shared module + one state per environment (CLI workspaces or folders) + tfvars per env. The module holds the common logic; each env has its isolated state and its values (dev.tfvars…). Limited blast radius." },
    "s-policy": {
      q: "The company wants to automatically BLOCK any run that deploys outside westeurope. Which HashiCorp tool (policy as code)?",
      accept: ["Sentinel"],
      explain: "A hard-mandatory Sentinel policy evaluated between plan and apply in HCP Terraform. (OPA is also supported.)" },
    "s-debug": {
      q: "A provider fails with an obscure message. How do you get the details of the API calls?",
      choices: ["With TF_LOG=TRACE", "With TF_INPUT=DEBUG", "With terraform plan -verbose", "With terraform validate -json"],
      explain: "<b>Full answer:</b> TF_LOG=TRACE (and TF_LOG_PATH for a file), then run the command again. TRACE shows the providers' requests/responses. TF_LOG_PROVIDER targets providers only." },
    "s-pr-plan": {
      q: "The team wants to see the plan of each pull request BEFORE the merge, automatically. What is the native solution?",
      choices: ["HCP Terraform linked to the Git repo", "A Git hook on every workstation", "A cron job that runs plan at night", "An automatic apply after the merge"],
      explain: "<b>Full answer:</b> HCP Terraform with VCS integration: speculative plans posted on PRs. HCP Terraform's VCS-driven workflow: a speculative (non-applicable) plan on each PR, apply on merge, with approvals." },
    "s-private-mod": {
      q: "Share internal (non-public) modules with versioning across the whole company. Which solution?",
      choices: ["HCP Terraform's private registry", "The public registry, without documentation", "A shared network folder", "A single repo with all the configurations"],
      explain: "The private registry provides discovery, generated docs and semver versioning — without exposing the code publicly." },
    "s-pin": {
      q: "A surprise provider upgrade broke prod. How do you prevent it from happening again?",
      choices: ["A ~> constraint and the lock file committed", "A >= constraint and the lock file ignored", "A “latest” version and a daily init", "A provider copied into the repo"],
      explain: "<b>Full answer:</b> A ~&gt; constraint in required_providers + commit .terraform.lock.hcl. The pessimistic constraint avoids major jumps; the lock file pins the exact versions for the whole team and the CI. Deliberate upgrade = init -upgrade." },
    "s-partial-backend": {
      q: "You do NOT want to commit the backend key in the backend {} block. How do you provide it?",
      choices: ["With terraform init -backend-config", "With a var. variable in the backend block", "With a value in terraform.tfvars", "With an output marked sensitive"],
      explain: "<b>Full answer:</b> Partial configuration: terraform init -backend-config=... (file or key=value). The backend block does NOT ACCEPT variables (trap!). The solution: a partial backend + -backend-config at init." },
    "s-output-share": {
      q: "The “app” config needs the ID of the VNet created by the “network” config (separate states). What is the idiomatic solution?",
      choices: ["Read the outputs with terraform_remote_state", "Copy the ID into a tfvars file", "Merge the two states", "Read the state file with a provisioner"],
      explain: "<b>Full answer:</b> data \"terraform_remote_state\" to read network's outputs (or a regular azurerm data source). terraform_remote_state exposes another config's outputs. Decoupled alternative: a data source that finds the resource by name/tags." },
    "s-drift-detect": {
      q: "Every night in CI, check that NOBODY changed the infrastructure by hand — without changing anything. Which command?",
      choices: ["terraform plan -detailed-exitcode", "terraform apply -auto-approve", "terraform validate -json", "terraform state list"],
      explain: "A nightly plan + exit code = a drift alert. HCP Terraform also offers managed health assessments (drift detection)." },
    "s-vm-size-map": {
      q: "The VM size depends on the environment (dev → B1s, prod → D4s). What is the idiomatic approach?",
      choices: ["A map indexed by var.env", "One main.tf file per environment", "An if/else block around the resource", "A size changed after the apply"],
      explain: "size = var.sizes[var.env] (or lookup with a default). Per-environment configuration maps are a central pattern." },
    "s-upgrade-tf": {
      q: "Your local binary is on 1.7, a colleague's is on 1.9: the two plans differ. How do you stabilize this?",
      choices: ["Pin required_version", "Pin required_providers", "Commit the .terraform/ folder", "Delete the lock file"],
      explain: "<b>Full answer:</b> required_version in the terraform block + a version manager (tenv/tfenv) or the CI as the reference. required_version = \"~> 1.9.0\" makes non-compliant binaries fail — the team converges. The CI becomes the referee." },
    "s-count-shift": {
      q: "You remove the 1st element of a list used with count = length(var.list). What will the plan propose?",
      choices: ["Modify or recreate all the later ones", "Delete only the first one", "Change nothing in the resources", "Fail on an invalid index"],
      explain: "<b>Full answer:</b> Recreate/move ALL the following resources (the indexes shift). count[1] becomes count[0], etc. → cascading replacements. This is THE reason to prefer for_each (stable keys)." },
    "s-local-exec": {
      q: "You ABSOLUTELY must run a script after a resource is created (no alternative). Which option, while keeping good practices?",
      choices: ["A local-exec provisioner", "An external data block", "An output that runs the script", "A second terraform apply"],
      explain: "<b>Full answer:</b> provisioner \"local-exec\" on the resource — knowing it is a non-idempotent last resort. local-exec/remote-exec exist for these edge cases. The exam expects you to know THAT it is possible AND that it is discouraged." },
    "s-relance-echec": {
      q: "An apply fails halfway (30 resources out of 50 created). What does the next apply do?",
      choices: ["It creates only what is missing", "It destroys everything, then starts over", "It recreates the first thirty resources", "It fails until the state is deleted"],
      explain: "<b>Full answer:</b> It picks up where it stopped: the 30 are in the state, so it only creates the rest. Terraform is idempotent: resources already created (in the state) are kept; the plan only proposes what is missing. “Tainted”, partially created resources will be replaced." },

    /* ---------- COMPLETE THE HCL ---------- */
    "c-reqprov": {
      q: "Complete the namespace of the official provider:",
      explain: "source = \"hashicorp/azurerm\" = registry.terraform.io/hashicorp/azurerm. Namespace + name, always." },
    "c-ref": {
      q: "Complete the reference to the resource group's name:",
      choices: ["azurerm_resource_group.rg.name", "azurerm_resource_group.rg-app.name", "var.azurerm_resource_group.rg.name", "data.azurerm_resource_group.rg.name"],
      explain: "Syntax: &lt;type&gt;.&lt;local_name&gt;.&lt;attribute&gt;. This reference also creates the implicit dependency (RG created before the storage account)." },
    "c-data": {
      q: "Complete the reference prefix of a data source:",
      explain: "Data sources are referenced with data.&lt;type&gt;.&lt;name&gt;.&lt;attr&gt; — the data prefix is the classic trap." },
    "c-vartype": {
      q: "Complete the argument that constrains the type:",
      code: "variable \"environment\" {\n  ____        = string\n  description = \"Target environment\"\n  default     = \"dev\"\n}",
      explain: "type = string/number/bool/list(...)/map(...)/object({...}). Always type your variables — good practice and an exam question." },
    "c-count-cond": {
      q: "Complete the ternary so that the resource is NOT created:",
      explain: "count = condition ? 1 : 0 — the “conditional resource” pattern. Reference afterwards: azurerm_public_ip.pip[0]." },
    "c-foreach-each": {
      q: "Complete it to get “dev”, “staging”, “prod”:",
      choices: ["key", "value only", "index", "item"],
      explain: "With a set, each.key == each.value. With a map: each.key = the key, each.value = the value. (each.index does not exist!)" },
    "c-lifecycle": {
      q: "Complete it to FORBID the destruction of this database:",
      explain: "prevent_destroy = true: any destructive plan fails. The 4 lifecycle arguments to know: create_before_destroy, prevent_destroy, ignore_changes, replace_triggered_by." },
    "c-dynamic": {
      q: "Complete the keyword that defines the body of each generated block:",
      explain: "dynamic \"name\" { for_each = ...  content { ... } }. Inside content, the iterator has the name of the block (ip_restriction.value)." },
    "c-module": {
      q: "Complete the argument that says where the module comes from:",
      explain: "source is mandatory (registry, git, local path). version only works with registry sources." },
    "c-output-sens": {
      q: "Complete it to hide this value in the CLI output:",
      explain: "Mandatory if the value comes from a sensitive source, otherwise you get an error. Reminder: the state still contains it in plain text." },
    "c-backend": {
      q: "Complete the backend type that stores the state in an Azure storage account:",
      explain: "backend \"azurerm\" — state in a blob, with lease-based locking. Changing the backend requires terraform init (-migrate-state)." },
    "c-import": {
      q: "Complete the argument that designates the target resource in the config:",
      explain: "import { to = address, id = \"real id\" } (Terraform 1.5+). Bonus: terraform plan -generate-config-out=gen.tf writes the config for you." },
    "c-moved": {
      q: "Complete the refactoring block:",
      explain: "moved { from, to }: the next apply updates the address in the state without touching the real resource." },
    "c-ws-interp": {
      q: "Complete it to insert the name of the current workspace:",
      explain: "terraform.workspace — “default” if no workspace was created. Allows a single multi-environment config." },
    "c-locals-ref": {
      q: "Complete the reference to the local value:",
      choices: ["local", "locals", "var", "this"],
      explain: "Plural for the declaration (locals {}), singular for the reference (local.prefix) — a very common syntax trap." },

    /* ---------- PUT IN ORDER ---------- */
    "o-workflow": {
      q: "Put the core Terraform workflow in order (from scratch to deployed infrastructure).",
      steps: ["Write the configuration (.tf)", "terraform init — download providers and backend", "terraform plan — preview the changes", "terraform apply — execute the changes"],
      explain: "Write → Init → Plan → Apply. validate/fmt fit in after init. destroy ends the life cycle." },
    "o-newprovider": {
      q: "Put in order: add a new provider to an existing config.",
      steps: ["Declare the provider in required_providers", "terraform init — download the plugin", "terraform validate — check the config", "terraform plan then apply"],
      explain: "Any new provider/module requires an init before plan can work — otherwise “provider not installed”." },
    "o-migrate": {
      q: "Put in order: migrate a local state to an azurerm backend.",
      steps: ["Create the destination storage account and container", "Add the backend \"azurerm\" block to the config", "terraform init -migrate-state and confirm the copy", "Check with terraform state list, then delete the local tfstate"],
      explain: "The backend's infrastructure must exist BEFORE the init. The migration copies the state; always verify before cleaning up." },
    "o-import": {
      q: "Put in order: adopt a manually created resource.",
      steps: ["Write the matching resource block in the config", "Add the import { to, id } block (or run terraform import)", "terraform plan — compare config and reality", "Adjust the config until the plan shows no changes"],
      explain: "A successful import is not enough: as long as the plan proposes modifications, the config does not reflect reality." },
    "o-publish": {
      q: "Put in order: publish a module on the registry.",
      steps: ["Create the repo named terraform-<PROVIDER>-<NAME>", "Structure the module (main.tf, variables.tf, outputs.tf, README)", "Tag a semver release (v1.0.0)", "Publish on the registry and consume it with source + version"],
      explain: "The naming convention and the semver tag are MANDATORY for the registry — recurring questions." },
    "o-debug": {
      q: "Put in order: properly debug a provider error.",
      steps: ["Reproduce the error with a plan", "Export TF_LOG=DEBUG (or TRACE)", "Set TF_LOG_PATH to capture to a file", "Analyze the logs and fix the problem"],
      explain: "Levels: TRACE > DEBUG > INFO > WARN > ERROR. TRACE shows the raw API exchanges with the provider." },

    /* ---------- CASE STUDIES ---------- */
    "csA-backend": {
      q: "What is the FIRST improvement to put in place for the team?",
      choices: ["A remote backend with locking", "One state per developer", "A state committed to Git", "A shared workstation for all applies"],
      explain: "<b>Full answer:</b> A remote backend with locking (azurerm or HCP Terraform) replacing the local states. Local state multiplied by 4 devs = guaranteed conflicts. Remote backend + locking is the prerequisite for any collaboration." },
    "csA-secrets": {
      q: "How should you handle the DB secrets present in the state?",
      choices: ["Encrypt the backend and limit access", "Mark the variables as sensitive", "Encode the secrets in base64", "Commit the state to a private repo"],
      explain: "<b>Full answer:</b> Backend encrypted at rest + restricted access (RBAC) + state out of Git + sensitive on the outputs. The state contains the secrets in plain text no matter what: it is the BACKEND that you secure. sensitive only protects the display." },
    "csA-envs": {
      q: "How do you cleanly separate dev and prod?",
      choices: ["One isolated state per environment", "A single state with an is_prod boolean", "A single state with name prefixes", "One isolated state per developer"],
      explain: "<b>Full answer:</b> Two isolated states (CLI workspaces or folders) + tfvars files per environment. One state per env = limited blast radius: breaking dev never touches prod. The tfvars hold the differences (sizes, SKUs)." },
    "csA-review": {
      q: "How do you guarantee that no apply goes out without a review?",
      choices: ["An HCP Terraform run with approval", "A password on the deployment machine", "An apply -auto-approve run by the CI", "An instruction written in the README"],
      explain: "<b>Full answer:</b> HCP Terraform in VCS mode: speculative plan on the PR, apply after the merge with approval. The VCS-driven workflow makes the PR mandatory: the plan is visible in the review, the apply is controlled and traced." },
    "csB-modules": {
      q: "How do you distribute the standard patterns (VNet, AKS, storage) to all the teams?",
      choices: ["Versioned modules in a private registry", "Examples to copy from a wiki", "Files shared in a Teams channel", "Folders copied into each repo"],
      explain: "Modules + private registry = reuse with semver versioning and auto-generated docs. Copy-paste diverges within a few weeks." },
    "csB-region": {
      q: "The CISO requires any deployment outside Europe to be BLOCKED automatically, at the organization level. Which HashiCorp tool?",
      accept: ["Sentinel"],
      explain: "A hard-mandatory Sentinel policy in HCP Terraform: evaluated on every run, impossible for the teams to bypass." },
    "csB-legacy": {
      q: "Dozens of old resources were created in the portal. Which feature brings them into Terraform without recreating them?",
      accept: ["import", "import block"],
      explain: "The import block (with -generate-config-out to generate the config in bulk) — the tool for gradual adoption." },
    "csB-refactor": {
      q: "The new naming convention requires renaming resources IN the code without destroying anything. Which HCL block?",
      explain: "moved { from, to } — declarative refactoring, reviewable in a PR, applied without destroy/recreate." }
  },

  scenarios: {
    A: {
      title: "DevWeb team",
      text: "4 developers manage the Azure infrastructure of a web app with Terraform. Today: local state on each laptop, frequent conflicts, database passwords visible in the state, a single “environment” mixing dev and prod, and applies run without any review." },
    B: {
      title: "Company-wide standardization",
      text: "A company is standardizing its Azure deployments: reusable patterns for all teams, a security policy that forbids certain regions, old resources created by hand in the portal, and a large renaming ahead to follow the new naming convention." }
  },

  labs: {
    lab1: {
      title: "Lab 1 · First apply: RG + storage on Azure",
      obj: "Install Terraform, write a minimal azurerm config, go through init → plan → apply → destroy and inspect the state.",
      steps: [
        "Install Terraform (winget install Hashicorp.Terraform) and check: terraform -version. Sign in: az login.",
        "Create main.tf: terraform block + required_providers (azurerm ~> 4.0), provider \"azurerm\" { features {} }, an azurerm_resource_group and an azurerm_storage_account that references the RG.",
        "terraform init — look at .terraform/ and .terraform.lock.hcl.",
        "terraform fmt then terraform validate.",
        "terraform plan — read every line: what does the + mean?",
        "terraform apply → yes. Then inspect: terraform state list, terraform state show azurerm_resource_group.rg.",
        "Change a tag → plan (~ symbol), delete the tag in the portal → plan (drift detected!).",
        "terraform destroy to clean everything up."
      ],
      verif: "you can explain every symbol in the plan (+, ~, -/+) and you SAW the drift appear after your change in the portal." },
    lab2: {
      title: "Lab 2 · Variables, outputs, workspaces",
      obj: "Parameterize the config with variables + tfvars, expose outputs, and run dev/prod with workspaces.",
      steps: [
        "Add variable \"env\" (type string, validation: only dev or prod) and variable \"location\" (default westeurope).",
        "Name the resources with \"${var.env}\" and a local.prefix computed in a locals block.",
        "Create dev.tfvars and prod.tfvars with different values; test: terraform plan -var-file=prod.tfvars.",
        "Test the precedence: TF_VAR_env=staging terraform plan → the validation must reject it!",
        "Add an output \"rg_name\" and a sensitive output; see how the display differs, then terraform output -raw rg_name.",
        "terraform workspace new dev, workspace new prod: one apply in each, then compare terraform state list between workspaces.",
        "Destroy in EACH workspace (workspace select then destroy)."
      ],
      verif: "you saw two isolated states for the same config, and the variable validation block a forbidden value." },
    lab3: {
      title: "Lab 3 · Remote azurerm backend + migration",
      obj: "Migrate the local state to an Azure blob with locking, and check the lock in real conditions.",
      steps: [
        "Create (in the portal or with the az CLI) an RG rg-tfstate + storage account + tfstate container — OUTSIDE your Terraform config.",
        "Add the backend \"azurerm\" block (resource_group_name, storage_account_name, container_name, key).",
        "terraform init -migrate-state → confirm. Check that the blob exists and that terraform state list still works.",
        "Delete the local terraform.tfstate, which is no longer needed.",
        "Open 2 terminals: run terraform apply in the first one (stay on the confirmation), then terraform plan in the second → observe the LOCK error.",
        "Test terraform init -reconfigure vs -migrate-state: understand the difference.",
        "Clean up: destroy (rg-tfstate can stay for AZ-204!)."
      ],
      verif: "you triggered and understood a state lock error, and your state lives in the blob (visible in the portal)." },
    lab4: {
      title: "Lab 4 · Import, moved, lifecycle",
      obj: "Adopt a resource created in the portal, rename it without destroying it, and test the lifecycle protections.",
      steps: [
        "Create a resource group rg-legacy BY HAND in the Azure portal.",
        "Write the matching resource block + an import { to, id } block (the id: /subscriptions/&lt;subId&gt;/resourceGroups/rg-legacy).",
        "terraform plan → observe “1 to import”. apply, then iterate until the plan is empty.",
        "Rename the resource in the code (rg_legacy → rg_adopted): the plan shows destroy+create! Add a moved { from, to } block → plan again: no more destruction.",
        "Add lifecycle { prevent_destroy = true } then try terraform destroy → expected error.",
        "Remove prevent_destroy, test terraform apply -replace=... on a resource, observe the -/+.",
        "Final destroy."
      ],
      verif: "import without recreation, rename without destruction (moved), and prevent_destroy did block you." }
  }
};
