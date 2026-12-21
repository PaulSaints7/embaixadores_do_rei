/* ==========================================================
   IGREJA BATISTA NO PSH
   MEMÓRIAS E REGISTROS

   SISTEMA PRINCIPAL DO PORTAL
   Sistema de álbuns e apresentação de mídias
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


    let albumAtual = null;


    /* ======================================================
       02. INICIALIZAÇÃO
    ====================================================== */

    function iniciar() {

        atualizarAno();

        configurarMenu();

        configurarNavegacao();

        observarSecoes();

        configurarGaleria();

        console.log("Portal Igreja Batista no PSH iniciado.");

    }


    /* ======================================================
       03. ANO AUTOMÁTICO
    ====================================================== */

    function atualizarAno() {

        if (elementos.anoAtual) {

            elementos.anoAtual.textContent =
                new Date().getFullYear();

        }

    }


    /* ======================================================
       04. MENU RESPONSIVO
    ====================================================== */

    function configurarMenu() {

        const botao = elementos.menuToggle;

        const navegacao = elementos.navegacao;

        if (!botao || !navegacao) return;


        function fecharMenu() {

            navegacao.classList.remove("ativo");

            botao.classList.remove("ativo");

            botao.setAttribute("aria-expanded", "false");

        }


        botao.addEventListener("click", function () {

            const aberto = navegacao.classList.contains("ativo");

            navegacao.classList.toggle("ativo");

            botao.classList.toggle("ativo");

            botao.setAttribute(
                "aria-expanded",
                String(!aberto)
            );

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

                        link.classList.toggle(

                            "ativo",

                            link.getAttribute("href") === "#" + id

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
       07. LEITURA DO CATÁLOGO
    ====================================================== */

    function obterMidias() {

        if (typeof MidiasPSH === "undefined") {

            console.error(
                "Catálogo não encontrado. Verifique midias.js."
            );

            return [];

        }


        if (!Array.isArray(MidiasPSH)) {

            console.error("Catálogo de mídias inválido.");

            return [];

        }


        return MidiasPSH.filter(function (midia) {

            return (

                midia &&

                typeof midia.url === "string" &&

                midia.url.startsWith("https://") &&

                (
                    midia.tipo === "foto" ||
                    midia.tipo === "video"
                )

            );

        });

    }


    /* ======================================================
       08. ORGANIZAÇÃO DOS ÁLBUNS
    ====================================================== */

    function obterAlbuns(midias) {

        const albuns = new Map();


        midias.forEach(function (midia) {

            /*
             O campo album identifica a pasta no Supabase.
            */

            const identificador = midia.album;

            if (!identificador) return;


            if (!albuns.has(identificador)) {

                albuns.set(identificador, {

                    id: identificador,

                    titulo:
                        midia.albumTitulo || identificador,

                    descricao:
                        midia.albumDescricao || "",

                    midias: []

                });

            }


            albuns.get(identificador).midias.push(midia);

        });


        return Array.from(albuns.values());

    }


    /* ======================================================
       09. CONFIGURAÇÃO DA GALERIA
    ====================================================== */

    function configurarGaleria() {

        const fotografias = elementos.gradeFotografias;

        const videos = elementos.gradeVideos;


        if (!fotografias || !videos) {

            console.warn(
                "Os espaços da galeria não foram encontrados no HTML."
            );

            return;

        }


        const midias = obterMidias();

        const albuns = obterAlbuns(midias);


        if (albuns.length === 0) {

            fotografias.innerHTML = "";

            videos.innerHTML = "";

            mostrarMensagem(
                fotografias,
                "Os álbuns estarão disponíveis em breve."
            );

            console.warn(
                "Nenhum álbum encontrado. Verifique o campo album no midias.js."
            );

            return;

        }


        mostrarAlbuns(albuns);

    }


    /* ======================================================
       10. MENSAGENS
    ====================================================== */

    function mostrarMensagem(grade, mensagem) {

        const aviso = document.createElement("p");

        aviso.className = "mensagem-galeria";

        aviso.textContent = mensagem;

        grade.appendChild(aviso);

    }


    /* ======================================================
       11. CRIAÇÃO DOS CARTÕES DE ÁLBUNS
    ====================================================== */

    function mostrarAlbuns(albuns) {

        const grade = elementos.gradeFotografias;

        elementos.gradeVideos.innerHTML = "";


        grade.innerHTML = "";


        albuns.forEach(function (album) {

            const cartao = document.createElement("article");

            cartao.className = "foto-card album-card";


            const primeiraFoto = album.midias.find(function (midia) {

                return midia.tipo === "foto";

            });


            if (primeiraFoto) {

                const imagem = document.createElement("img");

                imagem.src = primeiraFoto.url;

                imagem.alt = album.titulo;

                imagem.loading = "lazy";

                imagem.decoding = "async";

                cartao.appendChild(imagem);

            }


            const informacao = document.createElement("div");

            informacao.className = "foto-informacao";


            const titulo = document.createElement("h3");

            titulo.textContent = album.titulo;


            const quantidade = document.createElement("span");

            quantidade.textContent =
                album.midias.length + " mídias";


            informacao.appendChild(titulo);

            informacao.appendChild(quantidade);

            cartao.appendChild(informacao);


            cartao.style.cursor = "pointer";

            cartao.setAttribute("role", "button");

            cartao.setAttribute("tabindex", "0");


            cartao.addEventListener("click", function () {

                abrirAlbum(album);

            });


            cartao.addEventListener("keydown", function (evento) {

                if (
                    evento.key === "Enter" ||
                    evento.key === " "
                ) {

                    evento.preventDefault();

                    abrirAlbum(album);

                }

            });


            grade.appendChild(cartao);

        });


        console.log(albuns.length + " álbuns encontrados.");

    }


    /* ======================================================
       12. ABERTURA DO ÁLBUM
    ====================================================== */

    function abrirAlbum(album) {

        albumAtual = album;


        const fotografias = album.midias.filter(function (midia) {

            return midia.tipo === "foto";

        });


        const videos = album.midias.filter(function (midia) {

            return midia.tipo === "video";

        });


        mostrarCabecalhoAlbum(album, fotografias, videos);

        mostrarFotografias(fotografias);

        mostrarVideos(videos);


        elementos.gradeFotografias.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });


        console.log("Álbum aberto:", album.titulo);

    }


    /* ======================================================
       13. CABEÇALHO E BOTÃO DE RETORNO
    ====================================================== */

    function mostrarCabecalhoAlbum(album, fotografias, videos) {

        const grade = elementos.gradeFotografias;


        const cabecalho = document.createElement("div");

        cabecalho.className = "album-cabecalho";


        const voltar = document.createElement("button");

        voltar.type = "button";

        voltar.className = "album-voltar";

        voltar.textContent = "← Voltar aos álbuns";


        voltar.addEventListener("click", function () {

            configurarGaleria();

        });


        const titulo = document.createElement("h2");

        titulo.textContent = album.titulo;


        const descricao = document.createElement("p");

        descricao.textContent =
            album.descricao ||
            fotografias.length + " fotografias · " +
            videos.length + " vídeos";


        cabecalho.appendChild(voltar);

        cabecalho.appendChild(titulo);

        cabecalho.appendChild(descricao);


        grade.innerHTML = "";

        grade.appendChild(cabecalho);

    }


    /* ======================================================
       14. APRESENTAÇÃO DAS FOTOGRAFIAS
    ====================================================== */

    function mostrarFotografias(fotografias) {

        const grade = elementos.gradeFotografias;


        const area = document.createElement("div");

        area.className = "album-fotografias";


        const titulo = document.createElement("h3");

        titulo.className = "album-subtitulo";

        titulo.textContent = "Fotografias";


        area.appendChild(titulo);


        const lista = document.createElement("div");

        lista.className = "grade-fotografias";


        if (fotografias.length === 0) {

            mostrarMensagem(
                lista,
                "Este álbum ainda não possui fotografias."
            );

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


            const nome = document.createElement("h3");

            nome.textContent = midia.titulo || midia.arquivo;


            informacao.appendChild(nome);

            cartao.appendChild(imagem);

            cartao.appendChild(informacao);


            imagem.addEventListener("error", function () {

                console.error(
                    "Erro ao carregar fotografia:",
                    midia.url
                );

                cartao.remove();

            });


            cartao.addEventListener("click", function () {

                window.open(
                    midia.url,
                    "_blank",
                    "noopener,noreferrer"
                );

            });


            cartao.style.cursor = "pointer";


            lista.appendChild(cartao);

        });


        area.appendChild(lista);

        grade.appendChild(area);

    }


    /* ======================================================
       15. APRESENTAÇÃO DOS VÍDEOS
    ====================================================== */

    function mostrarVideos(videos) {

        const grade = elementos.gradeVideos;


        grade.innerHTML = "";


        const titulo = document.createElement("h3");

        titulo.className = "album-subtitulo";

        titulo.textContent = "Vídeos";


        grade.appendChild(titulo);


        if (videos.length === 0) {

            mostrarMensagem(
                grade,
                "Este álbum ainda não possui vídeos."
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


            const fonte = document.createElement("source");

            fonte.src = midia.url;

            fonte.type = "video/mp4";


            player.appendChild(fonte);


            const informacao = document.createElement("div");

            informacao.className = "video-informacao";


            const nome = document.createElement("h3");

            nome.textContent = midia.titulo || midia.arquivo;


            informacao.appendChild(nome);


            player.addEventListener("error", function () {

                console.error(
                    "Erro ao carregar vídeo:",
                    midia.url
                );

            });


            cartao.appendChild(player);

            cartao.appendChild(informacao);


            grade.appendChild(cartao);

        });

    }


    /* ======================================================
       16. INICIALIZAÇÃO DO PORTAL
    ====================================================== */

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", iniciar);

    } else {

        iniciar();

    }


})();