document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const observeOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observeOptions);

    const animatedElements = document.querySelectorAll('.feature-card, .product-display, .hero-text');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Floating eye interaction
    const floatingEye = document.querySelector('.floating-eye');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        const anchor = floatingEye.getBoundingClientRect();
        const anchorX = anchor.left + anchor.width / 2;
        const anchorY = anchor.top + anchor.height / 2;
        
        const angleDeg = angle(mouseX, mouseY, anchorX, anchorY);
        
        const eyeInner = floatingEye.querySelector('svg');
        eyeInner.style.transform = `rotate(${angleDeg}deg)`;
    });

    function angle(cx, cy, ex, ey) {
        const dy = ey - cy;
        const dx = ex - cx;
        const rad = Math.atan2(dy, dx);
        const deg = rad * 180 / Math.PI;
        return deg;
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
