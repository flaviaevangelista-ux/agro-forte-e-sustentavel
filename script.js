// Array com dicas de manejo sustentável
const dicasAgro = [
    "Rotação de culturas: Ajuda a manter os nutrientes do solo e reduz pragas.",
    "Plantio Direto: Protege o solo contra erosão e mantém a umidade natural.",
    "Uso de defensivos biológicos: Reduz o impacto ambiental e protege a biodiversidade.",
    "Irrigação por gotejamento: Economiza água entregando a quantidade exata para a raiz.",
    "Preservação de APPs: Matas ciliares protegem os rios que abastecem a própria lavoura."
];

// Elementos do DOM
const btnMensagem = document.getElementById('btn-mensagem');
const mensagemDinamica = document.getElementById('mensagem-dinamica');
const cards = document.querySelectorAll('.card');

// Evento para mostrar dica aleatória
btnMensagem.addEventListener('click', () => {
    // Escolhe uma frase aleatória do array
    const indiceAleatorio = Math.floor(Math.random() * dicasAgro.length);
    
    // Altera o texto e aplica efeito de transição simples
    mensagemDinamica.classList.remove('visivel');
    mensagemDinamica.classList.add('oculto');
    
    setTimeout(() => {
        mensagemDinamica.textContent = dicasAgro[indiceAleatorio];
        mensagemDinamica.classList.remove('oculto');
        mensagemDinamica.classList.