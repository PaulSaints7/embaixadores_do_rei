/* =========================================================
   CENTRO DE FORMAÇÃO — CABINE VIRTUAL
   Arquivo: js/cabine.js

   Simulação educativa e ilustrativa.
   Não reproduz os sistemas reais de uma máquina.
========================================================= */

"use strict";

/* =========================================================
   ELEMENTOS
========================================================= */

const elementos = {
    status: document.getElementById("statusMaquina"),

    horimetro: document.getElementById("horimetro"),
    combustivel: document.getElementById("combustivel"),
    temperatura: document.getElementById("temperatura"),
    pressao: document.getElementById("pressao"),

    horaSistema: document.getElementById("horaSistema"),
    rotacao: document.getElementById("rotacao"),
    velocidade: document.getElementById("velocidade"),
    giro: document.getElementById("giro"),

    oleoMotor: document.getElementById("oleoMotor"),
    sistemaHidraulico: document.getElementById("sistemaHidraulico"),
    bateria: document.getElementById("bateria"),

    partida: document.getElementById("botaoPartida"),
    farol: document.getElementById("botaoFarol"),
    alarme: document.getElementById("botaoAlarme"),

    pausa: document.getElementById("botaoPausa"),
    centralizar: document.getElementById("botaoCentralizar")
};

/* =========================================================
   CONEXÃO COM O SIMULADOR EXTERNO
========================================================= */

const simuladorFrame = document.getElementById("simuladorExterno");

function enviarComandoSimulador(tipo, comando) {

    if (!simuladorFrame || !simuladorFrame.contentWindow) {
        return;
    }

    simuladorFrame.contentWindow.postMessage({

        origem: "CABINE_VIRTUAL",
        tipo: tipo,
        comando: comando

    }, window.location.origin);

}


/* =========================================================
   ESTADO DA SIMULAÇÃO
========================================================= */

const maquina = {
    ligada: false,
    pausada: false,

    farolLigado: false,
    alertasAtivos: false,

    horimetro: 0,
    combustivel: 85,
    temperatura: 25,

    rotacao: 0,
    velocidade: 0,

    giro: 0,

    comandos: new Set(),

    ultimaAtualizacao: performance.now()
};


/* =========================================================
   FUNÇÕES AUXILIARES
========================================================= */

function limitar(valor, minimo, maximo) {
    return Math.max(minimo, Math.min(maximo, valor));
}

function formatarHora() {
    const agora = new Date();

    return agora.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function atualizarStatus(texto) {
    elementos.status.textContent = texto;
}


/* =========================================================
   ATUALIZAÇÃO DO PAINEL
========================================================= */

function atualizarPainel() {

    elementos.horimetro.textContent =
        maquina.horimetro.toFixed(1) + " h";

    elementos.combustivel.textContent =
        Math.round(maquina.combustivel) + "%";

    elementos.temperatura.textContent =
        Math.round(maquina.temperatura) + " °C";

    elementos.rotacao.textContent =
        Math.round(maquina.rotacao).toLocaleString("pt-BR") + " RPM";

    elementos.velocidade.textContent =
        maquina.velocidade.toFixed(1) + " km/h";

    if (Math.abs(maquina.giro) < 1) {
        elementos.giro.textContent = "CENTRALIZADO";
    } else if (maquina.giro < 0) {
        elementos.giro.textContent = "ESQUERDA";
    } else {
        elementos.giro.textContent = "DIREITA";
    }

    elementos.horaSistema.textContent = formatarHora();

    elementos.pressao.textContent =
        maquina.ligada ? "NORMAL" : "SEM PRESSÃO";

    elementos.oleoMotor.textContent =
        maquina.ligada ? "NORMAL" : "DESLIGADO";

    elementos.sistemaHidraulico.textContent =
        maquina.ligada ? "NORMAL" : "INATIVO";

    elementos.bateria.textContent =
        maquina.ligada ? "NORMAL" : "DESLIGADA";

    elementos.pressao.style.color =
        maquina.ligada ? "#48C78E" : "#E85D5D";

    elementos.oleoMotor.style.color =
        maquina.ligada ? "#48C78E" : "#AAB2BA";

    elementos.sistemaHidraulico.style.color =
        maquina.ligada ? "#48C78E" : "#AAB2BA";

    elementos.bateria.style.color =
        maquina.ligada ? "#48C78E" : "#AAB2BA";
}


/* =========================================================
   PARTIDA E DESLIGAMENTO
========================================================= */

function alternarPartida() {

    if (maquina.pausada) {
        maquina.pausada = false;
    }

    if (!maquina.ligada) {

        if (maquina.combustivel <= 0) {
            atualizarStatus("COMBUSTÍVEL INSUFICIENTE");
            return;
        }

        maquina.ligada = true;
        maquina.rotacao = 1200;
        maquina.temperatura = 65;

        atualizarStatus("MÁQUINA LIGADA");

        elementos.partida.classList.add("ativo");
        elementos.partida.querySelector("span:last-child").textContent =
            "DESLIGAR";

    } else {

        maquina.ligada = false;
        maquina.rotacao = 0;
        maquina.velocidade = 0;
        maquina.comandos.clear();

        atualizarStatus("MÁQUINA DESLIGADA");

        elementos.partida.classList.remove("ativo");
        elementos.partida.querySelector("span:last-child").textContent =
            "PARTIDA";

        limparBotoesPressionados();
    }

    atualizarPainel();
}


/* =========================================================
   ILUMINAÇÃO
========================================================= */

function alternarFarol() {

    maquina.farolLigado = !maquina.farolLigado;

    elementos.farol.classList.toggle(
        "ativo",
        maquina.farolLigado
    );

    elementos.farol.querySelector("span:last-child").textContent =
        maquina.farolLigado ? "LIGADO" : "ILUMINAÇÃO";
}


/* =========================================================
   ALERTAS
========================================================= */

function alternarAlertas() {

    maquina.alertasAtivos = !maquina.alertasAtivos;

    elementos.alarme.classList.toggle(
        "ativo",
        maquina.alertasAtivos
    );

    elementos.alarme.querySelector("span:last-child").textContent =
        maquina.alertasAtivos ? "ALERTAS ON" : "ALERTAS";

    if (maquina.alertasAtivos) {
        atualizarStatus("PAINEL DE ALERTAS ATIVADO");
    } else {
        atualizarStatus(
            maquina.ligada ? "MÁQUINA LIGADA" : "MÁQUINA DESLIGADA"
        );
    }
}


/* =========================================================
   COMANDOS DOS JOYSTICKS E PEDAIS
========================================================= */

function iniciarComando(comando, botao) {

    if (!maquina.ligada || maquina.pausada) {
        return;
    }

    maquina.comandos.add(comando);

    if (botao) {
        botao.classList.add("pressionado");
    }
    
    enviarComandoSimulador("pressionar", comando);


    atualizarStatus("COMANDO EM EXECUÇÃO");
}

function encerrarComando(comando, botao) {

    maquina.comandos.delete(comando);

    if (botao) {
        botao.classList.remove("pressionado");
    }

    if (maquina.comandos.size === 0) {
        atualizarStatus(
            maquina.ligada ? "MÁQUINA LIGADA" : "MÁQUINA DESLIGADA"
        );
    }

    enviarComandoSimulador("soltar", comando);
}

function limparBotoesPressionados() {

    document.querySelectorAll(
        ".comando, .pedal"
    ).forEach(botao => {
        botao.classList.remove("pressionado");
    });
}


/* =========================================================
   EVENTOS DOS BOTÕES
========================================================= */

document.querySelectorAll("[data-comando]").forEach(botao => {

    const comando = botao.dataset.comando;

    botao.addEventListener("pointerdown", evento => {

        evento.preventDefault();

        botao.setPointerCapture(evento.pointerId);

        iniciarComando(comando, botao);
    });

    function liberar(evento) {

        if (maquina.comandos.has(comando)) {
            encerrarComando(comando, botao);
        }
    }

    botao.addEventListener("pointerup", liberar);
    botao.addEventListener("pointercancel", liberar);
    botao.addEventListener("lostpointercapture", liberar);

});


/* =========================================================
   TECLADO
========================================================= */

const teclas = {
    ArrowUp: "lanca-elevar",
    ArrowDown: "lanca-abaixar",
    ArrowLeft: "giro-esquerda",
    ArrowRight: "giro-direita",

    w: "lanca-elevar",
    s: "lanca-abaixar",
    a: "braco-estender",
    d: "braco-recolher",

    q: "cacamba-fechar",
    e: "cacamba-abrir",

    z: "esteira-esquerda",
    x: "esteira-direita"
};

const teclasAtivas = new Set();

document.addEventListener("keydown", evento => {

    const tecla = evento.key.toLowerCase();

    if (
        evento.code === "Space" ||
        evento.key.startsWith("Arrow")
    ) {
        evento.preventDefault();
    }

    if (evento.repeat) return;

    if (tecla === " ") {
        alternarPausa();
        return;
    }

    if (tecla === "r") {
        centralizarComandos();
        return;
    }

    if (tecla === "p") {
        alternarPartida();
        return;
    }

    const comando = teclas[evento.key] || teclas[tecla];

    if (!comando || teclasAtivas.has(tecla)) return;

    teclasAtivas.add(tecla);

    iniciarComando(comando);
});

document.addEventListener("keyup", evento => {

    const tecla = evento.key.toLowerCase();

    const comando = teclas[evento.key] || teclas[tecla];

    teclasAtivas.delete(tecla);

    if (comando) {
        encerrarComando(comando);
    }
});

window.addEventListener("blur", () => {

    teclasAtivas.clear();
    maquina.comandos.clear();

    limparBotoesPressionados();
});


/* =========================================================
   PAUSA
========================================================= */

function alternarPausa() {

    if (!maquina.ligada) {
        atualizarStatus("LIGUE A MÁQUINA PRIMEIRO");
        return;
    }

    maquina.pausada = !maquina.pausada;

    maquina.comandos.clear();
    teclasAtivas.clear();

    limparBotoesPressionados();

    if (maquina.pausada) {

        atualizarStatus("SIMULAÇÃO PAUSADA");

        elementos.pausa.textContent = "RETOMAR SIMULAÇÃO";

    } else {

        atualizarStatus("MÁQUINA LIGADA");

        elementos.pausa.textContent = "PAUSAR SIMULAÇÃO";
    }
}


/* =========================================================
   CENTRALIZAÇÃO
========================================================= */

function centralizarComandos() {

    maquina.comandos.clear();
    teclasAtivas.clear();

    maquina.giro = 0;
    maquina.velocidade = 0;

    limparBotoesPressionados();

    atualizarStatus(
        maquina.ligada ? "COMANDOS CENTRALIZADOS" : "MÁQUINA DESLIGADA"
    );

    atualizarPainel();
}


/* =========================================================
   MOVIMENTAÇÃO ILUSTRATIVA
========================================================= */

function processarMovimentos(delta) {

    if (!maquina.ligada || maquina.pausada) {
        return;
    }

    const comandos = maquina.comandos;

    /* Giro */

    if (comandos.has("giro-esquerda")) {
        maquina.giro -= 35 * delta;
    }

    if (comandos.has("giro-direita")) {
        maquina.giro += 35 * delta;
    }

    maquina.giro = limitar(maquina.giro, -180, 180);

    /* Deslocamento */

    const deslocando =
        comandos.has("esteira-esquerda") ||
        comandos.has("esteira-direita");

    if (deslocando) {
        maquina.velocidade = 1.5;
    } else {
        maquina.velocidade = 0;
    }

    /* Rotação ilustrativa */

    const movimentando = comandos.size > 0;

    const rotacaoDesejada = movimentando ? 1550 : 1200;

    maquina.rotacao +=
        (rotacaoDesejada - maquina.rotacao) * Math.min(delta * 2, 1);

    /* Horímetro */

    maquina.horimetro += delta / 3600;

    /* Consumo ilustrativo */

    if (movimentando) {
        maquina.combustivel -= delta * 0.015;
    }

    maquina.combustivel = limitar(
        maquina.combustivel,
        0,
        100
    );

    /* Temperatura */

    const temperaturaDesejada = movimentando ? 82 : 72;

    maquina.temperatura +=
        (temperaturaDesejada - maquina.temperatura) *
        Math.min(delta * 0.15, 1);

    atualizarPainel();
}


/* =========================================================
   CICLO PRINCIPAL
========================================================= */

function cicloAnimacao(tempo) {

    const delta = Math.min(
        (tempo - maquina.ultimaAtualizacao) / 1000,
        0.1
    );

    maquina.ultimaAtualizacao = tempo;

    processarMovimentos(delta);

    requestAnimationFrame(cicloAnimacao);
}


/* =========================================================
   EVENTOS DOS CONTROLES GERAIS
========================================================= */

elementos.partida.addEventListener(
    "click",
    alternarPartida
);

elementos.farol.addEventListener(
    "click",
    alternarFarol
);

elementos.alarme.addEventListener(
    "click",
    alternarAlertas
);

elementos.pausa.addEventListener(
    "click",
    alternarPausa
);

elementos.centralizar.addEventListener(
    "click",
    centralizarComandos
);


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

function inicializarCabine() {

    atualizarPainel();

    atualizarStatus("SISTEMA PRONTO");

    elementos.horaSistema.textContent = formatarHora();

    requestAnimationFrame(cicloAnimacao);

    console.log(
        "Cabine Virtual — Simulador inicializado."
    );
}

inicializarCabine();
