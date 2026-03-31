document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Typewriter Effect
    const textElement = document.getElementById("typewriter");
    const phrases = ["Cognitive Stack", "Digital Future", "Tech Career"];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            textElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(type, 2000); // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(type, 500); // Pause before new word
        } else {
            setTimeout(type, isDeleting ? 100 : 200);
        }
    }
    type();

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 3. 3D Tilt Card Engine (Vanilla JS - High Performance)
    const cards = document.querySelectorAll(".glass-card");

    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Rotate values (Max 15deg)
            const rotateX = ((y - centerY) / centerY) * -15; 
            const rotateY = ((x - centerX) / centerX) * 15;

            // Glare position
            const glareX = (x / rect.width) * 100;
            const glareY = (y / rect.height) * 100;

            // Apply styles via CSS Variables
            card.style.setProperty("--rx", `${rotateX}deg`);
            card.style.setProperty("--ry", `${rotateY}deg`);
            card.style.setProperty("--gx", `${glareX}%`);
            card.style.setProperty("--gy", `${glareY}%`);
        });

        // Reset on mouse leave
        card.addEventListener("mouseleave", () => {
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
            card.style.setProperty("--gx", "50%");
            card.style.setProperty("--gy", "50%");
        });
    });
});