/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   SISTEMA DE NAVEGAÇÃO

   Arquivo: js/navegacao.js

   Responsável por:
   - Navegação entre os testamentos.
   - Navegação entre categorias.
   - Acesso aos 66 livros.
   - Identificação da página atual.
   - Leitura dos parâmetros da URL.
========================================================== */


document.addEventListener("DOMContentLoaded", () => {


    /* ======================================================
       01. VERIFICAÇÃO DO CATÁLOGO
    ====================================================== */

    if (!window.BIBLOS || !window.BIBLOS.livros) {

        console.error(
            "BIBLOS: O catálogo de livros não foi carregado."
        );

        return;

    }


    /* ======================================================
       02. CONFIGURAÇÕES DE NAVEGAÇÃO
    ====================================================== */

    const PAGINAS = {

        inicio: "biblos.html",

        testamento: "testamento.html",

        livro: "livro.html"

    };


    /* ======================================================
       03. LEITURA DOS PARÂMETROS DA URL
    ====================================================== */

    window.BIBLOS.obterParametro = function (nome) {

        const parametros = new URLSearchParams(
            window.location.search
        );

        return parametros.get(nome);

    };


    /* ======================================================
       04. IDENTIFICAÇÃO DA PÁGINA ATUAL
    ====================================================== */

    window.BIBLOS.paginaAtual = function () {

        const arquivo = window.location.pathname
            .split("/")
            .pop();

        if (arquivo === PAGINAS.inicio) {

            return "inicio";

        }

        if (arquivo === PAGINAS.testamento) {

            return "testamento";

        }

        if (arquivo === PAGINAS.livro) {

            return "livro";

        }

        return "desconhecida";

    };


    /* ======================================================
       05. NAVEGAR PARA UM TESTAMENTO
    ====================================================== */

    window.BIBLOS.irParaTestamento = function (tipo) {

        const testamento = window.BIBLOS.buscarTestamento(tipo);

        if (!testamento) {

            console.error(
                "BIBLOS: Testamento não encontrado:",
                tipo
            );

            return;

        }

        window.location.href =
            `${PAGINAS.testamento}?tipo=${encodeURIComponent(tipo)}`;

    };


    /* ======================================================
       06. NAVEGAR PARA UMA CATEGORIA
    ====================================================== */

    window.BIBLOS.irParaCategoria = function (
        testamento,
        categoria
    ) {

        const dadosCategoria = window.BIBLOS.buscarDadosCategoria(
            testamento,
            categoria
        );

        if (!dadosCategoria) {

            console.error(
                "BIBLOS: Categoria não encontrada:",
                categoria
            );

            return;

        }

        window.location.href =
            `${PAGINAS.testamento}?tipo=${encodeURIComponent(testamento)}&categoria=${encodeURIComponent(categoria)}`;

    };


    /* ======================================================
       07. NAVEGAR PARA UM LIVRO
    ====================================================== */

    window.BIBLOS.irParaLivro = function (id) {

        const livro = window.BIBLOS.buscarLivro(id);

        if (!livro) {

            console.error(
                "BIBLOS: Livro não encontrado:",
                id
            );

            return;

        }

        window.location.href =
            `${PAGINAS.livro}?livro=${encodeURIComponent(livro.id)}`;

    };


    /* ======================================================
       08. VOLTAR PARA O TESTAMENTO
    ====================================================== */

    window.BIBLOS.voltarParaTestamento = function () {

        const idLivro = window.BIBLOS.obterParametro("livro");

        const livro = window.BIBLOS.buscarLivro(idLivro);

        if (!livro) {

            window.location.href = PAGINAS.inicio;

            return;

        }

        window.BIBLOS.irParaTestamento(livro.testamento);

    };


    /* ======================================================
       09. VOLTAR PARA A PÁGINA INICIAL
    ====================================================== */

    window.BIBLOS.voltarParaInicio = function () {

        window.location.href = PAGINAS.inicio;

    };


    /* ======================================================
       10. NAVEGAÇÃO AUTOMÁTICA POR ELEMENTOS HTML

       Os elementos podem utilizar os atributos:

       data-ir-testamento="antigo"
       data-ir-testamento="novo"

       data-ir-categoria="pentateuco"
       data-ir-categoria="evangelhos"

       data-ir-livro="genesis"
       data-ir-livro="mateus"

       data-voltar-testamento
       data-voltar-inicio
    ====================================================== */

    document.addEventListener("click", evento => {

        const elemento = evento.target.closest(
            "[data-ir-testamento], [data-ir-categoria], [data-ir-livro], [data-voltar-testamento], [data-voltar-inicio]"
        );

        if (!elemento) return;


        /* Navegação entre testamentos */

        if (elemento.hasAttribute("data-ir-testamento")) {

            evento.preventDefault();

            const tipo = elemento.dataset.irTestamento;

            window.BIBLOS.irParaTestamento(tipo);

            return;

        }


        /* Navegação entre categorias */

        if (elemento.hasAttribute("data-ir-categoria")) {

            evento.preventDefault();

            const categoria = elemento.dataset.irCategoria;

            const testamento =
                elemento.dataset.testamento ||
                window.BIBLOS.obterParametro("tipo");

            window.BIBLOS.irParaCategoria(
                testamento,
                categoria
            );

            return;

        }


        /* Navegação para um livro */

        if (elemento.hasAttribute("data-ir-livro")) {

            evento.preventDefault();

            const id = elemento.dataset.irLivro;

            window.BIBLOS.irParaLivro(id);

            return;

        }


        /* Retornar ao testamento */

        if (elemento.hasAttribute("data-voltar-testamento")) {

            evento.preventDefault();

            window.BIBLOS.voltarParaTestamento();

            return;

        }


        /* Retornar ao início */

        if (elemento.hasAttribute("data-voltar-inicio")) {

            evento.preventDefault();

            window.BIBLOS.voltarParaInicio();

        }

    });


    /* ======================================================
       11. IDENTIFICAÇÃO DO TESTAMENTO ATUAL
    ====================================================== */

    const tipoTestamento = window.BIBLOS.obterParametro("tipo");

    if (
        window.BIBLOS.paginaAtual() === "testamento" &&
        tipoTestamento
    ) {

        const testamento = window.BIBLOS.buscarTestamento(
            tipoTestamento
        );

        if (!testamento) {

            console.error(
                "BIBLOS: Parâmetro de testamento inválido."
            );

        } else {

            document.documentElement.dataset.testamento =
                tipoTestamento;

        }

    }


    /* ======================================================
       12. IDENTIFICAÇÃO DO LIVRO ATUAL
    ====================================================== */

    const idLivro = window.BIBLOS.obterParametro("livro");

    if (
        window.BIBLOS.paginaAtual() === "livro" &&
        idLivro
    ) {

        const livro = window.BIBLOS.buscarLivro(idLivro);

        if (!livro) {

            console.error(
                "BIBLOS: Livro solicitado não encontrado."
            );

        } else {

            document.documentElement.dataset.livro =
                livro.id;

            document.documentElement.dataset.testamento =
                livro.testamento;

        }

    }


    /* ======================================================
       13. INICIALIZAÇÃO
    ====================================================== */

    console.log(
        "BIBLOS | Sistema de navegação inicializado."
    );

});