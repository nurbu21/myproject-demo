// Instructors Page Specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Instructor Cards Animation on Scroll
    const instructorCards = document.querySelectorAll('.instructor-card');
    
    function checkScroll() {
        instructorCards.forEach((card, index) => {
            const cardTop = card.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight * 0.8;
            
            if (cardTop < triggerPoint) {
                // Add staggered animation delay
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * 100);
            }
        });
    }
    
    if (instructorCards.length > 0) {
        // Add initial class
        instructorCards.forEach(card => {
            card.classList.add('instructor-hidden');
        });
        
        // Check on scroll
        window.addEventListener('scroll', checkScroll);
        
        // Check on initial load
        checkScroll();
    }
    
    // Expertise Badges Hover Effect
    const expertiseBadges = document.querySelectorAll('.expertise-badge');
    
    if (expertiseBadges.length > 0) {
        expertiseBadges.forEach(badge => {
            badge.addEventListener('mouseenter', () => {
                badge.classList.add('badge-highlight');
            });
            
            badge.addEventListener('mouseleave', () => {
                badge.classList.remove('badge-highlight');
            });
        });
    }
    
    // Instructor Social Links Animation
    const socialLinks = document.querySelectorAll('.instructor-social a');
    
    if (socialLinks.length > 0) {
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                link.classList.add('social-pulse');
            });
            
            link.addEventListener('mouseleave', () => {
                link.classList.remove('social-pulse');
            });
        });
    }
    
    // Instructor Bio Expand/Collapse (for mobile)
    const instructorBios = document.querySelectorAll('.instructor-bio');
    
    function setupBioToggle() {
        if (window.innerWidth < 768) {
            instructorBios.forEach(bio => {
                const originalText = bio.textContent;
                
                if (originalText.length > 100 && !bio.classList.contains('processed')) {
                    const shortText = originalText.substring(0, 100) + '...';
                    const readMoreBtn = document.createElement('button');
                    readMoreBtn.className = 'read-more-btn';
                    readMoreBtn.textContent = 'Read More';
                    
                    bio.textContent = shortText;
                    bio.appendChild(readMoreBtn);
                    bio.classList.add('processed');
                    bio.dataset.fullText = originalText;
                    
                    readMoreBtn.addEventListener('click', function() {
                        if (bio.classList.contains('expanded')) {
                            bio.textContent = shortText;
                            bio.appendChild(readMoreBtn);
                            readMoreBtn.textContent = 'Read More';
                            bio.classList.remove('expanded');
                        } else {
                            bio.textContent = bio.dataset.fullText;
                            bio.appendChild(readMoreBtn);
                            readMoreBtn.textContent = 'Read Less';
                            bio.classList.add('expanded');
                        }
                    });
                }
            });
        } else {
            // Reset for larger screens
            instructorBios.forEach(bio => {
                if (bio.classList.contains('processed')) {
                    bio.textContent = bio.dataset.fullText;
                    bio.classList.remove('processed', 'expanded');
                }
            });
        }
    }
    
    // Run on load and resize
    setupBioToggle();
    window.addEventListener('resize', setupBioToggle);
    
    // Apply to Teach Button Animation
    const applyBtn = document.querySelector('.join-team-section .btn');
    
    if (applyBtn) {
        applyBtn.addEventListener('mouseenter', () => {
            applyBtn.classList.add('btn-pulse');
        });
        
        applyBtn.addEventListener('mouseleave', () => {
            applyBtn.classList.remove('btn-pulse');
        });
    }
});