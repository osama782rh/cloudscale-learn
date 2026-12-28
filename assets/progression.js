/* ============================================================
   CloudScale Learn — lecture de la progression, pour l'afficher
   ailleurs que dans les quiz. Rien n'est écrit ici : chaque quiz
   reste seul maître de ses données dans le localStorage.
   ============================================================ */
window.CSL_PROGRES = (function () {
  "use strict";
  var JOUR = 864e5, PALIERS = [0, 0, 1, 3, 7, 16, 35];   /* mêmes paliers que qcm.html et quiz.html */

  function lire(cle) {
    try { return JSON.parse(localStorage.getItem(cle)); } catch (e) { return null; }
  }

  return {
    /* Simulateur de certification : { id: { box, due, … } } */
    certif: function (c) {
      var v = Object.values(lire(c.srs) || {}), t = Date.now();
      return {
        total: c.questions,
        vues: Math.min(v.length, c.questions),
        acquises: v.filter(function (s) { return s.box >= 5; }).length,
        aRevoir: v.filter(function (s) { return s.due <= t; }).length
      };
    },
    /* Banques transverses : { q: { id: { box, last, … } } } */
    banque: function (cle, total) {
      var v = Object.values((lire(cle) || {}).q || {}), t = Date.now();
      return {
        total: total,
        vues: Math.min(v.length, total),
        acquises: v.filter(function (s) { return s.box >= 3; }).length,
        aRevoir: v.filter(function (s) { return t - s.last >= PALIERS[Math.min(s.box, 6)] * JOUR; }).length
      };
    },
    recents: function () { return lire("csl_recents_v1") || []; }
  };
})();
