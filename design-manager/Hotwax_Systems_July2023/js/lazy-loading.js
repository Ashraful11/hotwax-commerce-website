/**
 * HotWax Systems - Image Lazy Loading Implementation
 * Optimizes image loading across all modules
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    rootMargin: '50px',
    threshold: 0.1,
    loadingClass: 'lazy-loading',
    loadedClass: 'lazy-loaded',
    errorClass: 'lazy-error'
  };

  // Lazy loading implementation
  function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if (!lazyImages.length) return;

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            loadImage(entry.target);
            imageObserver.unobserve(entry.target);
          }
        });
      }, {
        rootMargin: CONFIG.rootMargin,
        threshold: CONFIG.threshold
      });

      lazyImages.forEach(img => {
        img.classList.add(CONFIG.loadingClass);
        imageObserver.observe(img);
      });
    } else {
      // Fallback for older browsers
      lazyImages.forEach(loadImage);
    }
  }

  // Load individual image
  function loadImage(img) {
    const src = img.dataset.src;
    if (!src) return;

    img.classList.add(CONFIG.loadingClass);
    
    img.onload = function() {
      img.classList.remove(CONFIG.loadingClass);
      img.classList.add(CONFIG.loadedClass);
    };
    
    img.onerror = function() {
      img.classList.remove(CONFIG.loadingClass);
      img.classList.add(CONFIG.errorClass);
    };
    
    img.src = src;
    img.removeAttribute('data-src');
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLazyLoading);
  } else {
    initLazyLoading();
  }

  // Re-initialize for dynamic content (Isotope, sliders)
  window.reinitLazyLoading = initLazyLoading;

})();
