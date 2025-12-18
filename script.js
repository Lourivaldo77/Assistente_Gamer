const form = document.getElementById('form');
const questionInput = document.getElementById('questionInput');
const gameSelect = document.getElementById('gameSelect');
const aiResponse = document.getElementById('aiResponse');
const responseContent = aiResponse.querySelector('.response-content');
const askButton = document.getElementById('askButton');

// URL do seu servidor proxy
const SERVER_URL = 'http://localhost:3000/ask';

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const game = gameSelect.value;
    const question = questionInput.value;

    if (!game) {
        alert('Por favor, selecione um jogo.');
        return;
    }

    if (!question.trim()) {
        alert('Por favor, digite sua pergunta.');
        return;
    }

    // Desabilitar o botão e mostrar o loading
    askButton.disabled = true;
    askButton.textContent = 'Pensando...';
    aiResponse.classList.remove('hidden');
    responseContent.innerHTML = '<div class="loading"></div>';

    try {
        const response = await fetch(SERVER_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ game, question }),
        });

        if (!response.ok) {
            throw new Error(`Erro do servidor: ${response.statusText}`);
        }

        const data = await response.json();
        const converter = new showdown.Converter();
        const html = converter.makeHtml(data.answer);
        responseContent.innerHTML = html;

    } catch (error) {
        console.error('Erro ao buscar resposta:', error);
        responseContent.innerHTML = `<p style="color: #ff5555;">Ocorreu um erro ao buscar a resposta. Verifique se o servidor está rodando (npm start) e tente novamente.</p>`;
    } finally {
        // Reabilitar o botão
        askButton.disabled = false;
        askButton.textContent = 'Perguntar';
    }
});