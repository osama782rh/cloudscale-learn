/**
 * CloudScale Learn — génération complète du site.
 *
 *   node build.js            tout : trainer, pages, simulateurs, service worker
 *   node build.js --no-trainer   saute l'appel à python3 (garde trainer.html tel quel)
 *
 * Ce qui est produit :
 *   assets/data.js          navigation, compteurs et catalogue de certifications
 *   assets/recherche.js     index de la recherche du site
 *   assets/anglais.js       textes du menu pour les pages en anglais
 *   *.html à la racine      depuis src/
 *   certifs/<id>/index.html et trainer.html               complétés par la coquille
 *   certifs/<id>/index-en.html   version anglaise, si en/certifs/<id>.js existe
 *   sw.js                   VERSION recalculée à partir du contenu généré
 *
 * Les sources : data/ et qcm/ (questions), fiches/ (fiches d'étude),
 * contenus/ (cours markdown), tools/ (navigation, catalogues documentation et cours),
 * src/ (gabarits), assets/*.css et assets/shell.js (thème et coquille).
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

const root = __dirname;
const { injectShell, version } = require("./tools/shell.js");
const { FAMILLES, LIENS, FAMILLE_DE, construireNavigation } = require("./tools/navigation.js");
const { construireIndex } = require("./tools/recherche.js");
const { DOCS } = require("./tools/documentation.js");
const { PARCOURS, CERTIF, LABS, EXTERNE } = require("./tools/cours.js");
const GLOSSAIRE = require("./tools/glossaire.js");
const ANGLAIS = require("./tools/anglais.js");

const sansTrainer = process.argv.includes("--no-trainer");
const lire = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");
const ecrire = (f, s) => fs.writeFileSync(path.join(root, f), s, "utf8");
const existe = (...p) => fs.existsSync(path.join(root, ...p));

/* ============================================================
   1. Regroupement des domaines pour la révision par domaine
   ============================================================ */
const DOMAINES = [
  { id:"terraform",  titre:"Terraform & IaC",      doms:["Terraform","Ansible"] },
  { id:"kubernetes", titre:"Kubernetes",           doms:["Kubernetes"] },
  { id:"aws",        titre:"AWS",                  doms:["AWS"] },
  { id:"azure",      titre:"Azure",                doms:["Azure"] },
  { id:"cicd",       titre:"CI/CD & GitOps",       doms:["CI/CD","GitOps"] },
  { id:"conteneurs", titre:"Docker & Git",         doms:["Docker","Git"] },
  { id:"linux",      titre:"Linux & Bash",         doms:["Linux"] },
  { id:"reseau",     titre:"Réseau",               doms:["Réseau"] },
  { id:"securite",   titre:"Sécurité & conformité",doms:["Sécurité"] },
  { id:"sre",        titre:"Observabilité & SRE",  doms:["Observabilité","SRE"] },
  { id:"donnees",    titre:"Données & flux",       doms:["SQL","Messagerie"] }
];

/* ============================================================
   2. Catalogue des certifications
   Chaque entrée correspond à un simulateur autonome dans certifs/<id>/index.html,
   dont les questions et les labs sont comptés sur place. `externe:"<clé>"` avec
   une `url` reste possible pour une certification servie par trainer.html.
   `court` est le nom affiché dans le menu, `cours` l'adresse du cours associé.
   `avis` signale un examen retiré, sur le point de l'être ou tout récent : `titre`, `texte`
   et `liens` officiels. Le titre, `resume` et le premier lien s'affichent sur
   certifications.html, l'avis entier en tête du simulateur.
   Le rédiger pour qu'il reste juste avant comme après la date.
   ============================================================ */
const CERTIFS = [
  { id:"az900", famille:"azure",
    code:"AZ-900", court:"Fundamentals", titre:"Azure Fundamentals", domaines:3,
    examen:"40 à 60 questions · 45 min · 700/1000 requis",
    desc:"Le socle cloud et Azure : modèles de service, régions, coûts, gouvernance. Idéal avant l'AZ-104." },

  { id:"az104", famille:"azure",
    code:"AZ-104", court:"Administrator", titre:"Azure Administrator Associate", domaines:5,
    examen:"40 à 60 questions · ~100 min · 700/1000 requis",
    desc:"Identités et gouvernance, stockage, compute, réseau, supervision. L'examen d'administration Azure le plus large." },

  { id:"az204", famille:"azure",
    code:"AZ-204", court:"Developer", titre:"Azure Developer Associate", domaines:5,
    examen:"40 à 60 questions · ~120 min · 700/1000 requis",
    desc:"App Service, Functions, conteneurs, Cosmos DB, Key Vault, Service Bus, Event Grid et APIM.",
    avis:{ titre:"Examen retiré le 31 juillet 2026",
      texte:"Tu ne peux plus passer l'AZ-204 ni renouveler cette certification. Les questions restent ici, car elles servent toujours à apprendre le développement sur Azure. Pearson VUE, qui fait passer les examens Microsoft, cite comme nouvelle certification liée Azure AI Cloud Developer Associate (examen AI-200).",
      liens:[["Examens retirés, chez Microsoft","https://learn.microsoft.com/en-us/credentials/retired-certification-exams"],
             ["Nouvelles certifications, chez Pearson VUE","https://www.pearsonvue.com/us/en/microsoft/updates.html"]] } },

  { id:"az305", famille:"azure", cours:"trainer.html#/course/az/Cours",
    code:"AZ-305", court:"Solutions Architect", titre:"Designing Azure Infrastructure Solutions", domaines:4,
    examen:"40 à 60 questions · ~100 à 120 min · 700/1000 requis",
    desc:"Le niveau conception : identité et gouvernance, données, continuité d'activité, infrastructure. Calculs de SLA, choix de redondance et arbitrages de coût." },

  { id:"az400", famille:"azure",
    code:"AZ-400", court:"DevOps Engineer", titre:"Azure DevOps Engineer Expert", domaines:5,
    examen:"40 à 60 questions · ~150 min · 700/1000 requis",
    desc:"Pipelines, IaC, stratégie de branches, artefacts, sécurité de la chaîne et observabilité.",
    avis:{ titre:"Retrait de l'examen le 1er février 2027",
      texte:"L'examen, la certification et son renouvellement s'arrêtent à cette date : si tu vises l'AZ-400, passe-le avant. Les questions restent ici pour apprendre. Microsoft a annoncé en octobre 2026 un nouvel examen, l'AZ-401 (Agentic DevOps Engineer Expert). Son simulateur est déjà ici.",
      liens:[["Examens retirés, chez Microsoft","https://learn.microsoft.com/en-us/credentials/retired-certification-exams"],
             ["Simulateur AZ-401","../az401/index.html"]] } },

  /* `reprend` : ces questions viennent d'un autre simulateur, le total du site ne les compte qu'une fois. */
  { id:"az401", famille:"azure", reprend:"az400",
    code:"AZ-401", court:"Agentic DevOps", titre:"Agentic DevOps Engineer Expert", domaines:5,
    examen:"40 à 60 questions · ~100 min · 700/1000 requis",
    desc:"La suite de l'AZ-400 : pipelines, sécurité et supervision, avec les agents IA en plus — GitHub Copilot, MCP, Agentic Workflows, Azure SRE Agent.",
    avis:{ titre:"Examen récent, en anglais seulement",
      texte:"Microsoft l'a annoncé en octobre 2026, d'abord en bêta. Sa page ne dit pas encore clairement si la bêta est finie : vérifie-la avant de réserver. Le nombre de questions et la durée affichés ici sont ceux de la plupart des examens Microsoft.",
      liens:[["Page officielle de l'AZ-401","https://learn.microsoft.com/en-us/credentials/certifications/exams/az-401/"],
             ["Guide d'étude","https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-401"]],
      resume:"Vérifie sur sa page s'il est sorti de bêta avant de réserver." } },

  { id:"clf", famille:"aws",
    code:"CLF-C02", court:"Cloud Practitioner", titre:"AWS Cloud Practitioner", domaines:4,
    examen:"65 questions · 90 min · 700/1000 requis",
    desc:"Le socle AWS : concepts, responsabilité partagée, services clés, facturation et support." },

  { id:"aws-devops", famille:"aws",
    code:"DOP-C02", court:"DevOps Engineer Pro", titre:"AWS DevOps Engineer – Professional", domaines:6,
    examen:"75 questions · 180 min · 750/1000 requis",
    desc:"CI/CD, IaC CloudFormation et CDK, résilience, supervision, sécurité et gouvernance multi-comptes." },

  { id:"gcp-devops", famille:"gcp", cours:"trainer.html#/course/gcp/Cours",
    code:"PCDE", court:"Cloud DevOps Engineer", titre:"Google Cloud Professional Cloud DevOps Engineer", domaines:5,
    examen:"50 à 60 questions · 120 min · niveau Professional",
    desc:"SRE et budgets d'erreur, CI/CD sur Cloud Build et Cloud Deploy, GKE, observabilité, agents IA et coût des modèles. Pondération du guide officiel du 23 novembre 2026." },

  { id:"terraform", famille:"hashi", cours:"trainer.html#/course/tf/Cours",
    code:"HCTA-004", court:"Terraform Associate", titre:"HashiCorp Terraform Associate", domaines:9,
    examen:"57 questions · 60 min · closed book",
    desc:"Langage, état, modules et patrons multi-environnements. Un cours avancé complète le simulateur pour l'IaC de l'AZ-401." },

  { id:"pl300", famille:"fabric",
    code:"PL-300", court:"Power BI Data Analyst", titre:"Microsoft Power BI Data Analyst", domaines:4,
    examen:"40 à 60 questions · 100 min · 700/1000 requis",
    desc:"Le métier d'analyste : préparer en Power Query, modéliser en étoile, écrire le DAX, construire des rapports lisibles, puis publier et sécuriser." },

  { id:"dp600", famille:"fabric",
    code:"DP-600", court:"Fabric Analytics Engineer", titre:"Implementing Analytics Solutions Using Microsoft Fabric", domaines:3,
    examen:"40 à 60 questions · 100 min · 700/1000 requis",
    desc:"Le parcours data de Fabric : OneLake, lakehouse et warehouse, préparation en T-SQL, KQL et Spark, modèles sémantiques en Direct Lake, sécurité et cycle de vie." },

  { id:"cka", famille:"k8s",
    code:"CKA", court:"Kubernetes Administrator", titre:"Certified Kubernetes Administrator", domaines:5,
    examen:"15 à 20 tâches 100 % pratiques · 2 h · 66 % requis",
    desc:"Format à part : des drills de commandes kubectl à taper, pas des QCM, plus des labs sur cluster réel." }
];

/* ============================================================
   3. Chargement des banques de questions et des fiches
   ============================================================ */
function charger(fichiers, cle) {
  const sandbox = {};
  global.window = sandbox;
  fichiers.forEach(f => { delete require.cache[require.resolve(f)]; require(f); });
  const banque = sandbox[cle] || [];
  delete global.window;
  return banque;
}
function fichiersDe(dossier) {
  return fs.readdirSync(path.join(root, dossier))
    .filter(f => f.endsWith(".js")).sort()
    .map(f => path.join(root, dossier, f));
}

const LIBRE  = charger(fichiersDe("data"),   "QBANK");
const QCM    = charger(fichiersDe("qcm"),    "QCM");
const FICHES = charger(fichiersDe("fiches"), "FICHES");

function idsParNiveau(banque, doms) {
  const out = [];
  for (let l = 1; l <= 10; l++) {
    out.push(banque.filter(q => q.lvl === l && doms.includes(q.dom)).map(q => q.id));
  }
  return out;
}
const INDEX = DOMAINES.map(f => ({
  id: f.id, titre: f.titre, doms: f.doms,
  libre: idsParNiveau(LIBRE, f.doms),
  qcm: idsParNiveau(QCM, f.doms)
}));

/* ============================================================
   4. Module de certification (trainer.html) et ses compteurs
   ============================================================ */
let TRAINER = { gcp: 0, az: 0, tf: 0, total: 0, cours: 0 };
if (!sansTrainer) {
  try {
    const out = execFileSync("python3", [path.join(root, "contenus", "build-trainer.py")], { encoding: "utf8" });
    console.log("Module de certification :\n  " + out.trim().split("\n").slice(-2).join("\n  "));
  } catch (e) {
    console.warn("  ! python3 indisponible ou en erreur : trainer.html n'a pas été régénéré.");
  }
}
if (existe("assets", "trainer-counts.json")) {
  TRAINER = Object.assign(TRAINER, JSON.parse(lire("assets", "trainer-counts.json")));
}

/* ============================================================
   5. Statistiques des simulateurs de certification
   On isole les tableaux de premier niveau et on compte les objets à id,
   sans exécuter le HTML.
   ============================================================ */
function statistiques(html) {
  const releve = (nom) => {
    const debut = html.indexOf("const " + nom + " = [");
    if (debut === -1) return [];
    let i = html.indexOf("[", debut), profondeur = 0, fin = -1;
    for (let j = i; j < html.length; j++) {
      const c = html[j];
      if (c === "[") profondeur++;
      else if (c === "]") { profondeur--; if (profondeur === 0) { fin = j; break; } }
    }
    if (fin === -1) return [];
    return html.slice(i, fin).match(/(?:^|[\s{,])id\s*:\s*["'][^"']+/g) || [];
  };
  const ids = releve("QUESTIONS").map(m => m.replace(/^[\s\S]*["']/, ""));
  return { questions: ids.length, labs: releve("LABS").length, ids };
}

const rapportCertifs = [];
const CATALOGUE = [];

const idsParCertif = {};
let repetees = 0;
CERTIFS.forEach(c => {
  const base = {
    id: c.id, code: c.code, court: c.court, titre: c.titre, desc: c.desc, famille: c.famille,
    examen: c.examen, domaines: c.domaines, cours: c.cours, avis: c.avis
  };

  if (c.externe) {
    CATALOGUE.push(Object.assign(base, {
      questions: TRAINER[c.externe] || 0, labs: 0, url: c.url
    }));
    return;
  }

  const fichier = path.join(root, "certifs", c.id, "index.html");
  if (!fs.existsSync(fichier)) {
    console.warn("  ! simulateur introuvable, ignoré :", "certifs/" + c.id + "/index.html");
    return;
  }
  const html = fs.readFileSync(fichier, "utf8");
  const s = statistiques(html);
  if (!s.questions) console.warn("  ! aucune question détectée dans certifs/" + c.id);

  /* Clé de la répétition espacée : les pages y lisent la progression. */
  const srs = (html.match(/LS_SRS = "([^"]+)"/) || [])[1];
  if (!srs) console.warn("  ! progression introuvable dans certifs/" + c.id);

  idsParCertif[c.id] = new Set(s.ids);
  if (c.reprend) repetees += s.ids.filter(id => idsParCertif[c.reprend].has(id)).length;

  rapportCertifs.push({ id: c.id, questions: s.questions, labs: s.labs, ko: Math.round(html.length / 1024) });
  CATALOGUE.push(Object.assign(base, {
    questions: s.questions, labs: s.labs, srs, url: "certifs/" + c.id + "/index.html"
  }));
});

/* ============================================================
   6. assets/data.js et assets/recherche.js — ce que lisent toutes les pages
   ============================================================ */
const COMPTEURS = {
  qcm: QCM.length,
  libre: LIBRE.length,
  domaines: INDEX.length,
  fiches: FICHES.length,
  docs: DOCS.reduce((n, d) => n + d.liens.reduce((m, g) => m + g.l.length, 0), 0),
  cours: FICHES.length + CERTIF.length,
  labs: LABS.length,
  certifs: CATALOGUE.length,
  certifsQuestions: CATALOGUE.reduce((n, c) => n + c.questions, 0) - repetees,
  vocab: GLOSSAIRE.TERMES.filter(t => t.quiz !== false).length,
  trainer: TRAINER.total,
  tf: TRAINER.tf
};
CATALOGUE.forEach(c => { COMPTEURS[c.id] = c.questions; });

const NAV = construireNavigation(CATALOGUE, DOCS);

/* Pages qui existent aussi en anglais : la coquille y renvoie depuis une page anglaise. */
const PAGES_EN = ["landing-zone.html", ...CATALOGUE.filter(c => ANGLAIS.disponible(c.id)).map(c => c.url)];
const INDEX_RECHERCHE = construireIndex({ racine: root, nav: NAV, docs: DOCS, fiches: FICHES, certif: CERTIF, labs: LABS,
  externe: EXTERNE, glossaire: GLOSSAIRE, domaines: DOMAINES, catalogue: CATALOGUE });

ecrire("assets/data.js",
  "/* Généré par build.js — ne pas éditer à la main. */\n" +
  "window.CSL_COUNTS = " + JSON.stringify(COMPTEURS, null, 2) + ";\n" +
  "window.CSL_CERTIFS = " + JSON.stringify(CATALOGUE) + ";\n" +
  "window.CSL_FAMILLES = " + JSON.stringify(FAMILLES) + ";\n" +
  "window.CSL_NAV = " + JSON.stringify(NAV) + ";\n" +
  "window.CSL_LIENS = " + JSON.stringify(LIENS) + ";\n" +
  "window.CSL_FAMILLE_DE = " + JSON.stringify(FAMILLE_DE) + ";\n" +
  "window.CSL_EN = " + JSON.stringify(PAGES_EN) + ";\n");

ecrire("assets/recherche.js",
  "/* Généré par build.js — ne pas éditer à la main. */\n" +
  "window.CSL_RECHERCHE = [\n" + INDEX_RECHERCHE.map(e => JSON.stringify(e)).join(",\n") + "\n];\n");

const COQUILLE_EN = require("./en/coquille.js");
ecrire("assets/anglais.js",
  "/* Généré par build.js — ne pas éditer à la main. */\n" +
  "window.CSL_TEXTES = " + JSON.stringify(COQUILLE_EN) + ";\n");

/* L'avis du catalogue se pose en tête de l'accueil du simulateur, et disparaît avec lui. */
function poserAvis(html, avis) {
  html = html.replace(/<!--CSL:AVIS-->[\s\S]*?<!--\/CSL:AVIS-->\n/, "");
  if (!avis) return html;
  const liens = avis.liens.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(" · ");
  const bloc = `<!--CSL:AVIS-->\n    <div class="avis" role="note"><b>${avis.titre}</b>\n      <p>${avis.texte}</p>\n      <p>${liens}</p></div>\n<!--/CSL:AVIS-->\n`;
  const accueil = /<div id="screen-home"[^>]*>\n/;
  if (!accueil.test(html)) throw new Error("accueil du simulateur introuvable : l'avis ne peut pas être posé");
  return html.replace(accueil, m => m + bloc);
}

/* La coquille est injectée dans les simulateurs une fois ces deux fichiers écrits :
   chaque page les appelle avec leur empreinte. */
const anglaises = [];
CATALOGUE.filter(c => c.srs).forEach(c => {
  const f = path.join("certifs", c.id, "index.html"), en = ANGLAIS.disponible(c.id);
  const html = poserAvis(lire(f), c.avis);
  ecrire(f, injectShell(html, 2, c.famille, en && { lang: "en", href: "index-en.html" }));
  if (!en) return;
  ecrire(path.join("certifs", c.id, "index-en.html"),
    injectShell(ANGLAIS.traduireSimulateur(c.id, html), 2, c.famille, { lang: "fr", href: "index.html" }));
  anglaises.push(c.code);
});

/* ============================================================
   7. Génération des pages depuis src/
   ============================================================ */
const PAGES = ["index.html", "certifications.html", "entrainement.html", "qcm.html", "quiz.html",
               "formations.html", "vocabulaire.html", "cours.html", "etude.html",
               "landing-zone.html", "landing-zone-en.html", "documentation.html"];

function construire(nom) {
  let html = lire("src", nom);

  html = html.replace("/*__INDEX__*/", () => "const INDEX = " + JSON.stringify(INDEX) + ";");

  html = html.replace("/*__DOCS__*/", () => "const DOCS = " + JSON.stringify(DOCS) + ";");

  html = html.replace("/*__GLOSSAIRE__*/", () =>
    Object.entries(GLOSSAIRE).map(([k, v]) => "const " + k + " = " + JSON.stringify(v) + ";").join("\n"));

  html = html.replace("/*__COURS__*/", () =>
    "const PARCOURS = " + JSON.stringify(PARCOURS) + ";\n" +
    "const CERTIF = "   + JSON.stringify(CERTIF)   + ";\n" +
    "const LABS = "     + JSON.stringify(LABS)     + ";\n" +
    "const EXTERNE = "  + JSON.stringify(EXTERNE)  + ";\n" +
    "const FICHES = "   + JSON.stringify(FICHES.map(f => ({ id: f.id, titre: f.titre, lead: f.lead || "" }))) + ";");

  /* <!--__BANQUE:dossier__--> : inline tous les .js du dossier */
  html = html.replace(/<!--__BANQUE:([a-z]+)__-->/g, (m, dossier) => {
    const fichiers = fichiersDe(dossier);
    return fichiers.map(p =>
      `<script>\n/* ${dossier}/${path.basename(p)} */\n${fs.readFileSync(p, "utf8")}\n</script>`).join("\n");
  });

  /* Les <script src="…js"> locaux sont inlinés : la page reste autonome. */
  html = html.replace(/<script src="((?!https?:|\/\/|assets\/)[^"]+\.js)"><\/script>\s*/g, (m, rel) => {
    const p = path.join(root, rel);
    if (!fs.existsSync(p)) { console.warn("  ! introuvable, ignoré :", rel); return ""; }
    return `<script>\n/* ${rel} */\n${fs.readFileSync(p, "utf8")}\n</script>\n`;
  });

  html = injectShell(html, 0);
  ecrire(nom, html);
  return (fs.statSync(path.join(root, nom)).size / 1024).toFixed(0);
}

console.log("\nPages générées :");
PAGES.forEach(p => console.log(`  ✓ ${p.padEnd(22)} ${construire(p)} Ko`));

/* trainer.html : généré par python, on y ajoute la coquille. */
if (existe("trainer.html")) {
  ecrire("trainer.html", injectShell(lire("trainer.html"), 0));
  console.log(`  ✓ ${"trainer.html".padEnd(22)} ${(fs.statSync(path.join(root, "trainer.html")).size / 1024).toFixed(0)} Ko`);
}

/* ============================================================
   8. Service worker : VERSION dérivée du contenu généré
   ============================================================ */
const PRECACHE = ["./", ...[...PAGES, "trainer.html"].map(p => "./" + p),
  ...["theme.css", "shell.css", "page.css", "simulateur.css", "shell.js", "data.js", "anglais.js", "progression.js", "recherche.js"]
    .map(f => "./assets/" + version(f)),
  "./manifest.webmanifest", "./icone.svg"];

/* L'empreinte couvre le contenu préchargé, la liste elle-même et la stratégie
   du service worker. Sans ce dernier point, changer la façon de servir le cache
   laisserait VERSION inchangée, donc les anciens caches en place. La ligne
   VERSION et le bloc FICHIERS sont neutralisés avant le calcul : tous deux sont
   réécrits juste après, et les inclure rendrait l'empreinte instable d'un build
   au suivant. */
let sw = lire("sw.js");
const strategie = sw
  .replace(/const VERSION = "[^"]*";/, "")
  .replace(/const FICHIERS = \[[\s\S]*?\];/, "");

const empreinte = crypto.createHash("sha1");
PRECACHE.forEach(f => {
  const p = path.join(root, f.replace("./", "").split("?")[0]);
  if (f !== "./" && fs.existsSync(p)) empreinte.update(fs.readFileSync(p));
});
empreinte.update(PRECACHE.join("\n"));
empreinte.update(strategie);
const VERSION = "cloudscale-" + empreinte.digest("hex").slice(0, 8);

sw = sw.replace(/const VERSION = "[^"]*";/, `const VERSION = "${VERSION}";`)
       .replace(/const FICHIERS = \[[\s\S]*?\];/,
         "const FICHIERS = [\n  " + PRECACHE.map(f => JSON.stringify(f)).join(",\n  ") + "\n];");
ecrire("sw.js", sw);
console.log(`\nService worker : VERSION = ${VERSION} (${PRECACHE.length} fichiers préchargés)`);

/* ============================================================
   9. Rapport
   ============================================================ */
console.log("\nSimulateurs de certification :");
rapportCertifs.forEach(r =>
  console.log(`  ${r.id.padEnd(12)} ${String(r.questions).padStart(4)} questions · ${String(r.labs).padStart(2)} labs · ${r.ko} Ko`));
console.log(`  trainer      ${String(TRAINER.total).padStart(4)} questions · parcours AZ-305 ${TRAINER.az}, PCDE ${TRAINER.gcp}, Terraform ${TRAINER.tf}`);

console.log("\nCouverture par domaine (niveaux non vides / 10) :");
INDEX.forEach(f => {
  const nq = f.qcm.filter(a => a.length).length;
  const nl = f.libre.filter(a => a.length).length;
  const tot = f.qcm.flat().length + f.libre.flat().length;
  console.log(`  ${f.titre.padEnd(24)} ${String(tot).padStart(4)} questions · QCM ${nq}/10 · libre ${nl}/10${(nq < 10 || nl < 10) ? "  ← trous" : ""}`);
});

/* Une entrée du menu, du plan de travail ou de la recherche qui ne mène nulle part arrête le build. */
const adresses = [
  ...NAV.flatMap(e => [e, ...(e.items || []), ...(e.groupes || []).flatMap(g => [g, ...g.items])]).map(x => x.href),
  ...Object.values(LIENS).flat().map(l => l.href),
  ...PARCOURS.flatMap(e => e.faire.map(f => f[1])),
  ...INDEX_RECHERCHE.map(e => e[3]).filter(u => !/^https?:/.test(u))
];
const mortes = [...new Set(adresses.filter(u => !existe(u.split("#")[0])))];
const sansAnglais = [...new Set([
  ...NAV.flatMap(e => [e.desc, ...[e, ...(e.items || []), ...(e.groupes || []).flatMap(g => [g, ...g.items])].map(x => x.label)]),
  ...Object.values(LIENS).flat().map(l => l.label)
])].filter(s => !COQUILLE_EN[s] && ANGLAIS.enFrancais(s));
if (sansAnglais.length) console.warn("\n  ! menu sans traduction anglaise (en/coquille.js) : " + sansAnglais.join(", "));
if (mortes.length) { console.error("\nAdresses introuvables : " + mortes.join(", ")); process.exitCode = 1; }

console.log(`\nEn anglais : ${anglaises.join(", ") || "aucun simulateur"}`);
console.log(`Recherche : ${INDEX_RECHERCHE.length} entrées, ${(fs.statSync(path.join(root, "assets/recherche.js")).size / 1024).toFixed(0)} Ko`);
console.log(`Total : ${QCM.length} QCM, ${LIBRE.length} réponses libres, ${COMPTEURS.certifsQuestions} questions de certification,`);
console.log(`        ${FICHES.length} fiches, ${COMPTEURS.docs} références de documentation, ${CATALOGUE.length} certifications.`);
