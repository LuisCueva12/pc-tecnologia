/**
 * Orquestador Principal de la Aplicación
 * Conecta UI, Componentes y Lógica de Negocio.
 */
document.addEventListener('DOMContentLoaded', async () => {

    // 1. CONFIGURACIÓN DE PÁGINAS
    // Definimos qué componentes cargar según la página actual.
    // Si existe el contenedor en el DOM, cargamos su HTML.
    const SECTIONS = [];

    // Header y Footer (Comunes) - Ya manejados por components.js, pero aseguramos carga si fuera necesario.
    // layouts específicos:
    if (document.getElementById('hero-root')) SECTIONS.push({ id: 'hero-root', path: './src/components/hero.html' });
    if (document.getElementById('catalog-root')) SECTIONS.push({ id: 'catalog-root', path: './src/components/catalog.html' }); // Home
    if (document.getElementById('shop-root')) SECTIONS.push({ id: 'shop-root', path: './src/components/shop_layout.html' });   // Tienda

    // Verificamos dependencias críticas
    if (!window.ComponentLoader || !window.StoreUI || !window.StoreFilters) {
        console.error("Faltan módulos JS críticos (ui.js, filters.js o components.js).");
        return;
    }

    try {
        // 2. CARGA DE ESTRUCTURA VISUAL (HTML)
        await Promise.all(
            SECTIONS.map(section => window.ComponentLoader.loadComponent(section.id, section.path))
        );

        // Inicializar Template de Tarjeta (para poder renderizar después)
        await window.StoreUI.init();

        // 3. CARGA DE DATOS (JSON)
        const response = await fetch('./src/data/products.json');
        if (!response.ok) throw new Error('Error cargando productos.json');
        const allProducts = await response.json();
        window.allProducts = allProducts; // Exponer para el carrito

        // 4. INICIALIZACIÓN SEGÚN PÁGINA

        // A. PÁGINA DE TIENDA (Con Sidebar)
        if (document.getElementById('shop-root')) {
            // Generar checkboxes de categorías en el Sidebar
            window.StoreUI.renderCategories(window.StoreFilters.getUniqueCategories.call({ allProducts })); // Hack rápido o usar método estático
            // Mejor: StoreFilters necesita los productos para saber las categorías

            // Inicializar filtros y conectar con la UI
            window.StoreFilters.init(allProducts, (filteredProducts) => {
                // Callback: Qué hacer cuando cambian los filtros
                window.StoreUI.renderGrid(filteredProducts);
            });

            // Hack para renderizar categorías correctamente usando la lógica de filtros
            window.StoreUI.renderCategories(window.StoreFilters.getUniqueCategories());

            // Renderizado inicial (Todo)
            window.StoreUI.renderGrid(allProducts);
        }

        // C. PÁGINA DE DETALLE DE PRODUCTO
        else if (document.getElementById('product-detail-root')) {
            const params = new URLSearchParams(window.location.search);
            const productId = parseInt(params.get('id'));

            const product = allProducts.find(p => p.id === productId);

            if (product) {
                // 1. Renderizar Detalle Principal
                window.StoreUI.renderProductDetail(product);

                // 2. Buscar Productos Similares
                // Misma categoría, distinto ID. Tomamos máximo 4.
                const related = allProducts
                    .filter(p => p.category === product.category && p.id !== product.id)
                    .slice(0, 4);

                // 3. Renderizar Relacionados
                if (related.length > 0) {
                    window.StoreUI.renderRelatedProducts(related);
                } else {
                    // Si no hay relacionados, ocultar sección (opcional, o mostrar mensaje)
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

        // B. HOME PAGE (Sin Sidebar, con Límite)
        else if (document.getElementById('catalog-root')) {
            // Inicializar filtros solo para la búsqueda global (Header)
            window.StoreFilters.init(allProducts, (filteredProducts) => {
                // Si buscan desde el home, actualizamos el grid limitado
                window.StoreUI.renderGrid(filteredProducts);
            });

            // Aplicar límite "Nuestros Destacados"
            const limit = parseInt(document.getElementById('catalog-root').dataset.limit || 8);
            window.StoreUI.renderGrid(allProducts.slice(0, limit));
            window.StoreUI.renderViewMoreButton(document.getElementById('catalog-root')); // Botón Ver Todo
        }

    } catch (error) {
        console.error("Error iniciando la aplicación:", error);
    }
});
