// ============================================
// Main JavaScript File
// Company Presentation Website
// ============================================

/**
 * Initialize all website functionality when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Active Navigation Link Highlighting
    // ============================================
    
    /**
     * Update active navigation link based on current page
     */
    function updateActiveNavLink() {
        const navLinks = document.querySelectorAll('.nav-links a');
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        // Remove active class from all links
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            
            // Get the href and compare with current page
            const linkHref = link.getAttribute('href');
            const linkPage = linkHref.split('/').pop();
            
            // Mark as active if it matches current page
            if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
    
    // Update active link on page load
    updateActiveNavLink();
    
    // ============================================
    // Footer Copyright Year Update
    // ============================================
    
    /**
     * Automatically update copyright year in footer
     */
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
});

