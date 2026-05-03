// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Page loader
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = '<div class="loader-icon"></div>';
    document.body.appendChild(loader);

    // Hide loader after page loads
    window.addEventListener('load', function () {
        setTimeout(function () {
            loader.classList.add('hidden');
            document.body.classList.add('page-transition');
        }, 500);
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Reveal elements on scroll
        revealElements();

        // Show/hide scroll to top button
        toggleScrollTopButton();
    });

    // Add scroll to top button
    const scrollTopBtn = document.createElement('div');
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollTopBtn);

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    function toggleScrollTopButton() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }

    // Add reveal class to elements for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('reveal');
    });

    // Add additional reveal elements
    const elementsToReveal = document.querySelectorAll('.counselor-card, .card, .col-lg-4');
    elementsToReveal.forEach(element => {
        element.classList.add('reveal');
    });

    // Check which elements are in viewport and animate them
    function revealElements() {
        const reveals = document.querySelectorAll('.reveal');

        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < window.innerHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    }

    // Run once on load to reveal elements already in viewport
    revealElements();

    // Animate counselor cards on hover
    const counselorCards = document.querySelectorAll('.counselor-card');
    counselorCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = 'var(--shadow-medium)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-light)';
        });
    });

   
    // Add dropdown hover effect for desktop
    const dropdowns = document.querySelectorAll('.dropdown');

    if (window.innerWidth > 992) {
        dropdowns.forEach(dropdown => {
            dropdown.addEventListener('mouseenter', function () {
                this.querySelector('.dropdown-menu').style.display = 'block';
                setTimeout(() => {
                    this.querySelector('.dropdown-menu').style.opacity = '1';
                    this.querySelector('.dropdown-menu').style.transform = 'translateY(0)';
                }, 10);
            });

            dropdown.addEventListener('mouseleave', function () {
                this.querySelector('.dropdown-menu').style.opacity = '0';
                this.querySelector('.dropdown-menu').style.transform = 'translateY(10px)';
                setTimeout(() => {
                    this.querySelector('.dropdown-menu').style.display = 'none';
                }, 300);
            });
        });
    }

    // Animate header elements
    animateHeader();

    function animateHeader() {
        const header = document.querySelector('.page-header');
        if (header) {
            const title = header.querySelector('h1');
            const lead = header.querySelector('.lead');

            title.style.opacity = '0';
            lead.style.opacity = '0';

            setTimeout(() => {
                title.style.animation = 'fadeInDown 1s ease forwards';
            }, 300);

            setTimeout(() => {
                lead.style.animation = 'fadeInUp 1s ease forwards';
            }, 800);
        }
    }
});
