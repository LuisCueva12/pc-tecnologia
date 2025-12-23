/**
 * Hero Carousel Controller
 */

class HeroCarousel {
    constructor() {
        this.currentIndex = 0;
        this.items = [];
        this.indicators = [];
        this.autoplayInterval = null;
        this.autoplayDelay = 5000;
    }

    init() {
        this.items = document.querySelectorAll('[data-carousel-item]');
        this.indicators = document.querySelectorAll('[data-carousel-slide-to]');

        if (this.items.length === 0) return;

        const prevBtn = document.querySelector('[data-carousel-prev]');
        const nextBtn = document.querySelector('[data-carousel-next]');

        if (prevBtn) prevBtn.addEventListener('click', () => this.prev());
        if (nextBtn) nextBtn.addEventListener('click', () => this.next());

        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goTo(index));
        });

        this.startAutoplay();
    }

    goTo(index) {
        this.items[this.currentIndex].classList.add('hidden');
        this.items[this.currentIndex].removeAttribute('data-carousel-item');

        if (this.indicators[this.currentIndex]) {
            this.indicators[this.currentIndex].classList.remove('bg-white');
            this.indicators[this.currentIndex].classList.add('bg-white/50');
            this.indicators[this.currentIndex].setAttribute('aria-current', 'false');
        }

        this.currentIndex = index;
        this.items[this.currentIndex].classList.remove('hidden');
        this.items[this.currentIndex].setAttribute('data-carousel-item', 'active');

        if (this.indicators[this.currentIndex]) {
            this.indicators[this.currentIndex].classList.remove('bg-white/50');
            this.indicators[this.currentIndex].classList.add('bg-white');
            this.indicators[this.currentIndex].setAttribute('aria-current', 'true');
        }

        this.resetAutoplay();
    }

    next() {
        const nextIndex = (this.currentIndex + 1) % this.items.length;
        this.goTo(nextIndex);
    }

    prev() {
        const prevIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
        this.goTo(prevIndex);
    }

    startAutoplay() {
        this.autoplayInterval = setInterval(() => this.next(), this.autoplayDelay);
    }

    stopAutoplay() {
        if (this.autoplayInterval) clearInterval(this.autoplayInterval);
    }

    resetAutoplay() {
        this.stopAutoplay();
        this.startAutoplay();
    }
}

let heroCarouselInstance = null;

function initHeroCarousel() {
    const carouselElement = document.querySelector('#default-carousel');

    if (carouselElement && !heroCarouselInstance) {
        heroCarouselInstance = new HeroCarousel();
        heroCarouselInstance.init();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(initHeroCarousel, 500));
} else {
    setTimeout(initHeroCarousel, 500);
}

document.addEventListener('HeroLoaded', () => setTimeout(initHeroCarousel, 100));

window.HeroCarousel = heroCarouselInstance;
window.initHeroCarousel = initHeroCarousel;
