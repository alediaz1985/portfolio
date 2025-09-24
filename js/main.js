// Main JavaScript for Portfolio Website
document.addEventListener('DOMContentLoaded', function() {
    // Activate navbar links based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    function setActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100; // Adjust offset as needed
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = '#' + section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === current) {
                link.classList.add('active');
            }
        });
    }
    
    // Set active link on page load
    setActiveLink();
    
    // Set active link on scroll
    window.addEventListener('scroll', setActiveLink);
    
    // Close mobile menu when a nav link is clicked
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
    // Navbar Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Typed.js
    const options = {
        strings: ['Desarrollador Web', 'Diseñador UI UX', 'Developer Full Stack', 'Data Science', ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 1500,
        loop: true
    };
    
    const typed = new Typed('.typed-text', options);

    // Particles.js - Optimized configuration
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 50, // Reduced for better performance
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#0ea2bd'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.5,
                random: false
            },
            size: {
                value: 3,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#0ea2bd',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 4, // Reduced for better performance
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'repulse'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            }
        },
        retina_detect: true
    });

    // Portfolio Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Resume tab switching
    const resumeNavItems = document.querySelectorAll('.resume-nav .nav-item');
    const resumeTabContents = document.querySelectorAll('.resume-content .tab-content');

    resumeNavItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all nav items
            resumeNavItems.forEach(navItem => navItem.classList.remove('active'));
            
            // Add active class to clicked nav item
            item.classList.add('active');
            
            // Hide all tab contents
            resumeTabContents.forEach(content => {
                content.classList.remove('active');
                content.style.display = 'none';
            });
            
            // Show selected tab content
            const tabId = item.getAttribute('data-tab');
            const selectedTab = document.getElementById(tabId);
            selectedTab.style.display = 'block';
            
            // Trigger animation after a small delay
            setTimeout(() => {
                selectedTab.classList.add('active');
            }, 50);
        });
    });

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Update Footer Year
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Contact Form Handler - Frontend only implementation
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission
            
            // Get submit button and show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Reset message area
            formMessage.innerHTML = '';
            formMessage.className = 'form-message';
            
            // Simulate form submission with a delay
            setTimeout(function() {
                // Show success message
                formMessage.className = 'form-message success';
                formMessage.innerHTML = `
                    <div>
                        <i class="fas fa-check-circle" style="margin-right: 10px;"></i>
                        <span>Your message has been sent successfully. We will get back to you soon!</span>
                    </div>
                `;
                
                // Reset form and UI
                contactForm.reset();
                formMessage.scrollIntoView({ behavior: 'smooth' });
                submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
                submitBtn.disabled = false;
            }, 1000); // Reduced delay for better UX
        });
    }
});


// Initialize all Splide sliders
document.addEventListener('DOMContentLoaded', function() {
    // Services slider
    var servicesSlider = new Splide('#services-slider', {
        type: 'loop',
        perPage: 3,
        gap: '3rem',
        autoplay: true,
        breakpoints: {
            1024: {
                perPage: 2,
                gap: '1.5rem',
            },
            768: {
                perPage: 1,
                gap: '1rem',
            },
            480: {
                perPage: 1,
                gap: '0.5rem',
            },
        },
    });
    servicesSlider.mount();

    // Testimonials slider
    var testimonialsSlider = new Splide('#testimonials-slider', {
        type: 'loop',
        perPage: 3,
        gap: '1rem',
        autoplay: true,
        breakpoints: {
            1024: {
                perPage: 2,
                gap: '1.5rem',
            },
            768: {
                perPage: 1,
                gap: '1rem',
            },
            480: {
                perPage: 1,
                gap: '0.5rem',
            },
        },
    });
    testimonialsSlider.mount();
});
