
document.addEventListener('DOMContentLoaded', function () {
    // Initialize page loader
    const loader = document.createElement('div');
    loader.className = 'loader-overlay';
    loader.innerHTML = `
    <div class="modern-loader">
        <div class="dot dot1"></div>
        <div class="dot dot2"></div>
        <div class="dot dot3"></div>
        <div class="dot dot3"></div>
        <div class="dot dot3"></div>
    </div>`;
    document.body.appendChild(loader);

    // Hide loader after page loads with smooth animation
    window.addEventListener('load', function () {
        setTimeout(function () {
            loader.classList.add('fade-out');
            setTimeout(function () {
                loader.remove();
            }, 600);
        }, 800);
    });

    // ===== BACK TO TOP BUTTON =====
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top-btn';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);

    // Show/hide back-to-top button based on scroll position
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Initialize scroll animations with Intersection Observer
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -100px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // Staggered animation for value cards
    const valueCards = document.querySelectorAll('.value-card');
    valueCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.5s ease ${0.1 * index}s, transform 0.5s ease ${0.1 * index}s`;

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 300);
    });

    // Hover effect for team photo
    const teamPhoto = document.querySelector('.team-photo-container');
    if (teamPhoto) {
        teamPhoto.addEventListener('mouseenter', function () {
            this.querySelector('.team-photo-caption').style.right = '20px';
        });

        teamPhoto.addEventListener('mouseleave', function () {
            this.querySelector('.team-photo-caption').style.right = '-20px';
        });
    }

    // Animate on scroll for mission section elements
    const missionElements = document.querySelectorAll('.mission-section .col-lg-6');
    if (missionElements.length >= 2) {
        missionElements[0].classList.add('animate-slide-right');
        missionElements[1].classList.add('animate-slide-left');
    }

    // Dynamic counter for statistics (if needed)
    function startCounter() {
        const counters = document.querySelectorAll('.counter');
        const speed = 200;

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/,/g, '');
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment).toLocaleString();
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };

            updateCount();
        });
    }

    // Initialize counters when they come into view
    const counterSection = document.querySelector('.counter-section');
    if (counterSection) {
        const counterObserver = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) {
                startCounter();
                counterObserver.unobserve(counterSection);
            }
        }, { threshold: 0.5 });

        counterObserver.observe(counterSection);
    }

    // Parallax effect for page header
    window.addEventListener('scroll', function () {
        const pageHeader = document.querySelector('.page-header');
        if (pageHeader) {
            const scrollPosition = window.scrollY;
            pageHeader.style.backgroundPosition = `center ${scrollPosition * 0.4}px`;
        }
    });

    // Add accent animation to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    

    // Add particles background to sections (optional)
    function initParticles() {
        const sections = document.querySelectorAll('.values-section, .cta');

        sections.forEach((section, index) => {
            const particlesContainer = document.createElement('div');
            particlesContainer.className = `particles-container particles-${index}`;
            particlesContainer.style.position = 'absolute';
            particlesContainer.style.top = '0';
            particlesContainer.style.left = '0';
            particlesContainer.style.width = '100%';
            particlesContainer.style.height = '100%';
            particlesContainer.style.overflow = 'hidden';
            particlesContainer.style.zIndex = '0';

            section.style.position = 'relative';
            section.insertBefore(particlesContainer, section.firstChild);

            // Create particles
            for (let i = 0; i < 15; i++) {
                const particle = document.createElement('div');
                const size = Math.random() * 10 + 5;

                particle.style.position = 'absolute';
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.borderRadius = '50%';
                particle.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                particle.style.top = `${Math.random() * 100}%`;
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.animationDuration = `${Math.random() * 20 + 10}s`;
                particle.style.animationDelay = `${Math.random() * 5}s`;
                particle.style.animationIterationCount = 'infinite';
                particle.style.animationName = 'float';
                particle.style.animationTimingFunction = 'linear';

                particlesContainer.appendChild(particle);
            }
        });

        // Add keyframes for floating animation
        const style = document.createElement('style');
        style.innerHTML = `
    @keyframes float {
        0% { transform: translate(0, 0); }
        25% { transform: translate(50px, 50px); }
        50% { transform: translate(100px, 0); }
        75% { transform: translate(50px, -50px); }
        100% { transform: translate(0, 0); }
    }
`;
        document.head.appendChild(style);
    }

    // Uncomment to enable particles
    initParticles();
});
