/** Audit de la banque : trous de couverture et biais de longueur des QCM. */
const fs = require("fs"), path = require("path");
const root = __dirname;

function load(dir, key) {
  const s = {};
  global.window = s;
  fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(".js")).sort()
    .forEach(f => {
      const fp = path.join(root, dir, f);
      delete require.cache[fp];
      require(fp);
    });
  const b = s[key] || [];
  delete global.window;
  return b;
}

const L = load("data", "QBANK"), Q = load("qcm", "QCM");

const BLOCS = { "Linux & Bash": ["Linux"], "Docker & Git": ["Docker", "Git"] };

console.log("=== TROUS À COMBLER ===");
for (const [t, ds] of Object.entries(BLOCS)) {
  const l = [], q = [];
  for (let n = 1; n <= 10; n++) {
    l.push(L.filter(x => x.lvl === n && ds.includes(x.dom)).length);
    q.push(Q.filter(x => x.lvl === n && ds.includes(x.dom)).length);
  }
  console.log(t);
  console.log("  libre :", l.map((v, i) => `${i + 1}:${v}`).join("  "));
  console.log("  qcm   :", q.map((v, i) => `${i + 1}:${v}`).join("  "));
}

console.log("\n=== BIAIS DE LONGUEUR (toutes les banques) ===");
const { groupes, aReprendre } = require("./tools/biais.js").mesurer();
for (const [src, g] of Object.entries(groupes))
  console.log(`  ${src.padEnd(32)} ${String(g.n).padStart(4)} questions · la plus longue : ${String(Math.round(g.plusLongue / g.n * 100)).padStart(3)} % · à reprendre : ${g.biais}`);
aReprendre.forEach(q => console.log(`   · ${q.rapport.toFixed(2)}×  ${q.src} ${q.id} | ${String(q.choix[q.bonne]).slice(0, 90)}`));
