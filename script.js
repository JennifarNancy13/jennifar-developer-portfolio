
/* ================================
   JENNIFAR NANCY PORTFOLIO
   JavaScript
================================ */

// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function (event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

    });

});


// Active navigation link

const sections = document.querySelectorAll(
    'section[id]'
);

const navigationLinks = document.querySelectorAll(
    '.nav-links a'
);

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove('active');

        if (
            link.getAttribute('href') ===
            '#' + currentSection
        ) {
            link.classList.add('active');
        }

    });

});


// Scroll reveal animation

const revealElements = document.querySelectorAll(
    '.about-card, .skill-card, .project-card, .experience-card, .contact-links a, .about-text, .contact-message'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(element => {
    observer.observe(element);
});


// Update copyright year automatically

const copyright = document.querySelector(
    '.copyright'
);

if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()} Jennifar Nancy. All Rights Reserved.`;

}

console.log('Jennifar Nancy Portfolio Loaded Successfully!');


