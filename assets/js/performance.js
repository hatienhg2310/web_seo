// Performance optimizations for Positive Healing Music

// Passive event listeners for better scroll performance
document.addEventListener('DOMContentLoaded', function() {
    // Add passive listeners to existing scroll handlers
    const options = { passive: true, capture: false };

    // Optimize wheel and touch events
    document.addEventListener('wheel', function() {}, options);
    document.addEventListener('touchstart', function() {}, options);
    document.addEventListener('touchmove', function() {}, options);

    // Optimize resize events
    window.addEventListener('resize', debounce(function() {
        // Handle resize if needed
    }, 250), options);
});

// Debounce function for performance
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Optimize image loading
function optimizeImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Add both classes so opacity transitions to 1 immediately
                img.classList.add('fade-in');
                requestAnimationFrame(() => img.classList.add('visible'));
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Run optimizations
document.addEventListener('DOMContentLoaded', function() {
    optimizeImages();
});

// Performance monitoring (development only)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    // Log performance metrics
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            console.log('DOM ready time:', perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart, 'ms');
        }, 0);
    });
}
