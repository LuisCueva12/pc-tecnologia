/**
 * Módulo de Interfaz de Usuario (UI)
 * Se encarga de manipular el DOM y renderizar elementos visuales.
 */
window.StoreUI = {
    cardTemplate: null,

    /**
     * Carga la plantilla HTML de la tarjeta una sola vez.
     */
    async init() {
        // Cargar Template Tarjeta
        if (!this.cardTemplate) {
            const resp = await fetch('./src/components/card.html');
            if (resp.ok) this.cardTemplate = await resp.text();
        }
        // Cargar Template Detalle (Nuevo)
        if (!this.detailTemplate) {
            const resp = await fetch('./src/components/product_detail.html');
            if (resp.ok) this.detailTemplate = await resp.text();
        }
    },

    /**
     * Renderiza una lista de productos en el grid.
     * @param {Array} products - Lista de productos a mostrar.
     */
    renderGrid(products) {
        const gridContainer = document.getElementById('product-grid');
        const noResults = document.getElementById('no-results');

        if (!gridContainer) return;

        gridContainer.innerHTML = ''; // Limpiar grid

        // Manejo de estado vacío
        if (products.length === 0) {
            if (noResults) noResults.classList.remove('hidden');
        } else {
            if (noResults) noResults.classList.add('hidden');

            // Renderizar cada producto
            products.forEach(product => {
                const cardHTML = this.fillCardTemplate(product);
                gridContainer.insertAdjacentHTML('beforeend', cardHTML);
            });
        }
    },

    /**
     * Rellena la plantilla con datos.
     */
    fillCardTemplate(product) {
        if (!this.cardTemplate) return '';
        let html = this.cardTemplate;
        html = html.replace(/{{name}}/g, product.name);
        html = html.replace(/{{category}}/g, product.category);
        html = html.replace(/{{price}}/g, product.price.toFixed(2));
        html = html.replace(/{{image}}/g, product.image);
        html = html.replace(/{{id}}/g, product.id);
        return html;
    },

    /**
     * Muestra el botón de "Ver más" si es necesario.
     */
    renderViewMoreButton(container) {
        if (document.getElementById('view-more-btn')) return;

        const buttonHTML = `
            <div id="view-more-btn" class="mt-12 text-center col-span-full">
                <a href="tienda.html" class="inline-block bg-transparent border-2 border-[#351A81] text-[#351A81] hover:bg-[#351A81] hover:text-white px-10 py-3 rounded-full font-bold font-montserrat tracking-widest transition-all uppercase text-sm">
                    Ver Catálogo Completo
                </a>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', buttonHTML);
    },

    /**
     * Genera los checkboxes de categorías dinámicamente.
     */
    renderCategories(categories) {
        const container = document.getElementById('category-filters');
        if (!container) return;

        container.innerHTML = categories.map(cat => `
            <label class="flex items-center space-x-3 cursor-pointer group">
                <input type="checkbox" value="${cat}" class="category-checkbox form-checkbox h-5 w-5 text-[#351A81] rounded border-gray-300 focus:ring-[#351A81] transition duration-150 ease-in-out">
                <span class="text-gray-700 font-inter group-hover:text-[#351A81] transition-colors capitalize">${cat}</span>
            </label>
        `).join('');
    },

    /**
     * Renderiza el detalle completo de un producto.
     */
    renderProductDetail(product) {
        const container = document.getElementById('product-detail-root');
        if (!container || !this.detailTemplate) return;

        let html = this.detailTemplate;
        // Reemplazo simple
        html = html.replace(/{{name}}/g, product.name);
        html = html.replace(/{{category}}/g, product.category);
        html = html.replace(/{{price}}/g, product.price.toFixed(2));
        html = html.replace(/{{image}}/g, product.image);
        html = html.replace(/{{description}}/g, product.description);
        html = html.replace(/{{id}}/g, product.id);

        container.innerHTML = html;
        document.title = `${product.name} - Softech Peru`; // SEO Título
    },

    /**
     * Renderiza la lista de productos relacionados.
     */
    renderRelatedProducts(products) {
        const container = document.getElementById('related-products-grid');
        if (!container || !this.cardTemplate) return;

        container.innerHTML = '';
        products.forEach(product => {
            const cardHTML = this.fillCardTemplate(product);
            container.insertAdjacentHTML('beforeend', cardHTML);
        });
    }
};
