/**
 * Módulo de Lógica de Filtrado
 * Maneja el estado de los filtros y procesa los datos.
 */
window.StoreFilters = {
    allProducts: [],
    activeFilters: {
        categories: new Set(),
        maxPrice: Infinity,
        searchQuery: '' // Nuevo: Búsqueda
    },
    onUpdate: null, // Callback para avisar a la UI cuando algo cambia

    /**
     * Inicializa los filtros.
     * @param {Array} products - Lista completa de productos.
     * @param {Function} updateCallback - Función a ejecutar cuando los datos filtrados cambian.
     */
    init(products, updateCallback) {
        this.allProducts = products;
        this.onUpdate = updateCallback;

        // Calcular precio máximo real del inventario
        const maxInventoryPrice = Math.max(...products.map(p => p.price));
        this.activeFilters.maxPrice = maxInventoryPrice;

        this.setupEventListeners(maxInventoryPrice);

        // Si hay una barra de búsqueda en el header, conectarla
        this.setupSearch();
    },

    /**
     * Configura los listeners del DOM para Sidebar y Búsqueda.
     */
    setupEventListeners(maxPrice) {
        // 1. Sidebar: Checkboxes de Categoría
        const catContainer = document.getElementById('category-filters');
        if (catContainer) {
            catContainer.addEventListener('change', (e) => {
                if (e.target.classList.contains('category-checkbox')) {
                    const value = e.target.value;
                    if (e.target.checked) {
                        this.activeFilters.categories.add(value);
                    } else {
                        this.activeFilters.categories.delete(value);
                    }
                    this.applyFilters();
                }
            });
        }

        // 2. Sidebar: Rango de Precio
        const priceRange = document.getElementById('price-range');
        const priceDisplay = document.getElementById('price-display');

        if (priceRange && priceDisplay) {
            priceRange.max = maxPrice;
            priceRange.value = maxPrice;
            priceDisplay.textContent = `S/ ${maxPrice}`;

            priceRange.addEventListener('input', (e) => {
                const value = parseFloat(e.target.value);
                this.activeFilters.maxPrice = value;
                priceDisplay.textContent = `S/ ${value}`;
                this.applyFilters();
            });
        }

        // 3. Botón Limpiar
        document.getElementById('clear-filters')?.addEventListener('click', () => {
            this.resetFilters(maxPrice);
        });
    },

    /**
     * Conecta la barra de búsqueda global del header.
     */
    setupSearch() {
        const handleSearch = (e) => {
            this.activeFilters.searchQuery = e.target.value.toLowerCase().trim();

            // Si estamos en home y buscan algo, lo ideal sería redirigir a tienda, 
            // pero por simplicidad ahora filtraremos si hay un grid presente.
            // Si estamos en tienda, filtra en tiempo real.
            if (document.getElementById('product-grid')) {
                this.applyFilters();
            } else {
                // TODO: Redirección a tienda con query params (Mejora futura)
                console.log("Buscando desde home: " + this.activeFilters.searchQuery);
            }
        };

        const desktopSearch = document.getElementById('global-search');
        const mobileSearch = document.getElementById('mobile-search');

        if (desktopSearch) desktopSearch.addEventListener('input', handleSearch);
        if (mobileSearch) mobileSearch.addEventListener('input', handleSearch);
    },

    resetFilters(originalMaxPrice) {
        // Reset Categorías
        this.activeFilters.categories.clear();
        document.querySelectorAll('.category-checkbox').forEach(cb => cb.checked = false);

        // Reset Precio
        this.activeFilters.maxPrice = originalMaxPrice;
        const priceRange = document.getElementById('price-range');
        if (priceRange) {
            priceRange.value = originalMaxPrice;
            document.getElementById('price-display').textContent = `S/ ${originalMaxPrice}`;
        }

        // Reset Búsqueda
        this.activeFilters.searchQuery = '';
        const searchInputs = ['global-search', 'mobile-search'];
        searchInputs.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });

        this.applyFilters();
    },

    /**
     * Aplica todos los filtros activos y dispara el callback.
     */
    applyFilters() {
        const filtered = this.allProducts.filter(product => {
            // 1. Filtro Categoría
            const passCategory = this.activeFilters.categories.size === 0 || this.activeFilters.categories.has(product.category);

            // 2. Filtro Precio
            const passPrice = product.price <= this.activeFilters.maxPrice;

            // 3. Filtro Búsqueda (Nombre o Categoría)
            const query = this.activeFilters.searchQuery;
            const passSearch = query === '' ||
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query);

            return passCategory && passPrice && passSearch;
        });

        if (this.onUpdate) this.onUpdate(filtered);
    },

    getUniqueCategories() {
        return [...new Set(this.allProducts.map(p => p.category))].sort();
    }
};
