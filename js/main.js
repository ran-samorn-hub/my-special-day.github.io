/* ============================================================
   ពិធីមង្គលការ — countdown · nav · reveal
   ============================================================ */

// ---- Khmer digit conversion --------------------------------
const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];
function toKhmerDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => KHMER_DIGITS[Number(d)]);
}

// ---- Countdown ---------------------------------------------
// Set the wedding date/time here (local time).
const WEDDING_DATE = new Date("2027-01-16T05:30:00");

const elDays = document.getElementById("cd-days");
const elHours = document.getElementById("cd-hours");
const elMins = document.getElementById("cd-mins");
const elSecs = document.getElementById("cd-secs");

function pad(n) {
  return String(n).padStart(2, "0");
}

function tick() {
  const now = new Date();
  let diff = WEDDING_DATE - now;

  if (diff <= 0) {
    elDays.textContent = toKhmerDigits("00");
    elHours.textContent = toKhmerDigits("00");
    elMins.textContent = toKhmerDigits("00");
    elSecs.textContent = toKhmerDigits("00");
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor(diff / 1000) % 60;

  elDays.textContent = toKhmerDigits(pad(days));
  elHours.textContent = toKhmerDigits(pad(hours));
  elMins.textContent = toKhmerDigits(pad(mins));
  elSecs.textContent = toKhmerDigits(pad(secs));
}

tick();
setInterval(tick, 1000);

// ---- Mobile nav ---------------------------------------------
const navToggle = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// Close the menu after choosing a link (mobile)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ---- Reveal-on-scroll ---------------------------------------
const revealEls = document.querySelectorAll(
  ".section__head, .countdown__item, .timeline__item, .schedule__item, .mirror, .venue"
);
revealEls.forEach((el) => el.classList.add("reveal"));


const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => io.observe(el));
document.documentElement.style.colorScheme = 'light';


// ---- Background music ---------------------------------------
const player = new Audio("assets/music/love-song.mp3");
player.loop = true;
player.volume = 0.4;
let hasStarted = false;

function startAudio() {
  if (hasStarted) return;
  player.play().then(() => {
    hasStarted = true;
    window.removeEventListener("scroll", startAudio);
    window.removeEventListener("wheel", startAudio);
    document.removeEventListener("click", startAudio);
    document.removeEventListener("touchstart", startAudio);
    document.removeEventListener("touchmove", startAudio);
    document.removeEventListener("keydown", startAudio);
  }).catch(() => {
    // Still blocked until a qualifying interaction happens
  });
}



// window.addEventListener("load", () => {
startAudio();
player.play().then(() => {
  hasStarted = true;
}).catch(() => {
  document.addEventListener("scroll", startAudio, { passive: true });
  document.addEventListener("wheel", startAudio, { passive: true });
  document.addEventListener("click", startAudio);
  document.addEventListener("touchstart", startAudio, { passive: true });
  document.addEventListener("keydown", startAudio);
  document.addEventListener("touchmove", startAudio);
});
// });

// // Try autoplay; if the browser blocks it, start on first user interaction
// window.addEventListener("load", () => {
//   player.play().catch(() => {
//     const unlock = () => {
//       player.play().then(() => {
//         document.removeEventListener("pointerdown", unlock);
//         document.removeEventListener("keydown", unlock);
//         document.removeEventListener("mousedown", unlock);
//         document.removeEventListener("mousemove", unlock);
//       }).catch(() => { });
//     };

//     document.addEventListener("pointerdown", unlock);
//     document.addEventListener("keydown", unlock);
//     document.addEventListener("mousedown", unlock);
//     document.addEventListener("mousemove", unlock);
//   });
// });

