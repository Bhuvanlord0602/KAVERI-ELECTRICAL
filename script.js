document.addEventListener('DOMContentLoaded', () => {
    // --- Header & Sticky Functionality ---
    const header = document.getElementById('main-header');
    const heroSection = document.getElementById('home');
    
    // Check if elements exist before trying to get offsetHeight
    const heroHeight = heroSection ? heroSection.offsetHeight : 0; 

    function updateHeaderSticky() {
        if (window.scrollY > heroHeight * 0.1 && header) {
            header.classList.add('sticky');
        } else if (header) {
            header.classList.remove('sticky');
        }
    }

    window.addEventListener('scroll', updateHeaderSticky);
    updateHeaderSticky(); // Run on load

    // --- Hero Section Slider ---
    const slides = document.querySelectorAll('.hero-slider .slide');
    const navDots = document.querySelectorAll('.slider-nav .nav-dot');
    let currentSlideIndex = 0;
    
    if (slides.length > 0) { // Only run slider logic if slides exist
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active-slide'));
            navDots.forEach(dot => dot.classList.remove('active'));

            slides[index].classList.add('active-slide');
            navDots[index].classList.add('active');
            currentSlideIndex = index;
        }

        function nextSlide() {
            let newIndex = (currentSlideIndex + 1) % slides.length;
            showSlide(newIndex);
        }

        let slideInterval = setInterval(nextSlide, 5000); // Auto-slide every 5 seconds

        navDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const slideIndex = parseInt(dot.getAttribute('data-slide'));
                clearInterval(slideInterval);
                showSlide(slideIndex);
                slideInterval = setInterval(nextSlide, 5000);
            });
        });
    }

    // --- Service Tabs Functionality ---
    const tabButtons = document.querySelectorAll('.service-tabs .tab-button');
    const tabContents = document.querySelectorAll('.service-tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });

    // --- Mobile Menu Toggle Functionality ---
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileLinks = document.querySelectorAll('.mobile-navbar .nav-link, .mobile-cta'); // Include CTA

    if (menuToggleBtn && mobileMenuOverlay) { // Check if mobile menu elements exist
        const toggleMenu = () => {
            mobileMenuOverlay.classList.toggle('open');
            // Prevent scrolling on the main body when menu is open
            document.body.style.overflow = mobileMenuOverlay.classList.contains('open') ? 'hidden' : 'auto';
        };

        menuToggleBtn.addEventListener('click', toggleMenu);
        closeMenuBtn.addEventListener('click', toggleMenu);

        // Close menu when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Determine the height of the current header for offset
                const headerHeight = document.querySelector('.header') ? document.querySelector('.header').offsetHeight : 0;
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // --- Scroll Reveal Animation Logic ---
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    document.querySelectorAll('[data-animate]').forEach(element => {
        observer.observe(element);
    });
});