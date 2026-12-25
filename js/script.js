
/* =========================================
   1. HERO — TYPING ANIMATION
========================================= */

const typingText = document.getElementById("typingText");

const introTexts = [
    "Hello, I'm Shah Faisal.",
    "Full-Stack Web Developer.",
    "Helping Businesses To Grow.",
    "Turning Ideas Into Reality."
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentText = introTexts[textIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentText.substring(0, charIndex);

    let speed = isDeleting ? 25 : 45;

    if (!isDeleting && charIndex === currentText.length) {
        speed = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % introTexts.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}


/* =========================================
   2. THEME — DARK / LIGHT MODE
========================================= */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function updateThemeIcon() {

    if (!themeIcon) return;

    const isLight = document.body.classList.contains("light-mode");

    themeIcon.textContent = isLight ? "☾" : "☀";
    themeToggle?.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
} else {
    document.body.classList.remove("light-mode");
}

updateThemeIcon();

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const changeTheme = () => {
            document.body.classList.toggle("light-mode");

            const currentTheme = document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

            localStorage.setItem("portfolioTheme", currentTheme);

            updateThemeIcon();
        };

        if (document.startViewTransition) {
            document.startViewTransition(changeTheme);
        } else {
            changeTheme();
        }

    });

}


/* =========================================
   3. NAVBAR — ACTIVE SECTION UNDERLINE
========================================= */

const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

if (navLinks.length && sections.length) {

    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const activeId = entry.target.id;

                    navLinks.forEach((link) => {

                        const linkTarget = link.getAttribute("href");

                        if (linkTarget === `#${activeId}`) {
                            link.classList.add("active");
                        } else {
                            link.classList.remove("active");
                        }

                    });

                }

            });

        },
        {
            root: null,
            threshold: 0,
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });

}





/* =========================================
   4. ABOUT — CINEMATIC SEQUENCE
========================================= */

const aboutSection = document.querySelector(".about-section");

const aboutPhoto = document.querySelector(".photo-main");
const aboutSmallPhoto = document.querySelector(".photo-small");
const aboutCopy = document.querySelector(".about-copy");
const aboutFacts = document.querySelectorAll(".about-facts > div");

if (aboutSection && "IntersectionObserver" in window) {

    const aboutObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    // Reveal the main About container
                    aboutSection.classList.add("about-visible");

                    // Start cinematic light sweep
                    aboutSection.classList.add("about-enter");

                    // STEP 1 — Main picture appears first
                    setTimeout(() => {
                        aboutPhoto?.classList.add("revealed");
                    }, 300);

                    // STEP 2 — Small picture follows
                    setTimeout(() => {
                        aboutSmallPhoto?.classList.add("revealed");
                    }, 800);

                    // STEP 3 — Text appears afterwards
                    setTimeout(() => {
                        aboutCopy?.classList.add("revealed");
                    }, 1450);

                    // STEP 4 — Facts appear one by one
                    aboutFacts.forEach((fact, index) => {

                        setTimeout(() => {
                            fact.classList.add("revealed");
                        }, 2100 + index * 180);

                    });

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    aboutObserver.observe(aboutSection);

} else {

    aboutPhoto?.classList.add("revealed");
    aboutSmallPhoto?.classList.add("revealed");
    aboutCopy?.classList.add("revealed");

    aboutFacts.forEach((fact) => {
        fact.classList.add("revealed");
    });

}


/* =========================================
   5. ABOUT — 3D PORTRAIT MOVEMENT
========================================= */

const aboutVisual = document.querySelector(".about-visual");
const mainPhoto = document.querySelector(".photo-main");

if (aboutVisual && mainPhoto) {

    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    if (!isTouchDevice) {

        aboutVisual.addEventListener("mousemove", (event) => {

            const rect = aboutVisual.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            const rotateY = x * 8;
            const rotateX = -y * 8;

            mainPhoto.style.transform = `
                translateY(0)
                rotateY(${rotateY}deg)
                rotateX(${rotateX}deg)
            `;

        });

        aboutVisual.addEventListener("mouseleave", () => {

            mainPhoto.style.transform =
                "translateY(0) rotateY(0deg) rotateX(0deg)";

        });

    }

}
/* =========================================
   ABOUT — FACT CARD LIGHTING
========================================= */

const factCards = document.querySelectorAll(".fact-card");

factCards.forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

    });

});

/* =========================================
   SKILLS SECTION — SCROLL REVEAL
========================================= */

const skillsSection = document.querySelector(".skills-section");
const skillCards = document.querySelectorAll(".skill-card");

if (skillsSection && "IntersectionObserver" in window) {

    const skillsObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                skillsSection.classList.add("skills-visible");

                skillCards.forEach((card, index) => {

                    setTimeout(() => {
                        card.classList.add("revealed");
                    }, index * 220);

                });

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    skillsObserver.observe(skillsSection);

} else {

    skillsSection?.classList.add("skills-visible");

    skillCards.forEach(card => {
        card.classList.add("revealed");
    });

}


/* =========================================
   SKILL CARD — CURSOR LIGHT EFFECT
========================================= */

skillCards.forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

    });

});

/* =========================================
   SKILLS REVEAL ANIMATION
========================================= */

const skillRows = document.querySelectorAll(".skill-row");

if ("IntersectionObserver" in window) {

    const skillsObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.2
        }
    );

    skillRows.forEach(row => {
        skillsObserver.observe(row);
    });

} else {

    skillRows.forEach(row => {
        row.classList.add("revealed");
    });

}

/* =========================================
   SKILLS CURSOR LIGHT EFFECT
========================================= */

skillRows.forEach(row => {

    row.addEventListener("mousemove", event => {

        const rect = row.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        row.style.setProperty("--mouse-x", `${x}px`);
        row.style.setProperty("--mouse-y", `${y}px`);

    });

    row.addEventListener("mouseleave", () => {

        row.style.setProperty("--mouse-x", "50%");
        row.style.setProperty("--mouse-y", "50%");

    });

});

/* =========================================
   GLOBAL CURSOR FOLLOWING LIGHT
========================================= */

const root = document.documentElement;

let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;

let animationFrame;

function moveCursorLight(x, y) {

    cursorX = x;
    cursorY = y;

    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }

    animationFrame = requestAnimationFrame(() => {

        root.style.setProperty("--cursor-x", `${cursorX}px`);
        root.style.setProperty("--cursor-y", `${cursorY}px`);

    });
}

/* DESKTOP MOUSE + MOBILE TOUCH */

document.addEventListener("pointermove", (event) => {

    moveCursorLight(event.clientX, event.clientY);

}, { passive: true });

document.addEventListener("pointerdown", (event) => {

    moveCursorLight(event.clientX, event.clientY);

}, { passive: true });


/* =========================================
   SERVICES SECTION — SCROLL REVEAL
========================================= */

const servicesSection = document.querySelector(".services-section");

if (servicesSection) {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {

        servicesSection.classList.add("services-visible");

    } else {

        servicesSection.classList.add("reveal-ready");

        const servicesObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        servicesSection.classList.add("services-visible");

                        observer.unobserve(servicesSection);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        servicesObserver.observe(servicesSection);

    }

}

/* =========================================
   CONTACT SECTION — SCROLL REVEAL
========================================= */

const contactSection = document.querySelector(".contact-section");

if (contactSection) {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {

        contactSection.classList.add("contact-visible");

    } else {

        contactSection.classList.add("reveal-ready");

        const contactObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        contactSection.classList.add("contact-visible");

                        observer.unobserve(contactSection);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        contactObserver.observe(contactSection);

    }

}

/* =========================================
   CONTACT FORM — BACKEND CONNECTION
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            ".contact-submit"
        );

        const status = document.getElementById(
            "contactFormStatus"
        );

        const originalText = submitButton.innerHTML;

        const formData = new FormData(contactForm);

        const data = Object.fromEntries(formData.entries());

        submitButton.disabled = true;
        submitButton.textContent = "SENDING...";

        status.textContent = "";
        status.style.color = "";

        try {

            const response = await fetch(
                "http://localhost:5000/api/contact",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            status.textContent = result.message;
            status.style.color = "#25D366";

            contactForm.reset();

        } catch (error) {

            status.textContent =
                error.message || "Something went wrong. Please try again.";

            status.style.color = "#EA4335";

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML = originalText;

        }

    });

}
// Automatic footer copyright year
const footerYear = document.getElementById("footerYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}
/* =========================================
   RESPONSIVE HAMBURGER NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("navLinks");

if (menuToggle && mobileNav) {

    // OPEN / CLOSE MENU

    menuToggle.addEventListener("click", () => {

        const isOpen = mobileNav.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // CLOSE WHEN LINK IS CLICKED

    mobileNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mobileNav.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });


    // CLOSE WITH ESCAPE

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });


    // CLOSE WHEN CLICKING OUTSIDE

    document.addEventListener("click", event => {

        if (
            !mobileNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMobileMenu();
        }

    });


    // CLOSE MENU FUNCTION

    function closeMobileMenu() {

        mobileNav.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }


    // RESET WHEN RETURNING TO DESKTOP

    window.addEventListener("resize", () => {

        if (window.innerWidth > 950) {
            closeMobileMenu();
        }

    });

}