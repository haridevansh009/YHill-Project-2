document.addEventListener('DOMContentLoaded', function () {
    
    // --- Sticky Navbar & Active Link Highlighting ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- Gallery Modal Logic ---
    const galleryModal = document.getElementById('galleryModal');
    if (galleryModal) {
        galleryModal.addEventListener('show.bs.modal', function (event) {
            const button = event.relatedTarget; // Link that triggered the modal
            const imageUrl = button.getAttribute('href'); // Get URL from href
            const modalImage = galleryModal.querySelector('#modalImage');
            modalImage.src = imageUrl;
        });
    }

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (contactForm.checkValidity()) {
                // Form is valid
                formFeedback.innerHTML = `<div class="alert alert-success" role="alert">Thank you! Your message has been sent.</div>`;
                contactForm.reset();
                contactForm.classList.remove('was-validated');
            } else {
                // Form is invalid
                 formFeedback.innerHTML = `<div class="alert alert-danger" role="alert">Please fill out all required fields correctly.</div>`;
            }
            
            contactForm.classList.add('was-validated');
        }, false);
    }
    
    // --- Today's Special Badge (Stretch Goal) ---
    // Let's say Wednesday (3) is the special day
    const dayOfWeek = new Date().getDay();
    const specialItem = document.getElementById('special-item');
    
    // Day of week: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    if (dayOfWeek === 3 && specialItem) {
        specialItem.classList.add('is-special');
    }

    // --- Dark Mode Toggle (Stretch Goal) ---
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            themeToggle.checked = true;
        }
    }

    function switchTheme(e) {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    }

    themeToggle.addEventListener('change', switchTheme, false);

});