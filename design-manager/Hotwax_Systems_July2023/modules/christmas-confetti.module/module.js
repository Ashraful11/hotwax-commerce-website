(function() {
  'use strict';

  function initChristmasConfetti() {
    var container = document.querySelector('.christmas-confetti-module');
    if (!container) return;

    var config = {
      trigger: container.getAttribute('data-trigger') || 'onload',
      delay: parseInt(container.getAttribute('data-delay')) || 500,
      duration: parseInt(container.getAttribute('data-duration')) || 5000,
      particleCount: parseInt(container.getAttribute('data-particle-count')) || 100,
      effectStyle: container.getAttribute('data-effect-style') || 'snowfall',
      opacity: parseInt(container.getAttribute('data-opacity')) || 100,
      particleSize: parseInt(container.getAttribute('data-particle-size')) || 100
    };

    var effects = {
      snowfall: {
        symbols: ['❄', '❅', '❆'],
        colors: ['#FFFFFF', '#E8F4F8', '#B8D8E8'],
        className: 'snowflake'
      },
      festive: {
        symbols: ['🎄', '🎅', '🎁', '⭐', '🔔', '🦌'],
        colors: ['#FF0000', '#00FF00', '#FFD700', '#FFFFFF'],
        className: 'festive'
      },
      magical: {
        symbols: ['✨', '⭐', '🌟', '💫'],
        colors: ['#FFD700', '#FFA500', '#FFFF00', '#FFFFFF'],
        className: 'star'
      },
      ultimate: {
        symbols: ['❄', '❅', '❆', '🎄', '🎅', '🎁', '⭐', '🔔', '🦌', '✨', '🌟', '💫'],
        colors: ['#FFFFFF', '#E8F4F8', '#FF0000', '#00FF00', '#FFD700', '#FFA500'],
        className: 'ultimate'
      }
    };

    var currentEffect = effects[config.effectStyle];
    var activeParticles = [];
    var animationInterval;

    function createParticle() {
      var particle = document.createElement('div');
      particle.className = 'christmas-particle ' + currentEffect.className;
      
      var symbol = currentEffect.symbols[Math.floor(Math.random() * currentEffect.symbols.length)];
      var color = currentEffect.colors[Math.floor(Math.random() * currentEffect.colors.length)];
      
      var startX = Math.random() * window.innerWidth;
      var startY = -50;
      var endX = startX + (Math.random() - 0.5) * 100;
      var endY = window.innerHeight + 50;
      var size = 24 * (config.particleSize / 100);
      var rotation = Math.random() * 360;
      var duration = config.effectStyle === 'snowfall' ? 
        Math.random() * 3000 + 4000 : 
        Math.random() * 2000 + 3000;
      
      particle.textContent = symbol;
      particle.style.left = startX + 'px';
      particle.style.top = startY + 'px';
      particle.style.fontSize = size + 'px';
      particle.style.color = color;
      particle.style.transform = 'rotate(' + rotation + 'deg)';
      
      document.body.appendChild(particle);
      
      setTimeout(function() {
        particle.style.transition = 'all ' + (duration / 1000) + 's ease-in';
        particle.style.opacity = (config.opacity / 100);
        particle.style.left = endX + 'px';
        particle.style.top = endY + 'px';
        particle.style.transform = 'rotate(' + (rotation + 360) + 'deg)';
      }, 10);
      
      setTimeout(function() {
        particle.style.opacity = '0';
      }, duration - 500);
      
      setTimeout(function() {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
          var index = activeParticles.indexOf(particle);
          if (index > -1) activeParticles.splice(index, 1);
        }
      }, duration);
      
      activeParticles.push(particle);
    }

    function createBurst() {
      var count = config.particleCount;
      for (var i = 0; i < count; i++) {
        (function(index) {
          setTimeout(function() {
            createParticle();
          }, index * 30);
        })(i);
      }
    }

    function startContinuous() {
      animationInterval = setInterval(function() {
        if (activeParticles.length < config.particleCount) {
          createParticle();
        }
      }, 200);
    }

    function stopContinuous() {
      if (animationInterval) {
        clearInterval(animationInterval);
      }
      activeParticles.forEach(function(particle) {
        if (particle.parentNode) {
          particle.style.opacity = '0';
          setTimeout(function() {
            if (particle.parentNode) {
              particle.parentNode.removeChild(particle);
            }
          }, 500);
        }
      });
      activeParticles = [];
    }

    if (config.trigger === 'onload') {
      setTimeout(function() {
        createBurst();
        if (config.duration > 0) {
          setTimeout(stopContinuous, config.duration);
        }
      }, config.delay);
    } else if (config.trigger === 'continuous') {
      setTimeout(function() {
        startContinuous();
        if (config.duration > 0) {
          setTimeout(stopContinuous, config.duration);
        }
      }, config.delay);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChristmasConfetti);
  } else {
    initChristmasConfetti();
  }
})();
