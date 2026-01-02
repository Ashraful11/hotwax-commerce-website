(function() {
  'use strict';

  function initSantaFlying() {
    var container = document.querySelector('.santa-flying-module');
    if (!container) return;

    var config = {
      mediaType: container.getAttribute('data-media-type') || 'emoji',
      santaImage: container.getAttribute('data-santa-image') || '',
      santaVideo: container.getAttribute('data-santa-video') || '',
      animationPath: container.getAttribute('data-animation-path') || 'parabola',
      delay: parseInt(container.getAttribute('data-delay')) || 2000,
      duration: parseInt(container.getAttribute('data-duration')) || 8000,
      santaSize: parseInt(container.getAttribute('data-santa-size')) || 100,
      verticalPosition: parseInt(container.getAttribute('data-vertical-position')) || 20,
      repeat: container.getAttribute('data-repeat') === 'true',
      repeatInterval: parseInt(container.getAttribute('data-repeat-interval')) || 30000
    };

    function createSanta() {
      var santa = document.createElement('div');
      santa.className = 'santa-sleigh flying-' + config.animationPath;
      
      if (config.mediaType === 'image' && config.santaImage) {
        var img = document.createElement('img');
        img.src = config.santaImage;
        img.alt = 'Santa';
        img.style.width = config.santaSize + 'px';
        santa.appendChild(img);
      } else if (config.mediaType === 'video' && config.santaVideo) {
        var video = document.createElement('video');
        video.src = config.santaVideo;
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.style.width = config.santaSize + 'px';
        santa.appendChild(video);
      } else {
        santa.textContent = '🎅🛷';
        santa.style.fontSize = config.santaSize + 'px';
      }
      
      var topPosition = (config.verticalPosition / 100) * window.innerHeight;
      santa.style.left = '-150px';
      santa.style.top = topPosition + 'px';
      santa.style.animationDuration = config.duration + 'ms';
      
      document.body.appendChild(santa);
      
      setTimeout(function() {
        santa.style.opacity = '1';
      }, 50);
      
      setTimeout(function() {
        if (santa.parentNode) {
          santa.parentNode.removeChild(santa);
        }
      }, config.duration + 100);
    }

    function startSantaFlight() {
      createSanta();
      
      if (config.repeat) {
        setInterval(function() {
          createSanta();
        }, config.repeatInterval);
      }
    }

    setTimeout(startSantaFlight, config.delay);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSantaFlying);
  } else {
    initSantaFlying();
  }
})();
