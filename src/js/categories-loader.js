async function loadCategories() {
    try {
        const response = await fetch('./src/data/categories-config.json');
        const config = await response.json();
        
        const grid = document.getElementById('categories-grid');
        if (!grid) return;
        
        grid.innerHTML = config.categories.map(category => `
            <div class="flex-shrink-0 w-[calc(50%-12px)] sm:w-[calc(33.333%-16px)] md:w-[calc(25%-18px)] lg:w-[calc(20%-19.2px)]">
                <a href="${category.link}" class="flex flex-col items-center cursor-pointer pt-2.5">
                    <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white shadow-md flex items-center justify-center mb-3 overflow-hidden border-2 border-gray-100">
                        <img src="${category.image}" alt="${category.name}" class="w-20 h-20 sm:w-24 sm:h-24 object-contain" onerror="this.src='./src/assets/logo.png'">
                    </div>
                    <span class="text-sm font-semibold text-gray-700 text-center font-body">
                        ${category.name}
                    </span>
                </a>
            </div>
        `).join('');
        
        initCategoriesCarousel();
    } catch (error) {
        console.error('Error cargando categorías:', error);
    }
}

function initCategoriesCarousel() {
    const scrollContainer = document.getElementById('categories-scroll');
    const prevBtn = document.getElementById('categories-prev');
    const nextBtn = document.getElementById('categories-next');
    const grid = document.getElementById('categories-grid');
    
    if (!scrollContainer || !grid) return;
    
    const gap = 24;
    
    const getScrollAmount = () => {
        const isMobile = window.innerWidth < 640;
        if (isMobile) {
            const firstItem = grid.children[0];
            if (firstItem) {
                const itemWidth = firstItem.offsetWidth;
                return (itemWidth + gap) * 2;
            }
            return scrollContainer.clientWidth;
        } else {
            const firstItem = grid.children[0];
            if (firstItem) {
                const itemWidth = firstItem.offsetWidth;
                return itemWidth + gap;
            }
            return scrollContainer.clientWidth / 5;
        }
    };
    
    const updateButtons = () => {
        const currentScroll = scrollContainer.scrollLeft;
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
        
        if (prevBtn) {
            prevBtn.style.opacity = currentScroll > 10 ? '1' : '0.3';
            prevBtn.style.pointerEvents = currentScroll > 10 ? 'auto' : 'none';
        }
        if (nextBtn) {
            nextBtn.style.opacity = currentScroll < maxScroll - 10 ? '1' : '0.3';
            nextBtn.style.pointerEvents = currentScroll < maxScroll - 10 ? 'auto' : 'none';
        }
    };
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            scrollContainer.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            scrollContainer.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });
    }
    
    scrollContainer.addEventListener('scroll', updateButtons);
    window.addEventListener('resize', updateButtons);
    updateButtons();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadCategories);
} else {
    loadCategories();
}

