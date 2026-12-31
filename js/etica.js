/* =========================================================
   ÉTICA CRISTÃ
   LABORATÓRIO DE PENSAMENTO

   ARQUIVO: etica.js

   RESPONSABILIDADES:
   01. Inicialização da plataforma
   02. Menu responsivo
   03. Navegação suave
   04. Identificação da seção ativa
   05. Interação do cabeçalho durante a rolagem
   06. Animação de entrada dos ambientes
   07. Acessibilidade e desempenho
========================================================= */

"use strict";


/* =========================================================
   01. CONFIGURAÇÕES GERAIS
========================================================= */

const ETICA = {

    seletores: {

        cabecalho: ".cabecalho",

        menu: ".menu-principal",

        linksMenu: ".menu-principal a",

        secoes: "main section[id]",

        modulos: ".modulo-card",

        perspectivas: ".perspectiva-card"

    },

    classeRolagem: "cabecalho-rolagem",

    classeAtivo: "link-ativo",

    classeVisivel: "elemento-visivel"

};


/* =========================================================
   02. INICIALIZAÇÃO
========================================================= */

document.addEventListener("DOMContentLoaded", iniciarEtica);


function iniciarEtica() {

    const cabecalho = document.querySelector(
        ETICA.seletores.cabecalho
    );

    const menu = document.querySelector(
        ETICA.seletores.menu
    );

    if (!cabecalho || !menu) {

        console.warn(
            "Ética Cristã: estrutura principal não encontrada."
        );

        return;

    }

    configurarMenuResponsivo();

    configurarRolagem();

    configurarNavegacaoSuave();

    configurarSecaoAtiva();

    configurarAnimacoes();

    console.log(
        "Ética Cristã — Laboratório de Pensamento iniciado."
    );

}


/* =========================================================
   03. MENU RESPONSIVO
========================================================= */

function configurarMenuResponsivo() {

    const menu = document.querySelector(
        ETICA.seletores.menu
    );

    if (!menu) return;


    /* Evita criar dois botões */

    if (document.querySelector(".menu-toggle")) {
        return;
    }


    /* Criação do botão */

    const botao = document.createElement("button");

    botao.type = "button";

    botao.className = "menu-toggle";

    botao.setAttribute("aria-label", "Abrir menu");

    botao.setAttribute("aria-expanded", "false");

    botao.setAttribute("aria-controls", "menu-principal");

    botao.innerHTML = `

        <span></span>
        <span></span>
        <span></span>

    `;


    menu.id = "menu-principal";

    menu.setAttribute("aria-label", "Navegação principal");


    const cabecalhoConteudo = document.querySelector(
        ".cabecalho-conteudo"
    );

    cabecalhoConteudo.insertBefore(botao, menu);


    /* Estilos específicos do menu móvel */

    const estilo = document.createElement("style");

    estilo.id = "etica-menu-estilos";

    estilo.textContent = `

        .menu-toggle {
            display: none;
            width: 44px;
            height: 44px;
            padding: 10px;
            border: 2px solid #176B45;
            border-radius: 8px;
            background: #FFFFFF;
            cursor: pointer;
            flex-direction: column;
            justify-content: center;
            gap: 5px;
        }

        .menu-toggle span {
            display: block;
            width: 100%;
            height: 3px;
            background: #173653;
            border-radius: 3px;
            transition: 0.25s ease;
        }

        .menu-toggle.ativo span:first-child {
            transform: translateY(8px) rotate(45deg);
        }

        .menu-toggle.ativo span:nth-child(2) {
            opacity: 0;
        }

        .menu-toggle.ativo span:last-child {
            transform: translateY(-8px) rotate(-45deg);
        }

        .menu-principal a.link-ativo {
            color: #176B45;
            font-weight: 800;
        }

        @media (max-width: 850px) {

            .menu-toggle {
                display: flex;
            }

            .cabecalho-conteudo {
                position: relative;
            }

            .menu-principal {
                display: none;
                position: absolute;
                top: calc(100% + 12px);
                left: 0;
                right: 0;
                z-index: 1000;

                flex-direction: column;
                align-items: stretch;
                gap: 0;

                padding: 12px;

                background: #FFFFFF;

                border: 2px solid #176B45;

                border-radius: 12px;

                box-shadow: 0 12px 30px rgba(0,0,0,0.12);
            }

            .menu-principal.menu-aberto {
                display: flex;
            }

            .menu-principal a {
                display: block;
                padding: 14px;
                border-radius: 7px;
            }

            .menu-principal a:hover {
                background: #E5F2E9;
            }

        }

    `;

    document.head.appendChild(estilo);


    /* Abrir e fechar menu */

    botao.addEventListener("click", function () {

        const aberto = menu.classList.toggle(
            "menu-aberto"
        );

        botao.classList.toggle("ativo", aberto);

        botao.setAttribute(
            "aria-expanded",
            String(aberto)
        );

        botao.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

    });


    /* Fechar ao clicar em um link */

    menu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", fecharMenu);

    });


    /* Fechar ao clicar fora */

    document.addEventListener("click", function (evento) {

        if (
            !menu.contains(evento.target) &&
            !botao.contains(evento.target)
        ) {

            fecharMenu();

        }

    });


    /* Fechar com ESC */

    document.addEventListener("keydown", function (evento) {

        if (evento.key === "Escape") {

            fecharMenu();

            botao.focus();

        }

    });


    function fecharMenu() {

        menu.classList.remove("menu-aberto");

        botao.classList.remove("ativo");

        botao.setAttribute("aria-expanded", "false");

        botao.setAttribute("aria-label", "Abrir menu");

    }

}


/* =========================================================
   04. INTERAÇÃO DO CABEÇALHO NA ROLAGEM
========================================================= */

function configurarRolagem() {

    const cabecalho = document.querySelector(
        ETICA.seletores.cabecalho
    );

    if (!cabecalho) return;


    function atualizarCabecalho() {

        if (window.scrollY > 40) {

            cabecalho.classList.add(
                ETICA.classeRolagem
            );

        } else {

            cabecalho.classList.remove(
                ETICA.classeRolagem
            );

        }

    }


    window.addEventListener(
        "scroll",
        atualizarCabecalho,
        { passive: true }
    );

    atualizarCabecalho();

}


/* =========================================================
   05. NAVEGAÇÃO SUAVE
========================================================= */

function configurarNavegacaoSuave() {

    const links = document.querySelectorAll(
        'a[href^="#"]'
    );

    links.forEach(link => {

        link.addEventListener("click", function (evento) {

            const destino = link.getAttribute("href");

            if (!destino || destino === "#") {
                return;
            }

            const elemento = document.querySelector(destino);

            if (!elemento) {
                return;
            }

            evento.preventDefault();

            elemento.scrollIntoView({

                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",

                block: "start"

            });

            history.replaceState(
                null,
                "",
                destino
            );

        });

    });

}


/* =========================================================
   06. IDENTIFICAÇÃO DA SEÇÃO ATIVA
========================================================= */

function configurarSecaoAtiva() {

    const secoes = document.querySelectorAll(
        ETICA.seletores.secoes
    );

    const links = document.querySelectorAll(
        ETICA.seletores.linksMenu
    );

    if (!secoes.length || !links.length) return;


    if (!("IntersectionObserver" in window)) {
        return;
    }


    const observador = new IntersectionObserver(

        function (entradas) {

            entradas.forEach(entrada => {

                if (!entrada.isIntersecting) {
                    return;
                }

                const id = entrada.target.id;

                links.forEach(link => {

                    const destino = link.getAttribute("href");

                    const ativo = destino === "#" + id;

                    if (ativo) {

                        link.classList.add(
                            ETICA.classeAtivo
                        );

                        link.setAttribute(
                            "aria-current",
                            "location"
                        );

                    } else {

                        link.classList.remove(
                            ETICA.classeAtivo
                        );

                        link.removeAttribute(
                            "aria-current"
                        );

                    }

                });

            });

        },

        {

            rootMargin: "-25% 0px -60% 0px",

            threshold: 0

        }

    );


    secoes.forEach(secao => {

        observador.observe(secao);

    });

}


/* =========================================================
   07. ANIMAÇÕES DE ENTRADA
========================================================= */

function configurarAnimacoes() {

    const elementos = document.querySelectorAll(`

        .modulo-card,
        .perspectiva-card

    `);


    if (!elementos.length) return;


    /* Respeita usuários que preferem menos movimento */

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        return;

    }


    if (!("IntersectionObserver" in window)) {
        return;
    }


    const estilo = document.createElement("style");

    estilo.textContent = `

        .modulo-card,
        .perspectiva-card {

            opacity: 0;

            transform: translateY(22px);

            transition:
                opacity 0.55s ease,
                transform 0.55s ease;

        }

        .modulo-card.${ETICA.classeVisivel},
        .perspectiva-card.${ETICA.classeVisivel} {

            opacity: 1;

            transform: translateY(0);

        }

    `;

    document.head.appendChild(estilo);


    const observador = new IntersectionObserver(

        function (entradas, observador) {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add(
                        ETICA.classeVisivel
                    );

                    observador.unobserve(
                        entrada.target
                    );

                }

            });

        },

        {

            threshold: 0.12

        }

    );


    elementos.forEach(elemento => {

        observador.observe(elemento);

    });

}


/* =========================================================
   08. FIM DO MÓDULO
========================================================= */