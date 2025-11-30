// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in classes
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-delay');

    fadeElements.forEach(element => {
        // Add the scroll animation class
        element.classList.add('fade-in-scroll');
        observer.observe(element);
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add active state to CTA buttons on click
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Simulate Chrome extension installation
            console.log('Add to Chrome clicked - redirect to Chrome Web Store');
            // In production, replace with actual Chrome Web Store URL
            // window.open('https://chrome.google.com/webstore/detail/your-extension-id', '_blank');
        });
    });

    // Add parallax effect to hero section on scroll
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const heroImage = document.querySelector('.hero-image');

                if (heroImage && scrolled < 800) {
                    heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
                }

                ticking = false;
            });
            ticking = true;
        }
    });

    // Add hover effect to bento cards
    const bentoCards = document.querySelectorAll('.bento-card');
    bentoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = 'var(--color-orange)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.borderColor = 'var(--color-gray-200)';
        });
    });

    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateValue(entry.target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
});

// Animate number counting
function animateValue(element) {
    const text = element.textContent;
    const hasPlus = text.includes('+');
    const hasDollar = text.includes('$');
    const hasM = text.includes('M');
    const hasK = text.includes('K');

    // Extract number
    let number = parseFloat(text.replace(/[^0-9.]/g, ''));

    // Adjust for K and M
    if (hasK) number *= 1000;
    if (hasM) number *= 1000000;

    const duration = 2000;
    const steps = 60;
    const increment = number / steps;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }

        let displayValue = Math.floor(current);

        // Format back to original style
        if (hasM) {
            displayValue = (displayValue / 1000000).toFixed(1);
        } else if (hasK) {
            displayValue = (displayValue / 1000).toFixed(0);
        }

        let formatted = '';
        if (hasDollar) formatted += '$';
        formatted += displayValue;
        if (hasM) formatted += 'M';
        if (hasK) formatted += 'K';
        if (hasPlus) formatted += '+';

        element.textContent = formatted;
    }, duration / steps);
}

// Lazy loading for images (if you add real screenshots later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
