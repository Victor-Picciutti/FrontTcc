// dicas-enem.js - Interatividade para a página de dicas

document.addEventListener('DOMContentLoaded', function() {
    // Menu toggle (se existir)
    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            document.querySelector('.sidebar').classList.toggle('collapsed');
        });
    }

    // Checklist interativo - salva o estado no localStorage
    const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    
    // Carregar estado salvo
    checkboxes.forEach((checkbox, index) => {
        const savedState = localStorage.getItem(`checklist_${index}`);
        if (savedState === 'true') {
            checkbox.checked = true;
        }
        
        // Salvar estado quando alterado
        checkbox.addEventListener('change', function() {
            localStorage.setItem(`checklist_${index}`, this.checked);
        });
    });

    // Animação suave ao rolar para os cards
    const cards = document.querySelectorAll('.enem-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Dica do dia - aleatória
    const dicas = [
        "Revise a redação com atenção aos conectivos!",
        "Matemática: comece pelas questões mais fáceis.",
        "Não esqueça de levar caneta preta!",
        "Respire fundo se sentir ansiedade.",
        "Leia os comandos com atenção antes do texto."
    ];
    
    // Pode adicionar um elemento para mostrar dica do dia se quiser
    console.log("Dica do dia: " + dicas[Math.floor(Math.random() * dicas.length)]);
});