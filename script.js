/* =========================
   MOBILE MENU
========================= */

function toggleMenu() {
    document
        .getElementById("navLinks")
        .classList.toggle("show");
}


/* =========================
   HERO IMAGE SLIDER
========================= */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function nextSlide() {

    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");
}

// Change image every 5 seconds
if (slides.length > 0) {
    setInterval(nextSlide, 5000);
}


/* =========================
   ANIMATED COUNTERS
========================= */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = +counter.dataset.target;

                let count = 0;

                const updateCounter = () => {

                    const increment = target / 100;

                    count += increment;

                    if (count < target) {

                        counter.innerText =
                            Math.ceil(count);

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.innerText =
                            target.toLocaleString() + "+";
                    }
                };

                updateCounter();

                counterObserver.unobserve(counter);
            }
        });
    },
    {
        threshold: 0.5
    }
);

counters.forEach((counter) => {
    counterObserver.observe(counter);
});


/* =========================
   GALLERY LIGHTBOX
========================= */

const galleryItems =
    document.querySelectorAll(".gallery-item");

const lightbox =
    document.getElementById("lightbox");

const lightboxImg =
    document.getElementById("lightbox-img");

const closeBtn =
    document.querySelector(".close-lightbox");

galleryItems.forEach((item) => {

    item.addEventListener("click", () => {

        lightbox.style.display = "block";

        lightboxImg.src = item.src;
        lightboxImg.alt = item.alt;
    });

});

if (closeBtn) {

    closeBtn.addEventListener("click", () => {

        lightbox.style.display = "none";
    });
}

if (lightbox) {

    lightbox.addEventListener("click", (e) => {

        if (
            e.target === lightbox ||
            e.target === lightboxImg
        ) {
            lightbox.style.display = "none";
        }
    });
}


/* =========================
   CLOSE MOBILE MENU
   WHEN LINK IS CLICKED
========================= */

const navLinks =
    document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        document
            .getElementById("navLinks")
            .classList.remove("show");
    });
});


/* =========================
   ACTIVE NAV LINK ON SCROLL
========================= */

const sections =
    document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop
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
   SCROLL REVEAL ANIMATION
========================= */

const revealElements =
    document.querySelectorAll(
        ".card, .cardd, .donation-card"
    );

const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform =
                        "translateY(0)";

                    revealObserver.unobserve(
                        entry.target
                    );
                }
            });
        },
        {
            threshold: 0.2
        }
    );

revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform =
        "translateY(40px)";
    element.style.transition =
        "all 0.8s ease";

    revealObserver.observe(element);
});


/* =========================
   FORM SUCCESS MESSAGE
========================= 

const forms =
    document.querySelectorAll("form");

forms.forEach((form) => {

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        alert(
            "Thank you! Your submission has been received."
        );

        form.reset();
    });
});*/