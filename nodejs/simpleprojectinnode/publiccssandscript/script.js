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
        //Sends an HTTP POST request to server.js (Route A)
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      // Display the server's reply directly on the page without reloading
      statusText.textContent = result.message;

      if (result.success) {
        contactForm.reset();
      }
    } catch (error) {
      statusText.textContent = "Something went wrong. Please try again.";
    }
  });
}