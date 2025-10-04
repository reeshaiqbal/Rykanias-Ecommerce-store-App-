document.addEventListener("DOMContentLoaded", () => {
  // Sticky navbar
  const navbar = document.querySelector(".navbar");
  const sticky = navbar.offsetTop;


  // Contact Form Submission
  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // prevent actual form submission

      // Get form values
      const name = contactForm.querySelector("input[type='text']").value.trim();
      const email = contactForm.querySelector("input[type='email']").value.trim();
      const message = contactForm.querySelector("textarea").value.trim();

      // Basic validation (extra layer, already handled by `required`)
      if (name && email && message) {
        // Simulate form processing
        alert("Thank you, " + name + "! Your message has been sent successfully.");
        
        // Optionally, you could display a custom message instead of alert
        // Example:
        // const msg = document.createElement("p");
        // msg.textContent = "Message sent successfully!";
        // msg.style.color = "green";
        // contactForm.appendChild(msg);

        // Reset form
        contactForm.reset();
      } else {
        alert("Please fill out all fields.");
      }
    });
  }
});
