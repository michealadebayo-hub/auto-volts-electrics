const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const revealTargets = document.querySelectorAll(
  ".service-card, .area-card, .process-grid article, .check-grid article, .testimonials article, .faq-item, .contact-form"
);

revealTargets.forEach((element) => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealTargets.forEach((element) => {
  revealObserver.observe(element);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !service || !message) {
    formMessage.textContent = "Please complete every field so the enquiry looks realistic in the demo.";
    formMessage.style.color = "#ff7b72";
    return;
  }

  formMessage.textContent =
    "Thanks, " +
    name +
    ". Your demo enquiry for " +
    service +
    " has been captured and is ready for a real booking workflow later.";
  formMessage.style.color = "#5eead4";
  form.reset();
});
