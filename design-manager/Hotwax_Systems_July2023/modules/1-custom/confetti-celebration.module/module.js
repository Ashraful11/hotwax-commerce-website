(function() {
  'use strict';

  function initConfetti() {
    var container = document.querySelector('.confetti-celebration-module');
    if (!container) return;

    var config = {
      trigger: container.getAttribute('data-trigger') || 'onload',
      delay: parseInt(container.getAttribute('data-delay')) || 500,
      duration: parseInt(container.getAttribute('data-duration')) || 3000,
      particleCount: parseInt(container.getAttribute('data-particle-count')) || 150,
      colors: (container.getAttribute('data-colors') || '#ff0000,#00ff00,#0000ff,#ffff00,#ff00ff,#00ffff').split(','),
      buttonSelector: container.getAttribute('data-button-selector') || '.celebration-trigger',
      scrollPercentage: parseInt(container.getAttribute('data-scroll-percentage')) || 50
    };

    var hasTriggered = false;

    function createConfetti() {
      var colors = config.colors;
      var particleCount = config.particleCount;
      var duration = config.duration;

      for (var i = 0; i < particleCount; i++) {
        (function(index) {
          setTimeout(function() {
            var particle = document.createElement('div');
            particle.className = 'confetti-particle';
            
            var startX = Math.random() * window.innerWidth;
            var startY = -20;
            var endX = startX + (Math.random() - 0.5) * 200;
            var endY = window.innerHeight + 20;
            var rotation = Math.random() * 360;
            var color = colors[Math.floor(Math.random() * colors.length)];
            var size = Math.random() * 8 + 6;
            
            particle.style.left = startX + 'px';
            particle.style.top = startY + 'px';
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.backgroundColor = color;
            particle.style.transform = 'rotate(' + rotation + 'deg)';
            
            document.body.appendChild(particle);
            
            setTimeout(function() {
              particle.style.transition = 'all ' + (duration / 1000) + 's ease-out';
              particle.style.opacity = '1';
              particle.style.left = endX + 'px';
              particle.style.top = endY + 'px';
              particle.style.transform = 'rotate(' + (rotation + 720) + 'deg)';
            }, 10);
            
            setTimeout(function() {
              particle.style.opacity = '0';
            }, duration - 500);
            
            setTimeout(function() {
              if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
              }
            }, duration);
          }, index * 10);
        })(i);
      }
    }

    function triggerConfetti() {
      if (hasTriggered && config.trigger !== 'button') return;
      hasTriggered = true;
      createConfetti();
    }

    if (config.trigger === 'onload') {
      setTimeout(triggerConfetti, config.delay);
    } else if (config.trigger === 'scroll') {
      window.addEventListener('scroll', function() {
        var scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        if (scrollPercent >= config.scrollPercentage) {
          triggerConfetti();
        }
      }, { passive: true });
    } else if (config.trigger === 'button') {
      var buttons = document.querySelectorAll(config.buttonSelector);
      buttons.forEach(function(button) {
        button.addEventListener('click', function() {
          hasTriggered = false;
          triggerConfetti();
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initConfetti);
  } else {
    initConfetti();
  }
})();
