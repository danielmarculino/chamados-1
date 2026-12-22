// =====================================
// SISTEMA DE NOTIFICAÇÕES DE TI
// =====================================

// Lista de mensagens simuladas
const mensagens = [
    "🖨️ Minha impressora parou!",
    "🔐 Esqueci a senha do meu usuário.",
    "💻 Meu computador não liga!",
    "📶 O Wi-Fi parou!",
    "🖥️ Não consigo acessar o sistema.",
    "🛠️ Preciso de suporte técnico.",
    "📧 Meu Outlook não abre!",
    "⚠️ Estou sem acesso à rede.",
    "🔌 Meu monitor não liga!"
];

// Localiza os elementos do HTML
const fundo = document.getElementById("mensagens-fundo");
const formulario = document.querySelector("form");

// Cria as duas áreas laterais
const lateralEsquerda = document.createElement("div");
const lateralDireita = document.createElement("div");

lateralEsquerda.className = "lateral-mensagens";
lateralDireita.className = "lateral-mensagens";

// Identifica cada lado
lateralEsquerda.id = "lateral-esquerda";
lateralDireita.id = "lateral-direita";

// Adiciona as áreas ao fundo
if (fundo && formulario) {
    fundo.appendChild(lateralEsquerda);
    fundo.appendChild(lateralDireita);
}

// Ajusta as áreas conforme o formulário
function ajustarLaterais() {

    if (!formulario || !fundo) return;

    const area = formulario.getBoundingClientRect();

    const margem = 15;

    // Área esquerda
    lateralEsquerda.style.left = "0px";

    lateralEsquerda.style.width =
        Math.max(0, area.left - margem) + "px";

    // Área direita
    lateralDireita.style.left =
        (area.right + margem) + "px";

    lateralDireita.style.width =
        Math.max(0, window.innerWidth - area.right - margem) + "px";
}

// Cria uma notificação
function criarMensagem() {

    if (!fundo || !formulario) return;

    ajustarLaterais();

    const larguraMinima = 170;

    const ladosDisponiveis = [];

    if (lateralEsquerda.getBoundingClientRect().width >= larguraMinima) {
        ladosDisponiveis.push(lateralEsquerda);
    }

    if (lateralDireita.getBoundingClientRect().width >= larguraMinima) {
        ladosDisponiveis.push(lateralDireita);
    }

    if (ladosDisponiveis.length === 0) return;

    // Escolhe um lado aleatório
    const lateral = ladosDisponiveis[
        Math.floor(Math.random() * ladosDisponiveis.length)
    ];

    // Cria a mensagem
    const mensagem = document.createElement("div");

    mensagem.className = "mensagem-ti";

    mensagem.textContent =
        mensagens[Math.floor(Math.random() * mensagens.length)];

    // Escolhe uma altura aleatória
    mensagem.style.top =
        (10 + Math.random() * 70) + "%";

    // Adiciona à lateral
    lateral.appendChild(mensagem);

    // Remove após 7 segundos
    setTimeout(() => {
        mensagem.remove();
    }, 7000);
}

// Atualiza as laterais ao redimensionar a janela
window.addEventListener("resize", ajustarLaterais);

// Inicia o sistema
if (fundo && formulario) {

    ajustarLaterais();

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        criarMensagem();

        setInterval(criarMensagem, 2500);
    }
}