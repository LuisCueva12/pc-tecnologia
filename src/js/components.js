/**
 * Component Loader
 */

window.ComponentLoader = {
    async loadComponent(targetId, filePath) {
        const targetElement = document.getElementById(targetId);
        if (!targetElement) {
            console.error(`Container #${targetId} not found.`);
            return;
        }

        try {
            const response = await fetch(filePath);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const htmlContent = await response.text();
            targetElement.innerHTML = htmlContent;

            if (targetId === 'navbar-root') {
                document.dispatchEvent(new Event('HeaderLoaded'));
            }
            if (targetId === 'hero-root') {
                document.dispatchEvent(new Event('HeroLoaded'));
            }
        } catch (error) {
            console.error(`Failed to load ${filePath}:`, error);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.ComponentLoader.loadComponent('navbar-root', './src/components/header.html');
    window.ComponentLoader.loadComponent('hero-root', './src/components/hero.html');
    window.ComponentLoader.loadComponent('promo-root', './src/components/promo-banner.html');
    window.ComponentLoader.loadComponent('faq-root', './src/components/faq.html');
    window.ComponentLoader.loadComponent('footer-root', './src/components/footer.html');
    window.ComponentLoader.loadComponent('whatsapp-root', './src/components/whatsapp-float.html');
});
