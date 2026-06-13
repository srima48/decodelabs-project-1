/**
 * AI & Data Science Portfolio Website
 * JavaScript Interactions
 * Author: Srimathi
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize All Core Features ---
    initNavbarScroll();
    initTypewriter();
    initHeroParticles();
    initSkillFillObserver();
    initContactForm();
    initActiveLinkObserver();
});

/**
 * 1. Navbar Scroll Effect
 * Toggles a class on the navbar when the page is scrolled to add glass styling
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

/**
 * 2. Custom Typewriter Animation
 * Cycles through roles with typing, pausing, and deleting effects
 */
function initTypewriter() {
    const textElement = document.querySelector('.hero-typed-text');
    if (!textElement) return;

    const roles = [
        'Data Analyst',
        'Machine Learning Engineer',
        'Full Stack Developer'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            // Remove character
            textElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add character
            textElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // Handle transitions between typing and deleting
        if (!isDeleting && charIndex === currentRole.length) {
            // Word fully typed, pause before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Word fully deleted, move to next role
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Short pause before typing next
        }

        setTimeout(type, typingSpeed);
    }

    // Start typewriter loop
    setTimeout(type, 500);
}

/**
 * 3. Hero Section Background Particles
 * Generates floating light elements representing data packets
 */
function initHeroParticles() {
    const container = document.querySelector('.particles-container');
    if (!container) return;

    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    // Randomize properties
    const size = Math.random() * 8 + 4; // 4px to 12px
    const left = Math.random() * 100; // 0% to 100%
    const duration = Math.random() * 15 + 10; // 10s to 25s
    const delay = Math.random() * -20; // Starts immediately at random progression

    // Styles
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    // Color theme matches blue or green
    if (Math.random() > 0.5) {
        particle.style.background = 'radial-gradient(circle, rgba(14, 165, 233, 0.6) 0%, rgba(14, 165, 233, 0) 70%)';
        particle.style.boxShadow = '0 0 10px rgba(14, 165, 233, 0.2)';
    } else {
        particle.style.background = 'radial-gradient(circle, rgba(16, 185, 129, 0.6) 0%, rgba(16, 185, 129, 0) 70%)';
        particle.style.boxShadow = '0 0 10px rgba(16, 185, 129, 0.2)';
    }

    container.appendChild(particle);
}

/**
 * 4. Intersection Observer for Skills Bar
 * Triggers loading animation when skills cards become visible
 */
function initSkillFillObserver() {
    const fillBars = document.querySelectorAll('.skill-level-fill');
    if (fillBars.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetLevel = bar.getAttribute('data-level');
                bar.style.width = `${targetLevel}%`;
                observer.unobserve(bar); // Run animation once
            }
        });
    }, { threshold: 0.1 });

    fillBars.forEach(bar => observer.observe(bar));
}

/**
 * 5. Dynamic Active Link Highlight on Scroll
 * Highlights the current navbar item based on section currently in view
 */
function initActiveLinkObserver() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Center-focused triggers
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));
}

/**
 * 6. Contact Form Processing
 * Performs form validation and mock AJAX submission animations
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const alertBox = document.getElementById('submitAlert');
    if (!form || !alertBox) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple front-end validation
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        const submitBtn = form.querySelector('button[type="submit"]');

        if (!name || !email || !message) {
            showFormFeedback('Please fill out all fields.', 'danger');
            return;
        }

        if (!validateEmail(email)) {
            showFormFeedback('Please enter a valid email address.', 'danger');
            return;
        }

        // Mock Submission state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';

        setTimeout(() => {
            // Success State
            submitBtn.innerHTML = '<i class="bi bi-check2-circle me-2"></i>Message Sent!';
            submitBtn.classList.remove('btn-glow-primary');
            submitBtn.style.backgroundColor = 'var(--color-green)';
            submitBtn.style.borderColor = 'var(--color-green)';
            
            showFormFeedback('Thank you, Srimathi has received your message! She will get back to you shortly.', 'success');
            form.reset();

            // Reset button to default state after 4 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                submitBtn.className = 'btn btn-glow-primary py-3 px-5';
                submitBtn.style = '';
            }, 4000);

        }, 1800); // 1.8 second delay mock
    });

    function showFormFeedback(message, type) {
        alertBox.textContent = message;
        alertBox.className = `submit-alert alert-${type}`;
        alertBox.style.display = 'block';

        if (type === 'success') {
            alertBox.classList.add('alert-success');
        } else {
            alertBox.classList.add('alert-danger');
            alertBox.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
            alertBox.style.borderColor = 'rgba(239, 68, 68, 0.2)';
            alertBox.style.color = '#ef4444';
        }

        // Automatically hide errors after 5s, keep success visible
        if (type === 'danger') {
            setTimeout(() => {
                alertBox.style.display = 'none';
            }, 5000);
        }
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}
