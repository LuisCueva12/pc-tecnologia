/**
 * Cargador de Categorías Dinámicas
 */

async function loadCategories() {
    try {
        const response = await fetch('./src/data/products.json');
        if (!response.ok) throw new Error('No se pudo cargar products.json');

        const products = await response.json();
        const categoriesMap = new Map();

        products.forEach(product => {
            if (!categoriesMap.has(product.category)) {
                categoriesMap.set(product.category, {
                    name: product.category,
                    image: product.image,
                    count: 1
                });
            } else {
                categoriesMap.get(product.category).count++;
            }
        });

        const categories = Array.from(categoriesMap.values())
            .sort((a, b) => b.count - a.count)
            .slice(0, 6);

        const grid = document.getElementById('categories-grid');
        if (!grid) return;

        grid.innerHTML = categories.map(category => `
            <a href="tienda.html?categoria=${encodeURIComponent(category.name)}" 
               class="flex flex-col items-center group cursor-pointer">
                <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white shadow-md flex items-center justify-center mb-3 group-hover:shadow-xl transition-all group-hover:scale-105 duration-300 overflow-hidden border-2 border-gray-100 group-hover:border-blue-500">
                    <img src="${category.image}" 
                         alt="${category.name}" 
                         class="w-16 h-16 sm:w-20 sm:h-20 object-contain p-2"
                         onerror="this.src='./src/assets/logo.png'">
                </div>
                <span class="text-sm font-semibold text-gray-700 text-center group-hover:text-blue-600 transition-colors">
                    ${category.name}
                </span>
            </a>
        `).join('');

    } catch (error) {
        console.error('Error cargando categorías:', error);
        const grid = document.getElementById('categories-grid');
        if (grid) {
            grid.innerHTML = `
                <div class="col-span-full text-center py-8">
                    <p class="text-gray-500">No se pudieron cargar las categorías</p>
                </div>
            `;
        }
    }
}

window.loadCategories = loadCategories;

function initCategories() {
    const grid = document.getElementById('categories-grid');
    if (grid) {
        loadCategories();
        return true;
    }
    return false;
}

// Exportar para inicialización centralizada desde app.js
window.initCategories = initCategories;
