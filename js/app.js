// js/app.js
import { router, navigateTo } from './router.js';

document.addEventListener('DOMContentLoaded', () => {
    // Intercept clicks on links with data-link
    document.body.addEventListener('click', e => {
        // Find closest anchor tag with data-link attribute
        const target = e.target.closest('[data-link]');
        
        if (target) {
            e.preventDefault();
            navigateTo(target.href);
            
            // Close mobile menu if open
            const navLinks = document.querySelector('.nav-links');
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Handle initial route loading
    router();
    
    // Initial fade in for app content
    requestAnimationFrame(() => {
        document.getElementById('app-content').classList.add('fade-enter-active');
    });
});

// Handle browser back/forward buttons
window.addEventListener('popstate', router);
