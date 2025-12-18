// modules/domElements.js

// Seleciona os elementos do DOM
export const apiKeyInput = document.getElementById('apiKey')
export const gameSelect = document.getElementById('gameSelect')
export const questionInput = document.getElementById('questionInput')
export const askButton = document.getElementById('askButton')
export const aiResponse = document.getElementById('aiResponse')
export const form = document.getElementById('form')

// valida se os elementos foram encontrados (ajuda no debug inicial)
if (!apiKeyInput || !gameSelect || !questionInput || !askButton || !aiResponse || !form) {
	console.warn('Algum elemento do DOM não foi encontrado. Verifique o HTML e a ordem de scripts.')
}