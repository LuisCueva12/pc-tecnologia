window.ComponentLoader = {
    async loadComponent(targetId, filePath) {
        const targetElement = document.getElementById(targetId);
        if (!targetElement) {
            console.warn(`Contenedor #${targetId} no encontrado, omitiendo ${filePath}`);
            return false;
        }

        try {
            const response = await fetch(filePath);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const htmlContent = await response.text();
            
            if (!htmlContent || htmlContent.trim().length === 0) {
                throw new Error('Contenido vacío recibido');
            }

            targetElement.innerHTML = htmlContent;

            if (targetId === 'navbar-root') {
                document.dispatchEvent(new Event('HeaderLoaded'));
            }
            if (targetId === 'hero-root') {
                document.dispatchEvent(new Event('HeroLoaded'));
            }
            
            return true;
        } catch (error) {
            console.error(`Error al cargar ${filePath} en #${targetId}:`, error);
            targetElement.innerHTML = `<div class="p-4 text-red-600 text-sm">Error al cargar componente</div>`;
            return false;
        }
    },

    async loadAll(components) {
        const results = await Promise.allSettled(
            components.map(comp => this.loadComponent(comp.id, comp.path))
        );
        
        const failed = results.filter((r, i) => r.status === 'rejected' || (r.status === 'fulfilled' && !r.value));
        if (failed.length > 0) {
            console.warn(`${failed.length} componente(s) no se pudieron cargar`);
        }
        
        return results;
    }
};
