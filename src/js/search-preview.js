window.SearchPreview = (function () {
    let allProducts = [];
    let searchInput = null;
    let previewContainer = null;
    let initialized = false;

    function init(products) {
        allProducts = products;
        
        // Intentar obtener el input de búsqueda
        searchInput = document.getElementById('global-search');

        if (!searchInput) {
            // Si no está disponible, esperar a que el header se cargue
            if (!initialized) {
                document.addEventListener('HeaderLoaded', () => {
                    setTimeout(() => {
                        searchInput = document.getElementById('global-search');
                        if (searchInput) {
                            createPreviewContainer();
                            attachEventListeners();
                            initialized = true;
                        }
                    }, 100);
                }, { once: true });
            }
            return;
        }

        createPreviewContainer();
        attachEventListeners();
        initialized = true;
    }

    function createPreviewContainer() {
        const searchWrapper = searchInput.parentElement;
        searchWrapper.style.position = 'relative';

        previewContainer = document.createElement('div');
        previewContainer.id = 'search-preview';
        previewContainer.className = 'absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-96 overflow-y-auto z-50 hidden';

        searchWrapper.appendChild(previewContainer);
    }

    function attachEventListeners() {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('focus', handleSearch);

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !previewContainer.contains(e.target)) {
                hidePreview();
            }
        });
    }

    function handleSearch(e) {
        const query = e.target.value.trim().toLowerCase();

        if (query.length < 2) {
            hidePreview();
            return;
        }

        const results = allProducts.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        ).slice(0, 5);

        if (results.length > 0) {
            renderPreview(results, query);
            showPreview();
        } else {
            renderNoResults(query);
            showPreview();
        }
    }

    function renderPreview(products, query) {
        const html = `
            <div class="p-3">
                <p class="text-xs text-gray-500 mb-3 px-2">Resultados para "${query}"</p>
                ${products.map(product => `
                    <a href="producto.html?id=${product.id}" 
                       class="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors group">
                        <img src="${product.image}" 
                             alt="${product.name}" 
                             class="w-12 h-12 object-contain bg-gray-50 rounded-lg flex-shrink-0">
                        <div class="flex-1 min-w-0">
                            <p class="text-sm font-medium text-gray-900 truncate group-hover:text-[#351A81]">
                                ${product.name}
                            </p>
                            <p class="text-xs text-gray-500">${product.category}</p>
                        </div>
                        <span class="text-sm font-semibold text-[#351A81] flex-shrink-0">
                            S/ ${product.price}
                        </span>
                    </a>
                `).join('')}
                <a href="tienda.html" 
                   class="block text-center text-sm text-[#351A81] hover:text-[#4a24b3] font-medium py-3 border-t border-gray-100 mt-2">
                    Ver todos los resultados →
                </a>
            </div>
        `;

        previewContainer.innerHTML = html;
    }

    function renderNoResults(query) {
        previewContainer.innerHTML = `
            <div class="p-8 text-center">
                <svg class="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <p class="text-sm text-gray-600 mb-2">No se encontraron productos</p>
                <p class="text-xs text-gray-400">Intenta con otro término de búsqueda</p>
            </div>
        `;
    }

    function showPreview() {
        previewContainer.classList.remove('hidden');
    }

    function hidePreview() {
        previewContainer.classList.add('hidden');
    }

    return { init };
})();
