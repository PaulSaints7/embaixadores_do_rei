/* =====================================================
   CENTRO DE FORMAÇÃO — MÁQUINAS PESADAS
   SIMULADOR INTERATIVO DE ESCAVADEIRA HIDRÁULICA

   Arquivo: js/simulador.js

   Funcionalidades:
   - Articulação da lança
   - Movimento do braço
   - Movimento da caçamba
   - Giro da estrutura superior
   - Controles por pressão contínua
   - Painel de informações
   - Indicadores de movimento
   - Centralização da máquina
   - Pausa da simulação

   SIMULAÇÃO EDUCATIVA
===================================================== */


/* =====================================================
   01. ELEMENTOS PRINCIPAIS
===================================================== */

const svg = document.getElementById("escavadeira");

const lanca = document.getElementById("lanca");
const braco = document.getElementById("braco");
const cacamba = document.getElementById("cacamba");

const estruturaSuperior = document.getElementById("estruturaSuperior");


/* =====================================================
   02. ELEMENTOS DO PAINEL
===================================================== */

const nomeComponente = document.getElementById("nomeComponente");

const descricaoComponente = document.getElementById("descricaoComponente");

const movimentoAtual = document.getElementById("movimentoAtual");

const comandoAtivo = document.getElementById("comandoAtivo");

const estadoSimulacao = document.getElementById("estadoSimulacao");

const statusComponente = document.getElementById("statusComponente");

const ultimoComando = document.getElementById("ultimoComando");


const botaoCentralizar = document.getElementById("botaoCentralizar");

const botaoPausar = document.getElementById("botaoPausar");


/* =====================================================
   03. ESTADO DA SIMULAÇÃO
===================================================== */

const estado = {

    pausado: false,

    lanca: 0,

    braco: 0,

    cacamba: 0,

    giro: 0,

    componenteAtivo: null,

    movimentoAtivo: null

};


/* =====================================================
   04. LIMITES DIDÁTICOS DOS MOVIMENTOS

   Estes limites são exclusivamente visuais.
   Não representam ângulos, cursos ou limites
   de uma escavadeira real.
===================================================== */

const limites = {

    lanca: {
        minimo: -24,
        maximo: 24
    },

    braco: {
        minimo: -25,
        maximo: 25
    },

    cacamba: {
        minimo: -35,
        maximo: 35
    },

    giro: {
        minimo: -35,
        maximo: 35
    }

};


/* =====================================================
   05. CONFIGURAÇÃO DAS ARTICULAÇÕES SVG

   Os grupos são organizados hierarquicamente:

   Estrutura superior
       └── Lança
             └── Braço
                   └── Caçamba

   Dessa forma, os componentes acompanham
   os movimentos das articulações anteriores.
===================================================== */

function organizarArticulacoes() {

    if (!estruturaSuperior || !lanca || !braco || !cacamba) {
        console.error("Não foi possível localizar os componentes SVG.");
        return;
    }

    estruturaSuperior.appendChild(lanca);

    lanca.appendChild(braco);

    braco.appendChild(cacamba);

}


/* =====================================================
   06. DESCRIÇÕES DOS COMPONENTES
===================================================== */

const informacoesComponentes = {

    lanca: {

        nome: "Lança hidráulica",

        descricao:
            "A lança é o grande braço estrutural articulado conectado à estrutura superior da escavadeira. Sua função é sustentar e posicionar o conjunto de escavação, permitindo diferentes alcances e posições de trabalho."

    },

    braco: {

        nome: "Braço da escavadeira",

        descricao:
            "O braço conecta a lança à caçamba. Sua articulação modifica o alcance do conjunto e participa dos movimentos utilizados nas atividades de escavação."

    },

    cacamba: {

        nome: "Caçamba",

        descricao:
            "A caçamba é o implemento utilizado para penetrar, reter e transportar material. Seu movimento depende da articulação e do sistema de acionamento hidráulico."

    },

    giro: {

        nome: "Estrutura superior",

        descricao:
            "A estrutura superior reúne a cabine, o motor e diversos componentes da máquina. O sistema de giro permite sua rotação em relação ao material rodante."

    }

};


/* =====================================================
   07. DESCRIÇÕES DOS MOVIMENTOS
===================================================== */

const informacoesMovimentos = {

    subir: "Elevação da lança",

    descer: "Abaixamento da lança",

    estender: "Movimento de extensão do braço",

    recolher: "Movimento de recolhimento do braço",

    abrir: "Abertura da caçamba",

    fechar: "Fechamento da caçamba",

    esquerda: "Giro para a esquerda",

    direita: "Giro para a direita"

};


/* =====================================================
   08. ATUALIZAÇÃO DO PAINEL DE INFORMAÇÕES
===================================================== */

function atualizarComponente(componente) {

    const info = informacoesComponentes[componente];

    if (!info) return;

    nomeComponente.textContent = info.nome;

    descricaoComponente.textContent = info.descricao;

    statusComponente.textContent = info.nome;

    estado.componenteAtivo = componente;

}


/* =====================================================
   09. ATUALIZAÇÃO DO MOVIMENTO
===================================================== */

function atualizarMovimento(movimento) {

    const descricao = informacoesMovimentos[movimento];

    movimentoAtual.textContent = descricao || "Nenhum movimento";

    comandoAtivo.textContent = descricao || "Aguardando comando";

    ultimoComando.textContent = descricao || "Nenhum";

    estado.movimentoAtivo = movimento;

}


/* =====================================================
   10. ATUALIZAÇÃO DO ESTADO
===================================================== */

function atualizarEstado() {

    if (estado.pausado) {

        estadoSimulacao.textContent = "Simulação pausada";

        return;

    }

    if (estado.movimentoAtivo) {

        estadoSimulacao.textContent = "Movimento em andamento";

    } else {

        estadoSimulacao.textContent = "Aguardando interação";

    }

}


/* =====================================================
   11. APLICAÇÃO DOS MOVIMENTOS SVG
===================================================== */

function atualizarEscavadeira() {

    /*
       Rotação da estrutura superior.

       O ponto central abaixo é apenas uma referência
       geométrica do desenho SVG.
    */

    estruturaSuperior.setAttribute(
        "transform",
        `rotate(${estado.giro} 410 370)`
    );


    /*
       Rotação da lança.
       Pivô: 340, 250.
    */

    lanca.setAttribute(
        "transform",
        `rotate(${estado.lanca} 340 250)`
    );


    /*
       Rotação do braço.
       Pivô: 255, 105.
    */

    braco.setAttribute(
        "transform",
        `rotate(${estado.braco} 255 105)`
    );


    /*
       Rotação da caçamba.
       Pivô: 125, 145.
    */

    cacamba.setAttribute(
        "transform",
        `rotate(${estado.cacamba} 125 145)`
    );

}


/* =====================================================
   12. MOVIMENTAÇÃO DOS COMPONENTES
===================================================== */

function movimentar(componente, movimento) {

    if (estado.pausado) return;

    const passo = 0.8;

    const limite = limites[componente];

    if (!limite) return;


    switch (componente) {

        /* =====================================
           LANÇA
        ===================================== */

        case "lanca":

            if (movimento === "subir") {

                estado.lanca -= passo;

            }

            if (movimento === "descer") {

                estado.lanca += passo;

            }

            break;


        /* =====================================
           BRAÇO
        ===================================== */

        case "braco":

            if (movimento === "estender") {

                estado.braco += passo;

            }

            if (movimento === "recolher") {

                estado.braco -= passo;

            }

            break;


        /* =====================================
           CAÇAMBA
        ===================================== */

        case "cacamba":

            if (movimento === "abrir") {

                estado.cacamba += passo;

            }

            if (movimento === "fechar") {

                estado.cacamba -= passo;

            }

            break;


        /* =====================================
           GIRO
        ===================================== */

        case "giro":

            if (movimento === "direita") {

                estado.giro += passo;

            }

            if (movimento === "esquerda") {

                estado.giro -= passo;

            }

            break;

    }


    /*
       Impede que o movimento ultrapasse
       os limites visuais definidos.
    */

    estado[componente] = Math.max(

        limite.minimo,

        Math.min(limite.maximo, estado[componente])

    );


    atualizarEscavadeira();

}


/* =====================================================
   13. CONTROLE CONTÍNUO DOS BOTÕES
===================================================== */

let intervaloMovimento = null;

let botaoPressionado = false;

let botaoEmUso = null;


function iniciarMovimento(botao) {

    if (estado.pausado) return;

    encerrarMovimento();

    const componente = botao.dataset.componente;

    const movimento = botao.dataset.movimento;

    if (!componente || !movimento) return;


    botaoPressionado = true;

    botaoEmUso = botao;


    atualizarComponente(componente);

    atualizarMovimento(movimento);

    atualizarEstado();


    /*
       Executa imediatamente um pequeno movimento.
    */

    movimentar(componente, movimento);


    /*
       Continua movimentando enquanto o botão
       permanecer pressionado.
    */

    intervaloMovimento = setInterval(() => {

        if (!estado.pausado && botaoPressionado) {

            movimentar(componente, movimento);

        }

    }, 30);

}


function encerrarMovimento() {

    clearInterval(intervaloMovimento);

    intervaloMovimento = null;

    botaoPressionado = false;

    if (botaoEmUso) {

        botaoEmUso.classList.remove("controle-pressionado");

    }

    botaoEmUso = null;

    estado.movimentoAtivo = null;

    movimentoAtual.textContent = "Movimento interrompido";

    comandoAtivo.textContent = "Aguardando comando";

    atualizarEstado();

}


/* =====================================================
   14. EVENTOS DOS CONTROLES
===================================================== */

const botoesControles = document.querySelectorAll(
    ".botoes-controle button"
);


botoesControles.forEach(botao => {

    botao.addEventListener("pointerdown", (evento) => {

        evento.preventDefault();

        if (estado.pausado) return;

        botao.classList.add("controle-pressionado");

        iniciarMovimento(botao);

    });


    botao.addEventListener("contextmenu", evento => {

        evento.preventDefault();

    });

});


/*
   Libera o movimento mesmo quando o ponteiro
   sai da área do botão.
*/

window.addEventListener("pointerup", () => {

    encerrarMovimento();

});


window.addEventListener("pointercancel", () => {

    encerrarMovimento();

});


window.addEventListener("blur", () => {

    encerrarMovimento();

});


/* =====================================================
   15. CENTRALIZAR A ESCAVADEIRA
===================================================== */

function centralizarEscavadeira() {

    encerrarMovimento();

    estado.lanca = 0;

    estado.braco = 0;

    estado.cacamba = 0;

    estado.giro = 0;


    atualizarEscavadeira();


    movimentoAtual.textContent = "Posição centralizada";

    comandoAtivo.textContent = "Aguardando comando";

    ultimoComando.textContent = "Centralização";


    estado.componenteAtivo = null;

    estado.movimentoAtivo = null;


    nomeComponente.textContent = "Sistema de escavação";

    descricaoComponente.textContent =
        "Selecione um controle para conhecer a função do componente correspondente.";


    statusComponente.textContent = "Nenhum selecionado";


    atualizarEstado();

}


/* =====================================================
   16. PAUSAR E RETOMAR A SIMULAÇÃO
===================================================== */

function alternarPausa() {

    estado.pausado = !estado.pausado;


    if (estado.pausado) {

        encerrarMovimento();

        botaoPausar.textContent = "▶ Retomar simulação";

        estadoSimulacao.textContent = "Simulação pausada";

    } else {

        botaoPausar.textContent = "II Pausar simulação";

        estadoSimulacao.textContent = "Aguardando interação";

    }

}


/* =====================================================
   17. EVENTOS DOS BOTÕES INFERIORES
===================================================== */

botaoCentralizar.addEventListener("click", () => {

    centralizarEscavadeira();

});


botaoPausar.addEventListener("click", () => {

    alternarPausa();

});


/* =====================================================
   18. ACESSIBILIDADE — TECLADO
===================================================== */

botoesControles.forEach(botao => {

    botao.addEventListener("keydown", evento => {

        if (evento.key === "Enter" || evento.key === " ") {

            evento.preventDefault();

            iniciarMovimento(botao);

        }

    });


    botao.addEventListener("keyup", evento => {

        if (evento.key === "Enter" || evento.key === " ") {

            encerrarMovimento();

        }

    });

});


/* =====================================================
   19. INICIALIZAÇÃO
===================================================== */

function iniciarSimulador() {

    console.log(
        "CENTRO DE FORMAÇÃO — SIMULADOR DE ESCAVADEIRA"
    );

    console.log(
        "Ambiente educativo inicializado."
    );


    organizarArticulacoes();


    atualizarEscavadeira();


    atualizarEstado();


    console.log(
        "Componentes SVG organizados."
    );

    console.log(
        "Controles virtuais disponíveis."
    );

}


/* =====================================================
   20. EXECUTAR
===================================================== */

iniciarSimulador();


/* =====================================================
   FIM DO ARQUIVO
===================================================== */