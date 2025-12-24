/**
 * Orquestador de la Aplicación
 */

document.addEventListener('DOMContentLoaded', async () => {
    if (!window.ComponentLoader || !window.StoreUI || !window.StoreFilters) {
        console.error("Módulos críticos faltantes");
        return;
    }

    try {
        // 🔥 CARGAR TODOS LOS COMPONENTES EN UN SOLO LUGAR (ORDEN CORRECTO)
        const components = [];
        
        // Componentes principales (siempre presentes)
        if (document.getElementById('navbar-root')) {
            components.push({ id: 'navbar-root', path: './src/components/header.html' });
        }
        if (document.getElementById('catalog-root')) {
            components.push({ id: 'catalog-root', path: './src/components/catalog.html' });
        }
        if (document.getElementById('bestsellers-root')) {
            components.push({ id: 'bestsellers-root', path: './src/components/bestsellers.html' });
        }
        if (document.getElementById('whatsapp-root')) {
            components.push({ id: 'whatsapp-root', path: './src/components/whatsapp-float.html' });
        }
        if (document.getElementById('shop-root')) {
            components.push({ id: 'shop-root', path: './src/components/shop_layout.html' });
        }

        // Cargar todos los componentes primero
        await window.ComponentLoader.loadAll(components);

        // Esperar un momento para que el DOM se actualice completamente
        await new Promise(resolve => setTimeout(resolve, 100));

        // 🔥 Inicializar módulos DESPUÉS de que los componentes estén cargados
        if (window.StoreCart) {
            window.StoreCart.init();
        }

        // Inicializar header si existe (fallback si el evento HeaderLoaded no se disparó)
        if (document.getElementById('navbar') && window.initHeader) {
            window.initHeader();
        }


        await window.StoreUI.init();

        const response = await fetch('./src/data/products.json');
        if (!response.ok) throw new Error('Error al cargar productos');

        const allProducts = await response.json();
        window.allProducts = allProducts;

        if (window.SearchPreview) {
            window.SearchPreview.init(allProducts);
        }

        if (document.getElementById('shop-root')) {
            const shopRoot = document.getElementById('shop-root');
            const shopGrid = shopRoot ? shopRoot.querySelector('#product-grid') : null;
            if (shopGrid) {
                window.StoreFilters.init(allProducts, (filteredProducts) => {
                    window.StoreUI.renderGrid(filteredProducts, 'shop-root');
                });

                window.StoreUI.renderCategories(window.StoreFilters.getUniqueCategories());
                window.StoreUI.renderGrid(allProducts, 'shop-root');
            }
        }
        else if (document.getElementById('product-detail-root')) {
            const params = new URLSearchParams(window.location.search);
            const productId = parseInt(params.get('id'));
            const product = allProducts.find(p => p.id === productId);

            if (product) {
                await window.StoreUI.init();
                window.StoreUI.renderProductDetail(product);
            } else {
                const detailRoot = document.getElementById('product-detail-root');
                if (detailRoot) {
                    detailRoot.innerHTML = `
                        <div class="text-center py-20">
                            <h2 class="text-2xl font-bold text-gray-800">Producto no encontrado</h2>
                            <a href="tienda.html" class="text-[#351A81] underline mt-4 block">Volver a la tienda</a>
                        </div>
                    `;
                }
            }
        }
        else if (document.getElementById('catalog-root')) {
            const catalogRoot = document.getElementById('catalog-root');
            const catalogGrid = catalogRoot ? catalogRoot.querySelector('#product-grid') : null;
            
            if (catalogGrid) {
                const categories = [...new Set(allProducts.map(p => p.category))].filter(cat => cat !== 'Cables');
                const featuredProducts = [];

                categories.forEach(category => {
                    const categoryProducts = allProducts.filter(p => p.category === category);
                    if (categoryProducts.length >= 2) {
                        featuredProducts.push(categoryProducts[1]);
                    } else if (categoryProducts.length === 1) {
                        featuredProducts.push(categoryProducts[0]);
                    }
                });

                // Renderizar directamente en el grid del catálogo
                catalogGrid.innerHTML = '';
                featuredProducts.forEach(product => {
                    const cardHTML = window.StoreUI.fillCardTemplate(product);
                    catalogGrid.insertAdjacentHTML('beforeend', cardHTML);
                });
                
                window.StoreUI.renderViewMoreButton(catalogRoot);
            }
        }

        if (document.getElementById('related-products-section')) {
            const params = new URLSearchParams(window.location.search);
            const productId = parseInt(params.get('id'));
            const currentProduct = allProducts.find(p => p.id === productId);
            
            if (currentProduct) {
                const relatedGrid = document.getElementById('related-products-grid');
                if (relatedGrid) {
                    const related = allProducts
                        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
                        .slice(0, 4);
                    
                    if (related.length > 0) {
                        relatedGrid.innerHTML = '';
                        related.forEach(product => {
                            const cardHTML = window.StoreUI.fillCardTemplate(product);
                            if (cardHTML) {
                                relatedGrid.insertAdjacentHTML('beforeend', cardHTML);
                            }
                        });
                    } else {
                        relatedGrid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-8 font-body">No hay productos relacionados disponibles</p>';
                    }
                }
            }
        }

        if (document.getElementById('bestsellers-root')) {
            const bestsellersContainer = document.getElementById('bestsellers-root');
            const bestsellerGrid = bestsellersContainer ? bestsellersContainer.querySelector('#product-grid') : null;
            
            if (bestsellerGrid) {
                const limit = bestsellersContainer ? parseInt(bestsellersContainer.dataset.limit || 8) : 8;
                const bestsellers = allProducts.slice(0, limit);

                bestsellers.forEach(product => {
                    const cardHTML = window.StoreUI.fillCardTemplate(product);
                    bestsellerGrid.insertAdjacentHTML('beforeend', cardHTML);
                });
            }
        }

    } catch (error) {
        console.error("Error en la aplicación:", error);
    }
});
