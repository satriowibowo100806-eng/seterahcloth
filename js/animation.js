/* =========================================================
   SETERAHCLOTH
   HOMEPAGE ANIMATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ====================================================== */

    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    const navLinks = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const backTop = document.querySelector(".back-top");


    /* =====================================================
       HEADER SCROLL
    ====================================================== */

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener(
        "scroll",
        handleHeaderScroll,
        { passive: true }
    );

    handleHeaderScroll();


    /* =====================================================
       MOBILE MENU
    ====================================================== */

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navMenu.classList.toggle("open");

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        });


        /* Close menu when navigation is clicked */

        navLinks.forEach((link) => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("open");

                document.body.classList.remove(
                    "menu-open"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });


        /* Close menu when clicking outside */

        document.addEventListener("click", (event) => {

            const clickedInsideMenu =
                navMenu.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (
                !clickedInsideMenu &&
                !clickedToggle &&
                navMenu.classList.contains("open")
            ) {

                navMenu.classList.remove("open");

                document.body.classList.remove(
                    "menu-open"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    /* =====================================================
       ACTIVE NAVIGATION
    ====================================================== */

    if (sections.length && navLinks.length) {

        const sectionObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        const currentId =
                            entry.target.getAttribute("id");

                        navLinks.forEach((link) => {

                            const linkTarget =
                                link.getAttribute("href");

                            if (
                                linkTarget ===
                                `#${currentId}`
                            ) {

                                link.classList.add(
                                    "active"
                                );

                            } else {

                                link.classList.remove(
                                    "active"
                                );

                            }

                        });

                    });

                },
                {
                    rootMargin:
                        "-35% 0px -55% 0px",

                    threshold: 0
                }
            );


        sections.forEach((section) => {

            sectionObserver.observe(section);

        });

    }


    /* =====================================================
       SCROLL REVEAL
    ====================================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-intro, " +
        ".about-card, " +
        ".service-item, " +
        ".feature-image-wrapper, " +
        ".why-heading, " +
        ".why-item, " +
        ".project-card, " +
        ".stat-block, " +
        ".process-item, " +
        ".cta-container, " +
        ".footer-brand, " +
        ".footer-column"
    );


    revealElements.forEach((element) => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(35px)";

        element.style.transition =
            "opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), " +
            "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)";

    });


    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    const element =
                        entry.target;

                    element.style.opacity = "1";

                    element.style.transform =
                        "translateY(0)";

                    observer.unobserve(element);

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });


    /* =====================================================
       STAGGER ANIMATION
    ====================================================== */

    const staggerGroups = [
        ".about-card",
        ".service-item",
        ".why-item",
        ".project-card",
        ".stat-block",
        ".process-item",
        ".footer-column"
    ];


    staggerGroups.forEach((selector) => {

        const elements =
            document.querySelectorAll(selector);

        elements.forEach((element, index) => {

            element.style.transitionDelay =
                `${index * 80}ms`;

        });

    });


    /* =====================================================
       HERO PARALLAX
    ====================================================== */

    const heroVisual =
        document.querySelector(".hero-visual");

    const heroImage =
        document.querySelector(".hero-image");

    const floatingTop =
        document.querySelector(".floating-card-top");

    const floatingBottom =
        document.querySelector(
            ".floating-card-bottom"
        );


    const isMobile =
        window.matchMedia(
            "(max-width: 768px)"
        ).matches;


    if (
        heroVisual &&
        !isMobile
    ) {

        window.addEventListener(
            "scroll",
            () => {

                const scroll =
                    window.scrollY;

                if (scroll > window.innerHeight) {
                    return;
                }

                const movement =
                    scroll * 0.08;

                heroVisual.style.transform =
                    `translateY(${movement}px)`;

            },
            { passive: true }
        );

    }


    /* =====================================================
       FLOATING CARD ANIMATION
    ====================================================== */

    if (
        floatingTop &&
        floatingBottom &&
        !isMobile
    ) {

        let time = 0;

        function floatingAnimation() {

            time += 0.018;

            const topMovement =
                Math.sin(time) * 7;

            const bottomMovement =
                Math.cos(time * 0.9) * 6;


            floatingTop.style.transform =
                `translateY(${topMovement}px)`;


            floatingBottom.style.transform =
                `translateY(${bottomMovement}px)`;


            requestAnimationFrame(
                floatingAnimation
            );

        }

        floatingAnimation();

    }


    /* =====================================================
       HERO IMAGE MOUSE MOVEMENT
    ====================================================== */

    if (
        heroVisual &&
        heroImage &&
        !isMobile
    ) {

        heroVisual.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    heroVisual.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const rotateX =
                    ((y - centerY) /
                        centerY) * -2;

                const rotateY =
                    ((x - centerX) /
                        centerX) * 2;


                heroImage.style.transform =
                    `scale(1.05)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)`;

            }
        );


        heroVisual.addEventListener(
            "mouseleave",
            () => {

                heroImage.style.transform =
                    "scale(1.03) rotateX(0deg) rotateY(0deg)";

            }
        );

    }


    /* =====================================================
       SERVICE HOVER
    ====================================================== */

    const serviceItems =
        document.querySelectorAll(
            ".service-item"
        );


    serviceItems.forEach((item) => {

        const arrow =
            item.querySelector(
                ".service-arrow"
            );


        if (!arrow) return;


        item.addEventListener(
            "mouseenter",
            () => {

                arrow.style.transform =
                    "rotate(45deg) scale(1.08)";

            }
        );


        item.addEventListener(
            "mouseleave",
            () => {

                arrow.style.transform =
                    "rotate(0deg) scale(1)";

            }
        );

    });


    /* =====================================================
       LOOKBOOK IMAGE TILT
    ====================================================== */

    const projectCards =
        document.querySelectorAll(
            ".project-card"
        );


    if (!isMobile) {

        projectCards.forEach((card) => {

            const image =
                card.querySelector(
                    ".project-image"
                );


            if (!image) return;


            card.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        event.clientX -
                        rect.left;

                    const y =
                        event.clientY -
                        rect.top;

                    const centerX =
                        rect.width / 2;

                    const centerY =
                        rect.height / 2;

                    const moveX =
                        ((x - centerX) /
                            centerX) * 8;

                    const moveY =
                        ((y - centerY) /
                            centerY) * 8;


                    image.style.transform =
                        `scale(1.06)
                         translate(${moveX * 0.2}px, ${moveY * 0.2}px)`;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    image.style.transform =
                        "scale(1) translate(0, 0)";

                }
            );

        });

    }


    /* =====================================================
       STAT COUNTER
    ====================================================== */

    const statBlocks =
        document.querySelectorAll(
            ".stat-block strong"
        );


    function animateCounter(
        element
    ) {

        const original =
            element.textContent.trim();


        /*
         * Detect special values
         * such as:
         * 20+
         * 5K+
         * 100%
         * 2020
         */

        const match =
            original.match(
                /^(\d+)(.*)$/
            );


        if (!match) {
            return;
        }


        const target =
            Number(match[1]);

        const suffix =
            match[2];


        let current =
            0;


        const duration =
            target > 1000
                ? 1800
                : 1300;


        const startTime =
            performance.now();


        function updateCounter(
            currentTime
        ) {

            const elapsed =
                currentTime -
                startTime;


            const progress =
                Math.min(
                    elapsed / duration,
                    1
                );


            const eased =
                1 -
                Math.pow(
                    1 - progress,
                    3
                );


            current =
                Math.floor(
                    target * eased
                );


            element.textContent =
                current + suffix;


            if (progress < 1) {

                requestAnimationFrame(
                    updateCounter
                );

            } else {

                element.textContent =
                    original;

            }

        }


        requestAnimationFrame(
            updateCounter
        );

    }


    if (statBlocks.length) {

        const counterObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        animateCounter(
                            entry.target
                        );

                        observer.unobserve(
                            entry.target
                        );

                    });

                },
                {
                    threshold: 0.5
                }
            );


        statBlocks.forEach((stat) => {

            counterObserver.observe(stat);

        });

    }


    /* =====================================================
       BACK TO TOP
    ====================================================== */

    if (backTop) {

        backTop.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }


    /* =====================================================
       SMOOTH ANCHOR
    ====================================================== */

    const anchorLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    anchorLinks.forEach((link) => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {
                    return;
                }


                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });


    /* =====================================================
       IMAGE LOAD ANIMATION
    ====================================================== */

    const images =
        document.querySelectorAll(
            "img"
        );


    images.forEach((image) => {

        if (image.complete) {

            image.classList.add(
                "loaded"
            );

        } else {

            image.addEventListener(
                "load",
                () => {

                    image.classList.add(
                        "loaded"
                    );

                }
            );

        }

    });


    /* =====================================================
       RESIZE
    ====================================================== */

    window.addEventListener(
        "resize",
        () => {

            const mobile =
                window.matchMedia(
                    "(max-width: 768px)"
                ).matches;


            if (
                mobile &&
                navMenu
            ) {

                navMenu.classList.remove(
                    "open"
                );

                document.body.classList.remove(
                    "menu-open"
                );

                if (menuToggle) {

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }

        }
    );


    /* =====================================================
       PAGE READY
    ====================================================== */

    document.body.classList.add(
        "page-ready"
    );


    console.log(
        "SeterahCloth homepage loaded successfully."
    );

});