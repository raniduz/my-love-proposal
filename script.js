/* =========================
   ROMANTIC PROPOSAL WEBSITE
========================= */

const intro = document.getElementById("intro");
const story = document.getElementById("story");
const proposal = document.getElementById("proposal");
const success = document.getElementById("success");

const startBtn = document.getElementById("startBtn");
const proposalBtn = document.getElementById("proposalBtn");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

const particles = document.getElementById("particles");
const confetti = document.getElementById("confetti");

const noMessage = document.getElementById("noMessage");

let musicPlaying = false;


/* =========================
   FLOATING HEARTS
========================= */

function createParticle() {
  const particle = document.createElement("div");

  particle.classList.add("particle");

  const hearts = ["♡", "♥", "💕", "💗", "✨"];
  particle.textContent =
    hearts[Math.floor(Math.random() * hearts.length)];

  particle.style.left = Math.random() * 100 + "vw";

  particle.style.fontSize =
    Math.random() * 18 + 14 + "px";

  particle.style.setProperty(
    "--drift",
    Math.random() * 200 - 100 + "px"
  );

  particle.style.animationDuration =
    Math.random() * 5 + 6 + "s";

  particles.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 12000);
}

setInterval(createParticle, 600);


/* =========================
   START BUTTON
========================= */

startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");

  story.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


/* =========================
   REVEAL ANIMATION
========================= */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight - 100) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);


/* =========================
   PROPOSAL BUTTON
========================= */

proposalBtn.addEventListener("click", () => {
  story.classList.add("hidden");

  proposal.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


/* =========================
   NO BUTTON RUNS AWAY 😅
========================= */

const noMessages = [
  "Are you sure? 🥺",
  "Think again 😭",
  "Please don't say no 🥹❤️",
  "The YES button is right there 😌💕",
  "Try again 😜"
];

let noCount = 0;

function moveNoButton() {
  const x = Math.random() * 250 - 125;
  const y = Math.random() * 120 - 60;

  noBtn.style.transform =
    `translate(${x}px, ${y}px)`;

  noMessage.textContent =
    noMessages[noCount % noMessages.length];

  noCount++;
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("click", moveNoButton);

noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
});


/* =========================
   YES BUTTON ❤️
========================= */

yesBtn.addEventListener("click", () => {
  proposal.classList.add("hidden");

  success.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  createConfetti();

  for (let i = 0; i < 30; i++) {
    setTimeout(createParticle, i * 80);
  }
});


/* =========================
   CONFETTI
========================= */

function createConfetti() {
  const symbols = [
    "❤️",
    "💕",
    "💖",
    "✨",
    "🌸",
    "💗"
  ];

  for (let i = 0; i < 120; i++) {
    const piece = document.createElement("div");

    piece.classList.add("confetti-piece");

    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.left =
      Math.random() * 100 + "vw";

    piece.style.fontSize =
      Math.random() * 18 + 12 + "px";

    piece.style.animationDuration =
      Math.random() * 3 + 3 + "s";

    confetti.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 7000);
  }
}


/* =========================
   MUSIC BUTTON
========================= */

musicBtn.addEventListener("click", () => {

  if (!musicPlaying) {
    music.play();
    musicBtn.textContent = "🔊";
    musicPlaying = true;

  } else {
    music.pause();
    musicBtn.textContent = "🎵";
    musicPlaying = false;
  }

});


/* =========================
   INITIAL
========================= */

