/**
 * Application Orchestrator
 */

document.addEventListener('DOMContentLoaded', async () => {
    const SECTIONS = [];

    if (document.getElementById('hero-root')) {
        SECTIONS.push({ id: 'hero-root', path: './src/components/hero.html' });
    }
    if (document.getElementById('categories-root')) {
        SECTIONS.push({ id: 'categories-root', path: './src/components/categories.html' });
    }
    if (document.getElementById('catalog-root')) {
        SECTIONS.push({ id: 'catalog-root', path: './src/components/catalog.html' });
    }
    if (document.getElementById('featured-categories-root')) {
        SECTIONS.push({ id: 'featured-categories-root', path: './src/components/featured-categories.html' });
    }
    if (document.getElementById('shop-root')) {
        SECTIONS.push({ id: 'shop-root', path: './src/components/shop_layout.html' });
    }

    if (!window.ComponentLoader || !window.StoreUI || !window.StoreFilters) {
        console.error("Missing critical modules");
        return;
    }

    try {
        await Promise.all(
            SECTIONS.map(section => window.ComponentLoader.loadComponent(section.id, section.path))
        );

        await window.StoreUI.init();

        const response = await fetch('./src/data/products.json');
        if (!response.ok) throw new Error('Error loading products');

        const allProducts = await response.json();
        window.allProducts = allProducts;

        if (document.getElementById('shop-root')) {
            window.StoreFilters.init(allProducts, (filteredProducts) => {
                window.StoreUI.renderGrid(filteredProducts);
            });

            window.StoreUI.renderCategories(window.StoreFilters.getUniqueCategories());
            window.StoreUI.renderGrid(allProducts);
        }
        else if (document.getElementById('product-detail-root')) {
            const params = new URLSearchParams(window.location.search);
            const productId = parseInt(params.get('id'));
            const product = allProducts.find(p => p.id === productId);

            if (product) {
                window.StoreUI.renderProductDetail(product);

                const related = allProducts
                    .filter(p => p.category === product.category && p.id !== product.id)
                    .slice(0, 4);

                if (related.length > 0) {
                    window.StoreUI.renderRelatedProducts(related);
                } else {
                    const relatedGrid = document.getElementById('related-products-grid');
                    if (relatedGrid) relatedGrid.parentElement.classList.add('hidden');
                }
            } else {
                document.getElementById('product-detail-root').innerHTML = `
                    <div class="text-center py-20">
                        <h2 class="text-2xl font-bold text-gray-800">Producto no encontrado</h2>
                        <a href="tienda.html" class="text-[#351A81] underline mt-4 block">Volver a la tienda</a>
                    </div>
                `;
            }
        }
        else if (document.getElementById('catalog-root')) {
            window.StoreFilters.init(allProducts, (filteredProducts) => {
                window.StoreUI.renderGrid(filteredProducts);
            });

            const limit = parseInt(document.getElementById('catalog-root').dataset.limit || 8);
            window.StoreUI.renderGrid(allProducts.slice(0, limit));
            window.StoreUI.renderViewMoreButton(document.getElementById('catalog-root'));
        }

    } catch (error) {
        console.error("Application error:", error);
    }
});
