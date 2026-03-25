// js/enviar-redacao.js

// Aguardar o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM carregado! Inicializando script...');
    
    // ===== ELEMENTOS DO DOM =====
    const redacaoTexto = document.getElementById('redacaoTexto');
    const btnEnviar = document.getElementById('btnEnviar');
    const contador = document.getElementById('contador');
    const temaTitulo = document.querySelector('.tema-titulo');
    
    // Verificar se encontrou os elementos
    console.log('📌 Elementos encontrados:', {
        redacaoTexto: redacaoTexto ? '✅' : '❌',
        btnEnviar: btnEnviar ? '✅' : '❌',
        contador: contador ? '✅' : '❌',
        temaTitulo: temaTitulo ? '✅' : '❌'
    });
    
    // ===== CONTADOR DE CARACTERES =====
    if (redacaoTexto && contador) {
        // Função para atualizar contador
        function atualizarContador() {
            const caracteres = redacaoTexto.value.length;
            contador.textContent = `${caracteres} caracteres`;
            
            // Mudar cor conforme quantidade
            if (caracteres === 0) {
                contador.style.color = '#9E9E9E'; // Cinza
            } else if (caracteres < 800) {
                contador.style.color = '#FF9800'; // Laranja (pouco)
            } else {
                contador.style.color = '#4CAF50'; // Verde (bom)
            }
            
            console.log('📊 Contador atualizado:', caracteres);
        }
        
        // Atualizar ao digitar
        redacaoTexto.addEventListener('input', atualizarContador);
        
        // Atualizar ao carregar a página
        atualizarContador();
        
        console.log('✅ Contador configurado!');
    } else {
        console.error('❌ Erro: Elementos do contador não encontrados!');
    }
    
    // ===== FUNÇÃO PARA SALVAR REDAÇÃO =====
    function salvarRedacao() {
        console.log('🔍 Função salvarRedacao chamada!');
        
        // Validar se os elementos existem
        if (!redacaoTexto) {
            alert('Erro: Campo de texto não encontrado!');
            return;
        }
        
        // Pegar valores
        const texto = redacaoTexto.value.trim();
        const tema = temaTitulo ? temaTitulo.textContent : 'Tema da Semana';
        const titulo = 'Redação - ' + new Date().toLocaleDateString('pt-BR');
        
        console.log('📄 Valores:', { 
            titulo: titulo,
            tema: tema, 
            texto: texto.substring(0, 50) + '...' // Mostrar só início
        });
        
        // VALIDAÇÕES
        if (texto === '') {
            alert('✏️ Escreva sua redação antes de enviar!');
            redacaoTexto.focus();
            return;
        }
        
        if (texto.length < 100) {
            if (!confirm('Sua redação está muito curta (menos de 100 caracteres). Deseja enviar mesmo assim?')) {
                return;
            }
        } else if (texto.length < 800) {
            const continuar = confirm(`Sua redação tem ${texto.length} caracteres. O recomendado é pelo menos 800. Deseja continuar?`);
            if (!continuar) {
                return;
            }
        }
        
        // ===== SALVAR NO LOCALSTORAGE =====
        try {
            // Criar ID único
            const id = Date.now().toString();
            
            // Criar objeto da redação
            const redacao = {
                id: id,
                titulo: titulo,
                tema: tema,
                texto: texto,
                dataEnvio: new Date().toISOString(),
                status: 'aguardando',
                nota: null,
                feedback: null
            };
            
            console.log('📦 Objeto redação criado:', redacao);
            
            // Verificar se RedacaoStorage existe
            if (typeof RedacaoStorage !== 'undefined' && RedacaoStorage.salvarRedacao) {
                // Usar o storage dedicado
                RedacaoStorage.salvarRedacao(redacao);
                console.log('✅ Redação salva usando RedacaoStorage!');
            } else {
                console.log('⚠️ RedacaoStorage não encontrado, salvando diretamente...');
                
                // Fallback: salvar direto no localStorage
                let redacoes = [];
                try {
                    const saved = localStorage.getItem('redacoes');
                    redacoes = saved ? JSON.parse(saved) : [];
                } catch (e) {
                    console.error('Erro ao ler localStorage:', e);
                    redacoes = [];
                }
                
                redacoes.push(redacao);
                localStorage.setItem('redacoes', JSON.stringify(redacoes));
                console.log('✅ Redação salva diretamente! Total:', redacoes.length);
            }
            
            // Verificar se salvou
            const verify = localStorage.getItem('redacoes');
            console.log('🔍 Verificação - localStorage contém:', verify ? 'dados' : 'vazio');
            
            // Mostrar mensagem de sucesso
            alert('✅ Redação enviada com sucesso!');
            
            // Limpar campo
            redacaoTexto.value = '';
            
            // Atualizar contador
            if (contador) {
                contador.textContent = '0 caracteres';
                contador.style.color = '#9E9E9E';
            }
            
            console.log('✨ Processo concluído!');
            
        } catch (error) {
            console.error('❌ Erro ao salvar:', error);
            alert('Erro ao salvar redação. Tente novamente.');
        }
    }
    
    // ===== CONFIGURAR BOTÃO =====
    if (btnEnviar) {
        // Remover eventos anteriores (se houver)
        btnEnviar.removeEventListener('click', salvarRedacao);
        
        // Adicionar evento
        btnEnviar.addEventListener('click', salvarRedacao);
        console.log('✅ Evento do botão configurado!');
        
        // Também garantir que o botão tem um ID e está funcionando
        btnEnviar.style.cursor = 'pointer';
    } else {
        console.error('❌ Botão "btnEnviar" não encontrado!');
        
        // Tentar encontrar por outros meios
        const botoes = document.querySelectorAll('button');
        console.log('🔍 Botões encontrados:', botoes.length);
        botoes.forEach((btn, i) => {
            console.log(`Botão ${i}:`, {
                id: btn.id,
                texto: btn.textContent,
                classes: btn.className
            });
            
            // Se encontrar o botão de enviar pelo texto
            if (btn.textContent.includes('Enviar') || btn.textContent.includes('Correção')) {
                console.log('✅ Botão encontrado pelo texto! Configurando...');
                btn.addEventListener('click', salvarRedacao);
            }
        });
    }
    
    // ===== TESTE RÁPIDO =====
    console.log('🚀 Script inicializado com sucesso!');
    console.log('📝 Para testar, clique no botão "Enviar para Correção"');
});