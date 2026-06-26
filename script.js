const urlForm = document.getElementById("urlForm");
const urlInput = document.getElementById("urlInput");
const restartButton = document.getElementById("restartButton");
const browserScreen = document.getElementById("browserScreen");
const stepCounter = document.getElementById("stepCounter");
const stepLabel = document.getElementById("stepLabel");
const stepTitle = document.getElementById("stepTitle");
const stepDescription = document.getElementById("stepDescription");
const keyboardInstruction = document.getElementById("keyboardInstruction");
const protocolStack = document.getElementById("protocolStack");
const directionLabel = document.getElementById("directionLabel");
const progressBar = document.getElementById("progressBar");

let simulationStarted = false;
let currentStep = -1;
let typedUrl = "";

const steps = [
  {
    label: "Etapa 1",
    title: "O navegador interpreta a URL",
    description: "O navegador separa o endereço em partes: protocolo, nome do site e caminho solicitado.",
    icon: "🧭",
    visualTitle: "Interpretando o endereço",
    visualText: "O navegador identifica para onde deve ir e qual recurso deve pedir.",
    detail: () => `URL informada: ${typedUrl}`,
    layers: [
      ["7", "Aplicação", "O navegador prepara a solicitação"]
    ],
    direction: "Cliente"
  },
  {
    label: "Etapa 2",
    title: "O nome do site é convertido em endereço IP",
    description: "O DNS funciona como uma lista telefônica da internet: transforma o nome do site em um endereço IP.",
    icon: "📖",
    visualTitle: "Consulta ao DNS",
    visualText: "O nome do site é associado ao endereço numérico do servidor.",
    detail: () => `${getHost()} → 203.0.113.10`,
    flow: ["Nome do site", "DNS", "Endereço IP"],
    layers: [
      ["7", "DNS", "Nome do site → endereço IP"]
    ],
    direction: "Cliente / DNS"
  },
  {
    label: "Etapa 3",
    title: "A requisição do navegador é criada",
    description: "O navegador monta uma mensagem simples pedindo a página ao servidor.",
    icon: "📝",
    visualTitle: "Criando a requisição",
    visualText: "Uma solicitação HTTP é preparada.",
    detail: () => `GET /  |  Host: ${getHost()}`,
    layers: [
      ["7", "HTTP", "Pedido da página"]
    ],
    direction: "Cliente"
  },
  {
    label: "Etapa 4",
    title: "Os dados são protegidos",
    description: "Em conexões HTTPS, o conteúdo é criptografado antes de atravessar a internet.",
    icon: "🔐",
    visualTitle: "Protegendo os dados",
    visualText: "A mensagem é embaralhada para que terceiros não consigam lê-la facilmente.",
    detail: () => "HTTP + TLS = HTTPS",
    layers: [
      ["7", "HTTP", "Pedido da página"],
      ["6", "TLS", "Criptografia simplificada"]
    ],
    direction: "Cliente"
  },
  {
    label: "Etapa 5",
    title: "O TCP organiza a entrega",
    description: "O TCP adiciona informações para permitir a entrega correta, ordenada e confiável.",
    icon: "📦",
    visualTitle: "Preparando a entrega",
    visualText: "A mensagem recebe portas e controle de sequência.",
    detail: () => "Porta de origem → porta 443",
    layers: [
      ["7", "HTTP", "Pedido da página"],
      ["6", "TLS", "Conteúdo protegido"],
      ["4", "TCP", "Portas e controle de entrega"]
    ],
    direction: "Cliente"
  },
  {
    label: "Etapa 6",
    title: "O IP define origem e destino",
    description: "A camada de rede adiciona os endereços IP do computador e do servidor.",
    icon: "🗺️",
    visualTitle: "Definindo a rota",
    visualText: "O pacote agora sabe de onde saiu e para onde deve ir.",
    detail: () => "IP do cliente → 203.0.113.10",
    layers: [
      ["7", "HTTP", "Pedido da página"],
      ["6", "TLS", "Conteúdo protegido"],
      ["4", "TCP", "Entrega confiável"],
      ["3", "IP", "Origem e destino"]
    ],
    direction: "Cliente"
  },
  {
    label: "Etapa 7",
    title: "A rede local prepara o envio físico",
    description: "Ethernet ou Wi-Fi adiciona informações da rede local. Depois, tudo é transformado em bits.",
    icon: "📡",
    visualTitle: "Saindo do computador",
    visualText: "Os dados viram sinais elétricos, ópticos ou de rádio.",
    detail: () => "Quadro local → 0101010101...",
    layers: [
      ["7", "HTTP", "Pedido da página"],
      ["6", "TLS", "Conteúdo protegido"],
      ["4", "TCP", "Entrega confiável"],
      ["3", "IP", "Origem e destino"],
      ["2", "Ethernet / Wi-Fi", "Entrega na rede local"],
      ["1", "Bits", "Sinal físico"]
    ],
    direction: "Cliente"
  },
  {
    label: "Etapa 8",
    title: "Os dados atravessam a internet",
    description: "Roteadores encaminham o pacote por diferentes redes até ele chegar ao servidor.",
    icon: "🌐",
    visualTitle: "Travessia pela rede",
    visualText: "Cada roteador escolhe o próximo caminho.",
    detail: () => "Cliente → roteadores → servidor",
    flow: ["Seu computador", "Internet", "Servidor"],
    layers: [
      ["3", "IP", "Usado pelos roteadores"],
      ["1", "Sinais", "Cabo, fibra ou rádio"]
    ],
    direction: "Rede"
  },
  {
    label: "Etapa 9",
    title: "O servidor desmonta os dados",
    description: "No servidor, as informações adicionadas no cliente são lidas e removidas na ordem inversa.",
    icon: "🧩",
    visualTitle: "Desencapsulamento",
    visualText: "Bits viram quadro, pacote, segmento e finalmente uma requisição HTTP.",
    detail: () => "Bits → Ethernet → IP → TCP → TLS → HTTP",
    layers: [
      ["1", "Bits", "Sinais recebidos"],
      ["2", "Ethernet", "Quadro validado"],
      ["3", "IP", "Destino confirmado"],
      ["4", "TCP", "Dados reorganizados"],
      ["6", "TLS", "Conteúdo descriptografado"],
      ["7", "HTTP", "Pedido entregue ao servidor"]
    ],
    direction: "Servidor",
    returning: true
  },
  {
    label: "Etapa 10",
    title: "O servidor processa a solicitação",
    description: "O servidor localiza a página, consulta sistemas necessários e monta a resposta.",
    icon: "🖥️",
    visualTitle: "Processando a página",
    visualText: "O servidor prepara HTML, CSS, imagens e scripts.",
    detail: () => "Resposta: HTTP 200 OK",
    layers: [
      ["7", "Servidor Web", "Monta a resposta"]
    ],
    direction: "Servidor",
    returning: true
  },
  {
    label: "Etapa 11",
    title: "A resposta volta ao navegador",
    description: "A resposta é encapsulada no servidor, atravessa a internet e é desencapsulada no computador.",
    icon: "↩️",
    visualTitle: "Retorno dos dados",
    visualText: "O caminho é repetido no sentido contrário.",
    detail: () => "Servidor → internet → navegador",
    flow: ["Servidor", "Internet", "Seu navegador"],
    layers: [
      ["7", "HTTP", "Resposta da página"],
      ["6", "TLS", "Resposta protegida"],
      ["4", "TCP", "Entrega confiável"],
      ["3", "IP", "Destino: cliente"],
      ["2", "Ethernet / Wi-Fi", "Rede local"],
      ["1", "Bits", "Sinais físicos"]
    ],
    direction: "Retorno",
    returning: true
  },
  {
    label: "Etapa 12",
    title: "O navegador monta e exibe a página",
    description: "O HTML define a estrutura, o CSS cuida da aparência e os scripts adicionam comportamento.",
    icon: "✅",
    visualTitle: "Página carregada",
    visualText: "O resultado finalmente aparece na tela do navegador.",
    detail: () => `Conteúdo exibido de ${getHost()}`,
    layers: [
      ["7", "HTML", "Estrutura da página"],
      ["7", "CSS", "Aparência"],
      ["7", "JavaScript", "Interações"]
    ],
    direction: "Navegador",
    returning: true,
    final: true
  }
];

function normalizeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function getHost() {
  try {
    return new URL(typedUrl).host;
  } catch {
    return typedUrl.replace(/^https?:\/\//, "");
  }
}

function renderProtocolStack(step) {
  protocolStack.innerHTML = "";
  step.layers.forEach(([number, name, explanation], index) => {
    const item = document.createElement("div");
    item.className = `protocol-layer${step.returning ? " returning" : ""}`;
    item.style.animationDelay = `${index * 0.06}s`;
    item.innerHTML = `
      <div class="protocol-number">${number}</div>
      <div class="protocol-text">
        <strong>${name}</strong>
        <span>${explanation}</span>
      </div>
    `;
    protocolStack.appendChild(item);
  });
}

function renderVisual(step) {
  if (step.final) {
    browserScreen.innerHTML = `
      <div class="loaded-page">
        <header>
          <strong>${getHost()}</strong>
          <nav>Início &nbsp; Conteúdo &nbsp; Contato</nav>
        </header>
        <main>
          <h3>Página carregada com sucesso</h3>
          <p>
            O navegador recebeu os dados do servidor e montou esta página usando HTML, CSS e JavaScript.
          </p>
          <div class="cards">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </main>
      </div>
    `;
    return;
  }

  const flow = step.flow
    ? `
      <div class="flow-line">
        <div class="flow-node">${step.flow[0]}</div>
        <div class="flow-arrow">➜</div>
        <div class="flow-node">${step.flow[step.flow.length - 1]}</div>
      </div>
    `
    : "";

  browserScreen.innerHTML = `
    <div class="visual-state">
      <div class="visual-icon">${step.icon}</div>
      <h3>${step.visualTitle}</h3>
      <p>${step.visualText}</p>
      ${flow}
      <div class="visual-detail">${step.detail()}</div>
    </div>
  `;
}

function renderStep() {
  const step = steps[currentStep];
  stepCounter.textContent = `${currentStep + 1} / ${steps.length}`;
  stepLabel.textContent = step.label;
  stepTitle.textContent = step.title;
  stepDescription.textContent = step.description;
  directionLabel.textContent = step.direction;
  progressBar.style.width = `${((currentStep + 1) / steps.length) * 100}%`;

  renderProtocolStack(step);
  renderVisual(step);

  keyboardInstruction.textContent = step.final
    ? "Simulação concluída. Pressione Enter para reiniciar."
    : "Pressione Enter para avançar para a próxima etapa.";
}

function startSimulation() {
  typedUrl = normalizeUrl(urlInput.value);

  if (!typedUrl) {
    urlInput.focus();
    urlInput.placeholder = "Digite uma URL válida para começar";
    return;
  }

  try {
    new URL(typedUrl);
  } catch {
    urlInput.focus();
    urlInput.select();
    return;
  }

  simulationStarted = true;
  currentStep = 0;
  urlInput.value = typedUrl;
  urlInput.blur();
  renderStep();
}

function nextStep() {
  if (!simulationStarted) {
    startSimulation();
    return;
  }

  if (currentStep === steps.length - 1) {
    resetSimulation();
    return;
  }

  currentStep += 1;
  renderStep();
}

function resetSimulation() {
  simulationStarted = false;
  currentStep = -1;
  typedUrl = "";
  urlInput.value = "";
  stepCounter.textContent = `0 / ${steps.length}`;
  stepLabel.textContent = "Início";
  stepTitle.textContent = "Navegador pronto";
  stepDescription.textContent = "O navegador ainda não recebeu nenhum endereço.";
  keyboardInstruction.textContent = "Digite uma URL e pressione Enter.";
  directionLabel.textContent = "Cliente";
  progressBar.style.width = "0";
  protocolStack.innerHTML = '<div class="empty-stack">Os protocolos aparecerão aqui.</div>';
  browserScreen.innerHTML = `
    <div class="welcome-state">
      <div class="browser-icon">🌐</div>
      <h2>Digite um endereço para começar</h2>
      <p>Exemplo: <strong>www.exemplo.com</strong></p>
    </div>
  `;
  urlInput.focus();
}

urlForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!simulationStarted) startSimulation();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;

  if (document.activeElement === urlInput && !simulationStarted) {
    return;
  }

  event.preventDefault();
  nextStep();
});

restartButton.addEventListener("click", resetSimulation);

window.addEventListener("load", () => {
  urlInput.focus();
});
