// Page scripts: menu (Alpine), scroll animations (AOS), dark mode toggle,
// language choice and the network background. Bundled by Astro, so nothing
// loads from outside servers.
import Alpine from 'alpinejs';
import AOS from 'aos';

// Mobile menu
Alpine.start();

// Scroll animations
AOS.init({
    once: true,
    offset: 50,
    duration: 800,
    easing: 'ease-out-cubic',
});

// Remove inline transforms AOS leaves on elements so :hover CSS can override them.
// The timeout covers the AOS duration plus delays; change it with the AOS timings.
setTimeout(() => {
    document.querySelectorAll<HTMLElement>('[data-aos]').forEach((el) => {
        if (el.style.transform) el.style.transform = '';
    });
}, 1200);

// Remember the language someone picks, so the language banner stays away
document.querySelectorAll<HTMLElement>('[data-lang]').forEach((a) => {
    a.addEventListener('click', () => {
        localStorage.lang = a.dataset.lang;
    });
});

// Dark mode. The dark class itself is set in the <head>, before the first paint.
const html = document.documentElement;
const toggles = [
    { button: 'theme-toggle', sun: 'theme-toggle-light-icon', moon: 'theme-toggle-dark-icon' },
    { button: 'theme-toggle-mobile', sun: 'theme-toggle-light-icon-mobile', moon: 'theme-toggle-dark-icon-mobile' },
];

function showThemeIcons() {
    const dark = html.classList.contains('dark');
    for (const t of toggles) {
        document.getElementById(t.sun)?.classList.toggle('hidden', !dark);
        document.getElementById(t.moon)?.classList.toggle('hidden', dark);
    }
}

showThemeIcons();
for (const t of toggles) {
    document.getElementById(t.button)?.addEventListener('click', () => {
        const dark = html.classList.toggle('dark');
        localStorage.theme = dark ? 'dark' : 'light';
        showThemeIcons();
    });
}

// Network background: dots that drift and link up when close to each other or the mouse
const canvas = document.getElementById('network-canvas') as HTMLCanvasElement | null;
const ctx = canvas?.getContext('2d');

if (canvas && ctx) {
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse: { x: number | null; y: number | null } = { x: null, y: null };

    class Particle {
        x = Math.random() * width;
        y = Math.random() * height;
        vx = (Math.random() - 0.5) * 0.5; // slow
        vy = (Math.random() - 0.5) * 0.5;
        size = Math.random() * 2 + 1;

        update() {
            this.x += this.vx;
            this.y += this.vy;
            // Bounce off the edges
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw(c: CanvasRenderingContext2D) {
            c.beginPath();
            c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            c.fillStyle = html.classList.contains('dark') ? 'rgba(255, 255, 255, 0.2)' : 'rgba(37, 99, 235, 0.2)';
            c.fill();
        }
    }

    function initParticles() {
        // Density follows the screen width, capped so big screens stay smooth
        const count = Math.min(Math.floor(width / 15), 90);
        particles = Array.from({ length: count }, () => new Particle());
    }

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas!.width = width;
        canvas!.height = height;
        initParticles();
    }

    function animate(c: CanvasRenderingContext2D) {
        c.clearRect(0, 0, width, height);
        const lineColor = html.classList.contains('dark') ? '255, 255, 255' : '37, 99, 235';

        particles.forEach((p, i) => {
            p.update();
            p.draw(c);

            // Link to the mouse
            if (mouse.x !== null && mouse.y !== null) {
                const distance = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (distance < 150) {
                    c.beginPath();
                    c.strokeStyle = `rgba(${lineColor}, ${1 - distance / 150})`;
                    c.lineWidth = 1;
                    c.moveTo(p.x, p.y);
                    c.lineTo(mouse.x, mouse.y);
                    c.stroke();
                }
            }

            // Link to nearby dots. Only check the ones after this one,
            // so each pair is checked once, not twice.
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                if (dist < 100) {
                    c.beginPath();
                    c.strokeStyle = `rgba(${lineColor}, ${0.1 - dist / 1000})`; // very faint
                    c.moveTo(p.x, p.y);
                    c.lineTo(p2.x, p2.y);
                    c.stroke();
                }
            }
        });

        requestAnimationFrame(() => animate(c));
    }

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('resize', resize);
    resize();

    // Keep the background still for people who ask for less motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        particles.forEach((p) => p.draw(ctx));
    } else {
        animate(ctx);
    }
}
