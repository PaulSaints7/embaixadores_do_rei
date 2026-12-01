"use strict";

// ======================================================
// FORMAÇÃO DE CONSELHEIROS
// CONTROLE GERAL DA APRESENTAÇÃO
// ======================================================


document.addEventListener("DOMContentLoaded", function () {

    // ==================================================
    // ELEMENTOS DA INTERFACE
    // ==================================================

    const botaoAnterior = document.getElementById("btn-anterior");

    const botaoProximo = document.getElementById("btn-proximo");

    const botaoTelaCheia = document.getElementById("btn-tela-cheia");

    const apresentacao = document.getElementById("apresentacao");


    // ==================================================
    // VERIFICAR ELEMENTOS
    // ==================================================

    if (!window.NavegacaoSlidesER) {

        console.error("O arquivo slides.js não foi carregado.");

        return;
    }


    // ==================================================
    // INICIAR SISTEMA DE SLIDES
    // ==================================================

    window.NavegacaoSlidesER.iniciar();


    // ==================================================
    // ATUALIZAR ESTADO DOS BOTÕES
    // ==================================================

    function atualizarBotoes() {

        const slideAtual =
            window.NavegacaoSlidesER.obterSlideAtual();

        const totalSlides =
            window.NavegacaoSlidesER.obterTotalSlides();


        // Botão anterior
        if (botaoAnterior) {

            botaoAnterior.disabled = slideAtual === 0;

        }


        // Botão próximo
        if (botaoProximo) {

            botaoProximo.disabled = slideAtual === totalSlides - 1;

        }

    }


    // ==================================================
    // CONTROLES DE NAVEGAÇÃO
    // ==================================================

    if (botaoAnterior) {

        botaoAnterior.addEventListener("click", function () {

            window.NavegacaoSlidesER.anterior();

            atualizarBotoes();

        });

    }


    if (botaoProximo) {

        botaoProximo.addEventListener("click", function () {

            window.NavegacaoSlidesER.proximo();

            atualizarBotoes();

        });

    }


    // ==================================================
    // NAVEGAÇÃO PELO TECLADO
    // ==================================================

    document.addEventListener("keydown", function (evento) {

        // Evita interferência com campos de texto
        if (
            evento.target.tagName === "INPUT" ||
            evento.target.tagName === "TEXTAREA" ||
            evento.target.isContentEditable
        ) {
            return;
        }


        // Seta para a direita ou espaço: próximo slide
        if (
            evento.key === "ArrowRight" ||
            evento.key === " "
        ) {

            evento.preventDefault();

            window.NavegacaoSlidesER.proximo();

        }


        // Seta para a esquerda: slide anterior
        if (evento.key === "ArrowLeft") {

            evento.preventDefault();

            window.NavegacaoSlidesER.anterior();

        }


        atualizarBotoes();

    });


    // ==================================================
    // MODO TELA CHEIA
    // ==================================================

    async function alternarTelaCheia() {

        try {

            if (!document.fullscreenElement) {

                await apresentacao.requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (erro) {

            console.error(
                "Não foi possível alternar para tela cheia:",
                erro
            );

        }

    }


    // ==================================================
    // BOTÃO DE TELA CHEIA
    // ==================================================

    if (botaoTelaCheia) {

        botaoTelaCheia.addEventListener("click", function () {

            alternarTelaCheia();

        });

    }


    // ==================================================
    // ATUALIZAR TEXTO DO BOTÃO DE TELA CHEIA
    // ==================================================

    document.addEventListener("fullscreenchange", function () {

        if (!botaoTelaCheia) {
            return;
        }

        if (document.fullscreenElement) {

            botaoTelaCheia.textContent = "Sair da tela cheia";

        } else {

            botaoTelaCheia.textContent = "Tela cheia";

        }

    });


    // ==================================================
    // INICIALIZAÇÃO DOS CONTROLES
    // ==================================================

    atualizarBotoes();


    console.log("Formação de Conselheiros inicializada!");

});