// modules/markdownRenderer.js

// Transforma o texto markdown em HTML
export const markdownToHTML = (text) => {
    const converter = new showdown.Converter()
    return converter.makeHtml(text)
}