/* ===================================================
   FLEMISH GIANT LANDING — SCRIPT
   =================================================== */

/* --- NAVIGATION SCROLL EFFECT --- */
const nav = document.getElementById("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

/* --- MOBILE MENU --- */
const navBurger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");

navBurger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    navBurger.classList.toggle("active");
});

/* Закриття меню після кліку */
document.querySelectorAll(".nav__links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navBurger.classList.remove("active");
    });
});

/* --- CARE TABS --- */
const tabs = document.querySelectorAll(".care__tab");
const panels = document.querySelectorAll(".care__panel");

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const target = tab.dataset.tab;

        tabs.forEach((item) => {
            item.classList.remove("care__tab--active");
        });

        panels.forEach((panel) => {
            panel.classList.remove("care__panel--active");
        });

        tab.classList.add("care__tab--active");

        const activePanel = document.getElementById(`panel-${target}`);

        if (activePanel) {
            activePanel.classList.add("care__panel--active");
        }
    });
});

/* --- SCROLL REVEAL ANIMATION --- */
const revealElements = document.querySelectorAll(
    ".char-card, .fact-item, .history__image-wrap, .temp__traits .trait, .promo__inner"
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal", "visible");
            }
        });
    },
    {
        threshold: 0.15,
    }
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

/* --- COLOR CHIPS ANIMATION --- */
const colorChips = document.querySelectorAll(".color-chip");

const colorObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                colorChips.forEach((chip, index) => {
                    setTimeout(() => {
                        chip.classList.add("visible");
                    }, index * 120);
                });

                colorObserver.disconnect();
            }
        });
    },
    {
        threshold: 0.2,
    }
);

if (colorChips.length > 0) {
    colorObserver.observe(colorChips[0]);
}

/* --- ACTIVE NAVIGATION LINK --- */
const sections = document.querySelectorAll("section[id]");
const navMenuLinks = document.querySelectorAll(".nav__links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }
    });

    navMenuLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

/* --- PARALLAX HERO IMAGE --- */
const heroImage = document.querySelector(".hero__image");

window.addEventListener("scroll", () => {
    if (!heroImage) return;

    const scrollY = window.scrollY;

    heroImage.style.transform = `scale(1.05) translateY(${scrollY * 0.08}px)`;
});

/* --- SMOOTH APPEAR HERO CONTENT --- */
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

/* --- PREVENT TRANSITIONS ON RESIZE BUG --- */
let resizeTimer;

window.addEventListener("resize", () => {
    document.body.classList.add("resize-animation-stopper");

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
        document.body.classList.remove("resize-animation-stopper");
    }, 400);
});