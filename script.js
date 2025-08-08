// Scroll Animation for Sections
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");

    const revealSection = () => {
        const triggerBottom = window.innerHeight * 0.85;
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < triggerBottom) {
                section.classList.add("visible");
            }
        });
    };

    window.addEventListener("scroll", revealSection);
    revealSection(); // Run on load
});

// Select all sections on the page
const sections = document.querySelectorAll("section");

// Create an IntersectionObserver
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Check if the section is in the viewport
        if (entry.isIntersecting) {
            entry.target.classList.add("visible"); // Add the animation class
            observer.unobserve(entry.target); // Stop observing once visible
        }
    });
}, {
    threshold: 0.2 // Trigger when 20% of the section is visible
});

// Observe each section
sections.forEach(section => {
    observer.observe(section);
});

// Scroll Animation for Sections
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");

    const revealSection = () => {
        const triggerBottom = window.innerHeight * 0.85;
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < triggerBottom) {
                section.classList.add("visible");
            }
        });
    };

    window.addEventListener("scroll", revealSection);
    revealSection();
});

// Dark Mode Toggle
document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.createElement("button");
    toggleBtn.innerText = "🌙";
    toggleBtn.classList.add("dark-mode-toggle");
    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        toggleBtn.innerText = document.body.classList.contains("dark") ? "☀️" : "🌙";
    });
});

// Scroll Up & Down Buttons
document.addEventListener("DOMContentLoaded", () => {
    const upBtn = document.createElement("button");
    const downBtn = document.createElement("button");

    upBtn.innerHTML = "⬆";
    downBtn.innerHTML = "⬇";

    upBtn.classList.add("scroll-btn", "scroll-up");
    downBtn.classList.add("scroll-btn", "scroll-down");

    document.body.appendChild(upBtn);
    document.body.appendChild(downBtn);

    upBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    downBtn.addEventListener("click", () => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    });
});

