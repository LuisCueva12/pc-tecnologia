/**
 * Filters Module - Business Logic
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
                    this.applyFilters();
                }
            });
        }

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

        document.getElementById('clear-filters')?.addEventListener('click', () => {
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

        const desktopSearch = document.getElementById('global-search');
        const mobileSearch = document.getElementById('mobile-search');

        if (desktopSearch) desktopSearch.addEventListener('input', handleSearch);
        if (mobileSearch) mobileSearch.addEventListener('input', handleSearch);
    },

    resetFilters(originalMaxPrice) {
        this.activeFilters.categories.clear();
        document.querySelectorAll('.category-checkbox').forEach(cb => cb.checked = false);

        this.activeFilters.maxPrice = originalMaxPrice;
        const priceRange = document.getElementById('price-range');
        if (priceRange) {
            priceRange.value = originalMaxPrice;
            document.getElementById('price-display').textContent = `S/ ${originalMaxPrice}`;
        }

        this.activeFilters.searchQuery = '';
        ['global-search', 'mobile-search'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });

        this.applyFilters();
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

        if (this.onUpdate) this.onUpdate(filtered);
    },

    getUniqueCategories() {
        return [...new Set(this.allProducts.map(p => p.category))].sort();
    }
};
