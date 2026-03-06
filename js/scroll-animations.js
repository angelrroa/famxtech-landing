/* ============================================================
   FAMXTECH — Scroll Animations (GSAP ScrollTrigger)
   ============================================================ */

(function () {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // ---- Section labels, titles, descriptions ----
    document.querySelectorAll('.section > .section-label, .section > .section-title, .section > .section-desc').forEach((el) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                toggleActions: 'play none none none',
            },
            y: 30,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
        });
    });

    // ---- Brand story cards ----
    gsap.from('.brand-card', {
        scrollTrigger: {
            trigger: '.brand-story',
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
    });

    // ---- Service cards (fix: each card gets its own trigger) ----
    document.querySelectorAll('.service-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none none',
            },
            y: 40,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.08,
            ease: 'power3.out',
        });
    });

    // ---- Value cards ----
    document.querySelectorAll('.value-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none none',
            },
            y: 40,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.06,
            ease: 'power3.out',
        });
    });

    // ---- Process section ----
    const processSection = document.querySelector('.process-section');
    if (processSection) {
        gsap.from('.process-section .section-label, .process-section .tools-title, .process-section .section-desc', {
            scrollTrigger: {
                trigger: '.process-section',
                start: 'top 88%',
                toggleActions: 'play none none none',
            },
            y: 25,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
        });

        document.querySelectorAll('.process-step').forEach((step, i) => {
            gsap.from(step, {
                scrollTrigger: {
                    trigger: step,
                    start: 'top 92%',
                    toggleActions: 'play none none none',
                },
                y: 35,
                opacity: 0,
                duration: 0.6,
                delay: i * 0.1,
                ease: 'power3.out',
            });
        });
    }

    // ---- Tools section ----
    const toolsSection = document.querySelector('.tools-section');
    if (toolsSection) {
        gsap.from('.tools-section .section-label, .tools-section .tools-title, .tools-section .section-desc', {
            scrollTrigger: {
                trigger: '.tools-section',
                start: 'top 88%',
                toggleActions: 'play none none none',
            },
            y: 25,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
        });

        // Animate each category heading
        document.querySelectorAll('.tools-category').forEach((cat) => {
            gsap.from(cat, {
                scrollTrigger: {
                    trigger: cat,
                    start: 'top 92%',
                    toggleActions: 'play none none none',
                },
                x: -20,
                opacity: 0,
                duration: 0.5,
                ease: 'power3.out',
            });
        });

        // Animate each tools-grid individually
        document.querySelectorAll('.tools-grid').forEach((grid) => {
            const cards = grid.querySelectorAll('.tool-card');
            cards.forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: grid,
                        start: 'top 92%',
                        toggleActions: 'play none none none',
                    },
                    y: 20,
                    opacity: 0,
                    duration: 0.4,
                    delay: i * 0.04,
                    ease: 'power3.out',
                });
            });
        });
    }

    // ---- Shimmer container ----
    gsap.from('.shimmer-container', {
        scrollTrigger: {
            trigger: '.shimmer-container',
            start: 'top 90%',
            toggleActions: 'play none none none',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
    });

    // ---- Contact cards ----
    gsap.from('.contact-card', {
        scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
    });

    // ---- Footer ----
    gsap.from('.footer-content', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 92%',
            toggleActions: 'play none none none',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
    });
})();
