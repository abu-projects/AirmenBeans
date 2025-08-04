// Add hover effects to navigation items
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-5px)';
        item.style.transition = 'transform 0.3s ease';
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0)';
        item.style.transition = 'transform 0.3s ease';
    });
});

// Add hover effect to CTA button
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('mouseenter', () => {
    ctaButton.style.transform = 'scale(1.1)';
    ctaButton.style.transition = 'transform 0.3s ease';
});

ctaButton.addEventListener('mouseleave', () => {
    ctaButton.style.transform = 'scale(1)';
    ctaButton.style.transition = 'transform 0.3s ease';
});

// Add hover effect to product pouch
const productPouch = document.querySelector('.product-pouch');
productPouch.addEventListener('mouseenter', () => {
    productPouch.style.transform = 'translateY(-10px)';
    productPouch.style.transition = 'transform 0.3s ease';
});

productPouch.addEventListener('mouseleave', () => {
    productPouch.style.transform = 'translateY(0)';
    productPouch.style.transition = 'transform 0.3s ease';
});

// Add hover effect to radar
const radar = document.querySelector('.radar');
radar.addEventListener('mouseenter', () => {
    radar.style.transform = 'scale(1.05)';
    radar.style.transition = 'transform 0.3s ease';
});

radar.addEventListener('mouseleave', () => {
    radar.style.transform = 'scale(1)';
    radar.style.transition = 'transform 0.3s ease';
});

// Add hover effect to content blocks
const contentBlocks = document.querySelectorAll('.content-block');
contentBlocks.forEach(block => {
    block.addEventListener('mouseenter', () => {
        block.style.transform = 'scale(1.02)';
        block.style.transition = 'transform 0.3s ease';
    });

    block.addEventListener('mouseleave', () => {
        block.style.transform = 'scale(1)';
        block.style.transition = 'transform 0.3s ease';
    });
});

// Add parallax effect to hero section
const hero = document.querySelector('.hero');
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    hero.style.transform = `translateY(${scrollPosition * 0.1}px)`;
});

// Add subtle background animation
const container = document.querySelector('.container');
let animationFrame;
let angle = 0;

function animateBackground() {
    angle = (angle + 0.5) % 360;
    container.style.background = `linear-gradient(${angle}deg, #0a1a2a, #050d18)`;
    animationFrame = requestAnimationFrame(animateBackground);
}

animateBackground();

// Add click effect to CTA button
ctaButton.addEventListener('click', () => {
    ctaButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        ctaButton.style.transform = 'scale(1)';
    }, 200);
});

// Add click effect to navigation items
navItems.forEach(item => {
    item.addEventListener('click', () => {
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
            item.style.transform = 'scale(1)';
        }, 200);
    });
});