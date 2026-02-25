/**
 * Teacher Appreciation Website - Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal');
    const staggerItems = document.querySelectorAll('.stagger-item');

    // Setup Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // If the target contains staggered items, activate them too
                if (entry.target.classList.contains('messages')) {
                    staggerItems.forEach(item => item.classList.add('active'));
                }

                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));

    // Initial check for elements already in viewport
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
                if (el.classList.contains('messages')) {
                    staggerItems.forEach(item => item.classList.add('active'));
                }
            }
        });
    }, 100);

    // 2. Confetti Effect on Button Click
    const btnConfetti = document.getElementById('btn-confetti');

    // Custom confetti function using the canvas-confetti library loaded via CDN
    const fireConfetti = () => {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // Fire from two sides
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#6366f1', '#ec4899', '#8b5cf6', '#fcd34d']
            }));
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#6366f1', '#ec4899', '#8b5cf6', '#fcd34d']
            }));
        }, 250);

        // Single initial burst from center
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#6366f1', '#ec4899', '#8b5cf6', '#ffffff']
        });
    };

    if (btnConfetti) {
        btnConfetti.addEventListener('click', (e) => {
            e.preventDefault();

            // Button click animation
            btnConfetti.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btnConfetti.style.transform = '';
            }, 150);

            // Change text temporarily Document
            const span = btnConfetti.querySelector('span');
            const originalText = span.textContent;
            span.textContent = 'ส่งความคิดถึง 🚀';

            fireConfetti();

            setTimeout(() => {
                span.textContent = originalText;
                triggerSpaceJourney();
            }, 3000);
        });
    }

    // 4. Space Journey Animation
    function triggerSpaceJourney() {
        // Create an overlay container
        const overlay = document.createElement('div');
        overlay.className = 'space-overlay';

        // Rocket Element
        const rocket = document.createElement('div');
        rocket.className = 'rocket';
        rocket.innerHTML = '<i class="fa-solid fa-rocket"></i>';

        // Dinosaur Element
        const dino = document.createElement('div');
        dino.className = 'dino';
        dino.innerHTML = '<i class="fa-solid fa-dragon"></i>';

        // Message Text
        const message = document.createElement('h1');
        message.className = 'space-message';
        message.innerText = 'ผมจะไปดาวอังคารกับพี่เต้ 🔥';

        // Append elements
        overlay.appendChild(rocket);
        overlay.appendChild(dino);
        overlay.appendChild(message);
        document.body.appendChild(overlay);

        // Trigger animations by adding active class
        setTimeout(() => {
            overlay.classList.add('active');
        }, 100);

        // Remove after animation completes
        setTimeout(() => {
            overlay.classList.remove('active');
            setTimeout(() => {
                overlay.remove();
            }, 1000);
        }, 7000);
    }

    // 3. Subtle Parallax for Background Shapes on Mouse Move
    const shapes = document.querySelectorAll('.bg-shape');

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 20;
            const x = mouseX * speed;
            const y = mouseY * speed;
            shape.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
});
