/* =========================================================
   CENTRO DE FORMAÇÃO — PONTE DE COMUNICAÇÃO
   Arquivo: js/ponte_simulador.js

   Recebe comandos da cabine virtual e os transmite
   aos controles já existentes no simulador externo.
========================================================= */

"use strict";

const PonteSimulador = {

    comandos: {

        "lanca-elevar": {
            tecla: "w",
            codigo: "KeyW"
        },

        "lanca-abaixar": {
            tecla: "s",
            codigo: "KeyS"
        },

        "braco-estender": {
            tecla: "a",
            codigo: "KeyA"
        },

        "braco-recolher": {
            tecla: "d",
            codigo: "KeyD"
        },

        "cacamba-fechar": {
            tecla: "q",
            codigo: "KeyQ"
        },

        "cacamba-abrir": {
            tecla: "e",
            codigo: "KeyE"
        },

        "giro-esquerda": {
            tecla: "ArrowLeft",
            codigo: "ArrowLeft"
        },

        "giro-direita": {
            tecla: "ArrowRight",
            codigo: "ArrowRight"
        }

    },


    pressionar(comando) {

        const controle = this.comandos[comando];

        if (!controle) return;

        this.enviarTecla(
            "keydown",
            controle.tecla,
            controle.codigo
        );

    },


    soltar(comando) {

        const controle = this.comandos[comando];

        if (!controle) return;

        this.enviarTecla(
            "keyup",
            controle.tecla,
            controle.codigo
        );

    },


    enviarTecla(tipo, tecla, codigo) {

        const evento = new KeyboardEvent(tipo, {
            key: tecla,
            code: codigo,
            bubbles: true,
            cancelable: true
        });

        document.dispatchEvent(evento);

    },


    executarAcao(acao) {

        if (acao === "pausar") {

            this.enviarTecla(
                "keydown",
                " ",
                "Space"
            );

        }

        if (acao === "centralizar") {

            this.enviarTecla(
                "keydown",
                "r",
                "KeyR"
            );

        }

    }

};


/* =========================================================
   RECEBIMENTO DAS MENSAGENS DA CABINE
========================================================= */

window.addEventListener("message", evento => {

    // Aceita somente mensagens enviadas pela janela
    // que contém o simulador.

    if (evento.source !== window.parent) return;

    const dados = evento.data;

    if (!dados || dados.origem !== "CABINE_VIRTUAL") {
        return;
    }


    switch (dados.tipo) {

        case "pressionar":

            PonteSimulador.pressionar(dados.comando);

            break;


        case "soltar":

            PonteSimulador.soltar(dados.comando);

            break;


        case "acao":

            PonteSimulador.executarAcao(dados.acao);

            break;

    }

});


console.log(
    "Ponte de comunicação do simulador preparada."
);
