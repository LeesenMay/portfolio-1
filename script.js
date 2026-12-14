
// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile menu after selecting a link
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Luxury scroll animations
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll(
        "section:not(.hero) h2, .service-card, form, #about p"
    ).forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}

// Navigation shadow when scrolling
window.addEventListener("scroll", () => {
    document.querySelector("header").style.boxShadow =
        window.scrollY > 50
        ? "0 5px 30px rgba(212, 175, 55, 0.12)"
        : "none";
});

// Demonstration form: do not collect real customer data
document.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    window.location.href = "thank-you.html";
});
