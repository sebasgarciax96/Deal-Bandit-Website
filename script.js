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

    // Waitlist Modal functionality
    const modal = document.getElementById('waitlistModal');
    const ctaButtons = document.querySelectorAll('.btn-primary');
    const closeButton = document.querySelector('.modal-close');
    const waitlistForm = document.getElementById('waitlistForm');
    const successMessage = document.getElementById('successMessage');

    // Open modal when CTA buttons are clicked
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling

        // Reset form after a delay
        setTimeout(() => {
            waitlistForm.reset();
            waitlistForm.style.display = 'flex';
            successMessage.style.display = 'none';
        }, 300);
    }

    closeButton.addEventListener('click', closeModal);

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Form submission
    waitlistForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const emailInput = document.getElementById('email');
        const nameInput = document.getElementById('name');
        const emailError = document.getElementById('emailError');
        const submitButton = waitlistForm.querySelector('button[type="submit"]');

        // Clear previous errors
        emailError.classList.remove('visible');
        emailError.textContent = '';

        // Validate email
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email || !emailRegex.test(email)) {
            emailError.textContent = 'Please enter a valid email address';
            emailError.classList.add('visible');
            emailInput.focus();
            return;
        }

        // Disable submit button during submission
        submitButton.disabled = true;
        submitButton.textContent = 'Joining...';

        try {
            // TODO: Replace with your actual backend endpoint or email service
            // Example services: Mailchimp, ConvertKit, EmailOctopus, Google Sheets

            // Simulated API call (replace with real endpoint)
            await new Promise(resolve => setTimeout(resolve, 1000));

            // For now, just log to console
            console.log('Waitlist signup:', {
                email: email,
                name: nameInput.value.trim() || 'Not provided',
                timestamp: new Date().toISOString()
            });

            // Show success message
            waitlistForm.style.display = 'none';
            successMessage.style.display = 'block';

            // Track conversion (if you add analytics later)
            if (window.gtag) {
                window.gtag('event', 'waitlist_signup', {
                    'event_category': 'engagement',
                    'event_label': 'waitlist'
                });
            }

        } catch (error) {
            emailError.textContent = 'Something went wrong. Please try again.';
            emailError.classList.add('visible');
            console.error('Waitlist signup error:', error);
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Join Waitlist';
        }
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
