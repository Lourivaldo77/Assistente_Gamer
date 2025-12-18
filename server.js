import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 3000;

// Obter o caminho do diretório atual
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configurações do servidor
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, ''))); // Serve os arquivos estáticos (html, css, js)

// Verifica se a API Key está configurada
if (!process.env.GEMINI_API_KEY) {
    throw new Error("A variável de ambiente GEMINI_API_KEY não está definida.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/ask', async (req, res) => {
    const { game, question } = req.body;

    if (!game || !question) {
        return res.status(400).json({ error: 'Jogo e pergunta são obrigatórios.' });
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `Você é um assistente especialista em ${game}. Responda à seguinte pergunta de forma clara e útil: ${question}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ answer: text });

    } catch (error) {
        console.error("Erro ao gerar conteúdo:", error);
        res.status(500).json({ error: 'Falha ao comunicar com a IA.' });
    }
});

app.listen(port, () => {
    console.log(`Servidor proxy rodando em http://localhost:${port}`);
    console.log('Certifique-se de que sua GEMINI_API_KEY está configurada no arquivo .env');
});