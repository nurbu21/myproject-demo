// Enhanced Index Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    
    if (mobileMenuToggle && mobileMenu && mobileMenuClose) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        mobileMenuClose.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        // Close mobile menu when clicking on a nav link
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-list a');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // Header scroll effect
    const header = document.querySelector('.header');
    
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Check on initial load
    
    // Scroll Animation
    const scrollElements = document.querySelectorAll('.feature-card, .course-card, .testimonial-card');
    
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };
    
    const displayScrollElement = (element) => {
        element.classList.add('scroll-animation', 'scrolled');
    };
    
    const hideScrollElement = (element) => {
        element.classList.remove('scrolled');
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el, index) => {
            if (elementInView(el, 1.25)) {
                setTimeout(() => {
                    displayScrollElement(el);
                }, index * 100);
            } else {
                hideScrollElement(el);
            }
        });
    };
    
    if (scrollElements.length > 0) {
        scrollElements.forEach(el => {
            el.classList.add('scroll-animation');
        });
        
        window.addEventListener('scroll', handleScrollAnimation);
        handleScrollAnimation();
    }
    
    // Feature Cards Animation
    const featureCards = document.querySelectorAll('.feature-card');
    
    function checkFeatureScroll() {
        featureCards.forEach((card, index) => {
            const cardTop = card.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight * 0.8;
            
            if (cardTop < triggerPoint) {
                setTimeout(() => {
                    card.classList.add('feature-visible');
                }, index * 150);
            }
        });
    }
    
    if (featureCards.length > 0) {
        featureCards.forEach(card => {
            card.classList.add('feature-hidden');
        });
        
        window.addEventListener('scroll', checkFeatureScroll);
        checkFeatureScroll();
    }
    
    // Course Cards Hover Effect
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const btn = card.querySelector('.btn');
            if (btn) {
                btn.classList.add('pulse');
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const btn = card.querySelector('.btn');
            if (btn) {
                btn.classList.remove('pulse');
            }
        });
    });
    
    // Fix for the CSS file name typo in the HTML
    const cssLink = document.querySelector('link[href="atyle.css"]');
    if (cssLink) {
        cssLink.setAttribute('href', 'index.css');
    }
});
