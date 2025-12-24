/**
 * Módulo de Filtros - Lógica de Negocio
 */

window.StoreFilters = {
    allProducts: [],
    activeFilters: {
        categories: new Set(),
        maxPrice: Infinity,
        searchQuery: ''
    },
    onUpdate: null,

    init(products, updateCallback) {
        this.allProducts = products;
        this.onUpdate = updateCallback;

        const maxInventoryPrice = Math.max(...products.map(p => p.price));
        this.activeFilters.maxPrice = maxInventoryPrice;

        this.setupEventListeners(maxInventoryPrice);
        this.setupSearch();
        
        // Actualizar contadores iniciales
        this.updateProductsCount(products.length);
        this.updateCategoryCount();
        this.updateClearFiltersButton();
    },

    setupEventListeners(maxPrice) {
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
                    this.updateCategoryCount();
                    this.applyFilters();
                }
            });
        }

        const priceRange = document.getElementById('price-range');
        const priceDisplay = document.getElementById('price-display');
        const priceMaxDisplay = document.getElementById('price-max-display');
        const resetPriceBtn = document.getElementById('reset-price');

        if (priceRange && priceDisplay) {
            priceRange.max = maxPrice;
            priceRange.value = maxPrice;
            const formattedMax = maxPrice.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
            priceDisplay.textContent = `S/ ${formattedMax}`;
            if (priceMaxDisplay) {
                priceMaxDisplay.textContent = `S/ ${formattedMax}`;
            }
            
            // Actualizar precio mínimo si existe
            const priceMin = document.getElementById('price-min');
            if (priceMin) {
                priceMin.textContent = 'S/ 0';
            }

            priceRange.addEventListener('input', (e) => {
                const value = parseFloat(e.target.value);
                this.activeFilters.maxPrice = value;
                const formatted = value.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
                priceDisplay.textContent = `S/ ${formatted}`;
                
                // Mostrar botón de resetear si el precio cambió
                if (resetPriceBtn && value < maxPrice) {
                    resetPriceBtn.classList.remove('hidden');
                } else if (resetPriceBtn) {
                    resetPriceBtn.classList.add('hidden');
                }
                
                this.applyFilters();
            });
        }

        // Botón resetear precio
        if (resetPriceBtn) {
            resetPriceBtn.addEventListener('click', () => {
                if (priceRange) {
                    priceRange.value = maxPrice;
                    this.activeFilters.maxPrice = maxPrice;
                    const formatted = maxPrice.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
                    if (priceDisplay) priceDisplay.textContent = `S/ ${formatted}`;
                    resetPriceBtn.classList.add('hidden');
                    this.applyFilters();
                }
            });
        }

        // Botones limpiar filtros
        document.getElementById('clear-filters')?.addEventListener('click', () => {
            this.resetFilters(maxPrice);
        });

        document.getElementById('clear-filters-btn')?.addEventListener('click', () => {
            this.resetFilters(maxPrice);
        });
    },

    setupSearch() {
        const handleSearch = (e) => {
            this.activeFilters.searchQuery = e.target.value.toLowerCase().trim();

            if (document.getElementById('product-grid')) {
                this.applyFilters();
            }
        };

        const shopSearchInput = document.getElementById('shop-search');

        if (shopSearchInput) {
            shopSearchInput.addEventListener('input', handleSearch);
        }
    },

    resetFilters(originalMaxPrice) {
        this.activeFilters.categories.clear();
        document.querySelectorAll('.category-checkbox').forEach(cb => cb.checked = false);
        this.updateCategoryCount();

        this.activeFilters.maxPrice = originalMaxPrice;
        const priceRange = document.getElementById('price-range');
        const priceDisplay = document.getElementById('price-display');
        const priceMaxDisplay = document.getElementById('price-max-display');
        const resetPriceBtn = document.getElementById('reset-price');
        
        if (priceRange) {
            priceRange.value = originalMaxPrice;
            const formatted = originalMaxPrice.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
            if (priceDisplay) priceDisplay.textContent = `S/ ${formatted}`;
            if (priceMaxDisplay) priceMaxDisplay.textContent = `S/ ${formatted}`;
            if (resetPriceBtn) resetPriceBtn.classList.add('hidden');
        }

        this.activeFilters.searchQuery = '';
        const shopSearch = document.getElementById('shop-search');
        if (shopSearch) shopSearch.value = '';
        
        ['global-search', 'mobile-search-input'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });

        this.applyFilters();
    },

    updateCategoryCount() {
        const countEl = document.getElementById('categories-count');
        const count = this.activeFilters.categories.size;
        if (countEl) {
            if (count > 0) {
                countEl.textContent = `(${count} seleccionada${count > 1 ? 's' : ''})`;
                countEl.classList.remove('hidden');
            } else {
                countEl.classList.add('hidden');
            }
        }
    },

    updateProductsCount(count) {
        const countEl = document.getElementById('products-count');
        if (countEl) {
            countEl.textContent = `${count} producto${count !== 1 ? 's' : ''}`;
        }
    },

    updateClearFiltersButton() {
        const clearBtn = document.getElementById('clear-filters-btn');
        const hasActiveFilters = 
            this.activeFilters.categories.size > 0 ||
            this.activeFilters.maxPrice < Math.max(...this.allProducts.map(p => p.price)) ||
            this.activeFilters.searchQuery.trim() !== '';

        if (clearBtn) {
            if (hasActiveFilters) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }
        }
    },

    applyFilters() {
        const filtered = this.allProducts.filter(product => {
            const passCategory = this.activeFilters.categories.size === 0 ||
                this.activeFilters.categories.has(product.category);

            const passPrice = product.price <= this.activeFilters.maxPrice;

            const query = this.activeFilters.searchQuery;
            const passSearch = query === '' ||
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query);

            return passCategory && passPrice && passSearch;
        });

        this.updateProductsCount(filtered.length);
        this.updateClearFiltersButton();

        if (this.onUpdate) this.onUpdate(filtered);
    },

    getUniqueCategories() {
        return [...new Set(this.allProducts.map(p => p.category))].sort();
    }
};
