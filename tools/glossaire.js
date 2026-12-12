/**
 * Glossaire anglais / français du cloud engineering.
 * Source unique de vocabulaire.html (liste + quiz français → anglais).
 *
 * t    : terme anglais affiché
 * fr   : traduction
 * rep  : réponses acceptées au quiz (article et « to » facultatifs, casse ignorée)
 * q    : énoncé du quiz, seulement quand `fr` donnerait la réponse ou serait ambigu
 * prep : préposition(s) que prend le verbe
 * ex   : phrase modèle ou remarque
 * faux : traduction piégeuse à éviter (faux amis)
 * quiz : false = affiché dans le glossaire mais remplacé au quiz par des entrées séparées
 */
const v = (t, prep, ex, fr, rep, plus) => Object.assign({ cat: "verbes", t, prep, ex, fr, rep }, plus);
const n = (t, fr, ex, rep, plus) => Object.assign({ cat: "noms", t, fr, ex, rep }, plus);
const f = (fr, faux, t, rep, plus) => Object.assign({ cat: "pieges", fr, faux, t, rep }, plus);
/* Entrées présentes seulement au quiz : les paires, demandées un terme à la fois. */
const s = (cat, q, rep, ex) => ({ cat, t: rep[0], fr: q, q, rep, ex, liste: false });

const CATEGORIES = [
  { id: "verbes", titre: "Verbes et prépositions" },
  { id: "noms",   titre: "Noms (plateforme)" },
  { id: "pieges", titre: "Faux amis et pièges" }
];

const TERMES = [
  v("to provision", "", "Terraform provisions the network.", "provisionner", ["to provision"]),
  v("to deploy", "to", "We deploy to production on Tuesdays.", "déployer", ["to deploy"]),
  v("to roll out", "", "We rolled out the policy in dev first.", "déployer progressivement", ["to roll out"]),
  v("to roll back", "to", "Roll back to the previous version.", "revenir en arrière", ["to roll back"]),
  v("to grant", "to / sb sth", "Grant the role to the group.", "accorder", ["to grant"], { q: "accorder (un droit, un rôle)" }),
  v("to revoke", "", "I revoked her access at 14:00.", "révoquer", ["to revoke"]),
  v("to scope (sth)", "to", "Scope the binding to the project.", "limiter la portée", ["to scope"]),
  v("to rely", "on", "The pipeline relies on the OIDC token.", "dépendre de", ["to rely", "to depend"]),
  v("to depend", "on", "This module depends on the hub.", "dépendre de", ["to depend", "to rely"]),
  v("to comply", "with", "The resource complies with the policy.", "être conforme à", ["to comply"]),
  v("to result", "in", "The change resulted in an outage.", "aboutir à", ["to result"]),
  v("to consist", "of", "The hub consists of three subnets.", "consister en", ["to consist"]),
  v("to focus", "on", "Let's focus on the egress path.", "se concentrer sur", ["to focus"]),
  v("to account", "for", "Logging accounts for 30 % of the bill.", "représenter", ["to account"], { q: "représenter (une part de la facture)" }),
  v("to troubleshoot", "", "I troubleshot the DNS resolution. (no 'to')", "diagnostiquer", ["to troubleshoot"], { q: "diagnostiquer (une panne)" }),
  v("to escalate", "to", "Escalate to the network team after 15 minutes.", "escalader", ["to escalate"]),
  v("to raise", "", "The audit raised 14 findings.", "soulever", ["to raise"]),
  v("to address", "", "This PR addresses FR-04. (no preposition!)", "traiter / répondre à", ["to address"]),
  v("to mitigate", "", "We mitigated the risk by...", "atténuer", ["to mitigate"]),
  v("to enforce", "", "Policy enforces EU regions.", "imposer", ["to enforce"], { q: "imposer (faire respecter une règle)" }),
  v("to flag", "", "The scanner flagged two resources.", "signaler", ["to flag"]),
  v("to spin up / tear down", "", "Spin up a cluster, then tear it down.", "démarrer / démonter", [], { quiz: false }),
  s("verbes", "démarrer (créer un cluster à la volée)", ["to spin up"], "Spin up a cluster, then tear it down."),
  s("verbes", "démonter (détruire une infrastructure)", ["to tear down"], "Spin up a cluster, then tear it down."),
  v("to trade off", "", "We traded off cost against resilience.", "faire un compromis", ["to trade off"]),

  n("a landing zone", "une zone d'atterrissage", "keep the English term in French meetings too", ["a landing zone"]),
  n("a guardrail", "un garde-fou", "", ["a guardrail", "a guard rail"]),
  n("blast radius", "périmètre d'impact", "limit the blast radius", ["blast radius"]),
  n("least privilege", "moindre privilège", "the principle of least privilege", ["least privilege", "principle of least privilege"]),
  n("separation of duties", "séparation des tâches", "", ["separation of duties"]),
  n("drift", "dérive", "configuration drift, the state has drifted", ["drift", "configuration drift"], { q: "dérive (de configuration)" }),
  n("a workload", "une charge de travail", "", ["a workload"]),
  n("a tenant", "un locataire / tenant", "Azure: the Entra ID tenant", ["a tenant"], { q: "un locataire (Azure Entra ID)" }),
  n("a subscription", "un abonnement", "Azure billing + isolation boundary", ["a subscription"]),
  n("a supernet / a CIDR block", "un super-réseau / un bloc CIDR", "", [], { quiz: false }),
  s("noms", "un super-réseau", ["a supernet"], ""),
  s("noms", "un bloc d'adresses IP noté 10.0.0.0/16", ["a CIDR block", "CIDR range"], ""),
  n("egress / ingress", "sortie / entrée", "adjectives too: egress traffic", [], { quiz: false }),
  s("noms", "trafic réseau sortant (le terme)", ["egress"], "egress traffic"),
  s("noms", "trafic réseau entrant (le terme)", ["ingress"], "ingress traffic"),
  n("a hop", "un saut", "three hops away", ["a hop"], { q: "un saut (réseau)" }),
  n("a sink", "un puits (de logs)", "GCP log sink", ["a sink", "log sink"]),
  n("retention", "la conservation", "a 400-day retention policy", ["retention"], { q: "la conservation (des données)" }),
  n("a finding", "une constatation / un écart", "audits produce findings", ["a finding"], { q: "une constatation d'audit" }),
  n("a waiver / an exemption", "une dérogation", "", ["a waiver", "an exemption"]),
  n("a bottleneck", "un goulot d'étranglement", "", ["a bottleneck"]),
  n("a trade-off", "un compromis", "countable: two trade-offs", ["a trade-off", "tradeoff"]),
  n("a stakeholder", "une partie prenante", "", ["a stakeholder"]),
  n("an outage", "une panne / une interruption", "not \"a down\"", ["an outage"]),
  n("downtime / uptime", "indisponibilité / disponibilité", "uncountable", [], { quiz: false }),
  s("noms", "temps d'indisponibilité", ["downtime"], "uncountable"),
  s("noms", "temps de disponibilité", ["uptime"], "uncountable"),
  n("a backlog", "un backlog", "", ["a backlog"], { q: "la liste des travaux en attente" }),
  n("headcount", "les effectifs", "I need one more headcount", ["headcount", "head count"]),
  n("a lead time", "un délai", "", ["a lead time"], { q: "un délai (entre la demande et la livraison)" }),
  n("showback / chargeback", "refacturation (informative / réelle)", "", [], { quiz: false }),
  s("noms", "refacturation informative (on montre le coût aux équipes)", ["showback"], ""),
  s("noms", "refacturation réelle (on facture les équipes)", ["chargeback"], ""),

  f("actuellement", "actually", "currently", ["currently"], { ex: "\"actually\" = en réalité" }),
  f("éventuellement", "eventually", "possibly / if needed", ["possibly", "if needed"], { ex: "\"eventually\" = finalement" }),
  f("prévoir", "to prevent", "to plan / to anticipate", ["to plan", "to anticipate"], { ex: "\"prevent\" = empêcher" }),
  f("sensible", "sensible", "sensitive", ["sensitive"], { ex: "\"sensible\" = raisonnable", q: "sensible (une donnée sensible)" }),
  f("une opportunité (occasion)", "", "an opportunity", ["an opportunity"], { ex: "\"an opportunity\" is countable" }),
  f("demander", "to demand", "to ask / to request", ["to ask", "to request"], { ex: "\"demand\" = exiger" }),
  f("supporter (une charge)", "to support", "to handle / to withstand", ["to handle", "to withstand"]),
  f("un inconvénient", "an inconvenient", "a drawback / a downside", ["a drawback", "a downside"]),
  f("assister à une réunion", "to assist a meeting", "to attend a meeting", ["to attend a meeting"]),
  f("contrôler (vérifier)", "to control", "to check / to verify", ["to check", "to verify"]),
  f("réaliser (faire)", "to realise", "to carry out / to implement", ["to carry out", "to implement"]),
  f("informations", "informations", "information", ["information"], { ex: "uncountable, no -s" }),
  f("conseils", "advices", "advice", ["advice"], { ex: "uncountable" }),
  f("des logiciels", "softwares", "software", ["software"], { ex: "uncountable" }),
  f("le personnel / les équipes", "the staffs", "the staff / the team", ["the staff", "the team"]),
  f("10 % de plus", "10 % more cheap", "10 % cheaper / 10 % higher", ["10% cheaper", "10% higher"], { q: "10 % moins cher" }),
  f("je propose de", "I propose to", "I suggest (+ -ing) / I propose that we", ["I suggest", "I propose that we"]),
  f("je suis d'accord", "I am agree", "I agree", ["I agree"]),
  f("ça dépend de", "it depends of", "it depends on", ["it depends on"]),
  f("en charge de", "", "responsible for (+ -ing)", ["responsible for", "in charge of"])
];

const PRONONCIATION = [
  ["architecture", "AR-ki-tek-cher"], ["azure", "AZH-er / A-zhur (both heard; be consistent)"],
  ["Kubernetes", "koo-ber-NET-eez"], ["cache", "= cash, not \"ca-shay\""], ["queue", "= kyoo"],
  ["schema", "SKEE-ma"], ["suite", "= sweet"], ["issue", "ISH-oo"], ["data", "DAY-ta or DAH-ta"],
  ["latency", "LAY-ten-see"], ["routing", "ROO-ting (UK) or ROW-ting (US)"], ["focused", "two syllables"],
  ["determine", "de-TER-min"], ["hierarchy", "HIGH-rar-kee"], ["policies", "PO-li-seez"],
  ["infrastructure", "IN-fra-struk-cher"], ["available", "a-VAY-la-bul"], ["comparable", "COM-pa-ra-bul"]
];

const CONSEILS = [
  "Pronounce the h in hub, hierarchy, host, hybrid, behaviour.",
  "Do not add a vowel before s clusters: \"state\", not \"estate\".",
  "Stress the first syllable of most two-syllable nouns, the second of most two-syllable verbs (a REcord / to reCORD, an INcrease / to inCREASE)."
];

module.exports = { CATEGORIES, TERMES, PRONONCIATION, CONSEILS };
