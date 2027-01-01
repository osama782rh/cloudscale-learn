/** Mesure du biais de longueur sur toutes les banques à choix : QCM, simulateurs, entraîneur.
    Une bonne réponse nettement plus longue que les autres se devine sans réfléchir.
    Utilisé par verifier.js et audit.js. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const racine = path.join(__dirname, "..");

/* À partir de ce rapport (bonne réponse / plus long distracteur), la question est à reprendre. */
const SEUIL = 1.3;

const longueur = s => String(s).replace(/<[^>]+>/g, "").replace(/&\w+;/g, "x").replace(/`|\*\*/g, "").length;

function banqueQcm() {
  const fenetre = {}, dir = path.join(racine, "qcm");
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort())
    vm.runInNewContext(fs.readFileSync(path.join(dir, f), "utf8"), { window: fenetre });
  return (fenetre.QCM || []).map(q => ({ src: "qcm", id: q.id, choix: q.choix, bonne: q.bonne }));
}

/* Les simulateurs déclarent « const QUESTIONS = [ … ] » dans leur page.
   La version anglaise est mesurée à part : une traduction peut allonger une réponse. */
function banquesCertif(id) {
  const anglais = fs.existsSync(path.join(racine, "certifs", id, "index-en.html"));
  return [...banqueCertif(id, "index.html", id), ...(anglais ? banqueCertif(id, "index-en.html", id + " (anglais)") : [])];
}
function banqueCertif(id, page, src) {
  const html = fs.readFileSync(path.join(racine, "certifs", id, page), "utf8");
  const debut = html.indexOf("[", html.indexOf("const QUESTIONS = ["));
  for (let fin = html.indexOf("\n]", debut); fin > 0; fin = html.indexOf("\n]", fin + 1)) {
    try {
      return vm.runInNewContext("(" + html.slice(debut, fin + 2) + ")")
        .filter(q => q.choices).map(q => ({ src, id: q.id, choix: q.choices, bonne: q.answer }));
    } catch (e) { /* pas encore la bonne accolade */ }
  }
  throw new Error("QUESTIONS introuvable dans certifs/" + id + "/" + page);
}

/* L'entraîneur est relu dans ses fichiers Markdown : une seule bonne réponse, sinon on passe. */
function banqueEntraineur() {
  const out = [], dir = path.join(racine, "contenus");
  for (const parcours of fs.readdirSync(dir).filter(d => fs.statSync(path.join(dir, d)).isDirectory()))
    for (const f of fs.readdirSync(path.join(dir, parcours)).filter(f => /^questions.*\.md$/.test(f)))
      for (const bloc of fs.readFileSync(path.join(dir, parcours, f), "utf8").split(/^(?=### Q\d+\s*$|\*\*[A-Z]\d+\.\*\*)/m).slice(1)) {
        const choix = [...bloc.split("<details>")[0].matchAll(/^\s*-\s+[A-E]\.\s+(.*)$/gm)].map(m => m[1]);
        const rep = bloc.match(/<\/summary>\s*\*\*([A-E])\.\*\*/);
        if (choix.length > 1 && rep) out.push({
          src: "entraîneur " + parcours, id: f.replace(/\.md$/, "") + " " + bloc.match(/Q?\w+/)[0],
          choix, bonne: rep[1].charCodeAt(0) - 65 });
      }
  return out;
}

function mesurer() {
  const questions = [...banqueQcm(),
    ...fs.readdirSync(path.join(racine, "certifs")).flatMap(banquesCertif), ...banqueEntraineur()];
  const groupes = {}, aReprendre = [];
  for (const q of questions) {
    const L = q.choix.map(longueur), b = L[q.bonne], max = Math.max(...L.filter((_, i) => i !== q.bonne));
    const g = groupes[q.src] || (groupes[q.src] = { n: 0, plusLongue: 0, biais: 0 });
    g.n++;
    if (b > max) g.plusLongue++;
    // l'écart minimal évite de signaler les réponses d'un ou deux mots (« Admin » / « Contributor »)
    if (b / max >= SEUIL && b - max > 8) { g.biais++; aReprendre.push({ ...q, rapport: b / max }); }
  }
  return { questions, groupes, aReprendre: aReprendre.sort((x, y) => y.rapport - x.rapport) };
}

module.exports = { mesurer, longueur, SEUIL };
