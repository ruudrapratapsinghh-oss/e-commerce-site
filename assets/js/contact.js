
document.addEventListener("DOMContentLoaded", function () {

    /* ===============================
       THEME MANAGEMENT
    =============================== */

    const toggleBtn = document.getElementById("theme-toggle");
    const body = document.body;

    // Load saved theme OR system preference
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
        body.classList.toggle("dark-mode", savedTheme === "dark");
    } else {
        // Detect system preference
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            body.classList.add("dark-mode");
        }
    }

    // Toggle Theme
    if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            body.classList.toggle("dark-mode");

            const currentTheme = body.classList.contains("dark-mode") ? "dark" : "light";
            localStorage.setItem("theme", currentTheme);
        });
    }

    /* ===============================
       CONTACT FORM HANDLING
    =============================== */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const formData = {
                fullName: document.getElementById("fullName").value.trim(),
                email: document.getElementById("email").value.trim(),
                phone: document.getElementById("phone").value.trim(),
                subject: document.getElementById("subject").value.trim(),
                orderId: document.getElementById("orderId").value.trim(),
                orderDate: document.getElementById("orderDate").value,
                message: document.getElementById("message").value.trim(),
                submittedAt: new Date().toISOString()
            };

            console.log("Form Submitted:", formData);

            // Professional success message
            alert(
                `Thank you, ${formData.fullName}!\n\n` +
                `Your message has been successfully sent.\n\n` +
                `Our support team will contact you within 24–48 hours at:\n${formData.email}`
            );

            contactForm.reset();
        });
    }

});