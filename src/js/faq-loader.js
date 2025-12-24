async function loadFAQ() {
    try {
        const response = await fetch('./src/data/faq-config.json');
        const config = await response.json();
        
        const section = document.getElementById('faq-root');
        if (!section) return;
        
        const questionsHTML = config.questions.map(q => `
            <details class="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
                <summary class="flex items-center justify-between p-6 cursor-pointer list-none font-body">
                    <span class="text-subheading font-body text-gray-900 pr-8">
                        ${q.question}
                    </span>
                    <svg class="w-5 h-5 text-[#351A81] flex-shrink-0 transform transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </summary>
                <div class="px-6 pb-6 pt-0">
                    <p class="text-body font-body text-gray-600 leading-relaxed">
                        ${q.answer}
                    </p>
                </div>
            </details>
        `).join('');
        
        section.innerHTML = `
            <section class="pt-16 pb-12 md:pb-16 bg-gray-50 relative z-10">
                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-12">
                        <h2 class="text-heading font-body text-gray-900 mb-4">
                            ${config.title}
                        </h2>
                        <p class="text-body font-body text-gray-600">
                            ${config.subtitle}
                        </p>
                    </div>
                    <div class="space-y-4">
                        ${questionsHTML}
                    </div>
                    <div class="mt-16 mb-8 text-center">
                        <p class="text-body font-body text-gray-600 mb-4">
                            ${config.contact.text}
                        </p>
                        <a href="${config.contact.button.href}" class="inline-flex items-center gap-2 bg-[#351A81] hover:bg-[#4a24b3] text-white px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 shadow-md hover:shadow-lg font-body">
                            <span>${config.contact.button.text}</span>
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>
        `;
    } catch (error) {
        console.error('Error cargando FAQ:', error);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadFAQ);
} else {
    loadFAQ();
}

