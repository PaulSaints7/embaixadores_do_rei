/* =========================================================
   CENTRAL DA EMBAIXADA
   APLICAÇÃO PRINCIPAL
   Arquivo: js/app.js
   ========================================================= */

const CentralER = (() => {

    "use strict";


    /* =====================================================
       ELEMENTOS DO PAINEL
       ===================================================== */

    let elementoTotalEmbaixadores;
    let elementoTotalAtividades;
    let elementoAnoPlanejamento;
    let elementoDataAtual;


    /* =====================================================
       INICIALIZAÇÃO GERAL
       ===================================================== */

    function inicializar() {

        elementoTotalEmbaixadores =
            document.getElementById("totalEmbaixadores");

        elementoTotalAtividades =
            document.getElementById("totalAtividades");

        elementoAnoPlanejamento =
            document.getElementById("anoPlanejamento");

        elementoDataAtual =
            document.getElementById("dataAtual");


        configurarMenu();

        atualizarDataAtual();

        atualizarIndicadores();

        configurarEventos();

        console.log("Central da Embaixada iniciada com sucesso!");

    }


    /* =====================================================
       CONFIGURAÇÃO DO MENU LATERAL
       ===================================================== */

    function configurarMenu() {

        const botaoMenu = document.getElementById("botaoMenu");

        const menu = document.querySelector(".menu-lateral");

        if (!botaoMenu || !menu) return;

        botaoMenu.addEventListener("click", function () {

            menu.classList.toggle("aberto");

        });


        // Fecha o menu ao clicar fora dele.

        document.addEventListener("click", function (evento) {

            const menuAberto = menu.classList.contains("aberto");

            const clicouNoMenu = menu.contains(evento.target);

            const clicouNoBotao = botaoMenu.contains(evento.target);

            if (
                menuAberto &&
                !clicouNoMenu &&
                !clicouNoBotao
            ) {

                menu.classList.remove("aberto");

            }

        });


        // Fecha o menu ao selecionar uma opção.

        menu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                menu.classList.remove("aberto");

            });

        });

    }


    /* =====================================================
       DATA ATUAL
       ===================================================== */

    function atualizarDataAtual() {

        if (!elementoDataAtual) return;

        const agora = new Date();

        const opcoes = {

            weekday: "long",

            day: "2-digit",

            month: "long",

            year: "numeric"

        };

        const dataFormatada = agora.toLocaleDateString(
            "pt-BR",
            opcoes
        );

        elementoDataAtual.textContent =
            dataFormatada.charAt(0).toUpperCase() +
            dataFormatada.slice(1);

        if (elementoAnoPlanejamento) {

            elementoAnoPlanejamento.textContent =
                agora.getFullYear();

        }

    }


    /* =====================================================
       ATUALIZAR INDICADORES
       ===================================================== */

    function atualizarIndicadores() {

        atualizarTotalEmbaixadores();

        atualizarTotalAtividades();

    }


    /* =====================================================
       TOTAL DE EMBAIXADORES
       ===================================================== */

    function atualizarTotalEmbaixadores() {

        if (!elementoTotalEmbaixadores) return;

        const total = ArmazenamentoER.contarEmbaixadores();

        elementoTotalEmbaixadores.textContent = total;

    }


    /* =====================================================
       TOTAL DE ATIVIDADES
       ===================================================== */

    function atualizarTotalAtividades() {

        if (!elementoTotalAtividades) return;

        const total = ArmazenamentoER.contarAtividades();

        elementoTotalAtividades.textContent = total;

    }


    /* =====================================================
       EVENTOS DO SISTEMA
       ===================================================== */

    function configurarEventos() {

        document.addEventListener(
            "atividadesAtualizadas",
            atualizarTotalAtividades
        );

        document.addEventListener(
            "embaixadoresAtualizados",
            atualizarTotalEmbaixadores
        );

    }


    /* =====================================================
       ATUALIZAÇÃO COMPLETA
       ===================================================== */

    function atualizarPainel() {

        atualizarDataAtual();

        atualizarIndicadores();

        if (window.renderizarCalendarioER) {

            window.renderizarCalendarioER();

        }

    }


    /* =====================================================
       API PÚBLICA
       ===================================================== */

    return {

        inicializar,

        atualizarDataAtual,

        atualizarIndicadores,

        atualizarPainel

    };

})();


/* =========================================================
   DISPONIBILIZAR FUNÇÕES GLOBALMENTE
   ========================================================= */

window.CentralER = CentralER;

window.atualizarIndicadoresER = function () {

    CentralER.atualizarIndicadores();

};


/* =========================================================
   INICIALIZAÇÃO DA APLICAÇÃO
   ========================================================= */

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", function () {

        CentralER.inicializar();

    });

} else {

    CentralER.inicializar();

}