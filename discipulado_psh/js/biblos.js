/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   JAVASCRIPT PRINCIPAL DA PÁGINA INICIAL

   Arquivo: js/biblos.js

   Responsável por:
   - Navegação suave pelas seções da página inicial.
   - Destaque do menu principal.
   - Rolagem com compensação do cabeçalho.
   - Acessibilidade e movimento reduzido.
========================================================== */


document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    /* ======================================================
       01. ELEMENTOS PRINCIPAIS
    ====================================================== */

    const cabecalho = document.querySelector(".cabecalho");

    const menuPrincipal = document.querySelector(
        ".menu-principal"
    );

    const linksInternos = document.querySelectorAll(
        '.menu-principal a[href^="#"]'
    );

    const secoes = Array.from(
        document.querySelectorAll("#escrituras, #sobre")
    );


    /* ======================================================
       02. ACESSIBILIDADE
    ====================================================== */

    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    function obterComportamentoRolagem() {

        return movimentoReduzido.matches
            ? "auto"
            : "smooth";

    }


    /* ======================================================
       03. ALTURA DO CABEÇALHO
    ====================================================== */

    function obterAlturaCabecalho() {

        return cabecalho
            ? cabecalho.offsetHeight
            : 0;

    }


    /* ======================================================
       04. FUNÇÃO CENTRAL DE NAVEGAÇÃO SUAVE

       Centraliza a rolagem utilizada pelo menu e pelo
       botão principal.

       Considera a altura do cabeçalho e a preferência
       de movimento reduzido do dispositivo.
    ====================================================== */

    function navegarParaSecao(secao) {

        if (!secao) return;

        const alturaCabecalho = obterAlturaCabecalho();

        const posicao =
            secao.getBoundingClientRect().top +
            window.scrollY -
            alturaCabecalho;

        window.scrollTo({

            top: Math.max(0, posicao),

            behavior: obterComportamentoRolagem()

        });

    }


    /* ======================================================
       05. NAVEGAÇÃO DO MENU PRINCIPAL
    ====================================================== */

    linksInternos.forEach(link => {

        link.addEventListener("click", evento => {

            const destino = link.getAttribute("href");

            if (!destino || destino === "#") return;

            const secao = document.querySelector(destino);

            if (!secao) return;

            evento.preventDefault();

            navegarParaSecao(secao);

        });

    });


    /* ======================================================
       06. IDENTIFICAÇÃO DA SEÇÃO ATUAL

       Identifica qual seção está mais próxima da área
       superior visível da página.
    ====================================================== */

    function identificarSecaoAtual() {

        if (!secoes.length) return null;

        const referencia =
            obterAlturaCabecalho() + 120;

        let secaoAtual = null;

        secoes.forEach(secao => {

            const posicao =
                secao.getBoundingClientRect().top;

            if (posicao <= referencia) {

                secaoAtual = secao.id;

            }

        });

        return secaoAtual;

    }


    /* ======================================================
       07. ATUALIZAÇÃO DO MENU
    ====================================================== */

    function atualizarMenu() {

        if (!menuPrincipal || !secoes.length) return;

        const secaoAtual = identificarSecaoAtual();

        linksInternos.forEach(link => {

            const destino = link.getAttribute("href");

            const ativo =
                secaoAtual &&
                destino === `#${secaoAtual}`;

            link.classList.toggle("ativo", Boolean(ativo));

            if (ativo) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    /* ======================================================
       08. EVENTOS DE ATUALIZAÇÃO DO MENU
    ====================================================== */

    let atualizacaoAgendada = false;


    function solicitarAtualizacaoMenu() {

        if (atualizacaoAgendada) return;

        atualizacaoAgendada = true;

        window.requestAnimationFrame(() => {

            atualizarMenu();

            atualizacaoAgendada = false;

        });

    }


    window.addEventListener(
        "scroll",
        solicitarAtualizacaoMenu,
        { passive: true }
    );


    window.addEventListener(
        "resize",
        solicitarAtualizacaoMenu,
        { passive: true }
    );


    /* ======================================================
       09. BOTÃO PRINCIPAL

       Direciona o visitante para a área das Escrituras.
    ====================================================== */

    const botaoPrincipal = document.querySelector(
        ".botao-principal"
    );


    if (botaoPrincipal) {

        botaoPrincipal.addEventListener("click", evento => {

            const destino =
                botaoPrincipal.getAttribute("href");

            if (!destino || !destino.startsWith("#")) {

                return;

            }

            const secao = document.querySelector(destino);

            if (!secao) return;

            evento.preventDefault();

            navegarParaSecao(secao);

        });

    }


    /* ======================================================
       10. ACESSIBILIDADE DINÂMICA

       Atualiza o comportamento caso o visitante altere
       a preferência de movimento durante a utilização.
    ====================================================== */

    function atualizarAcessibilidade() {

        document.documentElement.style.scrollBehavior =
            movimentoReduzido.matches
                ? "auto"
                : "";

    }


    if (typeof movimentoReduzido.addEventListener === "function") {

        movimentoReduzido.addEventListener(
            "change",
            atualizarAcessibilidade
        );

    } else if (typeof movimentoReduzido.addListener === "function") {

        movimentoReduzido.addListener(
            atualizarAcessibilidade
        );

    }


    atualizarAcessibilidade();


    /* ======================================================
       11. INICIALIZAÇÃO
    ====================================================== */

    atualizarMenu();


    console.log(
        "BIBLOS | Página inicial carregada com sucesso."
    );


});