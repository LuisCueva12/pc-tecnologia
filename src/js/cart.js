/**
 * Módulo de Carrito de Compras
 * Gestiona el estado del carrito usando LocalStorage.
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
        } else {
            console.log(`Producto ${productId} agregado.`);
        }
    },

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    },

    updateBadge() {
        const badge = document.getElementById('cart-count');
        if (!badge) return;

        const totalCount = this.items.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalCount;

        if (totalCount > 0) {
            badge.classList.remove('opacity-0');
        } else {
            badge.classList.add('opacity-0');
        }
    },

    async toggle() {
        if (this.isLoading) return;

        let sidebar = document.getElementById('cart-sidebar');
        // Simple check: exists and has the container
        const isBroken = sidebar && !document.getElementById('cart-items-container');

        if (!sidebar || isBroken) {
            this.isLoading = true;
            try {
                if (sidebar) sidebar.remove();

                const success = await this.loadSidebar();
                if (!success) return;

                // Tiny yield to allow paint
                await new Promise(r => setTimeout(r, 50));

                sidebar = document.getElementById('cart-sidebar');
                if (!sidebar) return;
            } finally {
                this.isLoading = false;
            }
        }

        const backdrop = document.getElementById('cart-backdrop');
        const panel = document.getElementById('cart-panel');
        if (!backdrop || !panel) return;

        if (sidebar.classList.contains('pointer-events-none')) {
            // OPEN
            sidebar.classList.remove('pointer-events-none');
            backdrop.classList.remove('pointer-events-none', 'opacity-0');
            backdrop.classList.add('opacity-100');
            panel.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
            this.render();
        } else {
            // CLOSE
            sidebar.classList.add('pointer-events-none');
            backdrop.classList.remove('opacity-100');
            backdrop.classList.add('opacity-0', 'pointer-events-none');
            panel.classList.add('translate-x-full');
            document.body.style.overflow = '';
        }
    },

    async loadSidebar() {
        try {
            // Cache busting to ensure fresh load
            const resp = await fetch(`./src/components/cart_sidebar.html?v=${Date.now()}`);
            if (resp.ok) {
                const html = await resp.text();
                document.body.insertAdjacentHTML('beforeend', html);
                console.log("Cart Sidebar loaded.");
                return true;
            }
            return false;
        } catch (e) {
            console.error("Error loading sidebar:", e);
            return false;
        }
    },

    render() {
        const container = document.getElementById('cart-items-container');
        const emptyState = document.getElementById('cart-empty-state');
        const totalEl = document.getElementById('cart-total');
        const countEl = document.getElementById('cart-sidebar-count');

        if (!container || !totalEl || !countEl || !emptyState) {
            // Silent return to avoid logs if called prematurely
            return;
        }

        container.innerHTML = '';
        container.appendChild(emptyState);

        if (this.items.length === 0) {
            emptyState.classList.remove('hidden');
            emptyState.classList.add('flex');
            totalEl.textContent = 'S/ 0.00';
            countEl.textContent = '(0)';
            return;
        }

        emptyState.classList.add('hidden');
        emptyState.classList.remove('flex');

        let total = 0;
        let totalItems = 0;
        const productsDB = window.allProducts || [];

        this.items.forEach(item => {
            const product = productsDB.find(p => p.id === item.id);
            if (!product) return;

            const itemTotal = product.price * item.quantity;
            total += itemTotal;
            totalItems += item.quantity;

            const html = `
                <div class="flex p-4 bg-white rounded-xl shadow-sm border border-gray-100/50 hover:shadow-md transition-shadow duration-300">
                    <div class="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center">
                        <img src="${product.image}" alt="${product.name}" class="h-auto w-auto max-h-full max-w-full object-contain p-2 mix-blend-multiply">
                    </div>
                    <div class="ml-5 flex flex-1 flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-start">
                                <h3 class="text-sm font-bold font-montserrat text-slate-800 line-clamp-2 pr-4">
                                    <a href="producto.html?id=${product.id}">${product.name}</a>
                                </h3>
                                <p class="text-sm font-bold text-[#351A81] whitespace-nowrap">S/ ${itemTotal.toFixed(2)}</p>
                            </div>
                            <p class="mt-1 text-[10px] text-gray-400 uppercase tracking-widest font-medium">${product.category}</p>
                        </div>
                        <div class="flex items-end justify-between mt-3">
                            <div class="flex items-center gap-3 bg-gray-50 rounded-full px-3 py-1 border border-gray-100">
                                <button onclick="window.StoreCart.updateQuantity(${item.id}, -1)" class="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-[#351A81] transition-colors pb-0.5">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M20 12H4"/></svg>
                                </button>
                                <span class="text-xs font-bold text-slate-700 w-4 text-center font-inter">${item.quantity}</span>
                                <button onclick="window.StoreCart.updateQuantity(${item.id}, 1)" class="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-[#351A81] transition-colors pb-0.5">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
                                </button>
                            </div>
                            <button type="button" onclick="window.StoreCart.remove(${item.id})" 
                                class="text-[10px] font-semibold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-wider flex items-center gap-1 group">
                                <svg class="w-3.5 h-3.5 group-hover:stroke-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                <span class="group-hover:underline decoration-red-500/30 underline-offset-2">Remover</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
        });

        totalEl.textContent = `S/ ${total.toFixed(2)}`;
        countEl.textContent = `(${totalItems})`;
    },

    updateQuantity(id, delta) {
        const item = this.items.find(i => i.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                this.remove(id);
                return;
            }
            this.save();
            this.updateBadge();
            this.render();
        }
    },

    remove(id) {
        this.items = this.items.filter(i => i.id !== id);
        this.save();
        this.updateBadge();
        this.render();

        if (window.StoreToast) {
            window.StoreToast.error('Producto eliminado');
        }
    },

    animateBadge() {
        const badge = document.getElementById('cart-count');
        if (badge) {
            badge.classList.add('scale-125');
            setTimeout(() => badge.classList.remove('scale-125'), 200);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.StoreCart.init();
    document.addEventListener('HeaderLoaded', () => {
        window.StoreCart.updateBadge();
    });
    setTimeout(() => {
        window.StoreCart.updateBadge();
    }, 1000);
});
