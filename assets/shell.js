/* ============================================================
   CloudScale Learn — la coquille partagée : barre latérale, fil
   d'Ariane, liens « Voir aussi » et recherche.
   Injectée sur chaque page par build.js (voir tools/shell.js).

   Le contenu du menu vient de tools/navigation.js, écrit par le build
   dans assets/data.js (CSL_NAV, CSL_LIENS, CSL_FAMILLE_DE).

   Une page peut préciser le sujet affiché en fin de fil d'Ariane :
     document.body.dataset.cslTitre = "Linux & Bash"

   Sur une page <html lang="en">, les textes passent par txt() (assets/anglais.js, tiré de
   en/coquille.js) et les liens mènent à la version anglaise quand elle existe (CSL_EN).
   Le bouton de langue vient de <link rel="alternate" hreflang="…"> dans la page.
   ============================================================ */
(function () {
  "use strict";

  var script = document.currentScript || document.querySelector("script[data-csl-root]");
  var RACINE = new URL((script && script.getAttribute("data-csl-root")) || "./", location.href);
  var INDEX_URL = script && script.getAttribute("data-csl-index");
  var NAV = window.CSL_NAV || [], LIENS = window.CSL_LIENS || {}, FAMILLE_DE = window.CSL_FAMILLE_DE || {};
  var RECENTS = "csl_recents_v1";
  var EN = document.documentElement.lang === "en", TEXTES = window.CSL_TEXTES || {}, PAGES_EN = window.CSL_EN || [];
  function txt(s) { return (EN && TEXTES[s]) || s; }

  var ICONES = {
    home: '<path d="M3 9.2 10 3.5l7 5.7V16a1 1 0 0 1-1 1h-3.8v-4.6H7.8V17H4a1 1 0 0 1-1-1z"/>',
    badge: '<circle cx="10" cy="7.8" r="4.8"/><path d="m7.2 12-1.1 5 3.9-2 3.9 2-1.1-5"/>',
    quiz: '<path d="M3.2 5.2 4.5 6.5 7 4M3.2 11l1.3 1.3L7 9.8M10 5.5h7M10 11.2h7M10 16.5h7M4 16.5h2"/>',
    cap: '<path d="m10 4 8 3.8-8 3.8-8-3.8zM5.2 9.6V14c0 1.2 2.1 2.4 4.8 2.4s4.8-1.2 4.8-2.4V9.6"/>',
    plan: '<rect x="7.2" y="3" width="5.6" height="4.2" rx="1"/><rect x="2.5" y="12.8" width="5.6" height="4.2" rx="1"/><rect x="11.9" y="12.8" width="5.6" height="4.2" rx="1"/><path d="M10 7.2V10M5.3 12.8V10h9.4v2.8"/>',
    doc: '<path d="M5 3h6.2L15 6.8V17H5zM11 3v4h4M7.6 10.5h4.8M7.6 13.5h4.8"/>',
    loupe: '<circle cx="8.8" cy="8.8" r="5.3"/><path d="m12.8 12.8 4 4"/>',
    menu: '<path d="M3 5.5h14M3 10h14M3 14.5h14"/>',
    croix: '<path d="m5 5 10 10M15 5 5 15"/>',
    chevron: '<path d="m7.5 4.5 5.5 5.5-5.5 5.5"/>'
  };
  function ico(k) {
    return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true">' + ICONES[k] + "</svg>";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function lien(h) {
    var p = h.split("#")[0];
    if (EN && PAGES_EN.indexOf(p) !== -1) h = p.replace(/\.html$/, "-en.html") + h.slice(p.length);
    return new URL(h, RACINE).href;
  }

  /* ---------- où sommes-nous ? ---------- */
  function page(p) { return p.replace(/-en\.html$/, ".html").replace(/\/index\.html?$/, "/"); }
  function ancre(h) { try { return decodeURIComponent(h); } catch (e) { return h; } }

  /* 0 : autre page. Plus le score est haut, plus l'adresse est précise. */
  function score(motif) {
    var u = new URL(motif, RACINE), ici = ancre(location.hash);
    if (page(u.pathname) !== page(location.pathname)) return 0;
    var h = ancre(u.hash);
    if (h.indexOf("*") === -1) return h === ici ? 1000 : 0;
    var bouts = h.split("*");
    return ici.length > h.length - 1 && ici.startsWith(bouts[0]) && ici.endsWith(bouts[1]) ? 10 + h.length : 0;
  }
  function situer() {
    var m = { score: 0 };
    function essai(e, it, g) {
      [it.href].concat(it.aussi || []).forEach(function (h) {
        var s = score(h);
        if (s > m.score) m = { score: s, espace: e, item: it === e ? null : it, groupe: g };
      });
    }
    NAV.forEach(function (e) {
      (e.items || []).forEach(function (it) { essai(e, it); });
      (e.groupes || []).forEach(function (g) { g.items.forEach(function (it) { essai(e, it, g); }); });
      essai(e, e);
    });
    /* Ancre inconnue du menu : on retient l'espace, sinon l'entrée, dont c'est la page. */
    function memePage(h) { return h.indexOf("#") === -1 && page(new URL(h, RACINE).pathname) === page(location.pathname); }
    if (!m.espace) NAV.forEach(function (e) {
      if (memePage(e.href)) m = { score: 1, espace: e };
      (e.items || []).forEach(function (it) { if (!m.espace && memePage(it.href)) m = { score: 1, espace: e, item: it }; });
    });
    m.famille = m.item && m.item.famille;
    Object.keys(FAMILLE_DE).forEach(function (h) { if (score(h)) m.famille = FAMILLE_DE[h]; });
    m.sujet = document.body.dataset.cslTitre || "";
    return m;
  }

  /* ---------- menu ---------- */
  function entree(it, ici) {
    return '<li><a href="' + esc(lien(it.href)) + '"' + (ici.item === it ? ' aria-current="page"' : "") + ">" +
      (it.code ? "<b>" + esc(it.code) + "</b>" : "") + "<span>" + esc(txt(it.label)) + "</span></a></li>";
  }
  function menu(ici) {
    return NAV.map(function (e) {
      var sous = (e.items || []).map(function (it) { return entree(it, ici); }).join("") +
        (e.groupes || []).map(function (g) {
          return '<li data-fam="' + g.famille + '"><a class="csl-fam" href="' + esc(lien(g.href)) + '"><span class="csl-pt"></span>' +
            esc(g.label) + "</a><ul>" + g.items.map(function (it) { return entree(it, ici); }).join("") + "</ul></li>";
        }).join("");
      var actif = ici.espace === e;
      return "<li" + (actif ? ' class="csl-ici"' : "") + '><div class="csl-ligne"><a href="' + esc(lien(e.href)) + '"' +
        (actif && !ici.item ? ' aria-current="page"' : "") + ">" + ico(e.icon) + "<span>" + esc(txt(e.label)) + "</span></a>" +
        (sous ? '<button type="button" aria-expanded="' + actif + '" aria-controls="csl-' + e.id + '" aria-label="' + txt("Contenu de ") +
          esc(txt(e.label)) + '">' + ico("chevron") + "</button>" : "") + "</div>" +
        (sous ? '<ul class="csl-sous" id="csl-' + e.id + '"' + (actif ? "" : " hidden") + ">" + sous + "</ul>" : "") + "</li>";
    }).join("");
  }

  /* ---------- fil d'Ariane ---------- */
  function fil(ici) {
    if (!ici.espace || ici.espace.id === "accueil") return "";
    var etapes = [NAV[0], ici.espace];
    if (ici.groupe) etapes.push(ici.groupe);
    if (ici.item) etapes.push({ label: ici.item.code || ici.item.label, href: ici.item.href });
    if (ici.sujet && ici.item) etapes.push({ label: ici.sujet });
    var adresse = location.href;
    var lies = (LIENS[ici.famille] || []).filter(function (l) {
      if (lien(l.href) === adresse || (ici.item && l.href === ici.item.href)) return false;
      return !(ici.groupe && l.href === ici.groupe.href);        /* déjà dans le fil */
    });
    return '<nav aria-label="' + txt("Fil d'Ariane") + '"><ol>' + etapes.map(function (x, i) {
      var pt = x.famille ? '<span class="csl-pt" data-fam="' + x.famille + '"></span>' : "";
      return "<li>" + pt + (i === etapes.length - 1
        ? '<span aria-current="page">' + esc(txt(x.label)) + "</span>"
        : '<a href="' + esc(lien(x.href)) + '">' + esc(txt(x.label)) + "</a>") + "</li>";
    }).join("") + "</ol></nav>" +
      (lies.length ? '<nav class="csl-lies" aria-label="' + txt("Voir aussi") + '"><span>' + txt("Voir aussi") + "</span><ul>" + lies.map(function (l) {
        return '<li><a href="' + esc(lien(l.href)) + '">' + esc(txt(l.label)) + "</a></li>";
      }).join("") + "</ul></nav>" : "");
  }

  /* ---------- même page dans l'autre langue ---------- */
  function boutonLangue() {
    var l = document.querySelector('link[rel="alternate"][hreflang]');
    if (!l) return "";
    var c = l.getAttribute("hreflang");
    return '<a class="csl-langue" href="' + esc(l.getAttribute("href") + location.hash) + '" hreflang="' + c + '" lang="' + c + '">' +
      (c === "en" ? "English" : "Français") + "</a>";
  }

  /* ---------- pages récentes, reprises par l'accueil et la recherche ---------- */
  function lireRecents() {
    try { return JSON.parse(localStorage.getItem(RECENTS)) || []; } catch (e) { return []; }
  }
  function noter(ici) {
    if (!ici.item) return;
    var u = location.pathname.slice(RACINE.pathname.length) + location.hash;
    var t = ici.item.code ? ici.item.code + " " + ici.item.label : ici.sujet || ici.item.label;
    var liste = lireRecents().filter(function (r) { return r.u !== u && r.t !== t; });
    liste.unshift({ u: u, t: t, e: ici.sujet && !ici.item.code ? ici.item.label : ici.espace.label });
    try { localStorage.setItem(RECENTS, JSON.stringify(liste.slice(0, 6))); } catch (e) { /* stockage indisponible */ }
  }

  /* ---------- recherche ---------- */
  function normaliser(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, " "); }
  /* Poids par type : à pertinence égale, une page du site passe avant une définition. */
  var POIDS = { "Page": 9, "Certification": 9, "Cours": 7, "Fiche": 7, "Plan": 6, "Lab": 5, "Quiz": 5,
                "L'essentiel": 4, "Comparatif": 3, "Glossaire": 2, "Référence": 1 };
  var donnees = null;
  function charger(suite) {
    if (donnees) return suite();
    var s = document.createElement("script");
    s.src = INDEX_URL;
    s.onload = function () {
      donnees = (window.CSL_RECHERCHE || []).map(function (e) {
        return { type: e[0], t: e[1], d: e[2], u: e[3], nt: normaliser(e[1]), nd: normaliser(e[1] + " " + e[2] + " " + (e[4] || "") + " " + e[0]) };
      });
      suite();
    };
    s.onerror = function () { donnees = []; suite(); };
    document.head.appendChild(s);
  }
  function chercher(q) {
    var mots = normaliser(q).split(/\s+/).filter(Boolean), tout = mots.join(" ");
    return donnees.map(function (e) {
      var s = POIDS[e.type] || 0;
      for (var i = 0; i < mots.length; i++) {
        if (e.nd.indexOf(mots[i]) === -1) return null;
        var p = e.nt.indexOf(mots[i]);
        if (p === 0 || (p > 0 && /[^a-z0-9]/.test(e.nt[p - 1]))) s += 20; else if (p > 0) s += 8;
      }
      if (e.nt === tout) s += 40; else if (e.nt.indexOf(tout) === 0) s += 15;
      return { e: e, s: s - e.nt.length / 40 };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; });
  }

  function creerRecherche() {
    var d = document.createElement("dialog");
    d.className = "csl-pal";
    d.setAttribute("aria-label", txt("Rechercher dans le site"));
    d.innerHTML = '<div class="csl-pal-tete">' + ico("loupe") +
      '<input type="search" role="combobox" aria-expanded="true" aria-controls="csl-res" aria-autocomplete="list" ' +
      'aria-label="' + txt("Rechercher") + '" placeholder="' + txt("Service, sujet, certification…") + '" autocomplete="off" spellcheck="false">' +
      '<button type="button" class="csl-pal-x" aria-label="' + txt("Fermer la recherche") + '"><kbd>' + txt("Échap") + "</kbd></button></div>" +
      '<ul id="csl-res" role="listbox" aria-label="' + txt("Résultats") + '"></ul><p role="status"></p>';
    document.body.appendChild(d);
    var champ = d.querySelector("input"), liste = d.querySelector("ul"), etat = d.querySelector("p"), choisi = 0;

    function viser(i) {
      var lis = liste.children;
      if (!lis.length) return champ.removeAttribute("aria-activedescendant");
      choisi = (i + lis.length) % lis.length;
      [].forEach.call(lis, function (li, k) { li.setAttribute("aria-selected", k === choisi ? "true" : "false"); });
      champ.setAttribute("aria-activedescendant", lis[choisi].id);
      lis[choisi].scrollIntoView({ block: "nearest" });
    }
    function afficher() {
      var q = champ.value.trim(), res;
      if (q) {
        var trouves = chercher(q);
        res = trouves.slice(0, 40).map(function (r) { return r.e; });
        etat.textContent = !trouves.length ? txt("Rien pour « ") + q + txt(" ». Essaie un nom de service ou un sigle.")
          : trouves.length > 40 ? txt("40 premiers résultats sur ") + trouves.length
          : trouves.length + txt(trouves.length > 1 ? " résultats" : " résultat");
      } else {
        res = lireRecents().map(function (r) { return { t: txt(r.t), d: "", u: r.u, type: "Récent" }; })
          .concat(NAV.map(function (e) { return { t: txt(e.label), d: txt(e.desc), u: e.href, type: "Espace" }; }));
        etat.textContent = txt("Fiches, certifications, documentation, plans, glossaires et labs.");
      }
      liste.innerHTML = res.map(function (r, i) {
        return '<li role="option" id="csl-r' + i + '"><a tabindex="-1" href="' + esc(/^https?:/.test(r.u) ? r.u : lien(r.u)) + '"' +
          (/^https?:/.test(r.u) ? ' target="_blank" rel="noopener noreferrer"' : "") + "><b>" + esc(r.t) + "</b><i>" + esc(txt(r.type)) + "</i>" +
          (r.d ? "<span>" + esc(r.d) + "</span>" : "") + "</a></li>";
      }).join("");
      liste.scrollTop = 0;
      viser(0);
    }
    champ.addEventListener("input", afficher);
    /* Les simulateurs écoutent le clavier sur le document : rien ne doit y remonter. */
    d.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); viser(choisi + (e.key === "ArrowDown" ? 1 : -1)); }
      if (e.key === "Enter" && e.target === champ) {
        e.preventDefault();
        var a = liste.children[choisi] && liste.children[choisi].querySelector("a");
        if (a) a.click();
      }
    });
    liste.addEventListener("mousemove", function (e) {
      var li = e.target.closest("li");
      if (li && li.getAttribute("aria-selected") !== "true") viser([].indexOf.call(liste.children, li));
    });
    d.addEventListener("click", function (e) {
      if (e.target === d || e.target.closest(".csl-pal-x") || e.target.closest("li a")) d.close();
    });
    return function () {
      if (d.open) return;
      champ.value = "";
      charger(function () { d.showModal(); afficher(); champ.focus(); });
    };
  }

  /* ---------- montage ---------- */
  function monter() {
    var mac = /Mac|iPhone|iPad/.test(navigator.platform || "");
    var marque = '<a class="csl-brand" href="' + lien("index.html") + '"><img src="' + lien("icone.svg") +
      '" alt="" width="30" height="30"><span>CloudScale <span>Learn</span></span></a>';
    var f = document.createElement("div");
    f.innerHTML =
      '<a class="csl-skip" href="#csl-main">' + txt("Aller au contenu") + "</a>" +
      '<header class="csl-topbar"><button type="button" data-ouvrir aria-label="' + txt("Ouvrir le menu") + '" aria-expanded="false">' + ico("menu") + "</button>" +
        marque + '<button type="button" data-csl-chercher aria-label="' + txt("Rechercher") + '">' + ico("loupe") + "</button></header>" +
      '<div class="csl-voile" hidden></div>' +
      '<nav class="csl-side" aria-label="' + txt("Navigation du site") + '"><div class="csl-side-head">' + marque +
        '<button type="button" class="csl-close" aria-label="' + txt("Fermer le menu") + '">' + ico("croix") + "</button></div>" +
        '<button type="button" class="csl-find" data-csl-chercher>' + ico("loupe") + txt("Rechercher") + "<kbd>" + (mac ? "⌘ K" : "Ctrl K") + "</kbd></button>" +
        '<ul class="csl-nav"></ul><div class="csl-foot">' + txt("Progression enregistrée dans ce navigateur.") + '</div></nav>' +
      '<div class="csl-fil"></div>';
    while (f.lastChild) document.body.insertBefore(f.lastChild, document.body.firstChild);

    var cote = document.querySelector(".csl-side"), voile = document.querySelector(".csl-voile"),
        burger = document.querySelector("[data-ouvrir]"), nav = cote.querySelector(".csl-nav"),
        bandeau = document.querySelector(".csl-fil");

    function peindre() {
      var ici = situer(), h = fil(ici) + boutonLangue();
      nav.innerHTML = menu(ici);
      bandeau.innerHTML = h;
      bandeau.hidden = !h;
      noter(ici);
      document.querySelectorAll("nav.chips .on").forEach(function (c) {
        c.parentNode.scrollLeft = c.offsetLeft - (c.parentNode.clientWidth - c.offsetWidth) / 2;
      });
      var actif = nav.querySelector("[aria-current]");
      if (actif && actif.offsetTop + 40 > nav.scrollTop + nav.clientHeight) nav.scrollTop = actif.offsetTop - nav.clientHeight / 2;
    }
    peindre();
    addEventListener("hashchange", peindre);

    nav.addEventListener("click", function (e) {
      var b = e.target.closest("button[aria-controls]");
      if (!b) return;
      var ouvrir = b.getAttribute("aria-expanded") !== "true";
      nav.querySelectorAll("button[aria-controls]").forEach(function (x) {
        var o = x === b && ouvrir;
        x.setAttribute("aria-expanded", o);
        document.getElementById(x.getAttribute("aria-controls")).hidden = !o;
      });
    });

    function tiroir(o) {
      cote.classList.toggle("open", o);
      voile.hidden = !o;
      burger.setAttribute("aria-expanded", o);
      if (o) cote.querySelector(".csl-close").focus(); else if (cote.contains(document.activeElement)) burger.focus();
    }
    burger.addEventListener("click", function () { tiroir(true); });
    voile.addEventListener("click", function () { tiroir(false); });
    cote.addEventListener("click", function (e) { if (e.target.closest(".csl-close, a")) tiroir(false); });

    var recherche = null;
    function ouvrirRecherche() { (recherche = recherche || creerRecherche())(); }
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-csl-chercher]")) { tiroir(false); ouvrirRecherche(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cote.classList.contains("open")) tiroir(false);
      var saisie = e.target.closest && e.target.closest("input, textarea, select, [contenteditable]");
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !saisie)) {
        e.preventDefault();
        ouvrirRecherche();
      }
    });

    /* Lien d'évitement : on déplace le focus sans toucher à l'ancre, qui sert d'adresse à plusieurs pages. */
    document.querySelector(".csl-skip").addEventListener("click", function (e) {
      var zone = document.querySelector("#csl-main, main, .wrap");
      if (!zone) return;
      e.preventDefault();
      zone.tabIndex = -1;
      zone.focus();
    });
  }

  monter();
})();
