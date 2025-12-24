function initHeader() {
    const navbar = document.getElementById('navbar');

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

function setupWhatsAppButtons() {
    const cotizarDesktop = document.getElementById('cotizar-desktop-btn');
    const cotizarMobile = document.getElementById('cotizar-mobile-btn');

    function updateWhatsAppLinks() {
        if (window.WhatsAppConfig && window.WhatsAppConfig.messages && window.WhatsAppConfig.messages.general) {
            const message = window.WhatsAppConfig.messages.general;
            const url = window.WhatsAppConfig.generateURL(message);
            
            if (cotizarDesktop) {
                cotizarDesktop.href = url;
            }
            if (cotizarMobile) {
                cotizarMobile.href = url;
            }
        }
    }

    if (window.WhatsAppConfig) {
        updateWhatsAppLinks();
    } else {
        document.addEventListener('SocialConfigLoaded', updateWhatsAppLinks);
    }
}

document.addEventListener('HeaderLoaded', () => {
    initHeader();
    setupWhatsAppButtons();
});

window.initHeader = initHeader;
