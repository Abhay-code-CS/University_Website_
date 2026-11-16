// Mobile navigation toggle
const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => navigation.classList.toggle("show"));
}

// Front-end contact form demonstration
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    document.querySelector("#formStatus").textContent =
      "Thank you! Your demo form has been submitted successfully.";
    contactForm.reset();
  });
}
