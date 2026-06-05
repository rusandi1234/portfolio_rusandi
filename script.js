/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1000);

    }, 1200);

});

/* =========================
   TYPING EFFECT
========================= */

const typingElement = document.getElementById("typing");

const texts = [

    "Undergraduate",
    "Project Management Enthusiast",
    "IT & Business Problem Solver",
    "Business Analyst Aspirant",
    "Technology Explorer"

];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentText = texts[textIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;
        }

    } else {

        typingElement.textContent =
            currentText.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= texts.length) {

                textIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();

/* =========================
   SCROLL PROGRESS BAR
========================= */

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar")
        .style.width = progress + "%";
});

/* =========================
   REVEAL ANIMATION
========================= */

const reveals =
    document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach((section) => {

        const windowHeight =
            window.innerHeight;

        const sectionTop =
            section.getBoundingClientRect().top;

        const revealPoint = 120;

        if (sectionTop < windowHeight - revealPoint) {

            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);

revealSections();

/* =========================
   DARK MODE TOGGLE
========================= */

const themeToggle =
    document.getElementById("theme-toggle");

const body = document.body;

if (localStorage.getItem("theme") === "dark") {

    body.classList.add("dark");

    themeToggle.innerHTML =
        '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML =
            '<i class="fas fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML =
            '<i class="fas fa-moon"></i>';
    }
});

/* =========================
   CUSTOM CURSOR
========================= */

const cursor =
    document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";
});

const hoverItems =
    document.querySelectorAll(
        "a, button, .skill, .project-card, .cert-card"
    );

hoverItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {

        cursor.style.width = "40px";
        cursor.style.height = "40px";

        cursor.style.background =
            "rgba(37,99,235,.15)";
    });

    item.addEventListener("mouseleave", () => {

        cursor.style.width = "20px";
        cursor.style.height = "20px";

        cursor.style.background = "transparent";
    });
});

/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn =
    document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"
    });
});

/* =========================
   NAVBAR ACTIVE LINK
========================= */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
                sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {
            link.classList.add("active");
        }
    });
});

/* =========================
   FLOATING CARDS EFFECT
========================= */

const cards =
    document.querySelectorAll(
        ".project-card, .cert-card, .contact-card"
    );

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const rotateX =
            ((y - rect.height / 2) / 20);

        const rotateY =
            ((x - rect.width / 2) / -20);

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;
    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";
    });
});

/* =========================
   SMOOTH SECTION ENTRANCE
========================= */

const observer =
new IntersectionObserver(

(entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.animate(

                [

                    {
                        opacity: 0,
                        transform:
                        "translateY(40px)"
                    },

                    {
                        opacity: 1,
                        transform:
                        "translateY(0)"
                    }

                ],

                {

                    duration: 800,

                    easing:
                    "ease-out",

                    fill: "forwards"
                }
            );
        }
    });

},

{
    threshold: 0.15
}

);

document
.querySelectorAll(
".glass-card, .project-card, .cert-card, .skill"
)
.forEach((el) => {

    observer.observe(el);
});

/* =========================
   HERO PARALLAX
========================= */

window.addEventListener("scroll", () => {

    const scrolled =
        window.pageYOffset;

    const circles =
        document.querySelectorAll(
            ".floating-circle"
        );

    circles.forEach((circle, index) => {

        const speed =
            (index + 1) * 0.15;

        circle.style.transform =
            `translateY(${scrolled * speed}px)`;
    });
});