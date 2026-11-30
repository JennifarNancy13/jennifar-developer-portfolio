/* ==========================================
   JENNIFAR NANCY - PORTFOLIO
   Responsive Navigation + Animations
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. MOBILE MENU
    // ======================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navigationItems = document.querySelectorAll(".nav-links a");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            document.body.classList.toggle("menu-open", isOpen);

        });

        // Close menu after clicking a navigation link

        navigationItems.forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                document.body.classList.remove("menu-open");

            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", event => {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("show");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                document.body.classList.remove("menu-open");

            }

        });

        // Close menu with Escape key

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                navLinks.classList.remove("show");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                document.body.classList.remove("menu-open");

            }

        });

    }


    // ======================================
    // 2. SMOOTH SCROLLING
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                const header = document.querySelector(".header");

                const headerHeight = header
                    ? header.offsetHeight
                    : 0;

                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });

            }

        });

    });


    // ======================================
    // 3. ACTIVE NAVIGATION HIGHLIGHT
    // ======================================

    const sections = document.querySelectorAll("section[id]");

    const navItems = document.querySelectorAll(".nav-links a");

    function updateActiveNavigation() {

        let currentSection = "";

        const header = document.querySelector(".header");

        const headerHeight = header
            ? header.offsetHeight
            : 0;

        const scrollPosition =
            window.scrollY + headerHeight + 120;

        sections.forEach(section => {

            if (scrollPosition >= section.offsetTop) {

                currentSection = section.id;

            }

        });

        // Highlight the current section

        navItems.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    window.addEventListener("load", updateActiveNavigation);


    // ======================================
    // 4. SCROLL REVEAL ANIMATION
    // ======================================

    const revealElements = document.querySelectorAll(
        ".about-card, .skill-card, .project-card, " +
        ".experience-card, .contact-links a, " +
        ".about-text, .contact-message, .section-heading"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // ======================================
    // 5. FIXED SOCIAL SIDEBAR
    // ======================================

    const socialSidebar = document.querySelector(".social-sidebar");

    if (socialSidebar) {

        socialSidebar.setAttribute("aria-label", "Social media links");

    }


    // ======================================
    // 6. AUTOMATIC COPYRIGHT YEAR
    // ======================================

    const copyright = document.querySelector(".copyright");

    if (copyright) {

        copyright.textContent =
            `© ${new Date().getFullYear()} Jennifar Nancy. All Rights Reserved.`;

    }


    // ======================================
    // 7. CONSOLE MESSAGE
    // ======================================

    console.log(
        "Jennifar Nancy Portfolio Loaded Successfully!"
    );

});

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuToggle.innerHTML = navLinks.classList.contains("show")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

