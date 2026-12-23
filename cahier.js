(() => {
  const MATIERES = [
    { slug: "histoire-geographie", nom: "Histoire" },
    { slug: "geographie", nom: "Géographie", court: "Géo" },
    { slug: "emc", nom: "EMC" },
    { slug: "francais", nom: "Français" },
    { slug: "mathematiques", nom: "Maths" },
    { slug: "physique-chimie", nom: "Physique-chimie" },
    { slug: "svt", nom: "SVT" },
    { slug: "technologie", nom: "Technologie", court: "Techno" },
    { slug: "anglais", nom: "Anglais" },
  ];
  window.MATIERES = MATIERES;

  const body = document.body;
  const page = body.dataset.page || "matiere";
  const slug = body.dataset.matiere || "";
  const base = page === "accueil" ? "" : "../";

  function el(tag, attrs, text) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, value));
    if (text) node.textContent = text;
    return node;
  }

  const barre = el("nav", { class: "barre", "aria-label": "Navigation du site" });
  const ligne = el("div", { class: "barre-ligne" });
  const accueil = el("a", { class: "barre-accueil", href: base || "./" }, "Révisions 3e A");
  if (page === "accueil") accueil.setAttribute("aria-current", "page");
  const puces = el("div", { class: "barre-puces" });
  MATIERES.forEach((m) => {
    const lien = el("a", { class: "puce", href: base + m.slug + "/" }, m.court || m.nom);
    if (m.slug === slug) lien.setAttribute("aria-current", "page");
    puces.appendChild(lien);
  });
  const lienReussir = el("a", { class: "puce puce-reussir", href: base + "comment-reussir/" }, "Comment réussir");
  if (page === "methodes") lienReussir.setAttribute("aria-current", "page");
  puces.appendChild(lienReussir);
  const quizHref = base + "quiz/" + (slug ? "?m=" + slug : "");
  const lienQuiz = el("a", { class: "puce puce-quiz", href: quizHref }, "Quiz");
  if (page === "quiz") lienQuiz.setAttribute("aria-current", "page");
  puces.appendChild(lienQuiz);
  const actuel = (MATIERES.find((m) => m.slug === slug) || {}).nom
    || (page === "quiz" ? "Quiz" : page === "methodes" ? "Réussir" : "Matières");
  const menu = el("button", { type: "button", class: "barre-menu", "aria-expanded": "false" }, actuel + " ▾");
  menu.addEventListener("click", () => {
    const ouvert = barre.classList.toggle("menu-ouvert");
    menu.setAttribute("aria-expanded", ouvert ? "true" : "false");
  });
  function fermerMenu() {
    barre.classList.remove("menu-ouvert");
    menu.setAttribute("aria-expanded", "false");
  }
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) fermerMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && barre.classList.contains("menu-ouvert")) {
      fermerMenu();
      menu.focus();
    }
  });
  ligne.append(accueil, menu, puces);
  barre.appendChild(ligne);
  body.prepend(barre);

  const toolbar = document.querySelector(".toolbar");
  const VUES = ["complet", "synthese", "extra"];
  const buttons = toolbar ? toolbar.querySelectorAll("[data-vue]") : [];
  const debut = document.querySelector("header.top + *");

  function setVue(vue, defiler) {
    if (!VUES.includes(vue)) vue = "complet";
    body.dataset.vue = vue;
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.vue === vue ? "true" : "false");
    });
    if (defiler) {
      history.replaceState(null, "", location.pathname + (vue === "complet" ? "" : "?vue=" + vue));
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  if (toolbar) {
    const outils = el("div", { class: "barre-ligne barre-outils" });
    toolbar.classList.add("barre-vues");
    outils.appendChild(toolbar);

    document.querySelectorAll(".card[data-recent]").forEach((card) => {
      const badge = el("span", { class: "badge-recent" }, "Récent");
      const tag = card.querySelector(":scope > .tag");
      if (tag) tag.after(" ", badge);
      else card.prepend(badge);
    });

    const btnRecent = el("button", { type: "button", class: "filtre-recent", "aria-pressed": "false", title: "Afficher uniquement les derniers cours ajoutés" }, "Récent");
    toolbar.appendChild(btnRecent);

    const bandeauRecent = el("p", { class: "bandeau-recent" });
    bandeauRecent.hidden = true;
    const toutVoir = el("button", { type: "button", class: "lien-action" }, "Voir tout le cours");
    const lienQuizRecent = el("a", { href: base + "quiz/?" + (slug ? "m=" + slug + "&" : "") + "recent=1" }, "Quiz sur ces nouveautés →");
    bandeauRecent.append("Affichage des cours récents uniquement · ", toutVoir, " · ", lienQuizRecent);
    if (debut) debut.before(bandeauRecent);

    function setRecent(actif, defiler) {
      if (actif) body.dataset.recent = "1";
      else delete body.dataset.recent;
      btnRecent.setAttribute("aria-pressed", actif ? "true" : "false");
      bandeauRecent.hidden = !actif;
      if (defiler && bandeauRecent && !bandeauRecent.hidden && bandeauRecent.getBoundingClientRect().top < 0) {
        bandeauRecent.scrollIntoView();
      }
    }

    btnRecent.addEventListener("click", () => {
      fermer();
      setRecent(body.dataset.recent !== "1", true);
    });
    toutVoir.addEventListener("click", () => setRecent(false, false));

    const bouton = el("button", { type: "button", class: "barre-sommaire", "aria-controls": "sommaire", "aria-expanded": "false" }, "Sommaire");
    const panneau = el("div", { class: "sommaire", id: "sommaire" });
    const recherche = el("input", { type: "search", placeholder: "Chercher une notion dans cette vue…", "aria-label": "Chercher dans cette vue" });
    const liste = el("ol");
    const vide = el("p", { class: "note", role: "status" }, "Aucune fiche trouvée. Essaie un autre mot ou change de vue.");
    panneau.append(recherche, liste, vide);
    panneau.hidden = true;
    outils.appendChild(bouton);
    barre.append(outils, panneau);

    const normaliser = (texte) => texte.toLowerCase().replaceAll("œ", "oe").normalize("NFD")
      .replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();
    const fiches = Array.from(document.querySelectorAll(".wrap .card:not(.suite-quiz) h2"), (titre, index) => {
      if (!titre.id) titre.id = "titre-" + (index + 1);
      const card = titre.closest(".card");
      return { titre, card, texte: normaliser(card.textContent) };
    });

    function fermer() {
      panneau.hidden = true;
      bouton.setAttribute("aria-expanded", "false");
    }

    function remplir() {
      liste.replaceChildren();
      const mots = normaliser(recherche.value).split(" ").filter(Boolean);
      const haut = el("li");
      const lienHaut = el("a", { href: "#" }, "Haut de page");
      lienHaut.addEventListener("click", (event) => {
        event.preventDefault();
        fermer();
        history.replaceState(null, "", location.pathname + location.search);
        window.scrollTo({ top: 0 });
      });
      haut.appendChild(lienHaut);
      liste.appendChild(haut);
      fiches.forEach(({ titre, card, texte }) => {
        if (!titre.offsetParent || !mots.every((mot) => texte.includes(mot))) return;
        const item = el("li");
        const lien = el("a", { href: "#" + titre.id }, titre.textContent);
        if (card.hasAttribute("data-recent")) {
          lien.append(" ", el("span", { class: "badge-recent" }, "Récent"));
        }
        lien.addEventListener("click", fermer);
        item.appendChild(lien);
        liste.appendChild(item);
      });
      vide.hidden = liste.children.length > 1;
    }

    recherche.addEventListener("input", remplir);
    bouton.addEventListener("click", () => {
      if (panneau.hidden) {
        recherche.value = "";
        remplir();
        panneau.hidden = false;
        bouton.setAttribute("aria-expanded", "true");
      } else {
        fermer();
      }
    });
    document.addEventListener("click", (event) => {
      if (!panneau.hidden && !panneau.contains(event.target) && !bouton.contains(event.target)) fermer();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panneau.hidden) {
        fermer();
        bouton.focus();
      }
    });

    window.addEventListener("pageshow", (e) => {
      if (e.persisted) setRecent(false, false);
    });
    // Un lien de correction peut viser une autre vue que celle ouverte par défaut.
    function ouvrirCible() {
      const cible = document.getElementById(location.hash.slice(1));
      if (!cible || !cible.closest(".wrap")) return;
      const vue = VUES.find((nom) => cible.closest(".vue-" + nom));
      if (vue) setVue(vue, false);
      if (body.dataset.recent && !cible.closest("[data-recent]")) setRecent(false, false);
      const details = cible.closest("details");
      if (details) details.open = true;
      cible.scrollIntoView({ behavior: "instant" });
    }
    const params = new URLSearchParams(location.search);
    setVue(params.get("vue"), false);
    if (params.get("recent") === "1") {
      setRecent(true, false);
      params.delete("recent");
      history.replaceState(null, "", location.pathname + (params.size ? "?" + params : "") + location.hash);
    }
    window.addEventListener("hashchange", ouvrirCible);
    if (location.hash) requestAnimationFrame(ouvrirCible);
    buttons.forEach((button) => button.addEventListener("click", () => {
      fermer();
      setVue(button.dataset.vue, true);
    }));
  }

  function mesurer() {
    document.documentElement.style.setProperty("--barre-h", barre.offsetHeight + "px");
  }
  mesurer();
  if (window.ResizeObserver) new ResizeObserver(mesurer).observe(barre);

  // La même image vectorielle reste nette dans le cours et en grand format.
  const schemas = document.querySelectorAll(".schema > img");
  if (schemas.length) {
    const lecteur = el("dialog", { class: "lecteur-schema", "aria-label": "Schéma agrandi" });
    const fermer = el("button", { type: "button" }, "Fermer ×");
    const cadre = el("div", { tabindex: "0" });
    const grand = el("img");
    cadre.appendChild(grand);
    lecteur.append(fermer, cadre);
    body.appendChild(lecteur);
    fermer.addEventListener("click", () => lecteur.close());
    lecteur.addEventListener("click", (e) => {
      if (e.target === lecteur) lecteur.close();
    });
    schemas.forEach((image) => {
      const titre = image.closest(".card").querySelector("h2").textContent;
      const bouton = el("button", {
        type: "button", class: "ouvrir-schema", "aria-haspopup": "dialog",
        "aria-label": "Agrandir : " + titre + " — " + image.alt
      });
      image.replaceWith(bouton);
      bouton.append(image, el("span", {}, "Agrandir"));
      bouton.addEventListener("click", () => {
        grand.alt = image.alt;
        grand.src = image.src;
        lecteur.showModal();
        cadre.scrollTo(0, 0);
      });
    });
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Progression de bonnes réponses : des flammes qui s'accumulent et une mascotte qui évolue.
  // Un nouvel animal à chaque bonne réponse, de plus en plus fort, 25 paliers.
  // Conservé pendant toute la journée d'entraînement (quels que soient la matière, le mode ou le tirage),
  // puis remis à zéro le lendemain pour repartir sur un nouveau défi quotidien, tout en gardant le record.
  const PALIERS = [
    "🐛 chenille", "🐜 fourmi", "🐌 escargot", "🐸 grenouille", "🐭 souris", "🐢 tortue", "🐇 lapin",
    "🐈 chat", "🦊 renard", "🐕 chien", "🐺 loup", "🐗 sanglier", "🦌 cerf", "🐆 léopard", "🐅 tigre",
    "🦁 lion", "🐻 ours", "🦍 gorille", "🐊 crocodile", "🦈 requin", "🐘 éléphant", "🦏 rhinocéros",
    "🦣 mammouth", "🦖 T. rex", "🐉 dragon", "👑 légende vivante",
  ].map((s, i) => [i, s.slice(0, s.indexOf(" ")), s.slice(s.indexOf(" ") + 1)]);
  const CLE_PROGRESSION = "progression-bonnes-reponses";
  const CLE_DATE = "progression-date";
  const CLE_RECORD_GLOBAL = "progression-record-global";
  // La journée de révision change à minuit local, même si l’onglet reste ouvert.
  let serieCourante = 0;
  let recordGlobal = 0;
  function lireProgression() {
    const date = new Date();
    const jour = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    if (localStorage.getItem(CLE_DATE) !== jour) {
      localStorage.setItem(CLE_DATE, jour);
      localStorage.setItem(CLE_PROGRESSION, "0");
    }
    serieCourante = Math.max(0, Number(localStorage.getItem(CLE_PROGRESSION)) || 0);
    recordGlobal = Math.max(serieCourante, Number(localStorage.getItem(CLE_RECORD_GLOBAL)) || 0);
  }
  let jaugeEl = null;

  // bank : { cahier: [...], extra: [...], expliquer: [...], slug? } ; chaque question peut porter
  // « matiere » et « slug » (mode mélangé). Trois modes, choisis par les radios name="quizMode" :
  // « qcm » (4 choix), « cartes » (question seule, réponse cachée, auto-évaluation) et « expliquer »
  // (réponse orale, puis explication de quelques lignes { q, reponse, cles } avec mots-clés surlignés).
  function lancerQuiz(bank) {
    const root = document.getElementById("quiz");
    if (!bank || !root) return;
    const size = bank.taille || 10;
    const nouveau = document.getElementById("quizNouveau");
    const avecExtra = document.getElementById("quizExtra");
    const uniquementRecent = document.getElementById("quizRecent");
    const total = document.getElementById("quizTotal");
    const modes = Array.from(document.querySelectorAll('input[name="quizMode"]'));

    function modeActif() {
      const coche = modes.find((input) => input.checked);
      return coche ? coche.value : "qcm";
    }

    // Jauge de progression : une barre qui se remplit en vert (réussites) et en rouge clair
    // (à revoir), avec un mot d'encouragement. Remplace le compteur chiffré.
    function jauge(ok, mauvais, total, unite) {
      if (!jaugeEl) return;
      const faits = ok + mauvais;
      const base = total || faits || 1;
      jaugeEl.querySelector(".jauge-ok").style.width = Math.round((100 * ok) / base) + "%";
      jaugeEl.querySelector(".jauge-mauvais").style.width = Math.round((100 * mauvais) / base) + "%";
      const texte = jaugeEl.querySelector(".jauge-texte");
      texte.innerHTML = "";
      let mot;
      if (!faits) mot = "C’est parti !";
      else if (ok === faits && faits >= 3) mot = "Sans faute, impressionnant.";
      else if (ok / faits >= 0.8) mot = "Excellent, tu maîtrises.";
      else if (ok / faits >= 0.6) mot = "Bien, continue.";
      else if (faits < 3) mot = "Ça démarre.";
      else mot = "Ce qui est à revoir reviendra : c’est comme ça qu’on progresse.";
      if (!faits) {
        texte.textContent = total ? total + (total === 1 ? " question" : " questions") + " · " + mot : "Première carte · " + mot;
      } else {
        const compte = total ? faits + " / " + total : faits + " " + unite + (faits > 1 ? "s" : "");
        texte.append(compte + " · ", el("strong", {}, ok + (ok > 1 ? " réussies" : " réussie")), " · " + mot);
      }
    }

    // Une mauvaise réponse ne fait pas reculer : on reste au même animal, et on repart à la bonne suivante.
    const cleRecord = "progression-record-" + (bank.slug || "tout");
    function serie(bonne) {
      lireProgression();
      let record = Math.max(recordGlobal, Number(localStorage.getItem(cleRecord) || 0));
      if (bonne === true) {
        serieCourante += 1;
        localStorage.setItem(CLE_PROGRESSION, String(serieCourante));
      }
      if (serieCourante > record) {
        record = serieCourante;
        recordGlobal = serieCourante;
        localStorage.setItem(cleRecord, String(record));
        localStorage.setItem(CLE_RECORD_GLOBAL, String(recordGlobal));
      }
      if (!jaugeEl) return;
      const zone = jaugeEl.querySelector(".serie");
      zone.innerHTML = "";
      const palier = PALIERS.filter((p) => serieCourante >= p[0]).pop();
      const suivant = PALIERS.find((p) => p[0] > serieCourante);
      const flammes = serieCourante ? "🔥 " + serieCourante : "";
      zone.append(el("span", { class: "serie-mascotte", title: palier[2] }, palier[1]));
      let texte;
      if (suivant) texte = "Prochain palier : " + suivant[1] + " " + suivant[2];
      else texte = "Légende vivante !";
      zone.append(el("span", { class: "serie-flammes" }, flammes), el("span", { class: "serie-texte" }, texte));
      if (serieCourante > 0) {
        const reinit = el("button", { type: "button", class: "serie-reset", title: "Repartir de la chenille (le record est conservé)" }, !suivant ? "Rejouer ↺" : "↺");
        reinit.addEventListener("click", () => {
          serieCourante = 0;
          localStorage.setItem(CLE_PROGRESSION, "0");
          serie(null);
        });
        zone.appendChild(reinit);
      }
      if (record >= 3) {
        const meilleur = PALIERS.filter((p) => record >= p[0]).pop();
        zone.append(el("span", { class: "serie-record", title: "Meilleur score sur une journée" }, "Record : " + record + " " + meilleur[1]));
      }
      if (bonne === true && serieCourante === palier[0] && palier[0] > 0) {
        zone.classList.add("palier");
        setTimeout(() => zone.classList.remove("palier"), 900);
      }
    }
    // La jauge est une barre fixe en bas de l'écran, créée une fois et réutilisée à chaque tirage.
    function poserJauge() {
      if (!jaugeEl) {
        jaugeEl = el("div", { class: "jauge", "aria-live": "polite" });
        const inner = el("div", { class: "jauge-inner" });
        const barreJauge = el("div", { class: "jauge-barre" });
        barreJauge.append(el("div", { class: "jauge-ok" }), el("div", { class: "jauge-mauvais" }));
        inner.append(barreJauge, el("p", { class: "jauge-texte" }), el("p", { class: "serie" }));
        jaugeEl.appendChild(inner);
        document.body.appendChild(jaugeEl);
        const mesurerJauge = () => document.documentElement.style.setProperty("--jauge-h", jaugeEl.offsetHeight + "px");
        mesurerJauge();
        if (window.ResizeObserver) new ResizeObserver(mesurerJauge).observe(jaugeEl);
      }
      serie(null);
    }

    function reserve() {
      const recentOnly = uniquementRecent && uniquementRecent.checked;
      const pool = bank.cahier
        .filter((item) => !recentOnly || item.recent)
        .map((item) => ({ ...item, extra: false }));
      if (avecExtra && avecExtra.checked && bank.extra) {
        bank.extra
          .filter((item) => !recentOnly || item.recent)
          .forEach((item) => pool.push({ ...item, extra: true }));
      }
      return pool;
    }

    // Met en évidence les mots-clés attendus dans une explication.
    function surligner(texte, cles) {
      const frag = document.createDocumentFragment();
      if (!cles || !cles.length) {
        frag.append(texte);
        return frag;
      }
      const motif = new RegExp("(" + cles.map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
      texte.split(motif).forEach((part, i) => {
        if (!part) return;
        if (i % 2) frag.appendChild(el("mark", {}, part));
        else frag.append(part);
      });
      return frag;
    }

    // La « bonne réponse » d'une question : le choix juste d'un QCM, ou l'explication complète.
    function blocReponse(item) {
      const bonne = el("p", { class: "bonne" });
      if (item.reponse) {
        bonne.classList.add("explication");
        bonne.appendChild(surligner(item.reponse, item.cles));
      } else {
        bonne.textContent = item.choices[item.answer];
      }
      return bonne;
    }

    function titreDe(item, numero) {
      const title = el("h3", {}, (numero ? numero + ". " : "") + item.q);
      if (item.matiere) title.append(" ", el("span", { class: "badge-matiere" }, item.matiere));
      if (item.recent) title.append(" ", el("span", { class: "badge-recent" }, "Récent"));
      if (item.extra) title.append(" ", el("span", { class: "badge-extra" }, "Extra"));
      return title;
    }

    function lienCours(item) {
      const cible = item.slug || bank.slug;
      if (!cible) return null;
      const nom = item.matiere || (MATIERES.find((m) => m.slug === cible) || {}).nom || "";
      const href = base + cible + "/" + (item.cours ? "#" + item.cours : "");
      return el("a", { class: "lien-cours", href, target: "_blank", rel: "noopener", title: "Ouvrir dans un nouvel onglet" },
        "Revoir la fiche" + (nom ? " · " + nom : "") + " ↗");
    }

    // Bilan de fin : les questions ratées, leur bonne réponse, et le lien vers le cours.
    function bilan(questions, ratees, libelle) {
      const bloc = el("div", { class: "bilan" });
      const reussies = questions.length - ratees.length;
      bloc.appendChild(el("h3", {}, "Bilan : " + reussies + " / " + questions.length));
      if (!ratees.length) {
        bloc.appendChild(el("p", {}, "Tout juste. Tu peux changer de mode, ajouter les questions Extra ou changer de matière."));
      } else {
        bloc.appendChild(el("p", {}, libelle + " Relis la carte du cours correspondante avant de recommencer."));
        const liste = el("ul");
        ratees.forEach((item) => {
          const li = el("li");
          li.appendChild(el("strong", {}, item.q));
          li.appendChild(blocReponse(item));
          if (item.why) li.appendChild(el("p", { class: "why" }, item.why));
          const lien = lienCours(item);
          if (lien) li.appendChild(lien);
          liste.appendChild(li);
        });
        bloc.appendChild(liste);
      }
      const actions = el("div", { class: "quiz-actions" });
      if (ratees.length) {
        const refaire = el("button", { type: "button" }, ratees.length > 1 ? "Refaire ces " + ratees.length + " questions" : "Refaire cette question");
        refaire.addEventListener("click", () => tirage(shuffle(ratees)));
        actions.appendChild(refaire);
      }
      const autre = el("button", { type: "button", class: "secondaire" }, "Nouveau tirage");
      autre.addEventListener("click", () => {
        tirage();
        root.scrollIntoView();
      });
      actions.appendChild(autre);
      bloc.appendChild(actions);
      root.appendChild(bloc);
      bloc.scrollIntoView({ block: "start" });
    }

    function qcm(questions) {
      let score = 0;
      let faites = 0;
      const ratees = [];
      poserJauge();
      jauge(0, 0, questions.length, "question");

      questions.forEach((item, index) => {
        const block = el("div", { class: "q" });
        const choices = el("div", { class: "choices" });
        const why = el("p", { class: "why" });
        why.setAttribute("role", "status");
        why.hidden = true;

        const order = shuffle(item.choices.map((label, i) => ({ label, good: i === item.answer })));
        order.forEach((choice) => {
          const button = el("button", { type: "button" }, choice.label);
          if (choice.good) button.dataset.good = "1";
          button.addEventListener("click", () => {
            if (block.dataset.done) return;
            block.dataset.done = "1";
            faites += 1;
            choices.querySelectorAll("button").forEach((candidate) => {
              candidate.disabled = true;
              if (candidate.dataset.good) candidate.classList.add("good");
            });
            if (choice.good) score += 1;
            else {
              button.classList.add("bad");
              ratees.push(item);
            }
            why.hidden = false;
            why.append(el("strong", {}, choice.good ? "Bonne réponse. " : "À revoir. "), item.why || "");
            if (!choice.good) {
              const lien = lienCours(item);
              if (lien) why.append(" ", lien);
            }
            jauge(score, faites - score, questions.length, "question");
            serie(choice.good);
            if (faites === questions.length) bilan(questions, ratees, "Les questions ratées :");
          });
          choices.appendChild(button);
        });
        block.append(titreDe(item, index + 1), choices, why);
        root.appendChild(block);
      });
    }

    // Les cartes à revoir reviennent après trois autres, même en mode toutes matières.
    function cartes(pool, mode) {
      let file = shuffle(pool);
      let vues = 0;
      let sues = 0;
      const aRevoir = [];
      const oral = mode === "expliquer";
      poserJauge();
      jauge(0, 0, 0, "carte");
      root.appendChild(el("p", { class: "consigne-cartes" }, oral
        ? "Explique à voix haute, puis compare avec les mots surlignés. « À revoir » fait revenir la carte après trois autres."
        : "Réponds de mémoire avant de retourner la carte. « À revoir » la fait revenir après trois autres."));
      const scene = el("div");
      const revoirBloc = el("details", { class: "a-revoir" });
      const revoirTitre = el("summary", {}, "À revoir (0)");
      const revoirListe = el("ul");
      revoirBloc.append(revoirTitre, revoirListe);
      revoirBloc.hidden = true;
      root.append(scene, revoirBloc);

      function ajouterARevoir(item) {
        // En fin de paquet, compléter sans dupliquer les cartes encore en attente.
        if (file.length < 3) {
          file.push(...shuffle(pool.filter((autre) => autre !== item && !file.includes(autre))));
        }
        file.splice(3, 0, item);
        if (aRevoir.includes(item)) return;
        aRevoir.push(item);
        const li = el("li");
        li.appendChild(el("strong", {}, item.q));
        li.appendChild(blocReponse(item));
        const lien = lienCours(item);
        if (lien) li.appendChild(lien);
        revoirListe.appendChild(li);
        revoirBloc.hidden = false;
        revoirTitre.textContent = "À revoir (" + aRevoir.length + ")";
      }

      function prochaine() {
        if (!file.length) file = shuffle(pool);
        return file.shift();
      }

      function montrer() {
        scene.innerHTML = "";
        const item = prochaine();
        const carte = el("div", { class: "carte" });
        carte.appendChild(el("p", { class: "carte-progression" },
          "Carte " + (vues + 1) + (aRevoir.includes(item) ? " · déjà marquée à revoir" : "")));
        carte.appendChild(titreDe(item));
        const reponse = el("div", { class: "carte-reponse" });
        reponse.hidden = true;
        reponse.appendChild(blocReponse(item));
        if (item.why) reponse.appendChild(el("p", { class: "why" }, item.why));
        const lien = lienCours(item);
        if (lien) reponse.appendChild(lien);
        const actions = el("div", { class: "quiz-actions carte-actions" });
        const voir = el("button", { type: "button" }, "Retourner la carte");
        voir.addEventListener("click", () => {
          reponse.hidden = false;
          actions.innerHTML = "";
          const su = el("button", { type: "button", class: "ok" }, oral ? "Je l’ai expliqué" : "Je savais");
          const revoir = el("button", { type: "button", class: "revoir" }, "À revoir");
          su.addEventListener("click", () => {
            sues += 1;
            serie(true);
            const i = aRevoir.indexOf(item);
            if (i >= 0) {
              aRevoir.splice(i, 1);
              revoirListe.children[i].remove();
              revoirTitre.textContent = "À revoir (" + aRevoir.length + ")";
              revoirBloc.hidden = !aRevoir.length;
            }
            suivant();
          });
          revoir.addEventListener("click", () => { serie(false); ajouterARevoir(item); suivant(); });
          actions.append(su, revoir);
          su.focus({ preventScroll: true });
          carte.scrollIntoView({ block: "nearest" });
        });
        actions.appendChild(voir);
        carte.append(reponse, actions);
        scene.appendChild(carte);
        // Si on avait défilé pour lire la réponse précédente, remonter à la question.
        if (vues) {
          voir.focus({ preventScroll: true });
          carte.scrollIntoView({ block: "nearest" });
        }
      }

      function suivant() {
        vues += 1;
        jauge(sues, vues - sues, 0, "carte");
        montrer();
      }

      montrer();
    }

    function tirage(forcees) {
      const mode = modeActif();
      const recentOnly = uniquementRecent && uniquementRecent.checked;
      const pool = mode === "expliquer"
        ? (bank.expliquer || []).filter((item) => !recentOnly || item.recent)
        : reserve();
      if (total) total.textContent = pool.length + (pool.length > 1 ? " questions" : " question") + (recentOnly ? (pool.length > 1 ? " récentes" : " récente") : "");
      root.innerHTML = "";
      root.dataset.mode = mode;
      if (nouveau) nouveau.textContent = "Nouveau tirage";
      if (!pool.length) {
        if (jaugeEl) jaugeEl.hidden = true;
        root.appendChild(el("p", { class: "note" }, "Pas encore de questions pour cette sélection."));
        return;
      }
      if (jaugeEl) jaugeEl.hidden = false;
      if (mode === "qcm") qcm(forcees || shuffle(pool).slice(0, Math.min(size, pool.length)));
      else cartes(pool, mode);
      if (forcees) root.scrollIntoView();
    }

    if (nouveau) nouveau.onclick = () => tirage();
    if (avecExtra) avecExtra.onchange = () => tirage();
    if (uniquementRecent) uniquementRecent.onchange = () => tirage();
    modes.forEach((input) => { input.onchange = () => tirage(); });
    tirage();
  }

  window.Cahier = { lancerQuiz, shuffle };
  if (window.QUIZ && page === "matiere") lancerQuiz(window.QUIZ);
})();
