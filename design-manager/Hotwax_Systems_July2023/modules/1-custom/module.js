/**
 * Split Screen Hero Module with Progressive Text Animation
 * Syncs video playback with scroll position and reveals text progressively
 */

(function() {
    'use strict';

    /**
     * Initialize all split screen hero modules on the page
     */
    function initAllSplitScreenModules() {
        const modules = document.querySelectorAll('.split-scroll-container');

        modules.forEach(function(moduleContainer) {
            initSplitScreenAnimation(moduleContainer);
        });
    }

    /**
     * Initialize single split screen animation instance
     * @param {HTMLElement} container - The scroll container element
     */
    function initSplitScreenAnimation(container) {
        const video = container.querySelector('.scroll-video-split');
        const textBlocks = container.querySelectorAll('.text-block');

        if (!container || !video) {
            console.warn('Split Screen Hero: Missing required elements');
            return;
        }

        // Get animation settings from data attributes
        const smoothness = parseFloat(video.getAttribute('data-smoothness')) || 0.1;
        const minScale = parseFloat(video.getAttribute('data-min-scale')) || 0.9;
        const maxScale = parseFloat(video.getAttribute('data-max-scale')) || 1.2;

        // Smooth scrolling variables
        let targetProgress = 0;
        let currentProgress = 0;
        let currentTime = 0;
        let animationFrameId = null;
        let isInitialized = false;

        /**
         * Calculate scroll progress for this container
         * @returns {number} Progress value between 0 and 1
         */
        function calculateScrollProgress() {
            const containerTop = container.getBoundingClientRect().top + window.pageYOffset;
            const containerHeight = container.offsetHeight;
            const scrollPosition = window.pageYOffset;
            const windowHeight = window.innerHeight;

            const progress = Math.max(0, Math.min(1,
                (scrollPosition - containerTop) / (containerHeight - windowHeight)
            ));

            return progress;
        }

        /**
         * Update text block visibility based on scroll progress
         * Only show the active text block for the current progress
         */
        function updateTextBlocks() {
            // Find which block should be visible based on current progress
            let activeBlock = null;
            let activeIndex = -1;

            // Loop through all blocks to find the highest threshold that's been passed
            textBlocks.forEach(function(block, index) {
                const threshold = parseFloat(block.getAttribute('data-progress')) || 0;

                if (currentProgress >= threshold) {
                    if (activeIndex === -1 || threshold > parseFloat(textBlocks[activeIndex].getAttribute('data-progress'))) {
                        activeBlock = block;
                        activeIndex = index;
                    }
                }
            });

            // Show only the active block, hide all others
            textBlocks.forEach(function(block) {
                if (block === activeBlock) {
                    if (!block.classList.contains('visible')) {
                        block.classList.add('visible');
                    }
                } else {
                    if (block.classList.contains('visible')) {
                        block.classList.remove('visible');
                    }
                }
            });
        }

        /**
         * Update video scale based on scroll progress
         */
        function updateVideoScale() {
            // Video scaling disabled - video stays at 100% scale
            // const videoScale = minScale + (currentProgress * (maxScale - minScale));
            // video.style.transform = 'scale(' + videoScale + ')';
        }

        /**
         * Smooth animation loop using requestAnimationFrame
         */
        function smoothUpdate() {
            // Linear interpolation for smooth transitions
            currentProgress += (targetProgress - currentProgress) * smoothness;

            // Update video currentTime with smooth progress
            if (video.duration) {
                const targetTime = currentProgress * video.duration;
                currentTime += (targetTime - currentTime) * smoothness;

                // Only update if difference is significant (prevents micro-updates)
                if (Math.abs(video.currentTime - currentTime) > 0.01) {
                    video.currentTime = currentTime;
                }
            }

            // Update text blocks visibility
            updateTextBlocks();

            // Update video scale
            updateVideoScale();

            // Continue the animation loop
            animationFrameId = requestAnimationFrame(smoothUpdate);
        }

        /**
         * Handle scroll events with throttling
         */
        let ticking = false;
        function onScroll() {
            if (!ticking && isInitialized) {
                window.requestAnimationFrame(function() {
                    targetProgress = calculateScrollProgress();
                    ticking = false;
                });
                ticking = true;
            }
        }

        /**
         * Handle window resize events
         */
        let resizeTimeout;
        function onResize() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(function() {
                if (isInitialized) {
                    targetProgress = calculateScrollProgress();
                }
            }, 100);
        }

        /**
         * Initialize video and start animation
         */
        function initializeVideo() {
            if (video.readyState >= 1) { // HAVE_METADATA or greater
                isInitialized = true;

                // Calculate initial progress
                targetProgress = calculateScrollProgress();
                currentProgress = targetProgress;
                currentTime = targetProgress * video.duration;

                // Set initial video time
                video.currentTime = currentTime;

                // Start the smooth animation loop
                smoothUpdate();

                // Initial updates
                updateTextBlocks();
                updateVideoScale();

                console.log('Split Screen Hero: Initialized successfully');
            }
        }

        /**
         * Setup event listeners
         */
        function setupEventListeners() {
            // Video loaded event
            if (video.readyState >= 1) {
                initializeVideo();
            } else {
                video.addEventListener('loadedmetadata', initializeVideo);
            }

            // Scroll event
            window.addEventListener('scroll', onScroll, { passive: true });

            // Resize event
            window.addEventListener('resize', onResize);

            // Load video
            video.load();
        }

        /**
         * Cleanup function
         */
        function cleanup() {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            video.removeEventListener('loadedmetadata', initializeVideo);
        }

        // Initialize the module
        setupEventListeners();

        // Return cleanup function for potential future use
        return cleanup;
    }

    /**
     * Initialize on DOM ready
     */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAllSplitScreenModules);
    } else {
        // DOM is already ready
        initAllSplitScreenModules();
    }

    // Re-initialize if content is dynamically added (for HubSpot editor)
    if (window.hsInEditor) {
        document.addEventListener('hsModulesLoaded', initAllSplitScreenModules);
    }

})();
