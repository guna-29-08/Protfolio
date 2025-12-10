document.addEventListener("DOMContentLoaded", () => {
  // --- Scroll Animations (Intersection Observer) ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  const fadeElements = document.querySelectorAll(".fade-in-up, .fade-in-left");
  fadeElements.forEach((el) => observer.observe(el));

  // --- Active Link Switching on Scroll ---
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

  // --- Smooth Scrolling for Anchors ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  // --- Mobile Menu Toggle ---
  /* Note: Add 'show' class to .nav-links in CSS for this to work perfectly on mobile if expanded logic added layout changes, 
       but currently relying on CSS media query hidden. Adding simple toggle listener just in case. */
  // Placeholder - user might want to add valid hamburger menu logic later.

  // --- EmailJS Contact Form Integration ---
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("submit-btn");
  const statusMsg = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      // Set Loading State
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = "Sending...";
      submitBtn.disabled = true;

      // Prepare params
      // NOTE: Ensure your EmailJS template has variables matching these keys: from_name, reply_to, message
      const templateParams = {
        from_name: document.getElementById("name").value,
        reply_to: document.getElementById("email").value,
        message: document.getElementById("message").value,
      };

      // Send Email
      // REPLACE 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with actual values
      emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams).then(
        function () {
          statusMsg.textContent = "Message sent successfully!";
          statusMsg.style.color = "#4ade80"; // Green
          contactForm.reset();
          submitBtn.innerHTML = originalBtnText;
          submitBtn.disabled = false;

          setTimeout(() => {
            statusMsg.textContent = "";
          }, 5000);
        },
        function (error) {
          console.error("FAILED...", error);
          statusMsg.textContent = "Failed to send message. Please try again.";
          statusMsg.style.color = "#f87171"; // Red
          submitBtn.innerHTML = originalBtnText;
          submitBtn.disabled = false;
        }
      );
    });
  }
});
