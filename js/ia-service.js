// js/ia-service.js

// URL base da API - CORRIGIDA para porta 3000
const IA_API = 'http://localhost:3000';

class IAService {
    
    // Corrigir redação
    static async corrigirRedacao(redacao) {
        try {
            console.log('📤 Enviando redação para correção:', {
                titulo: redacao.titulo,
                tema: redacao.tema,
                tamanho: redacao.texto?.length || 0
            });
            
            const response = await fetch(`${IA_API}/corrigir-redacao`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    titulo: redacao.titulo || 'Sem título',
                    texto: redacao.texto,
                    tema: redacao.tema || 'Tema não especificado'
                })
            });
            
            console.log('📥 Status da resposta:', response.status);
            
            // Verificar se a resposta é OK
            if (!response.ok) {
                const erroTexto = await response.text();
                console.error('❌ Resposta de erro:', erroTexto);
                return {
                    sucesso: false,
                    erro: `Servidor respondeu com status ${response.status}`
                };
            }
            
            const data = await response.json();
            console.log('📦 Dados recebidos:', data);
            
            if (data.sucesso) {
                return {
                    sucesso: true,
                    dados: data.dados
                };
            } else {
                return {
                    sucesso: false,
                    erro: data.erro || 'Erro ao corrigir redação'
                };
            }
        } catch (error) {
            console.error('❌ Erro detalhado na correção:', error);
            console.error('❌ Mensagem:', error.message);
            
            // Mensagem de erro específica para cada tipo de problema
            let mensagemErro = 'Erro de conexão com o serviço de IA. ';
            
            if (error.message.includes('Failed to fetch')) {
                mensagemErro += 'Verifique se o servidor está rodando na porta 3000.';
            } else if (error.message.includes('NetworkError')) {
                mensagemErro += 'Problema de rede. Verifique sua conexão.';
            } else {
                mensagemErro += error.message;
            }
            
            return {
                sucesso: false,
                erro: mensagemErro
            };
        }
    }

    // Salvar correção no histórico
    static salvarCorrecao(redacaoId, correcao) {
        try {
            console.log('💾 Salvando correção para redação:', redacaoId);
            
            const redacoes = RedacaoStorage.getTodasRedacoes();
            const index = redacoes.findIndex(r => r.id === redacaoId);
            
            if (index !== -1) {
                // Converter nota de 0-1000 para 0-10
                const notaConvertida = correcao.nota ? (correcao.nota / 100) : 0;
                
                redacoes[index].status = 'corrigida';
                redacoes[index].nota = notaConvertida;
                redacoes[index].feedback = correcao.feedback || 'Correção realizada por IA';
                redacoes[index].correcaoDetalhada = {
                    competencias: correcao.competencias || [],
                    sugestoes: correcao.sugestoes || [],
                    notaTotal: correcao.nota || 0,
                    dataCorrecao: new Date().toISOString()
                };
                
                localStorage.setItem('redacoes', JSON.stringify(redacoes));
                console.log('✅ Correção salva com sucesso');
                return true;
            }
            
            console.warn('⚠️ Redação não encontrada:', redacaoId);
            return false;
        } catch (error) {
            console.error('❌ Erro ao salvar correção:', error);
            return false;
        }
    }

    // Buscar correção de uma redação
    static getCorrecao(redacaoId) {
        try {
            const redacoes = RedacaoStorage.getTodasRedacoes();
            const redacao = redacoes.find(r => r.id === redacaoId);
            return redacao?.correcaoDetalhada || null;
        } catch (error) {
            console.error('❌ Erro ao buscar correção:', error);
            return null;
        }
    }

    // Gerar tema aleatório
    static async gerarTema() {
        try {
            const response = await fetch(`${IA_API}/gerar-tema`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            const data = await response.json();
            return data.tema || 'Tema não disponível';
        } catch (error) {
            console.error('❌ Erro ao gerar tema:', error);
            return 'Erro ao gerar tema. Tente novamente.';
        }
    }

    // Gerar texto de apoio para um tema
    static async gerarTextoApoio(tema) {
        try {
            const response = await fetch(`${IA_API}/gerar-texto-apoio`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ tema })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            const data = await response.json();
            return data.textoApoio || '';
        } catch (error) {
            console.error('❌ Erro ao gerar texto de apoio:', error);
            return '';
        }
    }

    // Gerar múltiplos temas
    static async gerarMultiplosTemas(quantidade = 5) {
        try {
            const response = await fetch(`${IA_API}/gerar-multiplos-temas`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ quantidade })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            const data = await response.json();
            return data.dados || [];
        } catch (error) {
            console.error('❌ Erro ao gerar múltiplos temas:', error);
            return [];
        }
    }
}