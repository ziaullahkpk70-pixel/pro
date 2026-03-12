document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Language Switching Logic
    const langBtn = document.getElementById('lang-switch');
    const body = document.body;
    let currentLang = 'en';

    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ur' : 'en';
        body.classList.toggle('urdu');
        langBtn.textContent = currentLang === 'en' ? 'Urdu' : 'English';
        
        // Update all elements with data attributes
        document.querySelectorAll('[data-en]').forEach(el => {
            el.textContent = el.getAttribute(`data-${currentLang}`);
        });

        // Update Nav Links specifically if needed (though the above handles it)
        lucide.createIcons(); // Refresh icons if any were replaced by text
    });

    // Reveal animations on scroll
    const reveals = document.querySelectorAll('section, .glass-card, .blog-card');
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // Contact Form simple submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert(currentLang === 'en' ? 'Message sent successfully!' : 'پیغام کامیابی کے ساتھ بھیج دیا گیا ہے!');
            contactForm.reset();
        });
    }
});
