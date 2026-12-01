"use strict";

// ======================================================
// CENTRAL DE FORMAÇÃO DE CONSELHEIROS
// EMBAIXADORES DO REI
// SISTEMA PRINCIPAL DE NAVEGAÇÃO
// ======================================================


document.addEventListener("DOMContentLoaded", function () {


    // ==================================================
    // 1. ELEMENTOS PRINCIPAIS
    // ==================================================

    const menuToggle = document.getElementById("menu-toggle");

    const menuNavegacao = document.getElementById("menu-navegacao");

    const linksMenu = document.querySelectorAll(".menu-link");


    // ==================================================
    // 2. MENU RESPONSIVO
    // ==================================================

    function alternarMenu() {

        if (!menuToggle || !menuNavegacao) {
            return;
        }

        const menuAberto = menuNavegacao.classList.toggle("aberto");

        menuToggle.setAttribute(
            "aria-expanded",
            menuAberto.toString()
        );

        menuToggle.textContent = menuAberto
            ? "✕ FECHAR MENU"
            : "☰ MENU";

    }


    if (menuToggle && menuNavegacao) {

        menuToggle.addEventListener("click", alternarMenu);

    }


    // ==================================================
    // 3. FECHAR MENU APÓS SELECIONAR UMA SEÇÃO
    // ==================================================

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {

            if (menuNavegacao) {

                menuNavegacao.classList.remove("aberto");

            }

            if (menuToggle) {

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰ MENU";

            }

        });

    });


    // ==================================================
    // 4. DESTAQUE DA SEÇÃO ATUAL NO MENU
    // ==================================================

    function atualizarMenuAtivo() {

        const secoes = document.querySelectorAll("main section[id]");

        let secaoAtual = "";

        const posicao = window.scrollY + 150;


        secoes.forEach(function (secao) {

            const inicio = secao.offsetTop;

            const fim = inicio + secao.offsetHeight;

            if (posicao >= inicio && posicao < fim) {

                secaoAtual = secao.id;

            }

        });


        linksMenu.forEach(function (link) {

            link.classList.remove("ativo");

            const destino = link.getAttribute("href");

            if (destino === "#" + secaoAtual) {

                link.classList.add("ativo");

            }

        });

    }


    window.addEventListener("scroll", atualizarMenuAtivo);

    atualizarMenuAtivo();


    // ==================================================
    // 5. NAVEGAÇÃO SUAVE
    // ==================================================

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function (evento) {

            const destino = link.getAttribute("href");

            if (!destino || !destino.startsWith("#")) {
                return;
            }

            const secao = document.querySelector(destino);

            if (!secao) {
                return;
            }

            evento.preventDefault();

            secao.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

            history.replaceState(null, "", destino);

        });

    });


    // ==================================================
    // 6. BOTÕES DE ACESSO AOS MÓDULOS
    // ==================================================

    const botoesModulos = document.querySelectorAll(".link-modulo");


    botoesModulos.forEach(function (botao) {

        botao.addEventListener("click", function (evento) {

            const destino = botao.getAttribute("href");

            if (destino === "#") {

                evento.preventDefault();

                alert(
                    "Este módulo está em preparação. " +
                    "Em breve seu conteúdo estará disponível."
                );

            }

        });

    });


    // ==================================================
    // 7. IDENTIFICAÇÃO DOS RECURSOS MULTIMÍDIA
    // ==================================================

    const recursosMultimidia = {

        videos: document.querySelector(".player-video"),

        audios: document.querySelector(".recurso-audio"),

        imagens: document.querySelector(".galeria-imagens")

    };


    // ==================================================
    // 8. VERIFICAÇÃO DE ARQUIVOS MULTIMÍDIA
    // ==================================================

    function verificarRecursos() {

        Object.keys(recursosMultimidia).forEach(function (tipo) {

            const recurso = recursosMultimidia[tipo];

            if (!recurso) {
                return;
            }

            if (tipo === "videos" || tipo === "audios") {

                const fonte = recurso.querySelector("source");

                if (fonte) {

                    recurso.addEventListener("error", function () {

                        console.warn(
                            "Não foi possível carregar o recurso:",
                            fonte.getAttribute("src")
                        );

                    });

                }

            }

            if (tipo === "imagens") {

                const imagens = recurso.querySelectorAll("img");

                imagens.forEach(function (imagem) {

                    imagem.addEventListener("error", function () {

                        console.warn(
                            "Imagem não encontrada:",
                            imagem.getAttribute("src")
                        );

                    });

                });

            }

        });

    }


    verificarRecursos();


    // ==================================================
    // 9. CONTROLE DE REPRODUÇÃO MULTIMÍDIA
    // ==================================================

    const videos = document.querySelectorAll("video");

    const audios = document.querySelectorAll("audio");


    function pausarOutrasMidias(midiaAtual) {

        const todasMidias = [...videos, ...audios];

        todasMidias.forEach(function (midia) {

            if (midia !== midiaAtual) {

                midia.pause();

            }

        });

    }


    [...videos, ...audios].forEach(function (midia) {

        midia.addEventListener("play", function () {

            pausarOutrasMidias(midia);

        });

    });


    // ==================================================
    // 10. INFORMAÇÃO NO CONSOLE
    // ==================================================

    console.log("----------------------------------------");

    console.log("CENTRAL DE FORMAÇÃO DOS EMBAIXADORES DO REI");

    console.log("Sistema inicializado com sucesso.");

    console.log("Menu de navegação: ativo.");

    console.log("Central multimídia: preparada.");

    console.log("Biblioteca digital: preparada.");

    console.log("----------------------------------------");


});