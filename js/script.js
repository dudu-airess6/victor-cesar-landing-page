// Configure with the international number only: country code + number, digits only.
// Example format: 55 + area code + mobile number. Do not include +, spaces or punctuation.
const WHATSAPP_NUMBER = "WHATSAPP_NUMBER_TO_REPLACE";
const WHATSAPP_MESSAGE = "Olá, Victor! Encontrei seu site e gostaria de saber mais sobre o acompanhamento presencial, disponibilidade e valores.";

const whatsappLinks = document.querySelectorAll(".whatsapp-link");
const notice = document.querySelector(".notice");
let noticeTimer;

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
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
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
