
// Typing animation
const roles = [
    "Computer Science Student",
    "Python Developer",
    "AI & ML Enthusiast"
];

const typingElement = document.getElementById("typing");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    typingElement.textContent = currentRole.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// =================================
// MOBILE NAVIGATION
// =================================

const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");

// Toggle mobile menu
menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.classList.toggle("active");

    navbar.classList.toggle("show", isOpen);

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu after clicking a navigation link
navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        menuBtn.classList.remove("active");
        navbar.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
    });
});


// Footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll(
    "section[id]"
);

const navLinks = document.querySelectorAll(
    ".navbar a[href^='#']"
);

const observerOptions = {
    root: null,
    rootMargin: "-30% 0px -60% 0px",
    threshold: 0
};

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        `#${currentId}`
                    ) {
                        link.classList.add("active");
                    }

                });

            }

        });

    },
    observerOptions
);

sections.forEach(section => {
    sectionObserver.observe(section);
});


// ACTIVE NAVIGATION ON CLICK

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});
document.getElementById("year").textContent =
    new Date().getFullYear();
    // =================================
// DARK / LIGHT THEME TOGGLE
// =================================

const themeBtn = document.getElementById("theme-btn");
const themeIcon = themeBtn.querySelector("i");

// Apply saved theme when the page loads
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeIcon.classList.replace("fa-moon", "fa-sun");
    themeBtn.setAttribute("aria-label", "Switch to dark theme");
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    if (isLight) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("portfolio-theme", "light");
        themeBtn.setAttribute("aria-label", "Switch to dark theme");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("portfolio-theme", "dark");
        themeBtn.setAttribute("aria-label", "Switch to light theme");
    }

});

/* =================================
   EMAILJS CONTACT FORM
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");

    if (!contactForm) return;

    const sendButton = document.getElementById("send-message-btn");
    const formStatus = document.getElementById("form-status");
    const buttonText = sendButton.querySelector("span");
    const buttonIcon = sendButton.querySelector("i");

    // Initialize EmailJS
    emailjs.init({
        publicKey: "CH9NXnHTsPE7my8nr"
    });

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        sendButton.disabled = true;
        buttonText.textContent = "Sending...";
        buttonIcon.className = "fa-solid fa-spinner fa-spin";

        formStatus.textContent = "";
        formStatus.className = "form-status";

        emailjs.sendForm(
            "service_ph4xa4d",
            "template_0guuz1s",
            contactForm
        )

        .then(function () {

            formStatus.textContent =
                "Your message has been sent successfully! Thank you for reaching out.";

            formStatus.className = "form-status success";

            contactForm.reset();
            setTimeout(() => {
                closeContactModal();
                formStatus.textContent = "";
            }, 1800);

        })

        .catch(function (error) {

            console.error("EmailJS Error:", error);

            formStatus.textContent =
                "Unable to send your message. Please try again.";

            formStatus.className = "form-status error";

        })

        .finally(function () {

            sendButton.disabled = false;
            buttonText.textContent = "Send Message";
            buttonIcon.className = "fa-solid fa-paper-plane";

        });

    });

});

/* =================================
   CONTACT MODAL CONTROLS
================================= */

const contactModal = document.getElementById("contact-modal");
const openModalBtn = document.getElementById("open-contact-modal");
const closeModalBtn = document.getElementById("close-contact-modal");

function openContactModal() {
    contactModal.classList.add("active");
    contactModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    document.getElementById("contact-name").focus();
}

function closeContactModal() {
    contactModal.classList.remove("active");
    contactModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    openModalBtn.focus();
}

openModalBtn.addEventListener("click", openContactModal);

closeModalBtn.addEventListener("click", closeContactModal);

// Close when clicking outside the popup
contactModal.addEventListener("click", function (event) {
    if (event.target === contactModal) {
        closeContactModal();
    }
});

// Close with Escape key
document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        contactModal.classList.contains("active")
    ) {
        closeContactModal();
    }
});
const socialEmailBtn =
    document.getElementById("open-contact-modal-social");

if (socialEmailBtn) {
    socialEmailBtn.addEventListener("click", openContactModal);
}