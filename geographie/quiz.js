window.QUIZ = {};
QUIZ.cahier = [
  {
    q: "Dans le cahier, quelle est la définition de l’agglomération ?",
    choices: [
      "L’ensemble formé par une ville-centre et ses banlieues",
      "L’ensemble formé par une région et tous ses départements",
      "La ville-centre seule, sans les communes qui l’entourent",
      "L’ensemble des villages agricoles situés loin de la ville"
    ],
    answer: 0,
    why: "Définition écrite en rouge : agglomération = ensemble formé par une ville-centre + ses banlieues.",
    recent: true
  },
  {
    q: "Sur le schéma de l’agglomération, quel exemple de ville-centre est donné ?",
    choices: ["Lattes", "Castelnau-le-Lez", "Montpellier", "Saint-Jean-de-Védas"],
    answer: 2,
    why: "Le rond du milieu porte « Ville-centre, ex. Montpellier ». Les trois autres communes sont les exemples de banlieues.",
    recent: true
  },
  {
    q: "Laquelle de ces communes est citée en exemple de banlieue sur le schéma de l’agglomération ?",
    choices: ["Prades-le-Lez", "Lattes", "Montpellier", "Toulouse"],
    answer: 1,
    why: "Les trois exemples de banlieues sont Castelnau-le-Lez, Saint-Jean-de-Védas et Lattes. Montpellier est la ville-centre, et Prades-le-Lez est dessinée à l’extérieur de l’agglomération, sur la page suivante.",
    recent: true
  },
  {
    q: "Sur le schéma, à quoi la flèche relie-t-elle la liste « aéroport, préfecture, gares… » ?",
    choices: ["À la banlieue de Lattes", "À la définition de l’agglomération", "Au titre du chapitre", "À la ville-centre"],
    answer: 3,
    why: "La flèche part du rond de la ville-centre : la liste donne des équipements et des services d’une ville-centre.",
    recent: true
  },
  {
    q: "Lequel de ces équipements figure dans la liste reliée à la ville-centre ?",
    choices: ["Un port de commerce", "Un parc d’attractions", "Une centrale électrique", "Un palais de justice"],
    answer: 3,
    why: "La liste du cahier : aéroport, préfecture, gares, centres commerciaux, palais de justice, hôtel de région, hôtel de département.",
    recent: true
  },
  {
    q: "Sur le petit schéma placé au-dessus du croquis, où Prades-le-Lez est-elle dessinée ?",
    choices: [
      "Au centre de l’agglomération, à la place de la ville-centre",
      "À l’extérieur de l’agglomération, reliée à elle par un trait",
      "À l’intérieur de l’agglomération, parmi les banlieues",
      "À l’extérieur de l’agglomération, sans aucun lien tracé avec elle"
    ],
    answer: 1,
    why: "Le cercle « Prades-le-Lez » est dessiné hors du cercle « Agglo », et un trait relie les deux.",
    recent: true
  },
  {
    q: "Quel est le titre du croquis ?",
    choices: [
      "Évolution de Montpellier entre 1960 et 2025",
      "Les espaces naturels de Prades-le-Lez en 1960",
      "L’agglomération de Montpellier aujourd’hui",
      "Évolution de Prades-le-Lez entre 1960 et 2025"
    ],
    answer: 3,
    why: "Le titre, écrit au-dessus du cadre, donne le lieu (Prades-le-Lez), le sujet (une évolution) et les deux dates.",
    recent: true
  },
  {
    q: "Dans la légende du croquis, que représente le vert ?",
    choices: [
      "Les espaces dédiés à l’agriculture",
      "Le village de Prades-le-Lez en 1960",
      "Les espaces naturels (forêt, garrigue)",
      "Prades-le-Lez aujourd’hui"
    ],
    answer: 2,
    why: "Vert : espaces naturels (forêt, garrigue). Le jaune pâle représente les espaces dédiés à l’agriculture.",
    recent: true
  },
  {
    q: "Comment le village de Prades-le-Lez en 1960 est-il représenté sur le croquis ?",
    choices: [
      "Par une tache marron, à l’est du Lez",
      "Par un trait bleu qui traverse le croquis",
      "Par des zones semées de petits points",
      "Par du jaune pâle, vers les bords du croquis"
    ],
    answer: 0,
    why: "Le marron est le village en 1960. Le trait bleu est le Lez, les zones semées de points montrent Prades-le-Lez aujourd’hui, le jaune pâle les espaces agricoles.",
    recent: true
  },
  {
    q: "Que montre le croquis entre 1960 et 2025 ?",
    choices: [
      "Le village de 1960 a disparu, remplacé par la forêt",
      "Le Lez a été détourné pour passer à l’est du village",
      "Prades-le-Lez s’est étendue bien au-delà du village",
      "Les espaces agricoles ont recouvert l’ancien village"
    ],
    answer: 2,
    why: "Les zones « Prades-le-Lez aujourd’hui » sont bien plus étendues que la tache du village de 1960, et on en voit des deux côtés du Lez.",
    recent: true
  },
  {
    q: "Quels éléments accompagnent le dessin du croquis dans le cahier ?",
    choices: [
      "Un titre, une légende, une échelle et le nord",
      "Un titre, une légende et un tableau de population",
      "Une légende, une échelle et une frise chronologique",
      "Un titre, une échelle et un paragraphe de conclusion"
    ],
    answer: 0,
    why: "Le croquis a un titre, une légende de cinq figurés, un segment d’échelle et une flèche marquée « N ».",
    recent: true
  },
  {
    q: "Sur le croquis, à quoi sert le segment marqué « 500 m » ?",
    choices: [
      "C’est la largeur réelle du Lez",
      "C’est l’échelle du croquis",
      "C’est l’altitude du village",
      "C’est la distance jusqu’à Montpellier"
    ],
    answer: 1,
    why: "Le segment donne l’échelle : sa longueur sur le croquis représente 500 m dans la réalité.",
    recent: true
  }
];

QUIZ.extra = [
  {
    q: "Dans le programme, de quoi se compose une aire urbaine ?",
    choices: [
      "D’une ville-centre et de ses quartiers anciens",
      "D’une région et de l’ensemble de ses départements",
      "D’un pôle urbain et de sa couronne périurbaine",
      "D’un village et des champs qui l’entourent"
    ],
    answer: 2,
    why: "Aire urbaine = pôle urbain (la ville-centre et ses banlieues) + couronne périurbaine (les communes autour, dont beaucoup d’habitants travaillent dans le pôle).",
    recent: true
  },
  {
    q: "Qu’appelle-t-on les migrations pendulaires ?",
    choices: [
      "Les départs en vacances, chaque été, vers le littoral",
      "Les allers-retours quotidiens entre domicile et travail",
      "Les déménagements définitifs de la campagne vers la ville",
      "Les voyages d’affaires entre deux grandes métropoles"
    ],
    answer: 1,
    why: "Ce sont les déplacements de chaque jour entre le domicile et le lieu de travail ou d’études, comme le balancier d’une pendule.",
    recent: true
  },
  {
    q: "Qu’est-ce que l’étalement urbain ?",
    choices: [
      "L’extension des surfaces bâties sur les champs et la nature",
      "La construction d’immeubles de plus en plus hauts en centre-ville",
      "La baisse du nombre d’habitants dans les grandes villes",
      "Le remplacement des champs par des forêts autour des villes"
    ],
    answer: 0,
    why: "La ville s’étend en surface : les constructions gagnent sur les espaces agricoles et naturels.",
    recent: true
  },
  {
    q: "Lors de la périurbanisation, où les nouveaux habitants s’installent-ils ?",
    choices: [
      "Dans le centre historique de la ville-centre",
      "Dans les stations de montagne et du littoral",
      "Dans les grandes métropoles des pays voisins",
      "Dans les communes autour de l’agglomération"
    ],
    answer: 3,
    why: "Ils s’installent dans les communes situées autour de l’agglomération, souvent en maison individuelle, tout en continuant à travailler en ville.",
    recent: true
  },
  {
    q: "Qu’est-ce que la métropolisation ?",
    choices: [
      "La concentration des habitants et des activités dans les grandes villes",
      "Le départ des habitants des grandes villes vers les campagnes éloignées",
      "La construction de lignes de métro dans les villes moyennes",
      "Le découpage d’une grande ville en plusieurs petites communes"
    ],
    answer: 0,
    why: "Les plus grandes villes, les métropoles, concentrent de plus en plus les habitants, les emplois et les fonctions de commandement.",
    recent: true
  },
  {
    q: "Dans une légende, quel figuré convient pour un espace étendu, comme une forêt ?",
    choices: ["Un figuré ponctuel", "Un figuré de surface", "Un figuré linéaire", "Aucun figuré, seulement un nom"],
    answer: 1,
    why: "Figuré de surface (couleur, hachures) pour un espace étendu ; linéaire pour un axe ou une limite ; ponctuel pour un lieu précis.",
    recent: true
  },
  {
    q: "Sur un croquis, le segment d’échelle représente 500 m. Une distance deux fois plus longue que ce segment représente environ…",
    choices: ["250 m", "500 m", "1 km", "2 km"],
    answer: 2,
    why: "2 × 500 m = 1 000 m, soit 1 km.",
    recent: true
  },
  {
    q: "Qu’est-ce qu’une légende « organisée » ?",
    choices: [
      "Une légende écrite uniquement en lettres majuscules",
      "Une légende placée obligatoirement au-dessus du titre",
      "Une légende qui ne contient que des figurés de surface",
      "Une légende aux figurés classés en parties titrées"
    ],
    answer: 3,
    why: "Les figurés sont regroupés en parties, chacune avec un titre, pour que la légende réponde au sujet du croquis.",
    recent: true
  }
];
