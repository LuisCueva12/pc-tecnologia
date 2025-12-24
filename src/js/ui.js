window.StoreUI = {
    cardTemplate: null,
    detailTemplate: null,

    async init() {
        if (!this.cardTemplate) {
            const resp = await fetch('./src/components/card.html');
            if (resp.ok) this.cardTemplate = await resp.text();
        }
        if (!this.detailTemplate) {
            const resp = await fetch('./src/components/product_detail.html');
            if (resp.ok) this.detailTemplate = await resp.text();
        }
    },

    renderGrid(products, containerId = null) {
        // Si se especifica un contenedor, buscar el grid dentro de él
        let gridContainer;
        if (containerId) {
            const container = document.getElementById(containerId);
            gridContainer = container ? container.querySelector('#product-grid') : null;
        } else {
            // Buscar en shop-root primero (tienda completa)
            const shopRoot = document.getElementById('shop-root');
            if (shopRoot) {
                gridContainer = shopRoot.querySelector('#product-grid');
            } else {
                // Fallback: buscar cualquier product-grid
                gridContainer = document.getElementById('product-grid');
            }
        }
        
        const noResults = document.getElementById('no-results');

        if (!gridContainer) return;

        gridContainer.innerHTML = '';

        if (products.length === 0) {
            if (noResults) noResults.classList.remove('hidden');
        } else {
            if (noResults) noResults.classList.add('hidden');

            products.forEach(product => {
                const cardHTML = this.fillCardTemplate(product);
                gridContainer.insertAdjacentHTML('beforeend', cardHTML);
            });
        }
    },

    fillCardTemplate(product) {
        if (!this.cardTemplate) return '';

        let whatsappUrl = '#';
        if (window.WhatsAppConfig) {
            const message = window.WhatsAppConfig.messages.productInquiry(product.name, product.price.toFixed(2));
            whatsappUrl = window.WhatsAppConfig.generateURL(message);
        }

        return this.cardTemplate
            .replace(/{{name}}/g, product.name)
            .replace(/{{category}}/g, product.category)
            .replace(/{{price}}/g, product.price.toFixed(2))
            .replace(/{{image}}/g, product.image)
            .replace(/{{id}}/g, product.id)
            .replace(/{{whatsapp_url}}/g, whatsappUrl);
    },

    renderViewMoreButton(container) {
        if (document.getElementById('view-more-btn')) return;

        const buttonHTML = `
            <div id="view-more-btn" class="mt-12 text-center col-span-full">
                <a href="tienda.html" class="inline-block bg-transparent border-2 border-[#351A81] text-[#351A81] hover:bg-[#351A81] hover:text-white px-10 py-3 rounded-full font-bold font-body tracking-widest transition-all uppercase text-sm">
                    Ver Catálogo Completo
                </a>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', buttonHTML);
    },

    renderCategories(categories) {
        const container = document.getElementById('category-filters');
        if (!container) return;

        container.innerHTML = categories.map(cat => `
            <label class="flex items-center space-x-3 cursor-pointer group">
                <input type="checkbox" value="${cat}" class="category-checkbox form-checkbox h-5 w-5 text-[#351A81] rounded border-gray-300 focus:ring-[#351A81] transition duration-150 ease-in-out">
                <span class="text-gray-700 font-body group-hover:text-[#351A81] transition-colors capitalize">${cat}</span>
            </label>
        `).join('');
    },

    renderProductDetail(product) {
        const container = document.getElementById('product-detail-root');
        if (!container || !this.detailTemplate) return;

        let whatsappUrl = '#';
        if (window.WhatsAppConfig) {
            const message = window.WhatsAppConfig.messages.productInquiry(product.name, product.price.toFixed(2));
            whatsappUrl = window.WhatsAppConfig.generateURL(message);
        }

        const html = this.detailTemplate
            .replace(/{{name}}/g, product.name)
            .replace(/{{category}}/g, product.category)
            .replace(/{{price}}/g, product.price.toFixed(2))
            .replace(/{{image}}/g, product.image)
            .replace(/{{description}}/g, product.description)
            .replace(/{{id}}/g, product.id)
            .replace(/{{whatsapp_url}}/g, whatsappUrl);

        container.innerHTML = html;
        document.title = `${product.name} - Computron`;
    },

    async renderRelatedProducts(products) {
        if (!this.cardTemplate) {
            await this.init();
        }
        
        const container = document.getElementById('related-products-grid');
        if (!container || !this.cardTemplate) {
            console.warn('No se pudo renderizar productos relacionados: contenedor o template no disponible');
            return;
        }

        container.innerHTML = '';
        
        if (products.length === 0) {
            container.innerHTML = '<p class="col-span-full text-center text-gray-500 py-8 font-body">No hay productos relacionados disponibles</p>';
            return;
        }

        products.forEach(product => {
            const cardHTML = this.fillCardTemplate(product);
            if (cardHTML) {
                container.insertAdjacentHTML('beforeend', cardHTML);
            }
        });
    }
};
