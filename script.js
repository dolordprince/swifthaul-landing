// Update year in footer
document.addEventListener('DOMContentLoaded', function() {
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Smooth scrolling for anchor links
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

    // Form handling
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simple validation
            const name = form.name.value.trim();
            const email = form.email.value.trim();
            const service = form.service.value;
            const message = form.message.value.trim();

            if (name === '' || email === '' || service === '' || message === '') {
                alert('Please fill in all required fields.');
                return;
            }

            // Here you would typically send data to a server via fetch/AJAX
            // For demo, we'll show an alert and reset the form
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    }
});