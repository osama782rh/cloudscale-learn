# CloudScale Learn

Plateforme d'entraînement et de montée en compétences **cloud & DevOps**.
Site statique, sans dépendance à installer, utilisable hors ligne (PWA).

👉 <https://osama782rh.github.io/cloudscale-learn/>

## Ce que contient le site

Le site tient en six espaces, toujours dans le même ordre dans la barre latérale. Seul
l'espace ouvert est déplié. Une recherche (⌘K, Ctrl K ou « / ») couvre toutes les pages, et un
fil d'Ariane rappelle où l'on se trouve, avec des liens « Voir aussi » vers le même éditeur.

| Espace | Page d'entrée | Contenu |
|--------|---------------|---------|
| Accueil | `index.html` | Recherche, reprise des pages récentes et des questions dues, accès aux espaces |
| Certifications | `certifications.html` | Treize simulateurs d'examen, par éditeur (`#azure`, `#aws`…) |
| Quiz | `entrainement.html` | Choix multiples, réponses libres, révision par domaine, vocabulaire, carnet d'erreurs |
| Cours | `cours.html` | Plan de travail, fiches d'étude, cours de certification, labs, ressources externes |
| Architecture | `landing-zone.html` | Plans interactifs Azure et Google Cloud, et leur comparatif |
| Documentation | `documentation.html` | L'essentiel de dix domaines et leurs références officielles |

### Certifications

| Éditeur | Certifications |
|---------|----------------|
| Microsoft Azure | AZ-900, AZ-104, AZ-305, AZ-204 (examen retiré le 31 juillet 2026), AZ-400 (retrait le 1er février 2027), AZ-401 |
| Amazon Web Services | CLF-C02, DOP-C02 |
| Google Cloud | PCDE (Professional Cloud DevOps Engineer) |
| Microsoft Fabric & Power BI | PL-300 (Power BI Data Analyst), DP-600 (Fabric Analytics Engineer) |
| HashiCorp | Terraform Associate, Terraform avancé |
| Kubernetes (CNCF) | CKA |

Chaque simulateur est dans `certifs/<id>/index.html` : niveaux, code à compléter, études de cas,
labs, examen blanc pondéré sur les pourcentages officiels, répétition espacée.

Le moteur de référence est `certifs/az104/index.html`. Les simulateurs AZ-305, AZ-401,
PCDE, DP-600 et PL-300 en sont dérivés par `node tools/make-certif.js`, qui n'y remplace que ce qui
est propre à une certification : questions, études de cas, labs, domaines officiels,
pondérations et textes d'en-tête. Le contenu de chacune vit dans `tools/banque-<id>.js`.

L'AZ-401 succède à l'AZ-400. Sa banque contient les questions nouvelles, et lit dans
`certifs/az400/index.html` celles qui restent au programme : après une correction de l'AZ-400,
relance `node tools/make-certif.js`.

Version anglaise : AZ-104, AZ-305 et Terraform Associate (`certifs/<id>/index-en.html`), par le
bouton « English » en haut de la page. La progression est commune aux deux langues.

### Quiz

| Page | Contenu |
|------|---------|
| `qcm.html` | Choix multiples, 10 niveaux, explication de chaque mauvaise réponse |
| `quiz.html` | Réponses libres à taper, mêmes niveaux, mode exigeant |
| `formations.html` | Révision par domaine (`#terraform`, `#kubernetes`…), 10 niveaux, dans les deux modes |
| `vocabulaire.html` | Quiz du français vers l'anglais, et glossaire (`#glossaire`) |

Les deux banques ont leur propre répétition espacée (6 paliers) et leur « révision du jour ».

### Cours

`etude.html#<fiche>` affiche les fiches d'étude. `trainer.html` sert les cours longs d'AZ-305,
de PCDE et de Terraform, construits à partir des fichiers Markdown de `contenus/` :
`#/course/<track>/<doc>` ouvre un cours, `#/quiz/<az|gcp|tf>` ses questions et `#/notebook` le
carnet d'erreurs. Le rendu enrichi des cours longs demande une connexion (bibliothèque marked).

### Architecture

Plans complets de deux landing zones : flux à suivre pas à pas, filtres par domaine et par couche
OSI, zoom, et un comparatif des services équivalents. Les vues s'ouvrent par `#azure`, `#gcp` et
`#comparaison`. Version anglaise : `landing-zone-en.html`. Les deux pages s'éditent dans `src/`.

## Apparence

Une seule palette, sombre, dans `assets/theme.css`. Aucune page ne redéfinit ces couleurs.

- L'accent bleu signale ce qui se clique ou ce qui est sélectionné.
- Vert, rouge et ambre sont réservés à juste, faux et attention.
- La couleur d'un éditeur (`--azure`, `--aws`…) sert de repère, jamais d'état. On la pose avec
  `data-fam="azure"`, puis `var(--fam)`.

| Feuille | Portée |
|---------|--------|
| `assets/theme.css` | Couleurs et polices, sur toutes les pages |
| `assets/shell.css` | Barre latérale, barre mobile, fil d'Ariane, recherche |
| `assets/page.css` | Pages de contenu et quiz transverses |
| `assets/simulateur.css` | Les treize simulateurs |

## Développement

```bash
node build.js              # tout régénérer (c'est la seule commande à connaître)
node build.js --no-trainer # sauter la régénération de trainer.html (pas de python3)
node serve.js              # serveur local, accessible depuis le réseau
node verifier.js           # intégrité des banques + longueur des réponses (sort en erreur si besoin)
node audit.js              # trous de couverture et longueur des réponses, banque par banque
```

`node build.js` :

1. régénère `trainer.html` via `python3 contenus/build-trainer.py` ;
2. compte les questions et les labs des simulateurs de `certifs/` ;
3. écrit `assets/data.js` (compteurs, certifications, menu) et `assets/recherche.js` (index de recherche) ;
4. génère les pages du site depuis `src/` en y inlinant les questions et les fiches ;
5. injecte le thème et la barre latérale dans toutes les pages, y compris `certifs/*/index.html`,
   avec une empreinte `?v=` sur chaque fichier de `assets/` ;
6. vérifie que chaque adresse du menu et de la recherche existe (sort en erreur sinon) ;
7. recalcule `VERSION` dans `sw.js` à partir du contenu produit : rien à incrémenter à la main.

### Où éditer quoi

| À modifier | Fichier |
|------------|---------|
| Questions (réponses libres) | `data/*.js` |
| Questions (choix multiples) | `qcm/*.js` |
| Fiches d'étude | `fiches/*.js` |
| Glossaire et quiz d'anglais | `tools/glossaire.js` |
| Cours de certification (AZ-305, PCDE, Terraform) | `contenus/<parcours>/*.md` |
| Banques des simulateurs dérivés (AZ-305, AZ-401, PCDE, DP-600, PL-300) | `tools/banque-<id>.js` + `node tools/make-certif.js` |
| Liens de documentation | `tools/documentation.js` |
| Plan de travail, labs, ressources externes | `tools/cours.js` |
| Menu, fil d'Ariane, liens « Voir aussi » | `tools/navigation.js` |
| Contenu de la recherche | `tools/recherche.js` |
| Traduction anglaise d'un simulateur | `en/certifs/<id>.js` |
| Boutons et messages des simulateurs en anglais | `en/interface.js` |
| Menu et recherche en anglais | `en/coquille.js` |
| Comportement du menu et de la recherche | `assets/shell.js` |
| Couleurs | `assets/theme.css` |
| Catalogue des certifications | `build.js` (constante `CERTIFS`) |
| Avis daté sur un examen retiré ou récent | champ `avis` de `CERTIFS` : résumé sur `certifications.html`, entier en tête du simulateur |
| Éditeurs | `tools/navigation.js` (constante `FAMILLES`), couleur dans `assets/theme.css` |
| Gabarits de pages | `src/*.html` |

**Généré, à ne pas éditer à la main** : les `.html` de la racine, `certifs/*/index-en.html`,
`assets/data.js`, `assets/anglais.js`, `assets/recherche.js`, `assets/trainer-counts.json` et la section `FICHIERS` de `sw.js`.
Les simulateurs `certifs/*/index.html` sont éditables, mais `build.js` y réinjecte
la barre latérale entre les marqueurs `<!--CSL:HEAD-->` et `<!--CSL:FOOT-->`.
Exceptions : `certifs/az305/`, `certifs/gcp-devops/`, `certifs/dp600/` et `certifs/pl300/`
sont régénérés par `tools/make-certif.js` — toute correction s'y fait dans `tools/banque-<id>.js`.

### Écrire une question à choix

La bonne réponse ne doit pas se deviner à sa longueur. Garder quatre propositions de même
forme et de taille proche, avec des distracteurs plausibles (service voisin, valeur proche,
définition inversée), et mettre la justification dans l'explication.
`node verifier.js` signale toute bonne réponse qui atteint 1,3 fois le plus long distracteur,
dans les QCM, les simulateurs et l'entraîneur (seuil dans `tools/biais.js`).

### Traduire un simulateur en anglais

Créer `en/certifs/<id>.js` sur le modèle de `en/certifs/terraform.js`, puis lancer `node build.js` :
la page `certifs/<id>/index-en.html` et le bouton de langue apparaissent tout seuls.
Seuls les textes sont traduits. Le moteur, les niveaux et les bonnes réponses viennent de la page
française, donc `choices` et `steps` gardent le même ordre qu'elle. Une question ajoutée ou
supprimée en français doit l'être aussi dans la traduction : le build s'arrête tant qu'un texte
manque ou reste en français (`tools/anglais.js`).

### Progression

Tout est stocké dans le `localStorage` du navigateur :
`csl_quiz_v1`, `csl_qcm_v1`, `certif-trainer-v1` et une clé par simulateur de certification.
`assets/progression.js` relit ces clés, sans jamais les modifier, pour afficher l'avancement sur
l'accueil et les pages d'entrée. `csl_recents_v1` garde les six dernières pages ouvertes.
La progression enregistrée sous les anciennes clés est reprise automatiquement au premier chargement.
