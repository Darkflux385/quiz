const questions = [
  {
    question: "Que j'aime le plus ? ?",
    reponses: ["Coder", "Parler avec mes potes", ],
    bonne: 0,
    explication: "Coder, c'est ma passion je rève de faire une application ou un site web"
  },
  {
    question: "Quel langage sert à mettre en forme une page (couleurs, polices…) ?",
    reponses: ["SQL", "CSS", "PHP", "Python"],
    bonne: 1,
    explication: "CSS signifie Cascading Style Sheets."
  },
  {
    question: "Quel langage rend une page web interactive dans le navigateur ?",
    reponses: ["JavaScript", "Java", "C++", "Bash"],
    bonne: 0,
    explication: "JavaScript s’exécute dans le navigateur. Java est un autre langage."
  },
  {
    question: "React est une bibliothèque créée par…",
    reponses: ["Google", "Microsoft", "Meta (Facebook)", "Apple"],
    bonne: 2,
    explication: "React a été lancé par Facebook en 2013."
  },
  {
    question: "Comment appelle-t-on les briques réutilisables d’une appli React ?",
    reponses: ["Des modules CSS", "Des composants", "Des balises", "Des cookies"],
    bonne: 1,
    explication: "Un composant = un morceau d’interface réutilisable."
  },
  {
    question: "Quelle balise HTML crée un lien cliquable ?",
    reponses: ["<link>", "<url>", "<a>", "<href>"],
    bonne: 2,
    explication: "La balise <a> avec l’attribut href."
  },
  {
    question: "Que veut dire « responsive » pour un site ?",
    reponses: ["Il répond très vite", "Il s’adapte à toutes les tailles d’écran", "Il est protégé par mot de passe", "Il fonctionne hors ligne"],
    bonne: 1,
    explication: "Le site s’adapte au téléphone, à la tablette et à l’ordinateur."
  }
];

const elProgression = document.getElementById("progression");
const elBarre = document.getElementById("barre");
const elQuestion = document.getElementById("question");
const elReponses = document.getElementById("reponses");
const elExplication = document.getElementById("explication");
const btnSuivant = document.getElementById("suivant");
const btnRejouer = document.getElementById("rejouer");
const ecranQuestion = document.getElementById("ecran-question");
const ecranFinal = document.getElementById("ecran-final");
const elScore = document.getElementById("score");
const elMessage = document.getElementById("message");

let index = 0;
let score = 0;

function afficherQuestion() {
  const q = questions[index];
  elProgression.textContent = "Question " + (index + 1) + " sur " + questions.length;
  elBarre.style.width = (index / questions.length) * 100 + "%";
  elQuestion.textContent = q.question;
  elExplication.textContent = "";
  btnSuivant.hidden = true;
  elReponses.innerHTML = "";

  q.reponses.forEach(function (texte, i) {
    const bouton = document.createElement("button");
    bouton.className = "reponse";
    bouton.textContent = texte;
    bouton.addEventListener("click", function () { repondre(i); });
    elReponses.appendChild(bouton);
  });
}

function repondre(choix) {
  const q = questions[index];
  const boutons = elReponses.querySelectorAll(".reponse");

  boutons.forEach(function (b, i) {
    b.disabled = true;
    if (i === q.bonne) b.classList.add("juste");
    else if (i === choix) b.classList.add("faux");
  });

  if (choix === q.bonne) {
    score++;
    elExplication.textContent = "Bonne réponse ! " + q.explication;
  } else {
    elExplication.textContent = "Raté. " + q.explication;
  }

  btnSuivant.textContent = index === questions.length - 1 ? "Voir mon score" : "Question suivante";
  btnSuivant.hidden = false;
  btnSuivant.focus();
}

function afficherFin() {
  ecranQuestion.hidden = true;
  ecranFinal.hidden = false;
  elScore.textContent = score + " / " + questions.length;

  const ratio = score / questions.length;
  if (ratio === 1) elMessage.textContent = "Sans faute, bravo !";
  else if (ratio >= 0.6) elMessage.textContent = "Bien joué, tu maîtrises les bases.";
  else elMessage.textContent = "Pas mal pour un début, retente ta chance !";
}

btnSuivant.addEventListener("click", function () {
  index++;
  if (index < questions.length) afficherQuestion();
  else afficherFin();
});

btnRejouer.addEventListener("click", function () {
  index = 0;
  score = 0;
  ecranFinal.hidden = true;
  ecranQuestion.hidden = false;
  afficherQuestion();
});

afficherQuestion();
