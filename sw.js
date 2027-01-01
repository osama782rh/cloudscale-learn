/**
 * Service worker : met les pages du socle en cache au premier chargement,
 * puis sert depuis le cache — l'application fonctionne sans réseau.
 * Les simulateurs de certifs/ ne sont PAS préchargés (plus d'1 Mo au total) :
 * chacun est mis en cache automatiquement à sa première visite.
 *
 * VERSION est recalculée par build.js à partir du contenu généré.
 *
 * Deux précautions contre le service d'une version périmée, car GitHub Pages
 * sert les fichiers avec `cache-control: max-age=600` :
 *
 *  - le préchargement force `cache: "reload"`, sinon `addAll` peut remplir le
 *    cache neuf avec des copies tirées du cache HTTP du navigateur, donc
 *    vieilles de dix minutes ;
 *  - les pages passent par le réseau d'abord et ne retombent sur le cache qu'en
 *    cas d'échec. Elles appellent leurs feuilles et scripts avec une empreinte
 *    (`shell.js?v=1a2b3c4d`) : une page neuve ne peut donc pas recevoir la
 *    coquille du déploiement précédent.
 */
const VERSION = "cloudscale-aff67c71";

const FICHIERS = [
  "./",
  "./index.html",
  "./certifications.html",
  "./entrainement.html",
  "./qcm.html",
  "./quiz.html",
  "./formations.html",
  "./vocabulaire.html",
  "./cours.html",
  "./etude.html",
  "./landing-zone.html",
  "./landing-zone-en.html",
  "./documentation.html",
  "./trainer.html",
  "./assets/theme.css?v=fdfe3e5c",
  "./assets/shell.css?v=a52c39d4",
  "./assets/page.css?v=c4c4b519",
  "./assets/simulateur.css?v=dc6eb3b1",
  "./assets/shell.js?v=c6adb083",
  "./assets/data.js?v=1226eff7",
  "./assets/anglais.js?v=fa16a3f1",
  "./assets/progression.js?v=35e9f457",
  "./assets/recherche.js?v=696b3d36",
  "./manifest.webmanifest",
  "./icone.svg"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(VERSION)
      /* `cache: "reload"` contourne le cache HTTP : on précharge le déploiement
         courant, pas ce que le navigateur a gardé des dix dernières minutes. */
      .then(c => c.addAll(FICHIERS.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(cles => Promise.all(cles.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function mettreEnCache(requete, reponse) {
  if (reponse && reponse.status === 200 && reponse.type === "basic") {
    const copie = reponse.clone();
    caches.open(VERSION).then(c => c.put(requete, copie));
  }
  return reponse;
}

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;

  if (e.request.mode === "navigate") {
    /* Réseau d'abord : la version en ligne gagne toujours. Le cache ne sert
       que de filet hors ligne. */
    e.respondWith(
      fetch(e.request)
        .then(rep => mettreEnCache(e.request, rep))
        .catch(() => caches.match(e.request))
    );
    return;
  }

  /* Feuilles de style, scripts et icônes : le cache d'abord, avec
     rafraîchissement en arrière-plan. */
  e.respondWith(
    caches.match(e.request).then(enCache => {
      const reseau = fetch(e.request)
        .then(rep => mettreEnCache(e.request, rep))
        .catch(() => enCache);

      return enCache || reseau;
    })
  );
});
