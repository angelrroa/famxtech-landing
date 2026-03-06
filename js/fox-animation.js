/* ============================================================
   FAMXTECH — Fox Assembly Animation + Eye Tracking (GSAP)
   ============================================================ */

(function () {
    if (typeof gsap === 'undefined') return;

    // Main timeline
    const tl = gsap.timeline({
        delay: 0.5,
        defaults: { ease: 'power3.out' },
    });

    // ---- Helper: set initial state for all fox parts ----
    function initFoxParts() {
        gsap.set('.fox-ear, .fox-face, .fox-cheek, .fox-blush, .fox-eye, .fox-nose, .fox-smile, .fox-whisker', {
            opacity: 0,
        });

        gsap.set('.fox-ear', {
            y: -120,
            opacity: 0,
        });

        gsap.set('.fox-face', {
            scale: 0.7,
            opacity: 0,
            transformOrigin: 'center center',
        });

        gsap.set('.fox-cheek, .fox-blush', {
            scale: 0,
            opacity: 0,
            transformOrigin: 'center center',
        });

        gsap.set('.fox-eye', {
            scaleY: 0,
            opacity: 0,
            transformOrigin: 'center center',
        });

        gsap.set('.fox-nose, .fox-smile, .fox-whisker', {
            opacity: 0,
            scale: 0.8,
            transformOrigin: 'center center',
        });
    }

    initFoxParts();

    // ---- GROUP 1: Ears ----
    tl.to('.fox-ear', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
        stagger: { each: 0.08, from: 'edges' },
    });

    // ---- GROUP 2: Face ----
    const faceElements = document.querySelectorAll('.fox-face');
    faceElements.forEach((el, i) => {
        const angle = (i / faceElements.length) * Math.PI * 2;
        const distance = 60 + Math.random() * 40;
        gsap.set(el, {
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
        });
    });

    tl.to('.fox-face', {
        x: 0, y: 0, scale: 1, opacity: 1,
        duration: 0.9,
        ease: 'elastic.out(1, 0.6)',
        stagger: { each: 0.06, from: 'center' },
    }, '-=0.3');

    // ---- GROUP 3: Cheeks ----
    tl.to('.fox-cheek, .fox-blush', {
        scale: 1, opacity: 1,
        duration: 0.6,
        ease: 'back.out(2)',
        stagger: { each: 0.05, from: 'center' },
    }, '-=0.4');

    // ---- GROUP 4: Eyes ----
    tl.to('.fox-eye', {
        scaleY: 1, opacity: 1,
        duration: 0.5,
        ease: 'back.out(2)',
        stagger: 0.12,
    }, '-=0.1');

    // ---- GROUP 5: Nose, smile, whiskers ----
    tl.to('.fox-nose', { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, '-=0.2');
    tl.to('.fox-smile', { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, '-=0.2');
    tl.to('.fox-whisker', { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out', stagger: 0.05 }, '-=0.2');

    // ---- Title animation ----
    tl.to('.hero-text', { opacity: 1, duration: 0.01 });
    tl.fromTo('.hero-fam', { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
    tl.to('.hero-x', { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' }, '-=0.3');
    tl.fromTo('.hero-tech', { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3');
    tl.to('.hero-subtitle', { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.2');
    tl.fromTo('.hero-cta', { y: 20 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.2');
    tl.to('.scroll-indicator', { opacity: 1, duration: 0.5 }, '-=0.2');

    // ---- IDLE FLOAT ----
    tl.call(() => {
        gsap.to('.fox-container', {
            y: -10,
            duration: 2.5,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });

        // Enable eye tracking after assembly
        initEyeTracking();
    });

    // ============================================================
    // EYE TRACKING — Fox follows cursor
    // ============================================================
    function initEyeTracking() {
        const foxSvg = document.getElementById('fox-svg');
        if (!foxSvg) return;

        const pupils = [
            { el: foxSvg.querySelector('.fox-pupil-left'), cx: 196, cy: 262 },
            { el: foxSvg.querySelector('.fox-pupil-right'), cx: 304, cy: 262 },
        ];
        const shines = [
            { el: foxSvg.querySelector('.fox-shine-left'), cx: 199, cy: 259 },
            { el: foxSvg.querySelector('.fox-shine-right'), cx: 301, cy: 259 },
        ];

        // Max pixel movement for pupils in SVG coords
        const MAX_MOVE = 4;
        const SHINE_MOVE = 3;

        // Current animated values
        let targetLX = 0, targetLY = 0;
        let targetRX = 0, targetRY = 0;
        let currentLX = 0, currentLY = 0;
        let currentRX = 0, currentRY = 0;

        function onMouseMove(e) {
            const rect = foxSvg.getBoundingClientRect();
            const svgCenterX = rect.left + rect.width / 2;
            const svgCenterY = rect.top + rect.height * 0.53; // eyes are slightly above center

            const dx = e.clientX - svgCenterX;
            const dy = e.clientY - svgCenterY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // Normalize and clamp
            const maxDist = Math.max(window.innerWidth, window.innerHeight) * 0.5;
            const factor = Math.min(dist / maxDist, 1);
            const angle = Math.atan2(dy, dx);

            const moveX = Math.cos(angle) * MAX_MOVE * factor;
            const moveY = Math.sin(angle) * MAX_MOVE * factor;

            targetLX = moveX;
            targetLY = moveY;
            targetRX = moveX;
            targetRY = moveY;
        }

        function animate() {
            // Smooth lerp
            const lerp = 0.12;
            currentLX += (targetLX - currentLX) * lerp;
            currentLY += (targetLY - currentLY) * lerp;
            currentRX += (targetRX - currentRX) * lerp;
            currentRY += (targetRY - currentRY) * lerp;

            // Update pupils
            if (pupils[0].el) {
                pupils[0].el.setAttribute('cx', pupils[0].cx + currentLX);
                pupils[0].el.setAttribute('cy', pupils[0].cy + currentLY);
            }
            if (pupils[1].el) {
                pupils[1].el.setAttribute('cx', pupils[1].cx + currentRX);
                pupils[1].el.setAttribute('cy', pupils[1].cy + currentRY);
            }

            // Update shines (slightly less movement for parallax)
            const shineFactor = SHINE_MOVE / MAX_MOVE;
            if (shines[0].el) {
                shines[0].el.setAttribute('cx', shines[0].cx + currentLX * shineFactor);
                shines[0].el.setAttribute('cy', shines[0].cy + currentLY * shineFactor);
            }
            if (shines[1].el) {
                shines[1].el.setAttribute('cx', shines[1].cx + currentRX * shineFactor);
                shines[1].el.setAttribute('cy', shines[1].cy + currentRY * shineFactor);
            }

            requestAnimationFrame(animate);
        }

        document.addEventListener('mousemove', onMouseMove, { passive: true });
        animate();
    }
})();
