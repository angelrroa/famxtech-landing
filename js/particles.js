/* ============================================================
   FAMXTECH — Geometric Particles (Canvas 2D)
   ============================================================ */

(function () {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;
    let animationId;

    const CONFIG = {
        count: 80,
        minSize: 2,
        maxSize: 6,
        speed: 0.35,
        connectionDistance: 160,
        colors: [
            'rgba(37, 99, 235, 0.5)',
            'rgba(6, 182, 212, 0.4)',
            'rgba(56, 189, 248, 0.35)',
            'rgba(30, 111, 217, 0.4)',
            'rgba(14, 165, 233, 0.3)',
        ],
        shapes: ['triangle', 'diamond', 'square'],
        lineColor: 'rgba(37, 99, 235, 0.1)',
    };

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function createParticle() {
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            size: CONFIG.minSize + Math.random() * (CONFIG.maxSize - CONFIG.minSize),
            speedX: (Math.random() - 0.5) * CONFIG.speed,
            speedY: (Math.random() - 0.5) * CONFIG.speed,
            color: CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)],
            shape: CONFIG.shapes[Math.floor(Math.random() * CONFIG.shapes.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.02,
            opacity: 0.3 + Math.random() * 0.5,
        };
    }

    function init() {
        resize();
        particles = [];
        const count = Math.min(CONFIG.count, Math.floor((width * height) / 15000));
        for (let i = 0; i < count; i++) {
            particles.push(createParticle());
        }
    }

    function drawShape(p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();

        const s = p.size;

        switch (p.shape) {
            case 'triangle':
                ctx.moveTo(0, -s);
                ctx.lineTo(s, s);
                ctx.lineTo(-s, s);
                ctx.closePath();
                break;
            case 'diamond':
                ctx.moveTo(0, -s);
                ctx.lineTo(s, 0);
                ctx.lineTo(0, s);
                ctx.lineTo(-s, 0);
                ctx.closePath();
                break;
            case 'square':
                ctx.rect(-s / 2, -s / 2, s, s);
                break;
        }

        ctx.fill();
        ctx.restore();
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < CONFIG.connectionDistance) {
                    const opacity = 1 - dist / CONFIG.connectionDistance;
                    ctx.beginPath();
                    ctx.strokeStyle = CONFIG.lineColor;
                    ctx.globalAlpha = opacity;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1;
    }

    function update() {
        for (const p of particles) {
            p.x += p.speedX;
            p.y += p.speedY;
            p.rotation += p.rotationSpeed;

            if (p.x < -20) p.x = width + 20;
            if (p.x > width + 20) p.x = -20;
            if (p.y < -20) p.y = height + 20;
            if (p.y > height + 20) p.y = -20;
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        drawConnections();
        for (const p of particles) {
            drawShape(p);
        }
        update();
        animationId = requestAnimationFrame(animate);
    }

    // Start
    init();
    animate();

    window.addEventListener('resize', () => {
        resize();
        // Re-init particles if count changed dramatically
        const targetCount = Math.min(CONFIG.count, Math.floor((width * height) / 20000));
        while (particles.length < targetCount) particles.push(createParticle());
        while (particles.length > targetCount) particles.pop();
    });

    // Pause when not visible
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    });
})();
