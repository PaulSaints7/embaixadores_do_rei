/* ==========================================================
   MOSTEIRO DIGITAL
   Sistema de interação e ferramentas de estudo
========================================================== */


/* ==========================================================
   01. ELEMENTOS PRINCIPAIS
========================================================== */

const Mosteiro = {

    elementos: {
        workspace: document.querySelector(".reading-desk"),
        book: document.querySelector(".book-container"),
        bookContent: document.querySelector(".book-content"),
        bookHeader: document.querySelector(".desk-header"),
    },

    estado: {
        documentoAberto: false,
        musicaAtiva: false,
        cadernoAberto: false,
        pdfUrl: null
    }

};


/* ==========================================================
   02. ESTILOS DAS JANELAS E NOTIFICAÇÕES
========================================================== */

function aplicarEstilosFerramentas() {

    if (document.querySelector("#estilos-ferramentas")) return;

    const estilos = document.createElement("style");

    estilos.id = "estilos-ferramentas";

    estilos.textContent = `

        .mosteiro-notificacao {
            position: fixed;
            bottom: 28px;
            right: 28px;
            z-index: 99999;
            background: #343c2c;
            color: #f2ead8;
            padding: 16px 24px;
            border: 1px solid #b49a65;
            border-radius: 14px;
            font-family: 'DM Sans', sans-serif;
            font-size: 14px;
            box-shadow: 0 10px 35px rgba(0,0,0,.35);
            opacity: 0;
            transform: translateY(15px);
            transition: .3s ease;
            pointer-events: none;
        }

        .mosteiro-notificacao.mostrar {
            opacity: 1;
            transform: translateY(0);
        }

        .janela-caderno {
            position: fixed;
            inset: 0;
            z-index: 99990;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 25px;
            background: rgba(20, 18, 13, .78);
            backdrop-filter: blur(5px);
        }

        .caderno-container {
            width: min(850px, 100%);
            height: min(760px, 90vh);
            display: flex;
            flex-direction: column;
            background: #e9dfc9;
            border: 7px solid #514735;
            border-radius: 24px;
            box-shadow: 0 25px 80px rgba(0,0,0,.55);
            overflow: hidden;
        }

        .caderno-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            padding: 22px 28px;
            background: #343c2c;
            color: #f2ead8;
            border-bottom: 3px solid #b49a65;
        }

        .caderno-header span {
            display: block;
            color: #d0b77e;
            font-size: 10px;
            letter-spacing: 3px;
            margin-bottom: 7px;
        }

        .caderno-header h2 {
            margin: 0;
            font-family: 'Cormorant Garamond', serif;
            font-size: 29px;
            font-weight: 600;
        }

        .fechar-caderno {
            width: 40px;
            height: 40px;
            border: 1px solid #b49a65;
            border-radius: 50%;
            background: transparent;
            color: #f2ead8;
            font-size: 19px;
            cursor: pointer;
            transition: .2s;
        }

        .fechar-caderno:hover {
            background: #b49a65;
            color: #29251d;
        }

        .caderno-toolbar {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 15px 28px;
            background: #d5c5a5;
            color: #514735;
            font-size: 11px;
            letter-spacing: 1.5px;
            font-weight: 600;
        }

        .caderno-toolbar > span:first-child {
            font-size: 22px;
            color: #856b43;
        }

        .salvamento-status {
            margin-left: auto;
            font-size: 11px;
            letter-spacing: 0;
            color: #555d3b;
            font-weight: 500;
        }

        .caderno-titulo {
            margin: 22px 28px 12px;
            padding: 13px 15px;
            border: 1px solid #c5b58f;
            border-radius: 10px;
            background: #f2ead8;
            color: #393226;
            font-family: 'Cormorant Garamond', serif;
            font-size: 23px;
            outline: none;
        }

        .caderno-titulo:focus,
        .caderno-texto:focus {
            border-color: #856b43;
            box-shadow: 0 0 0 2px rgba(180,154,101,.2);
        }

        .caderno-texto {
            flex: 1;
            min-height: 150px;
            resize: none;
            margin: 0 28px;
            padding: 22px;
            border: 1px solid #c5b58f;
            border-radius: 10px;
            background:
                repeating-linear-gradient(
                    transparent,
                    transparent 31px,
                    rgba(133,107,67,.15) 32px
                ),
                #f2ead8;
            color: #393226;
            font-family: 'DM Sans', sans-serif;
            font-size: 14px;
            line-height: 32px;
            outline: none;
        }

        .caderno-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            padding: 18px 28px;
            margin-top: 15px;
            background: #d5c5a5;
        }

        .caderno-acoes {
            display: flex;
            align-items: center;
            gap: 9px;
            flex-wrap: wrap;
        }

        .contador-palavras {
            color: #514735;
            font-size: 12px;
        }

        .caderno-footer button {
            padding: 11px 17px;
            border: 1px solid #856b43;
            border-radius: 9px;
            background: #343c2c;
            color: #f2ead8;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: .5px;
            cursor: pointer;
            transition: .2s;
        }

        .caderno-footer button:hover {
            background: #555d3b;
            transform: translateY(-2px);
        }

        .caderno-footer .limpar-caderno {
            background: transparent;
            color: #514735;
        }

        .caderno-footer .imprimir-caderno {
            background: #856b43;
            border-color: #856b43;
        }

        .pdf-visualizador {
            display: block;
            width: 100%;
            height: 100%;
            min-height: 650px;
            border: none;
            background: #29251d;
        }

        @media (max-width: 600px) {

            .janela-caderno {
                padding: 8px;
            }

            .caderno-container {
                height: 95vh;
                border-width: 4px;
                border-radius: 16px;
            }

            .caderno-header {
                padding: 17px;
            }

            .caderno-header h2 {
                font-size: 23px;
            }

            .caderno-titulo {
                margin: 15px 15px 10px;
            }

            .caderno-texto {
                margin: 0 15px;
                padding: 15px;
            }

            .caderno-footer {
                padding: 13px 15px;
            }

            .caderno-footer button {
                padding: 10px 12px;
            }

        }

    `;

    document.head.appendChild(estilos);

}


/* ==========================================================
   03. SISTEMA DE NOTIFICAÇÕES
========================================================== */

function notificar(mensagem) {

    let notificacao = document.querySelector(".mosteiro-notificacao");

    if (!notificacao) {

        notificacao = document.createElement("div");

        notificacao.className = "mosteiro-notificacao";

        document.body.appendChild(notificacao);

    }

    notificacao.textContent = mensagem;

    notificacao.classList.add("mostrar");

    clearTimeout(notificacao.timer);

    notificacao.timer = setTimeout(() => {

        notificacao.classList.remove("mostrar");

    }, 3000);

}


/* ==========================================================
   04. SISTEMA DE CADERNO DE ESTUDOS
========================================================== */

function abrirCaderno() {

    const janelaExistente = document.querySelector(".janela-caderno");

    if (janelaExistente) {

        janelaExistente.querySelector(".caderno-titulo").focus();

        return;

    }

    const janela = document.createElement("div");

    janela.className = "janela-caderno";

    janela.innerHTML = `

        <div class="caderno-container">

            <div class="caderno-header">

                <div>

                    <span>✥ GABINETE DE ESTUDOS</span>

                    <h2>Meu Caderno de Anotações</h2>

                </div>

                <button class="fechar-caderno" title="Fechar caderno">
                    ✕
                </button>

            </div>


            <div class="caderno-toolbar">

                <span>✎</span>

                <span>REGISTRO DE INVESTIGAÇÕES</span>

                <span class="salvamento-status">
                    Salvamento automático
                </span>

            </div>


            <input
                type="text"
                class="caderno-titulo"
                placeholder="Título da anotação..."
            >


            <textarea
                class="caderno-texto"
                placeholder="Escreva aqui suas reflexões, descobertas, referências históricas e observações...

Exemplo:

Tema: Clemente de Alexandria

Referência:
Stromata, Livro I.

Observações:
..."
            ></textarea>


            <div class="caderno-footer">

                <span class="contador-palavras">
                    0 palavras
                </span>

                <div class="caderno-acoes">

                    <button class="limpar-caderno">
                        LIMPAR
                    </button>

                    <button class="imprimir-caderno">
                        IMPRESSÃO RÁPIDA
                    </button>

                    <button class="salvar-caderno">
                        SALVAR ANOTAÇÃO
                    </button>

                </div>

            </div>

        </div>

    `;


    document.body.appendChild(janela);


    const titulo = janela.querySelector(".caderno-titulo");

    const texto = janela.querySelector(".caderno-texto");

    const status = janela.querySelector(".salvamento-status");

    const contador = janela.querySelector(".contador-palavras");


    // Recuperar anotação anterior

    titulo.value = localStorage.getItem("mosteiro_titulo") || "";

    texto.value = localStorage.getItem("mosteiro_anotacao") || "";


    // Contador de palavras

    function atualizarContador() {

        const palavras = texto.value.trim()
            ? texto.value.trim().split(/\s+/).length
            : 0;

        contador.textContent = `${palavras} palavras`;

    }


    // Salvamento automático

    function salvarAutomaticamente() {

        try {

            localStorage.setItem("mosteiro_titulo", titulo.value);

            localStorage.setItem("mosteiro_anotacao", texto.value);

            status.textContent = "Alterações salvas ✓";

        } catch (erro) {

            status.textContent = "Erro ao salvar";

            console.error("Erro no salvamento:", erro);

        }

    }


    titulo.addEventListener("input", salvarAutomaticamente);

    texto.addEventListener("input", () => {

        atualizarContador();

        salvarAutomaticamente();

    });


    atualizarContador();


    // Fechar caderno

    function fecharCaderno() {

        salvarAutomaticamente();

        janela.remove();

        Mosteiro.estado.cadernoAberto = false;

    }


    janela.querySelector(".fechar-caderno").onclick = fecharCaderno;


    // Salvar manualmente

    janela.querySelector(".salvar-caderno").onclick = () => {

        salvarAutomaticamente();

        notificar("Suas anotações foram salvas.");

    };


    // Limpar anotações

    janela.querySelector(".limpar-caderno").onclick = () => {

        const confirmar = confirm(
            "Deseja realmente apagar o título e todo o conteúdo desta anotação?"
        );

        if (!confirmar) return;

        titulo.value = "";

        texto.value = "";

        salvarAutomaticamente();

        atualizarContador();

        notificar("Caderno limpo.");

        texto.focus();

    };


    // Impressão rápida

    janela.querySelector(".imprimir-caderno").onclick = () => {

        salvarAutomaticamente();

        const tituloImpressao = titulo.value.trim() || "Anotações de estudo";

        const conteudo = texto.value;

        if (!conteudo.trim() && !titulo.value.trim()) {

            notificar("Escreva alguma coisa antes de imprimir.");

            return;

        }

        const janelaImpressao = window.open(
            "",
            "_blank",
            "width=900,height=700"
        );

        if (!janelaImpressao) {

            notificar("Permita a abertura de janelas para imprimir.");

            return;

        }

        const tituloSeguro = escaparHTML(tituloImpressao);

        const textoSeguro = escaparHTML(conteudo);

        janelaImpressao.document.write(`

            <!DOCTYPE html>

            <html lang="pt-BR">

            <head>

                <meta charset="UTF-8">

                <title>${tituloSeguro}</title>

                <style>

                    body {
                        font-family: Georgia, serif;
                        max-width: 850px;
                        margin: 50px auto;
                        padding: 30px;
                        color: #29251d;
                        background: white;
                    }

                    h1 {
                        font-size: 28px;
                        border-bottom: 2px solid #b49a65;
                        padding-bottom: 15px;
                        margin-bottom: 30px;
                    }

                    .identidade {
                        font-size: 10px;
                        letter-spacing: 3px;
                        color: #856b43;
                        margin-bottom: 12px;
                    }

                    .conteudo {
                        font-size: 14px;
                        line-height: 1.9;
                        white-space: pre-wrap;
                        overflow-wrap: break-word;
                    }

                    .rodape {
                        margin-top: 50px;
                        padding-top: 15px;
                        border-top: 1px solid #d5c5a5;
                        font-size: 10px;
                        color: #856b43;
                        letter-spacing: 1px;
                    }

                    @media print {

                        body {
                            margin: 15mm;
                            padding: 0;
                        }

                    }

                </style>

            </head>

            <body>

                <div class="identidade">
                    ✥ MOSTEIRO DIGITAL — CADERNO DE ESTUDOS
                </div>

                <h1>${tituloSeguro}</h1>

                <div class="conteudo">${textoSeguro}</div>

                <div class="rodape">
                    REGISTRO PESSOAL DE ESTUDOS E INVESTIGAÇÕES
                </div>

            </body>

            </html>

        `);

        janelaImpressao.document.close();

        janelaImpressao.focus();

        janelaImpressao.onload = () => {

            janelaImpressao.print();

        };

    };


    Mosteiro.estado.cadernoAberto = true;

}


// Proteção para caracteres especiais na impressão

function escaparHTML(texto) {

    return String(texto).replace(/[&<>"']/g, caractere => {

        const entidades = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"

        };

        return entidades[caractere];

    });

}


/* ==========================================================
   05. SISTEMA DE PDF
   Compatibilidade com computadores e dispositivos móveis
========================================================== */


/* Detectar dispositivos móveis */

function dispositivoMovel() {

    return window.matchMedia(
        "(max-width: 768px), (pointer: coarse)"
    ).matches;

}


/* Abrir seletor de documentos */

function abrirDocumentoPDF(arquivo) {

    let janelaMobile = null;


    /*
       Em celulares, preparamos uma nova aba ANTES
       de abrir o seletor de arquivos.

       Isso evita que o navegador bloqueie a abertura
       posterior do documento.
    */

    if (!arquivo && dispositivoMovel()) {

        janelaMobile = window.open(
            "about:blank",
            "_blank"
        );

        if (janelaMobile) {

            janelaMobile.document.write(`
                <!DOCTYPE html>
                <html lang="pt-BR">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport"
                          content="width=device-width, initial-scale=1.0">

                    <title>Mosteiro Digital</title>

                    <style>
                        body {
                            margin: 0;
                            min-height: 100vh;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            background: #29251d;
                            color: #f2ead8;
                            font-family: Georgia, serif;
                            text-align: center;
                        }

                        p {
                            padding: 25px;
                            line-height: 1.8;
                        }
                    </style>
                </head>

                <body>
                    <p>
                        ✥ MOSTEIRO DIGITAL<br><br>
                        Preparando seu manuscrito...
                    </p>
                </body>
                </html>
            `);

            janelaMobile.document.close();

        }

    }


    if (!arquivo) {

        const seletor = document.createElement("input");

        seletor.type = "file";

        seletor.accept = ".pdf,application/pdf";

        seletor.onchange = () => {

            const documento = seletor.files[0];

            if (!documento) {

                if (janelaMobile && !janelaMobile.closed) {

                    janelaMobile.close();

                }

                return;

            }


            if (
                documento.type !== "application/pdf" &&
                !documento.name.toLowerCase().endsWith(".pdf")
            ) {

                if (janelaMobile && !janelaMobile.closed) {

                    janelaMobile.close();

                }

                notificar("Selecione um arquivo PDF válido.");

                return;

            }


            carregarPDF(documento, janelaMobile);

        };


        seletor.oncancel = () => {

            if (janelaMobile && !janelaMobile.closed) {

                janelaMobile.close();

            }

        };


        seletor.click();

        return;

    }


    carregarPDF(arquivo);

}


/* Carregar documento */

function carregarPDF(documento, janelaMobile = null) {

    const area = Mosteiro.elementos.book;


    if (!area) {

        notificar("Área de leitura não encontrada.");

        if (janelaMobile && !janelaMobile.closed) {

            janelaMobile.close();

        }

        return;

    }


    /* Criar endereço temporário do PDF */

    const url = URL.createObjectURL(documento);


    /* Liberar documento anterior */

    if (Mosteiro.estado.pdfUrl) {

        URL.revokeObjectURL(Mosteiro.estado.pdfUrl);

    }


    Mosteiro.estado.pdfUrl = url;

    Mosteiro.estado.documentoAberto = true;


    /*
       EXPERIÊNCIA PARA CELULARES
    */

    if (dispositivoMovel()) {

        /*
           Se conseguimos preparar a nova aba,
           encaminhamos o PDF para o visualizador
           nativo do navegador.
        */

        if (janelaMobile && !janelaMobile.closed) {

            try {

                janelaMobile.location.replace(url);

                notificar("Manuscrito encaminhado para leitura.");

                return;

            } catch (erro) {

                console.error(
                    "Não foi possível abrir o PDF na nova aba:",
                    erro
                );

            }

        }


        /*
           Alternativa caso a nova aba tenha sido bloqueada.

           Apresentamos um botão dentro da biblioteca
           para o usuário abrir o documento manualmente.
        */

        area.innerHTML = `

            <div style="
                min-height: 420px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding: 30px;
                box-sizing: border-box;
                text-align: center;
                background: #29251d;
                color: #f2ead8;
                border-radius: 18px;
            ">

                <div style="
                    font-size: 55px;
                    margin-bottom: 20px;
                    color: #d0b77e;
                ">
                    📜
                </div>

                <h2 style="
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 29px;
                    color: #d0b77e;
                    margin-bottom: 12px;
                ">
                    Manuscrito selecionado
                </h2>

                <p style="
                    max-width: 420px;
                    line-height: 1.8;
                    font-size: 13px;
                    color: #e9dfc9;
                ">
                    Seu navegador não permite visualizar este
                    documento diretamente nesta área.

                    Abra o manuscrito em uma nova página
                    para continuar sua leitura.
                </p>

                <a
                    href="${url}"
                    target="_blank"
                    rel="noopener"
                    style="
                        display: inline-block;
                        margin-top: 22px;
                        padding: 15px 25px;
                        border-radius: 12px;
                        background: #b49a65;
                        color: #29251d;
                        text-decoration: none;
                        font-family: 'DM Sans', sans-serif;
                        font-size: 12px;
                        font-weight: 700;
                        letter-spacing: 1px;
                    "
                >
                    ABRIR MANUSCRITO
                </a>

                <span style="
                    margin-top: 20px;
                    font-size: 11px;
                    color: #d5c5a5;
                ">
                    ${escaparHTML(documento.name)}
                </span>

            </div>

        `;


        notificar("Manuscrito preparado para leitura.");

        return;

    }


    /*
       EXPERIÊNCIA PARA COMPUTADORES

       Mantemos o visualizador incorporado
       dentro da mesa de leitura.
    */

    area.innerHTML = `

        <iframe
            src="${url}#toolbar=1&navpanes=0"
            title="Documento para leitura"
            class="pdf-visualizador"
        ></iframe>

    `;


    notificar(`Documento aberto: ${documento.name}`);

}

/* ==========================================================
   06. RESTAURAR MESA DE LEITURA
========================================================== */

function restaurarMesa() {

    location.reload();

}


/* ==========================================================
   07. GOOGLE EARTH
========================================================== */

function abrirGoogleEarth() {

    window.open(
        "https://earth.google.com/web/",
        "_blank",
        "noopener,noreferrer"
    );

}


/* ==========================================================
   08. BÍBLIA
========================================================== */

function abrirBiblia() {

    window.open(
        "https://www.bible.com/pt",
        "_blank",
        "noopener,noreferrer"
    );

}


/* ==========================================================
   09. MÚSICA AMBIENTE
========================================================== */

const musica = new Audio();

musica.loop = true;

musica.volume = 0.35;


function iniciarMusica() {

    if (!musica.src) {

        notificar("Adicione uma música na pasta musicas para começar.");

        return;

    }

    musica.play()
        .then(() => {

            Mosteiro.estado.musicaAtiva = true;

            atualizarBotaoMusica();

        })
        .catch(() => {

            notificar("Não foi possível iniciar a música.");

        });

}


function pausarMusica() {

    musica.pause();

    Mosteiro.estado.musicaAtiva = false;

    atualizarBotaoMusica();

}


function atualizarBotaoMusica() {

    const botao = document.querySelector(".music-button");

    if (!botao) return;

    botao.textContent = Mosteiro.estado.musicaAtiva
        ? "Ⅱ PAUSAR MÚSICA"
        : "▶ INICIAR MÚSICA";

}


function configurarMusica() {

    musica.src = "musicas/ambiente.mp3";

    const botao = document.querySelector(".music-button");

    if (!botao) return;

    botao.addEventListener("click", () => {

        if (Mosteiro.estado.musicaAtiva) {

            pausarMusica();

        } else {

            iniciarMusica();

        }

    });

}


/* ==========================================================
   10. EXPANDIR ÁREA DE LEITURA
========================================================== */

function expandirLeitura() {

    const area = Mosteiro.elementos.workspace;

    if (!area) return;

    if (!document.fullscreenElement) {

        area.requestFullscreen?.();

    } else {

        document.exitFullscreen?.();

    }

}


/* ==========================================================
   11. EVENTOS DOS BOTÕES
========================================================== */

function configurarBotoes() {

    const botoes = document.querySelectorAll(".tool-button");

    botoes.forEach(botao => {

        const texto = botao.innerText.toLowerCase();

        botao.addEventListener("click", () => {

            botoes.forEach(item => item.classList.remove("active"));

            botao.classList.add("active");


            if (texto.includes("pdf") || texto.includes("manuscritos")) {

                abrirDocumentoPDF();

            }

            else if (texto.includes("escrituras")) {

                abrirBiblia();

            }

            else if (texto.includes("atlas")) {

                abrirGoogleEarth();

            }

            else if (texto.includes("patrística")) {

                notificar("A biblioteca patrística será organizada aqui.");

            }

            else if (texto.includes("história")) {

                notificar("O arquivo de história da Igreja será desenvolvido aqui.");

            }

            else if (texto.includes("personagens")) {

                notificar("O catálogo de personagens será desenvolvido aqui.");

            }

            else if (texto.includes("música")) {

                if (Mosteiro.estado.musicaAtiva) {

                    pausarMusica();

                } else {

                    iniciarMusica();

                }

            }

        });

    });


    document.querySelector(".open-document")
        ?.addEventListener("click", () => abrirDocumentoPDF());


    /*
       CORREÇÃO DOS BOTÕES DO GABINETE

       A ordem dos cartões no HTML é:

       1. Caderno de estudos
       2. Bíblia aberta
       3. Google Earth

       Usamos querySelectorAll para evitar o erro
       causado pelo nth-of-type.
    */

    const cartoes = document.querySelectorAll(".cabinet-card");

    cartoes[0]?.querySelector("button")
        ?.addEventListener("click", abrirCaderno);

    cartoes[1]?.querySelector("button")
        ?.addEventListener("click", abrirBiblia);

    cartoes[2]?.querySelector("button")
        ?.addEventListener("click", abrirGoogleEarth);


    document.querySelector(".top-action:first-child")
        ?.addEventListener("click", abrirCaderno);


    document.querySelector(".desk-actions button:first-child")
        ?.addEventListener("click", () => abrirDocumentoPDF());


    document.querySelector(".desk-actions button:last-child")
        ?.addEventListener("click", expandirLeitura);

}


/* ==========================================================
   12. INICIALIZAÇÃO
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    aplicarEstilosFerramentas();

    configurarBotoes();

    configurarMusica();

    console.log(
        "✥ Mosteiro Digital iniciado. Bem-vindo à biblioteca!"
    );

});