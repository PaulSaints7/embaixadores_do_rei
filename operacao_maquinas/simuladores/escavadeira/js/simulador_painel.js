/* =========================================================
   CENTRO DE FORMAÇÃO — MÁQUINAS PESADAS
   PAINEL VIRTUAL DE OPERAÇÃO
   Arquivo: js/simulador_painel.js

   Funcionalidades:
   - Controle pelo teclado físico
   - Controle pelos botões virtuais
   - Movimentos contínuos
   - Movimentação simultânea de componentes
   - Janela flutuante arrastável
   - Minimizar e maximizar janela
   - Indicadores dinâmicos
   - Centralização da escavadeira
   - Sistema de pausa
========================================================= */


/* =========================================================
   1. ELEMENTOS DO DOCUMENTO
========================================================= */

const elementos = {

    // Janela flutuante
    janela: document.getElementById("janelaEscavadeira"),
    barraJanela: document.getElementById("barraJanela"),

    botaoAbrirJanela: document.getElementById("botaoAbrirJanela"),
    botaoMostrarJanela: document.getElementById("botaoMostrarJanela"),
    botaoOcultarJanela: document.getElementById("botaoOcultarJanela"),

    botaoMinimizar: document.getElementById("botaoMinimizar"),
    botaoMaximizar: document.getElementById("botaoMaximizar"),
    botaoFecharJanela: document.getElementById("botaoFecharJanela"),

    // Controles gerais
    botaoPausar: document.getElementById("botaoPausar"),
    botaoCentralizar: document.getElementById("botaoCentralizar"),

    // Componentes SVG
    escavadeira: document.getElementById("escavadeira"),
    estruturaSuperior: document.getElementById("estruturaSuperior"),
    conjuntoEscavacao: document.getElementById("conjuntoEscavacao"),
    lanca: document.getElementById("lanca"),
    braco: document.getElementById("braco"),
    cacamba: document.getElementById("cacamba"),

    // Informações
    estadoMaquina: document.getElementById("estadoMaquina"),
    movimentoMaquina: document.getElementById("movimentoMaquina"),
    comandoMaquina: document.getElementById("comandoMaquina"),

    nomeComponente: document.getElementById("nomeComponente"),
    descricaoComponente: document.getElementById("descricaoComponente"),
    movimentoAtual: document.getElementById("movimentoAtual"),

    ultimoComando: document.getElementById("ultimoComando"),
    horarioComando: document.getElementById("horarioComando"),

    estadoMonitor: document.getElementById("estadoMonitor"),
    statusComponente: document.getElementById("statusComponente"),

    // Indicadores
    indicadorLanca: document.getElementById("indicadorLanca"),
    indicadorBraco: document.getElementById("indicadorBraco"),
    indicadorCacamba: document.getElementById("indicadorCacamba"),
    indicadorGiro: document.getElementById("indicadorGiro"),

    barraLanca: document.getElementById("barraLanca"),
    barraBraco: document.getElementById("barraBraco"),
    barraCacamba: document.getElementById("barraCacamba"),
    barraGiro: document.getElementById("barraGiro"),

    // Área central
    mensagemVisualizacao: document.getElementById("mensagemVisualizacao")

};


/* =========================================================
   2. CONFIGURAÇÃO DOS COMPONENTES
========================================================= */

const componentes = {

    lanca: {

        nome: "Lança",

        descricao:
            "Estrutura principal articulada responsável por sustentar o conjunto de escavação.",

        anguloInicial: 0,

        minimo: -25,

        maximo: 35,

        incremento: 0.65

    },

    braco: {

        nome: "Braço",

        descricao:
            "Componente articulado que conecta a lança à caçamba e permite ampliar ou recolher o alcance do conjunto.",

        anguloInicial: 0,

        minimo: -35,

        maximo: 35,

        incremento: 0.75

    },

    cacamba: {

        nome: "Caçamba",

        descricao:
            "Implemento utilizado para recolher, transportar e descarregar materiais durante a escavação.",

        anguloInicial: 0,

        minimo: -40,

        maximo: 40,

        incremento: 0.9

    },

    giro: {

        nome: "Estrutura superior",

        descricao:
            "Conjunto superior da escavadeira, responsável pelo movimento de giro em relação ao material rodante.",

        anguloInicial: 0,

        minimo: -25,

        maximo: 25,

        incremento: 0.6

    }

};


/* =========================================================
   3. ESTADO DA SIMULAÇÃO
========================================================= */

const estado = {

    pausado: false,

    movimentos: {

        lanca: 0,

        braco: 0,

        cacamba: 0,

        giro: 0

    },

    teclasPressionadas: new Set(),

    componenteAtivo: null,

    movimentoAtivo: null,

    ultimoComando: null

};


/* =========================================================
   4. MAPA DE COMANDOS
========================================================= */

const mapaTeclado = {

    KeyW: {
        componente: "lanca",
        movimento: "subir",
        direcao: -1
    },

    KeyS: {
        componente: "lanca",
        movimento: "descer",
        direcao: 1
    },

    KeyA: {
        componente: "braco",
        movimento: "estender",
        direcao: 1
    },

    KeyD: {
        componente: "braco",
        movimento: "recolher",
        direcao: -1
    },

    KeyQ: {
        componente: "cacamba",
        movimento: "fechar",
        direcao: -1
    },

    KeyE: {
        componente: "cacamba",
        movimento: "abrir",
        direcao: 1
    },

    ArrowLeft: {
        componente: "giro",
        movimento: "esquerda",
        direcao: -1
    },

    ArrowRight: {
        componente: "giro",
        movimento: "direita",
        direcao: 1
    }

};


/* =========================================================
   5. ORGANIZAÇÃO INICIAL DO SVG
========================================================= */

function organizarEscavadeira() {

    /*
       O conjunto de escavação será posicionado no ponto
       de articulação superior da máquina.

       A lança, o braço e a caçamba permanecem organizados
       hierarquicamente.
    */

    elementos.conjuntoEscavacao.setAttribute(
        "transform",
        "translate(535 300)"
    );

    elementos.lanca.setAttribute(
        "transform",
        "rotate(0)"
    );

    elementos.braco.setAttribute(
        "transform",
        "translate(-60 -145) rotate(0)"
    );

    elementos.cacamba.setAttribute(
        "transform",
        "translate(-145 -105) rotate(0)"
    );

    elementos.estruturaSuperior.setAttribute(
        "transform",
        "rotate(0 410 350)"
    );

}


/* =========================================================
   6. ATUALIZAÇÃO DOS MOVIMENTOS
========================================================= */

function atualizarMovimentos() {

    const lanca = estado.movimentos.lanca;

    const braco = estado.movimentos.braco;

    const cacamba = estado.movimentos.cacamba;

    const giro = estado.movimentos.giro;


    elementos.lanca.setAttribute(
        "transform",
        `rotate(${lanca})`
    );


    elementos.braco.setAttribute(
        "transform",
        `translate(-60 -145) rotate(${braco})`
    );


    elementos.cacamba.setAttribute(
        "transform",
        `translate(-145 -105) rotate(${cacamba})`
    );


    elementos.estruturaSuperior.setAttribute(
        "transform",
        `rotate(${giro} 410 350)`
    );


    atualizarIndicadores();

}


/* =========================================================
   7. INDICADORES DINÂMICOS
========================================================= */

function calcularPercentual(valor, minimo, maximo) {

    const percentual =

        ((valor - minimo) / (maximo - minimo)) * 100;

    return Math.round(percentual);

}


function atualizarIndicadores() {

    const lanca = calcularPercentual(
        estado.movimentos.lanca,
        componentes.lanca.minimo,
        componentes.lanca.maximo
    );

    const braco = calcularPercentual(
        estado.movimentos.braco,
        componentes.braco.minimo,
        componentes.braco.maximo
    );

    const cacamba = calcularPercentual(
        estado.movimentos.cacamba,
        componentes.cacamba.minimo,
        componentes.cacamba.maximo
    );

    const giro = calcularPercentual(
        estado.movimentos.giro,
        componentes.giro.minimo,
        componentes.giro.maximo
    );


    elementos.indicadorLanca.textContent = `${lanca}%`;

    elementos.indicadorBraco.textContent = `${braco}%`;

    elementos.indicadorCacamba.textContent = `${cacamba}%`;

    elementos.indicadorGiro.textContent = `${giro}%`;


    elementos.barraLanca.style.width = `${lanca}%`;

    elementos.barraBraco.style.width = `${braco}%`;

    elementos.barraCacamba.style.width = `${cacamba}%`;

    elementos.barraGiro.style.width = `${giro}%`;

}


/* =========================================================
   8. INFORMAÇÕES DOS COMPONENTES
========================================================= */

function selecionarComponente(componente, movimento) {

    const informacao = componentes[componente];

    if (!informacao) return;


    estado.componenteAtivo = componente;

    estado.movimentoAtivo = movimento;


    elementos.nomeComponente.textContent = informacao.nome;

    elementos.descricaoComponente.textContent =
        informacao.descricao;


    const movimentos = {

        subir: "Elevando a lança",

        descer: "Abaixando a lança",

        estender: "Estendendo o braço",

        recolher: "Recolhendo o braço",

        fechar: "Fechando a caçamba",

        abrir: "Abrindo a caçamba",

        esquerda: "Giro para esquerda",

        direita: "Giro para direita"

    };


    elementos.movimentoAtual.textContent =
        movimentos[movimento] || movimento;


    elementos.comandoMaquina.textContent =
        informacao.nome.toUpperCase();


    elementos.movimentoMaquina.textContent =
        movimentos[movimento].toUpperCase();


    elementos.estadoMonitor.textContent =
        "COMANDO EM EXECUÇÃO";


    elementos.statusComponente.textContent =
        movimentos[movimento].toUpperCase();


    registrarUltimoComando(
        informacao.nome,
        movimentos[movimento]
    );

}


function registrarUltimoComando(componente, movimento) {

    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });


    elementos.ultimoComando.textContent =
        `${componente}: ${movimento}`;

    elementos.horarioComando.textContent =
        `Executado às ${horario}`;


    estado.ultimoComando = `${componente}: ${movimento}`;

}


/* =========================================================
   9. EXECUÇÃO DOS MOVIMENTOS
========================================================= */

function executarMovimento(componente, direcao) {

    if (estado.pausado) return;

    const configuracao = componentes[componente];

    if (!configuracao) return;


    const atual = estado.movimentos[componente];

    const novoValor =
        atual + (direcao * configuracao.incremento);


    estado.movimentos[componente] = Math.max(

        configuracao.minimo,

        Math.min(configuracao.maximo, novoValor)

    );


    atualizarMovimentos();

}


function iniciarComando(componente, movimento, direcao, origem) {

    if (estado.pausado) return;

    if (!componentes[componente]) return;


    const identificador = `${componente}-${movimento}`;

    estado.teclasPressionadas.add(identificador);


    selecionarComponente(componente, movimento);


    if (origem) {

        origem.classList.add("controle-pressionado");

    }


    executarMovimento(componente, direcao);

}


function encerrarComando(componente, movimento, origem) {

    const identificador = `${componente}-${movimento}`;

    estado.teclasPressionadas.delete(identificador);


    if (origem) {

        origem.classList.remove("controle-pressionado");

    }


    if (estado.teclasPressionadas.size === 0) {

        estado.movimentoAtivo = null;

        elementos.movimentoMaquina.textContent = "PARADA";

        elementos.estadoMonitor.textContent =
            "AGUARDANDO COMANDO";

        elementos.statusComponente.textContent =
            "AGUARDANDO MOVIMENTO";

    }

}


/* =========================================================
   10. CICLO CONTÍNUO DE MOVIMENTAÇÃO
========================================================= */

function cicloMovimentos() {

    if (estado.pausado) return;


    estado.teclasPressionadas.forEach((identificador) => {

        const partes = identificador.split("-");

        const componente = partes[0];

        const movimento = partes[1];


        const comandos = {

            lanca: {

                subir: -1,

                descer: 1

            },

            braco: {

                estender: 1,

                recolher: -1

            },

            cacamba: {

                fechar: -1,

                abrir: 1

            },

            giro: {

                esquerda: -1,

                direita: 1

            }

        };


        const direcao = comandos[componente]?.[movimento];


        if (direcao !== undefined) {

            executarMovimento(componente, direcao);

        }

    });

}


/*
   A movimentação contínua ocorre em intervalos de 30 ms.
*/

const temporizadorMovimentos = setInterval(
    cicloMovimentos,
    30
);


/* =========================================================
   11. CONTROLES VIRTUAIS
========================================================= */

const botoesComando = document.querySelectorAll(
    ".botao-comando"
);


botoesComando.forEach((botao) => {

    const componente = botao.dataset.componente;

    const movimento = botao.dataset.movimento;


    const direcoes = {

        lanca: {

            subir: -1,

            descer: 1

        },

        braco: {

            estender: 1,

            recolher: -1

        },

        cacamba: {

            fechar: -1,

            abrir: 1

        },

        giro: {

            esquerda: -1,

            direita: 1

        }

    };


    const direcao = direcoes[componente]?.[movimento];


    if (direcao === undefined) return;


    botao.addEventListener("pointerdown", (evento) => {

        evento.preventDefault();

        if (estado.pausado) return;

        botao.setPointerCapture(evento.pointerId);

        iniciarComando(
            componente,
            movimento,
            direcao,
            botao
        );

    });


    botao.addEventListener("pointerup", () => {

        encerrarComando(
            componente,
            movimento,
            botao
        );

    });


    botao.addEventListener("pointercancel", () => {

        encerrarComando(
            componente,
            movimento,
            botao
        );

    });


    botao.addEventListener("lostpointercapture", () => {

        encerrarComando(
            componente,
            movimento,
            botao
        );

    });

});


/* =========================================================
   12. CONTROLE PELO TECLADO FÍSICO
========================================================= */

function tecladoEmCampoDeTexto(evento) {

    const elemento = evento.target;

    if (!elemento) return false;

    const tag = elemento.tagName;

    return (

        tag === "INPUT" ||

        tag === "TEXTAREA" ||

        tag === "SELECT" ||

        elemento.isContentEditable

    );

}


function iniciarTeclado(evento) {

    if (tecladoEmCampoDeTexto(evento)) return;


    const codigo = evento.code;


    /*
       ESPAÇO: PAUSAR OU RETOMAR
    */

    if (codigo === "Space") {

        evento.preventDefault();

        if (!evento.repeat) {

            alternarPausa();

        }

        return;

    }


    /*
       R: CENTRALIZAR MÁQUINA
    */

    if (codigo === "KeyR") {

        evento.preventDefault();

        if (!evento.repeat) {

            centralizarMaquina();

        }

        return;

    }


    const comando = mapaTeclado[codigo];

    if (!comando) return;


    evento.preventDefault();


    if (evento.repeat) return;

    if (estado.pausado) return;


    iniciarComando(
        comando.componente,
        comando.movimento,
        comando.direcao,
        null
    );

}


function encerrarTeclado(evento) {

    const comando = mapaTeclado[evento.code];

    if (!comando) return;


    encerrarComando(
        comando.componente,
        comando.movimento,
        null
    );

}


document.addEventListener("keydown", iniciarTeclado);

document.addEventListener("keyup", encerrarTeclado);


/* =========================================================
   13. LIBERAR COMANDOS AO PERDER O FOCO
========================================================= */

function liberarTodosComandos() {

    estado.teclasPressionadas.clear();


    document.querySelectorAll(".controle-pressionado")
        .forEach((botao) => {

            botao.classList.remove("controle-pressionado");

        });


    estado.movimentoAtivo = null;


    if (!estado.pausado) {

        elementos.movimentoMaquina.textContent = "PARADA";

        elementos.estadoMonitor.textContent =
            "AGUARDANDO COMANDO";

        elementos.statusComponente.textContent =
            "AGUARDANDO MOVIMENTO";

    }

}


window.addEventListener("blur", liberarTodosComandos);


document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        liberarTodosComandos();

    }

});


/* =========================================================
   14. PAUSAR E RETOMAR
========================================================= */

function alternarPausa() {

    estado.pausado = !estado.pausado;


    if (estado.pausado) {

        liberarTodosComandos();

        elementos.estadoMaquina.textContent = "PAUSADA";

        elementos.estadoMaquina.style.color = "#C94A43";

        elementos.estadoMonitor.textContent = "SIMULAÇÃO PAUSADA";

        elementos.botaoPausar.textContent =
            "▶ RETOMAR SIMULAÇÃO";

    } else {

        elementos.estadoMaquina.textContent = "PRONTA";

        elementos.estadoMaquina.style.color = "#36A56E";

        elementos.estadoMonitor.textContent =
            "AGUARDANDO COMANDO";

        elementos.botaoPausar.textContent =
            "❚❚ PAUSAR SIMULAÇÃO";

    }

}


elementos.botaoPausar.addEventListener(
    "click",
    alternarPausa
);


/* =========================================================
   15. CENTRALIZAR A ESCAVADEIRA
========================================================= */

function centralizarMaquina() {

    estado.movimentos.lanca = 0;

    estado.movimentos.braco = 0;

    estado.movimentos.cacamba = 0;

    estado.movimentos.giro = 0;


    liberarTodosComandos();

    atualizarMovimentos();


    elementos.nomeComponente.textContent =
        "Posição inicial";

    elementos.descricaoComponente.textContent =
        "A escavadeira foi retornada à posição inicial da simulação.";

    elementos.movimentoAtual.textContent =
        "Componentes centralizados";


    elementos.movimentoMaquina.textContent = "PARADA";

    elementos.comandoMaquina.textContent = "NENHUM";

    elementos.estadoMonitor.textContent =
        "MÁQUINA CENTRALIZADA";

    elementos.statusComponente.textContent =
        "POSIÇÃO INICIAL";


    registrarUltimoComando(
        "Sistema",
        "Centralização da máquina"
    );

}


elementos.botaoCentralizar.addEventListener(
    "click",
    centralizarMaquina
);


/* =========================================================
   16. JANELA FLUTUANTE
========================================================= */

function mostrarJanela() {

    elementos.janela.classList.remove("oculta");

    elementos.mensagemVisualizacao.style.display = "none";

}


function ocultarJanela() {

    elementos.janela.classList.add("oculta");

}


elementos.botaoAbrirJanela.addEventListener(
    "click",
    mostrarJanela
);


elementos.botaoMostrarJanela.addEventListener(
    "click",
    mostrarJanela
);


elementos.botaoOcultarJanela.addEventListener(
    "click",
    ocultarJanela
);


elementos.botaoFecharJanela.addEventListener(
    "click",
    ocultarJanela
);


/* =========================================================
   17. MINIMIZAR JANELA
========================================================= */

function minimizarJanela() {

    elementos.janela.classList.toggle("minimizada");

    elementos.janela.classList.remove("maximizada");


    if (elementos.janela.classList.contains("minimizada")) {

        elementos.botaoMinimizar.textContent = "□";

    } else {

        elementos.botaoMinimizar.textContent = "−";

    }

}


elementos.botaoMinimizar.addEventListener(
    "click",
    minimizarJanela
);


/* =========================================================
   18. MAXIMIZAR JANELA
========================================================= */

function maximizarJanela() {

    const maximizada =
        elementos.janela.classList.contains("maximizada");


    elementos.janela.classList.remove("minimizada");


    if (maximizada) {

        elementos.janela.classList.remove("maximizada");

        elementos.botaoMaximizar.textContent = "□";

    } else {

        elementos.janela.classList.add("maximizada");

        elementos.botaoMaximizar.textContent = "❐";

    }

}


elementos.botaoMaximizar.addEventListener(
    "click",
    maximizarJanela
);


/* =========================================================
   19. ARRASTAR A JANELA
========================================================= */

let arrastando = false;

let deslocamentoX = 0;

let deslocamentoY = 0;


elementos.barraJanela.addEventListener("pointerdown", (evento) => {

    if (evento.target.closest(".acoes-janela")) return;

    if (elementos.janela.classList.contains("maximizada")) return;

    if (elementos.janela.classList.contains("minimizada")) {

        // A janela minimizada também pode ser movimentada.

    }


    arrastando = true;


    const retangulo =
        elementos.janela.getBoundingClientRect();


    deslocamentoX = evento.clientX - retangulo.left;

    deslocamentoY = evento.clientY - retangulo.top;


    elementos.janela.style.left = `${retangulo.left}px`;

    elementos.janela.style.top = `${retangulo.top}px`;

    elementos.janela.style.right = "auto";


    elementos.barraJanela.setPointerCapture(evento.pointerId);

});


elementos.barraJanela.addEventListener("pointermove", (evento) => {

    if (!arrastando) return;


    const largura = elementos.janela.offsetWidth;

    const altura = elementos.janela.offsetHeight;


    let novaEsquerda = evento.clientX - deslocamentoX;

    let novoTopo = evento.clientY - deslocamentoY;


    novaEsquerda = Math.max(
        0,
        Math.min(window.innerWidth - largura, novaEsquerda)
    );


    novoTopo = Math.max(
        0,
        Math.min(window.innerHeight - altura, novoTopo)
    );


    elementos.janela.style.left = `${novaEsquerda}px`;

    elementos.janela.style.top = `${novoTopo}px`;

});


function pararArraste() {

    arrastando = false;

}


elementos.barraJanela.addEventListener(
    "pointerup",
    pararArraste
);


elementos.barraJanela.addEventListener(
    "pointercancel",
    pararArraste
);


/* =========================================================
   20. RESTAURAR POSIÇÃO DA JANELA
========================================================= */

window.addEventListener("resize", () => {

    if (elementos.janela.classList.contains("maximizada")) {
        return;
    }


    const retangulo =
        elementos.janela.getBoundingClientRect();


    const largura = elementos.janela.offsetWidth;

    const altura = elementos.janela.offsetHeight;


    if (retangulo.right > window.innerWidth) {

        elementos.janela.style.left =
            `${Math.max(0, window.innerWidth - largura - 10)}px`;

        elementos.janela.style.right = "auto";

    }


    if (retangulo.bottom > window.innerHeight) {

        elementos.janela.style.top =
            `${Math.max(0, window.innerHeight - altura - 10)}px`;

    }

});


/* =========================================================
   21. INICIALIZAÇÃO DO PAINEL
========================================================= */

function iniciarPainel() {

    organizarEscavadeira();

    atualizarMovimentos();


    elementos.estadoMaquina.textContent = "PRONTA";

    elementos.movimentoMaquina.textContent = "PARADA";

    elementos.comandoMaquina.textContent = "NENHUM";


    elementos.nomeComponente.textContent =
        "Nenhum componente";

    elementos.descricaoComponente.textContent =
        "Utilize os comandos para movimentar a escavadeira.";

    elementos.movimentoAtual.textContent =
        "Nenhum movimento";


    elementos.estadoMonitor.textContent =
        "AGUARDANDO COMANDO";


    elementos.statusComponente.textContent =
        "AGUARDANDO MOVIMENTO";


    elementos.botaoPausar.textContent =
        "❚❚ PAUSAR SIMULAÇÃO";


    /*
       A janela começa aberta.
       O botão central de abertura permanece disponível
       caso o usuário feche a janela.
    */

    mostrarJanela();


    console.log(
        "CENTRO DE FORMAÇÃO: Painel virtual de operação iniciado."
    );

    console.log(
        "Controles: W/S, A/D, Q/E, setas, Espaço e R."
    );

}


/* =========================================================
   22. EXECUTAR
========================================================= */

iniciarPainel();