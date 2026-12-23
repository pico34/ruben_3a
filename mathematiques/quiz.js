window.QUIZ = {};
QUIZ.cahier = [
  {
    q: "Qu’est-ce que l’abscisse d’un point ?",
    cours: "fractions-et-abscisses",
    choices: ["Le nombre qui correspond à sa place sur une droite graduée", "La distance qui sépare deux graduations voisines de l’axe", "Le nombre total de graduations tracées sur la droite", "L’unité de référence choisie pour graduer la droite"],
    answer: 0,
    why: "L’abscisse est le nombre correspondant à l’emplacement du point sur la droite graduée."
  },
  {
    q: "Comment réécrire a/b avec le dénominateur b × k, si b et k sont non nuls ?",
    cours: "fractions-et-abscisses",
    choices: ["a/b = (a + k)/(b + k)", "a/b = (a × k)/(b × k)", "a/b = (a × k)/b", "a/b = a/(b × k)"],
    answer: 1,
    why: "On multiplie le numérateur ET le dénominateur par le même nombre non nul."
  },
  {
    q: "Écris 15/7 avec le dénominateur 21.",
    cours: "fractions-et-abscisses",
    choices: ["45/21", "45/7", "18/10", "15/21"],
    answer: 0,
    why: "15/7 = (15 × 3)/(7 × 3) = 45/21."
  },
  {
    q: "Sur une droite graduée de 1/6 en 1/6, on part de 0 et on avance de trois intervalles vers les nombres positifs. Quelle abscisse atteint-on ?",
    cours: "fractions-et-abscisses",
    choices: ["3, soit 18/6", "1/3, soit 2/6", "3/6, soit 1/2", "6/3, soit 2"],
    answer: 2,
    why: "Trois intervalles de 1/6 donnent 3 × 1/6 = 3/6 = 1/2."
  },
  {
    q: "Simplifie 12/20 au maximum.",
    cours: "memo-fractions",
    choices: ["6/10", "3/5", "2/4", "4/5"],
    answer: 1,
    why: "12/20 = (3 × 4)/(5 × 4) = 3/5."
  },
  {
    q: "Combien vaut (−15/11) × 33 ?",
    cours: "memo-fractions",
    choices: ["−45", "−15/366", "45", "−5"],
    answer: 0,
    why: "33 : 11 = 3, puis 3 × (−15) = −45."
  },
  {
    q: "Combien vaut (6/9) × 3 ?",
    cours: "memo-fractions",
    choices: ["4,5", "18", "2", "6/27"],
    answer: 2,
    why: "6 × 3 = 18, et 18 : 9 = 2."
  },
  {
    q: "Pour additionner deux fractions de dénominateurs différents, que fait-on en premier ?",
    cours: "memo-fractions",
    choices: ["On additionne les deux dénominateurs", "On multiplie les deux numérateurs", "On additionne les deux numérateurs", "On les ramène au même dénominateur"],
    answer: 3,
    why: "Puis on ajoute les numérateurs, on garde le dénominateur et on simplifie."
  },
  {
    q: "3/4 + 2/3 = ?",
    cours: "memo-fractions",
    choices: ["5/7", "5/12", "17/12", "6/12"],
    answer: 2,
    why: "9/12 + 8/12 = 17/12."
  },
  {
    q: "Quel est l’inverse de 2/3 ?",
    cours: "calculs-avec-des-fractions",
    choices: ["−2/3", "−3/2", "1/3", "3/2"],
    answer: 3,
    why: "L’inverse de a/b est b/a si a et b sont non nuls. Vérification : (2/3) × (3/2) = 1."
  },
  {
    q: "Par quelle multiplication peut-on remplacer la division par un nombre non nul ?",
    cours: "calculs-avec-des-fractions",
    choices: ["multiplier par son inverse", "diviser par son inverse", "multiplier par son opposé", "diviser par son opposé"],
    answer: 0,
    why: "Par exemple, 4 ÷ (2/3) = 4 × (3/2) = 6. Zéro n’a pas d’inverse."
  },
  {
    q: "Si le dénominateur est strictement positif, à quelle condition une fraction est-elle supérieure à 1 ?",
    cours: "memo-fractions",
    choices: ["le numérateur est supérieur au dénominateur", "le dénominateur est supérieur au numérateur", "le numérateur est égal au dénominateur", "le dénominateur est supérieur à 1"],
    answer: 0,
    why: "Exemple : 4/3 est plus grand que 1."
  },
  {
    q: "Définition géométrique : √a est…",
    cours: "racines-carrees",
    choices: ["l’aire d’un carré de côté a", "la longueur du côté d’un carré d’aire a", "la moitié de a", "le périmètre d’un carré d’aire a"],
    answer: 1,
    why: "√a est la longueur des côtés d’un carré d’aire a."
  },
  {
    q: "Combien vaut √0,16 ?",
    cours: "racines-carrees",
    choices: ["0,04", "0,8", "0,4", "0,0256"],
    answer: 2,
    why: "0,4² = 0,16 et 0,4 est positif."
  },
  {
    q: "Combien vaut √16 ?",
    cours: "racines-carrees",
    choices: ["8", "−4", "256", "4"],
    answer: 3,
    why: "4² = 16 et 4 est positif."
  },
  {
    q: "Un carré a une aire de 295,84 cm². Son côté mesure…",
    cours: "racines-carrees",
    choices: ["17,2 cm", "147,92 cm", "73,96 cm", "29,58 cm"],
    answer: 0,
    why: "√295,84 = 17,2."
  },
  {
    q: "Combien vaut √9 + √16 ?",
    cours: "memo-racines-carrees",
    choices: ["5", "7", "25", "√25"],
    answer: 1,
    why: "3 + 4 = 7. Attention, √(9 + 16) = 5 : ce n’est pas pareil."
  },
  {
    q: "Combien vaut √(144 + 25) ?",
    cours: "memo-racines-carrees",
    choices: ["17", "169", "12,5", "13"],
    answer: 3,
    why: "√169 = 13."
  },
  {
    q: "Combien vaut (√33,7)² ?",
    cours: "memo-racines-carrees",
    choices: ["33,7", "5,8", "1 135,69", "√33,7"],
    answer: 0,
    why: "(√a)² = a pour a positif."
  },
  {
    q: "Quelles sont les solutions de x² = 225 ?",
    cours: "memo-racines-carrees",
    choices: ["15 seulement", "112,5", "15 et −15", "Aucune"],
    answer: 2,
    why: "Pour a > 0, x² = a a deux solutions : √a et −√a."
  },
  {
    q: "Quelles sont les solutions de x² = 0,49 ?",
    cours: "memo-racines-carrees",
    choices: ["0,7 et −0,7", "0,07 et −0,07", "0,245", "7 et −7"],
    answer: 0,
    why: "√0,49 = 0,7."
  },
  {
    q: "Dans les nombres réels, la racine carrée d’un nombre strictement négatif…",
    cours: "racines-carrees",
    choices: ["est négative", "n’est pas définie", "est l’opposé de la racine carrée de son opposé", "vaut 0"],
    answer: 1,
    why: "Le carré d’un nombre réel est toujours positif ou nul, même si ce nombre est négatif."
  },
  {
    q: "Combien vaut 12² ?",
    cours: "carres-parfaits",
    choices: ["24", "121", "144", "169"],
    answer: 2,
    why: "12 × 12 = 144 : la ligne des carrés à connaître par cœur."
  },
  {
    q: "Combien vaut (−12)² ?",
    cours: "memo-racines-carrees",
    choices: ["−144", "−24", "24", "144"],
    answer: 3,
    why: "(−12) × (−12) = 144 : un carré est toujours positif."
  },
  {
    q: "Combien vaut 0,6² ?",
    cours: "memo-racines-carrees",
    choices: ["3,6", "0,36", "1,2", "0,036"],
    answer: 1,
    why: "0,6 × 0,6 = 0,36."
  },
  {
    q: "Dans un triangle rectangle, comment s’appelle le côté opposé à l’angle droit ?",
    cours: "theoreme-de-pythagore",
    choices: ["La médiane", "La hauteur", "L’hypoténuse", "La diagonale"],
    answer: 2,
    why: "C’est aussi le plus grand côté."
  },
  {
    q: "Dans le triangle ARE rectangle en R, l’égalité de Pythagore s’écrit…",
    cours: "theoreme-de-pythagore",
    choices: ["AR² = AE² + RE²", "AE² = RE² + RA²", "RE² = AR² + AE²", "AE = RE + RA"],
    answer: 1,
    why: "AE est l’hypoténuse, car l’angle droit est en R."
  },
  {
    q: "AR = 2 cm et RE = 3 cm, ARE rectangle en R. AE vaut…",
    cours: "theoreme-de-pythagore",
    choices: ["5 cm (valeur exacte)", "13 cm (valeur exacte)", "√5 cm, soit environ 2,2 cm", "√13 cm, soit environ 3,6 cm"],
    answer: 3,
    why: "AE² = 9 + 4 = 13."
  },
  {
    q: "Dans un triangle rectangle, comment calcule-t-on le carré d’un côté de l’angle droit à partir des deux autres longueurs ?",
    cours: "theoreme-de-pythagore",
    choices: ["une addition des deux carrés connus", "une soustraction : hypoténuse² − autre côté²", "une soustraction : autre côté² − hypoténuse²", "une soustraction : hypoténuse − autre côté"],
    answer: 1,
    why: "On soustrait les carrés, puis on prend la racine carrée pour obtenir la longueur elle-même."
  },
  {
    q: "Comment s’appelle la relation « carré de l’hypoténuse = somme des carrés des deux autres côtés » ?",
    cours: "theoreme-de-pythagore",
    choices: ["La réciproque", "La propriété de Thalès", "L’égalité de Pythagore", "La contraposée"],
    answer: 2,
    why: "En rouge dans le cahier : cette relation s’appelle l’égalité de Pythagore."
  },
  {
    q: "À quoi sert la réciproque du théorème de Pythagore ?",
    cours: "theoreme-de-pythagore",
    choices: ["À calculer une aire", "À prouver qu’un triangle est rectangle", "À calculer un angle", "À prouver qu’un triangle n’est pas rectangle"],
    answer: 1,
    why: "On l’utilise quand l’égalité est vérifiée."
  },
  {
    q: "Le carré du plus grand côté d’un triangle diffère de la somme des deux autres carrés. Quelle propriété permet de conclure et que prouve-t-elle ?",
    cours: "theoreme-de-pythagore",
    choices: ["la réciproque : le triangle est rectangle", "le théorème : on calcule une longueur", "la réciproque : le triangle n’est pas rectangle", "la contraposée : le triangle n’est pas rectangle"],
    answer: 3,
    why: "Contraposée : si l’égalité n’est pas vérifiée, le triangle ne peut pas être rectangle."
  },
  {
    q: "Triangle DHB : HB = 7 cm, DH = 4,1 cm, DB = 5,7 cm. Est-il rectangle ?",
    cours: "theoreme-de-pythagore",
    choices: ["Oui, en D, car 49 = 49", "Non, car 49 ≠ 49,3", "Oui, en H, car 7 < 9,8", "Non, car 7 ≠ 4,1 + 5,7"],
    answer: 1,
    why: "HB² = 49 et DH² + DB² = 49,3."
  },
  {
    q: "Triangle PMR : MR = 6 cm, PR = 4,8 cm, PM = 3,6 cm. Il est…",
    cours: "theoreme-de-pythagore",
    choices: ["rectangle en P", "rectangle en M", "rectangle en R", "non rectangle"],
    answer: 0,
    why: "36 = 23,04 + 12,96 : l’angle droit est opposé au plus grand côté, MR."
  },
  {
    q: "Pour vérifier avec Pythagore si un triangle est rectangle, quel côté repère-t-on d’abord ?",
    cours: "theoreme-de-pythagore",
    choices: ["Le plus petit", "Le plus grand", "N’importe lequel", "Les deux plus petits"],
    answer: 1,
    why: "Le plus grand côté serait l’hypoténuse."
  },
  {
    q: "L’armoire : 80 cm de large, 250 cm de haut, plafond à 260 cm. Peut-on la redresser ?",
    cours: "diagonale-de-l-armoire",
    choices: ["Oui, la diagonale mesure exactement 250 cm", "Oui, la diagonale fait environ 255,5 cm", "Non, la diagonale fait environ 262,5 cm", "Non, la diagonale mesure exactement 330 cm"],
    answer: 2,
    why: "AC² = 80² + 250² = 68 900, AC ≈ 262,5 cm, plus que 260."
  },
  {
    q: "RAS rectangle en A, RA = 7,2 cm, RS = 9,7 cm. AS mesure…",
    cours: "memo-pythagore",
    choices: ["2,5 cm", "6,5 cm", "12,1 cm", "42,25 cm"],
    answer: 1,
    why: "AS² = 9,7² − 7,2² = 42,25, et √42,25 = 6,5."
  },
  {
    q: "Hypoténuse 17, un côté 15 : l’autre côté mesure…",
    cours: "longueurs-avec-pythagore",
    choices: ["2", "√514", "64", "8"],
    answer: 3,
    why: "17² − 15² = 289 − 225 = 64, √64 = 8."
  },
  {
    q: "Les côtés de l’angle droit mesurent 7 et 10. Quelle est la longueur exacte de l’hypoténuse ?",
    cours: "longueurs-avec-pythagore",
    choices: ["12,2", "√149", "17", "149"],
    answer: 1,
    why: "7² + 10² = 149. 12,2 n’est qu’une valeur approchée."
  },
  {
    q: "Combien de carrés de 1 cm² peut-on tracer dans un carré de 1 dm² ?",
    cours: "exercices-de-conversion",
    choices: ["10", "100", "1 000", "10 000"],
    answer: 1,
    why: "1 dm = 10 cm : 10 rangées de 10 carrés."
  },
  {
    q: "Combien de cubes de 1 cm de côté dans un cube de 1 dm de côté ?",
    cours: "exercices-de-conversion",
    choices: ["10", "100", "1 000", "1 000 000"],
    answer: 2,
    why: "10 × 10 × 10 = 1 000. Dans un cube de 1 m, 1 000 000."
  },
  {
    q: "Convertis 1 L en dm³.",
    cours: "grandeurs-et-unites",
    choices: ["0,001 dm³", "1 dm³", "1 000 dm³", "10 dm³"],
    answer: 1,
    why: "À retenir : 1 L = 1 dm³."
  },
  {
    q: "Convertis 7,5 m³ en litres.",
    cours: "exercices-de-conversion",
    choices: ["75 L", "750 L", "7 500 L", "0,0075 L"],
    answer: 2,
    why: "1 m³ = 1 000 L."
  },
  {
    q: "Convertis 2,5 m² en dm².",
    cours: "exercices-de-conversion",
    choices: ["25 dm²", "250 dm²", "2 500 dm²", "0,25 dm²"],
    answer: 1,
    why: "1 m² = 100 dm²."
  },
  {
    q: "Convertis 0,0324 dm² en mm².",
    cours: "exercices-de-conversion",
    choices: ["324 mm²", "3,24 mm²", "0,00000324 mm²", "32,4 mm²"],
    answer: 0,
    why: "1 dm² = 10 000 mm², donc on multiplie par 10 000."
  },
  {
    q: "Combien de secondes dans une journée ?",
    cours: "exercices-de-conversion",
    choices: ["3 600", "86 400", "1 440", "8 640"],
    answer: 1,
    why: "24 × 3 600 = 86 400."
  },
  {
    q: "Convertis 0,75 h en minutes.",
    cours: "grandeurs-et-unites",
    choices: ["75 min", "7 min 30 s", "30 min", "45 min"],
    answer: 3,
    why: "0,75 × 60 = 45."
  },
  {
    q: "Exprime 1,2 h en heures et minutes.",
    cours: "grandeurs-et-unites",
    choices: ["1 h 20 min", "1 h 12 min", "1 h 02 min", "120 min"],
    answer: 1,
    why: "0,2 h = 0,2 × 60 = 12 min."
  },
  {
    q: "Convertis 25 m/s en km/h.",
    cours: "grandeurs-et-unites",
    choices: ["25 km/h", "250 km/h", "90 km/h", "6,9 km/h"],
    answer: 2,
    why: "25 m × 3 600 = 90 000 m = 90 km en une heure."
  },
  {
    q: "Un avion part à 19 h 50 pour un vol de 1 h 50. Il arrive à…",
    cours: "exercices-de-conversion",
    choices: ["20 h 40", "21 h 40", "21 h 00", "21 h 50"],
    answer: 1,
    why: "19 h 50 + 10 min = 20 h, puis + 1 h 40."
  },
  {
    q: "Un train part à 6 h 47 et arrive à 9 h 18. Le voyage dure…",
    cours: "exercices-de-conversion",
    choices: ["2 h 31", "3 h 31", "2 h 71", "3 h 29"],
    answer: 0,
    why: "13 min pour arriver à 7 h, puis 2 h 18."
  },
  {
    q: "Si f(x) = y, comment appelle-t-on x par rapport à y ?",
    cours: "fonctions-images-et-antecedents",
    choices: ["L’image de y", "Un antécédent de y", "La sortie de la machine", "La fonction"],
    answer: 1,
    why: "y est l’image de x. Plusieurs entrées peuvent donner la même sortie : x est donc un antécédent de y."
  },
  {
    q: "Machine : multiplier par 4, puis ajouter 5. f(3) = ?",
    cours: "fonctions-images-et-antecedents",
    choices: ["32", "17", "12", "27"],
    answer: 1,
    why: "3 × 4 = 12, 12 + 5 = 17."
  },
  {
    q: "Machine : ajouter 7, multiplier par 3, soustraire 1. Quelle écriture convient ?",
    cours: "fonctions-images-et-antecedents",
    choices: ["f(x) = x + 7 × 3 − 1", "f(x) = x × 3 + 7 − 1", "f(x) = (x + 7) × 3 − 1", "f(x) = (x − 1) × 3 + 7"],
    answer: 2,
    why: "Les parenthèses imposent d’ajouter 7 avant de multiplier."
  },
  {
    q: "Machine : diviser par 10, ajouter 1,2, multiplier par 3. f(13,8) = ?",
    cours: "fonctions-images-et-antecedents",
    choices: ["5,74", "7,74", "45", "4,98"],
    answer: 1,
    why: "1,38 + 1,2 = 2,58, puis 2,58 × 3 = 7,74."
  },
  {
    q: "Machine : multiplier par x, soustraire 20, diviser par 10. Quelle écriture convient ?",
    cours: "fonctions-images-et-antecedents",
    choices: ["f(x) = 10 : (x² − 20)", "f(x) = x − 20 : 10", "f(x) = (2x − 20) : 10", "f(x) = (x² − 20) : 10"],
    answer: 3,
    why: "x × x = x², puis − 20, puis : 10."
  },
  {
    q: "Marche arrière : multiplier par 3, ajouter 6, multiplier par 2 donne −42. Le nombre de départ est…",
    cours: "fonctions-images-et-antecedents",
    choices: ["−9", "−21", "−27", "−10"],
    answer: 0,
    why: "−42 : 2 = −21, −21 − 6 = −27, −27 : 3 = −9."
  },
  {
    q: "Pour faire une « marche arrière » dans une machine de calcul, on…",
    cours: "fonctions-images-et-antecedents",
    choices: ["refait les mêmes opérations, dans le même ordre", "fait les opérations contraires, en partant de la fin", "fait les opérations contraires, dans le même ordre", "refait les mêmes opérations, en partant de la fin"],
    answer: 1,
    why: "Une division défait une multiplication, une soustraction défait une addition."
  },
  {
    q: "Programme A : ajouter 8, puis élever au carré. Image de 5 ?",
    cours: "programmes-et-calcul-litteral",
    choices: ["21", "169", "33", "64"],
    answer: 1,
    why: "5 + 8 = 13, 13² = 169."
  },
  {
    q: "g(x) = (x − 7)². Quels nombres ont pour image 9 ?",
    cours: "programmes-et-calcul-litteral",
    choices: ["4 et 10", "16 seulement", "3 et −3", "−4 et −10"],
    answer: 0,
    why: "4 − 7 = −3 et 10 − 7 = 3 : leurs carrés valent 9."
  },
  {
    q: "Quel est l’antécédent de 0 par f(x) = (x + 8)² ?",
    cours: "programmes-et-calcul-litteral",
    choices: ["8", "−8", "0", "64"],
    answer: 1,
    why: "−8 + 8 = 0 et 0² = 0."
  },
  {
    q: "5x × 3x = ?",
    cours: "programmes-et-calcul-litteral",
    choices: ["15x", "8x", "15x²", "8x²"],
    answer: 2,
    why: "5 × 3 = 15 et x × x = x²."
  },
  {
    q: "5x² + 3x² = ?",
    cours: "programmes-et-calcul-litteral",
    choices: ["8x⁴", "8x²", "15x²", "8x"],
    answer: 1,
    why: "On ajoute des x² : 5 + 3 = 8, et on garde x²."
  },
  {
    q: "5x − 3x = ?",
    cours: "programmes-et-calcul-litteral",
    choices: ["2", "2x²", "8x", "2x"],
    answer: 3,
    why: "5 − 3 = 2, on garde x."
  },
  {
    q: "Un basketteur réussit 8 tirs sur 10, un autre 16 sur 20. Qui est le plus performant ?",
    cours: "proportions-et-nombres-decimaux",
    choices: ["Le premier basketteur (8 sur 10)", "Le second basketteur (16 sur 20)", "Ils sont aussi performants (80 %)", "On ne peut pas comparer leurs tirs"],
    answer: 2,
    why: "8/10 = 16/20 = 80 %."
  },
  {
    q: "34/20 est-il un nombre décimal ?",
    cours: "proportions-et-nombres-decimaux",
    choices: ["Oui, il vaut 1,7", "Non, l’écriture est infinie", "Oui, il vaut 0,17", "Oui, il vaut 0,58"],
    answer: 0,
    why: "34/20 = 17/10 = 1,7."
  },
  {
    q: "5/15 est-il un nombre décimal ?",
    cours: "proportions-et-nombres-decimaux",
    choices: ["Oui, il vaut 0,3", "Non, c’est 1/3", "Oui, il vaut 0,33", "Oui, il vaut 3"],
    answer: 1,
    why: "1/3 = 0,333… ne s’arrête jamais : c’est un rationnel non décimal."
  },
  {
    q: "Une classe de 25 élèves compte 15 filles. Quelle est la proportion de filles ?",
    cours: "proportions-et-nombres-decimaux",
    choices: ["15 %", "40 %", "60 %", "75 %"],
    answer: 2,
    why: "15/25 = 60/100."
  },
  {
    q: "Comment réécrire 99 × 54 en partant de 100 × 54 ?",
    cours: "programmes-et-calcul-litteral",
    choices: ["100 × 54 − 54", "100 × 54 + 54", "99 × 50 + 4", "90 × 54 + 9"],
    answer: 0,
    why: "99 = 100 − 1, donc 5 400 − 54 = 5 346."
  },
  {
    q: "Pour a ≠ 0, a⁻ⁿ est égal à…",
    cours: "puissances-et-exposants",
    choices: ["−aⁿ", "−1/aⁿ", "a × (−n)", "1/aⁿ"],
    answer: 3,
    why: "Un exposant négatif indique un inverse, pas un nombre négatif : a⁻ⁿ = 1/aⁿ."
  },
  {
    q: "Combien vaut 2⁻¹ ?",
    cours: "puissances-et-exposants",
    choices: ["−2", "0,5", "−0,5", "1"],
    answer: 1,
    why: "2⁻¹ = 1/2 = 0,5."
  },
  {
    q: "Combien vaut 5⁻² ?",
    cours: "puissances-et-exposants",
    choices: ["−25", "0,4", "0,04", "−0,04"],
    answer: 2,
    why: "5⁻² = 1/5² = 1/25 = 0,04."
  },
  {
    q: "Combien vaut 10⁰ ?",
    cours: "puissances-et-exposants",
    choices: ["0", "10", "On ne peut pas le calculer", "1"],
    answer: 3,
    why: "Tout nombre non nul à la puissance 0 vaut 1 : 10⁰ = 2035⁰ = (−1)⁰ = 1."
  },
  {
    q: "Combien vaut (−3)³ ?",
    cours: "puissances-et-exposants",
    choices: ["−9", "−27", "27", "−81"],
    answer: 1,
    why: "(−3) × (−3) × (−3) = 9 × (−3) = −27. Exposant impair : le résultat est négatif."
  },
  {
    q: "Combien vaut (−2)⁴ ?",
    cours: "puissances-et-exposants",
    choices: ["−16", "−8", "16", "8"],
    answer: 2,
    why: "(−2) × (−2) × (−2) × (−2) = 4 × 4 = 16. Exposant pair : le résultat est positif."
  },
  {
    q: "7³ × 7² = ?",
    cours: "calculs-sur-les-puissances",
    choices: ["7⁶", "49⁵", "14⁵", "7⁵"],
    answer: 3,
    why: "Même base : on ajoute les exposants, 3 + 2 = 5. On compte cinq facteurs 7."
  },
  {
    q: "3⁵ / 3³ = ?",
    cours: "calculs-sur-les-puissances",
    choices: ["3²", "3⁸", "1²", "3¹⁵"],
    answer: 0,
    why: "Même base : on soustrait les exposants, 5 − 3 = 2. Trois facteurs 3 se simplifient."
  },
  {
    q: "(2³)² = ?",
    cours: "calculs-sur-les-puissances",
    choices: ["2⁵", "2⁹", "2⁶", "4⁶"],
    answer: 2,
    why: "(aᵏ)ⁿ = aᵏˣⁿ : 2³ × 2³ = 2⁶ = 64."
  },
  {
    q: "10⁻³ = ?",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    choices: ["−1 000", "0,001", "−0,001", "0,0001"],
    answer: 1,
    why: "10⁻³ = 1/1 000 = 0,001 : le chiffre 1 au 3e rang après la virgule."
  },
  {
    q: "Le préfixe giga (G) correspond à…",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    choices: ["10⁶", "10³", "10¹²", "10⁹"],
    answer: 3,
    why: "giga = 10⁹, soit un milliard. 10⁶ est méga, 10¹² est téra, 10³ est kilo."
  },
  {
    q: "Le préfixe nano (n) correspond à…",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    choices: ["10⁻⁶", "10⁻⁹", "10⁻³", "10⁹"],
    answer: 1,
    why: "nano = 10⁻⁹, un milliardième. 10⁻⁶ est micro, 10⁻³ est milli."
  },
  {
    q: "1 Go (gigaoctet), c’est combien d’octets ?",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    choices: ["1 000 000", "1 000", "1 000 000 000", "1 000 000 000 000"],
    answer: 2,
    why: "1 Go = 10⁹ octets = 1 000 000 000 octets, soit un milliard."
  },
  {
    q: "Mille milliards, c’est…",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    choices: ["10⁹", "10¹⁵", "10⁶", "10¹²"],
    answer: 3,
    why: "10³ × 10⁹ = 10¹². « Mille milliards de mille sabords » : 10³ × 10⁹ × 10³ = 10¹⁵."
  },
  {
    q: "Dans l’écriture scientifique a × 10ᵏ d’un nombre strictement positif, le nombre a vérifie…",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    choices: ["0 ≤ a < 1", "1 ≤ a < 10", "1 < a ≤ 10", "0 < a < 100"],
    answer: 1,
    why: "a a un seul chiffre non nul avant la virgule : 1 ≤ a < 10, et k est un entier relatif."
  },
  {
    q: "Quelle est l’écriture scientifique de 149 597 870 km, arrondie à trois chiffres significatifs ?",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    choices: ["1,49 × 10⁸ km", "1,50 × 10⁹ km", "1,50 × 10⁸ km", "1,49 × 10⁷ km"],
    answer: 2,
    why: "149 597 870 = 1,4959787 × 10⁸. Le quatrième chiffre significatif est 5 : on arrondit 1,4959787 à 1,50. Écrire 1,49 serait tronquer."
  },
  {
    q: "En écriture scientifique, le rayon d’un atome de fer (0,000 000 000 126 m) s’écrit…",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    choices: ["1,26 × 10⁻¹⁰ m", "1,26 × 10⁻¹² m", "1,26 × 10¹⁰ m", "126 × 10⁻¹² m"],
    answer: 0,
    why: "La virgule avance de 10 rangs vers la droite : exposant −10. 126 × 10⁻¹² a la bonne valeur, mais 126 n’est pas entre 1 et 10."
  },
  {
    q: "Qu’est-ce qu’une expression littérale ?",
    cours: "expressions-litterales",
    choices: ["Un calcul dans lequel certains nombres sont écrits à l’aide de lettres", "Une phrase qui décrit un calcul avec des mots, sans aucun chiffre ni symbole", "Une égalité qui n’est vraie que pour une seule valeur de la lettre", "Un nombre écrit en toutes lettres plutôt qu’avec des chiffres"],
    answer: 0,
    why: "Définition du cahier : un calcul dans lequel certains nombres sont écrits à l’aide de lettres.",
    recent: true
  },
  {
    q: "Dans une expression littérale, une variable est une lettre…",
    cours: "expressions-litterales",
    choices: ["qui exprime une valeur particulière, comme π", "qu’on peut remplacer par différentes valeurs", "qui vaut toujours zéro dans le calcul", "qu’on n’a pas le droit de remplacer"],
    answer: 1,
    why: "Une variable peut être remplacée par différentes valeurs. Une lettre qui exprime une valeur particulière est une constante.",
    recent: true
  },
  {
    q: "Dans la formule du périmètre d’un cercle, 2 × R × π, que sont R et π ?",
    cours: "expressions-litterales",
    choices: ["R est une constante, π est une variable", "R et π sont deux variables", "R est une variable, π est une constante", "R et π sont deux constantes"],
    answer: 2,
    why: "Le rayon R change d’un cercle à l’autre : c’est une variable. π exprime une valeur particulière : c’est une constante.",
    recent: true
  },
  {
    q: "Quand dit-on que deux expressions sont équivalentes ?",
    cours: "expressions-litterales",
    choices: ["Quand elles donnent le même résultat pour au moins une valeur de la variable", "Quand elles contiennent les mêmes lettres et les mêmes nombres", "Quand elles ont le même nombre de termes", "Quand elles donnent le même résultat pour toutes les valeurs des variables"],
    answer: 3,
    why: "Il faut être sûr du même résultat pour toutes les valeurs de la ou des variables, pas seulement pour une.",
    recent: true
  },
  {
    q: "x + x + x est équivalent à…",
    cours: "expressions-litterales",
    choices: ["x³", "3x", "3 + x", "x + 3x"],
    answer: 1,
    why: "On ajoute trois fois x : x + x + x = 3x. x³ serait x × x × x.",
    recent: true
  },
  {
    q: "Un carré de n carreaux de côté (n ≥ 2) a une bordure d’un carreau de large à l’intérieur. Combien de carreaux forme-t-elle ?",
    cours: "expressions-litterales",
    choices: ["n × 4", "n × 4 + 4", "n × 4 − 4", "n × 2 − 4"],
    answer: 2,
    why: "Les quatre côtés donnent 4n carreaux, mais chaque coin a été compté deux fois. On retire donc 4 : il reste 4n − 4.",
    recent: true
  },
  {
    q: "Développer une expression, c’est…",
    cours: "distributivite-simple",
    choices: ["la remplacer par un seul nombre, en choisissant une valeur", "trouver un calcul équivalent écrit comme un produit avec parenthèses", "regrouper tous ses termes dans une seule parenthèse", "trouver un calcul équivalent écrit comme une somme sans parenthèses"],
    answer: 3,
    why: "Phrase complétée en haut de la fiche méthode : un calcul équivalent, écrit comme une somme sans parenthèses.",
    recent: true
  },
  {
    q: "La distributivité simple s’écrit…",
    cours: "distributivite-simple",
    choices: ["k(a + b) = ka + b", "k(a + b) = ka + kb", "k(a + b) = ka × kb", "k(a + b) = k + ab"],
    answer: 1,
    why: "Le facteur k multiplie chaque terme de la parenthèse : k × a + k × b.",
    recent: true
  },
  {
    q: "Développe 5(−a + 3b − 1,2).",
    cours: "distributivite-simple",
    choices: ["−5a + 3b − 1,2", "5a + 15b − 6", "−5a + 15b − 6", "−5a + 15b − 1,2"],
    answer: 2,
    why: "5 × (−a) = −5a ; 5 × 3b = 15b ; 5 × (−1,2) = −6. Le 5 multiplie les trois termes.",
    recent: true
  },
  {
    q: "Développe 6y(−4 + 7y).",
    cours: "distributivite-simple",
    choices: ["−24y + 42y²", "−24y + 42y", "−24y − 42y²", "24y + 42y²"],
    answer: 0,
    why: "6y × (−4) = −24y et 6y × 7y = 42y², car y × y = y².",
    recent: true
  },
  {
    q: "Développe −3z(9 − 3z).",
    cours: "distributivite-simple",
    choices: ["−27z − 9z²", "−27z + 9z", "27z − 9z²", "−27z + 9z²"],
    answer: 3,
    why: "−3z × 9 = −27z et −3z × (−3z) = +9z², car −3 × (−3) = +9 et z × z = z².",
    recent: true
  },
  {
    q: "Développe −17(−2a − 0,5b).",
    cours: "distributivite-simple",
    choices: ["−34a − 8,5b", "34a + 8,5b", "34a − 8,5b", "−34a + 8,5b"],
    answer: 1,
    why: "−17 × (−2a) = +34a et −17 × (−0,5b) = +8,5b : à chaque fois, moins par moins donne plus.",
    recent: true
  },
  {
    q: "Développe t(t + 1).",
    cours: "distributivite-simple",
    choices: ["2t + 1", "t² + 1", "t² + t", "2t + t"],
    answer: 2,
    why: "t × t = t² et t × 1 = t. Sur la fiche : t² + 1t, qu’on écrit t² + t.",
    recent: true
  },
  {
    q: "D’après la fiche méthode, que sous-entend la consigne « développer » ?",
    cours: "distributivite-simple",
    choices: ["Qu’il faut aussi réduire le résultat", "Qu’il faut garder les parenthèses", "Qu’il faut remplacer les lettres par des nombres", "Qu’il faut s’arrêter au premier calcul"],
    answer: 0,
    why: "Remarque de la fiche : dans la consigne « développer », il est implicite que le résultat doit aussi être réduit.",
    recent: true
  },
  {
    q: "Soustraire un nombre est équivalent à…",
    cours: "signes-et-parentheses",
    choices: ["ajouter son inverse", "multiplier par son opposé", "soustraire son opposé", "ajouter son opposé"],
    answer: 3,
    why: "Rappel de la fiche : x − y = x + (opposé de y).",
    recent: true
  },
  {
    q: "+(−5x² − 7p + 17) = ?",
    cours: "signes-et-parentheses",
    choices: ["5x² + 7p − 17", "−5x² − 7p + 17", "5x² − 7p + 17", "−5x² + 7p − 17"],
    answer: 1,
    why: "+(E) = E : un + devant une parenthèse ne change aucun signe. Le − devant 5x² reste.",
    recent: true
  },
  {
    q: "−(−5x² − 7p + 17) = ?",
    cours: "signes-et-parentheses",
    choices: ["5x² + 7p − 17", "5x² − 7p + 17", "−5x² − 7p − 17", "5x² + 7p + 17"],
    answer: 0,
    why: "−(E) est l’opposé de E : chaque terme change de signe, les trois.",
    recent: true
  },
  {
    q: "Développe et réduis (−5b + 3) − (b² + 6b − 2,1).",
    cours: "signes-et-parentheses",
    choices: ["−b² + b + 0,9", "−b² − 11b + 0,9", "−b² − 11b + 5,1", "b² − 11b + 5,1"],
    answer: 2,
    why: "On ajoute l’opposé : −5b + 3 − b² − 6b + 2,1. Puis on réduit : −5b − 6b = −11b et 3 + 2,1 = 5,1.",
    recent: true
  },
  {
    q: "Qu’est-ce qu’un algorithme ?",
    cours: "scripts-scratch",
    choices: ["Une liste des résultats possibles d’un calcul", "Une suite ordonnée de consignes pour une tâche", "Un relevé des valeurs prises par une variable", "Un ensemble de données à saisir au départ"],
    answer: 1,
    why: "L’algorithme décrit les actions et leur ordre. Dans Scratch, on les traduit en blocs pour construire un script.",
    recent: true
  },
  {
    q: "Scratch : un lutin part de (−20 ; 15), s’oriente à 0° puis avance de 30 pas. Où arrive-t-il ?",
    cours: "scripts-scratch",
    choices: ["(10 ; 15)", "(−20 ; −15)", "(−50 ; 15)", "(−20 ; 45)"],
    answer: 3,
    why: "À 0°, le lutin regarde vers le haut : x reste à −20 et y passe de 15 à 15 + 30 = 45.",
    recent: true
  },
  {
    q: "Scratch : le lutin regarde à gauche. Il tourne de 90° dans le sens des aiguilles d’une montre. Où regarde-t-il ?",
    cours: "scripts-scratch",
    choices: ["Vers le haut", "Vers le bas", "Vers la droite", "Vers la gauche"],
    answer: 0,
    why: "La direction de départ est −90°. Un quart de tour dans le sens horaire donne −90° + 90° = 0°, vers le haut.",
    recent: true
  },
  {
    q: "Scratch : on saisit 7, puis le script exécute « mettre n à réponse » et « répéter 3 fois : ajouter 4 à n ». Combien vaut n à la fin ?",
    cours: "scripts-scratch",
    choices: ["11", "12", "19", "33"],
    answer: 2,
    why: "On initialise n une seule fois à 7. La boucle ajoute 4 trois fois : 7 → 11 → 15 → 19.",
    recent: true
  },
  {
    q: "Scratch : « mettre n à 8 ; si n > 8 alors ajouter 3 à n ». Après le test, le script ajoute 2 à n dans tous les cas. Combien vaut n ?",
    cours: "scripts-scratch",
    choices: ["11", "10", "13", "8"],
    answer: 1,
    why: "8 n’est pas strictement supérieur à 8. On saute l’ajout de 3, puis on exécute l’ajout de 2 : 8 + 2 = 10.",
    recent: true
  },
  {
    q: "Dans (4x − 3)(2x + 5), quels produits faut-il additionner avant de réduire ?",
    cours: "double-distributivite",
    choices: ["8x² + 20x + 6x − 15", "8x² − 20x − 6x + 15", "8x² + 20x − 6x + 15", "8x² + 20x − 6x − 15"],
    answer: 3,
    why: "4x multiplie 2x et 5, puis −3 multiplie 2x et 5. Les deux derniers produits sont négatifs.",
    recent: true
  },
  {
    q: "Quelle est la forme développée et réduite de (−x + 2)(3 − 5x) ?",
    cours: "double-distributivite",
    choices: ["5x² − 13x + 6", "5x² − 7x + 6", "−5x² − 13x + 6", "5x² + 7x − 6"],
    answer: 0,
    why: "−3x + 5x² + 6 − 10x = 5x² − 13x + 6. Le produit de −x par −5x est positif ou nul.",
    recent: true
  },
  {
    q: "Quelle expression est égale à (3x + 4)² pour tout x ?",
    cours: "identites-remarquables",
    choices: ["9x² + 12x + 16", "3x² + 24x + 16", "9x² + 24x + 16", "9x² + 24x + 8"],
    answer: 2,
    why: "Le carré de 3x est 9x², le double produit vaut 2 × 3x × 4 = 24x et le carré de 4 vaut 16.",
    recent: true
  },
  {
    q: "Développe (7 − 2t)².",
    cours: "identites-remarquables",
    choices: ["49 − 14t + 4t²", "49 − 28t + 4t²", "49 − 28t − 4t²", "49 + 28t + 4t²"],
    answer: 1,
    why: "Le double produit est soustrait : −2 × 7 × 2t = −28t. Le dernier carré est (−2t)² = 4t².",
    recent: true
  },
  {
    q: "Que vaut (0,5x + 3)(0,5x − 3) après développement et réduction ?",
    cours: "identites-remarquables",
    choices: ["0,25x² + 9", "0,50x² − 9", "0,25x² − 6", "0,25x² − 9"],
    answer: 3,
    why: "Les termes en x s’annulent. Il reste la différence des carrés : (0,5x)² − 3² = 0,25x² − 9.",
    recent: true
  },
  {
    q: "Quel programme est équivalent à 3(2x − 1) − (x − 7) pour tout x ?",
    cours: "preuve-et-contre-exemple",
    choices: ["Multiplier par 5 puis ajouter 4", "Multiplier par 5 puis retirer 10", "Multiplier par 7 puis ajouter 4", "Multiplier par 7 puis retirer 10"],
    answer: 0,
    why: "3(2x − 1) − (x − 7) = 6x − 3 − x + 7 = 5x + 4. La forme développée et réduite donne les deux opérations.",
    recent: true
  },
  {
    q: "On affirme que x² + 2 = 3x pour tout x. Parmi 0, 1, 2 et 3, quelles sont les deux valeurs qui réfutent cette affirmation ?",
    cours: "preuve-et-contre-exemple",
    choices: ["x = 0 et x = 1", "x = 1 et x = 2", "x = 0 et x = 3", "x = 2 et x = 3"],
    answer: 2,
    why: "À 0, on obtient 2 et 0 ; à 3, on obtient 11 et 9. Chacun de ces deux écarts suffit à réfuter l’affirmation. À 1 et à 2, l’égalité est vérifiée.",
    recent: true
  },
  {
    q: "Deux triangles ont des angles de 35°, 65° et 80° chacun. Que peut-on affirmer de leurs côtés correspondants ?",
    cours: "triangles-semblables",
    choices: ["Ils ont tous des longueurs égales", "Ils ont des longueurs proportionnelles", "Leurs longueurs ont le même écart", "Leurs longueurs ont la même somme"],
    answer: 1,
    why: "Les trois paires d’angles égaux assurent la similitude. Un même coefficient relie les longueurs, mais il ne vaut pas forcément 1.",
    recent: true
  },
  {
    q: "On agrandit un triangle de côtés 6, 8 et 10 cm avec un coefficient de 1,5. Quelles sont les trois longueurs obtenues ?",
    cours: "triangles-semblables",
    choices: ["9, 11 et 13 cm", "9, 12 et 14 cm", "8, 10 et 12 cm", "9, 12 et 15 cm"],
    answer: 3,
    why: "9/6 = 12/8 = 15/10 = 1,5. Il faut le même rapport pour les trois côtés, pas la même différence.",
    recent: true
  },
  {
    q: "Dans une réduction, un côté de 12 cm devient un côté de 9 cm. Que devient un côté de 16 cm ?",
    cours: "triangles-semblables",
    choices: ["12 cm", "13 cm", "21 cm", "15 cm"],
    answer: 0,
    why: "Le coefficient de réduction est 9/12 = 0,75. On multiplie 16 par 0,75, ce qui donne 12 cm, au lieu de soustraire 3 cm.",
    recent: true
  }
];

QUIZ.extra = [
  {
    q: "Les côtés de l’angle droit mesurent 3 et 4. Quel triplet de longueurs obtient-on avec l’hypoténuse ?",
    cours: "triplets-pythagoriciens",
    choices: ["2, 3, 4", "3, 4, 5", "4, 5, 6", "5, 6, 7"],
    answer: 1,
    why: "3² + 4² = 25 = 5². Le triplet pythagoricien est (3, 4, 5)."
  },
  {
    q: "L’hypoténuse mesure 13 et un côté de l’angle droit mesure 5. Quel est le triplet des trois longueurs, dans l’ordre croissant ?",
    cours: "triplets-pythagoriciens",
    choices: ["5, 12, 13", "5, 10, 15", "6, 7, 8", "1, 2, 3"],
    answer: 0,
    why: "13² − 5² = 169 − 25 = 144 = 12². Le côté manquant mesure 12."
  },
  {
    q: "De quand date environ la tablette babylonienne Plimpton 322, qui présente des triplets pythagoriciens ?",
    cours: "triplets-pythagoriciens",
    choices: ["1800 avant J.-C.", "600 avant J.-C.", "500 après J.-C.", "1500 après J.-C."],
    answer: 0,
    why: "La tablette Plimpton 322, bien avant Pythagore."
  },
  {
    q: "Pour vérifier un angle droit, un maçon mesure 60 cm et 80 cm. La diagonale doit faire…",
    cours: "triplets-pythagoriciens",
    choices: ["1,40 m", "1 m", "70 cm", "1,20 m"],
    answer: 1,
    why: "Triplet 6, 8, 10 : 3600 + 6400 = 10 000, √10 000 = 100 cm."
  },
  {
    q: "√(4 × 9) = ?",
    cours: "racines-et-irrationnels",
    choices: ["√4 × √9 = 6", "4 × 9 = 36", "√4 + √9 = 5", "√(4 + 9) = √13"],
    answer: 0,
    why: "Pour a et b positifs ou nuls, √(a × b) = √a × √b. Ici, 2 × 3 = 6."
  },
  {
    q: "Entre quels entiers consécutifs se trouve √40 ?",
    cours: "racines-et-irrationnels",
    choices: ["4 et 5", "6 et 7", "5 et 6", "7 et 8"],
    answer: 1,
    why: "6² = 36 et 7² = 49."
  },
  {
    q: "Comment qualifie-t-on √2, qui ne peut pas s’écrire comme le quotient de deux entiers ?",
    cours: "racines-et-irrationnels",
    choices: ["entier", "décimal", "irrationnel", "négatif"],
    answer: 2,
    why: "Son écriture décimale est infinie et non périodique. Une écriture infinie ne suffit pas : 1/3 = 0,333… est rationnel."
  },
  {
    q: "Combien vaut 15² ?",
    cours: "carres-parfaits",
    choices: ["150", "225", "215", "125"],
    answer: 1,
    why: "15 × 15 = 225."
  },
  {
    q: "Parmi 2/7, 3/8, 1/3 et 5/6, quelle fraction a une écriture décimale finie ?",
    cours: "familles-de-nombres",
    choices: ["2/7", "3/8", "1/3", "5/6"],
    answer: 1,
    why: "8 = 2 × 2 × 2 : 3/8 = 0,375."
  },
  {
    q: "f : x ↦ 4x + 5 se lit…",
    cours: "ecrire-et-reduire",
    choices: ["f est l’antécédent qui a pour image 4x + 5", "x est la fonction qui à f associe 4x + 5", "f est la fonction qui à x associe 4x + 5", "f est l’équation qui a pour solution 4x + 5"],
    answer: 2,
    why: "La flèche ↦ se lit « associe »."
  },
  {
    q: "Développe 2(3x + 6).",
    cours: "ecrire-et-reduire",
    choices: ["6x + 6", "6x + 12", "5x + 8", "3x + 12"],
    answer: 1,
    why: "k(a + b) = ka + kb."
  },
  {
    q: "a² + 4a² = ?",
    cours: "ecrire-et-reduire",
    choices: ["5a⁴", "5a²", "4a⁴", "5a"],
    answer: 1,
    why: "On ajoute des termes de même nature."
  },
  {
    q: "Pour passer de m/s à km/h, on multiplie par…",
    cours: "raccourcis-de-conversion",
    choices: ["3,6", "60", "1 000", "36"],
    answer: 0,
    why: "3 600 s dans une heure, 1 000 m dans un km : 3 600 : 1 000 = 3,6."
  },
  {
    q: "Exprime 1,5 h en heures et minutes.",
    cours: "raccourcis-de-conversion",
    choices: ["1 h 50 min", "1 h 30 min", "1 h 05 min", "2 h 30 min"],
    answer: 1,
    why: "0,5 h = 30 min."
  },
  {
    q: "Combien de m² y a-t-il dans un hectare ?",
    cours: "raccourcis-de-conversion",
    choices: ["100 m²", "1 000 m²", "10 000 m²", "1 000 000 m²"],
    answer: 2,
    why: "1 ha = 1 hm² = 100 m × 100 m."
  },
  {
    q: "Quelle est environ l’altitude du Mont-Blanc ?",
    cours: "raccourcis-de-conversion",
    choices: ["4 100 m", "4 805 m", "3 500 m", "8 848 m"],
    answer: 1,
    why: "Environ 4 805 m, selon la neige au sommet. 8 848 m, c’est l’Everest."
  },
  {
    q: "(−3)² et −3² valent respectivement…",
    cours: "pieges-des-puissances",
    choices: ["9 et 9", "−9 et −9", "−9 et 9", "9 et −9"],
    answer: 3,
    why: "Avec parenthèses, (−3) × (−3) = 9. Sans parenthèses, l’exposant ne porte que sur 3 : −(3 × 3) = −9."
  },
  {
    q: "Une puissance d’un nombre négatif est négative quand l’exposant est…",
    cours: "pieges-des-puissances",
    choices: ["pair", "négatif", "impair", "nul"],
    answer: 2,
    why: "Les signes moins vont par paires : il en reste un seul si l’exposant est impair, comme (−3)³ = −27."
  },
  {
    q: "2¹⁰ = ?",
    cours: "pieges-des-puissances",
    choices: ["1 000", "20", "512", "1 024"],
    answer: 3,
    why: "2¹⁰ = 1 024, juste un peu plus que 1 000. 512 = 2⁹."
  },
  {
    q: "Pourquoi dit-on parfois que 1 Ko vaut 1 024 octets ?",
    cours: "pieges-des-puissances",
    choices: ["Parce que 2¹⁰ = 1 024, proche de 1 000", "Parce que 10³ = 1 024", "Parce qu’un octet contient 1 024 bits, et non 8", "Parce que les disques durs sont vendus en octets"],
    answer: 0,
    why: "Les ordinateurs comptent en puissances de 2, et 2¹⁰ = 1 024 ≈ 1 000. Officiellement, 1 024 octets, c’est un kibioctet."
  },
  {
    q: "Quel est l’ordre de grandeur de la distance Terre-Soleil, environ 1,50 × 10⁸ km ?",
    cours: "pieges-des-puissances",
    choices: ["10⁶ km", "10⁸ km", "10¹⁰ km", "10⁹ km"],
    answer: 1,
    why: "1,50 est plus proche de 1 que de 10. La distance est de l’ordre de 10⁸ km."
  },
  {
    q: "Développe et réduis (x + 3)(x + 5).",
    cours: "verifier-un-developpement",
    choices: ["x² + 15", "x² + 8x + 15", "x² + 8x + 8", "2x + 8"],
    answer: 1,
    why: "Quatre produits : x² + 5x + 3x + 15, puis on réduit : x² + 8x + 15.",
    recent: true
  },
  {
    q: "Développe et réduis (2x − 3)(x + 4).",
    cours: "verifier-un-developpement",
    choices: ["2x² + 5x − 12", "2x² − 12", "2x² + 11x − 12", "2x² + 5x + 12"],
    answer: 0,
    why: "2x² + 8x − 3x − 12 = 2x² + 5x − 12. Attention : −3 × 4 = −12.",
    recent: true
  },
  {
    q: "Quand on développe (a + b)(c + d), combien de produits obtient-on avant de réduire ?",
    cours: "double-distributivite",
    choices: ["2", "3", "4", "8"],
    answer: 2,
    why: "Chaque terme de la première parenthèse multiplie chaque terme de la seconde : ac + ad + bc + bd.",
    recent: true
  },
  {
    q: "Développe et réduis 3 − 2(x + 5).",
    cours: "verifier-un-developpement",
    choices: ["x + 5", "−2x + 13", "−2x − 2", "−2x − 7"],
    answer: 3,
    why: "La multiplication est prioritaire : on distribue −2, ce qui donne 3 − 2x − 10 = −2x − 7. On ne calcule pas 3 − 2 d’abord.",
    recent: true
  },
  {
    q: "Pour vérifier 6y(−4 + 7y) = −24y + 42y², on remplace y par 2. Que trouve-t-on des deux côtés ?",
    cours: "verifier-un-developpement",
    choices: ["18", "72", "120", "240"],
    answer: 2,
    why: "12 × (−4 + 14) = 12 × 10 = 120, et −48 + 168 = 120.",
    recent: true
  },
  {
    q: "On teste une seule valeur : l’expression de départ et le développement donnent le même résultat. Que peut-on en conclure ?",
    cours: "verifier-un-developpement",
    choices: ["Les deux expressions sont forcément équivalentes", "C’est bon signe, mais ce n’est pas une preuve", "Le développement contient forcément une erreur", "Il faut refaire le test avec la même valeur"],
    answer: 1,
    why: "Une seule valeur ne prouve rien : x² et 2x valent tous les deux 4 pour x = 2, sans être équivalentes. En revanche, deux résultats différents prouvent une erreur.",
    recent: true
  },
  {
    q: "Pour calculer 63 × 57 de tête, quelle écriture utilise la différence de deux carrés ?",
    cours: "calcul-mental-et-identites",
    choices: ["60² + 3²", "60² − 6²", "60² − 3²", "60² + 6²"],
    answer: 2,
    why: "63 et 57 sont à 3 de 60 : (60 + 3)(60 − 3) = 60² − 3² = 3 600 − 9 = 3 591.",
    recent: true
  },
  {
    q: "Quelle décomposition permet de calculer 39² en partant de 40² ?",
    cours: "calcul-mental-et-identites",
    choices: ["1 600 − 80 + 1", "1 600 − 40 + 1", "1 600 − 80 − 1", "1 600 + 80 − 1"],
    answer: 0,
    why: "(40 − 1)² = 40² − 2 × 40 × 1 + 1² = 1 521. On soustrait le double produit et on ajoute le dernier carré.",
    recent: true
  },
  {
    q: "Scratch : pour tracer un triangle équilatéral en trois pas de même longueur, de quel angle le lutin doit-il tourner entre deux côtés ?",
    cours: "triangles-et-echelles-scratch",
    choices: ["60°", "90°", "180°", "120°"],
    answer: 3,
    why: "Le lutin effectue trois rotations identiques pour un tour complet : 360° / 3 = 120°. L’angle intérieur, lui, vaut 60°.",
    recent: true
  },
  {
    q: "Un script trace un triangle de périmètre 54 pas. On multiplie chaque longueur par 1,5 sans changer les rotations. Que devient le périmètre ?",
    cours: "triangles-et-echelles-scratch",
    choices: ["36 pas", "81 pas", "72 pas", "57 pas"],
    answer: 1,
    why: "La somme des trois longueurs est multipliée par le même coefficient que chaque côté : 54 × 1,5 = 81 pas.",
    recent: true
  }
];
