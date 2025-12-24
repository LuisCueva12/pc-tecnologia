window.MobileMenu = {
    open() {
        const wrapper = document.getElementById('mobile-menu-wrapper');
        const backdrop = document.getElementById('mobile-menu-backdrop');
        const panel = document.getElementById('mobile-menu-panel');

        if (wrapper && backdrop && panel) {
            wrapper.classList.remove('pointer-events-none');
            backdrop.classList.remove('pointer-events-none', 'opacity-0');
            document.body.style.overflow = 'hidden';
            requestAnimationFrame(() => {
                panel.classList.remove('translate-x-full');
            });
        }
    },

    close() {
        const wrapper = document.getElementById('mobile-menu-wrapper');
        const backdrop = document.getElementById('mobile-menu-backdrop');
        const panel = document.getElementById('mobile-menu-panel');

        if (wrapper && backdrop && panel) {
            panel.classList.add('translate-x-full');
            backdrop.classList.add('opacity-0');
            document.body.style.overflow = '';
            setTimeout(() => {
                wrapper.classList.add('pointer-events-none');
                backdrop.classList.add('pointer-events-none');
            }, 300);
        }
    },

    toggle() {
        const panel = document.getElementById('mobile-menu-panel');
        if (!panel) return;

        const isOpen = !panel.classList.contains('translate-x-full');
        if (isOpen) {
            this.close();
        } else {
            this.open();
        }
    }
};

function initHeader() {
    const searchToggle = document.getElementById('mobile-search-toggle');
    const searchBar = document.getElementById('mobile-search-bar');
    const searchInput = document.getElementById('mobile-search-input');
    const navbar = document.getElementById('navbar');

    if (searchToggle && searchBar) {
        searchToggle.addEventListener('click', () => {
            searchBar.classList.toggle('hidden');
            if (!searchBar.classList.contains('hidden') && searchInput) {
                setTimeout(() => searchInput.focus(), 100);
            }
        });
    }

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.classList.add('shadow-md');
            } else {
                navbar.classList.remove('shadow-md');
            }
        });
    }
}

document.addEventListener('HeaderLoaded', () => {
    requestAnimationFrame(() => {
        requestAnimationFrame(initHeader);
    });
});

window.initHeader = initHeader;
