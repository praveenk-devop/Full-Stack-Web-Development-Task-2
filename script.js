const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const status = document.getElementById("formStatus");

        if (!name || !email || !message) {
            status.style.color = "red";
            status.textContent = "Please fill in all fields.";
            return;
        }

        status.style.color = "green";
        status.textContent = "Form validated successfully!";
        form.reset();
    });
}