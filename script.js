
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const progress = document.getElementById("readingProgress");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after selecting a section
document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Reading progress indicator
window.addEventListener("scroll", () => {
    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progress.style.width = percentage + "%";
});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
