document.addEventListener('DOMContentLoaded', () => {
    // 1. Atualizar o ano no rodapé automaticamente
    const currentYear = new Date().getFullYear();
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = currentYear;
    }

    // 2. Animação de Revelação ao Rolar (Scroll Reveal)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Seleciona seções e cards para animar
    const elementsToAnimate = document.querySelectorAll('section, article, .destaque-tecnico, .img-servicos');
    
    elementsToAnimate.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // 3. Contador de Visitas Real
    const updateCounter = async () => {
        const counterEl = document.getElementById('visit-count');
        if (!counterEl) return;

        try {
            // Utilizamos a API de contagem
            const response = await fetch('https://api.countapi.xyz/hit/globaltec-assistencia.com.br/visits'); 
            const data = await response.json();
            const totalVisitas = data.value;
            
            counterEl.textContent = totalVisitas.toLocaleString();
        } catch (error) {
            counterEl.textContent = "Disponível em breve";
        }
    };
    updateCounter();
});