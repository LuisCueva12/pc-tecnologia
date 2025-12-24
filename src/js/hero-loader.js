async function loadHero() {
    try {
        const response = await fetch('./src/data/hero-config.json');
        const config = await response.json();
        
        const carousel = document.getElementById('default-carousel');
        if (!carousel) return;
        
        const slidesContainer = carousel.children[0];
        const indicatorsContainer = carousel.children[1];
        
        if (!slidesContainer || !indicatorsContainer) return;
        
        // Limpiar slides existentes
        slidesContainer.innerHTML = '';
        indicatorsContainer.innerHTML = '';
        
        // Crear slides
        config.slides.forEach((slide, index) => {
            const slideDiv = document.createElement('div');
            slideDiv.className = index === 0 
                ? 'duration-700 ease-in-out h-full relative' 
                : 'hidden duration-700 ease-in-out h-full relative';
            if (index === 0) slideDiv.setAttribute('data-carousel-item', 'active');
            else slideDiv.setAttribute('data-carousel-item', '');
            
            const buttonsHTML = slide.buttons.map(btn => {
                if (btn.primary) {
                    return `<a class="inline-block rounded-xl border border-[#4A24B3] bg-[#4A24B3] px-8 py-3 font-medium font-body text-white shadow-lg shadow-purple-900/40 hover:bg-[#5a2fc4] hover:-translate-y-1 transition-all active:scale-95" href="${btn.href}">${btn.text}</a>`;
                } else {
                    return `<a class="inline-block rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-8 py-3 font-medium font-body text-white shadow-lg hover:bg-white/10 transition-all active:scale-95" href="${btn.href}">${btn.text}</a>`;
                }
            }).join('');
            
            slideDiv.innerHTML = `
                <img src="${slide.image}" class="absolute block w-full h-full object-cover top-0 left-0" alt="Banner ${index + 1}">
                <div class="absolute inset-0 bg-black/60"></div>
                <div class="absolute inset-0 flex items-center justify-center">
                    <div class="max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                        <div class="max-w-3xl mx-auto">
                            <h1 class="font-body text-white tracking-tight mb-6">
                                ${slide.title}
                                <strong class="text-[#4A24B3] block sm:inline"> ${slide.titleHighlight} </strong>
                            </h1>
                            <p class="mt-4 text-body font-body text-gray-200 sm:text-lg/relaxed md:text-xl mb-8">
                                ${slide.description}
                            </p>
                            <div class="flex flex-wrap justify-center gap-4">
                                ${buttonsHTML}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            slidesContainer.appendChild(slideDiv);
            
            // Crear indicador
            const indicator = document.createElement('button');
            indicator.type = 'button';
            indicator.className = index === 0 ? 'w-3 h-3 rounded-full bg-white' : 'w-3 h-3 rounded-full bg-white/50';
            indicator.setAttribute('aria-current', index === 0 ? 'true' : 'false');
            indicator.setAttribute('aria-label', `Diapositiva ${index + 1}`);
            indicator.setAttribute('data-carousel-slide-to', index);
            indicatorsContainer.appendChild(indicator);
        });
        
        // Reinicializar el carousel después de cargar los slides
        requestAnimationFrame(() => {
            if (window.initHeroCarousel) {
                window.initHeroCarousel();
            } else {
                document.dispatchEvent(new Event('HeroLoaded'));
            }
        });
    } catch (error) {
        console.error('Error cargando hero:', error);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadHero);
} else {
    loadHero();
}

