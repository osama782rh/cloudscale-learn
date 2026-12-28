/** Contrôle d'intégrité des banques et longueur des réponses. Usage : node verifier.js */
const fs = require("fs"), path = require("path");
const { mesurer, SEUIL } = require("./tools/biais.js");

function load(dir, key) {
  const s = {};
  global.window = s;
  fs.readdirSync(path.join(__dirname, dir)).filter(f => f.endsWith(".js")).sort()
    .forEach(f => {
      const p = path.join(__dirname, dir, f);
      delete require.cache[require.resolve(p)];
      require(p);
    });
  const b = s[key] || [];
  delete global.window;
  return b;
}

const L = load("data", "QBANK"), Q = load("qcm", "QCM");

const ids = [...L, ...Q].map(q => q.id);
const dbl = [...new Set(ids.filter((v, i) => ids.indexOf(v) !== i))];

const koQ = Q.filter(q => !Array.isArray(q.choix) || q.choix.length < 3
  || typeof q.bonne !== "number" || q.bonne < 0 || q.bonne >= q.choix.length
  || new Set(q.choix.map(String)).size !== q.choix.length
  || q.choix.some(c => !String(c).trim()));

const koL = L.filter(q => !q.q || (!(q.accept && q.accept.length) && !(q.must && q.must.length)) || !q.lvl || !q.dom);
const sansExpl = [...L, ...Q].filter(q => !String(q.explain || "").trim());

console.log(`libres : ${L.length}   QCM : ${Q.length}   total : ${L.length + Q.length}`);
console.log(`ids dupliqués    : ${dbl.length}`, dbl.slice(0, 5));
console.log(`structure KO     : QCM ${koQ.length}, libres ${koL.length}`);
if (koQ.length) console.log("   ", koQ.slice(0, 5).map(q => q.id).join(", "));
if (koL.length) console.log("   ", koL.slice(0, 5).map(q => q.id).join(", "));
console.log(`sans explication : ${sansExpl.length}`);

/* Longueur des réponses, sur les QCM, les simulateurs et l'entraîneur */
const { questions: C, groupes, aReprendre } = mesurer();
const plusLongue = Object.values(groupes).reduce((s, g) => s + g.plusLongue, 0);
console.log(`\nquestions à choix : ${C.length}   bonne réponse la plus longue : ${Math.round(plusLongue / C.length * 100)} % (hasard : 25 %)`);
console.log(`biais de longueur : ${aReprendre.length} question(s) à ${SEUIL}× ou plus`);
aReprendre.slice(0, 10).forEach(q => console.log(`    ${q.rapport.toFixed(2)}×  ${q.src} ${q.id}`));

const parNiveau = b => [1,2,3,4,5,6,7,8,9,10].map(l => String(b.filter(q => q.lvl === l).length).padStart(4)).join("");
console.log("\nrépartition par niveau (1→10)");
console.log("  libres" + parNiveau(L));
console.log("  QCM   " + parNiveau(Q));

/* Un code de sortie non nul permet de brancher ce contrôle dans une CI. */
if (dbl.length || koQ.length || koL.length || aReprendre.length) process.exitCode = 1;
