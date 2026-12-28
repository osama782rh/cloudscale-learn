/**
 * Index de la recherche du site : assets/recherche.js, chargé à la première ouverture
 * de la recherche.
 *
 * Une entrée : [type, titre, description, adresse, mots-clés facultatifs].
 * Les types et leur poids sont dans assets/shell.js (POIDS).
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const texte = s => String(s || "").replace(/<[^>]+>/g, "").replace(/[{}]/g, "")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
  .replace(/\s+/g, " ").trim();
const court = (s, n = 150) => { s = texte(s); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s; };

/* Les données des plans sont de simples constantes dans la page : on les évalue hors du navigateur. */
function donneesPlans(racine) {
  const lignes = fs.readFileSync(path.join(racine, "src", "landing-zone.html"), "utf8").split("\n");
  const a = lignes.findIndex(l => l.startsWith("const LANG=")), b = lignes.findIndex(l => l.startsWith("const UI="));
  if (a === -1 || b === -1) throw new Error("données introuvables dans src/landing-zone.html");
  const sections = [...lignes.join("\n").matchAll(/<section class="sec" id="([^"]+)"[^>]*>[\s\S]*?<h2[^>]*>([\s\S]*?)<\/h2>/g)]
    .map(m => ({ id: m[1], titre: texte(m[2]) }));
  return Object.assign(vm.runInNewContext(lignes.slice(a, b).join("\n") + "\n;({AZD,GC,CMP,DIFF})", {}), { sections });
}

function construireIndex({ racine, nav, docs, fiches, certif, labs, externe, glossaire, domaines, catalogue }) {
  const E = [];
  const ajouter = (type, t, d, u, cles) => E.push(cles ? [type, texte(t), court(d), u, texte(cles)] : [type, texte(t), court(d), u]);

  nav.forEach(e => {
    ajouter("Page", e.label, e.desc, e.href);
    if (e.id === "quiz" || e.id === "cours" || e.id === "architecture")
      e.items.forEach(it => ajouter("Page", it.label, it.desc, it.href));
  });

  const examen = Object.fromEntries(catalogue.map(c => [c.url, c]));
  nav.find(e => e.id === "certifications").groupes.forEach(g => g.items.forEach(it => {
    const c = examen[it.href];
    ajouter("Certification", it.code ? it.code + " " + it.label : it.label, c ? c.titre + ". " + c.desc : it.desc, it.href,
      g.label + " examen simulateur quiz");
  }));

  fiches.forEach(f => ajouter("Fiche", f.titre, f.lead, "etude.html#" + f.id,
    [...f.html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(m => texte(m[1])).join(" · ")));
  certif.forEach(c => ajouter("Cours", c.titre, c.desc, `trainer.html#/course/${c.track}/${encodeURIComponent(c.doc)}`, c.pour));
  labs.forEach(l => ajouter("Lab", `Lab ${l.n} : ${l.titre}`, l.quoi, "cours.html#labs", "terraform pratique " + l.cloud));
  domaines.forEach(d => ajouter("Quiz", "Réviser " + d.titre, "Quiz par niveau : " + d.doms.join(", "), "formations.html#" + d.id));

  docs.forEach(d => {
    ajouter("Page", "Documentation " + d.titre, d.accroche, "documentation.html#" + d.id);
    d.memo.forEach(([k, v]) => ajouter("L'essentiel", k + " (" + d.titre + ")", v, "documentation.html#" + d.id));
    d.liens.forEach(g => g.l.forEach(x => ajouter("Référence", x.t, x.d, x.u, d.titre + " " + g.g)));
  });
  externe.forEach(g => g.l.forEach(x => ajouter("Référence", x.t, x.d, x.u, g.g)));

  const P = donneesPlans(racine);
  P.sections.forEach(s => {
    const plan = s.id.endsWith("-g") ? "Google Cloud" : s.id.endsWith("-c") ? "Azure ↔ Google Cloud" : "Azure";
    ajouter("Plan", s.titre + " (" + plan + ")", "Landing zone " + plan, "landing-zone.html#" + s.id, "architecture");
  });
  [["", "Azure", P.AZD], ["-g", "Google Cloud", P.GC]].forEach(([suf, nom, D]) => {
    D.F.forEach(f => ajouter("Plan", f.t + " (" + nom + ")", f.sum, "landing-zone.html#flux" + suf, "flux ports " + f.n));
    D.GL.forEach(([t, d]) => ajouter("Glossaire", t, d, "landing-zone.html#glossaire" + suf, nom));
  });
  P.CMP.forEach(z => z.items.forEach(([quoi, az, gc, , note]) =>
    ajouter("Comparatif", az + " ↔ " + gc, quoi + ". " + note, "landing-zone.html#table-c", z.z)));

  glossaire.TERMES.forEach(x => ajouter("Glossaire", x.t, x.fr, "vocabulaire.html#glossaire", "anglais vocabulaire"));
  return E;
}

module.exports = { construireIndex };
