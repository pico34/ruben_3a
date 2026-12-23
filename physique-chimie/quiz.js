window.QUIZ = {};
QUIZ.cahier = [
  {
    q: "Quelle est la formule de la masse volumique ?",
    cours: "masse-volumique",
    choices: ["ρ = m × V", "ρ = m / V", "ρ = V / m", "ρ = m + V"],
    answer: 1,
    why: "ρ = m / V. Masse sur volume."
  },
  {
    q: "50 mL d’huile ont une masse de 45,9 g. Quelle est la masse volumique de cette huile en g/mL ?",
    cours: "eau-et-huile",
    choices: ["1,089 g/mL", "0,918 g/mL", "0,918 g/L", "6,71 g/mL"],
    answer: 1,
    why: "ρ = m / V = 45,9 g / 50 mL = 0,918 g/mL. Pour le même volume, l’eau a une masse d’environ 50 g."
  },
  {
    q: "Pourquoi l’huile reste-t-elle au-dessus de l’eau ?",
    cours: "eau-et-huile",
    choices: ["Sa masse est plus petite", "Sa masse volumique est plus petite", "Sa masse volumique est plus grande", "Le volume d’huile est plus grand"],
    answer: 1,
    why: "0,918 g/mL est inférieur à 1 g/mL. Le mélange est hétérogène."
  },
  {
    q: "On immerge entièrement un objet en laiton dans une éprouvette d’eau. Quelle opération donne son volume ?",
    cours: "laiton-et-calculs-de-masse-volumique",
    choices: ["On pèse le laiton sur la balance", "Volume final moins volume initial", "On lit directement le volume final", "Volume final plus volume initial"],
    answer: 1,
    why: "Le volume de l’objet est celui de l’eau déplacée. Exemple du schéma : 16 mL − 12,5 mL = 3,5 mL."
  },
  {
    q: "Quels sont les deux types de particules que l’on peut trouver dans un noyau atomique ?",
    cours: "description-du-noyau",
    choices: ["D’électrons seulement", "De protons et de neutrons", "De protons et d’électrons", "De neutrons et d’électrons"],
    answer: 1,
    why: "Les protons sont positifs, les neutrons sont neutres. Les électrons sont à l’extérieur du noyau."
  },
  {
    q: "Que signifie « un atome est électriquement neutre » ?",
    cours: "structure-de-l-atome",
    choices: ["Autant de protons que de neutrons", "Autant de protons que d’électrons", "Il n’a pas de neutrons", "Autant de neutrons que d’électrons"],
    answer: 1,
    why: "Autant de charges + que de charges −."
  },
  {
    q: "Pour le cuivre ⁶³₂₉Cu, combien y a-t-il de neutrons ?",
    cours: "symbole-du-noyau-et-nucleons",
    choices: ["63", "29", "34", "92"],
    answer: 2,
    why: "N = A − Z = 63 − 29 = 34."
  },
  {
    q: "Que sont le carbone 12, le carbone 13 et le carbone 14 ?",
    cours: "elements-et-isotopes",
    choices: ["Trois éléments différents", "Des isotopes du carbone", "Trois molécules de carbone", "Des ions du carbone"],
    answer: 1,
    why: "Même élément, même nombre de protons, nombres de masse différents."
  },
  {
    q: "Dans quelle unité la fiche du cahier exprime-t-elle ρ (avec m en g et V en mL) ?",
    cours: "masse-volumique",
    choices: ["g/mL", "mL/g", "g/L", "kg/m³"],
    answer: 0,
    why: "Masse en g, volume en mL, donc ρ en g/mL."
  },
  {
    q: "Quelle valeur approchée retient-on pour la masse volumique de l’eau liquide en g/mL ?",
    cours: "masse-volumique",
    choices: ["0,918 g/mL", "1 g/mL", "6,71 g/mL", "13,5 g/mL"],
    answer: 1,
    why: "Un millilitre d’eau liquide a une masse d’environ 1 g. La valeur précise dépend notamment de la température."
  },
  {
    q: "Quelle masse pour 80 mL d’un liquide à 1,25 g/mL ?",
    cours: "laiton-et-calculs-de-masse-volumique",
    choices: ["64 g", "100 g", "81,25 g", "1 000 g"],
    answer: 1,
    why: "m = ρ × V = 1,25 × 80 = 100 g."
  },
  {
    q: "Quel volume occupent 270 g d’un liquide à 13,5 g/mL ?",
    cours: "laiton-et-calculs-de-masse-volumique",
    choices: ["20 mL", "3 645 mL", "283,5 mL", "0,05 mL"],
    answer: 0,
    why: "V = m / ρ = 270 / 13,5 = 20 mL."
  },
  {
    q: "20 g de liquide occupent 25 mL. Quelle est sa masse volumique ?",
    cours: "laiton-et-calculs-de-masse-volumique",
    choices: ["1,25 g/mL", "0,8 g/mL", "45 g/mL", "500 g/mL"],
    answer: 1,
    why: "ρ = 20 / 25 = 0,8 g/mL."
  },
  {
    q: "Quelle est la masse en grammes d’un litre d’essence à 0,80 g/mL ?",
    cours: "laiton-et-calculs-de-masse-volumique",
    choices: ["80 g", "800 g", "8 g", "8 000 g"],
    answer: 1,
    why: "1 L = 1 000 mL, donc 0,80 × 1 000 = 800 g. Le cahier insiste : pas 80 g."
  },
  {
    q: "Comment s’appelle le mélange eau + huile ?",
    cours: "eau-et-huile",
    choices: ["Un mélange homogène", "Un mélange hétérogène", "Une solution aqueuse", "Un corps pur liquide"],
    answer: 1,
    why: "On voit deux couches : le mélange est hétérogène."
  },
  {
    q: "Un objet de 23,5 g entièrement immergé fait monter le niveau de l’eau de 12,5 mL à 16 mL. Quelle est sa masse volumique ?",
    cours: "laiton-et-calculs-de-masse-volumique",
    choices: ["23,5 / 16 ≈ 1,47 g/mL", "23,5 / 3,5 ≈ 6,71 g/mL", "3,5 / 23,5 ≈ 0,15 g/mL", "23,5 × 3,5 ≈ 82 g/mL"],
    answer: 1,
    why: "Le volume de l’objet est le volume d’eau déplacé : 16 − 12,5 = 3,5 mL. Puis ρ = m / V = 23,5 / 3,5 ≈ 6,71 g/mL."
  },
  {
    q: "Que fait-on avant de verser le liquide dans l’éprouvette posée sur la balance ?",
    cours: "eau-et-huile",
    choices: ["On rince l’éprouvette avec de l’eau salée", "On tare la balance avec l’éprouvette vide", "On note d’abord le volume maximal gradué", "On règle la balance sur une masse de 100 g"],
    answer: 1,
    why: "On tare pour ne peser que le liquide."
  },
  {
    q: "Comment appelle-t-on les protons et les neutrons ensemble ?",
    cours: "description-du-noyau",
    choices: ["Les électrons", "Les nucléons", "Les isotopes", "Les ions"],
    answer: 1,
    why: "Les particules du noyau sont les nucléons."
  },
  {
    q: "Que compte le numéro atomique Z dans le noyau ?",
    cours: "symbole-du-noyau-et-nucleons",
    choices: ["Le nombre de neutrons", "Le nombre de protons", "Le nombre de nucléons", "Le nombre de masse"],
    answer: 1,
    why: "Z est le numéro atomique, le nombre de protons."
  },
  {
    q: "Que compte le nombre de masse A d’un noyau ?",
    cours: "symbole-du-noyau-et-nucleons",
    choices: ["Le nombre d’électrons", "Le nombre de nucléons", "Le nombre de protons", "Le nombre de neutrons"],
    answer: 1,
    why: "A est le nombre de nucléons, protons + neutrons, appelé nombre de masse."
  },
  {
    q: "Comment calculer le nombre de neutrons N à partir du nombre de masse A et du numéro atomique Z ?",
    cours: "symbole-du-noyau-et-nucleons",
    choices: ["N = A + Z", "N = A − Z", "N = Z − A", "N = A × Z"],
    answer: 1,
    why: "A = Z + N, donc N = A − Z."
  },
  {
    q: "Quelle est la charge d’un électron ?",
    cours: "structure-de-l-atome",
    choices: ["Positive", "Négative", "Nulle", "Ça dépend de l’atome"],
    answer: 1,
    why: "Chaque électron porte une charge négative."
  },
  {
    q: "Quelle est la charge d’un neutron ?",
    cours: "structure-de-l-atome",
    choices: ["Positive", "Négative", "Aucune", "Double"],
    answer: 2,
    why: "Le neutron n’a pas de charge électrique."
  },
  {
    q: "Que veut dire « structure lacunaire » ?",
    cours: "structure-de-l-atome",
    choices: ["L’atome est entièrement rempli de matière", "Il y a du vide entre le noyau et les électrons", "Le noyau est vide et entouré par les protons", "Les électrons sont collés tout contre le noyau"],
    answer: 1,
    why: "Entre les électrons et le noyau, il y a du vide."
  },
  {
    q: "Qu’est-ce qu’une molécule ?",
    cours: "molecules-et-modeles",
    choices: ["Un atome qui a perdu des électrons", "Un groupe neutre d’au moins deux atomes liés", "Un noyau sans électrons", "Un noyau et ses électrons"],
    answer: 1,
    why: "Une molécule est électriquement neutre. Par exemple, H₂O contient deux atomes d’hydrogène et un d’oxygène."
  },
  {
    q: "Selon quoi les éléments sont-ils rangés dans la classification périodique ?",
    cours: "structure-de-l-atome",
    choices: ["Leur nombre de neutrons", "Leur numéro atomique Z", "Leur masse volumique", "Leur date de découverte"],
    answer: 1,
    why: "Ils sont classés selon Z."
  },
  {
    q: "Méthode : que faut-il repérer dans une consigne ?",
    cours: "comprendre-une-consigne",
    choices: ["Les verbes d’action", "Le nombre de lignes attendu", "Les noms propres", "Les adjectifs"],
    answer: 0,
    why: "Décrire, démontrer, comparer, déduire, justifier, calculer…"
  },
  {
    q: "Méthode : comment reformuler une consigne ?",
    cours: "comprendre-une-consigne",
    choices: ["En question directe : « Que dois-je faire ici ? »", "En phrase affirmative : « Pour répondre, je dois… »", "En recopiant l’énoncé de départ mot pour mot", "En soulignant uniquement le dernier mot-clé"],
    answer: 1,
    why: "On reformule en phrase affirmative : « Pour répondre, je dois… »"
  },
  {
    q: "Manuel : comment Thomson imagine-t-il l’atome ?",
    cours: "modeles-historiques-de-l-atome",
    choices: ["Comme un pudding : pâte positive avec des électrons dedans", "Comme un système planétaire : noyau au centre, électrons autour", "Comme un grain de matière plein, dur et sans charge", "Comme un noyau positif entouré de vide"],
    answer: 0,
    why: "Les « raisins » négatifs sont les électrons."
  },
  {
    q: "Où la charge positive de l’atome se trouve-t-elle selon le modèle de Rutherford ?",
    cours: "modeles-historiques-de-l-atome",
    choices: ["Dans tout le volume de l’atome", "Dans un très petit noyau central", "Dans les électrons", "À la surface de l’atome"],
    answer: 1,
    why: "Rutherford conclut que la charge positive est concentrée au centre. Cela ne prouve pas que les électrons suivent des orbites planétaires."
  },
  {
    q: "Manuel : quel est l’ordre de grandeur du diamètre d’un atome ?",
    cours: "constitution-de-l-atome",
    choices: ["10⁻¹⁵ m", "10⁻¹⁰ m", "10⁻⁶ m", "10⁻³ m"],
    answer: 1,
    why: "10⁻¹⁰ m = 0,1 nm. Le noyau, lui, est vers 10⁻¹⁵ m."
  },
  {
    q: "Manuel : que donne le numéro atomique Z ?",
    cours: "constitution-de-l-atome",
    choices: ["Le nombre de charges positives du noyau", "Le nombre de charges négatives du noyau", "Le nombre total de nucléons du noyau", "Le nombre de neutrons du noyau"],
    answer: 0,
    why: "Le néon a Z = 10 : 10 charges positives, donc 10 électrons."
  },
  {
    q: "Manuel : qu’est-ce qu’un ion ?",
    cours: "de-l-atome-a-l-ion",
    choices: ["Un atome qui a perdu ou gagné des électrons", "Un atome qui a perdu ou gagné des neutrons", "Un atome qui a perdu ou gagné des protons", "Un atome dont le noyau a perdu des électrons"],
    answer: 0,
    why: "Un ion (atome ou groupe d’atomes) est électriquement chargé."
  },
  {
    q: "Manuel : comment s’appelle un ion positif ?",
    cours: "de-l-atome-a-l-ion",
    choices: ["Un anion", "Un cation", "Un électron", "Un proton"],
    answer: 1,
    why: "Cation : des électrons ont été perdus."
  },
  {
    q: "Manuel : comment s’appelle un ion négatif ?",
    cours: "de-l-atome-a-l-ion",
    choices: ["Un anion", "Un cation", "Un électron", "Un nucléon"],
    answer: 0,
    why: "Anion : des électrons ont été gagnés."
  },
  {
    q: "Manuel : quelle est la formule de l’ion magnésium ?",
    cours: "de-l-atome-a-l-ion",
    choices: ["Mg⁺", "Mg²⁺", "Mg²⁻", "Mn²⁺"],
    answer: 1,
    why: "Le symbole, puis la charge en exposant."
  },
  {
    q: "Manuel : quel ion a pour formule HO⁻ ?",
    cours: "de-l-atome-a-l-ion",
    choices: ["L’ion hydrogène", "L’ion hydroxyde", "L’ion chlorure", "L’ion permanganate"],
    answer: 1,
    why: "HO⁻ : ion hydroxyde. H⁺ : ion hydrogène."
  },
  {
    q: "Manuel : pourquoi une solution qui contient des ions conduit-elle le courant ?",
    cours: "de-l-atome-a-l-ion",
    choices: ["Parce que les ions sont chargés et mobiles", "Parce que les molécules d’eau sont chargées", "Parce qu’elle contient des électrons libres", "Parce que la solution est globalement neutre"],
    answer: 0,
    why: "Sous l’effet d’une tension, les ions positifs et négatifs se déplacent en sens opposés. Ce déplacement de charges constitue le courant."
  },
  {
    q: "Manuel : quels ions contient une solution de chlorure de sodium ?",
    cours: "identifier-les-ions",
    choices: ["Na⁺ et Cl⁻", "Na⁻ et Cl⁺", "H⁺ et HO⁻", "Na⁺ seulement"],
    answer: 0,
    why: "Le nom de la solution renseigne sur sa composition."
  },
  {
    q: "Manuel : une solution contient des cations. Que contient-elle aussi ?",
    cours: "identifier-les-ions",
    choices: ["Rien d’autre", "Des anions", "Des neutrons libres", "Des électrons libres"],
    answer: 1,
    why: "Une solution est électriquement neutre."
  },
  {
    q: "Manuel : sur quoi fait-on un test caractéristique ?",
    cours: "identifier-les-ions",
    choices: ["Sur la totalité de la solution", "Sur un échantillon de la solution", "Sur un échantillon d’eau distillée", "Sur le réactif avant de l’ajouter"],
    answer: 1,
    why: "Jamais sur la totalité de la solution."
  },
  {
    q: "Manuel : qu’est-ce qu’un précipité ?",
    cours: "vocabulaire-des-ions",
    choices: ["Un gaz qui se dégage d’un liquide lors d’une réaction", "Un solide en suspension formé lors d’une réaction", "Un ion qui apparaît dans l’eau lors d’une réaction", "Un liquide qui change de couleur lors d’une réaction"],
    answer: 1,
    why: "Définition des mots du chapitre 9 : un solide en suspension dans un liquide, formé par une réaction chimique."
  },
  {
    q: "Manuel : que veut dire « monoatomique » ?",
    cours: "vocabulaire-des-ions",
    choices: ["Qui ne se compose que d’un atome", "Qui ne possède qu’un seul électron", "Qui ne porte qu’une seule charge", "Qui contient plusieurs atomes"],
    answer: 0,
    why: "Le contraire est polyatomique."
  },
  {
    q: "Pour un atome de diamètre 10⁻¹⁰ m et un noyau de diamètre 10⁻¹⁵ m, combien de fois le diamètre de l’atome contient-il celui du noyau ?",
    cours: "description-du-noyau",
    choices: ["1 000 fois", "10 000 fois", "100 000 fois", "1 000 000 de fois"],
    answer: 2,
    why: "Atome 10⁻¹⁰ m, noyau 10⁻¹⁵ m : un rapport de 10⁵ = 100 000."
  },
  {
    q: "Manuel : quel est l’ordre de grandeur de la dimension du noyau ?",
    cours: "description-du-noyau",
    choices: ["10⁻⁹ m", "10⁻¹⁰ m", "10⁻¹⁵ m", "10⁻²⁷ m"],
    answer: 2,
    why: "10⁻¹⁵ m pour le noyau. 10⁻¹⁰ m, c’est l’atome entier."
  },
  {
    q: "Manuel : comment appelle-t-on les particules qui constituent le noyau ?",
    cours: "description-du-noyau",
    choices: ["Les électrons", "Les nucléons", "Les ions", "Les isotopes"],
    answer: 1,
    why: "Les nucléons : protons et neutrons."
  },
  {
    q: "Manuel : quelle est la charge du proton et celle du neutron ?",
    cours: "description-du-noyau",
    choices: ["Proton positif, neutron négatif", "Proton positif, neutron neutre", "Proton neutre, neutron positif", "Proton négatif, neutron neutre"],
    answer: 1,
    why: "Protons chargés positivement, neutrons électriquement neutres."
  },
  {
    q: "Manuel : quelle part de la masse d’un atome se trouve dans son noyau ?",
    cours: "description-du-noyau",
    choices: ["Environ la moitié", "Plus de 99 %", "Moins de 1 %", "Environ 90 %"],
    answer: 1,
    why: "La masse des électrons est négligeable devant celle des nucléons."
  },
  {
    q: "Manuel : à quoi est égal le nombre de protons Z d’un atome ?",
    cours: "symbole-du-noyau-et-nucleons",
    choices: ["Au nombre de neutrons", "Au nombre d’électrons", "Au nombre de nucléons", "Au nombre de masse"],
    answer: 1,
    why: "L’atome est électriquement neutre : autant de protons que d’électrons."
  },
  {
    q: "Manuel : le noyau de lithium a 7 nucléons et 3 protons. Combien de neutrons ?",
    cours: "description-du-noyau",
    choices: ["3", "4", "7", "10"],
    answer: 1,
    why: "N = A − Z = 7 − 3 = 4."
  },
  {
    q: "Manuel : dans le symbole ⁶³₂₉Cu, que représente 63 ?",
    cours: "symbole-du-noyau-et-nucleons",
    choices: ["Le nombre de protons", "Le nombre de nucléons", "Le nombre de neutrons", "Le nombre d’électrons"],
    answer: 1,
    why: "En haut à gauche, A = 63 nucléons. En bas, Z = 29 protons. N = 34."
  },
  {
    q: "Manuel : où s’écrivent A et Z dans le symbole d’un noyau ?",
    cours: "symbole-du-noyau-et-nucleons",
    choices: ["A en haut à droite, Z en bas à droite", "A en haut à gauche, Z en bas à gauche", "Z en haut à gauche, A en bas à gauche", "A en haut à gauche, Z en bas à droite"],
    answer: 1,
    why: "Tous les deux à gauche du symbole, A au-dessus de Z. À droite en haut, c’est la charge d’un ion."
  },
  {
    q: "Manuel : qu’est-ce qu’un élément chimique ?",
    cours: "elements-et-isotopes",
    choices: ["L’ensemble des atomes qui ont la même masse", "L’ensemble des atomes, ions… qui ont le même Z", "L’ensemble des atomes qui ont le même nombre de nucléons", "Un atome qui ne peut pas se transformer"],
    answer: 1,
    why: "Même nombre de protons, donc même numéro atomique Z. Cu, Cu²⁺ et CuO contiennent l’élément cuivre."
  },
  {
    q: "Manuel : quand deux atomes sont-ils isotopes ?",
    cours: "elements-et-isotopes",
    choices: ["Même A, Z différents", "Même Z, A différents", "Même Z et même A", "Même nombre de neutrons"],
    answer: 1,
    why: "Même nombre de protons, nombres de nucléons différents : carbone 12, 13 et 14."
  },
  {
    q: "Manuel : pourquoi le carbone 12 (¹²₆C) et le carbone 14 (¹⁴₆C) sont-ils isotopes ?",
    cours: "elements-et-isotopes",
    choices: ["Ils ont 6 neutrons chacun, mais pas le même nombre Z", "Ils ont tous deux Z = 6 protons, mais 6 et 8 neutrons", "Ils ont tous les deux le même nombre de masse A = 12", "L’un est un atome neutre alors que l’autre est un ion"],
    answer: 1,
    why: "Deux isotopes ont le même nombre de protons (ici Z = 6), mais des nombres de neutrons différents (6 et 8, donc A = 12 et A = 14)."
  },
  {
    q: "Manuel : un élément chimique peut-il se transformer en un autre lors d’une transformation chimique ?",
    cours: "elements-et-isotopes",
    choices: ["Oui, si on chauffe assez fort", "Non, jamais", "Oui, c’est le principe de la combustion", "Oui, mais seulement pour les métaux"],
    answer: 1,
    why: "Les atomes se réarrangent mais ne disparaissent pas : l’élément reste le même."
  },
  {
    q: "Chapitre 3 : de quoi est formée une molécule ?",
    cours: "molecules-et-modeles",
    choices: ["D’un atome qui a perdu ou gagné plusieurs électrons", "D’au moins deux atomes reliés par des liaisons", "D’un noyau entouré de ses électrons", "D’un mélange de plusieurs corps purs"],
    answer: 1,
    why: "Au moins deux atomes, reliés ensemble par des liaisons chimiques."
  },
  {
    q: "Comment représente-t-on une molécule ?",
    cours: "molecules-et-modeles",
    choices: ["Par un symbole et un numéro atomique Z", "Par une formule et un modèle moléculaire", "Par sa masse volumique et son volume", "Par un dessin de son noyau et de ses électrons"],
    answer: 1,
    why: "La formule, comme CO₂, et le modèle moléculaire avec des boules."
  },
  {
    q: "Dans une équation de réaction, de quel côté de la flèche → place-t-on les réactifs ?",
    cours: "equilibrer-une-equation-chimique",
    choices: ["À droite de la flèche", "À gauche de la flèche", "Des deux côtés de la flèche", "Au-dessus de la flèche"],
    answer: 1,
    why: "Réactifs à gauche, produits à droite, séparés par des +."
  },
  {
    q: "Que deviennent les atomes au cours d’une réaction chimique ?",
    cours: "equilibrer-une-equation-chimique",
    choices: ["Ils disparaissent et d’autres sont créés", "Ils se réarrangent sans disparaître", "Ils se transforment en électrons", "Ils perdent tous leur noyau"],
    answer: 1,
    why: "Les atomes se réarrangent mais ne disparaissent pas. C’est pour cela qu’on équilibre."
  },
  {
    q: "Quelle est l’équation de la combustion complète du carbone ?",
    cours: "equilibrer-une-equation-chimique",
    choices: ["C + O₂ → CO₂", "C + O → CO", "C + O₂ → CO", "C₂ + O₂ → CO₂"],
    answer: 0,
    why: "Carbone + dioxygène → dioxyde de carbone. 1 C et 2 O de chaque côté."
  },
  {
    q: "Dans C₅H₁₂ + 8 O₂ → 5 CO₂ + 6 H₂O, que sont les nombres 8, 5 et 6 ?",
    cours: "equilibrer-une-equation-chimique",
    choices: ["Des indices", "Des coefficients", "Des numéros atomiques", "Des nombres de masse"],
    answer: 1,
    why: "Les coefficients, écrits devant les formules, servent à équilibrer. Les indices sont les petits chiffres dans les formules."
  },
  {
    q: "Quels coefficients équilibrent C₅H₁₂ + … O₂ → … CO₂ + … H₂O ?",
    cours: "equilibrer-une-equation-chimique",
    choices: ["8, 5 et 6", "5, 5 et 12", "6, 5 et 8", "8, 6 et 5"],
    answer: 0,
    why: "C : 5 = 5. H : 12 = 6 × 2. O : 8 × 2 = 16 = 5 × 2 + 6."
  },
  {
    q: "Que veut dire « une équation de réaction est équilibrée » ?",
    cours: "equilibrer-une-equation-chimique",
    choices: ["Il y a autant de molécules à gauche qu’à droite", "Mêmes atomes, en même nombre, de chaque côté", "Il y a autant de réactifs que de produits formés", "Les coefficients sont tous égaux à 1"],
    answer: 1,
    why: "Les mêmes atomes figurent, en même nombre, dans les réactifs et dans les produits."
  },
  {
    q: "L’équation C₅H₁₂ + O₂ → CO₂ + H₂O est-elle équilibrée ?",
    cours: "equilibrer-une-equation-chimique",
    choices: ["Oui, puisque les atomes sont tous présents des deux côtés", "Non : par exemple 5 C à gauche et 1 seul à droite", "Oui, car il y a deux réactifs et deux produits", "Non : il manque le carbone dans les produits"],
    answer: 1,
    why: "Les atomes sont les mêmes mais pas en même nombre. Il faut les coefficients 8, 5 et 6."
  },
  {
    q: "Pour équilibrer une équation, quels nombres faut-il conserver pour ne pas changer les espèces chimiques ?",
    cours: "equilibrer-une-equation-chimique",
    choices: ["Les coefficients devant les formules", "Les indices dans les formules", "Le nombre total de molécules", "La somme des coefficients"],
    answer: 1,
    why: "On ajuste les coefficients : 2 H₂O désigne deux molécules d’eau. Modifier un indice donnerait une autre espèce : H₂O₂ n’est pas de l’eau."
  },
  {
    q: "À quel chimiste associe-t-on la formule « Rien ne se perd, rien ne se crée, tout se transforme » ?",
    cours: "conservation-de-la-masse",
    choices: ["Rutherford", "Lavoisier", "Thomson", "Perrin"],
    answer: 1,
    why: "Cette formule résume le principe de conservation de la masse exposé par Lavoisier."
  },
  {
    q: "Que dit la conservation de la masse ?",
    cours: "conservation-de-la-masse",
    choices: ["La masse des produits formés est toujours plus grande", "Masse des réactifs consommés = masse des produits formés", "La masse des réactifs est toujours plus grande", "La masse diminue car des gaz s’échappent"],
    answer: 1,
    why: "Il faut compter les gaz formés et ne prendre en compte que la part des réactifs effectivement consommée."
  },
  {
    q: "12 g de carbone brûlent complètement avec 32 g de dioxygène. Quelle masse de CO₂ se forme ?",
    cours: "conservation-de-la-masse",
    choices: ["20 g", "44 g", "32 g", "12 g"],
    answer: 1,
    why: "Conservation de la masse : 12 + 32 = 44 g."
  },
  {
    q: "Comment s’appelle l’énergie qu’un système possède du fait de son mouvement ?",
    cours: "energie-cinetique",
    choices: ["L’énergie potentielle", "L’énergie thermique", "L’énergie cinétique", "L’énergie mécanique"],
    answer: 2,
    why: "L’énergie cinétique est liée au mouvement. L’énergie potentielle, elle, est liée à l’altitude.",
    recent: true
  },
  {
    q: "Quelle relation donne l’énergie cinétique Ec ?",
    cours: "energie-cinetique",
    choices: ["Ec = ½ × m × v", "Ec = m × g × h", "Ec = 2 × m × v²", "Ec = ½ × m × v²"],
    answer: 3,
    why: "Ec = ½ × m × v² : la moitié de la masse multipliée par le carré de la vitesse.",
    recent: true
  },
  {
    q: "Dans Ec = ½ × m × v², quelles unités utiliser pour m et v afin d’obtenir Ec en joules ?",
    cours: "energie-cinetique",
    choices: ["m en kg et v en m/s", "m en g et v en m/s", "m en kg et v en km/h", "m en g et v en km/h"],
    answer: 0,
    why: "Masse en kg, vitesse en m/s : on obtient alors Ec en joules (J).",
    recent: true
  },
  {
    q: "À masse constante, la vitesse d’un système double. Que devient son énergie cinétique ?",
    cours: "energie-cinetique",
    choices: ["Elle double", "Elle ne change pas", "Elle est divisée par 2", "Elle quadruple"],
    answer: 3,
    why: "Ec est proportionnelle au carré de la vitesse : 2 × 2 = 4.",
    recent: true
  },
  {
    q: "Sur le plat, que devient l’énergie cinétique perdue par un véhicule ralenti uniquement par ses freins à friction ?",
    cours: "energie-cinetique",
    choices: ["Elle se transforme en énergie thermique", "Elle se transforme en énergie potentielle", "Elle se transforme en énergie mécanique", "Elle disparaît sans se transformer"],
    answer: 0,
    why: "Les freins s’échauffent. Si le véhicule roule encore, il conserve une partie de son énergie cinétique.",
    recent: true
  },
  {
    q: "Pour passer d’une vitesse en km/h à une vitesse en m/s, que fait-on ?",
    cours: "energie-cinetique",
    choices: ["On multiplie par 3,6", "On divise par 3,6", "On divise par 60", "On multiplie par 1 000"],
    answer: 1,
    why: "km/h ÷ 3,6 → m/s. Dans l’autre sens, m/s × 3,6 → km/h.",
    recent: true
  },
  {
    q: "Une voiture roule à 72 km/h. Quelle est sa vitesse en m/s ?",
    cours: "energie-cinetique",
    choices: ["259,2 m/s", "7,2 m/s", "20 m/s", "12 m/s"],
    answer: 2,
    why: "72 ÷ 3,6 = 20 m/s.",
    recent: true
  },
  {
    q: "Comment s’appelle l’énergie de position que possède un objet placé en altitude ?",
    cours: "energie-potentielle-de-pesanteur",
    choices: ["L’énergie cinétique", "L’énergie de mouvement", "L’énergie thermique", "L’énergie potentielle"],
    answer: 3,
    why: "L’énergie potentielle de pesanteur dépend de la hauteur par rapport au niveau choisi comme zéro, par exemple le sol.",
    recent: true
  },
  {
    q: "Quelle relation donne l’énergie potentielle de pesanteur Ep ?",
    cours: "energie-potentielle-de-pesanteur",
    choices: ["Ep = m × g × h", "Ep = ½ × m × h²", "Ep = m × g / h", "Ep = m × v × h"],
    answer: 0,
    why: "Ep = m × g × h, avec m en kg, g en N/kg et h en m.",
    recent: true
  },
  {
    q: "Quelle valeur de g utilise-t-on près de la surface de la Terre, au centième de N/kg près ?",
    cours: "energie-potentielle-de-pesanteur",
    choices: ["3,6 N/kg", "9,81 N/kg", "9,81 kg/N", "98,1 N/kg"],
    answer: 1,
    why: "g = 9,81 N/kg, parfois arrondi à 10 N/kg.",
    recent: true
  },
  {
    q: "Quelle relation définit l’énergie mécanique Em ?",
    cours: "energie-mecanique",
    choices: ["Em = Ec − Ep", "Em = Ec × Ep", "Em = Ec + Ep", "Em = Ec / Ep"],
    answer: 2,
    why: "L’énergie mécanique est la somme de l’énergie potentielle et de l’énergie cinétique.",
    recent: true
  },
  {
    q: "Pendant la descente d’un objet en chute libre, comment évoluent l’énergie potentielle Ep et l’énergie cinétique Ec ?",
    cours: "conservation-de-l-energie-en-chute-libre",
    choices: ["Ep augmente et Ec diminue", "Ep diminue et Ec augmente", "Ep et Ec diminuent toutes les deux", "Ep et Ec augmentent toutes les deux"],
    answer: 1,
    why: "L’altitude diminue, donc Ep diminue ; la vitesse augmente, donc Ec augmente. L’énergie potentielle est convertie en énergie cinétique.",
    recent: true
  },
  {
    q: "Au cours d’une chute sans frottements, que fait l’énergie mécanique ?",
    cours: "conservation-de-l-energie-en-chute-libre",
    choices: ["Elle augmente peu à peu", "Elle diminue peu à peu", "Elle s’annule au sol", "Elle reste constante"],
    answer: 3,
    why: "Elle se conserve : la diminution de l’énergie potentielle est compensée par l’augmentation de l’énergie cinétique.",
    recent: true
  },
  {
    q: "On lâche un objet sans vitesse initiale et on choisit le sol comme niveau zéro. Sans frottements, quelle énergie diminue jusqu’à s’annuler au sol ?",
    cours: "conservation-de-l-energie-en-chute-libre",
    choices: ["L’énergie potentielle Epp", "L’énergie cinétique Ec", "L’énergie mécanique Ec + Epp", "La vitesse de l’objet"],
    answer: 0,
    why: "L’énergie potentielle de pesanteur Epp = m × g × h s’annule pour h = 0. L’énergie cinétique augmente et leur somme reste constante.",
    recent: true
  },
  {
    q: "Un objet de 2 kg se déplace à 3 m/s. Quelle est son énergie cinétique ?",
    cours: "energie-cinetique",
    choices: ["3 J", "6 J", "9 J", "18 J"],
    answer: 2,
    why: "Ec = ½ × m × v² = ½ × 2 × 3² = ½ × 2 × 9 = 9 J.",
    recent: true
  },
  {
    q: "Un objet de 2 kg est à 5 m au-dessus du sol, choisi comme niveau zéro. Avec g = 10 N/kg, quelle est son énergie potentielle ?",
    cours: "energie-potentielle-de-pesanteur",
    choices: ["17 J", "100 J", "250 J", "20 J"],
    answer: 1,
    why: "Ep = m × g × h = 2 × 10 × 5 = 100 J.",
    recent: true
  },
  {
    q: "Une lampe éclaire et chauffe. Quelles formes d’énergie indique-t-on sur ses deux flèches de sortie ?",
    cours: "chaine-energetique-et-calculs",
    choices: ["Électrique et lumineuse", "Chimique et thermique", "Lumineuse et thermique", "Thermique et électrique"],
    answer: 2,
    why: "La lumière et l’échauffement sont les deux effets observés. L’énergie électrique est reçue par la lampe : elle figure sur la flèche d’entrée.",
    recent: true
  },
  {
    q: "Pour calculer des énergies cinétiques, quelles masses remplacent 1,2 t et 250 g, dans cet ordre ?",
    cours: "chaine-energetique-et-calculs",
    choices: ["1 200 kg et 0,25 kg", "1 200 kg et 2,50 kg", "120 kg et 0,025 kg", "120 kg et 0,250 kg"],
    answer: 0,
    why: "1,2 × 1 000 = 1 200 kg et 250 ÷ 1 000 = 0,25 kg. Le gramme et la tonne ne se convertissent pas dans le même sens.",
    recent: true
  },
  {
    q: "Pour un chariot de 40 kg lancé à 27 km/h, quel calcul donne Ec en joules ?",
    cours: "chaine-energetique-et-calculs",
    choices: ["½ × 40 × (27 × 3,6)²", "½ × 40 × (27² ÷ 3,6)", "½ × 40 × (27 ÷ 3,6)", "½ × 40 × (27 ÷ 3,6)²"],
    answer: 3,
    why: "On convertit d’abord : 27 ÷ 3,6 = 7,5 m/s. Puis on élève cette vitesse au carré : 20 × 7,5² = 1 125 J.",
    recent: true
  },
  {
    q: "Exercice 10 du cahier : le scooter de 170 kg roule à 19 m/s. Quelle énergie cinétique obtient-on ?",
    cours: "comparer-trois-vehicules",
    choices: ["61 370 J", "30 685 J", "1 615 J", "3 230 J"],
    answer: 1,
    why: "La vitesse est déjà en m/s. On calcule 170 ÷ 2 = 85 et 19² = 361, d’où Ec = 85 × 361 = 30 685 J. Oublier le facteur ½ donnerait 61 370 J.",
    recent: true
  },
  {
    q: "Pour comparer les énergies cinétiques de deux véhicules, quelle expression en m et v peut-on comparer en laissant de côté le facteur commun ½ ?",
    cours: "comparer-trois-vehicules",
    choices: ["Le produit m × v", "Le produit m² × v", "Le quotient m / v", "Le produit m × v²"],
    answer: 3,
    why: "Ec = ½ × m × v². Pour la voiture, 1 000 × 35² = 1 225 000 ; pour la camionnette, 2 000 × 20² = 800 000. Les énergies valent donc 612 500 J et 400 000 J.",
    recent: true
  },
  {
    q: "Sur une piste sans frottements, Em vaut 65 J. À un passage où Ep vaut 24 J, que vaut Ec ?",
    cours: "bilan-energetique-et-vitesse",
    choices: ["89 J", "65 J", "41 J", "24 J"],
    answer: 2,
    why: "L’énergie mécanique comprend déjà l’énergie de position. On soustrait : Ec = Em − Ep = 65 − 24 = 41 J.",
    recent: true
  },
  {
    q: "Une luge de 8 kg possède une énergie cinétique de 144 J. Quelle est sa vitesse ?",
    cours: "bilan-energetique-et-vitesse",
    choices: ["36 m/s", "6 m/s", "12 m/s", "3 m/s"],
    answer: 1,
    why: "v² = 2 × Ec / m = 2 × 144 / 8 = 36. La vitesse est la racine carrée de 36, soit 6 m/s.",
    recent: true
  },
  {
    q: "Sur un graphique, les courbes Ec et Ep se croisent à 18 J. Quelle valeur lit-on alors sur la courbe Em ?",
    cours: "conservation-de-l-energie-en-chute-libre",
    choices: ["36 J", "18 J", "9 J", "0 J"],
    answer: 0,
    why: "Au croisement, chacune des deux énergies vaut 18 J au même instant. Leur somme vaut 18 + 18 = 36 J.",
    recent: true
  }
];

QUIZ.extra = [
  {
    q: "Convertis 1 mL en cm³.",
    cours: "unites-de-masse-volumique",
    choices: ["1 cm³", "0,001 cm³", "1 000 cm³", "10 cm³"],
    answer: 0,
    why: "1 mL = 1 cm³, et 1 L = 1 dm³."
  },
  {
    q: "Convertis 1 g/cm³ en kg/m³.",
    cours: "unites-de-masse-volumique",
    choices: ["0,001 kg/m³", "100 kg/m³", "1 000 kg/m³", "1 kg/m³"],
    answer: 2,
    why: "1 g/cm³ = 1 kg/L = 1 000 kg/m³."
  },
  {
    q: "Pourquoi un glaçon flotte-t-il sur l’eau ?",
    cours: "flotter-ou-couler",
    choices: ["Sa masse est plus petite que celle de l’eau", "Sa masse volumique est plus petite que celle de l’eau", "Sa masse volumique est plus grande que celle de l’eau", "Il contient de l’air chaud qui le pousse vers le haut"],
    answer: 1,
    why: "La glace (0,92 g/cm³) est moins dense que l’eau (1 g/cm³). Un objet flotte si sa masse volumique est plus petite que celle du liquide."
  },
  {
    q: "Une bille d’acier (7,9 g/cm³) est posée sur du mercure (13,5 g/cm³). Que se passe-t-il ?",
    cours: "flotter-ou-couler",
    choices: ["Elle coule au fond du récipient", "Elle flotte à la surface du mercure", "Elle reste immobile entre deux eaux", "Elle se dissout dans le mercure"],
    answer: 1,
    why: "7,9 est plus petit que 13,5 : la bille flotte sur le mercure."
  },
  {
    q: "Entre l’aluminium, le fer, l’or et le mercure, quel métal a la plus grande masse volumique ?",
    cours: "flotter-ou-couler",
    choices: ["Aluminium", "Fer", "Or", "Mercure"],
    answer: 2,
    why: "L’or : 19,3 g/cm³, devant le mercure (13,5), le fer (7,9) et l’aluminium (2,7)."
  },
  {
    q: "Le noyau est-il beaucoup plus petit que l’atome ?",
    cours: "echelle-de-l-atome",
    choices: ["Non, il a presque la même taille", "Oui, mais seulement 2 à 3 fois plus petit", "Oui, environ 100 000 fois plus petit", "Oui, environ 100 fois plus petit"],
    answer: 2,
    why: "10⁻¹⁵ m contre 10⁻¹⁰ m. D’où la structure lacunaire. Le chapitre 13 du manuel le dit en toutes lettres."
  },
  {
    q: "Où se trouve presque toute la masse d’un atome ?",
    cours: "echelle-de-l-atome",
    choices: ["Dans les électrons qui gravitent autour", "Dans le noyau, protons et neutrons", "Dans le vide situé autour du noyau", "Répartie également dans tout l’atome"],
    answer: 1,
    why: "L’électron est beaucoup plus léger que le noyau."
  },
  {
    q: "Un proton est environ combien de fois plus lourd qu’un électron ?",
    cours: "echelle-de-l-atome",
    choices: ["Aussi lourd", "18 fois", "1 836 fois", "100 000 fois"],
    answer: 2,
    why: "C’est pour cela que plus de 99 % de la masse de l’atome est dans le noyau."
  },
  {
    q: "Quelle expérience Rutherford interprète-t-il en 1911 pour proposer un atome surtout vide, avec un petit noyau positif ?",
    cours: "decouvertes-sur-l-atome",
    choices: ["Celle de Rutherford avec une feuille d’or", "Celle de Thomson avec le tube cathodique", "Celle de Perrin avec les rayons cathodiques", "Celle de Chadwick avec le neutron"],
    answer: 0,
    why: "Dans l’expérience de Geiger et Marsden, presque toutes les particules traversent la feuille d’or sans déviation notable, mais quelques-unes sont fortement déviées."
  },
  {
    q: "Qui propose en 1913 des orbites bien définies pour les électrons ?",
    cours: "decouvertes-sur-l-atome",
    choices: ["Démocrite", "Niels Bohr", "Thomson", "Chadwick"],
    answer: 1,
    why: "Niels Bohr précise le modèle planétaire."
  },
  {
    q: "En quelle année James Chadwick a-t-il découvert le neutron ?",
    cours: "decouvertes-sur-l-atome",
    choices: ["1897", "1911", "1932", "1935"],
    answer: 2,
    why: "En bombardant du béryllium avec des particules alpha. L’exercice 22 du manuel raconte l’histoire."
  },
  {
    q: "Combien de neutrons dans l’aluminium 27 (Z = 13) ?",
    cours: "symbole-du-noyau-et-nucleons",
    choices: ["13", "14", "27", "40"],
    answer: 1,
    why: "N = A − Z = 27 − 13 = 14."
  },
  {
    q: "À quoi sert le carbone 14 ?",
    cours: "isotopes-et-radioactivite",
    choices: ["À colorer les précipités", "À dater des restes très anciens", "À mesurer la masse volumique des roches", "À conduire le courant dans les solutions"],
    answer: 1,
    why: "C’est un isotope radioactif qui se transforme lentement."
  },
  {
    q: "Quelle est la demi-vie du carbone 14, utilisé pour dater ?",
    cours: "isotopes-et-radioactivite",
    choices: ["573 ans", "5 730 ans", "57 300 ans", "5,73 millions d’années"],
    answer: 1,
    why: "Tous les 5 730 ans, la moitié des noyaux de carbone 14 s’est transformée en azote 14."
  },
  {
    q: "Quel isotope de l’uranium utilisé dans les centrales possède 92 protons et 143 neutrons ?",
    cours: "isotopes-et-radioactivite",
    choices: ["L’uranium 234", "L’uranium 235", "L’uranium 238", "Le carbone 14"],
    answer: 1,
    why: "Le nombre de masse vaut A = Z + N = 92 + 143 = 235. La fission de l’uranium 235 libère de l’énergie."
  },
  {
    q: "Quand un atome devient un ion, qu’est-ce qui change ?",
    cours: "ions-dissous-et-tests",
    choices: ["Le nombre de protons", "Le numéro atomique Z", "Le nombre d’électrons", "Le nombre de neutrons"],
    answer: 2,
    why: "Seul le nombre d’électrons change. Le noyau et Z restent les mêmes : l’élément ne change pas."
  },
  {
    q: "Pourquoi l’eau pure conduit-elle très mal le courant ?",
    cours: "ions-dissous-et-tests",
    choices: ["Ses molécules d’eau sont trop grosses", "Elle ne contient presque pas d’ions dissous", "Elle contient trop d’électrons libres", "Elle contient trop d’ions dissous"],
    answer: 1,
    why: "Ce sont les ions dissous qui rendent une solution conductrice."
  },
  {
    q: "Avec la soude, quelle couleur de précipité montre la présence d’ions cuivre Cu²⁺ ?",
    cours: "ions-dissous-et-tests",
    choices: ["Bleu", "Vert", "Orange-rouille", "Blanc"],
    answer: 0,
    why: "Bleu pour Cu²⁺, vert pour Fe²⁺, rouille pour Fe³⁺, blanc pour Zn²⁺."
  },
  {
    q: "Avec quel réactif teste-t-on les ions chlorure Cl⁻ ?",
    cours: "ions-dissous-et-tests",
    choices: ["La soude (hydroxyde de sodium)", "Le nitrate d’argent", "L’eau de chaux", "Le sulfate de cuivre"],
    answer: 1,
    why: "Précipité blanc qui noircit à la lumière."
  },
  {
    q: "Que lit-on sur l’étiquette d’une eau minérale ?",
    cours: "ions-dissous-et-tests",
    choices: ["Les ions dissous, en mg par litre", "Les atomes dissous, en mg/L", "La masse volumique, en g/mL", "La masse de la bouteille vide"],
    answer: 0,
    why: "Calcium, magnésium, sodium, hydrogénocarbonate, sulfate…"
  },
  {
    q: "Pourquoi le sel NaCl n’est-il pas une molécule ?",
    cours: "formules-et-modeles-chimiques",
    choices: ["Parce qu’il contient deux sortes d’atomes différents", "C’est un cristal ionique, un empilement d’ions", "Parce qu’il se dissout dans l’eau", "Parce que ses atomes ne sont pas reliés"],
    answer: 1,
    why: "NaCl est un empilement d’ions Na⁺ et Cl⁻. La formule donne seulement la proportion des ions."
  },
  {
    q: "Dans un modèle moléculaire, de quelle couleur est l’atome d’oxygène ?",
    cours: "formules-et-modeles-chimiques",
    choices: ["Noir", "Blanc", "Rouge", "Bleu"],
    answer: 2,
    why: "C noir, H blanc, O rouge, N bleu, Cl vert."
  },
  {
    q: "Quel gaz très toxique, incolore et inodore, peut se former lors de la combustion incomplète du carbone par manque de dioxygène ?",
    cours: "combustions-et-lavoisier",
    choices: ["Le dioxyde de carbone CO₂", "Le monoxyde de carbone CO", "Le diazote N₂", "Le dioxygène O₂"],
    answer: 1,
    why: "Par manque de dioxygène. Le CO est invisible, inodore et très toxique."
  },
  {
    q: "Avec quoi teste-t-on la présence de dioxyde de carbone ?",
    cours: "combustions-et-lavoisier",
    choices: ["Le nitrate d’argent, qui noircit", "L’eau de chaux, qui se trouble", "La soude", "Une flamme qui s’éteint"],
    answer: 1,
    why: "Le CO₂ trouble l’eau de chaux, qui devient blanchâtre."
  },
  {
    q: "Qu’est-il arrivé à Lavoisier en 1794 ?",
    cours: "combustions-et-lavoisier",
    choices: ["Il a reçu le prix Nobel", "Il a été guillotiné", "Il a publié son traité", "Il a découvert l’oxygène"],
    answer: 1,
    why: "Pendant la Révolution. Son Traité élémentaire de chimie date de 1789."
  },
  {
    q: "Une voiture de 1 000 kg roule à 72 km/h, soit 20 m/s. Quelle est son énergie cinétique ?",
    cours: "vitesse-et-freinage",
    choices: ["10 000 J", "200 000 J", "400 000 J", "2 592 000 J"],
    answer: 1,
    why: "Ec = ½ × 1 000 × 20² = 200 000 J, soit 200 kJ. Avec 72 au lieu de 20, on trouverait 2 592 000 J : il faut convertir en m/s.",
    recent: true
  },
  {
    q: "Sur le plat, à force de freinage constante, que devient la distance de freinage d’une même voiture si sa vitesse initiale double ?",
    cours: "vitesse-et-freinage",
    choices: ["Elle double aussi", "Elle reste la même", "Elle est multipliée par 4", "Elle est multipliée par 8"],
    answer: 2,
    why: "L’énergie cinétique initiale quadruple. À force de freinage constante, il faut donc quatre fois plus de distance pour arrêter la voiture, hors temps de réaction.",
    recent: true
  },
  {
    q: "De quoi se compose la distance d’arrêt d’un véhicule ?",
    cours: "vitesse-et-freinage",
    choices: ["Distance de réaction + distance de freinage", "Distance de freinage − distance de réaction", "Distance de freinage × temps de réaction", "Distance de réaction, et rien d’autre"],
    answer: 0,
    why: "Le véhicule avance pendant que le conducteur réagit (environ 1 s), puis pendant qu’il freine.",
    recent: true
  },
  {
    q: "Sans frottements, un objet est lâché de 5 m de haut. Avec g = 10 N/kg, à quelle vitesse arrive-t-il au sol ?",
    cours: "chute-et-frottements",
    choices: ["50 m/s", "5 m/s", "100 m/s", "10 m/s"],
    answer: 3,
    why: "m × g × h = ½ × m × v², donc v² = 2 × g × h = 2 × 10 × 5 = 100, et v = 10 m/s (36 km/h). La masse n’intervient pas.",
    recent: true
  },
  {
    q: "Une balle de 0,5 kg est lâchée à 2 m du sol, sans frottements (g = 10 N/kg). Que vaut son énergie cinétique à mi-hauteur ?",
    cours: "chute-et-frottements",
    choices: ["0 J", "2,5 J", "5 J", "10 J"],
    answer: 2,
    why: "Au départ, Em = Ep = 0,5 × 10 × 2 = 10 J. À 1 m du sol, Ep = 5 J, donc Ec = 10 − 5 = 5 J.",
    recent: true
  },
  {
    q: "Avec les frottements de l’air, que devient l’énergie mécanique d’un objet qui tombe ?",
    cours: "chute-et-frottements",
    choices: ["Elle diminue", "Elle augmente", "Elle reste constante", "Elle double"],
    answer: 0,
    why: "Une partie est convertie en énergie thermique. L’énergie mécanique ne se conserve que sans frottements.",
    recent: true
  },
  {
    q: "La masse d’un chariot est doublée et sa vitesse divisée par deux. Quelle fraction de son énergie cinétique initiale possède-t-il alors ?",
    cours: "energie-cinetique",
    choices: ["Le quart", "La moitié", "Le double", "La totalité"],
    answer: 1,
    why: "La masse apporte un facteur 2, la vitesse un facteur (½)² = ¼. Au total, 2 × ¼ = ½.",
    recent: true
  },
  {
    q: "Au démarrage, un moteur reçoit 4 800 J et l’énergie cinétique du véhicule augmente de 1 200 J. Si le reste sert uniquement à l’échauffement, combien cela représente-t-il ?",
    cours: "exercices-acceleration-et-freinage",
    choices: ["6 000 J", "1 200 J", "4 800 J", "3 600 J"],
    answer: 3,
    why: "Les deux sorties doivent redonner l’entrée : 4 800 − 1 200 = 3 600 J d’énergie thermique.",
    recent: true
  },
  {
    q: "Une voiture de 1 200 kg ralentit de 20 à 10 m/s. Quelle énergie cinétique a-t-elle perdue ?",
    cours: "exercices-acceleration-et-freinage",
    choices: ["180 kJ", "240 kJ", "60 kJ", "300 kJ"],
    answer: 0,
    why: "Avant : 600 × 20² = 240 000 J. Après : 600 × 10² = 60 000 J. La différence vaut 180 000 J, soit 180 kJ. On soustrait les deux énergies.",
    recent: true
  },
  {
    q: "Un pendule oscille sans frottements. Il passe à 3 m/s à une certaine hauteur en descendant. À quelle vitesse repasse-t-il à cette hauteur en remontant ?",
    cours: "exercices-chute-et-pendule",
    choices: ["1,5 m/s", "6 m/s", "3 m/s", "9 m/s"],
    answer: 2,
    why: "À la même hauteur, Ep est la même. Comme Em se conserve, Ec = Em − Ep est identique aux deux passages. La vitesse a donc la même valeur, même si le sens du mouvement vertical change.",
    recent: true
  }
];
