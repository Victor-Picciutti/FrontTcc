// redacao-storage.js - Gerenciamento de redações no localStorage
const RedacaoStorage = {
    // Chave usada no localStorage
    STORAGE_KEY: 'redacoes_enem',
    
    // Buscar todas as redações
    getTodasRedacoes() {
        const redacoes = localStorage.getItem(this.STORAGE_KEY);
        return redacoes ? JSON.parse(redacoes) : [];
    },
    
    // Salvar uma nova redação
    salvarRedacao(redacao) {
        const redacoes = this.getTodasRedacoes();
        
        // Adiciona ID único e data
        const novaRedacao = {
            id: Date.now(), // timestamp como ID
            ...redacao,
            dataEnvio: new Date().toISOString(),
            status: 'aguardando', // aguardando, corrigida
            nota: null,
            feedback: null
        };
        
        redacoes.push(novaRedacao);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(redacoes));
        
        return novaRedacao;
    },
    
    // Atualizar uma redação (para quando for corrigida)
    atualizarRedacao(id, dados) {
        const redacoes = this.getTodasRedacoes();
        const index = redacoes.findIndex(r => r.id === id);
        
        if (index !== -1) {
            redacoes[index] = { ...redacoes[index], ...dados };
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(redacoes));
            return true;
        }
        return false;
    },
    
    // Deletar uma redação
    deletarRedacao(id) {
        const redacoes = this.getTodasRedacoes();
        const novasRedacoes = redacoes.filter(r => r.id !== id);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(novasRedacoes));
    },
    
    // Calcular estatísticas
    getEstatisticas() {
        const redacoes = this.getTodasRedacoes();
        
        const total = redacoes.length;
        const corrigidas = redacoes.filter(r => r.status === 'corrigida').length;
        const aguardando = redacoes.filter(r => r.status === 'aguardando').length;
        
        // Calcular média das notas (apenas redações corrigidas)
        const notas = redacoes
            .filter(r => r.status === 'corrigida' && r.nota !== null)
            .map(r => r.nota);
        
        const media = notas.length > 0 
            ? (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(1)
            : '-';
        
        return {
            total,
            corrigidas,
            aguardando,
            media
        };
    },
    
    // Dados para o gráfico mensal
    getDadosMensais(meses = 6) {
        const redacoes = this.getTodasRedacoes();
        const hoje = new Date();
        
        // Agrupar por mês
        const dadosMensais = [];
        const labels = [];
        
        for (let i = meses - 1; i >= 0; i--) {
            const data = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
            const mesAno = data.toLocaleDateString('pt-BR', { month: 'short' });
            labels.push(mesAno);
            
            // Filtrar redações do mês
            const redacoesMes = redacoes.filter(r => {
                const dataRedacao = new Date(r.dataEnvio);
                return dataRedacao.getMonth() === data.getMonth() &&
                       dataRedacao.getFullYear() === data.getFullYear();
            });
            
            const notas = redacoesMes
                .filter(r => r.status === 'corrigida' && r.nota !== null)
                .map(r => r.nota);
            
            const media = notas.length > 0 
                ? notas.reduce((a, b) => a + b, 0) / notas.length 
                : 0;
            
            dadosMensais.push({
                mes: mesAno,
                media: media,
                quantidade: redacoesMes.length
            });
        }
        
        return {
            labels,
            notas: dadosMensais.map(d => d.media),
            quantidades: dadosMensais.map(d => d.quantidade)
        };
    }
};