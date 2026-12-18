// Configure with the international number only: country code + number, digits only.
// Example format: 55 + area code + mobile number. Do not include +, spaces or punctuation.
const WHATSAPP_NUMBER = "5579998783306";
const DEFAULT_WHATSAPP_MESSAGE = "Olá, Victor! Encontrei seu site e gostaria de saber mais sobre o acompanhamento presencial.";

const whatsappLinks = document.querySelectorAll(".whatsapp-link");
const notice = document.querySelector(".notice");
let noticeTimer;

const header = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".site-header nav a")];
const mobileMenu = document.querySelector("#mobile-navigation");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileMenuClose = document.querySelector(".mobile-menu-close");
const mobileMenuLinks = mobileMenu.querySelectorAll("a");
const contactSection = document.querySelector("#contato");
const observedSections = [...new Set(
  [...navLinks.map((link) => document.querySelector(link.getAttribute("href"))), contactSection]
    .filter(Boolean)
)];
const revealSelectors = [
  ".audience .section-kicker",
  ".audience-title",
  ".audience-option",
  ".about-visual",
  ".about-copy",
  ".method .section-kicker",
  ".method-heading",
  ".principles li",
  ".modalities .section-kicker",
  ".modalities-heading",
  ".modality-card",
  ".testimonials .section-kicker",
  ".testimonials h2",
  ".testimonial-card",
  ".faq .section-kicker",
  ".faq-layout",
  ".final-cta > .eyebrow",
  ".final-cta > h2",
  ".final-cta > p:not(.eyebrow)",
  ".final-cta > .button"
];
const staggerSelectors = new Set([
  ".audience-option",
  ".principles li",
  ".modality-card",
  ".testimonial-card"
]);

const updateHeader = () => {
  if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

  revealSelectors.forEach((selector) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element, index) => {
      element.dataset.reveal = "";
      if (staggerSelectors.has(selector)) {
        element.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 75}ms`);
      }
      revealObserver.observe(element);
    });
  });

  if (document.querySelector("[data-reveal]")) {
    document.documentElement.classList.add("reveal-enabled");
  }
}

mobileMenuToggle.addEventListener("click", () => {
  mobileMenu.showModal();
  mobileMenuToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
  mobileMenuClose.focus();
});

mobileMenuClose.addEventListener("click", () => mobileMenu.close());
mobileMenu.addEventListener("click", (event) => {
  const bounds = mobileMenu.getBoundingClientRect();
  const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right ||
    event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (clickedOutside) mobileMenu.close();
});
mobileMenu.addEventListener("close", () => {
  mobileMenuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
  mobileMenuToggle.focus();
});
mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const target = link.hash ? document.querySelector(link.hash) : null;
    mobileMenu.close();
    if (target) requestAnimationFrame(() => target.focus({ preventScroll: true }));
  });
});

if ("IntersectionObserver" in window && observedSections.length) {
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.target === contactSection && entry.isIntersecting)) {
      navLinks.forEach((link) => link.classList.remove("is-active"));
      return;
    }

    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === `#${visible.target.id}`
      );
    });
  }, { rootMargin: "-25% 0px -55%", threshold: [0.05, 0.25, 0.5] });

  observedSections.forEach((section) => observer.observe(section));
}

function showSetupNotice() {
  if (!notice) return;
  notice.textContent = "O contato pelo WhatsApp será ativado assim que o número de Victor for configurado.";
  notice.hidden = false;
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => { notice.hidden = true; }, 4500);
}

const isConfigured = /^\d{12,13}$/.test(WHATSAPP_NUMBER);
whatsappLinks.forEach((link) => {
  if (isConfigured) {
    const message = link.dataset.message || DEFAULT_WHATSAPP_MESSAGE;
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    link.classList.remove("is-disabled");
  } else {
    link.href = "#contato";
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showSetupNotice();
    });
  }
});
