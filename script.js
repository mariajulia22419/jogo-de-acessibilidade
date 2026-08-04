// Variáveis de estado do jogo
let tamanhoFonteAtual = 16;
let missaoFonteConcluida = false;
let missaoTemaConcluida = false;

// Elementos do DOM
const body = document.body;
const btnAumentar = document.getElementById('btn-aumentar');
const btnDiminuir = document.getElementById('btn-diminuir');
const btnTema = document.getElementById('btn-tema');

const missaoFonte = document.getElementById('missao-fonte');
const missaoTema = document.getElementById('missao-tema');
const mensagemVitoria = document.getElementById('mensagem-vitoria');

// Função para alterar o tamanho da fonte
function alterarFonte(delta) {
    tamanhoFonteAtual += delta;
    // Limites para a fonte não ficar ilegível
    if (tamanhoFonteAtual < 12) tamanhoFonteAtual = 12;
    if (tamanhoFonteAtual > 24) tamanhoFonteAtual = 24;

    document.documentElement.style.setProperty('--font-size-base', `${tamanhoFonteAtual}px`);

    // Validar missão
    if (!missaoFonteConcluida) {
        missaoFonteConcluida = true;
        missaoFonte.textContent = "✅ Ajustar o tamanho do texto";
        missaoFonte.classList.add('concluido');
        checarVitoria();
    }
}

// Eventos para os botões de fonte
btnAumentar.addEventListener('click', () => alterarFonte(2));
btnDiminuir.addEventListener('click', () => alterarFonte(-2));

// Evento para o botão de tema (Claro/Escuro)
btnTema.addEventListener('click', () => {
    body.classList.toggle('modo-escuro');

    if (body.classList.contains('modo-escuro')) {
        btnTema.textContent = "Ativar Modo Claro ☀️";
    } else {
        btnTema.textContent = "Ativar Modo Escuro 🌙";
    }

    // Validar missão
    if (!missaoTemaConcluida) {
        missaoTemaConcluida = true;
        missaoTema.textContent = "✅ Alternar o modo de contraste";
        missaoTema.classList.add('concluido');
        checarVitoria();
    }
});

// Função para verificar se todas as missões foram concluídas
function checarVitoria() {
    if (missaoFonteConcluida && missaoTemaConcluida) {
        mensagemVitoria.classList.remove('oculto');
    }
}
