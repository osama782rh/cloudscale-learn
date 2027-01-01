/**
 * Textes d'interface communs aux simulateurs, du français vers l'anglais.
 *
 * Chaque clé est recopiée telle qu'elle apparaît dans le code de la page, échappements
 * compris (`t\'es`). Un fragment court est donné avec ce qui l'entoure, pour ne jamais
 * toucher autre chose que le texte visé. Les plus longs sont remplacés en premier.
 */
module.exports = {
  /* En-tête et accueil */
  "Série : <b": "Streak: <b",
  "Score : <b": "Score: <b",
  "Choisis ton mode": "Choose your mode",
  "Nombre de questions :": "Number of questions:",
  ">Toutes</button>": ">All</button>",
  "Domaine officiel :": "Official domain:",
  ">Tous</button>": ">All</button>",
  "Ta progression": "Your progress",
  ">croyances fausses<": ">false beliefs<",
  ">à réviser<": ">to review<",
  ">ancrés<": ">mastered<",
  ">reconnaissance ?<": ">recognized?<",
  ">jamais vus<": ">never seen<",
  "Session Maîtrise (recommandé)": "Mastery session (recommended)",
  "Mode Maîtrise — ancrage durable": "Mastery mode — learning that lasts",
  "Session Maîtrise (recommandé au quotidien)": "Mastery session (recommended daily)",
  "Répétition espacée — corrige d'abord ce que tu crois savoir à tort": "Spaced repetition — starts with what you wrongly think you know",
  "Niveau 1 — Vocabulaire &amp; bases": "Level 1 — Vocabulary &amp; basics",
  "Niveau 2 — Les faits d'examen": "Level 2 — Exam facts",
  "Limites, quotas, valeurs par défaut, noms exacts — ce qui tombe littéralement": "Limits, quotas, default values, exact names — what comes up literally",
  "Niveau 3 — Scénarios &amp; pièges": "Level 3 — Scenarios &amp; traps",
  "« Pourquoi ça ne marche pas ? » — diagnostics, pièges et choix d'architecture": "“Why doesn't it work?” — diagnostics, traps and architecture choices",
  "Code à compléter": "Complete the code",
  "Études de cas &amp; séquences": "Case studies &amp; sequences",
  "Scénarios d'entreprise + étapes à remettre dans l'ordre": "Company scenarios + steps to put in order",
  "Examen blanc": "Mock exam",
  "Tout mélanger": "Mix everything",
  "Toute la banque aléatoirement": "The whole question bank, in random order",
  "Toute la banque mélangée aléatoirement": "The whole question bank, shuffled at random",
  "Rejouer mes erreurs": "Replay my mistakes",
  "Uniquement les questions déjà ratées": "Only the questions you got wrong",
  ">Labs express<": ">Quick labs<",
  ">Labs guidés<": ">Guided labs<",

  /* Quiz et fin de session */
  ">Valider</button>": ">Check</button>",
  "Question suivante →": "Next question →",
  "Je ne sais pas": "I don't know",
  ">Quitter</button>": ">Quit</button>",
  "Entrée = valider / question suivante": "Enter = check / next question",
  "Session terminée !": "Session complete!",
  "\"Niveau \" + q.level": "\"Level \" + q.level",
  "Étude de cas — ": "Case study — ",
  "Écris ta réponse…": "Type your answer…",
  "Clique les étapes dans le bon ordre (re-clique une étape choisie pour la retirer) :": "Click the steps in the right order (click a chosen step again to remove it):",
  "\"Bonne réponse !\" : \"Raté\"": "\"Correct!\" : \"Not quite\"",
  "Réponse attendue : <b>": "Expected answer: <b>",
  "<div class=\"verdict\">Correction</div>": "<div class=\"verdict\">Answer</div>",
  "La bonne réponse était : <b>": "The correct answer was: <b>",
  "En bonne voie — rejoue tes erreurs.": "On the right track — replay your mistakes.",
  "C'est en forgeant… rejoue cette série !": "Practice makes perfect… play this set again!",
  "Solide ! Tu serais au-dessus des 700 points.": "Solid! You would score above 700 points.",
  "Niveau certification — continue comme ça !": "Certification level — keep it up!",
  "\" % de bonnes réponses · \"": "\"% correct · \"",
  "\" erreur(s) ajoutée(s) au mode « Rejouer mes erreurs » (\"": "\" mistake(s) added to “Replay my mistakes” (\"",
  "\" au total)\"": "\" in total)\"",

  /* Répétition espacée */
  "\" en attente\"": "\" waiting\"",
  "\"nouveau\" : \"à jour\"": "\"new\" : \"up to date\"",
  " question(s) déjà ancrée(s) où tu t'es retrompé — le plus urgent à corriger.": " mastered question(s) you got wrong again — fix these first.",
  "\" Domaines concernés : \"": "\" Domains concerned: \"",
  " question(s) arrivent à échéance. Le bon moment pour les revoir est maintenant, pas avant.": " question(s) due. Now is the right time to review them, not before.",
  " question(s) arrivent à échéance. Le bon moment pour les revoir est maintenant.": " question(s) due. Now is the right time to review them.",
  "Rien à réviser : la prochaine session introduira jusqu'à ": "Nothing to review: the next session will introduce up to ",
  "\" nouvelles questions.\"": "\" new questions.\"",
  "Toute la banque est planifiée. Reviens quand des questions arriveront à échéance.": "The whole question bank is scheduled. Come back when questions are due.",
  "Tu t\\'es trompé sur une question que tu avais déjà ancrée — ": "You got a question wrong that you had already mastered — ",
  "c\\'est le type d\\'erreur qui coûte des points sans prévenir. Elle repassera en priorité jusqu\\'à ce que tu la réussisses.":
    "the kind of mistake that costs points without warning. It will come back first until you get it right.",
  "Répondu en ' +": "Answered in ' +",
  "' s : trop vite pour avoir raisonné. '": "' s: too fast to have thought it through. '",
  "Tu as probablement reconnu la question plutôt que raisonné — la progression est volontairement freinée.":
    "You probably recognized the question instead of reasoning — progress is slowed down on purpose.",
  "Prochaine révision : ": "Next review: ",
  "\"dès la prochaine session\"": "\"next session\"",
  "\"demain\"": "\"tomorrow\"",
  "\"dans \" + j + \" jours\"": "\"in \" + j + \" days\"",
  "\" · palier \"": "\" · stage \"",
  "Rien à réviser pour le moment — reviens plus tard !": "Nothing to review right now — come back later!",
  "Aucune erreur enregistrée pour l'instant — joue d'abord un quiz !": "No mistakes recorded yet — take a quiz first!",

  /* Labs */
  "<b>Objectif :</b>": "<b>Goal:</b>",
  "<b>Lab réussi si :</b>": "<b>You passed this lab if:</b>",
  "\"Marquer non terminé\" : \"Marquer terminé\"": "\"Mark as not done\" : \"Mark as done\""
};
