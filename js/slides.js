"use strict";

// ======================================================
// FORMAÇÃO DE CONSELHEIROS
// SISTEMA DE NAVEGAÇÃO DOS SLIDES
// ======================================================

window.NavegacaoSlidesER = (function () {

    // Elementos da apresentação
    const slides = document.querySelectorAll(".slide");

    let slideAtual = 0;

    // Quantidade total de slides
    const totalSlides = slides.length;


    // ==================================================
    // EXIBIR UM SLIDE
    // ==================================================

    function exibirSlide(indice) {

        if (indice < 0 || indice >= totalSlides) {
            return;
        }

        // Remove a classe ativo de todos os slides
        slides.forEach(function (slide) {
            slide.classList.remove("ativo");
        });

        // Ativa o slide selecionado
        slides[indice].classList.add("ativo");

        // Atualiza o índice atual
        slideAtual = indice;

        // Atualiza indicadores
        atualizarIndicadores();

        // Comunica a mudança aos demais sistemas
        document.dispatchEvent(
            new CustomEvent("er:slidechange", {
                detail: {
                    indice: slideAtual,
                    total: totalSlides
                }
            })
        );
    }


    // ==================================================
    // ATUALIZAR INDICADORES
    // ==================================================

    function atualizarIndicadores() {

        const numeroSlide =
            document.getElementById("numero-slide");

        const totalIndicador =
            document.getElementById("total-slides");

        const barraProgresso =
            document.getElementById("barra-progresso");


        // Número do slide atual
        if (numeroSlide) {

            numeroSlide.textContent =
                String(slideAtual + 1).padStart(2, "0");

        }


        // Quantidade total de slides
        if (totalIndicador) {

            totalIndicador.textContent =
                String(totalSlides).padStart(2, "0");

        }


        // Barra de progresso
        if (barraProgresso) {

            const progresso =
                ((slideAtual + 1) / totalSlides) * 100;

            barraProgresso.style.width = progresso + "%";

        }

    }


    // ==================================================
    // AVANÇAR SLIDE
    // ==================================================

    function proximo() {

        if (slideAtual < totalSlides - 1) {

            exibirSlide(slideAtual + 1);

        }

    }


    // ==================================================
    // VOLTAR SLIDE
    // ==================================================

    function anterior() {

        if (slideAtual > 0) {

            exibirSlide(slideAtual - 1);

        }

    }


    // ==================================================
    // INICIALIZAÇÃO
    // ==================================================

    function iniciar() {

        if (totalSlides === 0) {

            console.error("Nenhum slide foi encontrado.");

            return;
        }

        exibirSlide(0);

    }


    // ==================================================
    // INTERFACE PÚBLICA
    // ==================================================

    return {

        iniciar: iniciar,

        proximo: proximo,

        anterior: anterior,

        obterSlideAtual: function () {
            return slideAtual;
        },

        obterTotalSlides: function () {
            return totalSlides;
        }

    };

})();