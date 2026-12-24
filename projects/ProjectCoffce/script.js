// Change this to the shop's real email address (also update it in Coffe.html).
const SHOP_EMAIL = "hello@example.com";

document.documentElement.classList.add("js");

/* Mobile menu */
const openButton = document.querySelector("#menu-open-button");
const closeButton = document.querySelector("#menu-close-button");
const navMenu = document.querySelector("#nav-menu");
const phone = window.matchMedia("(max-width: 900px)");
const outsideNav = document.querySelectorAll("main, footer, .skip-link, .nav-logo");

function setMenu(open) {
  document.body.classList.toggle("show-mobile-menu", open);
  openButton.setAttribute("aria-expanded", String(open));
  // Keep keyboard and screen-reader focus inside the open menu
  outsideNav.forEach((el) => (el.inert = open));
}

openButton.addEventListener("click", () => {
  setMenu(true);
  closeButton.focus();
});
closeButton.addEventListener("click", () => {
  setMenu(false);
  openButton.focus();
});
navMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("click", (event) => {
  const open = document.body.classList.contains("show-mobile-menu");
  if (open && !navMenu.contains(event.target) && !openButton.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("show-mobile-menu")) closeButton.click();
});
phone.addEventListener("change", () => setMenu(false));

/* Header shadow and current section in the menu */
const header = document.querySelector(".site-header");
const links = [...document.querySelectorAll(".nav-link")];
const sections = links.map((link) => document.querySelector(link.hash));

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);
  const line = window.innerHeight * 0.4;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  });
  if (atEnd) current = sections.length - 1;
  links.forEach((link, i) => link.setAttribute("aria-current", String(i === current)));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Menu filters */
const filters = document.querySelector(".filters");
filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  document.querySelectorAll(".menu-card").forEach((card) => {
    card.hidden = button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter;
  });
});

/* Gallery preview */
const lightbox = document.querySelector(".lightbox");
document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = lightbox.querySelector("img");
    image.src = item.querySelector("img").src;
    image.alt = item.dataset.caption;
    lightbox.querySelector("figcaption").textContent = item.dataset.caption;
    lightbox.showModal();
  });
});
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.closest(".lightbox-close")) lightbox.close();
});

/* Contact form: opens the visitor's email app with the message filled in */
const form = document.querySelector("#contact-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = form.querySelector(".form-status");
  const data = new FormData(form);
  const [name, email, message] = ["name", "email", "message"].map((key) => data.get(key).trim());
  if (!name || !message) {
    status.textContent = "Please enter your name and a message.";
    return;
  }
  const subject = encodeURIComponent(`Message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  window.location.href = `mailto:${SHOP_EMAIL}?subject=${subject}&body=${body}`;
  status.textContent = `Your email app should open. Press send there to finish. If nothing opens, email ${SHOP_EMAIL}.`;
});

document.querySelector("#year").textContent = new Date().getFullYear();
