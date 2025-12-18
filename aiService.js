// modules/aiService.js

export async function perguntarAI(question, game = '', apiKey) {
    if (!apiKey) throw new Error('API key is required')

    const model = 'gemini-1.5-flash'
    const geminiURL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

    const prompt = `
## Especialidade
Você é um especialista assistente de meta para o jogo ${game}

## Tarefa
Responda as perguntas do usuário com base em conhecimento de estratégias, builds e dicas.

## Regras
- Se você não sabe a resposta, responda com 'Não sei' e não invente.
- Se a pergunta não está relacionada ao jogo, responda com 'Essa pergunta não está relacionada ao jogo'.
- Considere a data atual ${new Date().toLocaleDateString()}.

## Resposta
- Seja direto e responda em markdown.

---
Aqui está a pergunta do usuário: ${question}
`

    const contents = [{ role: 'user', parts: [{ text: prompt }] }]
    const tools = [{ google_search: {} }]

    const res = await fetch(geminiURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents, tools })
    })

    if (!res.ok) {
        const text = await res.text().catch(() => '')
        throw new Error(`Gemini API error: ${res.status} ${res.statusText} ${text}`)
    }

    const data = await res.json()
    if (!data || !data.candidates || !data.candidates[0]) {
        throw new Error('Resposta inválida da API')
    }

    const part = data.candidates[0].content?.parts?.[0]
    return part?.text ?? ''
}