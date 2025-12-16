// js/carousel.js
class HeroCarousel {
    constructor() {
        this.carousel = document.querySelector('.hero-carousel');
        if (!this.carousel) return;
        
        this.slides = this.carousel.querySelectorAll('.carousel-slide');
        this.indicators = this.carousel.querySelectorAll('.carousel-indicator');
        this.prevBtn = this.carousel.querySelector('.carousel-control.prev');
        this.nextBtn = this.carousel.querySelector('.carousel-control.next');
        
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 seconds
        this.isPaused = false;
        
        this.init();
    }
    
    init() {
        // Add event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }
        
        // Add indicator event listeners
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Pause on hover
        this.carousel.addEventListener('mouseenter', () => this.pause());
        this.carousel.addEventListener('mouseleave', () => this.play());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
            if (e.key === ' ') {
                e.preventDefault();
                this.isPaused ? this.play() : this.pause();
            }
        });
        
        // Touch/swipe support
        this.addSwipeSupport();
        
        // Start autoplay
        this.play();
        
        // Preload next images for better performance
        this.preloadImages();
    }
    
    showSlide(index) {
        // Hide all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active', 'prev', 'next');
        });
        
        this.indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Calculate previous and next indices for transitions
        const prevIndex = (index - 1 + this.totalSlides) % this.totalSlides;
        const nextIndex = (index + 1) % this.totalSlides;
        
        // Show the selected slide
        this.slides[index].classList.add('active');
        this.slides[prevIndex].classList.add('prev');
        this.slides[nextIndex].classList.add('next');
        this.indicators[index].classList.add('active');
        
        this.currentSlide = index;
        
        // Update ARIA attributes for accessibility
        this.updateAriaAttributes();
    }
    
    next() {
        const nextIndex = (this.currentSlide + 1) % this.totalSlides;
        this.showSlide(nextIndex);
        this.restartAutoPlay();
    }
    
    prev() {
        const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.showSlide(prevIndex);
        this.restartAutoPlay();
    }
    
    goToSlide(index) {
        if (index >= 0 && index < this.totalSlides) {
            this.showSlide(index);
            this.restartAutoPlay();
        }
    }
    
    play() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
        
        this.autoPlayInterval = setInterval(() => {
            if (!this.isPaused) {
                this.next();
            }
        }, this.autoPlayDelay);
        
        this.isPaused = false;
        this.carousel.classList.remove('paused');
    }
    
    pause() {
        this.isPaused = true;
        this.carousel.classList.add('paused');
    }
    
    restartAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
        
        if (!this.isPaused) {
            this.autoPlayInterval = setInterval(() => {
                this.next();
            }, this.autoPlayDelay);
        }
    }
    
    addSwipeSupport() {
        let startX, startY;
        let isSwiping = false;
        
        this.carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isSwiping = true;
        }, { passive: true });
        
        this.carousel.addEventListener('touchmove', (e) => {
            if (!isSwiping) return;
            
            const currentX = e.touches[0].clientX;
            const currentY = e.touches[0].clientY;
            const diffX = startX - currentX;
            const diffY = startY - currentY;
            
            // Only consider horizontal swipes
            if (Math.abs(diffX) > Math.abs(diffY)) {
                e.preventDefault(); // Prevent vertical scrolling while swiping horizontally
            }
        }, { passive: false });
        
        this.carousel.addEventListener('touchend', (e) => {
            if (!isSwiping) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Check if it's a horizontal swipe
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    // Swipe left - go to next slide
                    this.next();
                } else {
                    // Swipe right - go to previous slide
                    this.prev();
                }
            }
            
            isSwiping = false;
        });
    }
    
    preloadImages() {
        // Preload all slide images for better performance
        this.slides.forEach(slide => {
            const imgUrl = slide.querySelector('.slide-image').style.backgroundImage;
            if (imgUrl) {
                const url = imgUrl.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
                const img = new Image();
                img.src = url;
            }
        });
    }
    
    updateAriaAttributes() {
        // Update ARIA attributes for accessibility
        this.slides.forEach((slide, index) => {
            slide.setAttribute('aria-hidden', index !== this.currentSlide ? 'true' : 'false');
            slide.setAttribute('aria-label', `Slide ${index + 1} of ${this.totalSlides}`);
        });
        
        this.indicators.forEach((indicator, index) => {
            indicator.setAttribute('aria-label', `Go to slide ${index + 1}`);
            indicator.setAttribute('aria-current', index === this.currentSlide ? 'true' : 'false');
        });
        
        // Update live region for screen readers
        const liveRegion = this.carousel.querySelector('.carousel-live-region') || this.createLiveRegion();
        liveRegion.textContent = `Slide ${this.currentSlide + 1} of ${this.totalSlides}`;
    }
    
    createLiveRegion() {
        const liveRegion = document.createElement('div');
        liveRegion.className = 'carousel-live-region';
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.position = 'absolute';
        liveRegion.style.width = '1px';
        liveRegion.style.height = '1px';
        liveRegion.style.padding = '0';
        liveRegion.style.margin = '-1px';
        liveRegion.style.overflow = 'hidden';
        liveRegion.style.clip = 'rect(0, 0, 0, 0)';
        liveRegion.style.whiteSpace = 'nowrap';
        liveRegion.style.border = '0';
        
        this.carousel.appendChild(liveRegion);
        return liveRegion;
    }
    
    destroy() {
        // Clean up event listeners
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
        
        // Remove all event listeners
        // (You might want to use more sophisticated event handling)
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const heroCarousel = new HeroCarousel();
    
    // Make carousel available globally if needed
    window.heroCarousel = heroCarousel;
});