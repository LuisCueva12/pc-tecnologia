async function loadTechnology() {
    try {
        const response = await fetch('./src/data/technology-config.json');
        const config = await response.json();
        
        const section = document.getElementById('technology-root');
        if (!section) return;
        
        const categoriesHTML = config.categories.map(category => `
            <a href="${category.link}"
                class="relative h-48 sm:h-56 md:h-64 rounded-2xl overflow-hidden shadow-xl group cursor-pointer bg-black">
                <img src="${category.image}" alt="${category.name}"
                    class="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110">
                <div class="absolute bottom-0 left-0 p-4 sm:p-6">
                    <h3 class="text-sm sm:text-xl md:text-2xl font-body font-bold text-white mb-1 uppercase tracking-wider">
                        ${category.name}
                    </h3>
                    <p class="text-white/90 text-xs sm:text-sm font-body">
                        ${category.description}
                    </p>
                </div>
            </a>
        `).join('');
        
        section.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="text-heading font-body text-gray-900 mb-3">
                        ${config.title}
                    </h2>
                    <p class="text-body font-body text-gray-600">
                        ${config.subtitle}
                    </p>
                </div>
                <div class="grid grid-cols-2 gap-4 sm:gap-6">
                    ${categoriesHTML}
                </div>
                <a href="${config.promo.link}"
                    class="mt-4 sm:mt-6 relative h-40 sm:h-48 md:h-56 rounded-2xl overflow-hidden shadow-xl group cursor-pointer bg-black block">
                    <img src="${config.promo.image}" alt="${config.promo.name}"
                        class="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110">
                    <div class="absolute bottom-0 left-0 p-4 sm:p-8">
                        <h3 class="text-xl sm:text-2xl md:text-3xl font-body font-black text-white mb-1 sm:mb-2 uppercase tracking-wider">
                            ${config.promo.name}
                        </h3>
                        <p class="text-white/90 text-sm sm:text-base font-body">
                            ${config.promo.description}
                        </p>
                    </div>
                </a>
            </div>
        `;
    } catch (error) {
        console.error('Error cargando tecnología:', error);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadTechnology);
} else {
    loadTechnology();
}

