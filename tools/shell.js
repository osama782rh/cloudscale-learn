/**
 * Injection de la coquille CloudScale Learn (thème, barre latérale, fil d'Ariane,
 * recherche) dans une page HTML quelconque.
 *
 * L'injection est idempotente : les blocs sont délimités par des marqueurs
 * CSL:HEAD / CSL:FOOT et remplacés s'ils existent déjà.
 *
 * Les fichiers de assets/ sont appelés avec leur empreinte (`shell.css?v=1a2b3c4d`).
 * Une page neuve demande donc toujours les feuilles et scripts qui vont avec elle,
 * même si le service worker garde encore ceux du déploiement précédent.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ASSETS = path.join(__dirname, "..", "assets");
const MARK_HEAD_A = "<!--CSL:HEAD-->";
const MARK_HEAD_B = "<!--/CSL:HEAD-->";
const MARK_FOOT_A = "<!--CSL:FOOT-->";
const MARK_FOOT_B = "<!--/CSL:FOOT-->";

/* À appeler une fois les fichiers générés de assets/ écrits. */
const empreintes = {};
function version(nom) {
  if (!empreintes[nom]) {
    empreintes[nom] = crypto.createHash("sha1")
      .update(fs.readFileSync(path.join(ASSETS, nom))).digest("hex").slice(0, 8);
  }
  return nom + "?v=" + empreintes[nom];
}

function bloc(a, b, contenu) {
  return a + "\n" + contenu + "\n" + b;
}

function remplacerOuInserer(html, a, b, contenu, ancre) {
  const i = html.indexOf(a);
  if (i !== -1) {
    const j = html.indexOf(b, i);
    if (j !== -1) return html.slice(0, i) + bloc(a, b, contenu) + html.slice(j + b.length);
  }
  const k = html.indexOf(ancre);
  if (k === -1) throw new Error("ancre introuvable dans la page : " + ancre);
  return html.slice(0, k) + bloc(a, b, contenu) + "\n" + html.slice(k);
}

/* Pose class="csl-shell" et l'éditeur sur <html>, sans toucher aux autres attributs. */
function marquerRacine(html, famille) {
  return html.replace(/<html([^>]*)>/, (m, attrs) => {
    const reste = attrs.replace(/\s+class="csl-shell"/, "").replace(/\s+data-fam="[^"]*"/, "");
    return `<html${reste} class="csl-shell"${famille ? ` data-fam="${famille}"` : ""}>`;
  });
}

/**
 * @param {string} html     page complète
 * @param {number} depth    profondeur du fichier par rapport à la racine du site
 *                          (0 pour index.html, 2 pour certifs/az104/index.html)
 * @param {string} famille  éditeur de la page (azure, aws…), facultatif
 * @param {object} autre    même page dans l'autre langue : { lang: "en", href: "index-en.html" }, facultatif
 */
function injectShell(html, depth = 0, famille = "", autre = null) {
  const p = "../".repeat(depth);

  const head = [
    `<meta name="theme-color" content="#12161f">`,
    `<link rel="stylesheet" href="${p}assets/${version("theme.css")}">`,
    `<link rel="stylesheet" href="${p}assets/${version("shell.css")}">`,
    `<link rel="manifest" href="${p}manifest.webmanifest">`,
    `<link rel="icon" href="${p}icone.svg">`,
    ...(autre ? [`<link rel="alternate" hreflang="${autre.lang}" href="${autre.href}">`] : []),
    `<script src="${p}assets/${version("data.js")}"></script>`,
    ...(/<html[^>]*\slang="en"/.test(html) ? [`<script src="${p}assets/${version("anglais.js")}"></script>`] : [])
  ].join("\n");

  const foot = [
    `<script src="${p}assets/${version("shell.js")}" data-csl-root="${p || "./"}" data-csl-index="${p}assets/${version("recherche.js")}"></script>`,
    `<script>`,
    `if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost")){`,
    `  addEventListener("load",()=>navigator.serviceWorker.register("${p}sw.js").catch(()=>{}));`,
    `}`,
    `</script>`
  ].join("\n");

  html = marquerRacine(html, famille);
  html = remplacerOuInserer(html, MARK_HEAD_A, MARK_HEAD_B, head, "</head>");
  html = remplacerOuInserer(html, MARK_FOOT_A, MARK_FOOT_B, foot, "</body>");

  /* Feuilles et scripts propres à la page. */
  return html.replace(/((?:href|src)="(?:\.\.\/)*assets\/)([\w-]+\.(?:css|js))(?:\?v=[0-9a-f]+)?"/g,
    (m, avant, nom) => avant + version(nom) + '"');
}

module.exports = { injectShell, version };
