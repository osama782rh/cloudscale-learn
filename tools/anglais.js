/**
 * Version anglaise des simulateurs : certifs/<id>/index-en.html.
 *
 * La page anglaise est toujours dérivée de la page française. Ne viennent de en/ que
 * les textes : en/certifs/<id>.js pour les questions, en/interface.js pour les boutons
 * et les messages. Le moteur, les niveaux, les bonnes réponses et les clés du
 * localStorage restent communs, donc la progression est la même dans les deux langues.
 *
 * Tout écart (question sans traduction, nombre de choix différent, phrase oubliée)
 * lève une erreur : une page anglaise à moitié traduite n'est jamais publiée.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const racine = path.join(__dirname, "..");
const DONNEES = ["QUESTIONS", "SCENARIOS", "LABS"];
/* Signes qui trahissent un texte resté en français. */
const FRANCAIS = /[àâäçéèêëîïôöùûüœ«»]|\b(?:les|des|une|est|avec|dans|quelle?s?|cette|sont|tes|ton|aux?)\b|[a-z)] [:!?](?=\s|$)/i;
/* « a ? b : c » est du code, pas de la ponctuation française. */
const enFrancais = t => FRANCAIS.test(t.replace(/<[^>]+>/g, " ").replace(/ \? [^?:]+ : /g, " ").trim());

/* Repère « const NOM = [ … ]; » ou « { … } » et renvoie sa valeur et sa position. */
function constante(html, nom) {
  const m = new RegExp("^const " + nom + " = (?=[\\[{])", "m").exec(html);
  if (!m) return null;
  const debut = m.index + m[0].length, ferme = html[debut] === "[" ? "\n]" : "\n}";
  for (let fin = html.indexOf(ferme, debut); fin > 0; fin = html.indexOf(ferme, fin + 1)) {
    try {
      return { debut, fin: fin + 2, valeur: vm.runInNewContext("(" + html.slice(debut, fin + 2) + ")") };
    } catch (e) { /* pas encore la bonne accolade */ }
  }
  return null;
}

const cle = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const disponible = id => fs.existsSync(path.join(racine, "en", "certifs", id + ".js"));

function traduireDonnees(fr, trad, signaler) {
  const memeTaille = (id, champ, a, b) => {
    if (!Array.isArray(b) || a.length !== b.length) signaler(id + " : « " + champ + " » n'a pas le même nombre d'éléments");
  };
  const connus = (nom, table, ids) => Object.keys(table || {}).filter(k => !ids.includes(k))
    .forEach(k => signaler(nom + " « " + k + " » n'existe plus dans la page française"));

  const QUESTIONS = fr.QUESTIONS.map(q => {
    const t = (trad.questions || {})[q.id];
    if (!t) { signaler(q.id + " : question sans traduction"); return q; }
    const r = { ...q, dom: (trad.domaines || {})[q.dom] || q.dom, q: t.q, explain: t.explain };
    if (!t.q || !t.explain) signaler(q.id + " : question ou explication vide");
    ["choices", "steps"].forEach(c => { if (q[c]) { memeTaille(q.id, c, q[c], t[c]); r[c] = t[c]; } });
    if (q.accept) {
      const vus = new Set();
      r.accept = [...(t.accept || []), ...q.accept].filter(a => !vus.has(cle(a)) && vus.add(cle(a)));
    }
    if (t.code) {
      if ((t.code.match(/____/g) || []).length !== (q.code.match(/____/g) || []).length) signaler(q.id + " : trous différents dans le code");
      r.code = t.code;
    }
    return r;
  });
  connus("question", trad.questions, fr.QUESTIONS.map(q => q.id));

  const SCENARIOS = fr.SCENARIOS && Object.fromEntries(Object.entries(fr.SCENARIOS).map(([k, s]) => {
    const t = (trad.scenarios || {})[k];
    if (!t) signaler("étude de cas " + k + " sans traduction");
    return [k, { ...s, ...t }];
  }));
  connus("étude de cas", trad.scenarios, Object.keys(fr.SCENARIOS || {}));

  const LABS = fr.LABS && fr.LABS.map(l => {
    const t = (trad.labs || {})[l.id];
    if (!t) { signaler(l.id + " : lab sans traduction"); return l; }
    memeTaille(l.id, "steps", l.steps, t.steps);
    return { ...l, ...t };
  });
  connus("lab", trad.labs, (fr.LABS || []).map(l => l.id));

  return { QUESTIONS, SCENARIOS, LABS };
}

/* Une entrée par ligne ; « </ » est échappé pour ne jamais fermer la balise <script>. */
function ecrireConstante(v) {
  const j = x => JSON.stringify(x).replace(/<\//g, "<\\/");
  return Array.isArray(v) ? "[\n" + v.map(j).join(",\n") + "\n]"
    : "{\n" + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ": " + j(x)).join(",\n") + "\n}";
}

/** @returns {string} la page anglaise, sans la coquille (à passer à injectShell) */
function traduireSimulateur(id, html) {
  const erreurs = [], signaler = m => erreurs.push(m);
  const trad = require(path.join(racine, "en", "certifs", id + ".js"));
  const interface_ = require(path.join(racine, "en", "interface.js"));

  /* 1. Les données, remplacées par un repère le temps de traduire le reste. */
  const fr = {};
  const places = DONNEES.map(nom => ({ nom, c: constante(html, nom) })).filter(x => x.c);
  places.forEach(x => { fr[x.nom] = x.c.valeur; });
  places.sort((a, b) => b.c.debut - a.c.debut)
    .forEach(x => { html = html.slice(0, x.c.debut) + "@@" + x.nom + "@@" + html.slice(x.c.fin); });
  const en = traduireDonnees(fr, trad, signaler);

  /* 2. L'interface. Un texte propre à la page doit s'y trouver, sinon la traduction a vieilli. */
  Object.keys(trad.page || {}).filter(k => !html.includes(k))
    .forEach(k => signaler("texte introuvable dans la page française : " + k.slice(0, 70)));
  Object.entries({ ...interface_, ...trad.page }).sort((a, b) => b[0].length - a[0].length)
    .forEach(([a, b]) => { html = html.split(a).join(b); });
  html = html.replace(/<html lang="fr"/, '<html lang="en"');

  /* 3. Rien ne doit rester en français, ni dans la page, ni dans les données. */
  const visible = html.replace(/<!--CSL:(HEAD|FOOT)-->[\s\S]*?<!--\/CSL:\1-->/g, "").replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const textes = [...visible.replace(/<script>[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, "\n").split("\n"),
    ...[...visible.matchAll(/<script>([\s\S]*?)<\/script>/g)].flatMap(m => m[1].match(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g) || [])];
  textes.filter(enFrancais).forEach(t => signaler("resté en français : " + t.slice(0, 90)));
  const chaines = (v, ou) => typeof v === "string" ? [[ou, v]]
    : v && typeof v === "object" ? Object.entries(v).filter(([k]) => !["id", "code", "cli", "accept"].includes(k)).flatMap(([k, x]) => chaines(x, v.id || ou || k)) : [];
  chaines(en, "").filter(([, t]) => enFrancais(t)).forEach(([ou, t]) => signaler(ou + " resté en français : " + t.slice(0, 90)));

  if (erreurs.length) throw new Error("version anglaise de certifs/" + id + " :\n  - " + erreurs.join("\n  - "));
  places.forEach(x => { html = html.replace("@@" + x.nom + "@@", () => ecrireConstante(en[x.nom])); });
  return html;
}

module.exports = { traduireSimulateur, disponible, constante, enFrancais };
