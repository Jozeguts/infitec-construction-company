
function updateCalendly() {
    const counselor = document.getElementById('counselorSelect').value;
    const calendlyContainer = document.querySelector('.calendly-inline-widget');
    
    // Update Calendly URL based on selected counselor
    if (counselor) {
        calendlyContainer.setAttribute('data-url', `https://calendly.com/${counselor}`);
        // Reload the Calendly widget
        Calendly.initInlineWidget({
            url: `https://calendly.com/${counselor}`,
            parentElement: calendlyContainer
        });
    }
}


// Scroll animations
window.addEventListener('scroll', function () {
        // For elements that animate on scroll
        const reveals = document.querySelectorAll('.reveal');

        reveals.forEach(function (reveal) {
            const windowHeight = window.innerHeight;
            const elementTop = reveal.getBoundingClientRect().top;
            const elementVisible = 150; // Adjust as needed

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
