// tema-semana.js
const btnGerarTema = document.getElementById("btnGerarTema");
const temaAleatorioBox = document.getElementById("temaAleatorioBox");
const temaAleatorio = document.getElementById("temaAleatorio");
const dataTema = document.getElementById("dataTema");
const usarTemaBtn = document.getElementById("usarTema");
const listaHistoricoAleatorio = document.getElementById("listaHistoricoAleatorio");

let temaAtual = "";
let textoApoioAtual = "";

// =============================
// GERAR TEMA VIA IA (API)
// =============================
btnGerarTema.addEventListener("click", async () => {
  btnGerarTema.disabled = true;
  btnGerarTema.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gerando...';

  try {
    // Primeiro: gera o tema
    const response = await fetch("http://localhost:3000/gerar-tema", {
      method: "POST"
    });

    if (!response.ok) throw new Error("Erro na requisição ao servidor.");

    const data = await response.json();
    temaAtual = data.tema || "Tema não gerado.";
    
    // Segundo: gera o texto de apoio baseado no tema
    const textoResponse = await fetch("http://localhost:3000/gerar-texto-apoio", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ tema: temaAtual })
    });
    
    if (textoResponse.ok) {
      const textoData = await textoResponse.json();
      textoApoioAtual = textoData.textoApoio || "";
    } else {
      textoApoioAtual = "Texto de apoio não disponível no momento.";
    }

    temaAleatorio.textContent = temaAtual;
    dataTema.textContent = "Gerado em: " + new Date().toLocaleDateString();
    temaAleatorioBox.classList.remove("hidden");

  } catch (error) {
    alert("❌ Erro ao gerar tema. Veja o console para detalhes.");
    console.error("Erro fetch:", error);
  }

  btnGerarTema.disabled = false;
  btnGerarTema.innerHTML = '<i class="fas fa-bolt"></i> Gerar Tema';
});

// =============================
// USAR TEMA (agora com texto de apoio)
// =============================
usarTemaBtn.addEventListener("click", () => {
  if (!temaAtual) return;

  const dataAtual = new Date().toLocaleDateString();
  const novoTema = { 
    texto: temaAtual, 
    data: dataAtual,
    textoApoio: textoApoioAtual 
  };

  let historico = JSON.parse(localStorage.getItem("historicoAleatorio")) || [];

  // Remove duplicados
  historico = historico.filter(t => t.texto !== temaAtual);

  historico.unshift(novoTema);
  historico = historico.slice(0, 5);

  localStorage.setItem("historicoAleatorio", JSON.stringify(historico));
  
  // Salva o tema E o texto de apoio para a próxima página
  localStorage.setItem("temaEscolhido", temaAtual);
  localStorage.setItem("textoApoioEscolhido", textoApoioAtual);

  // Redireciona para a página de redação
  window.location.href = "enviar-redacao.html";
});

// =============================
// CARREGAR HISTÓRICO AO ABRIR
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const historicoSalvo = JSON.parse(localStorage.getItem("historicoAleatorio")) || [];

  historicoSalvo.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.texto}</strong><br>
      <small>${item.data}</small>
    `;
    listaHistoricoAleatorio.appendChild(li);
  });
  
  // Verifica se veio do histórico e carrega o tema
  const temaSalvo = localStorage.getItem("temaEscolhido");
  const textoApoioSalvo = localStorage.getItem("textoApoioEscolhido");
  
  if (temaSalvo && window.location.pathname.includes('enviar-redacao.html')) {
    document.querySelector('.tema-titulo').textContent = temaSalvo;
    document.querySelector('.texto-motivador').textContent = textoApoioSalvo || "Texto de apoio não disponível.";
  }
});