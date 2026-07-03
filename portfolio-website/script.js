document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Navbar Scroll Handler
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // Mobile Navigation Menu Toggle
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-btn');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a navigation item is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // Typewriter Animation
    // ==========================================================================
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const words = JSON.parse(typewriterElement.getAttribute('data-words') || '[]');
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = '';

        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                currentText = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentText = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            typewriterElement.textContent = currentText;

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentWord.length) {
                // Wait at the end of the word before deleting
                typeSpeed = 1500;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                // Move to next word
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400;
            }

            setTimeout(type, typeSpeed);
        }

        // Start typing loop
        setTimeout(type, 800);
    }

    // ==========================================================================
    // Skill Bar Scroll Animation
    // ==========================================================================
    const skillBars = document.querySelectorAll('.skill-bar');
    
    // Store original width percentages from inline styles and reset to 0
    const barWidths = [];
    skillBars.forEach((bar, index) => {
        barWidths[index] = bar.style.width;
        bar.style.width = '0%';
    });

    const animateSkills = () => {
        skillBars.forEach((bar, index) => {
            const rect = bar.getBoundingClientRect();
            // If element is inside the viewport
            if (rect.top >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + 100) {
                bar.style.width = barWidths[index];
            }
        });
    };

    // Run on load and on scroll
    window.addEventListener('scroll', animateSkills);
    setTimeout(animateSkills, 500);

    // ==========================================================================
    // Contact Form Handler (Interactive Feedback)
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Form validation
            if (!name || !email || !message) {
                showFeedback('Please fill out all fields.', 'error');
                return;
            }

            // Simulate email send
            showFeedback('Sending message...', 'info');
            
            setTimeout(() => {
                showFeedback('Thank you, Harshal! Your message has been sent successfully.', 'success');
                contactForm.reset();
            }, 1200);
        });

        function showFeedback(text, status) {
            formFeedback.textContent = text;
            formFeedback.className = 'form-feedback'; // reset
            
            if (status === 'success') {
                formFeedback.classList.add('success');
            } else if (status === 'error') {
                formFeedback.classList.add('error');
            } else {
                formFeedback.style.display = 'block';
                formFeedback.style.color = 'var(--text-secondary)';
            }
        }
    }
});
