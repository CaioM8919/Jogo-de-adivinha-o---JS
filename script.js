// Gera número secreto entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Define número máximo de tentativas
let tentativasRestantes = 10;

// Pega elementos do HTML
const input = document.getElementById("tentativa");
const botao = document.getElementById("botaoChutar");
const mensagem = document.getElementById("mensagem");
const tentativasTexto = document.getElementById("tentativasRestantes");

// Mostra tentativas iniciais
tentativasTexto.textContent = "Tentativas restantes: " + tentativasRestantes;

// Evento de clique no botão
botao.addEventListener("click", function () {

    const palpite = parseInt(input.value);

    // Validação
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número válido entre 1 e 100.";
        return;
    }

    // Se o jogador acertar
    if (palpite === numeroSecreto) {
        mensagem.textContent = "Você acertou! 🎉";
        botao.disabled = true;
        return;
    }

    // Se errar, perde uma tentativa
    tentativasRestantes--;

    // Dicas
    if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior.";
    } else {
        mensagem.textContent = "O número secreto é menor.";
    }

    // Atualiza tentativas na tela
    tentativasTexto.textContent = "Tentativas restantes: " + tentativasRestantes;

    // Se acabar as tentativas
    if (tentativasRestantes === 0) {
        mensagem.textContent = "Você perdeu! O número secreto era " + numeroSecreto;
        botao.disabled = true;
    }

});
