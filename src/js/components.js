window.ComponentLoader = {
    async loadComponent(targetId, filePath) {
        const targetElement = document.getElementById(targetId);
        if (!targetElement) {
            console.error(`[ComponentLoader] Container #${targetId} not found.`);
            return;
        }

        try {
            const response = await fetch(filePath);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const htmlContent = await response.text();
            targetElement.innerHTML = htmlContent;

            // Dispatch Event
            if (targetId === 'navbar-root') {
                document.dispatchEvent(new Event('HeaderLoaded'));
            }
        } catch (error) {
            console.error(`[ComponentLoader] Failed to load ${filePath}:`, error);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.ComponentLoader.loadComponent('navbar-root', './src/components/header.html');
    window.ComponentLoader.loadComponent('footer-root', './src/components/footer.html');
});
