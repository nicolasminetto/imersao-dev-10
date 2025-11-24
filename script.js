const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("div input");
const botaoOrdenar = document.getElementById("botao-ordenar-ano");
const botaoReset = document.querySelector("h1"); // Seleciona o h1 como botão de reset
let dados = [];

// Função para carregar os dados do JSON e renderizar os cards iniciais
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Mostra todos os cards ao carregar a página
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardContainer.innerHTML = "<p>Erro ao carregar informações.</p>";
    }
}

// Função que é chamada ao clicar no botão de busca
function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    
    // Filtra os dados com base no nome do jogo
    const resultados = dados.filter(dado => dado.nome.toLowerCase().includes(termoBusca) || dado.descricao.toLowerCase().includes(termoBusca));
    
    renderizarCards(resultados);
}

// Função para ordenar os jogos por ano (do mais novo para o mais antigo)
function ordenarPorAno() {
    const dadosOrdenados = [...dados].sort((a, b) => b.ano - a.ano);
    renderizarCards(dadosOrdenados);
}

// Função para mostrar todos os jogos (resetar a visualização)
function mostrarTodos() {
    renderizarCards(dados);
}

// Função para renderizar os cards na tela
function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos

    if (cardsParaRenderizar.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum jogo encontrado.</p>";
        return;
    }

    cardsParaRenderizar.forEach((dado, index) => {
        const article = document.createElement("article");
        article.classList.add("card");

        // Adiciona um atraso na animação para um efeito escalonado
        article.style.animationDelay = `${index * 100}ms`;

        // Adiciona o evento de clique para isolar o card
        article.addEventListener('click', () => isolarCard(dado));

        // Usamos innerHTML para a estrutura principal
        article.innerHTML = `
            <img src="${dado.imagem}" alt="Box art do jogo ${dado.nome}">
            <h2>${dado.nome}</h2>
            <p>${dado.ano}</p>
            <p class="card-description">${dado.descricao}</p>
            <button class="ver-mais-btn">Ver mais</button>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;

        cardContainer.appendChild(article);

        // Lógica para o botão "Ver mais"
        const description = article.querySelector('.card-description');
        const verMaisBtn = article.querySelector('.ver-mais-btn');

        // Verifica se o texto está realmente transbordando (sendo cortado)
        const isOverflowing = description.scrollHeight > description.clientHeight;
        verMaisBtn.style.display = isOverflowing ? 'block' : 'none';

        verMaisBtn.addEventListener('click', () => {
            description.classList.toggle('expanded');
            const isExpanded = description.classList.contains('expanded');
            verMaisBtn.textContent = isExpanded ? 'Ver menos' : 'Ver mais';
        });
    });
}

// Função para criar e exibir o card isolado (modal)
function isolarCard(dado) {
    // Cria o overlay do modal
    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'modal-overlay';

    // Cria o conteúdo do modal
    modalOverlay.innerHTML = `
        <div class="modal-content">
            <button class="modal-close-btn">&times;</button>
            <img src="${dado.imagem}" alt="Box art do jogo ${dado.nome}">
            <h2>${dado.nome}</h2>
            <p><strong>Ano de Lançamento:</strong> ${dado.ano}</p>
            <p class="modal-description">${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Visitar Página</a>
        </div>
    `;

    // Adiciona o modal ao corpo do documento
    document.body.appendChild(modalOverlay);
    document.body.style.overflow = 'hidden'; // Impede o scroll da página ao fundo

    // Função para fechar o modal
    const fecharModal = () => {
        document.body.removeChild(modalOverlay);
        document.body.style.overflow = 'auto'; // Restaura o scroll
    };

    // Adiciona eventos para fechar o modal
    modalOverlay.querySelector('.modal-close-btn').addEventListener('click', fecharModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target.id === 'modal-overlay') {
            fecharModal();
        }
    });
}

// Carrega os dados assim que o script é executado
carregarDados();

// Adiciona o evento de clique ao botão de ordenar
botaoOrdenar.addEventListener('click', ordenarPorAno);

// Adiciona o evento de clique ao título para mostrar todos os jogos
botaoReset.addEventListener('click', mostrarTodos);