const card = document.getElementById("card");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttons = document.getElementById("buttons");
const photoFigure = document.getElementById("photoFigure");
const slides = document.getElementById("slides");
const slideQuestion = document.getElementById("slideQuestion");
const slideGif = document.getElementById("slideGif");

let hasConvertedNo = false;

function hideEl(el) {
  if (!el) return;
  el.hidden = true;
  el.classList.add("is-hidden");
  el.style.display = "none";
}

function showEl(el, display = "") {
  if (!el) return;
  el.hidden = false;
  el.classList.remove("is-hidden");
  el.style.display = display;
}

function goToSlide(name) {
  if (!slides) return;
  slides.dataset.active = name;

  if (slideQuestion) slideQuestion.classList.toggle("slide--active", name === "question");
  if (slideGif) slideGif.classList.toggle("slide--active", name === "gif");
}

function openCard() {
  card.classList.add("is-open");
  card.setAttribute("aria-expanded", "true");
}

function closeCard() {
  card.classList.remove("is-open");
  card.setAttribute("aria-expanded", "false");
}

function toggleCard() {
  if (card.classList.contains("is-open")) closeCard();
  else openCard();
}

function showYes() {
  // Move to the "third slide" (gif) after selecting Yes.
  goToSlide("gif");
}

function convertNoToYes() {
  if (hasConvertedNo) return;
  hasConvertedNo = true;

  noBtn.textContent = "Yes";
  noBtn.classList.remove("btn--no");
  noBtn.classList.add("btn--yes");

  // Remove any old click handlers by cloning the node.
  const replacement = noBtn.cloneNode(true);
  noBtn.replaceWith(replacement);

  replacement.addEventListener("click", (e) => {
    e.stopPropagation();
    showYes();
  });
}

card.addEventListener("click", () => {
  toggleCard();
});

card.addEventListener("keydown", (e) => {
  // Make the div behave like a button for keyboard users.
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleCard();
  }
});

yesBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // don't close the card when clicking inside
  openCard();
  showYes();
});

noBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  openCard();
  convertNoToYes();
});

