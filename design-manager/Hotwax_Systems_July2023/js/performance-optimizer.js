// Performance Optimizer for HotWax Systems
(function() {
  'use strict';

  // 1. Critical Resource Loading
  function preloadCriticalResources() {
    const criticalImages = document.querySelectorAll('img[data-critical="true"]');
    criticalImages.forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
    });
  }

  // 2. Lazy Loading with Intersection Observer
  function initLazyLoading() {
    if ('IntersectionObserver' in window) {
      const lazyImages = document.querySelectorAll('img[data-src]');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      }, { rootMargin: '50px' });

      lazyImages.forEach(img => imageObserver.observe(img));
    }
  }

  // 3. Reduce Main Thread Work
  function deferNonCritical() {
    requestIdleCallback(() => {
      const nonCritical = document.querySelectorAll('.non-critical');
      nonCritical.forEach(el => {
        el.style.contentVisibility = 'auto';
      });
    });
  }

  // 4. Font Loading Optimization
  function optimizeFonts() {
    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        document.body.classList.add('fonts-loaded');
      });
    }
  }

  // 5. Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    preloadCriticalResources();
    initLazyLoading();
    deferNonCritical();
    optimizeFonts();
  }
})();
