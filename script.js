const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function closeMenu() {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav?.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

primaryNav?.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const quoteForm = document.querySelector("#quote-form");
const formFeedback = document.querySelector("#form-feedback");

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!(quoteForm instanceof HTMLFormElement) || !quoteForm.reportValidity()) return;

  const fields = new FormData(quoteForm);
  const details = [
    "Hello CosmoPests, I would like to request a quotation.",
    "",
    `Name: ${fields.get("name")}`,
    `Phone: ${fields.get("phone")}`,
    `Email: ${fields.get("email") || "Not provided"}`,
    `Service required: ${fields.get("service")}`,
    `Message: ${fields.get("message")}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/254738038788?text=${encodeURIComponent(details)}`;
  if (formFeedback) {
    formFeedback.textContent = "Your enquiry is ready in WhatsApp. Review it there and send it to our team.";
  }
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// FLOATING SERVICE REQUEST CTA

const floatingCTA = document.querySelector("#floating-service-cta");
const floatingClose = document.querySelector("#floating-service-close");

if (floatingCTA) {
  let dismissed = false;

  function updateFloatingCTA() {
    const shouldShow = window.scrollY > 450 && !dismissed;
    floatingCTA.classList.toggle("is-visible", shouldShow);
  }

  window.addEventListener("scroll", updateFloatingCTA, {
    passive: true
  });

  floatingClose?.addEventListener("click", () => {
    dismissed = true;
    floatingCTA.classList.remove("is-visible");
  });

  updateFloatingCTA();
}