/**
 * Módulo de Notificaciones (Toasts)
 * Muestra alertas flotantes no intrusivas.
 */
window.StoreToast = {
    container: null,

    /**
     * Inicializa el contenedor de toasts en el DOM.
     */
    init() {
        if (!document.getElementById('toast-container')) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            // Posición: Abajo derecha, z-index alto para estar sobre todo
            this.container.className = 'fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none';
            document.body.appendChild(this.container);
        } else {
            this.container = document.getElementById('toast-container');
        }
    },

    /**
     * Muestra una notificación.
     * @param {string} message - Mensaje a mostrar.
     * @param {string} type - 'success' (verde/primary) o 'error' (rojo/remove).
     */
    show(message, type = 'success') {
        this.init();

        // Configuración de colores e iconos según tipo
        const isSuccess = type === 'success';
        const bgColor = isSuccess ? 'bg-[#351A81]' : 'bg-red-500';
        const icon = isSuccess
            ? '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>'
            : '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>';

        // Crear elemento Toast
        const toast = document.createElement('div');
        toast.className = `${bgColor} text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 transform transition-all duration-500 translate-y-10 opacity-0 pointer-events-auto min-w-[300px]`;

        toast.innerHTML = `
            <div class="flex-shrink-0">
                ${icon}
            </div>
            <div class="font-medium font-inter text-sm">
                ${message}
            </div>
        `;

        // Agregar al DOM
        this.container.appendChild(toast);

        // Animar entrada (Next Frame)
        requestAnimationFrame(() => {
            toast.classList.remove('translate-y-10', 'opacity-0');
        });

        // Eliminar después de 3 segundos
        setTimeout(() => {
            // Animar salida
            toast.classList.add('opacity-0', 'translate-x-full');

            // Remover del DOM al finalizar la transición css (500ms)
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.parentElement.removeChild(toast);
                }
            }, 500);
        }, 3000);
    },

    /**
     * Helpers rápidos
     */
    success(msg) { this.show(msg, 'success'); },
    error(msg) { this.show(msg, 'error'); }
};
