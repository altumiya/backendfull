const contactForm = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      park: document.getElementById("park").value,
      message: document.getElementById("message").value,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      statusText.textContent = result.message;

      if (result.success) {
        contactForm.reset();
      }
    } catch (error) {
      statusText.textContent = "Something went wrong. Please try again.";
    }
  });
}