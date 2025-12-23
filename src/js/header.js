/**
 * Header Controller
 * Handles Mobile Menu, Mobile Search Toggle, and Sticky Navigation
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Logic ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenuSidebar = document.getElementById('mobile-menu-sidebar');
    const body = document.body;

    function openMenu() {
        if (!mobileMenuOverlay || !mobileMenuSidebar) return;
        mobileMenuOverlay.classList.remove('hidden');
        // Force reflow for transition
        void mobileMenuOverlay.offsetWidth;
        mobileMenuOverlay.classList.remove('opacity-0');

        mobileMenuSidebar.classList.remove('translate-x-full');
        body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeMenu() {
        if (!mobileMenuOverlay || !mobileMenuSidebar) return;
        mobileMenuOverlay.classList.add('opacity-0');
        mobileMenuSidebar.classList.add('translate-x-full');

        setTimeout(() => {
            mobileMenuOverlay.classList.add('hidden');
            body.style.overflow = '';
        }, 300);
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMenu);
    if (closeMobileMenuBtn) closeMobileMenuBtn.addEventListener('click', closeMenu);
    if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', closeMenu);


    // --- Mobile Search Toggle ---
    const mobileSearchToggle = document.getElementById('mobile-search-toggle');
    const mobileSearchBar = document.getElementById('mobile-search-bar');
    const mobileSearchInput = document.getElementById('mobile-search-input');

    if (mobileSearchToggle && mobileSearchBar) {
        mobileSearchToggle.addEventListener('click', () => {
            mobileSearchBar.classList.toggle('hidden');
            if (!mobileSearchBar.classList.contains('hidden') && mobileSearchInput) {
                mobileSearchInput.focus();
            }
        });
    }


    // --- Sticky Header Effect ---
    const navbar = document.getElementById('navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.classList.add('shadow-md');
                navbar.classList.add('py-0');
            } else {
                navbar.classList.remove('shadow-md');
                navbar.classList.remove('py-0');
            }
        });
    }

});
