const area = document.getElementById("buttonArea");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const hint = document.getElementById("hint");
const success = document.getElementById("success");

const messages = [
  "Hehe, nice try! 😜",
  "Nope, not letting you choose that! 🙈",
  "That button is a little shy…",
  "Are you sure? Give it another thought! 💗",
  "You’re making this difficult! 😂"
];
let attempts = 0;

function moveNoButton() {
  // Switch to a fixed position so it can dodge the pointer without affecting layout.
  const rect = noButton.getBoundingClientRect();
  const margin = 12;
  const maxX = Math.max(margin, window.innerWidth - rect.width - margin);
  const maxY = Math.max(margin, window.innerHeight - rect.height - margin);

  let x = margin + Math.random() * (maxX - margin);
  let y = margin + Math.random() * (maxY - margin);

  // Keep it away from the Yes button when possible.
  const yesRect = yesButton.getBoundingClientRect();
  for (let i = 0; i < 12; i++) {
    const overlapsYes = x < yesRect.right + 18 && x + rect.width > yesRect.left - 18 &&
                        y < yesRect.bottom + 18 && y + rect.height > yesRect.top - 18;
    if (!overlapsYes) break;
    x = margin + Math.random() * (maxX - margin);
    y = margin + Math.random() * (maxY - margin);
  }

  noButton.style.position = "fixed";
  noButton.style.left = `${x}px`;
  noButton.style.top = `${y}px`;
  noButton.style.zIndex = "5";
  hint.textContent = messages[attempts % messages.length];
  attempts++;
}

// Mouse users: dodge as they approach. Touch users: dodge on tap.
noButton.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") moveNoButton();
});
noButton.addEventListener("click", (event) => {
  event.preventDefault();
  moveNoButton();
});
noButton.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
}, { passive: false });

yesButton.addEventListener("click", () => {
  area.classList.add("hidden");
  hint.classList.add("hidden");
  success.classList.remove("hidden");
  document.querySelector(".message").classList.add("hidden");
  document.querySelector(".eyebrow").classList.add("hidden");
  document.querySelector("h1").classList.add("hidden");
  document.querySelector(".heart").classList.add("hidden");
  document.querySelector(".sparkles").classList.add("hidden");
  document.querySelector("footer").textContent = "Best. Answer. Ever. 💗";
  document.querySelector(".card").classList.add("celebrating");
});

window.addEventListener("resize", () => {
  // Keep the dodging button within the visible screen after rotation/resizing.
  if (noButton.style.position === "fixed") {
    const r = noButton.getBoundingClientRect();
    const x = Math.min(Math.max(12, r.left), window.innerWidth - r.width - 12);
    const y = Math.min(Math.max(12, r.top), window.innerHeight - r.height - 12);
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
  }
});
