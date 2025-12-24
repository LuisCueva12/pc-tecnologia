async function loadPromo() {
    try {
        const response = await fetch('./src/data/promo-config.json');
        const config = await response.json();
        
        const section = document.getElementById('promo-root');
        if (!section) return;
        
        const badgeHTML = config.badge.icon 
            ? `<span class="w-1.5 h-1.5 rounded-full bg-[#a586ff] animate-pulse"></span>${config.badge.text}`
            : config.badge.text;
        
        const buttonsHTML = config.buttons.map(btn => {
            if (btn.primary) {
                return `<a href="${btn.href}"
                    class="inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold text-white transition-all bg-[#351A81] rounded-xl hover:bg-[#4a24b3] shadow-lg shadow-purple-900/30 hover:-translate-y-0.5 font-body">
                        ${btn.text}
                    </a>`;
            } else {
                return `<a href="${btn.href}"
                    class="inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold text-gray-300 transition-all bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:text-white backdrop-blur-sm font-body">
                        ${btn.text}
                    </a>`;
            }
        }).join('');
        
        section.innerHTML = `
            <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div class="relative rounded-3xl overflow-hidden shadow-2xl bg-gray-900 border border-gray-800">
                    <div class="absolute inset-0 bg-gradient-to-br from-gray-900 via-[#1a1a2e] to-[#0f0f1a]"></div>
                    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-[#351A81] rounded-full blur-[120px] opacity-20 translate-x-1/3 -translate-y-1/3"></div>
                    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600 rounded-full blur-[100px] opacity-10 -translate-x-1/3 translate-y-1/3"></div>
                    <div class="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12">
                        <div class="flex-1 text-center lg:text-left space-y-6">
                            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#351A81]/20 border border-[#351A81]/40 text-[#a586ff] text-xs font-bold uppercase tracking-widest mx-auto lg:mx-0 font-body">
                                ${badgeHTML}
                            </div>
                            <h2 class="text-heading md:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight font-body">
                                ${config.title.main} <br class="hidden md:block">
                                <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#a586ff] to-blue-400">${config.title.highlight}</span>
                            </h2>
                            <p class="text-body text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-body">
                                ${config.description}
                            </p>
                            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                                ${buttonsHTML}
                            </div>
                        </div>
                        <div class="flex-1 w-full max-w-md lg:max-w-full flex justify-center lg:justify-end perspective-1000">
                            <div class="relative w-full max-w-sm bg-gray-800/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl transform transition-transform hover:scale-[1.02] duration-500 group">
                                <div class="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                                <div class="relative bg-gray-900 rounded-xl overflow-hidden aspect-[4/3] mb-4 group-hover:shadow-inner transition-all">
                                    <img src="${config.product.image}" alt="${config.product.alt}"
                                        class="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-700">
                                    <div class="absolute top-3 right-3 bg-black/60 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10 font-body">
                                        ${config.product.badge}
                                    </div>
                                </div>
                                <div class="flex justify-between items-end">
                                    <div>
                                        <p class="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1 font-body">${config.product.category}</p>
                                        <h3 class="text-white text-xl font-bold font-body">${config.product.name}</h3>
                                    </div>
                                    <div class="bg-[#351A81] text-white p-2 rounded-lg">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <style>
                .perspective-1000 {
                    perspective: 1000px;
                }
            </style>
        `;
    } catch (error) {
        console.error('Error cargando promo:', error);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadPromo);
} else {
    loadPromo();
}

