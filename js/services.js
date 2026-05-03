// ===== NAVIGATION & SCROLLING =====
document.addEventListener("DOMContentLoaded", function () {
    // Show loader
    const loaderOverlay = document.querySelector('.loader-overlay');
    window.addEventListener('load', function () {
        setTimeout(function () {
            if (loaderOverlay) {
                loaderOverlay.classList.add('fade-out');
            }
            const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in');
            animatedElements.forEach(function (element) {
                element.classList.add('visible');
            });
            const sectionTitles = document.querySelectorAll('.section-title');
            sectionTitles.forEach(function (title) {
                title.classList.add('visible');
            });

            // Trigger reveal animations
            const revealElements = document.querySelectorAll('.reveal');
            revealElements.forEach(function (element) {
                element.classList.add('active');
            });
        }, 800);
    });

    // Scroll animations
    window.addEventListener('scroll', function () {
        const reveals = document.querySelectorAll('.reveal');

        reveals.forEach(function (reveal) {
            const windowHeight = window.innerHeight;
            const elementTop = reveal.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    });


    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            if (targetId !== "#") {
                const target = document.querySelector(targetId);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // Navbar shrink effect on scroll
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("navbar-shrink");
        } else {
            navbar.classList.remove("navbar-shrink");
        }
    });

    // Active navigation highlighting
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100;

        // Get all sections with IDs
        const sections = document.querySelectorAll("section[id], header[id]");
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (sectionId && scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                document.querySelectorAll('.navbar .nav-link').forEach(link => {
                    link.classList.remove('active');
                });

                // Add active class to corresponding nav link
                const activeLink = document.querySelector(`.navbar .nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    // Call on load and scroll
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);

    // Service details toggle with enhanced animations
    const toggleButtons = document.querySelectorAll('[data-bs-toggle="collapse"]');

    toggleButtons.forEach(button => {
        const targetId = button.getAttribute('href');
        const target = document.querySelector(targetId);

        button.addEventListener('click', function () {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });

        // Bootstrap collapse event listeners
        if (target) {
            target.addEventListener('show.bs.collapse', function () {
                // Change the icon when expanding
                const icon = button.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                }
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const serviceCard = button.closest('.service-card');

                if (serviceCard) {
                    window.scrollTo({
                        top: serviceCard.offsetTop - navbarHeight - 20,
                        behavior: 'smooth'
                    });
                }
            });

            target.addEventListener('hide.bs.collapse', function () {
                const icon = button.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            });
        }
    });

    //scroll reveal animation for service cards
    const revealElements = document.querySelectorAll('.service-card, .reveal');
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('animate__fadeInUp');

                const children = element.querySelectorAll('.animate-stagger');
                if (children.length > 0) {
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animate__fadeInUp');
                        }, 100 * index);
                    });
                }
            }
        });
    }
    checkReveal();
    window.addEventListener('scroll', checkReveal);

    //scroll effect
    const scrollFadeElements = document.querySelectorAll('.scroll-fade-in');
    function checkScrollFade() {
        scrollFadeElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (elementPosition < screenPosition) {
                element.classList.add('visible');
            }
        });
    }
    checkScrollFade();

    window.addEventListener('scroll', checkScrollFade);
    // Animate numbers
    const numberElements = document.querySelectorAll('.animate-number');
    function animateNumbers() {
        numberElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (elementPosition < screenPosition && !element.classList.contains('animated')) {
                element.classList.add('animated');

                const finalValue = parseInt(element.getAttribute('data-value'));
                const duration = 2000; // 2 seconds
                const startTime = performance.now();
                function updateNumber(currentTime) {
                    const elapsedTime = currentTime - startTime;
                    if (elapsedTime < duration) {
                        const progress = elapsedTime / duration;
                        const currentValue = Math.floor(progress * finalValue);
                        element.textContent = currentValue.toLocaleString();
                        requestAnimationFrame(updateNumber);
                    } else {
                        element.textContent = finalValue.toLocaleString();
                    }
                }
                requestAnimationFrame(updateNumber);
            }
        });
    }
    animateNumbers();

    // Check on scroll
    window.addEventListener('scroll', animateNumbers);
    const pageHeader = document.querySelector('.page-header');

    if (pageHeader) {
        window.addEventListener('scroll', function () {
            const scrollPosition = window.scrollY;
            const headerContent = pageHeader.querySelector('.container');

            if (headerContent) {
                headerContent.style.transform = `translateY(${scrollPosition * 0.2}px)`;
                headerContent.style.opacity = 1 - (scrollPosition * 0.003);
            }
        });
    }

    //wave animation to the page header
    if (pageHeader && !document.querySelector('.wave-container')) {
        const waveContainer = document.createElement('div');
        waveContainer.className = 'wave-container';

        const waveElement = document.createElement('div');
        waveElement.className = 'wave';

        waveContainer.appendChild(waveElement);
        pageHeader.appendChild(waveContainer);
    }

    //hover effect for all buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 7px 14px rgba(0, 0, 0, 0.1)';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });



    // Mobile menu 
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function () {
            this.classList.add('pulse');
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 500);
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function (event) {
            if (
                navbarCollapse.classList.contains('show') &&
                !navbarCollapse.contains(event.target) &&
                !navbarToggler.contains(event.target)
            ) {
                // Bootstrap's way of closing the navbar
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });

        // Close mobile menu when a nav link is clicked
        const mobileNavLinks = navbarCollapse.querySelectorAll('.nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function () {
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            });
        });
    }

    function addKeyframeAnimation(name, rules) {
        if (document.querySelector(`@keyframes ${name}`)) return;

        const style = document.createElement('style');
        style.textContent = `@keyframes ${name} { ${rules} }`;
        document.head.appendChild(style);
    }

    // Add custom pulse animation for buttons
    addKeyframeAnimation('pulse', `
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
`);

    //'pulse' class dynamically
    const styleElement = document.createElement('style');
    styleElement.textContent = `
    .pulse {
        animation: pulse 0.5s ease forwards;
    }
    `;
    document.head.appendChild(styleElement);
});

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.className = 'back-to-top-btn';
backToTopBtn.setAttribute('aria-label', 'Back to top');
document.body.appendChild(backToTopBtn);

// Show/hide back-to-top button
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
