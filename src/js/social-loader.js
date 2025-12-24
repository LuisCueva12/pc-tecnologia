async function loadSocialConfig() {
    try {
        const response = await fetch('./src/data/social-config.json');
        const config = await response.json();
        
        if (config.whatsapp && window.WhatsAppConfig) {
            window.WhatsAppConfig.phoneNumber = config.whatsapp.phoneNumber;
            if (config.whatsapp.messages) {
                window.WhatsAppConfig.messages.general = config.whatsapp.messages.general;
                window.WhatsAppConfig.messages.productInquiry = (productName, price) =>
                    `${config.whatsapp.messages.productInquiry} ${productName}...`;
                window.WhatsAppConfig.messages.checkout = (items, total) => {
                    let message = `${config.whatsapp.messages.checkout}:\n\n`;
                    items.forEach(item => {
                        message += `- ${item.name} x${item.quantity} = S/ ${item.total.toFixed(2)}\n`;
                    });
                    message += `\nTotal: S/ ${total.toFixed(2)}`;
                    return message;
                };
            }
        }
        
        const footerSocial = document.querySelector('#footer-social');
        if (footerSocial && config.socialMedia) {
            footerSocial.innerHTML = config.socialMedia.map(social => `
                <a href="${social.url}" target="_blank" rel="noopener noreferrer" 
                   class="text-gray-400 ${social.color} transition-colors duration-300">
                    <span class="sr-only">${social.name}</span>
                    <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="${social.icon}" />
                    </svg>
                </a>
            `).join('');
        }

        document.dispatchEvent(new Event('SocialConfigLoaded'));
    } catch (error) {
        console.error('Error cargando configuración social:', error);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadSocialConfig);
} else {
    loadSocialConfig();
}

