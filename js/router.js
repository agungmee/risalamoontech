// js/router.js
import { HomeView, ServicesView, ContactView, NotFoundView } from './views.js';

const routes = [
    { path: '/', view: HomeView },
    { path: '/layanan', view: ServicesView },
    { path: '/kontak', view: ContactView },
];

export const router = async () => {
    // Test each route for potential match
    const potentialMatches = routes.map(route => {
        return {
            route: route,
            isMatch: location.pathname === route.path
        };
    });

    let match = potentialMatches.find(potentialMatch => potentialMatch.isMatch);

    if (!match) {
        match = {
            route: { path: location.pathname, view: NotFoundView },
            isMatch: true
        };
    }

    const appContent = document.getElementById('app-content');
    
    // Add transition effect: fade out
    appContent.classList.remove('fade-enter-active');
    
    setTimeout(() => {
        // Change html content
        appContent.innerHTML = match.route.view();
        
        // Scroll to top on route change
        window.scrollTo(0,0);
        
        // Fade in
        requestAnimationFrame(() => {
            appContent.classList.add('fade-enter-active');
        });
        
        updateActiveNavLinks();
    }, 200); // Wait for fade out to complete (matches CSS transition)
};

const updateActiveNavLinks = () => {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === location.pathname) {
            link.classList.add('active');
        }
    });
};

export const navigateTo = url => {
    history.pushState(null, null, url);
    router();
};
