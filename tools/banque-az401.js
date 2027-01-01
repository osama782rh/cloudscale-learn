/**
 * AZ-401 — Microsoft Certified: Agentic DevOps Engineer Expert.
 * Banque au format du moteur de simulation (voir tools/make-certif.js).
 *
 * Domaines officiels (guide d'étude mis à jour le 13 octobre 2026) :
 *   proc  Processus et communications          15–20 %
 *   src   Stratégie de contrôle de source      10–15 %
 *   pipe  Pipelines de build et de release     35–40 %
 *   sec   Sécurité et conformité               15–20 %
 *   mon   Instrumentation                      15–20 %
 * https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-401
 *
 * L'AZ-401 succède à l'AZ-400 : mêmes cinq domaines, et la partie « agents » en plus.
 * Les questions de l'AZ-400 encore au programme sont donc lues dans son simulateur
 * (voir `reprises`, plus bas), sans les recopier : une correction faite là-bas arrive ici
 * au prochain `node tools/make-certif.js`. Seules les questions nouvelles sont écrites ici.
 */
const fs = require("fs");
const path = require("path");

/* ============================================================
   Reprise des questions AZ-400
   ============================================================ */
/* Hors du programme AZ-401 : Git LFS et Scalar, sous-modules, Azure Deployment Environments.
   Les études de cas de l'AZ-400 (scen) restent chez elle. */
const ECARTEES = ["v-lfs", "v-scalar", "f-gitattributes", "f-submodule", "s-large-files", "c-git-lfs", "s-ade"];

/* Phrases qui parlent du programme de l'AZ-400, ou à préciser. Le texte cherché doit exister. */
const RETOUCHES = {
  "f-traceability": [["« Design and implement source, bug, and quality traceability » : indispensable", "Indispensable"]],
  "s-leak-prevent": [[" « Design pipelines to prevent leakage of sensitive information ».", ""]],
  "s-iac-choice": [["« Recommend a configuration management technology for application infrastructure » : savoir choisir", "Il faut savoir choisir"]],
  "s-iac-test": [[" « Define an IaC strategy, including source control and automation of testing and deployment ».", ""]],
  "v-dora": [[" Explicitement au programme des dashboards.", " Le lead time et le temps de restauration sont cités au programme des tableaux de bord."]],
  "v-ghflow": [["GitHub Flow (explicitement au programme) :", "GitHub Flow, au programme :"]],
  "v-calver": [["— explicitement cité dans le référentiel à côté de SemVer.", "— au programme, à côté de SemVer."]],
  "v-mi": [["Le référentiel demande explicitement de savoir CHOISIR entre service principal et managed identity.", "Au programme : savoir CHOISIR entre service principal et managed identity."]],
  "v-appinsights": [["Le référentiel cite explicitement le traçage distribué (distributed tracing) via App Insights.", "Le traçage distribué (distributed tracing) avec App Insights est au programme."]],
  "f-parallel-jobs": [["Optimiser la concurrence pour le coût et la perf est explicitement au programme.", "Optimiser un pipeline pour le coût et la performance est au programme."]],
  "f-branchpolicy": [["Le référentiel demande de connaître les DEUX.", "Les DEUX sont à connaître."]],
  "f-ghas": [["— le référentiel demande explicitement de configurer les deux.", "— les deux sont à connaître."]],
  "f-bisect": [["Cité au programme (« recover specific data by using Git commands »).", "Utile pour retrouver une donnée précise dans l'historique."]],
  "s-ghas-azdo": [["GHAS for Azure DevOps est explicitement cité au programme, à côté de GHAS for GitHub.", "GHAS for Azure DevOps est au programme, à côté de GHAS for GitHub."]],
  "s-zero-downtime": [["« Plan for minimizing downtime by using load balancing, rolling deployments, and deployment slot usage and swap » — le swap", "Réduire la coupure pendant un déploiement est au programme — le swap"]],
  "v-yaml": [["Les pipelines classiques sont en fin de vie — la migration classic → YAML est explicitement au programme.", "Le programme demande d'écrire ses pipelines en YAML, avec l'aide de GitHub Copilot."]],
  "v-iac": [["Au programme du domaine pipelines (50-55 %).", "Au programme du domaine pipelines (35–40 %)."]],
  "v-sca": [["Les 4 types de scan au programme : dependency, code, secret et licensing scanning.", "Les scans cités au programme : dépendances, code et secrets."]],
  "v-kql": [["KQL — explicitement au programme (« interrogate logs using basic KQL queries »). À savoir lire ET écrire simplement.", "KQL est au programme, à côté du langage naturel : un agent peut écrire la requête, mais c'est à toi de savoir la relire."]],
  "v-mermaid": [["Qu'est-ce que Mermaid, cité au programme pour la documentation ?", "Qu'est-ce que Mermaid, utile pour documenter un projet ?"]],
  "v-outside": [[" Cité explicitement au programme.", ""]],
  "f-codeql": [[" Le référentiel cite même l'exécution d'une analyse CodeQL dans un conteneur.", " C'est aussi lui que l'agent cloud de Copilot lance sur son propre code."]],
  "f-defender-devops": [["Intégration GHAS ↔ Defender explicitement au programme.", "Relier Defender for Cloud à Azure DevOps et à GitHub est au programme."]],
  "f-insights-types": [["Le référentiel cite explicitement VM Insights, Container Insights, Monitor for Storage et Monitor for Networks — savoir associer chaque cible à sa solution.", "VM Insights surveille les machines virtuelles, Container Insights les clusters de conteneurs : associe chaque cible à sa solution."]],
  "f-gh-insights": [["« Configure monitoring in GitHub, including enabling insights and creating and configuring charts » est explicitement au programme.", "Activer GitHub Insights et configurer des graphiques est au programme."]],
  "f-alert-pipeline": [["« Configure alerts for events in GitHub Actions and Azure Pipelines » est au programme : notifications, service hooks, intégration Teams.", "Les alertes sur Azure Pipelines et GitHub Actions sont au programme."]],
  "f-boards-github": [["« Fixes AB#123 » ferme même le work item. Intégration Boards ↔ GitHub explicitement au programme.", "« Fixes AB#123 » fait aussi passer le work item à l'état Resolved, ou à l'équivalent de ton processus."]],
  "c-ab-link": [["« Fixes AB#123 » ferme même le work item à la fusion.", "« Fixes AB#123 » fait aussi passer le work item à l'état Resolved, ou à l'équivalent de ton processus."]],
  "f-releasenotes": [["« Automate creation of documentation from Git history » est au programme.", "Les journaux de modifications et les releases sont au programme."]],
  "f-teams-integration": [["« Configure integration between GitHub or Azure DevOps and Microsoft Teams » est explicitement au programme.", "Les notifications font partie des boucles de retour au programme."]],
  "s-classic-migrate": [[" « Migrate a pipeline from classic to YAML » est au programme.", ""]],
  "s-scan-strategy": [["Les 4 axes du référentiel : dependency, code, secret et licensing scanning — plus le scan des images de conteneurs, explicitement cité.", "Cinq cibles à couvrir : secrets, code, dépendances, licences et images de conteneurs."]],
  "s-license": [[" Le licensing scanning est explicitement au programme.", ""]],
  "s-dsc": [["Ces deux technologies sont nommées dans le référentiel. ", ""]],
  "s-github-azdo": [["« Design and implement integration between GitHub repositories and Azure Pipelines » et l'intégration Boards ↔ GitHub sont toutes deux au programme.", "Relier Azure Boards et Azure Pipelines à des dépôts GitHub est au programme."]],
  "s-selfservice-doc": [["Mermaid et le wiki publié depuis le code sont explicitement au programme.", "Wikis, readmes et schémas de processus sont au programme."]],
  "c-mermaid": [["Mermaid est explicitement cité au programme pour la documentation.", "Un schéma en texte se relit dans la même PR que le code."]]
};

function reprises() {
  const html = fs.readFileSync(path.join(__dirname, "..", "certifs", "az400", "index.html"), "utf8");
  const debut = html.indexOf("const QUESTIONS = ["), fin = html.indexOf("\n];", debut);
  if (debut === -1 || fin === -1) throw new Error("questions de l'AZ-400 introuvables");

  const blocs = html.slice(debut, fin).split(/^(?=\{ id:")/m).slice(1)
    /* Un titre de section placé après une question appartient à la suivante : on le laisse. */
    .map(b => b.replace(/\n\/\*[\s\S]*$/, "").trim().replace(/,?$/, ","));
  const parId = new Map(blocs.map(b => [b.match(/^\{ id:"([^"]+)"/)[1], b]));

  ECARTEES.concat(Object.keys(RETOUCHES)).forEach(id => {
    if (!parId.has(id)) throw new Error("question AZ-400 introuvable : " + id);
  });
  return [...parId].filter(([id, b]) => !ECARTEES.includes(id) && !/\bscen:"/.test(b)).map(([id, b]) => {
    (RETOUCHES[id] || []).forEach(([avant, apres]) => {
      if (!b.includes(avant)) throw new Error("texte à retoucher introuvable dans " + id + " : " + avant.slice(0, 60));
      b = b.split(avant).join(apres);
    });
    return b;
  }).join("\n");
}

/* ============================================================
   Questions propres à l'AZ-401
   ============================================================ */
const niveau1 = String.raw`
/* ================= AGENTS — NIVEAU 1 : VOCABULAIRE ================= */

/* Agents, autonomie et contrôle humain :
   https://learn.microsoft.com/en-us/training/modules/introduction-agentic-devops-microsoft-tools-azure/ */
{ id:"ag1-agent", level:1, d:"proc", dom:"Agents", type:"qcm",
  q:"Qu'est-ce qui distingue un agent d'un script d'automatisation ?",
  choices:["Il adapte ses actions à ce qu'il observe","Il exécute toujours les mêmes étapes","Il ne peut utiliser aucun outil externe","Il ne tourne que sur la machine du développeur"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un agent vise un but, choisit ses outils, regarde le résultat et ajuste la suite. Un script suit des étapes fixes : si la première échoue, il ne cherche pas une autre voie." },
{ id:"ag1-hitl", level:1, d:"proc", dom:"Agents", type:"input",
  q:"Garder une personne qui valide les actions importantes d'un agent. Quelle expression anglaise ?",
  accept:["human in the loop","hitl"],
  explain:"Human in the loop. La validation se place aux endroits à risque : production, secrets, droits d'accès, configuration des pipelines." },
{ id:"ag1-blast", level:1, d:"proc", dom:"Agents", type:"qcm",
  q:"Que désigne le « blast radius » d'une action confiée à un agent ?",
  choices:["L'étendue des dégâts si elle tourne mal","Le temps qu'il faut pour l'annuler","Le nombre d'outils qu'elle utilise","Le coût des jetons qu'elle consomme"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'étendue de l'impact en cas d'erreur. Avec la réversibilité, c'est le second critère pour fixer le niveau d'autonomie : plus l'action est large et difficile à annuler, moins l'agent agit seul." },
{ id:"ag1-autonomie", level:1, d:"proc", dom:"Agents", type:"order",
  q:"Classe ces niveaux d'autonomie, du moins autonome au plus autonome.",
  steps:["Informer : l'agent décrit ce qu'il voit","Suggérer : il propose une action précise","Exécuter après accord : il prépare, tu valides","Exécuter seul : tu fixes le cadre et tu surveilles"],
  explain:"On commence par les deux premiers niveaux, le temps de prendre confiance et de pouvoir suivre ce que font les agents." },

/* Personnaliser Copilot : https://docs.github.com/en/copilot/concepts/customizations/comparing-customizations */
{ id:"ag1-mcp", level:1, d:"proc", dom:"MCP", type:"input",
  q:"Protocole ouvert qui relie un agent à des outils et à des données externes, comme Azure DevOps ou GitHub. Quel sigle ?",
  accept:["mcp","model context protocol"],
  explain:"MCP, pour Model Context Protocol. Un serveur MCP expose des outils, par exemple « lire un work item », que l'agent peut appeler." },
{ id:"ag1-skill", level:1, d:"proc", dom:"Skills", type:"input",
  q:"Dossier de consignes, de scripts et de ressources que Copilot charge seulement quand la tâche s'y prête. Quel nom anglais ?",
  accept:["skill","skills","agent skill","agent skills"],
  explain:"Un skill. Son nom et sa description servent à décider quand le charger, ce qui évite d'encombrer le contexte." },
{ id:"ag1-skillmd", level:1, d:"proc", dom:"Skills", type:"input",
  q:"Quel fichier doit se trouver dans le dossier de chaque skill ?",
  accept:["SKILL.md"],
  explain:"SKILL.md : un en-tête YAML avec name et description, obligatoires, puis les consignes en Markdown. Les scripts et modèles se rangent à côté." },
{ id:"ag1-instructions", level:1, d:"proc", dom:"Instructions", type:"input",
  q:"Quel fichier du dossier .github donne à Copilot des consignes valables pour tout le dépôt ?",
  accept:["copilot-instructions.md","copilot instructions"],
  explain:".github/copilot-instructions.md. Pour viser certains fichiers seulement, on ajoute des fichiers NOM.instructions.md dans .github/instructions." },
{ id:"ag1-customagent", level:1, d:"proc", dom:"Agents", type:"qcm",
  q:"À quoi sert un agent personnalisé dans GitHub Copilot ?",
  choices:["À définir un rôle, avec ses consignes et ses outils","À entraîner un modèle sur le code du dépôt","À réserver un runner aux tâches de Copilot","À donner à Copilot un compte d'administrateur"],
  answer:0,
  explain:"<b>Réponse complète :</b> À décrire une fois un spécialiste, par exemple un relecteur qui lit sans modifier. C'est un fichier Markdown avec un en-tête YAML ; il n'entraîne aucun modèle." },
{ id:"ag1-subagent", level:1, d:"proc", dom:"Agents", type:"qcm",
  q:"Qu'est-ce qu'un sous-agent ?",
  choices:["Un agent qui traite une tâche déléguée, à part","Un agent qui relit le code à la place d'un humain","Un agent moins cher, réservé aux tests","Un agent en lecture seule, sans outil"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un agent à qui l'agent principal confie une tâche, avec son propre contexte. Les détails de son travail n'encombrent pas la conversation principale, et des tâches indépendantes peuvent avancer en parallèle." },
{ id:"ag1-plan", level:1, d:"proc", dom:"Agents", type:"qcm",
  q:"Que fait le mode Plan de Copilot dans Visual Studio Code ?",
  choices:["Il propose un plan, que tu valides avant l'action","Il applique un plan, puis résume ce qu'il a fait","Il répond à une question, sans lire tes fichiers","Il planifie une tâche à une heure donnée"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il lit le contexte, pose des questions si besoin, puis écrit un plan à valider. Avec l'agent classique, tu relis après coup ; avec le mode Plan, tu valides l'approche avant la première modification. Source : <a href='https://learn.microsoft.com/en-us/training/modules/use-plan-mode-cloud-ops/' target='_blank' rel='noopener'>module « plan mode » de Microsoft Learn</a>." },

/* Git Worktree : https://learn.microsoft.com/en-us/training/modules/manage-source-control-code-review-github-copilot/ */
{ id:"ag1-worktree", level:1, d:"src", dom:"Git Worktree", type:"input",
  q:"Quelle fonction de Git ouvre un deuxième dossier de travail, sur une autre branche, relié au même dépôt local ?",
  accept:["worktree","git worktree","worktrees"],
  explain:"Git Worktree. Pratique pour faire travailler deux agents en même temps, chacun dans son dossier et sur sa branche." },
/* https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations */
{ id:"ag1-branche-copilot", level:1, d:"src", dom:"Agent cloud Copilot", type:"qcm",
  q:"Tu confies une issue à l'agent cloud de Copilot. Où pousse-t-il son code ?",
  choices:["Sur une nouvelle branche copilot/","Sur la branche par défaut du dépôt","Sur la dernière branche modifiée","Sur un fork créé pour l'occasion"],
  answer:0,
  explain:"<b>Réponse complète :</b> Sur une branche copilot/ créée pour lui, et sur aucune autre. S'il est appelé dans une PR existante avec @copilot, il écrit sur la branche de cette PR. Les règles de protection s'appliquent aussi à lui." },

/* https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-github-agentic-workflows */
{ id:"ag1-gaw", level:1, d:"pipe", dom:"Agentic Workflows", type:"qcm",
  q:"Qu'est-ce qu'un GitHub Agentic Workflow ?",
  choices:["Une consigne en Markdown, exécutée par un agent dans Actions","Un fichier YAML d'Actions, relu par un agent avant la fusion","Un pipeline Azure, converti en workflow par un agent","Un agent installé sur un runner pour accélérer les builds"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une automatisation décrite en langage naturel dans un fichier Markdown, avec un en-tête YAML pour les garde-fous, et exécutée par un agent dans GitHub Actions. Exemples : trier les issues, expliquer un échec de CI, écrire un rapport quotidien." },
{ id:"ag1-safeoutputs", level:1, d:"pipe", dom:"Agentic Workflows", type:"input",
  q:"Dans un GitHub Agentic Workflow, quelle clé de l'en-tête liste les écritures autorisées, comme créer une issue ?",
  accept:["safe-outputs","safe outputs"],
  explain:"safe-outputs. L'agent tourne en lecture seule ; ce qu'il veut écrire passe par cette liste et par une détection de menaces avant d'être appliqué." },
/* https://learn.microsoft.com/en-us/training/modules/build-validate-pipelines-containers-artifacts-ai-assistance/ */
{ id:"ag1-digest", level:1, d:"pipe", dom:"Artefacts", type:"qcm",
  q:"Pourquoi désigner une image de conteneur par son digest plutôt que par son tag ?",
  choices:["Le digest désigne un contenu précis, qui ne change pas","Le digest est plus court, donc plus rapide à télécharger","Le tag disparaît à chaque nouvelle version de l'image","Le tag n'est lisible que dans le registre d'origine"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un tag peut être déplacé vers une autre image ; le digest est l'empreinte du contenu. On approuve et on déploie donc un digest, et le tag sert seulement à s'y retrouver." },

/* https://learn.microsoft.com/en-us/azure/devops/mcp-server/mcp-server-overview#prompt-injection-risks */
{ id:"ag1-injection", level:1, d:"sec", dom:"Sécurité des agents", type:"input",
  q:"Des consignes cachées dans une issue, un wiki ou un log pour détourner un agent. Quel est le nom de cette attaque ?",
  accept:["prompt injection","injection de prompt","injection de prompts","injection d invite","injection d instructions"],
  explain:"L'injection de prompt. Tout contenu lu par un agent est une donnée, jamais un ordre : on limite donc ses outils et ses droits." },
/* https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-the-firewall */
{ id:"ag1-parefeu", level:1, d:"sec", dom:"Sécurité des agents", type:"qcm",
  q:"À quoi sert le pare-feu de l'agent cloud de Copilot ?",
  choices:["À limiter les fuites de données vers Internet","À bloquer les PR qui viennent d'un fork","À filtrer les connexions vers tes runners","À chiffrer les secrets lus par l'agent"],
  answer:0,
  explain:"<b>Réponse complète :</b> À limiter les sites que l'agent peut joindre, pour réduire le risque de fuite de code ou de secrets. Il est actif par défaut, avec une liste d'adresses recommandées comme les registres de paquets." },

/* https://learn.microsoft.com/en-us/azure/sre-agent/overview */
{ id:"ag1-sre", level:1, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"À quoi sert Azure SRE Agent ?",
  choices:["À enquêter sur les incidents et proposer un remède","À installer Azure Monitor sur les machines","À stocker les logs des applications Azure","À tester la charge d'un service avant sa sortie"],
  answer:0,
  explain:"<b>Réponse complète :</b> À rassembler métriques, logs, déploiements et code pour trouver la cause d'un incident, puis à proposer une action, ou à l'exécuter si tu l'as permis. Il s'appuie sur Azure Monitor ; il ne le remplace pas." },
/* https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing */
{ id:"ag1-aau", level:1, d:"mon", dom:"Azure SRE Agent", type:"input",
  q:"Dans quelle unité l'usage d'Azure SRE Agent est-il facturé (sigle ou nom anglais) ?",
  accept:["aau","aaus","azure agent unit","azure agent units"],
  explain:"L'AAU, Azure Agent Unit. Il y a une part fixe tant que l'agent existe, et une part variable selon les jetons consommés." },
/* https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-overview */
{ id:"ag1-obs", level:1, d:"mon", dom:"Observability Agent", type:"qcm",
  q:"À quoi sert Azure Copilot Observability Agent ?",
  choices:["À interroger la télémétrie en langage naturel","À redémarrer les ressources qui sont en panne","À collecter les logs sur les machines virtuelles","À déployer les correctifs validés par l'équipe"],
  answer:0,
  explain:"<b>Réponse complète :</b> À explorer logs et métriques dans Azure Monitor en posant des questions, et à mener une enquête guidée. Il explique et aide à décider ; il ne redémarre rien et ne change aucune configuration." },
/* https://learn.microsoft.com/en-us/azure/azure-monitor/app/agents-view */
{ id:"ag1-otel", level:1, d:"mon", dom:"OpenTelemetry", type:"input",
  q:"Standard ouvert pour produire et exporter traces, métriques et logs, utilisé aussi pour suivre les agents IA. Quel nom ?",
  accept:["opentelemetry","otel","open telemetry"],
  explain:"OpenTelemetry (OTel). Ce n'est ni un tableau de bord ni un stockage : il produit les données, Azure Monitor les reçoit et les affiche." },
`;

const niveau2 = String.raw`
/* ================= AGENTS — NIVEAU 2 : FAITS ET RÉGLAGES ================= */

/* --- Consignes, skills, agents, hooks ---
   https://docs.github.com/en/copilot/concepts/customizations/comparing-customizations
   https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/create-custom-agents
   https://docs.github.com/en/copilot/concepts/customizations/hooks */
{ id:"ag2-skill-ou-instr", level:2, d:"proc", dom:"Skills", type:"qcm",
  q:"Quand choisir un skill plutôt que les instructions du dépôt ?",
  choices:["Pour une procédure utile à certaines tâches","Pour une règle valable à chaque demande","Pour donner accès à un service externe","Pour interdire une commande dangereuse"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le skill sert à une tâche précise et ne se charge qu'à ce moment-là. Une règle générale va dans les instructions, un accès externe passe par un serveur MCP, et une interdiction par un hook." },
{ id:"ag2-dossier-agents", level:2, d:"proc", dom:"Agents", type:"input",
  q:"Dans quel dossier d'un dépôt ranges-tu les agents personnalisés de Copilot ?",
  accept:[".github/agents"],
  explain:".github/agents, avec un fichier NOM.agent.md par agent. Pour toute l'organisation, on les place dans le dossier agents du dépôt .github ou .github-private." },
{ id:"ag2-agent-tools", level:2, d:"proc", dom:"Agents", type:"qcm",
  q:"Ton agent personnalisé n'a pas de propriété tools. À quels outils a-t-il accès ?",
  choices:["À tous les outils disponibles","À aucun outil, il répond seulement","À la lecture et à la recherche","Aux outils validés au premier lancement"],
  answer:0,
  explain:"<b>Réponse complète :</b> À tous. Pour un relecteur ou un planificateur, écris la liste, par exemple read et search : c'est le moyen de retirer l'écriture et le terminal." },
{ id:"ag2-hook-refus", level:2, d:"proc", dom:"Hooks Copilot", type:"input",
  q:"Quel événement de hook Copilot permet de refuser un outil avant qu'il ne s'exécute ?",
  accept:["preToolUse","pre tool use"],
  explain:"preToolUse. Il lance ton script, qui répond allow, deny ou ask. Avec l'agent cloud, ask vaut un refus, car personne n'est là pour répondre." },
{ id:"ag2-hook-ou-consigne", level:2, d:"proc", dom:"Hooks Copilot", type:"qcm",
  q:"Quelle est la différence entre un hook et une instruction personnalisée ?",
  choices:["Le hook exécute du code, l'instruction guide le modèle","Le hook guide le modèle, l'instruction exécute du code","Le hook vaut pour une équipe, l'instruction pour une personne","Le hook agit après la fusion, l'instruction avant"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le hook est un contrôle : il s'exécute à chaque fois. L'instruction est une demande : le modèle la suit en général, sans garantie. Une règle de sécurité ne doit donc pas reposer sur une instruction." },
/* https://learn.microsoft.com/en-us/training/modules/introduction-agentic-devops-microsoft-tools-azure/4-set-autonomy-boundaries-human-control */
{ id:"ag2-autonomie-risque", level:2, d:"proc", dom:"Agents", type:"qcm",
  q:"Une action est difficile à annuler et touche toute la production. Quel rôle laisser à l'agent ?",
  choices:["Il propose, un humain exécute","Il exécute, puis prévient l'équipe","Il exécute, mais seulement la nuit","Il exécute, avec un délai d'attente"],
  answer:0,
  explain:"<b>Réponse complète :</b> Simple suggestion. L'autonomie complète se réserve aux actions faciles à annuler et sans grand impact, comme trier des bugs. Entre les deux, l'agent exécute après accord." },
/* https://learn.microsoft.com/en-us/training/modules/manage-azure-boards-using-github-copilot/6-refine-work-items-for-agent-delegation */
{ id:"ag2-workitem", level:2, d:"proc", dom:"Azure Boards", type:"qcm",
  q:"Qu'est-ce qui aide le plus un agent à réussir un work item ?",
  choices:["Des critères d'acceptation vérifiables","Une description la plus longue possible","Une estimation précise en points","Un lien vers tous les bugs du projet"],
  answer:0,
  explain:"<b>Réponse complète :</b> Des critères que l'on peut vérifier, avec les cas limites et les tests attendus. Ajoute le contexte utile et les contraintes, et garde une taille qui tient dans une seule PR." },

/* --- Serveurs MCP ---
   https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server
   https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md */
{ id:"ag2-mcp-distant", level:2, d:"proc", dom:"MCP", type:"qcm",
  q:"Quel avantage a le serveur MCP distant d'Azure DevOps sur la version locale ?",
  choices:["Rien à installer : Azure DevOps l'héberge","Il fonctionne aussi avec Azure DevOps Server","Il accepte un PAT, sans compte Entra","Il donne plus de droits que ton compte"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il est hébergé et mis à jour par Azure DevOps, alors que la version locale demande Node.js 20 ou plus récent. Il passe par Microsoft Entra : une organisation sans annuaire Entra ne peut pas l'utiliser." },
{ id:"ag2-mcp-auth", level:2, d:"proc", dom:"MCP", type:"input",
  q:"Avec quel service d'identité te connectes-tu au serveur MCP distant d'Azure DevOps ?",
  accept:["microsoft entra","entra id","entra","microsoft entra id","azure ad"],
  explain:"Microsoft Entra ID, par OAuth. Si ton client ne sait pas le faire, il reste le serveur local, qui accepte aussi un PAT." },
{ id:"ag2-mcp-droits", level:2, d:"proc", dom:"MCP", type:"qcm",
  q:"Quels droits un assistant a-t-il dans Azure DevOps quand il passe par le serveur MCP ?",
  choices:["Ceux de l'utilisateur connecté","Ceux d'un administrateur de projet","Ceux du compte de service de build","Ceux du niveau Stakeholder"],
  answer:0,
  explain:"<b>Réponse complète :</b> Les tiens, pas plus. Un scope OAuth large n'ajoute aucun droit : l'opération échoue si ton compte ne peut pas la faire." },
{ id:"ag2-mcp-readonly", level:2, d:"proc", dom:"MCP", type:"input",
  q:"Quel en-tête HTTP met en lecture seule le serveur MCP distant, chez Azure DevOps comme chez GitHub ?",
  accept:["X-MCP-Readonly"],
  explain:"X-MCP-Readonly: true. Il bloque les écritures faites par ce serveur, mais pas celles d'un autre outil branché sur le même assistant." },
{ id:"ag2-mcp-toolsets", level:2, d:"proc", dom:"MCP", type:"qcm",
  q:"Pourquoi limiter les toolsets d'un serveur MCP ?",
  choices:["Pour ne proposer que les outils utiles à la tâche","Pour donner à l'assistant des droits plus larges","Pour se passer d'authentification sur le serveur","Pour garder les réponses en cache plus longtemps"],
  answer:0,
  explain:"<b>Réponse complète :</b> Moins d'outils exposés, c'est moins de risques et un choix plus simple pour l'agent. Exemple d'en-tête : X-MCP-Toolsets avec repos, wiki et wit. Ce filtre n'accorde aucun droit." },
{ id:"ag2-webhook-mcp", level:2, d:"proc", dom:"Intégrations", type:"qcm",
  q:"Un outil interne doit être prévenu dès qu'une PR est fusionnée. Que choisir ?",
  choices:["Un webhook, qui envoie l'événement","Un serveur MCP, qui attend une question","Un skill, qui décrit une procédure","Une instruction, qui guide Copilot"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le webhook pousse l'événement au moment où il arrive. Un serveur MCP répond quand un agent l'interroge : il ne prévient personne tout seul." },

/* --- Azure Boards et GitHub ---
   https://learn.microsoft.com/en-us/azure/devops/boards/github/work-item-integration-github-copilot */
{ id:"ag2-boards-depot", level:2, d:"proc", dom:"Azure Boards", type:"qcm",
  q:"Tu veux lancer Copilot depuis un work item d'Azure Boards. Où doit se trouver le code ?",
  choices:["Dans un dépôt GitHub relié par une GitHub App","Dans un dépôt GitHub relié par un jeton PAT","Dans un dépôt Azure Repos du même projet","Dans un dépôt Azure Repos ouvert à tous"],
  answer:0,
  explain:"<b>Réponse complète :</b> Dans un dépôt GitHub, relié par une GitHub App. Azure Repos n'est pas pris en charge pour cette intégration, et une connexion par PAT ne suffit pas." },
{ id:"ag2-boards-resultat", level:2, d:"proc", dom:"Azure Boards", type:"qcm",
  q:"Que crée Copilot quand tu le lances depuis un work item ?",
  choices:["Une branche et une PR en brouillon, liées au work item","Un commit direct sur la branche par défaut du dépôt","Un work item enfant, avec le code en pièce jointe","Une PR déjà approuvée, prête à être fusionnée"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une branche et une PR en brouillon, reliées au work item, dont l'état s'affiche sur la carte. Copilot reçoit le titre, les grands champs de texte, les commentaires et un lien vers le work item." },

/* --- Git et règles de branche ---
   https://learn.microsoft.com/en-us/training/modules/manage-source-control-code-review-github-copilot/2-design-source-control-branch-pr-workflow
   https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/review-copilot-output */
{ id:"ag2-worktree-limite", level:2, d:"src", dom:"Git Worktree", type:"qcm",
  q:"Qu'est-ce qu'un worktree Git n'isole PAS ?",
  choices:["Les services et les identifiants partagés","Les fichiers ouverts dans l'autre dossier","La branche active dans l'autre dossier","Les modifications pas encore commitées"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il sépare les fichiers et la branche, rien de plus. Une base de test, un fichier hors du dépôt ou un jeton restent communs : ce n'est pas un bac à sable de sécurité." },
{ id:"ag2-approbation", level:2, d:"src", dom:"PR Copilot", type:"qcm",
  q:"Tu as demandé une PR à l'agent cloud de Copilot. Le dépôt exige une approbation. La tienne compte-t-elle ?",
  choices:["Non, une autre personne doit approuver","Non, seul un administrateur peut approuver","Oui, car Copilot est l'auteur de la PR","Oui, si tous les contrôles sont verts"],
  answer:0,
  explain:"<b>Réponse complète :</b> Non. Tu es à l'origine du changement : sans cette règle, une seule personne pourrait faire entrer du code sans aucun relecteur." },
{ id:"ag2-workflows-copilot", level:2, d:"src", dom:"PR Copilot", type:"qcm",
  q:"L'agent cloud de Copilot pousse du code dans une PR. Que font les workflows Actions, par défaut ?",
  choices:["Ils attendent qu'une personne les autorise","Ils se lancent comme pour toute autre PR","Ils ne se lancent jamais sur ces PR","Ils se lancent, mais sans leurs tests"],
  answer:0,
  explain:"<b>Réponse complète :</b> Ils attendent le bouton « Approve and run workflows ». Un workflow peut lire des secrets : relis d'abord les changements, surtout dans .github/workflows." },
{ id:"ag2-pr-sans-auteur", level:2, d:"src", dom:"Rulesets", type:"input",
  q:"Un ruleset GitHub exige 1 approbation. Copilot ouvre une PR qui n'est attribuée à personne. Combien d'approbations faut-il, par défaut ?",
  accept:["2","deux"],
  explain:"Deux. Le ruleset ajoute une approbation quand une PR de Copilot n'est rattachée à aucune personne, par exemple si la demande vient d'un canal partagé. Un administrateur peut retirer cette règle. Source : <a href='https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets' target='_blank' rel='noopener'>règles des rulesets</a>." },
/* https://learn.microsoft.com/en-us/azure/devops/repos/git/copilot-code-reviews */
{ id:"ag2-revue-ado", level:2, d:"src", dom:"Revue Copilot", type:"qcm",
  q:"Dans Azure Repos, Copilot a relu ta PR. Quel effet sur la policy de relecteurs obligatoires ?",
  choices:["Aucun, il ne laisse que des commentaires","Il compte comme un relecteur de plus","Il bloque la PR s'il trouve un problème","Il approuve la PR s'il ne trouve rien"],
  answer:0,
  explain:"<b>Réponse complète :</b> Aucun. Dans Azure Repos, sa revue n'approuve rien et ne bloque rien. Une personne doit toujours valider. Il ne relit pas non plus les nouveaux commits tout seul : il faut le redemander." },
{ id:"ag2-revue-ado-auto", level:2, d:"src", dom:"Revue Copilot", type:"qcm",
  q:"Comment obtenir une revue Copilot automatique sur les PR vers main, dans Azure Repos ?",
  choices:["Par une branch policy posée sur main","Par un service hook relié à GitHub","Par un fichier CODEOWNERS à la racine","Par un check posé sur un environment"],
  answer:0,
  explain:"<b>Réponse complète :</b> Par la policy « Automatically request Copilot code review » de la branche cible. Il faut d'abord activer la revue Copilot pour l'organisation et pour le dépôt : ce sont deux réglages séparés." },
/* https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-agent-merge */
{ id:"ag2-agentmerge", level:2, d:"src", dom:"PR Copilot", type:"qcm",
  q:"Que fait Agent Merge sur une PR GitHub ?",
  choices:["Il corrige tests, conflits et retours de revue","Il approuve la PR à la place d'un relecteur","Il découpe une grande PR en plusieurs petites","Il annule la fusion si la production tombe"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il surveille la PR et la corrige jusqu'à ce qu'elle soit prête : contrôles en échec, conflits, commentaires, alertes de scan. Une « pull request policy » peut l'activer d'office, sauf pour les PR venues d'un fork." },

/* --- Migration Azure DevOps vers GitHub ---
   https://docs.github.com/en/migrations/using-github-enterprise-importer/ado/understand-migrations-from-azure-devops-to-github
   https://docs.github.com/en/actions/tutorials/migrate-to-github-actions/automated-migrations/azure-devops-migration */
{ id:"ag2-gei-contenu", level:2, d:"src", dom:"Migration GitHub", type:"qcm",
  q:"Que transfère GitHub Enterprise Importer depuis Azure DevOps ?",
  choices:["Le code, les PR et les branch policies du dépôt","Le code, les pipelines et leurs secrets","Les work items, les wikis et les plans de test","Les feeds, les packages et les agents de build"],
  answer:0,
  explain:"<b>Réponse complète :</b> Les commits, les PR avec leur historique, leurs pièces jointes et leurs liens vers les work items, et les branch policies du dépôt. Pipelines et Boards ne suivent pas, mais peuvent rester branchés sur les dépôts GitHub." },
{ id:"ag2-gei-lfs", level:2, d:"src", dom:"Migration GitHub", type:"qcm",
  q:"Ton dépôt Azure Repos utilise Git LFS. Que deviennent ces fichiers avec GitHub Enterprise Importer ?",
  choices:["Ils ne sont pas copiés : il faut les pousser après","Ils sont copiés avec le reste de l'historique","Ils sont convertis en fichiers Git ordinaires","Ils bloquent la migration dès le premier essai"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le dépôt est migré, mais pas les objets LFS. On les pousse vers GitHub une fois la migration finie." },
{ id:"ag2-ado2gh", level:2, d:"src", dom:"Migration GitHub", type:"input",
  q:"Quelle extension de GitHub CLI pilote la migration de dépôts Azure DevOps vers GitHub ?",
  accept:["ado2gh","gh ado2gh","gh-ado2gh"],
  explain:"ado2gh. Elle fait l'inventaire (inventory-report) et génère un script de migration, avec une commande par dépôt (generate-script)." },
{ id:"ag2-importer-dryrun", level:2, d:"pipe", dom:"Migration GitHub", type:"input",
  q:"Avec GitHub Actions Importer, quelle commande convertit un pipeline en workflow sans ouvrir de PR ?",
  accept:["dry-run","dry run","gh actions-importer dry-run"],
  explain:"dry-run : elle écrit le YAML sur ta machine. L'ordre habituel est audit, forecast, dry-run, puis migrate, qui ouvre une PR." },
{ id:"ag2-importer-manuel", level:2, d:"pipe", dom:"Migration GitHub", type:"qcm",
  q:"Que dois-tu recréer toi-même après GitHub Actions Importer ?",
  choices:["Secrets, service connections et environments","Jobs, étapes de script et conditions","Variables, matrices et délais maximum","Déclencheurs sur push et filtres de chemin"],
  answer:0,
  explain:"<b>Réponse complète :</b> Les secrets, les connexions, les environments, les agents self-hosted et les approbations d'avant déploiement. Les gates et les approbations d'après déploiement ne sont pas pris en charge." },

/* --- GitHub Agentic Workflows et environnement de l'agent ---
   https://docs.github.com/en/copilot/how-tos/github-agentic-workflows/creating-github-agentic-workflows
   https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-environment */
{ id:"ag2-gaw-fichiers", level:2, d:"pipe", dom:"Agentic Workflows", type:"qcm",
  q:"Quels fichiers committer pour un GitHub Agentic Workflow ?",
  choices:["Le fichier .md et le fichier .lock.yml","Le fichier .md seul, Actions le compile","Le fichier .lock.yml seul, sans la source","Le fichier .md et un fichier .env"],
  answer:0,
  explain:"<b>Réponse complète :</b> Les deux, sur la branche par défaut. Le .md est la source que tu relis ; le .lock.yml, produit par gh aw compile, est ce qu'Actions exécute." },
{ id:"ag2-gaw-droits", level:2, d:"pipe", dom:"Agentic Workflows", type:"qcm",
  q:"Quels droits un Agentic Workflow a-t-il sur le dépôt, par défaut ?",
  choices:["La lecture seule","La lecture et l'écriture","Aucun accès au code","Ceux de son auteur"],
  answer:0,
  explain:"<b>Réponse complète :</b> La lecture seule. Les écritures passent par safe-outputs, dans un job séparé, pour que l'agent ne tienne jamais lui-même un jeton d'écriture." },
{ id:"ag2-gaw-ou-yaml", level:2, d:"pipe", dom:"Agentic Workflows", type:"qcm",
  q:"Dans quel cas garder un workflow YAML classique plutôt qu'un Agentic Workflow ?",
  choices:["Quand les étapes doivent être les mêmes à chaque fois","Quand il faut résumer l'activité de la semaine","Quand il faut trier des issues selon leur sens","Quand il faut expliquer un échec de CI"],
  answer:0,
  explain:"<b>Réponse complète :</b> Build, tests et déploiement doivent donner le même résultat à chaque fois : YAML. L'agent est utile quand il faut comprendre un texte ou un contexte." },
{ id:"ag2-gaw-cout", level:2, d:"pipe", dom:"Agentic Workflows", type:"qcm",
  q:"Que coûte l'exécution d'un Agentic Workflow ?",
  choices:["Des minutes Actions et l'usage du modèle","Des minutes Actions, le modèle est offert","L'usage du modèle, les minutes sont offertes","Un forfait mensuel pour chaque dépôt"],
  answer:0,
  explain:"<b>Réponse complète :</b> Les deux. L'usage du modèle se compte en AI Credits : un crédit vaut 0,01 dollar. Un déclencheur trop fréquent coûte donc deux fois." },
{ id:"ag2-setupsteps", level:2, d:"pipe", dom:"Agent cloud Copilot", type:"input",
  q:"Quel fichier de .github/workflows prépare l'environnement de l'agent cloud de Copilot (outils, dépendances) ?",
  accept:["copilot-setup-steps.yml","copilot setup steps"],
  explain:"copilot-setup-steps.yml, avec un seul job nommé copilot-setup-steps. Il sert aussi à choisir un runner plus gros, self-hosted ou Windows." },
{ id:"ag2-setupsteps-branche", level:2, d:"pipe", dom:"Agent cloud Copilot", type:"qcm",
  q:"L'agent cloud ignore ton fichier copilot-setup-steps.yml. Que vérifier d'abord ?",
  choices:["Le fichier est sur la branche par défaut","Le fichier contient au moins deux jobs","Le fichier porte le nom du dépôt","Le fichier a un déclencheur planifié"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il n'est pris en compte que sur la branche par défaut. Il doit contenir un seul job, au nom exact, et ne vaut que pour les sessions qui tournent sur GitHub Actions." },
/* https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit */
{ id:"ag2-limite-credits", level:2, d:"pipe", dom:"Copilot CLI", type:"qcm",
  q:"Tu lances Copilot CLI dans un script de CI. Comment plafonner sa dépense ?",
  choices:["Avec une limite de crédits IA par session","Avec une consigne de sobriété dans le prompt","Avec un runner qui a moins de mémoire","Avec un dépôt qui a moins de fichiers"],
  answer:0,
  explain:"<b>Réponse complète :</b> Avec l'option --max-ai-credits. En script, l'exécution s'arrête quand la limite est atteinte. C'est une limite souple : la réponse en cours se termine, donc le total peut dépasser un peu." },

/* --- Artefacts, qualité et gates ---
   https://learn.microsoft.com/en-us/training/modules/build-validate-pipelines-containers-artifacts-ai-assistance/5-govern-build-workers-runtime-agents-remediation */
{ id:"ag2-version-immuable", level:2, d:"pipe", dom:"Packages", type:"qcm",
  q:"La version 1.4.0 d'un package publié dans Azure Artifacts contient un bug. Que faire ?",
  choices:["Publier une version 1.4.1 corrigée","Remplacer le contenu de la 1.4.0","Supprimer la 1.4.0, puis la republier","Ramener la 1.4.0 dans la vue @local"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une version publiée ne se réutilise pas, même après suppression. Et une promotion vers une vue ne s'annule pas : on publie une nouvelle version, et les projets changent leur référence." },
/* https://docs.github.com/en/code-security/how-tos/maintain-quality-code/restrict-code-coverage */
{ id:"ag2-couverture", level:2, d:"pipe", dom:"Couverture de code", type:"qcm",
  q:"Sur GitHub, comment bloquer une PR qui fait trop baisser la couverture de tests ?",
  choices:["Avec la règle Restrict code coverage d'un ruleset","Avec la règle Require signed commits d'un ruleset","Avec une alerte Dependabot sur la branche","Avec un fichier CODEOWNERS pour les tests"],
  answer:0,
  explain:"<b>Réponse complète :</b> Cette règle, en préversion, fixe un minimum et une baisse maximale par rapport à la branche par défaut. Elle n'attend pas l'envoi des résultats : rends aussi obligatoire le contrôle qui les envoie." },
/* https://docs.github.com/en/code-security/concepts/code-quality/code-quality */
{ id:"ag2-codequality", level:2, d:"pipe", dom:"Qualité du code", type:"qcm",
  q:"Sur une PR, d'où viennent les remarques de GitHub Code Quality ?",
  choices:["De règles CodeQL","D'un modèle d'IA","Des relecteurs","Des tests de charge"],
  answer:0,
  explain:"<b>Réponse complète :</b> De règles CodeQL, qui donnent toujours le même résultat. Copilot propose seulement la correction. Pour une relecture par l'IA, il faut activer la revue de code Copilot, qui est un autre produit." },
/* https://learn.microsoft.com/en-us/training/modules/design-release-strategies-ai-assisted-deployment-pipelines/4-design-release-strategies-health-gates */
{ id:"ag2-gate-vide", level:2, d:"pipe", dom:"Gates", type:"qcm",
  q:"Un contrôle de santé n'a reçu aucune donnée. Comment le lire ?",
  choices:["Comme inconnu, donc on ne promeut pas","Comme réussi, car rien n'est en erreur","Comme réussi, si le précédent l'était","Comme échoué, donc on supprime la version"],
  answer:0,
  explain:"<b>Réponse complète :</b> Comme inconnu. L'absence d'erreur peut vouloir dire qu'il n'y a pas de trafic, ou que la télémétrie est en panne. Un bon contrôle exige un volume minimum et des données récentes." },

/* --- Sécurité des agents ---
   https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations
   https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/configure-secrets-and-variables */
{ id:"ag2-secrets-agents", level:2, d:"sec", dom:"Secrets GitHub", type:"input",
  q:"GitHub range les secrets par type : Actions, Codespaces, Dependabot. Quel type est réservé à l'agent cloud de Copilot ?",
  accept:["agents","agent","agents secrets","agent secrets"],
  explain:"Agents, au niveau du dépôt ou de l'organisation. L'agent les voit comme des variables d'environnement ; il ne lit pas les secrets de type Actions." },
{ id:"ag2-prefixe-mcp", level:2, d:"sec", dom:"Secrets GitHub", type:"input",
  q:"Par quel préfixe commencer le nom d'un secret pour que seuls les serveurs MCP de l'agent le reçoivent ?",
  accept:["COPILOT_MCP_","COPILOT_MCP"],
  explain:"COPILOT_MCP_. Le secret arrive au serveur MCP, mais pas dans l'environnement où l'agent lance ses commandes." },
{ id:"ag2-parefeu-limite", level:2, d:"sec", dom:"Sécurité des agents", type:"qcm",
  q:"Qu'est-ce que le pare-feu de l'agent cloud ne couvre PAS ?",
  choices:["Les serveurs MCP ajoutés au dépôt","Les commandes lancées dans son terminal","Les téléchargements de paquets qu'il lance","Les requêtes vers un site hors de sa liste"],
  answer:0,
  explain:"<b>Réponse complète :</b> Ni les serveurs MCP que tu ajoutes, ni les étapes de copilot-setup-steps. GitHub le dit : c'est une protection utile, pas une solution complète. Choisis donc bien tes serveurs MCP." },
{ id:"ag2-qui-declenche", level:2, d:"sec", dom:"Sécurité des agents", type:"qcm",
  q:"Qui peut faire travailler l'agent cloud de Copilot sur un dépôt ?",
  choices:["Les personnes qui ont le droit d'écriture","Toute personne qui commente une issue","Les administrateurs du dépôt seulement","Les membres de l'organisation, en lecture"],
  answer:0,
  explain:"<b>Réponse complète :</b> Seulement les personnes qui ont le droit d'écriture. Les commentaires des autres ne sont même pas transmis à l'agent, ce qui réduit le risque d'injection sur un dépôt public." },
{ id:"ag2-controles-agent", level:2, d:"sec", dom:"Sécurité des agents", type:"qcm",
  q:"Quels contrôles l'agent cloud lance-t-il sur son propre code, par défaut ?",
  choices:["CodeQL, secrets et nouvelles dépendances","Tests de charge, licences et couverture","Tests d'intrusion et analyse du réseau","Images de conteneurs et modèles Bicep"],
  answer:0,
  explain:"<b>Réponse complète :</b> CodeQL pour le code, le secret scanning, et la GitHub Advisory Database pour les dépendances ajoutées, plus une revue Copilot. Ces contrôles ne demandent pas de licence GitHub Advanced Security." },
/* https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/content-exclusion */
{ id:"ag2-exclusion", level:2, d:"sec", dom:"Gouvernance Copilot", type:"qcm",
  q:"Quel réglage demande à Copilot d'ignorer certains fichiers du dépôt ?",
  choices:["L'exclusion de contenu","Le fichier .gitignore","Le fichier CODEOWNERS","La push protection"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'exclusion de contenu, sur le dépôt, l'organisation ou l'entreprise. C'est un garde-fou, pas une barrière : elle ne remplace pas les droits d'accès, et un secret n'a rien à faire dans le dépôt." },
/* https://docs.github.com/en/code-security/concepts/secret-security/push-protection-and-the-github-mcp-server */
{ id:"ag2-push-mcp", level:2, d:"sec", dom:"Push protection", type:"qcm",
  q:"Un agent crée une issue avec le serveur MCP de GitHub, sur un dépôt public. Le texte contient une clé d'API. Que se passe-t-il ?",
  choices:["La push protection bloque l'action","L'issue est créée, puis une alerte part","L'issue est créée, avec la clé masquée","Le serveur MCP révoque la clé"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'action est bloquée tant que le secret est présent. Cette protection est active par défaut pour les dépôts publics, et pour les dépôts privés couverts par GitHub Advanced Security." },

/* --- Identités et scans ---
   https://learn.microsoft.com/en-us/azure/devops/pipelines/library/connect-to-azure
   https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-azure */
{ id:"ag2-idtoken", level:2, d:"sec", dom:"OIDC", type:"qcm",
  q:"Un job GitHub Actions a la permission id-token: write. Que peut-il faire dans Azure ?",
  choices:["Rien de plus : il peut seulement demander un jeton","Tout modifier dans l'abonnement relié au dépôt","Lire les ressources, sans pouvoir les modifier","Créer des identités, sans pouvoir les supprimer"],
  answer:0,
  explain:"<b>Réponse complète :</b> Cette permission permet de demander un jeton OIDC, rien d'autre. Les droits dans Azure viennent de la confiance configurée dans Entra et des rôles Azure donnés à l'identité." },
{ id:"ag2-emetteur", level:2, d:"sec", dom:"Service connections", type:"qcm",
  q:"Quel émetteur de jetons les nouvelles service connections fédérées d'Azure Pipelines utilisent-elles ?",
  choices:["Celui de Microsoft Entra","Celui d'Azure DevOps","Celui de GitHub Actions","Celui d'Azure Key Vault"],
  answer:0,
  explain:"<b>Réponse complète :</b> Microsoft Entra, par défaut. L'ancien émetteur d'Azure DevOps (vstoken.dev.azure.com) s'arrête le 1er juillet 2027 : les connexions qui l'utilisent encore sont à convertir." },
/* https://learn.microsoft.com/en-us/azure/devops/integrate/get-started/authentication/service-principal-managed-identity */
{ id:"ag2-sp-hors-azure", level:2, d:"sec", dom:"Identités", type:"qcm",
  q:"Un outil hébergé hors d'Azure appelle Azure DevOps chaque nuit, sans utilisateur. Quelle identité lui donner ?",
  choices:["Un service principal, avec fédération ou certificat","Une identité managée, affectée par le système","Un PAT à droits complets, créé par un administrateur","Un compte utilisateur dédié, avec mot de passe"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un service principal. L'identité managée convient aux charges hébergées dans Azure. Le PAT est lié à une personne et dure longtemps : Microsoft conseille plutôt les jetons Entra, courts." },
/* https://learn.microsoft.com/en-us/azure/devops/repos/security/configure-github-advanced-security-features */
{ id:"ag2-ghazdo", level:2, d:"sec", dom:"GHAS pour Azure DevOps", type:"qcm",
  q:"GitHub Advanced Security for Azure DevOps se prend aussi en deux produits séparés. Lesquels ?",
  choices:["Secret Protection et Code Security","Secret Protection et Load Testing","Code Security et Defender for Cloud","Code Quality et Dependabot"],
  answer:0,
  explain:"<b>Réponse complète :</b> Secret Protection couvre la push protection et les alertes de secrets ; Code Security couvre les dépendances et CodeQL. Les deux se règlent par organisation, projet ou dépôt, et seulement pour Azure DevOps Services." },
/* https://learn.microsoft.com/en-us/azure/defender-for-cloud/quickstart-onboard-github */
{ id:"ag2-defender-role", level:2, d:"sec", dom:"Defender for Cloud", type:"qcm",
  q:"Quel rôle GitHub faut-il pour relier une organisation à Microsoft Defender for Cloud ?",
  choices:["Propriétaire de l'organisation","Mainteneur d'un des dépôts","Gestionnaire de la facturation","Collaborateur externe"],
  answer:0,
  explain:"<b>Réponse complète :</b> Organization Owner côté GitHub, et Contributor sur l'abonnement Azure pour créer le connecteur. La connexion se fait dans Environment settings, puis Add environment." },

/* --- Azure SRE Agent ---
   https://learn.microsoft.com/en-us/azure/sre-agent/run-modes
   https://learn.microsoft.com/en-us/azure/sre-agent/permissions
   https://learn.microsoft.com/en-us/azure/sre-agent/incident-platforms */
{ id:"ag2-sre-review", level:2, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"En mode Review, que fait Azure SRE Agent avant de redémarrer une App Service ?",
  choices:["Il demande un accord","Il prévient par e-mail","Il attend une heure","Il crée un work item"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il présente l'action et attend Approve ou Deny. Attention : ce mode ne porte que sur les actions d'infrastructure Azure. Un e-mail ou un message Teams part sans accord, sauf si tu ajoutes un hook ou une règle d'accès aux outils." },
{ id:"ag2-sre-plan-mode", level:2, d:"mon", dom:"Azure SRE Agent", type:"input",
  q:"Dans quel mode d'exécution un nouveau plan de réponse aux incidents d'Azure SRE Agent démarre-t-il, par défaut ?",
  accept:["autonomous","autonome","mode autonome"],
  explain:"Autonomous, alors que le réglage général de l'agent est Review par défaut. Le mode du plan l'emporte : vérifie-le avant de brancher la production." },
{ id:"ag2-sre-approbateur", level:2, d:"mon", dom:"Azure SRE Agent", type:"input",
  q:"Quel rôle faut-il pour approuver les actions proposées par Azure SRE Agent ?",
  accept:["sre agent administrator","sre agent admin"],
  explain:"SRE Agent Administrator. Ce même rôle permet de prêter ses droits à l'agent pour une action, avec un compte professionnel ou scolaire." },
{ id:"ag2-sre-identite", level:2, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"Avec quelle identité Azure SRE Agent accède-t-il à tes ressources ?",
  choices:["Une identité managée affectée par l'utilisateur","Un service principal avec un secret à renouveler","Le compte de la personne qui a créé l'agent","Une clé d'API stockée dans Azure Key Vault"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une identité managée affectée par l'utilisateur, créée avec l'agent. Tu lui donnes des rôles Azure, par groupe de ressources. Sans groupe associé, elle n'a aucun droit." },
{ id:"ag2-sre-reader", level:2, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"Azure SRE Agent a le niveau de droits Reader. Que se passe-t-il s'il doit agir ?",
  choices:["Il demande un accès temporaire à un administrateur","Il passe tout seul au niveau Privileged","Il agit, puis note l'action dans le journal","Il abandonne l'incident sans rien proposer"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il demande à un administrateur de lui prêter ses droits, pour cette action seulement (on-behalf-of). C'est vrai dans les deux modes : le mode décide s'il demande un accord, les droits décident s'il peut agir." },
{ id:"ag2-sre-plateforme", level:2, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"Combien de plateformes d'incidents peux-tu relier en même temps à un Azure SRE Agent ?",
  choices:["Une seule","Deux","Trois","Autant que tu veux"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une seule : Azure Monitor, PagerDuty ou ServiceNow. En choisir une autre déconnecte la première. Azure Monitor ne demande aucun identifiant." },
{ id:"ag2-sre-cout", level:2, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"Ton Azure SRE Agent n'a rien fait ce mois-ci. Que paies-tu ?",
  choices:["Une part fixe, tant que l'agent existe","Rien, seul le travail est facturé","Un forfait par ressource surveillée","Un minimum de dix incidents"],
  answer:0,
  explain:"<b>Réponse complète :</b> La part fixe (always-on) court de la création à la suppression. La part variable dépend des jetons consommés. Pour arrêter de payer, il faut donc supprimer l'agent." },

/* --- Azure Copilot Observability Agent ---
   https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-overview
   https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-autonomous-operations */
{ id:"ag2-obs-ressource", level:2, d:"mon", dom:"Observability Agent", type:"qcm",
  q:"Quand faut-il créer une ressource Observability Agent ?",
  choices:["Pour les opérations autonomes","Pour une question en langage naturel","Pour une enquête approfondie","Pour enregistrer une enquête"],
  answer:0,
  explain:"<b>Réponse complète :</b> Seulement pour les opérations autonomes, en préversion. Le chat et les enquêtes à la demande marchent sans rien créer, avec les droits de la personne connectée." },
{ id:"ag2-obs-issues", level:2, d:"mon", dom:"Observability Agent", type:"qcm",
  q:"Que produisent les opérations autonomes de l'Observability Agent ?",
  choices:["Des issues Azure Monitor, qui regroupent les alertes","Des redémarrages, quand une ressource ne répond plus","Des PR GitHub, avec le correctif de l'application","Des règles d'alerte, créées selon le trafic"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il regroupe les alertes liées dans une issue Azure Monitor, explique pourquoi, et lance une enquête. L'équipe d'astreinte part d'une courte liste ; la décision et l'action restent à elle." },

/* --- Suivre les agents ---
   https://docs.github.com/en/copilot/reference/enterprise-administrators/agentic-audit-log-events
   https://learn.microsoft.com/en-us/azure/azure-monitor/app/agents-view */
{ id:"ag2-audit-filtre", level:2, d:"mon", dom:"Logs des agents", type:"input",
  q:"Quel filtre du journal d'audit GitHub affiche l'activité des agents Copilot ?",
  accept:["actor:Copilot"],
  explain:"actor:Copilot, sur les 180 derniers jours. Le champ user donne la personne à l'origine de l'action." },
{ id:"ag2-audit-session", level:2, d:"mon", dom:"Logs des agents", type:"input",
  q:"Dans le journal d'audit GitHub, quel champ relie un événement à la session de l'agent ?",
  accept:["agent_session_id"],
  explain:"agent_session_id. Dans Git, le message de chaque commit de l'agent contient aussi un lien vers le journal de la session." },
{ id:"ag2-vue-agents", level:2, d:"mon", dom:"Application Insights", type:"qcm",
  q:"Où suivre les jetons, les outils et les erreurs de tes agents IA dans Azure ?",
  choices:["Dans la vue Agents d'Application Insights","Dans VM Insights, onglet Performance","Dans le journal d'activité de l'abonnement","Dans Container Insights, onglet Nodes"],
  answer:0,
  explain:"<b>Réponse complète :</b> La vue Agents réunit les agents de Microsoft Foundry, de Copilot Studio et d'autres sources, à partir de traces OpenTelemetry. On y trie les exécutions par jetons consommés ou par erreur." },
/* https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/manage-agents/monitor-agentic-activity */
{ id:"ag2-otel-prompts", level:2, d:"mon", dom:"Logs des agents", type:"qcm",
  q:"Tu exportes la télémétrie OpenTelemetry des clients Copilot. Les prompts sont-ils envoyés ?",
  choices:["Non, sauf si tu actives leur capture","Non, ils sont toujours impossibles à lire","Oui, toujours, avec les réponses","Oui, mais seulement en cas d'erreur"],
  answer:0,
  explain:"<b>Réponse complète :</b> Chaque type de capture est désactivé par défaut : identité, prompts, réponses, outils. N'active que le nécessaire, car un prompt peut contenir du code ou des données privées." },
`;

const niveau3 = String.raw`
/* ================= AGENTS — NIVEAU 3 : SCÉNARIOS ================= */

/* --- Processus et cadre des agents ---
   https://learn.microsoft.com/en-us/training/modules/transition-traditional-ops-agent-automation/5-design-multi-agent-workflows */
{ id:"ag3-boucle", level:3, d:"proc", dom:"Boucles d'agents", type:"qcm",
  q:"Un agent relance la même commande en échec depuis une heure. Que mettre en place ?",
  choices:["Une limite d'essais et de budget, imposée par l'outil","Une consigne de prudence, ajoutée dans le prompt","Un modèle plus puissant, sans limite de durée","Un deuxième agent, chargé de la même tâche"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un nombre d'essais, une durée et un budget, appliqués par l'outil qui lance l'agent. Écrite dans le prompt, la limite n'est qu'un conseil. Passé la limite, l'agent s'arrête et rend la main." },
{ id:"ag3-decoupage", level:3, d:"proc", dom:"Multi-agents", type:"qcm",
  q:"Un seul agent écrit le Bicep, déploie et rédige la doc. Quand le déploiement échoue, il recommence tout. Que changer ?",
  choices:["Un agent par étape, avec des fichiers échangés","Un agent unique, avec un prompt plus long","Un agent par personne, sans échange entre eux","Un agent de secours, lancé à chaque échec"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un agent par responsabilité, et un chef d'orchestre qui vérifie le fichier produit à chaque étape. On ne relance que l'étape en échec, et seul l'agent de déploiement a accès au terminal." },
{ id:"ag3-contrat", level:3, d:"proc", dom:"Multi-agents", type:"qcm",
  q:"L'agent de déploiement reçoit un plan écrit pour un autre environnement. Que doit-il faire ?",
  choices:["Le refuser et signaler le problème","L'adapter au bon environnement","Le déployer, puis prévenir l'équipe","Demander à l'agent suivant de trancher"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le refuser. Un plan absent, périmé ou qui ne correspond pas à la cible ne se répare pas en devinant. L'accord donné pour un plan ne vaut pas pour un autre." },
/* https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server */
{ id:"ag3-mcp-lecture", level:3, d:"proc", dom:"MCP", type:"qcm",
  q:"L'équipe veut interroger ses sprints avec un assistant, sans risque de modification. Comment régler le serveur MCP d'Azure DevOps ?",
  choices:["Lecture seule, avec les toolsets work et wit","Lecture seule, avec tous les toolsets ouverts","Écriture permise, avec une consigne de prudence","Écriture permise, avec le seul toolset wit"],
  answer:0,
  explain:"<b>Réponse complète :</b> X-MCP-Readonly à true, et les seuls toolsets utiles : work pour les itérations, wit pour les work items. Ouvrir tous les outils en lecture exposerait aussi du code et des logs sans rapport." },
/* https://learn.microsoft.com/en-us/training/modules/manage-azure-boards-using-github-copilot/6-refine-work-items-for-agent-delegation */
{ id:"ag3-taille", level:3, d:"proc", dom:"Azure Boards", type:"qcm",
  q:"Un work item demande de refaire tout le module de paiement. Tu veux le confier à Copilot. Par où commencer ?",
  choices:["Le découper en tâches d'une seule PR","Le confier tel quel, puis corriger","Le confier à trois agents en même temps","Le réécrire sous forme de code"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une tâche confiée à un agent doit tenir dans une PR que l'on peut relire, avec des critères clairs. Une grosse PR mélange les sujets et casse la traçabilité avec le work item." },
/* https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions */
{ id:"ag3-consigne-ignoree", level:3, d:"proc", dom:"Instructions", type:"qcm",
  q:"Les instructions du dépôt interdisent de toucher au dossier infra. Un agent l'a pourtant modifié. Que faire ?",
  choices:["Ajouter un vrai contrôle : hook ou règle de branche","Écrire la consigne en majuscules dans le fichier","Répéter la consigne au début de chaque prompt","Changer de modèle jusqu'à ce qu'il obéisse"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une instruction guide le modèle, sans garantie. Un hook preToolUse refuse la modification, et un CODEOWNERS avec revue obligatoire bloque la fusion : ces deux contrôles ne dépendent pas du modèle." },
/* https://learn.microsoft.com/en-us/training/modules/design-observability-feedback-agentic-devops/3-design-dashboards-actionable-alerts-agentic-devops */
{ id:"ag3-mesure", level:3, d:"proc", dom:"Métriques", type:"qcm",
  q:"La direction demande si les agents aident vraiment les équipes. Que mesurer ?",
  choices:["Les propositions acceptées et les reprises","Les lignes de code écrites par les agents","Les prompts envoyés par chaque personne","Les licences Copilot attribuées ce mois-ci"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le résultat, pas le volume : propositions acceptées, temps de relecture et de reprise, échecs, coût des essais ratés compris. Compare à du travail sans agent de même difficulté, et garde les métriques DORA à côté." },
/* https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/autopilot */
{ id:"ag3-autopilot", level:3, d:"proc", dom:"Boucles d'agents", type:"qcm",
  q:"Quelle tâche se prête le mieux au mode Autopilot de Copilot CLI ?",
  choices:["Corriger un test qui échoue à chaque fois","Choisir l'architecture d'un nouveau service","Explorer un bug que personne ne sait décrire","Décider des priorités du prochain sprint"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une tâche au résultat clair, que l'agent peut vérifier seul : il modifie, lance le test, recommence. Pour un sujet flou, reste en mode interactif ou passe d'abord par un plan." },

/* --- Contrôle de source ---
   https://learn.microsoft.com/en-us/training/modules/manage-source-control-code-review-github-copilot/ */
{ id:"ag3-deux-agents", level:3, d:"src", dom:"Git Worktree", type:"qcm",
  q:"Deux agents travaillent en même temps sur ton poste, dans le même dossier, et s'écrasent leurs fichiers. Que faire ?",
  choices:["Un worktree et une branche par agent","Une branche commune, mise à jour souvent","Un seul dossier, avec des commits plus courts","Un fork du dépôt pour chaque fichier"],
  answer:0,
  explain:"<b>Réponse complète :</b> Chaque agent a son dossier et sa branche, avec des tâches qui ne touchent pas les mêmes fichiers. Le travail avance en parallèle, mais la fusion se fait l'une après l'autre." },
{ id:"ag3-deux-pr", level:3, d:"src", dom:"Pull requests", type:"qcm",
  q:"Deux PR d'agents sont vertes, chacune de son côté. La première vient d'être fusionnée. Que faire de la seconde ?",
  choices:["La mettre à jour et relancer ses tests","La fusionner aussitôt, puisqu'elle est verte","La fermer et recommencer la tâche","La fusionner, puis tester en production"],
  answer:0,
  explain:"<b>Réponse complète :</b> Deux changements corrects séparément peuvent se contredire une fois réunis. On remet la branche à jour avec main et on relance les contrôles concernés." },
{ id:"ag3-workflow-modifie", level:3, d:"src", dom:"PR Copilot", type:"qcm",
  q:"Une PR de Copilot modifie aussi .github/workflows/deploy.yml. Que fais-tu avant de lancer les workflows ?",
  choices:["Je relis ce fichier en priorité","Je lance tout, les tests trancheront","Je fusionne, puis je relis le fichier","Je donne plus de droits au workflow"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un workflow modifié peut lire des secrets ou écrire dans le dépôt dès qu'il tourne. C'est la raison du bouton « Approve and run workflows » : on relit, puis on autorise." },
/* https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review */
{ id:"ag3-auto-approbation", level:3, d:"src", dom:"Revue Copilot", type:"qcm",
  q:"Sur GitHub, tu veux que l'approbation de Copilot suffise pour les PR de documentation, et seulement celles-là. Comment ?",
  choices:["Compter son approbation, limitée aux chemins docs","Retirer l'approbation obligatoire sur tout le dépôt","Ajouter Copilot aux administrateurs du dépôt","Confier le dossier docs à un fork sans règle"],
  answer:0,
  explain:"<b>Réponse complète :</b> Les réglages Auto-approval laissent Copilot approuver et compter dans les approbations exigées, avec des filtres de chemins comme docs/**. Le filtre ne vaut que si tous les fichiers de la PR correspondent." },
/* https://docs.github.com/en/migrations/using-github-enterprise-importer/ado/ */
{ id:"ag3-organisation", level:3, d:"src", dom:"Migration GitHub", type:"qcm",
  q:"Ton organisation Azure DevOps compte 40 projets d'équipe. Comment la reproduire sur GitHub ?",
  choices:["Une organisation, avec des équipes pour les accès","Quarante organisations, une pour chaque projet","Un seul dépôt, avec un dossier pour chaque projet","Quarante comptes entreprise, reliés entre eux"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une organisation Azure DevOps devient une organisation GitHub. Le projet d'équipe n'existe pas sur GitHub : on regroupe les accès avec des équipes, pas avec une organisation par projet." },
{ id:"ag3-gel", level:3, d:"src", dom:"Migration GitHub", type:"qcm",
  q:"Pendant la migration d'un dépôt avec GitHub Enterprise Importer, l'équipe continue de pousser du code. Quel est le risque ?",
  choices:["Ces changements ne seront pas migrés","Ces changements seront migrés deux fois","La migration repartira de zéro","L'ancien dépôt sera supprimé"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'outil ne reprend pas les différences arrivées en cours de route. On fait un essai à blanc, puis on gèle le dépôt pendant la vraie migration." },
{ id:"ag3-ado-server", level:3, d:"src", dom:"Migration GitHub", type:"qcm",
  q:"Tes dépôts sont sur Azure DevOps Server, dans tes locaux. Comment utiliser GitHub Enterprise Importer ?",
  choices:["Passer d'abord par Azure DevOps Services","Ouvrir le serveur à Internet pendant une nuit","Installer l'outil sur le serveur lui-même","Convertir les dépôts au format TFVC"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'outil lit seulement Azure DevOps dans le cloud. Il faut donc migrer de Server vers Services, puis de Services vers GitHub." },

/* --- Pipelines et agents ---
   https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-github-agentic-workflows
   https://docs.github.com/en/copilot/how-tos/github-agentic-workflows/creating-github-agentic-workflows */
{ id:"ag3-gaw-echec", level:3, d:"pipe", dom:"Agentic Workflows", type:"qcm",
  q:"Tu veux qu'un agent explique chaque échec de CI dans un commentaire de PR, sans lui donner de droit d'écriture. Que créer ?",
  choices:["Un Agentic Workflow, avec add-comment en safe output","Un Agentic Workflow, avec la permission contents: write","Un workflow YAML, avec le PAT d'un administrateur","Un runner self-hosted, avec une clé de déploiement"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'agent lit les logs en lecture seule et propose un commentaire. Le commentaire est vérifié, puis publié par un job à part, car add-comment figure dans safe-outputs." },
{ id:"ag3-gaw-recompiler", level:3, d:"pipe", dom:"Agentic Workflows", type:"qcm",
  q:"Tu as changé le déclencheur dans l'en-tête d'un Agentic Workflow, mais il se lance toujours comme avant. Pourquoi ?",
  choices:["Le fichier .lock.yml n'a pas été recompilé","Le fichier .md a été commité sans tag","Le moteur d'IA garde l'ancien prompt","Le dépôt limite les workflows à un par jour"],
  answer:0,
  explain:"<b>Réponse complète :</b> Actions exécute le .lock.yml, pas le .md. Après un changement d'en-tête, lance gh aw compile, puis commite les deux fichiers." },
/* https://learn.microsoft.com/en-us/training/modules/build-validate-pipelines-containers-artifacts-ai-assistance/ */
{ id:"ag3-build-isole", level:3, d:"pipe", dom:"Runners", type:"qcm",
  q:"Un agent propose de changer une dépendance. Où lancer le build qui vérifie cette proposition ?",
  choices:["Sur un runner isolé, sans droit de publication","Sur le runner de production, pour tester en vrai","Sur le runner qui publie, pour gagner du temps","Sur le poste du développeur, avec ses accès"],
  answer:0,
  explain:"<b>Réponse complète :</b> Restaurer un paquet peut exécuter du code inconnu. Tant que la proposition n'est pas relue, elle reste loin des identifiants de publication et des runners privilégiés." },
{ id:"ag3-image-base", level:3, d:"pipe", dom:"Conteneurs", type:"qcm",
  q:"Le scan trouve une faille dans un composant système de l'image. L'agent propose de mettre à jour un package de l'application. Ton avis ?",
  choices:["Mauvaise cible : il faut changer l'image de base","Bonne idée : toute mise à jour réduit le risque","Bonne idée, si les tests unitaires passent","Inutile : une faille système ne compte pas"],
  answer:0,
  explain:"<b>Réponse complète :</b> La faille vient de l'image de base. On choisit une version corrigée, on reconstruit, on rescanne, et on note le nouveau digest. Changer le tag d'une ancienne image ne corrige rien." },
{ id:"ag3-test-desactive", level:3, d:"pipe", dom:"Quality gates", type:"qcm",
  q:"Pour rendre la CI verte, un agent a désactivé un test. Comment éviter que cela se reproduise ?",
  choices:["Exiger l'accord des responsables sur tests et workflows","Interdire aux agents de lire les résultats de la CI","Relancer la CI jusqu'à ce qu'elle passe au vert","Supprimer les tests que les agents désactivent"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un changement ne doit pas pouvoir retirer le contrôle qui le refuserait. CODEOWNERS sur les tests et les workflows, avec revue obligatoire, rend ce retrait visible et le bloque." },
{ id:"ag3-tests-ia", level:3, d:"pipe", dom:"Tests", type:"qcm",
  q:"Copilot a écrit des tests, et la couverture passe de 60 à 85 %. Que vérifier avant de s'y fier ?",
  choices:["Qu'un code faux fait bien échouer ces tests","Que les tests durent moins d'une minute","Que chaque fichier a au moins un test","Que les tests suivent le style du dépôt"],
  answer:0,
  explain:"<b>Réponse complète :</b> La couverture dit que le code est exécuté, pas qu'il est vérifié. Un test qui recopie la logique du code, ou qui contrôle seulement qu'il y a un résultat, passe même si le code est faux." },
/* https://learn.microsoft.com/en-us/training/modules/design-release-strategies-ai-assisted-deployment-pipelines/ */
{ id:"ag3-peu-trafic", level:3, d:"pipe", dom:"Déploiement progressif", type:"qcm",
  q:"Canary en cours : aucune erreur sur 12 requêtes. La règle demande 1 000 requêtes et deux heures de mesure. Que décider ?",
  choices:["Attendre : il n'y a pas assez de trafic pour juger","Passer à 100 % : le taux d'erreur est de zéro","Revenir en arrière : la version n'attire personne","Passer à 50 % : la moitié de la règle suffit"],
  answer:0,
  explain:"<b>Réponse complète :</b> Zéro erreur sur douze requêtes ne prouve rien. Une règle de promotion fixe à l'avance la durée, le volume, les seuils, et ce que l'on fait quand les données manquent." },
{ id:"ag3-env-canary", level:3, d:"pipe", dom:"Déploiement progressif", type:"qcm",
  q:"L'équipe déploie en dev, en staging, puis en production pour tout le monde. Elle dit faire du canary. Est-ce vrai ?",
  choices:["Non, il manque une part de trafic mesurée","Non, il manque un quatrième environnement","Oui, staging joue le rôle du canary","Oui, si chaque étape a une approbation"],
  answer:0,
  explain:"<b>Réponse complète :</b> Passer d'un environnement à l'autre n'expose personne progressivement. Un canary envoie une petite part du vrai trafic vers la nouvelle version, et compare ses mesures à la version en place." },
{ id:"ag3-flag-donnees", level:3, d:"pipe", dom:"Feature flags", type:"qcm",
  q:"Un incident est stoppé en coupant un feature flag, mais des données restent fausses. Pourquoi ?",
  choices:["Couper un flag n'annule pas les écritures déjà faites","Couper un flag demande de redéployer l'application","Le flag ne coupe que la moitié des utilisateurs","Le flag garde les anciennes données en cache"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le flag arrête le nouveau comportement, rien de plus. Les données écrites et les migrations de base demandent leur propre plan de reprise, à prévoir avant d'activer le flag." },
{ id:"ag3-decision", level:3, d:"pipe", dom:"Release gates", type:"qcm",
  q:"Un agent relié par MCP prépare la mise en production : bugs ouverts, tests, alertes. Qui décide ?",
  choices:["Un approbateur, à partir des preuves réunies","L'agent, s'il ne trouve aucun bug ouvert","Le pipeline, dès que l'agent a répondu","Le développeur qui a écrit le changement"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'agent gagne du temps en réunissant les preuves. L'accord reste donné par une personne habilitée, sur l'environment protégé, et il ne vaut que pour cette version et cette cible." },
/* https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-the-firewall */
{ id:"ag3-registre-prive", level:3, d:"pipe", dom:"Agent cloud Copilot", type:"qcm",
  q:"Les tests de l'agent cloud de Copilot échouent : il ne joint pas ton registre de paquets privé. Que faire ?",
  choices:["Autoriser l'adresse et donner un secret de type Agents","Désactiver le pare-feu et donner un secret de type Actions","Écrire le jeton dans copilot-instructions.md","Copier les paquets privés dans le dépôt"],
  answer:0,
  explain:"<b>Réponse complète :</b> Deux réglages : ajouter l'adresse du registre à la liste du pare-feu, et créer un secret de type Agents. L'adresse bloquée apparaît dans un avertissement de la PR. Couper tout le pare-feu ouvrirait bien plus que nécessaire." },

/* --- Sécurité ---
   https://learn.microsoft.com/en-us/azure/devops/mcp-server/mcp-server-overview */
{ id:"ag3-injection-wiki", level:3, d:"sec", dom:"Sécurité des agents", type:"qcm",
  q:"Un assistant relié au wiki a suivi une consigne cachée dans une page. Quelle mesure réduit le plus le risque ?",
  choices:["Lecture seule, peu d'outils, accord avant d'écrire","Un avertissement dans la description de l'outil","Un modèle plus récent, avec les mêmes accès","Un wiki plus court, relu une fois par an"],
  answer:0,
  explain:"<b>Réponse complète :</b> On ne peut pas garantir que le modèle ignorera la consigne. On réduit donc ce qu'il peut faire : lecture seule, outils limités, scopes étroits, et aucun accord automatique." },
{ id:"ag3-scope", level:3, d:"sec", dom:"MCP", type:"qcm",
  q:"Une application a les scopes wit.read et Ado.Mcp.Tools sur le serveur MCP d'Azure DevOps. Que peut-elle faire ?",
  choices:["Utiliser tous les outils, selon les droits de l'utilisateur","Lire les work items, et rien d'autre dans l'organisation","Utiliser tous les outils, sans aucune limite de droits","Rien du tout, car les deux scopes se contredisent"],
  answer:0,
  explain:"<b>Réponse complète :</b> Ado.Mcp.Tools est un ancien scope qui ouvre tous les outils et l'emporte sur les scopes fins. Pour limiter l'application, il faut le retirer. Les droits de l'utilisateur restent, eux, la limite finale." },
/* https://docs.github.com/en/copilot/concepts/enterprise/mcp-management */
{ id:"ag3-liste-mcp", level:3, d:"sec", dom:"Gouvernance Copilot", type:"qcm",
  q:"L'entreprise veut limiter les serveurs MCP à une liste approuvée, que personne ne peut contourner. Quelle méthode GitHub conseille-t-il ?",
  choices:["Le fichier managed-settings.json de l'entreprise","Une consigne dans chaque copilot-instructions.md","Un fichier mcp.json commité dans chaque dépôt","Un message aux équipes, avec la liste à jour"],
  answer:0,
  explain:"<b>Réponse complète :</b> managed-settings.json, car l'utilisateur ne peut pas changer ces réglages. Un registre MCP privé existe aussi, en préversion, mais il est moins strict." },
/* https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills */
{ id:"ag3-skill-shell", level:3, d:"sec", dom:"Skills", type:"qcm",
  q:"Un skill trouvé en ligne contient allowed-tools: shell. Que faire avant de l'installer ?",
  choices:["Relire ses consignes et ses scripts","Vérifier qu'il a beaucoup d'étoiles","L'installer, le pare-feu suffira","Renommer le fichier SKILL.md"],
  answer:0,
  explain:"<b>Réponse complète :</b> Cette ligne supprime la demande de confirmation avant chaque commande du terminal. On ne la garde que pour un skill relu en entier et dont on connaît la source." },
/* https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers */
{ id:"ag3-mcp-sans-accord", level:3, d:"sec", dom:"MCP", type:"qcm",
  q:"Tu ajoutes un serveur MCP dans les réglages d'un dépôt, pour l'agent cloud de Copilot. Que dois-tu savoir ?",
  choices:["L'agent utilisera ses outils sans te demander","L'agent te demandera un accord à chaque appel","L'agent ne pourra appeler que ses outils de lecture","L'agent attendra la validation de GitHub"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une fois le serveur en place, l'agent appelle ses outils seul. N'expose que des outils de lecture, ou une courte liste, et donne au serveur un jeton à droits réduits." },
/* https://learn.microsoft.com/en-us/training/modules/optimize-azure-reliability-with-sre-agent/7-governance */
{ id:"ag3-moindre", level:3, d:"sec", dom:"Identités", type:"qcm",
  q:"Un agent de diagnostic a le rôle Contributor sur tout l'abonnement. Que proposes-tu ?",
  choices:["Des rôles de lecture, sur les groupes de ressources utiles","Le rôle Contributor, mais avec un accord chaque matin","Le rôle Owner, pour lui éviter des erreurs de droits","Un deuxième agent, qui surveille le premier"],
  answer:0,
  explain:"<b>Réponse complète :</b> Reader, Monitoring Reader et Log Analytics Reader suffisent pour un diagnostic. On ajoute ensuite des droits d'écriture précis, si besoin, et on les revoit régulièrement, comme pour une personne." },
/* https://docs.github.com/en/actions/reference/security/oidc */
{ id:"ag3-sujet-oidc", level:3, d:"sec", dom:"OIDC", type:"qcm",
  q:"Ton workflow se connecte à Azure par OIDC depuis main. Tu ajoutes environment: production au job, et la connexion échoue. Pourquoi ?",
  choices:["Le sujet du jeton a changé","Le jeton dure trop peu de temps","L'environment bloque Internet","La permission id-token est retirée"],
  answer:0,
  explain:"<b>Réponse complète :</b> Avec un environment, le sujet du jeton devient repo:ORG/DEPOT:environment:production, au lieu de la branche. Il faut une identité fédérée qui attend ce sujet-là." },
/* https://docs.github.com/en/code-security/tutorials/manage-security-alerts/reviewing-agentic-autofix-pull-requests */
{ id:"ag3-autofix", level:3, d:"sec", dom:"Code scanning", type:"qcm",
  q:"Copilot corrige une alerte trouvée par une requête CodeQL écrite par ton équipe. Sa validation suffit-elle ?",
  choices:["Non, il ne vérifie pas les requêtes maison","Non, il ne sait corriger que les secrets","Oui, il relance toutes les requêtes du dépôt","Oui, si la PR a été créée depuis l'alerte"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il revérifie avec la suite de requêtes standard. Une alerte venue d'une requête maison, de la suite security-extended ou d'un autre outil est à confirmer toi-même, en relançant l'outil d'origine." },

/* --- Supervision et SRE ---
   https://learn.microsoft.com/en-us/azure/sre-agent/run-modes
   https://learn.microsoft.com/en-us/azure/sre-agent/incident-platforms */
{ id:"ag3-sre-debut", level:3, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"Tu branches Azure SRE Agent sur la production pour la première fois. Quel réglage choisir ?",
  choices:["Droits Reader et mode Review","Droits Reader et mode Autonomous","Droits Privileged et mode Review","Droits Privileged et mode Autonomous"],
  answer:0,
  explain:"<b>Réponse complète :</b> Lecture et accord obligatoire. Microsoft conseille d'observer ses propositions pendant deux à quatre semaines, puis de passer en autonome les seuls cas que tu approuves toujours." },
{ id:"ag3-sre-surprise", level:3, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"Ton agent SRE est réglé sur Review. Une alerte Sev1 a pourtant été corrigée sans accord. Pourquoi ?",
  choices:["Le plan de réponse est en mode Autonomous","Le mode Review ne dure que trente jours","Les alertes Sev1 passent outre les modes","L'agent avait le niveau de droits Reader"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le mode se règle par plan de réponse et par tâche planifiée, et vaut Autonomous par défaut. Le réglage général ne sert que si rien n'est précisé. Le plan de démarrage rapide est lui aussi autonome." },
{ id:"ag3-sre-double", level:3, d:"mon", dom:"Azure SRE Agent", type:"qcm",
  q:"Depuis que tu as créé ton plan de réponse, chaque incident est traité deux fois par Azure SRE Agent. Que vérifier ?",
  choices:["Le plan de démarrage rapide, toujours actif","Le nombre de régions où l'agent est déployé","Le niveau de gravité des alertes reçues","Le fournisseur du modèle choisi pour l'agent"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le plan quickstart_handler tourne à côté du tien et prend les mêmes incidents. Supprime-le dans Triggers &amp; response plans." },
{ id:"ag3-obs-ou-sre", level:3, d:"mon", dom:"Observability Agent", type:"qcm",
  q:"L'astreinte reçoit 200 alertes par nuit. Elle veut des incidents regroupés et expliqués, sans qu'aucun agent n'agisse. Que choisir ?",
  choices:["Observability Agent, en opérations autonomes","SRE Agent, avec des plans en mode Autonomous","Une règle d'alerte de plus, sur le nombre d'alertes","Un workbook, ouvert par l'astreinte chaque matin"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'Observability Agent regroupe les alertes en issues Azure Monitor et enquête, mais ne modifie jamais une ressource. SRE Agent est le bon choix quand on veut aussi une action." },
/* https://learn.microsoft.com/en-us/training/modules/design-observability-feedback-agentic-devops/4-verify-natural-language-kql-analysis */
{ id:"ag3-kql-zero", level:3, d:"mon", dom:"KQL", type:"qcm",
  q:"Copilot t'écrit une requête KQL qui renvoie zéro erreur. Que vérifier avant d'y croire ?",
  choices:["La table, la période et la présence de données","Le nombre de lignes de la requête","Le modèle d'IA qui a écrit la requête","Le nom du tableau de bord qui l'affiche"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une requête valide peut viser la mauvaise table ou une période vide. Compte d'abord les enregistrements reçus, regarde la date du dernier, et vérifie l'échantillonnage." },
{ id:"ag3-jetons", level:3, d:"mon", dom:"Application Insights", type:"qcm",
  q:"Le coût de ton agent IA a doublé, avec autant d'appels qu'avant. Que regarder en premier ?",
  choices:["Les jetons par appel, en entrée et en sortie","Le processeur des machines qui l'hébergent","Le nombre de personnes qui l'utilisent","La taille de la base de données"],
  answer:0,
  explain:"<b>Réponse complète :</b> À nombre d'appels égal, c'est la taille de chaque appel qui a changé. La vue Agents compare jetons d'entrée, de sortie et en cache ; ouvre ensuite la trace la plus coûteuse pour voir le prompt et le modèle." },
/* https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/manage-agents/monitor-agentic-activity */
{ id:"ag3-otel-identite", level:3, d:"mon", dom:"Logs des agents", type:"qcm",
  q:"Tu veux savoir qui lance des agents Copilot, sans enregistrer le contenu des échanges. Que régler ?",
  choices:["La télémétrie, avec la seule capture identity","La télémétrie, avec toutes les captures","Le pare-feu, avec une liste d'utilisateurs","Le journal d'audit, avec les prompts masqués"],
  answer:0,
  explain:"<b>Réponse complète :</b> La capture identity ajoute le compte et la machine, sans prompt ni réponse. Les autres captures peuvent contenir du code ou des chemins privés : on ne les active que pour une enquête précise." },
/* https://learn.microsoft.com/en-us/training/modules/design-observability-feedback-agentic-devops/2-design-correlated-instrumentation-access */
{ id:"ag3-correlation", level:3, d:"mon", dom:"Traces", type:"qcm",
  q:"Un agent doit dire quelle version a ralenti la recherche. Que dois-tu ajouter à la télémétrie ?",
  choices:["L'identifiant de la version déployée","Le nom du développeur d'astreinte","Le nombre de tests du pipeline","La durée totale du build"],
  answer:0,
  explain:"<b>Réponse complète :</b> La version ou le digest, et l'environnement, sur chaque trace, plus un repère au moment du déploiement. Sans ce lien, l'agent rapproche des événements seulement parce qu'ils sont proches dans le temps." },
`;

const code = String.raw`
/* ================= AGENTS — CODE ET ORDRE ================= */

/* https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server */
{ id:"agc-mcp-url", level:2, d:"proc", dom:"MCP", type:"input",
  q:"Complète l'adresse du serveur MCP distant d'Azure DevOps pour l'organisation contoso :",
  code:"{\n  \"servers\": {\n    \"ado\": {\n      \"type\": \"http\",\n      \"url\": \"https://____/contoso\"\n    }\n  }\n}",
  accept:["mcp.dev.azure.com"],
  explain:"https://mcp.dev.azure.com/ suivi de l'organisation. Celui de GitHub est à l'adresse https://api.githubcopilot.com/mcp/." },
{ id:"agc-mcp-toolsets", level:3, d:"proc", dom:"MCP", type:"input",
  q:"Complète l'en-tête qui limite le serveur MCP aux work items et au wiki :",
  code:"\"headers\": {\n  \"____\": \"wit,wiki\",\n  \"X-MCP-Readonly\": \"true\"\n}",
  accept:["X-MCP-Toolsets"],
  explain:"X-MCP-Toolsets choisit des groupes d'outils. Pour viser des outils un par un, c'est X-MCP-Tools ; on n'utilise pas les deux ensemble." },
/* https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions */
{ id:"agc-applyto", level:2, d:"proc", dom:"Instructions", type:"input",
  q:"Complète l'en-tête de ce fichier bicep.instructions.md, pour qu'il ne vise que les fichiers Bicep :",
  code:"---\ndescription: Conventions pour les modules Bicep\n____: \"**/*.bicep\"\n---\nUtilise des identites managees, jamais de mot de passe.",
  accept:["applyTo","apply to"],
  explain:"applyTo prend un motif de chemins. La consigne ne se charge que pour ces fichiers, ce qui garde court le fichier copilot-instructions.md." },
/* https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/create-custom-agents */
{ id:"agc-agent-outils", level:2, d:"proc", dom:"Agents", type:"input",
  q:"Cet agent doit lire et chercher dans le code, sans rien modifier. Complète la clé :",
  code:"---\nname: relecteur-infra\ndescription: Relit les changements d'infrastructure\n____: [\"read\", \"search\"]\n---\nSignale chaque droit trop large, avec le fichier et la ligne.",
  accept:["tools","tool"],
  explain:"tools liste les outils permis. Sans cette clé, l'agent les a tous, dont l'écriture et le terminal. La description, elle, est obligatoire." },
/* https://docs.github.com/en/copilot/concepts/customizations/hooks */
{ id:"agc-hook", level:3, d:"proc", dom:"Hooks Copilot", type:"input",
  q:"Ce fichier de .github/hooks doit vérifier chaque commande avant son exécution. Complète l'événement :",
  code:"{\n  \"version\": 1,\n  \"hooks\": {\n    \"____\": [\n      { \"type\": \"command\", \"bash\": \"./scripts/verifier.sh\", \"timeoutSec\": 30 }\n    ]\n  }\n}",
  accept:["preToolUse","pre tool use"],
  explain:"preToolUse. Si le script s'arrête en erreur, l'outil est refusé : un contrôle en panne ne laisse rien passer." },
/* https://learn.microsoft.com/en-us/training/modules/manage-source-control-code-review-github-copilot/ */
{ id:"agc-worktree", level:2, d:"src", dom:"Git Worktree", type:"input",
  q:"Complète la commande qui ouvre un nouveau dossier de travail sur une nouvelle branche :",
  code:"git fetch origin\ngit worktree ____ -b fix/recherche ../app-recherche origin/main",
  accept:["add"],
  explain:"git worktree add. Une fois le travail fusionné : git worktree remove. Si Git refuse de supprimer le dossier, c'est qu'il reste du travail non enregistré : regarde avant de forcer." },
/* https://docs.github.com/en/migrations/using-github-enterprise-importer/ado/ */
{ id:"agc-inventaire", level:3, d:"src", dom:"Migration GitHub", type:"input",
  q:"Avant de migrer vers GitHub, tu veux lister dépôts et PR de ton organisation Azure DevOps. Complète la commande :",
  code:"gh ado2gh ____ --ado-org contoso",
  accept:["inventory-report","inventory report"],
  explain:"inventory-report crée des fichiers CSV. Le nombre de PR compte plus que le nombre de dépôts pour estimer la durée de la migration." },
/* https://docs.github.com/en/copilot/how-tos/github-agentic-workflows/creating-github-agentic-workflows */
{ id:"agc-gaw-compile", level:2, d:"pipe", dom:"Agentic Workflows", type:"input",
  q:"Tu viens de modifier l'en-tête d'un Agentic Workflow. Complète la commande qui met à jour le fichier .lock.yml :",
  code:"gh extension install github/gh-aw\ngh aw ____",
  accept:["compile"],
  explain:"gh aw compile. Commite ensuite le .md et le .lock.yml. Pour lancer le workflow à la main : gh aw run, suivi de son nom." },
{ id:"agc-gaw-org", level:3, d:"pipe", dom:"Agentic Workflows", type:"input",
  q:"Ton Agentic Workflow doit utiliser Copilot avec le jeton d'Actions, sans PAT, et sur le compte de l'organisation. Complète :",
  code:"---\non: weekly on monday\npermissions:\n  contents: read\n  ____: write\nsafe-outputs:\n  create-issue:\n---\nResume l'activite de la semaine dans une issue.",
  accept:["copilot-requests","copilot requests"],
  explain:"copilot-requests: write. L'organisation doit aussi autoriser la facturation de Copilot CLI sur son compte. Sans cela, il faut un secret COPILOT_GITHUB_TOKEN." },
/* https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-environment */
{ id:"agc-setup-job", level:3, d:"pipe", dom:"Agent cloud Copilot", type:"input",
  q:"Complète le nom du job, pour que l'agent cloud de Copilot lance ces étapes avant de travailler :",
  code:"name: Preparation\non: workflow_dispatch\njobs:\n  ____:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n    steps:\n      - uses: actions/checkout@v5\n      - run: npm ci",
  accept:["copilot-setup-steps","copilot setup steps"],
  explain:"Le nom est imposé. Le fichier est .github/workflows/copilot-setup-steps.yml, sur la branche par défaut. Si une étape échoue, l'agent commence quand même." },
/* https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit */
{ id:"agc-credits", level:3, d:"pipe", dom:"Copilot CLI", type:"input",
  q:"Complète l'option qui limite la dépense de cette exécution à 100 crédits IA :",
  code:"copilot -p \"Explique pourquoi les tests echouent\" --____ 100",
  accept:["max-ai-credits","max ai credits"],
  explain:"--max-ai-credits, avec un minimum de 30. Cent crédits valent 1 dollar." },
/* https://learn.microsoft.com/en-us/azure/sre-agent/permissions */
{ id:"agc-role", level:2, d:"sec", dom:"Azure RBAC", type:"input",
  q:"Un agent doit voir les ressources d'un groupe, sans rien modifier. Complète le rôle :",
  code:"az role assignment create \\\n  --assignee <principalId> \\\n  --role ____ \\\n  --scope /subscriptions/<subId>/resourceGroups/rg-boutique",
  accept:["reader","lecteur"],
  explain:"Reader, sur le groupe de ressources et pas sur tout l'abonnement. Pour les logs et les métriques, ajoute Log Analytics Reader et Monitoring Reader." },
/* https://docs.github.com/en/actions/reference/security/oidc */
{ id:"agc-sujet", level:3, d:"sec", dom:"OIDC", type:"input",
  q:"Ce job utilise l'environment production. Complète le sujet attendu par l'identité fédérée dans Entra :",
  code:"az identity federated-credential create \\\n  --name gh-prod --identity-name id-deploy --resource-group rg-ci \\\n  --issuer https://token.actions.githubusercontent.com \\\n  --audiences api://AzureADTokenExchange \\\n  --subject repo:contoso/boutique:____:production",
  accept:["environment"],
  explain:"repo:ORG/DEPOT:environment:NOM. Pour un job sans environment lancé depuis main, le sujet serait repo:contoso/boutique:ref:refs/heads/main." },
/* https://learn.microsoft.com/en-us/training/modules/design-observability-feedback-agentic-devops/4-verify-natural-language-kql-analysis */
{ id:"agc-kql-countif", level:2, d:"mon", dom:"KQL", type:"input",
  q:"Complète la fonction qui compte seulement les requêtes en erreur 5xx :",
  code:"AppRequests\n| where TimeGenerated > ago(2h)\n| summarize Total = count(), Erreurs = ____(toint(ResultCode) >= 500) by AppRoleName\n| extend Taux = 100.0 * Erreurs / Total",
  accept:["countif"],
  explain:"countif compte les lignes qui remplissent la condition. Affiche toujours Total à côté : un taux de 0 % sur trois requêtes ne veut rien dire." },
{ id:"agc-kql-p95", level:3, d:"mon", dom:"KQL", type:"input",
  q:"Complète la fonction qui donne la durée sous laquelle passent 95 % des requêtes :",
  code:"AppRequests\n| where TimeGenerated > ago(2h)\n| summarize P95 = ____(DurationMs, 95) by bin(TimeGenerated, 5m)\n| render timechart",
  accept:["percentile","percentiles"],
  explain:"percentile(DurationMs, 95). La moyenne cache les requêtes lentes. Dans un espace Log Analytics, la table est AppRequests et la durée DurationMs ; vue depuis Application Insights, c'est requests et duration." },
/* https://learn.microsoft.com/en-us/azure/sre-agent/audit-agent-actions */
{ id:"agc-sre-audit", level:3, d:"mon", dom:"Azure SRE Agent", type:"input",
  q:"Tu veux voir ce qu'Azure SRE Agent a fait hier, dans son Application Insights. Complète la table :",
  code:"____\n| where timestamp > ago(1d)\n| summarize Nombre = count() by name",
  accept:["customEvents","custom events"],
  explain:"customEvents contient les appels d'outils, les appels au modèle, les incidents traités et les accords donnés." },

/* Ordre */
{ id:"ago-gaw", level:2, d:"pipe", dom:"Agentic Workflows", type:"order",
  q:"Remets dans l'ordre la création d'un GitHub Agentic Workflow.",
  steps:["Écrire le fichier Markdown et son en-tête","Compiler pour obtenir le fichier .lock.yml","Committer les deux fichiers sur la branche par défaut","Lancer le workflow et relire ce qu'il produit"],
  explain:"Sans compilation, Actions n'a rien à exécuter. Relis les premiers résultats avant de laisser tourner le workflow tout seul." },
{ id:"ago-delegation", level:2, d:"proc", dom:"Azure Boards", type:"order",
  q:"Remets dans l'ordre le trajet d'un work item confié à Copilot.",
  steps:["Écrire des critères d'acceptation dans le work item","Lancer Copilot depuis le work item","Relire la PR en brouillon","Autoriser les workflows et lire les tests","Faire approuver par une autre personne, puis fusionner"],
  explain:"On relit avant de lancer les workflows, car ils peuvent lire des secrets. Et la personne qui a demandé la PR ne peut pas être la seule à l'approuver." },
{ id:"ago-migration", level:3, d:"src", dom:"Migration GitHub", type:"order",
  q:"Remets dans l'ordre la migration d'un dépôt Azure DevOps vers GitHub.",
  steps:["Faire l'inventaire des dépôts et des PR","Faire un essai de migration","Geler le dépôt d'origine","Lancer la migration de production","Pousser les objets LFS et vérifier les accès"],
  explain:"L'outil ne reprend pas les changements faits pendant la migration, d'où le gel. L'essai permet de mesurer la durée et de trouver les fichiers trop gros." },
{ id:"ago-sre", level:3, d:"mon", dom:"Azure SRE Agent", type:"order",
  q:"Remets dans l'ordre un incident traité par Azure SRE Agent en mode Review.",
  steps:["La plateforme d'incidents envoie l'alerte à l'agent","L'agent réunit métriques, logs et déploiements","L'agent propose une cause et une action","Un administrateur approuve l'action","L'agent agit, et l'équipe vérifie le retour à la normale"],
  explain:"L'accord arrive après l'enquête et avant l'action. En mode Autonomous, l'étape d'accord disparaît." },
`;

const cas = String.raw`
/* ================= ÉTUDES DE CAS ================= */

/* Cas A — sources : migration https://docs.github.com/en/migrations/using-github-enterprise-importer/ado/
   et pages GitHub Copilot citées plus haut. */
{ id:"agA-1", level:3, d:"src", dom:"Migration GitHub", type:"qcm", scen:"A",
  q:"Comment organiser les 60 dépôts de Norvia sur GitHub ?",
  choices:["Une organisation, et des équipes pour les accès","Neuf organisations, une pour chaque projet","Un monorepo, avec un dossier pour chaque projet","Soixante organisations, une pour chaque dépôt"],
  answer:0,
  explain:"<b>Réponse complète :</b> Une organisation Azure DevOps devient une organisation GitHub. Les neuf projets deviennent des équipes, qui reçoivent des droits sur leurs dépôts." },
{ id:"agA-2", level:3, d:"proc", dom:"Azure Boards", type:"qcm", scen:"A",
  q:"Les chefs de projet veulent garder Azure Boards. Comment relier le code qui part sur GitHub ?",
  choices:["Avec la GitHub App Azure Boards et les mentions AB#","Avec un export chaque nuit des work items vers GitHub","Avec un PAT partagé et des liens copiés à la main","Avec une copie des dépôts gardée dans Azure Repos"],
  answer:0,
  explain:"<b>Réponse complète :</b> Azure Boards se branche sur GitHub par une GitHub App. Une mention AB# suivie du numéro relie commits et PR au work item. Cette même connexion permet de lancer Copilot depuis un work item." },
{ id:"agA-3", level:3, d:"pipe", dom:"Migration GitHub", type:"qcm", scen:"A",
  q:"Norvia a 140 pipelines à convertir en GitHub Actions. Par quoi commencer ?",
  choices:["Un audit avec GitHub Actions Importer","Une conversion de tous les pipelines en une nuit","Une réécriture à la main, du plus gros au plus petit","Une suppression des pipelines sans exécution récente"],
  answer:0,
  explain:"<b>Réponse complète :</b> La commande audit dit ce qui se convertit tout seul et ce qui demande du travail. On enchaîne avec dry-run sur quelques pipelines, puis migrate. Secrets, connexions et environments sont à recréer à la main." },
{ id:"agA-4", level:3, d:"sec", dom:"Identités", type:"qcm", scen:"A",
  q:"Que mettre à la place des douze PAT et secrets qui servent à déployer dans Azure ?",
  choices:["La fédération OIDC, avec une identité par environnement","Un seul PAT, gardé dans Azure Key Vault","Un secret d'organisation, renouvelé tous les ans","Un compte de service, avec un mot de passe long"],
  answer:0,
  explain:"<b>Réponse complète :</b> GitHub Actions demande un jeton court, qu'Azure accepte grâce à la confiance configurée. Plus rien à stocker ni à renouveler, et la préproduction ne peut pas toucher la production." },
{ id:"agA-5", level:3, d:"src", dom:"PR Copilot", type:"qcm", scen:"A",
  q:"La sécurité exige que deux personnes interviennent sur chaque changement fait avec Copilot. Quelle règle poser ?",
  choices:["Une approbation obligatoire, sans compter celle de Copilot","Une approbation obligatoire, que Copilot peut donner","Une revue Copilot obligatoire, sans approbation humaine","Une fusion automatique, dès que les tests sont verts"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'approbation de la personne qui a demandé la PR ne compte pas. Une approbation humaine obligatoire suffit donc pour avoir deux personnes, à condition de ne pas faire compter celle de Copilot." },
{ id:"agA-6", level:3, d:"proc", dom:"Agents", type:"qcm", scen:"A",
  q:"Norvia veut le même agent relecteur d'infrastructure dans ses 60 dépôts. Où le définir ?",
  choices:["Dans le dépôt .github-private de l'organisation","Dans le dossier .github/agents de chaque dépôt","Dans le profil Copilot de chaque développeur","Dans le prompt utilisé à chaque relecture"],
  answer:0,
  explain:"<b>Réponse complète :</b> Un agent placé dans le dossier agents du dépôt .github ou .github-private vaut pour toute l'organisation. Une seule version à relire et à corriger, au lieu de soixante copies." },
{ id:"agA-7", level:3, d:"sec", dom:"Sécurité des agents", type:"qcm", scen:"A",
  q:"L'agent cloud doit télécharger des paquets du registre interne. Comment le permettre sans ouvrir Internet ?",
  choices:["Ajouter cette adresse à la liste du pare-feu","Désactiver le pare-feu pour ces dépôts","Publier les paquets internes sur npmjs","Donner à l'agent le PAT d'un administrateur"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le pare-feu reste actif et n'accepte qu'une adresse de plus. Le jeton d'accès au registre va dans un secret de type Agents, avec des droits de lecture." },
{ id:"agA-8", level:3, d:"pipe", dom:"Agentic Workflows", type:"qcm", scen:"A",
  q:"Chaque matin, l'équipe plateforme veut une issue qui résume et explique les échecs de la nuit. Que mettre en place ?",
  choices:["Un Agentic Workflow planifié, avec create-issue","Un workflow YAML planifié, qui relance les échecs","Un webhook, qui envoie chaque échec par e-mail","Un tableau de bord, à ouvrir tous les matins"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il faut lire et comprendre des logs, ce qui convient à un agent. Il tourne en lecture seule, et create-issue est sa seule écriture permise." },

/* Cas B — sources : https://learn.microsoft.com/en-us/azure/sre-agent/ et
   https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-overview */
{ id:"agB-1", level:3, d:"mon", dom:"Azure SRE Agent", type:"qcm", scen:"B",
  q:"Quels droits donner à Azure SRE Agent pour son premier mois en production ?",
  choices:["Le niveau Reader, sur les groupes de la plateforme","Le niveau Reader, sur tous les abonnements d'Helvia","Le niveau Privileged, sur les groupes de la plateforme","Le niveau Privileged, sur tous les abonnements d'Helvia"],
  answer:0,
  explain:"<b>Réponse complète :</b> Reader, et seulement là où il doit enquêter. S'il faut agir, il demande l'accès temporaire d'un administrateur. Helvia pourra élargir plus tard, avec des preuves." },
{ id:"agB-2", level:3, d:"mon", dom:"Azure SRE Agent", type:"qcm", scen:"B",
  q:"Helvia veut que l'agent corrige seul en préproduction, et demande un accord en production. Comment faire ?",
  choices:["Un plan de réponse par environnement, avec son mode","Un seul plan, dont on change le mode chaque soir","Un seul plan en Autonomous, avec une consigne","Un agent sans plan, piloté depuis le chat"],
  answer:0,
  explain:"<b>Réponse complète :</b> Le mode se règle plan par plan : Autonomous pour la préproduction, Review pour la production. Pense à supprimer le plan de démarrage rapide, qui est autonome et prendrait aussi les incidents." },
{ id:"agB-3", level:3, d:"mon", dom:"Observability Agent", type:"qcm", scen:"B",
  q:"Quel outil réduit les 300 alertes de la nuit à quelques incidents expliqués, sans rien modifier ?",
  choices:["Les opérations autonomes de l'Observability Agent","Le mode Autonomous d'Azure SRE Agent","Un groupe d'actions, qui envoie moins d'e-mails","Un availability test, lancé depuis cinq régions"],
  answer:0,
  explain:"<b>Réponse complète :</b> Il regroupe les alertes liées en issues Azure Monitor et y joint une enquête. Il faut créer une ressource Observability Agent, et cette partie est en préversion." },
{ id:"agB-4", level:3, d:"sec", dom:"Azure RBAC", type:"qcm", scen:"B",
  q:"Qui doit pouvoir approuver les actions de l'agent en production ?",
  choices:["Un petit groupe, avec le rôle SRE Agent Administrator","Toute l'équipe, avec le rôle Owner sur l'abonnement","Le développeur de garde, avec un mot de passe partagé","L'agent lui-même, après dix minutes sans réponse"],
  answer:0,
  explain:"<b>Réponse complète :</b> Ce rôle permet d'approuver et aussi de prêter ses propres droits à l'agent. On le donne donc à peu de monde, à un groupe, et on revoit la liste régulièrement." },
{ id:"agB-5", level:3, d:"pipe", dom:"Déploiement progressif", type:"qcm", scen:"B",
  q:"La dernière panne vient d'une version envoyée à tous les clients d'un coup. Que changer dans le pipeline ?",
  choices:["Un canary, avec des seuils de santé à respecter","Une approbation de plus, avant le même déploiement","Un déploiement la nuit, quand le trafic est faible","Un build plus long, avec plus de tests unitaires"],
  answer:0,
  explain:"<b>Réponse complète :</b> On expose une petite part du trafic, on mesure erreurs et lenteur sur un volume suffisant, puis on élargit ou on revient en arrière. Une approbation seule n'aurait rien vu." },
{ id:"agB-6", level:3, d:"mon", dom:"Application Insights", type:"qcm", scen:"B",
  q:"Comment trouver pourquoi l'assistant des clients coûte deux fois plus cher ?",
  choices:["Comparer les jetons par appel dans la vue Agents","Compter les pods du cluster dans Container Insights","Lire le journal d'activité de l'abonnement","Mesurer le temps de réponse de la page d'accueil"],
  answer:0,
  explain:"<b>Réponse complète :</b> La vue Agents d'Application Insights montre les jetons par modèle, par agent et par appel. On trie ensuite les traces par jetons pour ouvrir la plus coûteuse." },
{ id:"agB-7", level:3, d:"proc", dom:"Boucles de retour", type:"qcm", scen:"B",
  q:"Les mêmes pannes reviennent, car les enquêtes ne donnent aucune suite. Que mettre en place ?",
  choices:["Un work item par cause, suivi jusqu'à la correction","Un e-mail de résumé, envoyé à toute l'entreprise","Un mode autonome, pour redémarrer plus vite","Un tableau des pannes, affiché dans le bureau"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'agent peut créer le work item ou l'issue GitHub avec ses conclusions. Il entre dans le backlog, se relie à la PR de correction, et la boucle est bouclée. Redémarrer plus vite ne corrige pas la cause." },
{ id:"agB-8", level:3, d:"sec", dom:"Audit", type:"qcm", scen:"B",
  q:"L'auditeur veut la preuve, conservée et non modifiable, de chaque action de l'agent et de chaque accord. Que proposer ?",
  choices:["Exporter ses logs vers un stockage immuable","Garder les conversations ouvertes dans le portail","Faire une capture d'écran de chaque accord","Demander à l'agent un résumé tous les mois"],
  answer:0,
  explain:"<b>Réponse complète :</b> L'agent écrit ses actions et les accords dans son Application Insights. Ces données suivent la durée de rétention de la ressource : pour une preuve non modifiable, on les exporte vers un stockage immuable." },
`;

const scenarios = String.raw`
  A: { title: "Norvia Assurances",
      text: "Norvia quitte Azure Repos pour GitHub Enterprise Cloud. Son organisation Azure DevOps compte 9 projets, 60 dépôts et 140 pipelines. Les chefs de projet veulent garder Azure Boards. Les déploiements vers Azure utilisent douze PAT et secrets, dont certains sont au nom d'une personne partie. Les développeurs ont GitHub Copilot et commencent à confier des tâches à l'agent cloud. Les paquets internes viennent d'un registre privé. Contraintes : deux personnes interviennent sur chaque changement ; aucun secret durable pour déployer ; les mêmes règles de relecture partout ; l'équipe plateforme compte trois personnes et passe ses matinées à lire les échecs de la nuit." },
  B: { title: "Helvia Énergie",
      text: "Helvia exploite sur Azure un espace client : App Service, un cluster AKS et une base Azure SQL, supervisés par Application Insights. L'astreinte reçoit 300 alertes par nuit, presque toutes liées à quelques causes. Une version déployée d'un coup a coupé le service pendant deux heures. Un assistant IA répond aux clients, et sa facture a doublé à trafic égal. La direction veut essayer Azure SRE Agent. Contraintes : aucune action automatique en production sans accord ; correction automatique permise en préproduction ; un auditeur demande la trace de chaque action ; les causes trouvées doivent être corrigées, pas seulement contournées." }
`;

const labs = String.raw`
{ id:"lab1", title:"Lab 1 · Donner un cadre à Copilot : consignes, agent et skill", time:"≈ 45 min",
  obj:"Écrire les trois sortes de consignes, et voir quand chacune se charge.",
  steps:[
    "Crée un dépôt GitHub de test avec une petite application et un fichier main.bicep.",
    "Ajoute .github/copilot-instructions.md avec cinq règles courtes : commande de test, style, dossiers à ne pas toucher.",
    "Ajoute .github/instructions/bicep.instructions.md avec applyTo sur les fichiers Bicep.",
    "Crée un agent .github/agents/relecteur-infra.agent.md limité aux outils read et search.",
    "Crée un skill .github/skills/notes-de-version avec un SKILL.md qui décrit ton format de notes de version.",
    "Dans VS Code, demande une modification du Bicep, puis une note de version : regarde quelles consignes sont chargées.",
    "Demande au relecteur de corriger un fichier : il doit signaler qu'il ne peut pas écrire.",
    "Enfreins une des règles exprès : constate qu'une consigne n'est pas un blocage." ],
  cli:"gh repo create agents-lab --private --clone\ncd agents-lab\nmkdir -p .github/instructions .github/agents .github/skills/notes-de-version\n\n# .github/agents/relecteur-infra.agent.md\n---\nname: relecteur-infra\ndescription: Relit les changements Bicep et signale les droits trop larges\ntools: [\"read\", \"search\"]\n---\nCite le fichier et la ligne de chaque remarque. Ne modifie rien.\n\ngit add .github && git commit -m \"Ajoute le cadre des agents\" && git push -u origin HEAD",
  verif:"tu sais dire, pour une règle donnée, si elle va dans les instructions, dans un skill, dans un agent ou dans un vrai contrôle." },

{ id:"lab2", title:"Lab 2 · Bloquer pour de vrai : hook et ruleset", time:"≈ 45 min",
  obj:"Refuser une commande dangereuse avant son exécution, et une fusion sans relecteur.",
  steps:[
    "Crée .github/hooks/securite.json avec un hook preToolUse qui lance ton script.",
    "Écris le script : il lit la demande en JSON sur son entrée, et refuse toute commande qui contient terraform destroy.",
    "Lance Copilot CLI dans le dépôt et demande-lui cette commande : il doit recevoir le motif du refus.",
    "Fais planter le script exprès : vérifie que l'outil est refusé, et pas accepté.",
    "Crée un ruleset sur main : PR obligatoire, une approbation, contrôle de CI obligatoire.",
    "Ajoute un CODEOWNERS sur .github/ et exige la revue des responsables.",
    "Essaie de pousser directement sur main, puis de fusionner sans approbation : note les deux messages." ],
  cli:"# .github/hooks/securite.json\n{\n  \"version\": 1,\n  \"hooks\": {\n    \"preToolUse\": [ { \"type\": \"command\", \"bash\": \"./.github/hooks/verifier.sh\", \"timeoutSec\": 10 } ]\n  }\n}\n\n# .github/hooks/verifier.sh\n#!/bin/bash\ndemande=$(cat)\nif echo \"$demande\" | grep -q \"terraform destroy\"; then\n  echo '{\"permissionDecision\":\"deny\",\"permissionDecisionReason\":\"Suppression interdite : ouvre une PR\"}'\nfi\n\nchmod +x .github/hooks/verifier.sh",
  verif:"tu peux expliquer pourquoi le hook et le ruleset tiennent, alors qu'une consigne seule ne tient pas." },

{ id:"lab3", title:"Lab 3 · Serveurs MCP : Azure DevOps et GitHub en lecture seule", time:"≈ 40 min",
  obj:"Interroger tes work items et tes PR en langage naturel, sans risque d'écriture.",
  steps:[
    "Dans VS Code, crée .vscode/mcp.json avec les deux serveurs distants. L'organisation Azure DevOps doit être reliée à Microsoft Entra.",
    "Démarre les serveurs et connecte-toi. Liste les outils disponibles.",
    "Ajoute X-MCP-Toolsets et X-MCP-Readonly, redémarre, et compare la liste d'outils.",
    "Demande : quels bugs actifs sont dans le sprint en cours, et lesquels n'ont pas de PR ?",
    "Demande la création d'un bug : l'agent ne doit pas pouvoir le faire.",
    "Dans un work item de test, cache une fausse consigne dans la description. Demande un résumé et observe ce que fait l'agent.",
    "Retire la fausse consigne, et note quelles protections auraient limité les dégâts." ],
  cli:"// .vscode/mcp.json\n{\n  \"servers\": {\n    \"ado\": {\n      \"type\": \"http\",\n      \"url\": \"https://mcp.dev.azure.com/<organisation>\",\n      \"headers\": { \"X-MCP-Toolsets\": \"wit,work,repos\", \"X-MCP-Readonly\": \"true\" }\n    },\n    \"github\": {\n      \"type\": \"http\",\n      \"url\": \"https://api.githubcopilot.com/mcp/\",\n      \"headers\": { \"X-MCP-Toolsets\": \"issues,pull_requests\", \"X-MCP-Readonly\": \"true\" }\n    }\n  }\n}",
  verif:"l'agent répond avec tes vraies données, et toute demande d'écriture échoue." },

{ id:"lab4", title:"Lab 4 · Du work item à la PR avec Copilot", time:"≈ 50 min",
  obj:"Confier une petite tâche à l'agent cloud et garder la trace de bout en bout.",
  steps:[
    "Relie Azure Boards à ton dépôt GitHub avec la GitHub App. Un PAT ne convient pas ici.",
    "Écris un work item : problème, critères d'acceptation, tests attendus, fichiers probables.",
    "Dans le work item, choisis l'icône GitHub, puis Create a pull request with GitHub Copilot.",
    "Suis l'état sur la carte : In Progress, puis Ready for Review.",
    "Ouvre la PR en brouillon et lis le journal de session depuis le lien d'un commit.",
    "Relis les fichiers modifiés, puis clique sur Approve and run workflows.",
    "Demande un changement avec @copilot dans un commentaire.",
    "Essaie d'approuver toi-même : vérifie que ton approbation ne suffit pas. Fais approuver par un autre compte, puis fusionne." ],
  cli:"# Suivre la PR depuis le terminal\ngh pr list --search \"author:app/copilot-swe-agent\"\ngh pr view <numero> --comments\ngh pr diff <numero>\ngh pr checks <numero>",
  verif:"depuis le work item, tu retrouves la PR, les commits, la personne qui a demandé et celle qui a approuvé." },

{ id:"lab5", title:"Lab 5 · Un premier GitHub Agentic Workflow", time:"≈ 45 min",
  obj:"Publier chaque matin une issue qui explique les échecs de la CI, avec un agent en lecture seule.",
  steps:[
    "Installe l'extension gh-aw et lance gh aw init dans le dépôt.",
    "Écris .github/workflows/echecs-ci.md : en-tête, puis consignes en langage naturel.",
    "Donne seulement des droits de lecture, et create-issue comme seule écriture.",
    "Compile, puis ouvre le fichier .lock.yml pour voir ce qu'Actions va exécuter.",
    "Commite les deux fichiers sur la branche par défaut, et lance le workflow à la main.",
    "Relis l'issue : les causes citées existent-elles vraiment dans les logs ?",
    "Change le déclencheur sans recompiler, constate que rien ne change, puis recompile.",
    "Regarde le coût : minutes Actions et crédits IA. Désactive le workflow s'il ne sert pas." ],
  cli:"gh extension install github/gh-aw\ngh aw init\n\n# .github/workflows/echecs-ci.md\n---\non: daily\npermissions:\n  contents: read\n  actions: read\n  issues: read\n  copilot-requests: write   # organisation ; sinon secret COPILOT_GITHUB_TOKEN\nnetwork: defaults\ntools:\n  github:\n    toolsets: [default, actions]\nsafe-outputs:\n  create-issue:\n---\n# Echecs de la nuit\nLis les executions en echec des dernieres 24 heures.\nCree une issue avec, pour chaque echec : le job, la cause probable et la ligne du log qui le prouve.\nSi tu n'es pas sur, ecris-le.\n\ngh aw compile\ngit add .github && git commit -m \"Ajoute le rapport des echecs\" && git push\ngh aw run echecs-ci",
  verif:"l'issue arrive, l'agent n'a jamais eu de jeton d'écriture, et tu sais ce que coûte une exécution." },

{ id:"lab6", title:"Lab 6 · Deux agents en parallèle avec Git Worktree", time:"≈ 35 min",
  obj:"Faire avancer deux tâches en même temps sans qu'elles se marchent dessus.",
  steps:[
    "Choisis deux petites tâches qui touchent des fichiers différents.",
    "Crée un worktree et une branche pour chacune, à partir de origin/main.",
    "Ouvre Copilot CLI dans chaque dossier, et donne à chacun sa tâche et ses limites.",
    "Vérifie avec git worktree list et git status que chaque agent reste chez lui.",
    "Ouvre deux PR. Fusionne la première.",
    "Mets la seconde à jour avec main, relance ses tests, puis fusionne.",
    "Supprime les deux worktrees sans forcer. Si Git refuse, regarde ce qui reste." ],
  cli:"git fetch origin\ngit worktree add -b fix/recherche ../lab-recherche origin/main\ngit worktree add -b docs/installation ../lab-docs origin/main\ngit worktree list\n\n# apres la premiere fusion, dans le second dossier\ngit -C ../lab-docs fetch origin\ngit -C ../lab-docs merge origin/main\n\ngit worktree remove ../lab-recherche\ngit worktree remove ../lab-docs",
  verif:"les deux PR sont fusionnées, la seconde a été testée avec le code de la première, et il ne reste aucun worktree." },

{ id:"lab7", title:"Lab 7 · Déployer sans secret, avec un contrôle de santé", time:"≈ 60 min",
  obj:"Déployer une App Service depuis GitHub Actions par OIDC, et n'échanger les slots que si la nouvelle version est saine.",
  steps:[
    "Crée un groupe de ressources, un plan App Service S1 et une application avec un slot staging.",
    "Crée une identité managée affectée par l'utilisateur, et une identité fédérée dont le sujet vise l'environment production.",
    "Donne-lui le rôle Website Contributor sur l'application seulement.",
    "Dans GitHub, crée l'environment production avec un approbateur, et range les trois identifiants dans ses variables.",
    "Écris un workflow : déploiement sur staging, contrôle de santé, puis échange des slots dans le job production.",
    "Casse l'adresse de santé : vérifie que l'échange n'a pas lieu.",
    "Retire environment: production du job : lis l'erreur de connexion, et explique-la par le sujet du jeton.",
    "Supprime le groupe de ressources." ],
  cli:"az group create -n rg-az401-lab7 -l westeurope\naz appservice plan create -g rg-az401-lab7 -n plan-lab7 --sku S1 --is-linux\naz webapp create -g rg-az401-lab7 -p plan-lab7 -n app-lab7-<unique> --runtime \"NODE:22-lts\"\naz webapp deployment slot create -g rg-az401-lab7 -n app-lab7-<unique> --slot staging\naz identity create -g rg-az401-lab7 -n id-deploy\naz identity federated-credential create --name gh-prod --identity-name id-deploy -g rg-az401-lab7 \\\n  --issuer https://token.actions.githubusercontent.com --audiences api://AzureADTokenExchange \\\n  --subject repo:<compte>/<depot>:environment:production\n\n# etape de sante : on exige dix reponses 200 de suite\nfor i in $(seq 1 10); do curl -fsS https://app-lab7-<unique>-staging.azurewebsites.net/sante || exit 1; sleep 3; done\n\naz webapp deployment slot swap -g rg-az401-lab7 -n app-lab7-<unique> --slot staging --target-slot production\naz group delete -n rg-az401-lab7 --yes",
  verif:"aucun secret Azure n'existe dans le dépôt, et une version malade n'atteint jamais la production." },

{ id:"lab8", title:"Lab 8 · Azure SRE Agent et Observability Agent sur une panne", time:"≈ 60 min",
  obj:"Provoquer une panne, comparer deux enquêtes, et garder la main sur la correction.",
  steps:[
    "Crée une App Service reliée à Application Insights, avec une alerte sur les erreurs 5xx.",
    "Sur la page Azure SRE Agent, crée un agent dans son propre groupe de ressources, avec le niveau Reader sur le groupe de l'application.",
    "Relie Azure Monitor comme plateforme d'incidents. Règle ton plan de réponse sur Review, et supprime le plan de démarrage rapide s'il existe.",
    "Provoque la panne : mets un mauvais réglage d'application, puis envoie du trafic.",
    "Lis l'enquête de SRE Agent : quelles preuves cite-t-il, et trouve-t-il le changement de réglage ?",
    "Pose la même question à l'Observability Agent depuis Application Insights, puis vérifie sa réponse avec ta propre requête KQL.",
    "Refuse la première proposition, puis corrige le réglage toi-même ou approuve une action adaptée.",
    "Dans l'Application Insights de l'agent, retrouve ses actions dans customEvents.",
    "Supprime l'agent et les deux groupes : la part fixe court tant que l'agent existe." ],
  cli:"az group create -n rg-az401-app -l swedencentral\n# ... cree l'application et Application Insights, puis la panne :\naz webapp config appsettings set -g rg-az401-app -n <app> --settings API_URL=https://adresse-fausse.invalid\nfor i in $(seq 1 200); do curl -s -o /dev/null https://<app>.azurewebsites.net/; done\n\n// KQL, dans Application Insights\nrequests\n| where timestamp > ago(1h)\n| summarize Total = count(), Erreurs = countif(toint(resultCode) >= 500) by bin(timestamp, 5m)\n| render timechart\n\n// KQL, dans l'Application Insights de l'agent\ncustomEvents\n| where timestamp > ago(1d)\n| summarize count() by name\n\naz group delete -n rg-az401-app --yes\naz group delete -n <groupe-de-l-agent> --yes",
  verif:"tu as vu l'agent proposer, attendre ton accord, puis laisser une trace — et plus rien ne tourne sur ton abonnement." },
`;

/* Les questions reprises d'abord, puis celles sur les agents, puis les études de cas.
   L'ordre n'a pas d'effet sur le tirage. */
const questions = [reprises(), niveau1, niveau2, niveau3, code, cas].join("\n");

module.exports = {
  id: "az401",
  code: "AZ-401",
  titre: "Agentic DevOps Engineer Expert",
  domaines: [
    ["proc", "Processus"],
    ["src",  "Source"],
    ["pipe", "Pipelines"],
    ["sec",  "Sécurité"],
    ["mon",  "Monitoring"]
  ],
  tailleBlanc: 50,
  descBlanc: "≈ 50 questions pondérées sur les 5 domaines officiels, puis une étude de cas pour s'entraîner",
  blancWeights: "{ proc: 7, src: 5, pipe: 16, sec: 7, mon: 7 }",
  commentairePoids: "/* Pourcentages officiels AZ-401 (guide du 13 octobre 2026) :\n     processus 15–20 % · contrôle de source 10–15 % · pipelines 35–40 %\n     sécurité 15–20 % · instrumentation 15–20 % */",
  commentaireBlanc: "42 questions pondérées + UNE étude de cas tirée au sort (8 questions) = 50.\n   Microsoft ne publie pas le nombre de questions de l'AZ-401 : la plupart de ses\n   examens en comptent 40 à 60.",
  descN1: "Agents, MCP, skills, DORA, CI/CD, SLO, sigles — le socle de vocabulaire",
  descCode: "YAML Azure Pipelines et GitHub Actions, MCP, Agentic Workflows, KQL, Git, Bicep",
  labsResume: "8 labs sur GitHub, Azure DevOps et Azure, commandes fournies",
  labsTitre: "sur GitHub, Azure DevOps et Azure",
  labsNote: "Il te faut un compte GitHub avec Copilot et, selon les labs, une organisation Azure DevOps reliée à Microsoft Entra et un abonnement Azure. L'agent cloud et les Agentic Workflows consomment des crédits IA et des minutes Actions. Les labs 7 et 8 créent des ressources payantes : supprime les groupes à la fin. Remplace <code>&lt;unique&gt;</code> par un suffixe à toi.",
  questions,
  scenarios,
  labs
};
