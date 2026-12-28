/**
 * Organisation du site : la source unique de la barre latérale, du fil d'Ariane,
 * des liens « Voir aussi » et de la recherche.
 *
 * Six espaces, jamais plus : un visiteur doit pouvoir les retenir. Une nouvelle
 * page se range dans un espace existant.
 *
 * Champs d'une entrée :
 *   label, href     texte et adresse, relative à la racine du site
 *   code            sigle affiché en tête (certifications)
 *   desc            phrase affichée dans la recherche
 *   aussi           autres adresses couvertes par l'entrée ; un « * » final accepte
 *                   toute la suite (« trainer.html#/course* »)
 *   famille         éditeur : couleur du repère et liens « Voir aussi »
 *
 * build.js écrit le résultat dans assets/data.js.
 */

/* Éditeurs, dans l'ordre d'affichage. Les couleurs sont dans assets/theme.css. */
const FAMILLES = [
  { id: "azure",  label: "Microsoft Azure",             court: "Azure" },
  { id: "aws",    label: "Amazon Web Services",         court: "AWS" },
  { id: "gcp",    label: "Google Cloud",                court: "Google Cloud" },
  { id: "fabric", label: "Microsoft Fabric & Power BI", court: "Fabric & Power BI" },
  { id: "hashi",  label: "HashiCorp",                   court: "HashiCorp" },
  { id: "k8s",    label: "Kubernetes (CNCF)",           court: "Kubernetes" }
];

/* Ce que le site propose d'autre sur le même éditeur. */
const LIENS = {
  azure: [
    { label: "Cours AZ-305",  href: "trainer.html#/course/az/Cours" },
    { label: "Fiche",         href: "etude.html#azure" },
    { label: "Documentation", href: "documentation.html#azure" },
    { label: "Plan",          href: "landing-zone.html#azure" },
    { label: "Certifications", href: "certifications.html#azure" }
  ],
  aws: [
    { label: "Fiche",         href: "etude.html#aws" },
    { label: "Documentation", href: "documentation.html#aws" },
    { label: "Certifications", href: "certifications.html#aws" }
  ],
  gcp: [
    { label: "Cours PCDE",    href: "trainer.html#/course/gcp/Cours" },
    { label: "Documentation", href: "documentation.html#gcp" },
    { label: "Plan",          href: "landing-zone.html#gcp" },
    { label: "Certifications", href: "certifications.html#gcp" }
  ],
  fabric: [
    { label: "Fiche SQL",     href: "etude.html#sql" },
    { label: "Documentation", href: "documentation.html#fabric" },
    { label: "Certifications", href: "certifications.html#fabric" }
  ],
  hashi: [
    { label: "Cours Terraform", href: "trainer.html#/course/tf/Cours" },
    { label: "Fiche",         href: "etude.html#terraform" },
    { label: "Labs",          href: "cours.html#labs" },
    { label: "Documentation", href: "documentation.html#iac" },
    { label: "Certifications", href: "certifications.html#hashi" }
  ],
  k8s: [
    { label: "Fiche",         href: "etude.html#kubernetes" },
    { label: "Documentation", href: "documentation.html#k8s" },
    { label: "Certifications", href: "certifications.html#k8s" }
  ]
};

/* Pages rattachées à un éditeur sans être des entrées du menu. */
const FAMILLE_DE = {
  "etude.html#azure": "azure", "etude.html#aws": "aws", "etude.html#terraform": "hashi",
  "etude.html#kubernetes": "k8s", "etude.html#helm-gitops": "k8s",
  "trainer.html#/course/az*": "azure", "trainer.html#/course/gcp*": "gcp", "trainer.html#/course/tf*": "hashi"
};

/**
 * @param {Array} catalogue  certifications (voir CERTIFS dans build.js)
 * @param {Array} docs       domaines de documentation (tools/documentation.js)
 */
function construireNavigation(catalogue, docs) {
  const certifs = FAMILLES.map(f => ({
    label: f.court, famille: f.id, href: "certifications.html#" + f.id,
    items: catalogue.filter(c => c.famille === f.id)
      .map(c => ({ code: c.code, label: c.court, href: c.url, famille: f.id, desc: c.titre }))
  })).filter(g => g.items.length);

  certifs.find(g => g.famille === "hashi").items.push(
    { label: "Terraform avancé", href: "trainer.html#/quiz/tf", famille: "hashi",
      desc: "Questions avancées : état, modules, tests natifs, CI/CD" });

  return [
    { id: "accueil", label: "Accueil", href: "index.html", icon: "home", desc: "Vue d'ensemble du site" },

    { id: "certifications", label: "Certifications", href: "certifications.html", icon: "badge",
      desc: "Un simulateur d'examen par certification", groupes: certifs },

    { id: "quiz", label: "Quiz", href: "entrainement.html", icon: "quiz",
      desc: "S'entraîner par niveau ou par domaine", items: [
        { label: "Choix multiples",      href: "qcm.html",         desc: "Reconnaître la bonne réponse, sur 10 niveaux" },
        { label: "Réponses libres",      href: "quiz.html",        desc: "Formuler la réponse avec ses mots" },
        { label: "Révision par domaine", href: "formations.html",  desc: "Un domaine, un niveau, le mode de son choix" },
        { label: "Vocabulaire anglais",  href: "vocabulaire.html", desc: "Glossaire et quiz français vers anglais" },
        { label: "Carnet d'erreurs",     href: "trainer.html#/notebook", desc: "Reprendre les questions ratées des cours" }
      ]},

    { id: "cours", label: "Cours", href: "cours.html", icon: "cap",
      desc: "Comprendre avant de retenir", items: [
        { label: "Plan de travail",        href: "cours.html#parcours", desc: "Six étapes, dans l'ordre" },
        { label: "Fiches d'étude",         href: "etude.html", aussi: ["etude.html#*"], desc: "L'essentiel d'un sujet et ses pièges" },
        { label: "Cours de certification", href: "cours.html#certification",
          aussi: ["trainer.html", "trainer.html#/*"], desc: "AZ-305, PCDE et Terraform, par domaine d'examen" },
        { label: "Labs pratiques",         href: "cours.html#labs", desc: "Six labs Terraform avec solution commentée" },
        { label: "Ressources externes",    href: "cours.html#externe", desc: "Livres, labs et guides gratuits" }
      ]},

    { id: "architecture", label: "Architecture", href: "landing-zone.html", icon: "plan",
      desc: "Plans interactifs de landing zones", items: [
        { label: "Landing zone Azure",        href: "landing-zone.html#azure", famille: "azure",
          aussi: ["landing-zone.html", "landing-zone.html#*"], desc: "Hub-and-spoke, 11 flux d'accès pas à pas" },
        { label: "Landing zone Google Cloud", href: "landing-zone.html#gcp", famille: "gcp",
          aussi: ["landing-zone.html#*-g"], desc: "Shared VPC, dossiers et projets, pare-feu distribué" },
        { label: "Comparatif Azure ↔ GCP",    href: "landing-zone.html#comparaison",
          aussi: ["landing-zone.html#*-c"], desc: "Chaque brique et son équivalent" }
      ]},

    { id: "documentation", label: "Documentation", href: "documentation.html", icon: "doc",
      desc: "L'essentiel de chaque domaine et les références officielles",
      items: docs.map(d => ({ label: d.court, href: "documentation.html#" + d.id,
        famille: d.couleur || undefined, desc: d.accroche })) }
  ];
}

module.exports = { FAMILLES, LIENS, FAMILLE_DE, construireNavigation };
