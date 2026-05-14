// ================= LOADER =================

window.addEventListener("load", () => {

  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 2500);

});

// ================= CUSTOM CURSOR =================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

});

// ================= TYPING EFFECT =================

const text =
  "You are the most beautiful part of my life, Prerna ❤️";

let index = 0;

function typeText() {

  if (index < text.length) {

    document.getElementById("typing").innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 70);
  }
}

typeText();

// ================= MUSIC TOGGLE =================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

  if (!isPlaying) {

    music.play();
    musicBtn.innerHTML = "⏸ Pause";

  } else {

    music.pause();
    musicBtn.innerHTML = "🎵 Music";
  }

  isPlaying = !isPlaying;
});

// ================= LOVE QUOTES =================

const quotes = [

  "Every heartbeat whispers your name, Prerna.",

  "In every universe, I would still choose you.",

  "You are my peace, my happiness, my forever.",

  "Loving you is the most beautiful feeling.",

  "You make ordinary moments magical."

];

document.getElementById("generateQuote")
.addEventListener("click", () => {

  const random =
    quotes[Math.floor(Math.random() * quotes.length)];

  document.getElementById("quote").innerText = random;

});

// ================= LOVE COUNTER =================

const anniversaryDate = new Date("May 17, 2025 00:00:00");

function updateCounter() {

  const now = new Date();

  const diff = now - anniversaryDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (diff / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (diff / (1000 * 60)) % 60
  );

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
}

setInterval(updateCounter, 1000);

// ================= SCROLL REVEAL =================

function reveal() {

  const reveals =
    document.querySelectorAll(".reveal");

  reveals.forEach((element) => {

    const windowHeight = window.innerHeight;

    const revealTop =
      element.getBoundingClientRect().top;

    if (revealTop < windowHeight - 100) {

      element.classList.add("active");
    }

  });
}

window.addEventListener("scroll", reveal);

reveal();

// ================= POPUP =================

const popup = document.getElementById("popup");

window.addEventListener("load", () => {

  setTimeout(() => {

    popup.style.display = "flex";

  }, 4000);

});

document.getElementById("closePopup")
.addEventListener("click", () => {

  popup.style.display = "none";

});

// ================= FLOATING HEARTS =================

function createHeart(x, y) {

  const heart = document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = "❤️";

  heart.style.left = x + "px";
  heart.style.top = y + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}

// Mouse click hearts

document.addEventListener("click", (e) => {

  createHeart(e.clientX, e.clientY);

});

// Button hearts

document.getElementById("heartReleaseBtn")
.addEventListener("click", () => {

  for (let i = 0; i < 20; i++) {

    setTimeout(() => {

      createHeart(
        Math.random() * window.innerWidth,
        window.innerHeight - 50
      );

    }, i * 200);

  }

});

// ================= AUTO FLOATING HEARTS =================

setInterval(() => {

  createHeart(
    Math.random() * window.innerWidth,
    window.innerHeight
  );

}, 1200);

// ================= PARALLAX =================

window.addEventListener("scroll", () => {

  const scrolled = window.scrollY;

  document.querySelector(".hero").style.transform =
    `translateY(${scrolled * 0.2}px)`;

});