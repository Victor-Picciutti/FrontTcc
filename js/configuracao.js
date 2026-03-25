document.addEventListener('DOMContentLoaded', () => {

    /* ======================================================
       ELEMENTOS BÁSICOS
    ====================================================== */
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    const switches = document.querySelectorAll('.switch input');
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-danger');
    const themeOptions = document.querySelectorAll('.theme-option');
    const temaToggle = document.getElementById("tema-toggle");



    /* ======================================================
       1. SIDEBAR RESPONSIVA
    ====================================================== */
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            if (window.innerWidth <= 768) {
                sidebar.classList.toggle('active');
            } else {
                sidebar.classList.toggle('collapsed');
            }
        });

        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
                if (!sidebar.contains(e.target) && e.target !== menuToggle) {
                    sidebar.classList.remove('active');
                }
            }
        });
    }



    /* ======================================================
       2. MOSTRAR/OCULTAR SENHA
    ====================================================== */
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            togglePasswordBtn.innerHTML = isPassword ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
        });
    }



    /* ======================================================
       3. SWITCHES DE PREFERÊNCIAS
    ====================================================== */
    switches.forEach(switchInput => {
        switchInput.addEventListener('change', () => {
            const preferenceLabel = switchInput.closest('.preference-item, .security-item, .advanced-item');
            if (preferenceLabel) {
                const labelText = preferenceLabel.querySelector('span').textContent;
                console.log(`${labelText}: ${switchInput.checked ? 'Ativado' : 'Desativado'}`);
            }
        });
    });



    /* ======================================================
       4. SELEÇÃO DE APARÊNCIA (ROXO NEON / DARK PRO / AZUL DEV)
    ====================================================== */

    // Carregar aparência salva
    const savedAparencia = localStorage.getItem("aparencia");
    if (savedAparencia) {
        document.documentElement.classList.add(savedAparencia);
        themeOptions.forEach(opt => opt.classList.toggle("selected", opt.dataset.theme === savedAparencia));
    }

    // Trocar aparência
    themeOptions.forEach(option => {
        option.addEventListener("click", () => {

            themeOptions.forEach(opt => opt.classList.remove("selected"));
            option.classList.add("selected");

            document.documentElement.classList.remove(
                "theme-neon",
                "theme-darkpro",
                "theme-azuldev"
            );

            const tema = option.dataset.theme;
            document.documentElement.classList.add(tema);
            localStorage.setItem("aparencia", tema);
        });
    });



    /* ======================================================
       5. TEMA CLARO / ESCURO
    ====================================================== */

    // Carregar tema salvo
    const savedTema = localStorage.getItem("tema");
    if (savedTema === "light") {
        document.documentElement.classList.add("light");
        temaToggle.checked = true;
    }

    // Toggle do tema
    temaToggle.addEventListener("change", () => {
        document.documentElement.classList.toggle("light");
        const isLight = document.documentElement.classList.contains("light");
        localStorage.setItem("tema", isLight ? "light" : "dark");
    });



    /* ======================================================
       6. ANIMAÇÕES DE HOVER NOS BOTÕES
    ====================================================== */
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-2px)';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
    });



    /* ======================================================
       7. AÇÕES DOS BOTÕES
    ====================================================== */
    addButtonListeners();


    /* ======================================================
       8. VALIDAÇÃO DE FORMULÁRIO
    ====================================================== */
    setupFormValidation();

}); // FIM DO DOMContentLoaded








/*****************************************************
 * FUNÇÕES AUXILIARES
 *****************************************************/

function addButtonListeners() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-danger');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const btnText = btn.textContent.trim();

            if (btnText.includes('Salvar')) {
                showNotification('Alterações salvas com sucesso!', 'success');
            } else if (btnText.includes('Ver')) {
                showNotification('Abrindo histórico...', 'info');
            } else if (btnText.includes('Gerenciar')) {
                showNotification('Abrindo gerenciador de dispositivos...', 'info');
            } else if (btnText.includes('Limpar')) {
                showNotification('Cache limpo com sucesso!', 'success');
            } else if (btnText.includes('Redefinir')) {
                if (btnText.includes('Padrões')) {
                    if (confirm('Tem certeza que deseja restaurar os padrões? Esta ação é irreversível.')) {
                        showNotification('Padrões restaurados!', 'success');
                    }
                } else {
                    showNotification('Layout redefinido!', 'success');
                }
            } else if (btnText.includes('Sair')) {
                if (confirm('Tem certeza que deseja sair de todos os dispositivos?')) {
                    showNotification('Você foi desconectado de todos os dispositivos!', 'success');
                }
            } else if (btnText.includes('Deletar')) {
                if (confirm('Tem certeza que deseja deletar sua conta? Esta ação é irreversível.')) {
                    showNotification('Conta deletada com sucesso!', 'success');
                }
            }
        });
    });
}



function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#51cf66' : type === 'error' ? '#ff6b6b' : '#BB86FC'};
        color: white;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}



function setupFormValidation() {
    const formInputs = document.querySelectorAll('.form-input');
    
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.type === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                input.style.borderColor = emailRegex.test(input.value) ? '#51cf66' : '#ff6b6b';
            }
        });

        input.addEventListener('focus', () => {
            input.style.borderColor = '#BB86FC';
        });
    });
}



/*****************************************************
 * ANIMAÇÕES CSS
 *****************************************************/
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideInRight {
        from { opacity: 0; transform: translateX(100px); }
        to { opacity: 1; transform: translateX(0); }
    }

    @keyframes slideOutRight {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(100px); }
    }
`;
document.head.appendChild(style);
