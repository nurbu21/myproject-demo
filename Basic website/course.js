// Courses Page Specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Course Category Filtering
    const categoryBadges = document.querySelectorAll('.category-badge');
    const courseCards = document.querySelectorAll('.course-card');
    
    if (categoryBadges.length > 0 && courseCards.length > 0) {
        categoryBadges.forEach(badge => {
            badge.addEventListener('click', () => {
                // Remove active class from all badges
                categoryBadges.forEach(b => b.classList.remove('active'));
                
                // Add active class to clicked badge
                badge.classList.add('active');
                
                const category = badge.textContent.trim();
                
                // Filter courses based on category
                courseCards.forEach(card => {
                    const courseCategory = card.querySelector('.course-category').textContent.trim();
                    
                    if (category === 'All Courses' || courseCategory === category) {
                        card.style.display = 'block';
                        card.classList.remove('filtered');
                        
                        // Add a slight delay for animation
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('filtered');
                        
                        // Add a slight delay before hiding
                        setTimeout(() => {
                            card.style.opacity = '0.5';
                            card.style.transform = 'scale(0.95)';
                        }, 50);
                    }
                });
            });
        });
    }
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            if (question && answer) {
                question.addEventListener('click', () => {
                    
                    const isActive = item.classList.toggle('active');
                    
                    
                    const icon = question.querySelector('.faq-toggle i');
                    if (icon) {
                        if (isActive) {
                            icon.classList.remove('fa-plus');
                            icon.classList.add('fa-minus');
                        } else {
                            icon.classList.remove('fa-minus');
                            icon.classList.add('fa-plus');
                        }
                    }
                    
                    // Toggle answer visibility with animation
                    if (isActive) {
                        answer.style.display = 'block';
                        answer.style.maxHeight = answer.scrollHeight + 'px';
                    } else {
                        answer.style.maxHeight = '0';
                        setTimeout(() => {
                            answer.style.display = 'none';
                        }, 300); // Match transition duration
                    }
                });
            }
        });
    }
    
    
    const scheduleRows = document.querySelectorAll('.schedule-table tbody tr');
    
    if (scheduleRows.length > 0) {
        scheduleRows.forEach(row => {
            row.addEventListener('mouseenter', () => {
                row.classList.add('highlight');
            });
            
            row.addEventListener('mouseleave', () => {
                row.classList.remove('highlight');
            });
        });
    }
    
    
    const ratingStars = document.querySelectorAll('.course-rating i');
    
    if (ratingStars.length > 0) {
        ratingStars.forEach(star => {
            star.addEventListener('mouseenter', () => {
                star.classList.add('pulse');
            });
            
            star.addEventListener('mouseleave', () => {
                star.classList.remove('pulse');
            });
        });
    }
});