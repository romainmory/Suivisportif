
const phrases = [
  "Je suis déterminé(e), concentré(e) et prêt(e) !",
  "Je ne suis pas venu(e) jusqu'ici pour m'arrêter maintenant.",
  "Je choisis de ne jamais me sous-estimer !",
  "Chaque défi est une occasion de grandir.",
  "Je suis fier/fière de la personne que je deviens.",
  "La discipline est le pont entre mes objectifs et mes résultats.",
  "Les limites sont souvent dans la tête.",
  "Chaque séance est une pierre de plus à mon édifice.",
  "Je mérite tous les efforts que je fais pour mon bien-être.",
  "Je suis ma propre motivation !",
  "Mon mental est plus fort que mes doutes.",
  "Je gagne chaque fois que je respecte mes engagements.",
  "Un petit progrès reste un progrès.",
  "Je ne lâche pas mes objectifs.",
  "Je n'attends pas le bon moment, je le crée.",
  "Les journées difficiles forgent les esprits solides.",
  "Je suis prêt(e) à travailler pour ce qui me tient à cœur.",
  "Je choisis l'action plutôt que les excuses.",
  "Je ne laisse pas un obstacle devenir une destination.",
  "Je construis une force que personne ne pourra m'enlever.",
  "Je suis capable de bien plus que je ne l'imagine.",
  "Chaque effort compte !",
  "Je préfère avancer lentement que rester immobile.",
  "Mon parcours est unique, je n'ai pas à me comparer.",
  "Je suis fier/fière de chaque effort que je fournis.",
  "Je peux, je veux, je fais !",
  "Je ne cherche pas la facilité, je cherche le progrès.",
  "Chaque jour est une nouvelle occasion de me dépasser.",
  "Je ne suis pas ici pour me comparer, je suis ici pour évoluer.",
  "Je construis ma confiance à chaque séance.",
  "Je ne rêve pas seulement de changement, je le construis.",
  "La persévérance finit toujours par porter ses fruits.",
  "Je mérite de me sentir bien dans mon corps.",
  "Chaque reprise est une nouvelle victoire.",
  "Je suis fier/fière de moi !",
  "Mes rêves sont plus grands que mes excuses.",
  "Je suis en route vers quelque chose de magnifique.",
  "Je commence avec envie et je continue avec détermination.",
  "Je ne cours pas après la perfection, je construis ma progression.",
  "Je choisis de mettre mon énergie au service de mon bien-être.",
  "Je peux ralentir sans renoncer.",
  "Chaque mouvement est une victoire sur l'immobilité.",
  "Je suis responsable de mes efforts et fier/fière de mes progrès.",
  "Un effort de plus, un pas de plus !",
  "Je transforme mes faiblesses en points de départ.",
  "Je fais aujourd'hui ce que mon futur moi me remerciera d'avoir fait.",
  "Je suis fier/fière de ne jamais cesser d'essayer.",
  "Chaque séance est une occasion de découvrir ta force.",
  "Le repos fait aussi partie de la progression.",
  "Je ne veux pas seulement des résultats, je veux être fier/fière de mon parcours.",
  "Je suis déjà en train de devenir une meilleure version de moi-même.",
  "La discipline m'emmènera là où la motivation ne suffit plus.",
  "Je suis mon plus beau projet.",
  "Aujourd'hui, je choisis de réussir !",
  "Je tiens mes promesses envers moi-même.",
  "Je garde les yeux sur mes objectifs et les pieds sur terre.",
  "Mon seul frein, c'est d'arrêter d'essayer !",
  "Je suis autorisé(e) à prendre mon temps.",
  "Je choisis de croire en moi.",
  "Chaque goutte de sueur me rapproche de mes objectifs.",
  "Je respecte mes limites tout en gardant mes ambitions.",
  "La victoire commence dans ton esprit.",
  "Je suis en train de créer les résultats dont je rêve.",
  "Mes ambitions méritent que je me donne les moyens de réussir.",
  "Je suis fier/fière de moi aujourd'hui, et encore plus de la personne que je deviendrai demain !",
  "Chaque séance me rapproche de mon objectif.",
  "Je donne le meilleur de moi-même, sans me détruire.",
  "Je suis plein(e) de ressources et de potentiel.",
  "La constance fait toute la différence.",
  "Mon engagement envers moi-même est ma plus grande force.",
  "Je mérite ma réussite !",
  "Je ne dois rien prouver à personne, sauf à moi-même.",
  "Mon avenir dépend aussi des choix que je fais aujourd'hui.",
  "Je me relève après chaque difficulté.",
  "Je suis une personne qui agit pour ses rêves.",
  "Je fais de la régularité ma meilleure alliée.",
  "Je suis capable de repousser tes propres barrières.",
  "Je choisis le courage plutôt que les excuses.",
  "Je ne sous-estime jamais le pouvoir de ma volonté.",
  "Mon corps est mon allié, pas mon ennemi.",
  "Les jours sans motivation sont aussi des occasions de progresser.",
  "Chaque effort d'aujourd'hui construit la meilleure version de moi-même.",
  "Je construis ma force au quotidien !",
  "Je progresse, je grandis, je réussis !",
  "Je ne viens pas pour faire semblant, je viens pour progresser.",
  "Chaque séance est une preuve que je prends soin de moi.",
  "Rien n'est impossible avec de la patience !",
  "La seule compétition qui compte est celle contre mes anciennes habitudes.",
  "Je transforme mes difficultés en force.",
  "Mes objectifs méritent mes efforts.",
  "Je peux tomber, douter, ralentir, mais jamais renoncer à mes rêves.",
  "Chaque défi relevé renforce ta confiance.",
  "Je vais aussi loin que ma détermination me porte.",
  "Un jour difficile ne doit pas effacer tous mes efforts.",
  "Je suis prêt(e) à relever le défi du jour !",
  "Je célèbre mes progrès, même les plus petits.",
  "Je suis capable, je suis déterminé(e), je suis persévérant(e).",
  "Je n'ai pas besoin d'être parfait(e), seulement constant(e).",
  "Les résultats se construisent dans la répétition.",
  "Je suis plus fort(e) que mes excuses.",
  "Chaque mouvement me fait avancer !",
  "Aujourd'hui, je fais de mon mieux avec ce que j'ai.",
  "Mon état d'esprit fait ma différence.",
  "Je transforme mon énergie en puissance.",
  "Je termine ce que j'ai commencé !",
  "Je visualise mes résultats et je travaille pour les atteindre.",
  "Je m'accepte aujourd'hui tout en continuant à évoluer.",
  "Mes efforts d'aujourd'hui sont ma fierté de demain.",
  "Je reste engagé(e), même lorsque personne ne regarde.",
  "Mon corps bouge, mon esprit grandit.",
  "Chaque séance compte, même lorsqu'elle semble ordinaire.",
  "La régularité transforme les rêves en résultats.",
  "Aujourd'hui, je choisis de ne pas abandonner.",
  "Ne t'arrête pas parce que c'est difficile, continue parce que ça en vaut la peine.",
  "Je suis mon propre moteur.",
  "Je transforme mes envies en objectifs concrets.",
  "Je ne cherche pas à être meilleur(e) que les autres, mais meilleur(e) qu'hier.",
  "Je prends soin de moi parce que je suis ma priorité.",
  "Je mérite de récolter les fruits de ma persévérance.",
  "Le dépassement de soi commence par une décision.",
  "Je possède déjà en moi les ressources pour avancer.",
  "Chaque répétition compte, chaque effort aussi.",
  "Mon corps mérite du respect, de la patience et de l'amour.",
  "Je garde la tête haute et le regard tourné vers l'avenir.",
  "Rien ne change si rien ne change.",
  "Je choisis de devenir la personne dont je serai fier/fière.",
  "La patience est une force.",
  "Je suis reconnaissant(e) pour chaque capacité que mon corps m'offre !",
  "Chaque nouveau jour est une nouvelle chance.",
  "Je construis mes résultats un jour à la fois.",
  "Mon futur se construit dans mes choix présents.",
  "Je travaille en silence, mes progrès parleront pour moi.",
  "Chaque séance est un investissement pour mon avenir.",
  "Même à 50 % d'énergie, je peux faire un pas en avant.",
  "Ne laisse pas la peur décider de tes capacités.",
  "Tu n'as pas besoin d'aller vite, tu as besoin d'avancer.",
  "Je crois en moi, même lorsque le chemin est difficile.",
  "Mon seul adversaire, c'est la personne que j'étais hier.",
  "Plus fort(e) chaque jour !",
  "Je construis une routine qui me rend fier/fière.",
  "Je suis capable de transformer mes efforts en fierté.",
  "Chaque étape franchie mérite d'être célébrée.",
  "Sors de ta zone de confort, c'est là que la magie commence.",
  "Fais-le pour la personne que tu veux devenir.",
  "Je n'ai pas besoin d'être parfait(e), j'ai besoin d'être présent(e).",
  "Aujourd'hui, je viens chercher ma dose de fierté !",
  "Je ne renonce pas à moi-même.",
  "Ma détermination est plus grande que mes hésitations.",
  "Je suis le résultat de mes efforts et de ma persévérance.",
  "L'énergie que je donne aujourd'hui nourrit mes victoires de demain.",
  "Je transforme mes intentions en actions.",
  "La persévérance est ma force !",
  "Ma progression est ma plus belle récompense.",
  "Je n'ai pas besoin de me punir pour progresser.",
  "Mon corps est fort, mon mental aussi !",
  "Je progresse à mon rythme et c'est suffisant.",
  "Plus tu travailles, plus tu te rapproches de tes rêves.",
  "Une mauvaise journée ne définit pas mon parcours.",
  "Aujourd'hui est une nouvelle occasion de te surpasser.",
  "Aujourd'hui, je fais de mon mieux et j'en suis fier/fière.",
  "Le plus important est de ne pas perdre de vue mon pourquoi.",
  "Chaque séance me rend plus résistant(e).",
  "Crois en toi et avance !",
  "Mes habitudes d'aujourd'hui dessinent mon avenir.",
  "Même sans motivation, je peux compter sur ma discipline.",
  "Ma force commence par la confiance que je m'accorde.",
  "Les petits efforts quotidiens créent de grandes transformations.",
  "Ose faire aujourd'hui ce qui te semblait impossible hier.",
  "La réussite appartient à ceux qui persévèrent.",
  "Mon énergie est ma force."
];

const todayElement = document.getElementById("today");

if (todayElement) {
  todayElement.textContent =
    new Date().toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
}

const newQuoteButton = document.getElementById("newQuote");

if (newQuoteButton) {
  newQuoteButton.addEventListener("click", () => {
    const quote = phrases[
      Math.floor(Math.random() * phrases.length)
    ];

    document.getElementById("quote").textContent = quote;
  });
}



function afficherPage(page) {
  const contenu = {
    accueil: [
      "Bienvenue !",
      "Retrouve ici ton espace sportif."
    ],
    suivi: [
      "Suivi journalier",
      "Ton formulaire quotidien sera disponible ici."
    ],
    calendrier: [
      "Mon évolution",
      "Ton calendrier de progression sera disponible ici."
    ],
    repas: [
      "Mes repas",
      "Ton programme alimentaire du jour sera disponible ici."
    ],
    entrainement: [
      "Mes entraînements",
      "Ta séance sportive du jour sera disponible ici."
    ]
  };

  const element = contenu[page];

  document.querySelector("#page").innerHTML =
    `<h2>${element[0]}</h2><p>${element[1]}</p>`;

  document.querySelectorAll(".bottom-nav button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  document.querySelector("#page").scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    afficherPage(button.dataset.page);
  });
});

// Compteurs provisoires
function modifierCompteur(nom, elementId) {
  const valeur = prompt(
    "Combien de jours sans " + nom + " ?"
  );

  if (valeur === null) return;

  if (!/^\d+$/.test(valeur)) {
    alert("Merci de saisir un nombre entier positif.");
    return;
  }

  document.getElementById(elementId).textContent =
    valeur + (valeur === "1" ? " jour" : " jours");
}

const editAlcoholButton = document.getElementById("editAlcohol");
if (editAlcoholButton) {
  editAlcoholButton.onclick = () =>
    modifierCompteur("alcool", "alcoholDays");
}

const editCigaretteButton = document.getElementById("editCigarette");
if (editCigaretteButton) {
  editCigaretteButton.onclick = () =>
    modifierCompteur("cigarette", "cigaretteDays");
}

// Navigation vers la page d'accueil

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}



// =====================================
// FORMULAIRE DE SUIVI JOURNALIER
// =====================================

const trackingForm = document.getElementById("dailyTrackingForm");

if (trackingForm) {
  const dateInput = document.getElementById("trackingDate");

  // Date du jour au format attendu par le formulaire
  const aujourdHui = new Date();
  const annee = aujourdHui.getFullYear();
  const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
  const jour = String(aujourdHui.getDate()).padStart(2, "0");

  if (dateInput && !dateInput.value) {
    dateInput.value = `${annee}-${mois}-${jour}`;
  }

  // Récupération des valeurs du formulaire
  trackingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const formulaire = new FormData(trackingForm);

const donnees = {
  action: "saveSuivi",
  date: formulaire.get("date"),
      return valeur === null || valeur === "" ? "" : Number(valeur);
    }

    function commentaire(nom) {
      return formulaire.get(nom) || "";
    }

    // Ordre exact des 25 colonnes de Google Sheets
    const donnees = {
      date: formulaire.get("date"),
      valeurs: [
        note("fatigue"),
        commentaire("fatigueComment"),

        note("sleep"),
        commentaire("sleepComment"),

        note("training"),
        commentaire("trainingComment"),

        note("breakfast"),
        commentaire("breakfastComment"),

        note("lunch"),
        commentaire("lunchComment"),

        note("snack"),
        commentaire("snackComment"),

        note("dinner"),
        commentaire("dinnerComment"),

        note("cravings"),
        commentaire("cravingsComment"),

        note("pain"),
        commentaire("painComment"),

        note("mood"),
        commentaire("moodComment"),

        note("motivation"),
        commentaire("motivationComment"),

        formulaire.get("menstruation") === "on",
        formulaire.get("dayColor") || ""
      ]
    };

    console.log("Données préparées pour Google Sheets :", donnees);

    const message = document.getElementById("trackingMessage");
    if (message) {
      message.textContent =
        "Test réussi : les réponses ont été préparées. Elles ne sont pas encore envoyées à Google Sheets.";
    }
  });
}
