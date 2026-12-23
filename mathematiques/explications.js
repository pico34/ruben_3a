QUIZ.expliquer = [
  {
    q: "Énonce le théorème de Pythagore et explique quand on l’utilise.",
    cours: "theoreme-de-pythagore",
    reponse: "Si un triangle est rectangle, alors le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés. Cette relation s’appelle l’égalité de Pythagore. On utilise le théorème quand on sait que le triangle est rectangle et qu’on connaît deux longueurs : il sert alors à calculer la longueur du troisième côté. Par exemple, dans le triangle ARE rectangle en R, on écrit AE² = RE² + RA².",
    cles: ["triangle est rectangle", "carré de l’hypoténuse", "somme des carrés", "égalité de Pythagore", "deux longueurs"]
  },
  {
    q: "Définis : la racine carrée d’un nombre positif a (définition géométrique, puis définition algébrique).",
    cours: "racines-carrees",
    reponse: "Géométriquement, √a est la longueur du côté d’un carré d’aire a : un carré de côté √15 a pour aire 15. Algébriquement, √a est le nombre positif dont le carré vaut a, c’est-à-dire (√a)² = a. Par exemple, √49 = 7, car 7² = 49 et 7 est positif. Au collège, la racine carrée d’un nombre négatif n’est pas définie : la calculatrice affiche une erreur.",
    cles: ["longueur du côté d’un carré d’aire a", "nombre positif dont le carré vaut a", "(√a)² = a", "n’est pas définie"]
  },
  {
    q: "Pourquoi √13 × √13 est-il égal à 13 ?",
    cours: "racines-carrees",
    reponse: "Par définition, √13 est le nombre positif dont le carré vaut 13. Multiplier √13 par lui-même, c’est calculer son carré, donc (√13)² = 13. On peut aussi le voir géométriquement : √13 est la longueur du côté d’un carré d’aire 13, et l’aire de ce carré est justement √13 × √13. De façon générale, pour tout nombre positif a, on a √a × √a = a.",
    cles: ["nombre positif dont le carré vaut 13", "(√13)² = 13", "√a × √a = a"]
  },
  {
    q: "Quelle différence entre une valeur exacte et une valeur approchée ? Donne un exemple avec Pythagore.",
    cours: "longueurs-avec-pythagore",
    reponse: "Une valeur exacte est écrite sans arrondi, au besoin avec le symbole √, car certains nombres comme √2 ou √13 ne sont ni décimaux ni des fractions. Une valeur approchée est un arrondi, signalé par le symbole ≈. Par exemple, si AE² = 13, alors AE = √13 est la valeur exacte et AE ≈ 3,6 cm est la valeur approchée au dixième. Quand la consigne demande la valeur exacte, un arrondi ne suffit pas.",
    cles: ["valeur exacte", "symbole √", "valeur approchée", "√13", "≈ 3,6"]
  },
  {
    q: "Explique comment on calcule une longueur avec le théorème de Pythagore (méthode pas à pas).",
    cours: "theoreme-de-pythagore",
    reponse: "On nomme le triangle rectangle et son angle droit : « dans le triangle ARE rectangle en R, d’après le théorème de Pythagore ». On écrit l’égalité avec les lettres : AE² = ER² + AR². On remplace par les valeurs : AE² = 3² + 2². On calcule le carré de la longueur cherchée : AE² = 13. Enfin, on prend la racine carrée, AE = √13, soit environ 3,6 cm, et on donne l’unité.",
    cles: ["rectangle en R", "égalité avec les lettres", "remplace par les valeurs", "racine carrée", "unité"]
  },
  {
    q: "Pourquoi fait-on une soustraction quand on cherche un côté de l’angle droit avec Pythagore ?",
    cours: "theoreme-de-pythagore",
    reponse: "Le carré de l’hypoténuse est la somme des carrés des deux côtés de l’angle droit. Pour isoler le carré d’un côté de l’angle droit, on fait une soustraction : hypoténuse² − autre côté². Dans LMN rectangle en N, avec LM = 7,2 cm et LN = 3 cm, on obtient NM² = 7,2² − 3² = 42,84 en cm². On prend ensuite la racine carrée : NM = √42,84 cm ≈ 6,5 cm.",
    cles: ["côté de l’angle droit", "soustraction", "hypoténuse² − autre côté²"]
  },
  {
    q: "Explique comment on reconnaît l’hypoténuse dans un triangle rectangle, et pourquoi c’est important.",
    cours: "theoreme-de-pythagore",
    reponse: "L’hypoténuse est le côté opposé à l’angle droit. C’est le plus grand côté du triangle rectangle. Dans ARE rectangle en R, c’est [AE] : son nom ne contient pas R. Son carré est égal à la somme des deux autres carrés : AE² = RE² + RA². On additionne donc les carrés pour trouver AE², mais on les soustrait pour trouver RE² ou RA².",
    cles: ["angle droit", "plus grand côté", "AE² = RE² + RA²", "somme des deux autres carrés"]
  },
  {
    q: "Énonce la réciproque du théorème de Pythagore et explique à quoi elle sert.",
    cours: "theoreme-de-pythagore",
    reponse: "Si, dans un triangle, l’égalité de Pythagore est vérifiée, alors ce triangle est rectangle, et le plus grand côté est l’hypoténuse. La réciproque sert à prouver qu’un triangle est rectangle : on l’utilise quand on connaît les trois côtés. Par exemple, dans PMR avec MR = 6 cm, PR = 4,8 cm et PM = 3,6 cm, on a MR² = 36 et PR² + PM² = 36 : d’après la réciproque, PMR est rectangle en P.",
    cles: ["égalité de Pythagore est vérifiée", "triangle est rectangle", "trois côtés", "réciproque"]
  },
  {
    q: "Explique comment on vérifie si un triangle est rectangle quand on connaît ses trois côtés (méthode pas à pas).",
    cours: "theoreme-de-pythagore",
    reponse: "On cite le triangle et la méthode, puis on repère le plus grand côté, celui qui serait l’hypoténuse. On calcule séparément son carré d’un côté, et la somme des carrés des deux autres côtés de l’autre. On compare les deux résultats. S’ils sont égaux, l’égalité de Pythagore est vérifiée et on conclut avec la réciproque que le triangle est rectangle. Sinon, on conclut avec la contraposée qu’il n’est pas rectangle, comme pour DHB où HB² = 49 et DH² + DB² = 49,3.",
    cles: ["plus grand côté", "calcule séparément", "compare", "réciproque", "contraposée"]
  },
  {
    q: "Définis : l’image et l’antécédent d’un nombre par une fonction.",
    cours: "fonctions-images-et-antecedents",
    reponse: "Une fonction est comme une machine de calcul : à chaque entrée autorisée x, elle associe une seule image f(x). Si f(x) = 4x + 5, alors f(3) = 17 : 3 est un antécédent de 17. Un résultat peut avoir zéro, un ou plusieurs antécédents. Par exemple, avec g(x) = (x − 7)², 9 a deux antécédents, 4 et 10 ; 0 en a un seul, 7 ; −1 n’en a aucun car un carré ne peut pas être négatif.",
    cles: ["machine de calcul", "antécédent", "image", "f(x) = 4x + 5"]
  },
  {
    q: "Explique comment on retrouve un antécédent avec la marche arrière d’une machine de calcul.",
    cours: "fonctions-images-et-antecedents",
    reponse: "On part du résultat, c’est-à-dire de l’image, et on fait les opérations contraires dans l’ordre inverse : une multiplication devient une division, une addition devient une soustraction. Par exemple, pour la machine « multiplier par 3, ajouter 6, multiplier par 2 » et le résultat −42, on divise par 2, ce qui donne −21 ; on soustrait 6, ce qui donne −27 ; on divise par 3, ce qui donne −9. L’antécédent de −42 est donc −9.",
    cles: ["part du résultat", "opérations contraires", "ordre inverse", "antécédent"]
  },
  {
    q: "Explique comment on additionne deux fractions (méthode pas à pas).",
    cours: "memo-fractions",
    reponse: "On ramène d’abord les deux fractions au même dénominateur, en multipliant le numérateur et le dénominateur d’une fraction par un même nombre non nul, ce qui donne une fraction égale. Ensuite, on ajoute les numérateurs et on conserve le dénominateur. Enfin, on simplifie le résultat si c’est possible. Par exemple, 3/4 + 2/3 = 9/12 + 8/12 = 17/12, et 7/8 − 3/2 = 7/8 − 12/8 = −5/8.",
    cles: ["même dénominateur", "fraction égale", "ajoute les numérateurs", "conserve le dénominateur", "simplifie"]
  },
  {
    q: "Quelle différence entre un nombre décimal et un nombre rationnel non décimal ? Donne un exemple de chaque.",
    cours: "familles-de-nombres",
    reponse: "Les nombres décimaux ont une écriture décimale finie : 30/60 = 1/2 = 0,5. Les rationnels non décimaux sont aussi des quotients de deux entiers, mais leur écriture décimale est infinie et périodique : 5/15 = 1/3 = 0,333… Le chiffre 3 se répète indéfiniment. Ainsi, 0,33 n’est qu’un arrondi de 1/3.",
    cles: ["nombres décimaux", "écriture décimale finie", "rationnels non décimaux", "1/3", "infinie et périodique"]
  },
  {
    q: "Explique l’erreur : « √9 + √16 = √(9 + 16) ».",
    cours: "memo-racines-carrees",
    reponse: "Ces deux calculs ne donnent pas le même résultat. D’un côté, √9 + √16 = 3 + 4 = 7. De l’autre, √(9 + 16) = √25 = 5. On ne peut donc pas « couper » une racine carrée sur une somme : il faut d’abord effectuer l’addition sous la racine, puis prendre la racine carrée du total. De même, √144 + √25 = 12 + 5 = 17, alors que √(144 + 25) = √169 = 13.",
    cles: ["3 + 4 = 7", "√25 = 5", "« couper » une racine carrée sur une somme", "d’abord effectuer l’addition"]
  },
  {
    q: "Explique l’erreur : « 5x × 3x = 15x » et « 5x² + 3x² = 8x⁴ ».",
    cours: "programmes-et-calcul-litteral",
    reponse: "Dans un produit, on multiplie les nombres entre eux et les lettres entre elles : 5 × 3 = 15 et x × x = x², donc 5x × 3x = 15x², et non 15x. Dans une somme, on additionne des termes de même nature sans changer l’exposant : 5x² + 3x² = 8x², car on ajoute cinq x² et trois x². Les exposants ne s’ajoutent pas dans une somme. En revanche, 5x − 3x = 2x est bien juste.",
    cles: ["x × x = x²", "15x²", "8x²", "ne s’ajoutent pas dans une somme"]
  },
  {
    q: "Explique comment on convertit des aires, et pourquoi « 0,0324 dm² = 0,00000324 mm² » est faux.",
    cours: "exercices-de-conversion",
    reponse: "Une aire se mesure en unités carrées. 1 dm² est l’aire d’un carré de 10 cm de côté : il faut 100 cm² pour le recouvrir, soit 10 rangées de 10 petits carrés. Pour passer à l’unité d’aire juste plus petite, on multiplie par 100, et non par 10. Quand on passe à une unité plus petite, le nombre devient plus grand : 0,0324 dm² = 3,24 cm² = 324 mm², car on a multiplié par 10 000. Autre exemple : 2,5 m² = 250 dm².",
    cles: ["100 cm²", "multiplie par 100", "plus petite", "324 mm²", "10 000"]
  },
  {
    q: "Que signifie un exposant négatif ? Explique avec 2⁻¹ et 5⁻².",
    cours: "puissances-et-exposants",
    reponse: "Un exposant négatif ne rend pas le nombre négatif : il indique un inverse. Pour a non nul, a⁻ⁿ = 1/aⁿ. Sur l’échelle de la fiche, chaque pas vers la gauche divise par a : après a⁰ = 1, on obtient 1/a, puis 1/a², puis 1/a³. Par exemple, 2⁻¹ = 1/2 = 0,5 et 5⁻² = 1/25 = 0,04. De même, 10⁻² = 0,01, et surtout pas −100.",
    cles: ["inverse", "a⁻ⁿ = 1/aⁿ", "divise par a", "0,5", "0,04"]
  },
  {
    q: "Pourquoi a⁰ = 1 pour tout nombre a non nul ?",
    cours: "puissances-et-exposants",
    reponse: "Sur l’échelle des exposants, on passe d’une case à la suivante en multipliant par a vers la droite, et on revient en arrière en divisant par a vers la gauche. Partons de a¹ = a : un pas vers la gauche donne a : a = 1, donc a⁰ = 1. Cela marche quelle que soit la base, pourvu qu’elle ne soit pas nulle : 2035⁰ = 1, (−1)⁰ = 1, 2,7⁰ = 1. Et si on continue vers la gauche, on obtient les exposants négatifs.",
    cles: ["divisant par a", "a : a = 1", "a⁰ = 1", "2035⁰ = 1"]
  },
  {
    q: "Énonce les trois règles de calcul sur les puissances, avec un exemple pour chacune.",
    cours: "calculs-sur-les-puissances",
    reponse: "Elles ne s’appliquent qu’avec la même base. Produit : on ajoute les exposants, aᵐ × aᵖ = aᵐ⁺ᵖ ; par exemple 7³ × 7² = 7⁵, car on compte cinq facteurs 7. Quotient : on soustrait les exposants, aʳ / aˢ = aʳ⁻ˢ ; par exemple 3⁵/3³ = 3², et 9³/9⁵ = 9⁻². Puissance de puissance : on multiplie les exposants, (aᵏ)ⁿ = aᵏˣⁿ ; par exemple (2³)² = 2⁶ = 64. Attention : dans un produit, 7³ × 7² n’est pas 7⁶.",
    cles: ["même base", "ajoute les exposants", "soustrait les exposants", "multiplie les exposants", "7³ × 7² = 7⁵"]
  },
  {
    q: "Qu’est-ce que l’écriture scientifique d’un nombre strictement positif, et comment la trouve-t-on ?",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    reponse: "C’est l’écriture a × 10ᵏ, avec 1 ≤ a < 10 et k un entier relatif : un seul chiffre non nul avant la virgule, puis une puissance de dix. Pour la trouver, on place la virgule juste après le premier chiffre non nul, puis on compte de combien de rangs on l’a déplacée. Pour 149 597 870 km, la virgule recule de 8 rangs : 1,4959787 × 10⁸ km. Pour 0,000 000 000 126 m, elle avance de 10 rangs : 1,26 × 10⁻¹⁰ m, exposant négatif.",
    cles: ["a × 10ᵏ", "1 ≤ a < 10", "premier chiffre non nul", "rangs", "1,4959787 × 10⁸"]
  },
  {
    q: "À quoi servent les préfixes comme giga ou nano ? Donne un exemple de chaque.",
    cours: "puissances-de-dix-et-ecriture-scientifique",
    reponse: "Les préfixes remplacent une puissance de dix devant une unité, pour éviter d’écrire de très longs nombres. Giga (G) signifie 10⁹, un milliard : 1 Go = 1 gigaoctet = 10⁹ octets = 1 000 000 000 octets. Nano (n) signifie 10⁻⁹, un milliardième : 1 ng = 1 nanogramme = 10⁻⁹ g = 0,000 000 001 g, l’ordre de grandeur de la masse d’une cellule. Les autres préfixes suivent la même logique : kilo 10³, méga 10⁶, téra 10¹² ; milli 10⁻³, micro 10⁻⁶.",
    cles: ["puissance de dix", "10⁹", "1 000 000 000 octets", "10⁻⁹", "0,000 000 001 g"]
  },
  {
    q: "Explique l’erreur : « 10⁻² = −100 » et « 7³ × 7² = 7⁶ ».",
    cours: "pieges-des-puissances",
    reponse: "Un exposant négatif n’est pas un signe moins devant le résultat : il indique un inverse. 10⁻² = 1/10² = 1/100 = 0,01, un nombre positif plus petit que 1. Pour le produit, on écrit les facteurs : 7³ × 7² = 7 × 7 × 7 × 7 × 7, soit cinq facteurs 7, donc 7⁵. On ajoute les exposants (3 + 2 = 5), on ne les multiplie pas. On ne multiplie les exposants que pour une puissance de puissance, comme (7³)² = 7⁶.",
    cles: ["inverse", "0,01", "cinq facteurs 7", "ajoute les exposants", "puissance de puissance"]
  },
  {
    q: "Définis : une expression littérale, une variable et une constante. Donne un exemple.",
    cours: "expressions-litterales",
    reponse: "Une expression littérale est un calcul dans lequel certains nombres sont écrits à l’aide de lettres. Certaines lettres sont des variables : on peut les remplacer par différentes valeurs. D’autres expriment une valeur particulière : ce sont des constantes. Par exemple, dans le périmètre d’un cercle, 2 × R × π, le rayon R est une variable et π est une constante. Autre exemple : l’aire d’un carré de côté C s’écrit C × C = C².",
    cles: ["un calcul", "à l’aide de lettres", "variables", "différentes valeurs", "constantes", "2 × R × π"],
    recent: true
  },
  {
    q: "Que veut dire « deux expressions sont équivalentes » ? Explique avec l’exemple du carré bordé.",
    cours: "expressions-litterales",
    reponse: "Deux expressions sont équivalentes si elles donnent le même résultat pour toutes les valeurs admises. Par exemple, x + x + x = 3x. Dans un carré de n carreaux de côté (n ≥ 2), on peut compter les quatre côtés et retirer les coins comptés deux fois : n × 4 − 4. On peut aussi retirer du carré entier le carré intérieur : n² − (n − 2)². En développant, on retrouve n² − (n² − 4n + 4) = 4n − 4.",
    cles: ["même résultat", "toutes les valeurs", "x + x + x = 3x", "n × 4 − 4", "n² − (n − 2)²"],
    recent: true
  },
  {
    q: "Explique comment on développe une expression de la forme k(a + b), avec l’exemple 6y(−4 + 7y).",
    cours: "distributivite-simple",
    reponse: "Développer, c’est trouver un calcul équivalent, écrit comme une somme sans parenthèses. Je reconnais un produit où le facteur k multiplie une parenthèse, et j’utilise la distributivité simple : k(a + b) = ka + kb. Le facteur multiplie chaque terme de la parenthèse, pris avec son signe ; je peux m’aider d’un tableau de multiplication. Pour 6y(−4 + 7y), je calcule 6y × (−4) = −24y et 6y × 7y = 42y², donc le résultat est −24y + 42y². Enfin, je réduis si c’est possible, car la consigne « développer » le sous-entend.",
    cles: ["somme sans parenthèses", "distributivité simple", "k(a + b) = ka + kb", "chaque terme", "−24y + 42y²", "réduis"],
    recent: true
  },
  {
    q: "Explique comment on supprime une parenthèse précédée d’un signe +, puis d’un signe −.",
    cours: "signes-et-parentheses",
    reponse: "Si la parenthèse est précédée d’un signe +, on la supprime sans rien changer : +(E) = E. Par exemple, +(−5x² − 7p + 17) = −5x² − 7p + 17. Si elle est précédée d’un signe −, on écrit l’opposé de E : chaque terme change de signe. Par exemple, −(−5x² − 7p + 17) = 5x² + 7p − 17. Cela vient du rappel de la fiche : soustraire un nombre est équivalent à ajouter l’opposé de ce nombre.",
    cles: ["+(E) = E", "sans rien changer", "opposé de E", "chaque terme change de signe", "ajouter l’opposé"],
    recent: true
  },
  {
    q: "Explique, étape par étape, le calcul (−5b + 3) − (b² + 6b − 2,1).",
    cours: "signes-et-parentheses",
    reponse: "Soustraire, c’est ajouter l’opposé : j’écris donc (−5b + 3) plus l’opposé de (b² + 6b − 2,1). L’opposé de cette parenthèse est −b² − 6b + 2,1 : tous les signes changent. La première parenthèse n’a pas de signe − devant elle, je la supprime sans rien changer, ce qui donne −5b + 3 − b² − 6b + 2,1. Je réduis ensuite en regroupant les termes de même nature : −5b − 6b = −11b et 3 + 2,1 = 5,1. Le résultat est −b² − 11b + 5,1.",
    cles: ["ajouter l’opposé", "tous les signes changent", "−b² − 6b + 2,1", "réduis", "−b² − 11b + 5,1"],
    recent: true
  },
  {
    q: "Explique l’erreur : « −3z(9 − 3z) = −27z − 9z² ».",
    cours: "distributivite-simple",
    reponse: "Le début est juste : −3z × 9 = −27z. L’erreur est dans le second produit : on multiplie −3z par −3z. Or −3 × (−3) = +9, car le produit de deux nombres négatifs est positif, et z × z = z² : on obtient donc −3z × (−3z) = +9z². Le bon résultat est −27z + 9z². C’est pour cela que la fiche prévient « Attention aux signes » : dans le tableau, on recopie chaque terme de la parenthèse avec son signe avant de multiplier.",
    cles: ["−3z × 9 = −27z", "deux nombres négatifs", "positif", "+9z²", "−27z + 9z²", "avec son signe"],
    recent: true
  },
  {
    q: "Qu’est-ce qu’un algorithme ? Explique comment Scratch peut transformer un nombre saisi en un résultat.",
    cours: "scripts-scratch",
    reponse: "Un algorithme est une suite ordonnée d’instructions pour accomplir une tâche. Dans Scratch, j’assemble les blocs pour former un script. Avec « demander et attendre », je récupère le nombre saisi dans le bloc réponse. Je mets la variable n à cette valeur, puis je répète trois fois « ajouter 2 à n ». Si je pars de 5, la boucle donne 7, puis 9, puis 11. Pour un nombre de départ x, le résultat est x + 6.",
    cles: ["suite ordonnée d’instructions", "script", "bloc réponse", "variable n", "la boucle", "x + 6"],
    recent: true
  },
  {
    q: "Dans Scratch, distingue « s’orienter à 90° » et « tourner de 90° vers la droite » pour un lutin qui regarde déjà à droite.",
    cours: "scripts-scratch",
    reponse: "S’orienter fixe une direction sur la scène : 90° désigne la droite. Le lutin regarde donc toujours à droite. Tourner dépend de la direction de départ : un quart de tour dans le sens des aiguilles d’une montre le fait passer de 90° à 180°, vers le bas. Dans les deux cas, sa position ne change pas tant qu’il n’avance pas.",
    cles: ["fixe une direction", "90° désigne la droite", "direction de départ", "180°, vers le bas", "sa position ne change pas"],
    recent: true
  },
  {
    q: "Comment utilises-tu la double distributivité pour développer et réduire (5x + 3)(2x − 1) ?",
    cours: "double-distributivite",
    reponse: "Je multiplie chaque terme de la première parenthèse par chaque terme de la seconde, avec son signe. Avec 5x, j’obtiens 10x² et −5x. Avec 3, j’obtiens 6x et −3. J’additionne les quatre produits et je réduis les termes de même nature : −5x + 6x = x. Le résultat est 10x² + x − 3.",
    cles: ["chaque terme", "avec son signe", "quatre produits", "−5x + 6x = x", "10x² + x − 3"],
    recent: true
  },
  {
    q: "Pourquoi trouve-t-on un double produit dans (a + b)² et dans (a − b)² ? Donne les deux identités.",
    cours: "identites-remarquables",
    reponse: "Un carré est un produit de deux facteurs identiques. Dans (a + b)(a + b), les deux produits croisés sont ab et ba. Leur somme est 2ab, le double produit. Donc (a + b)² = a² + 2ab + b². Dans (a − b)(a − b), les produits croisés valent chacun −ab mais (−b)² = b². Ainsi (a − b)² = a² − 2ab + b².",
    cles: ["deux facteurs identiques", "produits croisés", "double produit", "a² + 2ab + b²", "(−b)² = b²", "a² − 2ab + b²"],
    recent: true
  },
  {
    q: "Explique pourquoi (a + b)(a − b) et (a − b)² ne se développent pas de la même façon.",
    cours: "identites-remarquables",
    reponse: "Dans le produit de la somme par la différence, j’obtiens a² − ab + ab − b². Les termes −ab et +ab sont opposés : ils s’annulent. Il reste la différence des carrés, a² − b². Dans le carré de la différence, les deux termes en ab ont le même signe et le dernier terme est un carré. Le résultat est a² − 2ab + b².",
    cles: ["a² − ab + ab − b²", "ils s’annulent", "a² − b²", "le même signe", "a² − 2ab + b²"],
    recent: true
  },
  {
    q: "Comment prouver que deux programmes donnent toujours le même résultat ? Comment réfuter cette conjecture ?",
    cours: "preuve-et-contre-exemple",
    reponse: "Je note x le même nombre de départ et je développe séparément les deux expressions. Si elles ont la même forme développée et réduite, elles sont équivalentes pour tout x. Un essai réussi ne suffit pas : x² et 2x donnent tous deux 4 pour x = 2. En revanche, pour x = 3, j’obtiens 9 et 6. Ce seul contre-exemple suffit à réfuter la conjecture.",
    cles: ["même nombre de départ", "développe séparément", "même forme développée et réduite", "pour tout x", "9 et 6", "contre-exemple"],
    recent: true
  },
  {
    q: "Comment reconnais-tu deux triangles semblables ? Explique comment passer de l’un à l’autre.",
    cours: "triangles-semblables",
    reponse: "Les angles correspondants ont la même mesure. On peut aussi vérifier que les côtés correspondants sont proportionnels. Pour trouver le coefficient, je divise une longueur d’arrivée par la longueur de départ correspondante, dans la même unité. Si les côtés de 4, 6 et 8 cm deviennent 6, 9 et 12 cm, les trois rapports valent 1,5. C’est un agrandissement. En sens inverse, le coefficient est 4/6 = 2/3 : c’est une réduction.",
    cles: ["angles correspondants", "même mesure", "côtés correspondants sont proportionnels", "longueur d’arrivée", "agrandissement", "réduction"],
    recent: true
  },
];
