// Main JavaScript File

//document.addEventListener('DOMContentLoaded', function() {
//    // Mobile Menu Toggle
//    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
//    const mobileMenu = document.querySelector('.mobile-menu');
//    const mobileMenuClose = document.querySelector('.mobile-menu-close');
//    
//    if (mobileMenuToggle && mobileMenu && mobileMenuClose) {
//        mobileMenuToggle.addEventListener('click', function() {
//            mobileMenu.classList.add('active');
//            document.body.style.overflow = 'hidden';
//        });
//        
//        mobileMenuClose.addEventListener('click', function() {
//            mobileMenu.classList.remove('active');
//            document.body.style.overflow = '';
//        });
//        
//        // Close mobile menu when clicking on a nav link
//        const mobileNavLinks = document.querySelectorAll('.mobile-nav-list a');
//        mobileNavLinks.forEach(link => {
//            link.addEventListener('click', () => {
//                mobileMenu.classList.remove('active');
//                document.body.style.overflow = '';
//            });
//        });
//    }
//    
//    // Scroll Animation
//    const scrollElements = document.querySelectorAll('.scroll-animation');
//    
//    const elementInView = (el, dividend = 1) => {
//        const elementTop = el.getBoundingClientRect().top;
//        return (
//            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
//        );
//    };
//    
//    const displayScrollElement = (element) => {
//        element.classList.add('scrolled');
//    };
//    
//    const hideScrollElement = (element) => {
//        element.classList.remove('scrolled');
//    };
//    
//    const handleScrollAnimation = () => {
//        scrollElements.forEach((el) => {
//            if (elementInView(el, 1.25)) {
//                displayScrollElement(el);
//            } else {
//                hideScrollElement(el);
//            }
//        });
//    };
//    
//    if (scrollElements.length > 0) {
//        window.addEventListener('scroll', () => {
//            handleScrollAnimation();
//        });
//        
//        // Initialize on page load
//        handleScrollAnimation();
//    }
//    
//    // FAQ Accordion (if present on the page)
//    const faqItems = document.querySelectorAll('.faq-item');
//    
//    if (faqItems.length > 0) {
//        faqItems.forEach(item => {
//            const question = item.querySelector('.faq-question');
//            
//            if (question) {
//                question.addEventListener('click', () => {
//                    // Toggle active class on clicked item
//                    item.classList.toggle('active');
//                    
//                    // Update icon if present
//                    const icon = question.querySelector('.faq-toggle i');
//                    if (icon) {
//                        if (item.classList.contains('active')) {
//                            icon.classList.remove('fa-plus');
//                            icon.classList.add('fa-minus');
//                        } else {
//                            icon.classList.remove('fa-minus');
//                            icon.classList.add('fa-plus');
//                        }
//                    }
//                });
//            }
//        });
//    }
//    
//    // Add active class to current page in navigation
//    const currentLocation = window.location.pathname;
//    const navLinks = document.querySelectorAll('.nav-list a');
//    const mobileLinks = document.querySelectorAll('.mobile-nav-list a');
//    
//    const setActiveLink = (links) => {
//        links.forEach(link => {
//            const linkPath = link.getAttribute('href');
//            
//            // Check if the current location matches the link path
//            if (currentLocation === linkPath || 
//                (currentLocation.includes(linkPath) && linkPath !== '/')) {
//                link.classList.add('active');
//            } else if (currentLocation === '/' && linkPath === 'index.html') {
//                link.classList.add('active');
//            } else {
//                link.classList.remove('active');
//            }
//        });
//    };
//    
//    setActiveLink(navLinks);
//    setActiveLink(mobileLinks);
//});


