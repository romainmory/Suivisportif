
const phrases = [
  "La discipline est le pont entre tes objectifs et tes résultats.",
  "Chaque effort compte, même les plus petits.",
  "Ne cherche pas la perfection, cherche la progression.",
  "Ton seul véritable adversaire est celui que tu étais hier.",
  "Les grandes transformations commencent par de petites habitudes.",
  "Continue. Ton futur toi te remerciera."
];

document.getElementById("today").textContent =
  new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

document.getElementById("newQuote").addEventListener("click", () => {
  const quote = phrases[
    Math.floor(Math.random() * phrases.length)
  ];

  document.getElementById("quote").textContent = quote;
});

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

document.getElementById("editAlcohol").onclick = () =>
  modifierCompteur("alcool", "alcoholDays");

document.getElementById("editCigarette").onclick = () =>
  modifierCompteur("cigarette", "cigaretteDays");

// Navigation vers la page d'accueil

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}
