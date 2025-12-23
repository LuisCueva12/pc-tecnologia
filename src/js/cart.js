/**
 * Shopping Cart Module
 */

window.StoreCart = {
    items: [],
    isLoading: false,

    init() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.items = JSON.parse(savedCart);
        }
        this.updateBadge();
    },

    add(productId, quantity = 1) {
        quantity = parseInt(quantity);
        const existingItem = this.items.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ id: productId, quantity: quantity });
        }

        this.save();
        this.updateBadge();
        this.animateBadge();

        if (window.StoreToast) {
            window.StoreToast.success('Producto agregado correctamente');
        }
    },

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    },

    updateBadge() {
        const totalCount = this.items.reduce((sum, item) => sum + item.quantity, 0);

        // 1. Badge del Header
        const badge = document.getElementById('cart-count');
        if (badge) {
            badge.textContent = totalCount;
            if (totalCount > 0) {
                badge.classList.remove('opacity-0', 'scale-0');
            } else {
                badge.classList.add('scale-0');
            }
        }

        // 2. Contador del Sidebar (si existe)
        const sidebarCount = document.getElementById('cart-sidebar-count');
        if (sidebarCount) {
            sidebarCount.textContent = `(${totalCount})`;
        }
    },

    async createSidebar() {
        this.isLoading = true;

        const response = await fetch('./src/components/cart_sidebar.html');
        const html = await response.text();

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        document.body.appendChild(tempDiv.firstElementChild);

        this.isLoading = false;
        this.renderItems();
        this.updateBadge(); // <--- Sincronización crucial añadida
    },

    open() {
        const sidebarWrapper = document.getElementById('cart-sidebar');
        const backdrop = document.getElementById('cart-backdrop');
        const panel = document.getElementById('cart-panel');

        if (sidebarWrapper && backdrop && panel) {
            this.renderItems();

            // Habilitar interacción
            sidebarWrapper.classList.remove('pointer-events-none');
            backdrop.classList.remove('pointer-events-none', 'opacity-0');

            // Animar panel
            requestAnimationFrame(() => {
                panel.classList.remove('translate-x-full');
            });
        }
    },

    close() {
        const sidebarWrapper = document.getElementById('cart-sidebar');
        const backdrop = document.getElementById('cart-backdrop');
        const panel = document.getElementById('cart-panel');

        if (sidebarWrapper && backdrop && panel) {
            // Animar cierre
            panel.classList.add('translate-x-full');
            backdrop.classList.add('opacity-0');

            // Deshabilitar interacción después de la animación
            setTimeout(() => {
                sidebarWrapper.classList.add('pointer-events-none');
                backdrop.classList.add('pointer-events-none');
            }, 500); // 500ms coincide con duration-500 del CSS
        }
    },

    async toggle() {
        if (this.isLoading) return;

        let panel = document.getElementById('cart-panel');

        if (!panel) {
            await this.createSidebar();
            panel = document.getElementById('cart-panel');
        }

        if (panel) {
            const isOpen = !panel.classList.contains('translate-x-full');
            if (isOpen) {
                this.close();
            } else {
                this.open();
            }
        }
    },

    renderItems() {
        const container = document.getElementById('cart-items-container');
        const emptyState = document.getElementById('cart-empty-state');
        const footer = document.getElementById('cart-footer');

        if (!container) return;

        if (this.items.length === 0) {
            container.classList.add('hidden');
            if (emptyState) emptyState.classList.remove('hidden');
            if (footer) footer.classList.add('hidden');
            return;
        }

        container.classList.remove('hidden');
        if (emptyState) emptyState.classList.add('hidden');
        if (footer) footer.classList.remove('hidden');

        const productsData = window.allProducts || [];
        let html = '';
        let subtotal = 0;

        this.items.forEach(cartItem => {
            const product = productsData.find(p => p.id === cartItem.id);
            if (!product) return;

            const itemTotal = product.price * cartItem.quantity;
            subtotal += itemTotal;

            html += `
                <div class="flex gap-4 p-4 border-b border-gray-200">
                    <img src="${product.image}" alt="${product.name}" class="w-20 h-20 object-cover rounded">
                    <div class="flex-1">
                        <h4 class="font-semibold text-gray-900 text-sm">${product.name}</h4>
                        <p class="text-xs text-gray-500">${product.category}</p>
                        <div class="flex items-center gap-2 mt-2">
                            <button onclick="window.StoreCart.updateQuantity(${product.id}, ${cartItem.quantity - 1})" 
                                    class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300">
                                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
                                </svg>
                            </button>
                            <span class="text-sm font-medium w-8 text-center">${cartItem.quantity}</span>
                            <button onclick="window.StoreCart.updateQuantity(${product.id}, ${cartItem.quantity + 1})" 
                                    class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300">
                                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-[#351A81]">S/ ${itemTotal.toFixed(2)}</p>
                        <button onclick="window.StoreCart.remove(${product.id})" 
                                class="text-red-500 hover:text-red-700 text-xs mt-2">
                            Eliminar
                        </button>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;

        const subtotalEl = document.getElementById('cart-subtotal');
        const totalEl = document.getElementById('cart-total');
        if (subtotalEl) subtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
    },

    updateQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            this.remove(productId);
            return;
        }

        const item = this.items.find(i => i.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.save();
            this.updateBadge();
            this.renderItems();
        }
    },

    remove(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.updateBadge();
        this.renderItems();

        if (window.StoreToast) {
            window.StoreToast.error('Producto eliminado');
        }
    },

    clear() {
        this.items = [];
        this.save();
        this.updateBadge();
        this.renderItems();
    },

    animateBadge() {
        const badge = document.getElementById('cart-count');
        if (badge) {
            badge.classList.add('scale-125');
            setTimeout(() => badge.classList.remove('scale-125'), 300);
        }
    },

    checkout() {
        if (this.items.length === 0) {
            if (window.StoreToast) {
                window.StoreToast.error('El carrito está vacío');
            }
            return;
        }

        const productsData = window.allProducts || [];
        let total = 0;
        const itemsForWhatsApp = [];

        this.items.forEach(cartItem => {
            const product = productsData.find(p => p.id === cartItem.id);
            if (product) {
                const itemTotal = product.price * cartItem.quantity;
                total += itemTotal;
                itemsForWhatsApp.push({
                    name: product.name,
                    quantity: cartItem.quantity,
                    total: itemTotal
                });
            }
        });

        if (window.WhatsAppConfig) {
            const message = window.WhatsAppConfig.messages.checkout(itemsForWhatsApp, total);
            const url = window.WhatsAppConfig.generateURL(message);
            window.open(url, '_blank');
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.StoreCart.init();
});
