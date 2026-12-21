/* ==========================================================
   IGREJA BATISTA NO PSH
   MEMÓRIAS E REGISTROS

   SISTEMA PRINCIPAL DO PORTAL
   Navegação, menu e apresentação das mídias
========================================================== */

(function () {

    "use strict";


    /* ======================================================
       01. ELEMENTOS DO PORTAL
    ====================================================== */

    const elementos = {

        menuToggle: document.getElementById("menuToggle"),

        navegacao: document.getElementById("navegacao"),

        linksMenu: document.querySelectorAll(".link-menu"),

        anoAtual: document.getElementById("anoAtual"),

        secoes: document.querySelectorAll("main section"),

        gradeFotografias: document.getElementById("gradeFotografias"),

        gradeVideos: document.getElementById("gradeVideos")

    };


    /* ======================================================
       02. INICIALIZAÇÃO
    ====================================================== */

    function iniciar() {

        atualizarAno();

        configurarMenu();

        configurarNavegacao();

        observarSecoes();

        carregarFotografias();

        carregarVideos();

        console.log("Portal Igreja Batista no PSH iniciado.");

    }


    /* ======================================================
       03. ANO AUTOMÁTICO
    ====================================================== */

    function atualizarAno() {

        if (elementos.anoAtual) {

            elementos.anoAtual.textContent = new Date().getFullYear();

        }

    }


    /* ======================================================
       04. MENU RESPONSIVO
    ====================================================== */

    function configurarMenu() {

        const botao = elementos.menuToggle;

        const navegacao = elementos.navegacao;

        if (!botao || !navegacao) return;


        function abrirMenu() {

            navegacao.classList.add("ativo");

            botao.classList.add("ativo");

            botao.setAttribute("aria-expanded", "true");

        }


        function fecharMenu() {

            navegacao.classList.remove("ativo");

            botao.classList.remove("ativo");

            botao.setAttribute("aria-expanded", "false");

        }


        botao.addEventListener("click", function () {

            const aberto = navegacao.classList.contains("ativo");

            if (aberto) {

                fecharMenu();

            } else {

                abrirMenu();

            }

        });


        elementos.linksMenu.forEach(function (link) {

            link.addEventListener("click", fecharMenu);

        });


        document.addEventListener("click", function (evento) {

            if (
                !navegacao.contains(evento.target) &&
                !botao.contains(evento.target)
            ) {

                fecharMenu();

            }

        });


        document.addEventListener("keydown", function (evento) {

            if (evento.key === "Escape") {

                fecharMenu();

            }

        });

    }


    /* ======================================================
       05. NAVEGAÇÃO ENTRE SEÇÕES
    ====================================================== */

    function configurarNavegacao() {

        elementos.linksMenu.forEach(function (link) {

            link.addEventListener("click", function (evento) {

                const destino = link.getAttribute("href");

                if (!destino || !destino.startsWith("#")) return;

                const secao = document.querySelector(destino);

                if (!secao) return;

                evento.preventDefault();

                secao.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            });

        });

    }


    /* ======================================================
       06. OBSERVAÇÃO DAS SEÇÕES
    ====================================================== */

    function observarSecoes() {

        if (!("IntersectionObserver" in window)) return;

        const observador = new IntersectionObserver(

            function (entradas) {

                entradas.forEach(function (entrada) {

                    if (!entrada.isIntersecting) return;

                    const id = entrada.target.id;

                    elementos.linksMenu.forEach(function (link) {

                        const destino = link.getAttribute("href");

                        link.classList.toggle(

                            "ativo",

                            destino === "#" + id

                        );

                    });

                });

            },

            {

                rootMargin: "-25% 0px -60% 0px",

                threshold: 0

            }

        );


        elementos.secoes.forEach(function (secao) {

            observador.observe(secao);

        });

    }


    /* ======================================================
       07. VERIFICAÇÃO DO CATÁLOGO
    ====================================================== */

    function obterMidias() {

        if (typeof MidiasPSH === "undefined") {

            console.error(

                "Catálogo MidiasPSH não encontrado. Verifique a inclusão de midias.js."

            );

            return [];

        }


        if (!Array.isArray(MidiasPSH)) {

            console.error("O catálogo de mídias não é válido.");

            return [];

        }


        return MidiasPSH.filter(function (midia) {

            return (

                midia &&

                typeof midia.url === "string" &&

                midia.url.startsWith("https://") &&

                (midia.tipo === "foto" || midia.tipo === "video")

            );

        });

    }


    /* ======================================================
       08. MENSAGENS DA GALERIA
    ====================================================== */

    function mostrarMensagem(grade, mensagem) {

        if (!grade) return;

        const aviso = document.createElement("p");

        aviso.className = "mensagem-galeria";

        aviso.textContent = mensagem;

        grade.appendChild(aviso);

    }


    /* ======================================================
       09. CARREGAMENTO DAS FOTOGRAFIAS
    ====================================================== */

    function carregarFotografias() {

        const grade = elementos.gradeFotografias;

        if (!grade) {

            console.warn("Grade de fotografias não encontrada.");

            return;

        }


        const fotografias = obterMidias().filter(function (midia) {

            return midia.tipo === "foto";

        });


        grade.innerHTML = "";


        if (fotografias.length === 0) {

            mostrarMensagem(

                grade,

                "As fotografias estarão disponíveis em breve."

            );

            return;

        }


        fotografias.forEach(function (midia) {

            const cartao = document.createElement("article");

            cartao.className = "foto-card";


            const imagem = document.createElement("img");

            imagem.src = midia.url;

            imagem.alt = midia.titulo || midia.arquivo;

            imagem.loading = "lazy";

            imagem.decoding = "async";


            const informacao = document.createElement("div");

            informacao.className = "foto-informacao";


            const titulo = document.createElement("h3");

            titulo.textContent = midia.titulo || midia.arquivo;


            const categoria = document.createElement("span");

            categoria.textContent = midia.categoria || "Fotografias";


            informacao.appendChild(titulo);

            informacao.appendChild(categoria);


            cartao.appendChild(imagem);

            cartao.appendChild(informacao);


            imagem.addEventListener("error", function () {

                console.error(

                    "Não foi possível carregar a fotografia:",

                    midia.url

                );

                cartao.remove();

            });


            imagem.addEventListener("load", function () {

                console.log("Fotografia carregada:", midia.arquivo);

            });


            cartao.addEventListener("click", function () {

                window.open(midia.url, "_blank", "noopener,noreferrer");

            });


            cartao.style.cursor = "pointer";


            grade.appendChild(cartao);

        });


        console.log(

            fotografias.length + " fotografias adicionadas à galeria."

        );

    }


    /* ======================================================
       10. CARREGAMENTO DOS VÍDEOS
    ====================================================== */

    function carregarVideos() {

        const grade = elementos.gradeVideos;

        if (!grade) {

            console.warn("Grade de vídeos não encontrada.");

            return;

        }


        const videos = obterMidias().filter(function (midia) {

            return midia.tipo === "video";

        });


        grade.innerHTML = "";


        if (videos.length === 0) {

            mostrarMensagem(

                grade,

                "Os vídeos estarão disponíveis em breve."

            );

            return;

        }


        videos.forEach(function (midia) {

            const cartao = document.createElement("article");

            cartao.className = "video-card";


            const player = document.createElement("video");

            player.controls = true;

            player.preload = "metadata";

            player.playsInline = true;

            player.setAttribute("playsinline", "");

            player.setAttribute("controlsList", "nodownload");


            const fonte = document.createElement("source");

            fonte.src = midia.url;

            fonte.type = "video/mp4";


            player.appendChild(fonte);


            const informacao = document.createElement("div");

            informacao.className = "video-informacao";


            const titulo = document.createElement("h3");

            titulo.textContent = midia.titulo || midia.arquivo;


            const categoria = document.createElement("span");

            categoria.textContent = midia.categoria || "Vídeos";


            informacao.appendChild(titulo);

            informacao.appendChild(categoria);


            player.addEventListener("error", function () {

                console.error(

                    "Não foi possível carregar o vídeo:",

                    midia.url

                );

            });


            cartao.appendChild(player);

            cartao.appendChild(informacao);


            grade.appendChild(cartao);

        });


        console.log(

            videos.length + " vídeos adicionados à galeria."

        );

    }


    /* ======================================================
       11. INICIALIZAÇÃO DO PORTAL
    ====================================================== */

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", iniciar);

    } else {

        iniciar();

    }


})();