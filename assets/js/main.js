

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor or Loader (Loader logic)
window.addEventListener('load', () => {
    const loader = document.querySelector('.luxury-loader');
    if (loader) {
        gsap.to(loader, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => {
                loader.style.display = 'none';
                initAnimations();
            }
        });
    } else {
        initAnimations();
    }
});

// Initialize Animations
function initAnimations() {
    // SplitType for headings
    const splitTypes = document.querySelectorAll('.split-text');
    splitTypes.forEach((char, i) => {
        const text = new SplitType(char, { types: 'chars,words' });
        
        gsap.from(text.chars, {
            scrollTrigger: {
                trigger: char,
                start: 'top 80%',
                end: 'top 20%',
                scrub: false,
                markers: false
            },
            y: 100,
            opacity: 0,
            stagger: 0.05,
            duration: 1.5,
            ease: 'power4.out'
        });
    });

    // AOS Init
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
    });
}

// Sticky Navbar
const navbar = document.querySelector('.navbar-luxury');
window.addEventListener('scroll', () => {
    if(navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Theme and RTL Toggle Logic
// Initialization script to apply saved themes/RTL immediately
(function initSettings() {
    const savedTheme = localStorage.getItem('theme');
    const savedRTL = localStorage.getItem('rtl');
    
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
    if (savedRTL === 'true') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    }
})();

// Call this function once after DOM loads to update icons correctly based on initial state
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.querySelectorAll('.theme-icon').forEach(icon => {
            icon.setAttribute('data-lucide', 'sun');
        });
        if (window.lucide) window.lucide.createIcons();
    }

    // Automatically highlight the active navlink and remove from others
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .dropdown-item');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href === currentPath) {
            link.classList.add('active');
            // Highlight parent dropdown toggle if inside a dropdown
            const parentDropdown = link.closest('.dropdown');
            if (parentDropdown) {
                const toggle = parentDropdown.querySelector('.dropdown-toggle');
                if (toggle) toggle.classList.add('active');
            }
        } else {
            // Remove hardcoded active classes from incorrect links
            link.classList.remove('active');
        }
    });
});

window.toggleTheme = function() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update all theme icons across the page if any
    document.querySelectorAll('.theme-icon').forEach(icon => {
        if (newTheme === 'dark') {
            icon.setAttribute('data-lucide', 'sun');
        } else {
            icon.setAttribute('data-lucide', 'moon');
        }
    });
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
};

window.toggleRTL = function() {
    const html = document.documentElement;
    const dir = html.getAttribute('dir');
    if (dir === 'rtl') {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        localStorage.setItem('rtl', 'false');
    } else {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        localStorage.setItem('rtl', 'true');
    }
};

