document.documentElement.classList.add("js");

const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });
}

const revealItems = document.querySelectorAll("[data-reveal]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("[data-contact-form]");
const status = document.querySelector("[data-form-status]");
const interestSelect = document.querySelector("#interest");

if (interestSelect && new URLSearchParams(window.location.search).get("interest") === "demo") {
  interestSelect.value = "Request a demo";
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const values = new FormData(contactForm);
    const name = String(values.get("name") ?? "").trim();
    const company = String(values.get("company") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const interest = String(values.get("interest") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Website enquiry: ${interest}`);
    const body = encodeURIComponent([
      `Name: ${name}`,
      `Company: ${company || "Not provided"}`,
      `Email: ${email}`,
      `Interested in: ${interest}`,
      "",
      message || "No additional message provided.",
    ].join("\n"));

    if (status) status.textContent = "Opening your email app with the enquiry details…";
    window.location.href = `mailto:business@identitycontactcenter.com?subject=${subject}&body=${body}`;
  });
}
