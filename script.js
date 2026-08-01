document.addEventListener("DOMContentLoaded", () => {
  // 1. Smooth Scrolling for Navigation
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // 2. Animate Skill Progress Bars on Scroll
  const progressBars = document.querySelectorAll('.bar-fill');
  const animateBars = () => {
    progressBars.forEach(bar => {
      const rect = bar.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom >= 0) {
        bar.style.transition = "width 1.2s ease-out";
      }
    });
  };

  window.addEventListener('scroll', animateBars);
  document.addEventListener("DOMContentLoaded", () => {

  // ... your other script code (like smooth scroll) ...

  // ==========================================================================
  // PASTE FORM HANDLING CODE HERE
  // ==========================================================================
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      alert(`Thank you, ${name}! Your message has been sent.`);
      contactForm.reset();
    });
  }

});
});