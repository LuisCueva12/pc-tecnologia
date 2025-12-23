/**
 * WhatsApp Configuration
 */

const WHATSAPP_CONFIG = {
    phoneNumber: '51999999999',

    messages: {
        general: 'Hola, quiero información sobre sus productos',

        productInquiry: (productName, price) =>
            `Hola, estoy interesado en el producto: *${productName}* (S/ ${price})`,

        checkout: (items, total) => {
            let message = 'Hola, quiero realizar el siguiente pedido:\n\n';
            items.forEach(item => {
                message += `- ${item.name} x${item.quantity} = S/ ${item.total.toFixed(2)}\n`;
            });
            message += `\nTotal: S/ ${total.toFixed(2)}`;
            return message;
        }
    },

    generateURL: function (message) {
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${this.phoneNumber}?text=${encodedMessage}`;
    }
};

window.WhatsAppConfig = WHATSAPP_CONFIG;
