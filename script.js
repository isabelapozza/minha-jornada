document.addEventListener('DOMContentLoaded', () => {
    const galeriaMissoes = document.getElementById('galeria-missoes');
    const loadingMessage = document.querySelector('.loading-message');

    // --- 1. CARREGAR AS MISSÕES DO BACKEND ---
    async function carregarMissoes() {
        try {
            const response = await fetch('/api/missoes'); // Chama o backend
            if (!response.ok) throw new Error('Falha ao carregar dados');

            const missoes = await response.json();

            if (loadingMessage) loadingMessage.remove(); // Remove o "Carregando..."

            missoes.forEach(missao => {
                const card = document.createElement('div');
                card.classList.add('missao-card');

                // --- DATA FOI REMOVIDA DAQUI ---

                // Nova estrutura de HTML para o card
                card.innerHTML = `
                    <div class="card-conteudo">
                        <h3>${missao.titulo}</h3>
                        <p>${missao.aprendizado.substring(0, 100)}...</p>
                        <ul class="card-tags">
                            ${missao.tecnologias.map(tech => `<li>${tech}</li>`).join('')}
                        </ul>
                    </div>
                `;

                // Adiciona o evento de clique para abrir o modal
                card.addEventListener('click', () => mostrarDetalhes(missao));
                galeriaMissoes.appendChild(card);
            });
        } catch (error) {
            console.error("Erro:", error);
            if (loadingMessage) loadingMessage.textContent = "Erro ao carregar missões.";
        }
    }

    // --- 2. MOSTRAR O MODAL (POPUP) ---
    function mostrarDetalhes(missao) {
        // Remove qualquer modal antigo para não duplicar
        const modalAntigo = document.querySelector('.missao-detalhes');
        if (modalAntigo) modalAntigo.remove();

        // --- DATA FOI REMOVIDA DAQUI ---

        // Cria o HTML do modal
        const detalhesContainer = document.createElement('div');
        detalhesContainer.classList.add('missao-detalhes');
        detalhesContainer.innerHTML = `
            <div class="detalhes-conteudo">
                <button class="close-btn">&times;</button>
                <h3>${missao.titulo}</h3>
                <h4>Meu Aprendizado</h4>
                <p>${missao.aprendizado}</p>

                <h4>Temas Explorados</h4>
                <ul>
                    ${missao.temas.map(tema => `<li>${tema}</li>`).join('')}
                </ul>

                <h4>Tecnologias Utilizadas</h4>
                <ul class="card-tags">
                    ${missao.tecnologias.map(tech => `<li>${tech}</li>`).join('')}
                </ul>
            </div>
        `;
        document.body.appendChild(detalhesContainer);

        // Mostra o modal
        setTimeout(() => detalhesContainer.classList.add('active'), 10);

        // Funções para fechar o modal
        const fechar = () => {
            detalhesContainer.classList.remove('active');
            setTimeout(() => detalhesContainer.remove(), 300);
        };
        detalhesContainer.querySelector('.close-btn').addEventListener('click', fechar);
        detalhesContainer.addEventListener('click', (e) => {
            if (e.target === detalhesContainer) fechar(); // Fecha ao clicar fora
        });
    }

    // --- 3. NAVEGAÇÃO SUAVE DA NAVBAR ---
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    carregarMissoes();
});