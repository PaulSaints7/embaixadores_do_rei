/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   SISTEMA DE CATÁLOGO DOS TESTAMENTOS

   Arquivo: js/catalogo.js

   Responsabilidades:
   - Identificar o testamento solicitado.
   - Validar os parâmetros da URL.
   - Apresentar os dados do testamento.
   - Organizar os livros por categoria.
   - Criar os cartões dos livros.
   - Atualizar as estatísticas do catálogo.
   - Integrar o catálogo ao sistema de progresso.
========================================================== */

(function () {

    "use strict";


    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    window.BIBLOS = window.BIBLOS || {};

    const BIBLOS = window.BIBLOS;

    if (!BIBLOS.livros || !BIBLOS.buscarTestamento) {

        console.error(
            "BIBLOS: o catálogo depende do carregamento de livros.js."
        );

        return;

    }


    /* ======================================================
       02. CONFIGURAÇÕES
    ====================================================== */

    const TOTAL_NIVEIS = 3;

    const TIPOS_VALIDOS = ["antigo", "novo"];

    const CONFIGURACOES = {

        antigo: {

            etiqueta: "ANTIGO TESTAMENTO",

            titulo: "Antigo Testamento",

            descricao:
                "Explore os 39 livros que apresentam a criação, " +
                "a história de Israel, a Lei, a poesia, a sabedoria " +
                "e a mensagem dos profetas.",

            numero: "01",

            emblema: "AT"

        },

        novo: {

            etiqueta: "NOVO TESTAMENTO",

            titulo: "Novo Testamento",

            descricao:
                "Explore os 27 livros que testemunham a vida e " +
                "o ministério de Jesus Cristo, o nascimento da Igreja " +
                "e a esperança anunciada pelos apóstolos.",

            numero: "02",

            emblema: "NT"

        }

    };


    /* ======================================================
       03. ELEMENTOS DA PÁGINA
    ====================================================== */

    const elementos = {

        listaCategorias:
            document.getElementById("lista-categorias"),

        etiqueta:
            document.getElementById("testamento-etiqueta"),

        titulo:
            document.getElementById("testamento-titulo"),

        descricao:
            document.getElementById("testamento-descricao"),

        total:
            document.getElementById("testamento-total"),

        numero:
            document.getElementById("testamento-numero"),

        emblema:
            document.getElementById("testamento-emblema-texto"),

        progressoPercentual:
            document.getElementById("progresso-percentual"),

        progressoPreenchimento:
            document.getElementById("progresso-preenchimento"),

        progressoDescricao:
            document.getElementById("progresso-descricao"),

        totalCategorias:
            document.getElementById("testamento-categorias"),

        totalQuestionarios:
            document.getElementById("testamento-questionarios")

    };


    /* ======================================================
       04. LEITURA E VALIDAÇÃO DA URL
    ====================================================== */

    function obterParametros() {

        const parametros = new URLSearchParams(
            window.location.search
        );

        return {

            tipo: parametros.get("tipo"),

            categoria: parametros.get("categoria")

        };

    }


    function obterTipo() {

        const parametros = obterParametros();

        const tipo = parametros.tipo;

        /*
           Se o parâmetro não foi informado, utiliza
           o Antigo Testamento como padrão.
        */

        if (!tipo) {

            return "antigo";

        }

        /*
           Se o parâmetro foi informado, mas é inválido,
           não transforma silenciosamente em Antigo Testamento.
        */

        if (!TIPOS_VALIDOS.includes(tipo)) {

            console.error(
                "BIBLOS: testamento inválido na URL:",
                tipo
            );

            return null;

        }

        return tipo;

    }


    function obterCategoriaSolicitada() {

        const parametros = obterParametros();

        return parametros.categoria;

    }


    /* ======================================================
       05. UTILITÁRIOS
    ====================================================== */

    function formatarNumero(valor) {

        return Number(valor || 0).toLocaleString("pt-BR");

    }


    function limitarPercentual(valor) {

        const numero = Number(valor);

        if (!Number.isFinite(numero)) {

            return 0;

        }

        return Math.min(100, Math.max(0, numero));

    }


    function atualizarTexto(elemento, texto) {

        if (!elemento) {

            return;

        }

        elemento.textContent = texto;

    }


    function criarElemento(tag, classe, texto) {

        const elemento = document.createElement(tag);

        if (classe) {

            elemento.className = classe;

        }

        if (texto !== undefined && texto !== null) {

            elemento.textContent = texto;

        }

        return elemento;

    }


    /* ======================================================
       06. OBTENÇÃO DOS DADOS DO TESTAMENTO
    ====================================================== */

    function obterDadosTestamento(tipo) {

        if (!TIPOS_VALIDOS.includes(tipo)) {

            return null;

        }

        const testamento = BIBLOS.buscarTestamento(tipo);

        if (!testamento) {

            console.error(
                "BIBLOS: não foi possível localizar o testamento:",
                tipo
            );

            return null;

        }

        const categorias = BIBLOS.categorias[tipo];

        const livros = BIBLOS.listarLivros(tipo);

        if (!Array.isArray(categorias) || !Array.isArray(livros)) {

            console.error(
                "BIBLOS: estrutura de categorias ou livros inválida."
            );

            return null;

        }

        return {

            tipo,

            testamento,

            categorias,

            livros

        };

    }


    /* ======================================================
       07. ATUALIZAÇÃO DO CABEÇALHO
    ====================================================== */

    function atualizarCabecalho(dados) {

        const configuracao = CONFIGURACOES[dados.tipo];

        if (!configuracao) {

            return;

        }

        atualizarTexto(
            elementos.etiqueta,
            configuracao.etiqueta
        );

        atualizarTexto(
            elementos.titulo,
            configuracao.titulo
        );

        atualizarTexto(
            elementos.descricao,
            configuracao.descricao
        );

        atualizarTexto(
            elementos.total,
            formatarNumero(dados.livros.length)
        );

        atualizarTexto(
            elementos.numero,
            configuracao.numero
        );

        atualizarTexto(
            elementos.emblema,
            configuracao.emblema
        );

    }


    /* ======================================================
       08. ATUALIZAÇÃO DAS ESTATÍSTICAS
    ====================================================== */

    function atualizarEstatisticas(dados) {

        const quantidadeLivros = dados.livros.length;

        const quantidadeCategorias = dados.categorias.length;

        const quantidadeQuestionarios =
            quantidadeLivros * TOTAL_NIVEIS;

        atualizarTexto(
            elementos.total,
            formatarNumero(quantidadeLivros)
        );

        atualizarTexto(
            elementos.totalCategorias,
            formatarNumero(quantidadeCategorias)
        );

        atualizarTexto(
            elementos.totalQuestionarios,
            formatarNumero(quantidadeQuestionarios)
        );

    }


    /* ======================================================
       09. CRIAÇÃO DOS CARTÕES DOS LIVROS
    ====================================================== */

    function criarCartaoLivro(livro) {

        const cartao = document.createElement("a");

        cartao.className = "cartao-livro";

        cartao.href =
            "livro.html?livro=" +
            encodeURIComponent(livro.id);

        cartao.setAttribute(
            "data-ir-livro",
            livro.id
        );

        cartao.setAttribute(
            "aria-label",
            "Estudar o livro de " + livro.nome
        );


        /*
           Abreviação do livro.
        */

        if (livro.abreviacao) {

            const abreviacao = criarElemento(
                "span",
                "livro-abreviacao",
                livro.abreviacao
            );

            cartao.appendChild(abreviacao);

        }


        /*
           Nome do livro.
        */

        const nome = criarElemento(
            "span",
            "livro-nome",
            livro.nome
        );

        cartao.appendChild(nome);


        /*
           Quantidade de capítulos.
        */

        const capitulos = criarElemento(
            "span",
            "livro-capitulos",
            livro.capitulos +
            (livro.capitulos === 1 ? " capítulo" : " capítulos")
        );

        cartao.appendChild(capitulos);


        return cartao;

    }


    /* ======================================================
       10. CRIAÇÃO DAS CATEGORIAS
    ====================================================== */

    function criarCategoria(categoria, livros) {

        const secao = document.createElement("section");

        secao.className = "categoria-biblica";

        secao.id = "categoria-" + categoria.id;


        /*
           Cabeçalho da categoria.
        */

        const cabecalho = document.createElement("div");

        cabecalho.className = "categoria-cabecalho";


        const informacoes = document.createElement("div");


        const titulo = criarElemento(
            "h2",
            "categoria-titulo",
            categoria.nome
        );

        informacoes.appendChild(titulo);


        if (categoria.descricao) {

            const descricao = criarElemento(
                "p",
                "categoria-descricao",
                categoria.descricao
            );

            informacoes.appendChild(descricao);

        }


        const quantidade = criarElemento(
            "span",
            "categoria-quantidade",
            livros.length +
            (livros.length === 1 ? " livro" : " livros")
        );


        cabecalho.appendChild(informacoes);

        cabecalho.appendChild(quantidade);

        secao.appendChild(cabecalho);


        /*
           Grade de livros.
        */

        const grade = document.createElement("div");

        grade.className = "grade-livros";


        livros.forEach(function (livro) {

            grade.appendChild(
                criarCartaoLivro(livro)
            );

        });


        secao.appendChild(grade);


        return secao;

    }


    /* ======================================================
       11. MENSAGENS DO CATÁLOGO
    ====================================================== */

    function exibirMensagem(mensagem, tipo) {

        if (!elementos.listaCategorias) {

            return;

        }

        elementos.listaCategorias.innerHTML = "";

        const aviso = criarElemento(
            "div",
            "mensagem-catalogo",
            mensagem
        );

        if (tipo) {

            aviso.dataset.tipo = tipo;

        }

        elementos.listaCategorias.appendChild(aviso);

    }


    /* ======================================================
       12. VALIDAÇÃO DA CATEGORIA
    ====================================================== */

    function validarCategoria(tipo, categoriaId) {

        if (!categoriaId) {

            return {

                valida: true,

                categoria: null

            };

        }

        const categorias = BIBLOS.categorias[tipo];

        const categoria = categorias.find(function (item) {

            return item.id === categoriaId;

        });


        if (!categoria) {

            return {

                valida: false,

                categoria: null

            };

        }

        return {

            valida: true,

            categoria

        };

    }


    /* ======================================================
       13. RENDERIZAÇÃO DO CATÁLOGO
    ====================================================== */

    function renderizarCatalogo(dados, categoriaId) {

        if (!elementos.listaCategorias) {

            console.error(
                "BIBLOS: elemento #lista-categorias não encontrado."
            );

            return;

        }

        elementos.listaCategorias.innerHTML = "";


        /*
           Verifica se uma categoria foi solicitada.
        */

        const validacao = validarCategoria(
            dados.tipo,
            categoriaId
        );


        if (!validacao.valida) {

            exibirMensagem(
                "A categoria solicitada não existe neste testamento.",
                "erro"
            );

            console.warn(
                "BIBLOS: categoria inválida:",
                categoriaId
            );

            return;

        }


        /*
           Renderização de uma categoria específica.
        */

        if (validacao.categoria) {

            const categoria = validacao.categoria;

            const livros = BIBLOS.buscarCategoria(
                dados.tipo,
                categoria.id
            );

            if (!Array.isArray(livros)) {

                exibirMensagem(
                    "Não foi possível carregar os livros desta categoria.",
                    "erro"
                );

                return;

            }

            if (livros.length === 0) {

                exibirMensagem(
                    "Nenhum livro foi encontrado nesta categoria.",
                    "aviso"
                );

                return;

            }

            elementos.listaCategorias.appendChild(
                criarCategoria(categoria, livros)
            );

            return;

        }


        /*
           Renderização de todas as categorias.
        */

        let categoriasRenderizadas = 0;

        dados.categorias.forEach(function (categoria) {

            const livros = BIBLOS.buscarCategoria(
                dados.tipo,
                categoria.id
            );

            if (!Array.isArray(livros)) {

                console.warn(
                    "BIBLOS: não foi possível carregar a categoria:",
                    categoria.id
                );

                return;

            }

            if (livros.length === 0) {

                return;

            }

            elementos.listaCategorias.appendChild(
                criarCategoria(categoria, livros)
            );

            categoriasRenderizadas++;

        });


        if (categoriasRenderizadas === 0) {

            exibirMensagem(
                "Nenhum livro foi encontrado neste testamento.",
                "aviso"
            );

        }

    }


    /* ======================================================
       14. INTEGRAÇÃO COM O SISTEMA DE PROGRESSO
    ====================================================== */

    function obterDadosProgresso(tipo) {

        const sistemaProgresso = BIBLOS.progresso;

        if (
            !sistemaProgresso ||
            typeof sistemaProgresso.obterProgressoTestamento !== "function"
        ) {

            return null;

        }

        try {

            return sistemaProgresso.obterProgressoTestamento(tipo);

        } catch (erro) {

            console.error(
                "BIBLOS: erro ao consultar o progresso:",
                erro
            );

            return null;

        }

    }


    function atualizarProgresso(tipo) {

        const dados = obterDadosProgresso(tipo);


        /*
           Caso o sistema de progresso ainda não esteja disponível.
        */

        if (!dados) {

            atualizarTexto(
                elementos.progressoPercentual,
                "0%"
            );

            if (elementos.progressoPreenchimento) {

                elementos.progressoPreenchimento.style.width = "0%";

            }

            atualizarTexto(
                elementos.progressoDescricao,
                "Seu progresso será apresentado após iniciar os estudos."
            );

            return;

        }


        /*
           Aceita tanto um percentual numérico quanto
           o objeto completo retornado por progresso.js.
        */

        let percentual = 0;

        if (typeof dados === "number") {

            percentual = dados;

        } else if (typeof dados === "object") {

            percentual = dados.percentual || 0;

        }

        percentual = limitarPercentual(percentual);


        atualizarTexto(
            elementos.progressoPercentual,
            Math.round(percentual) + "%"
        );


        if (elementos.progressoPreenchimento) {

            elementos.progressoPreenchimento.style.width =
                percentual + "%";

            elementos.progressoPreenchimento.setAttribute(
                "aria-valuenow",
                String(Math.round(percentual))
            );

        }


        /*
           Descrição detalhada do progresso.
        */

        if (typeof dados === "object") {

            const iniciados = Number(dados.iniciados || 0);

            const concluidos = Number(dados.concluidos || 0);

            const pendentes = Number(dados.pendentes || 0);

            atualizarTexto(
                elementos.progressoDescricao,

                iniciados +
                (iniciados === 1 ? " livro iniciado" : " livros iniciados") +
                " • " +

                concluidos +
                (concluidos === 1 ? " concluído" : " concluídos") +
                " • " +

                pendentes +
                (pendentes === 1 ? " livro pendente" : " livros pendentes")
            );

        } else {

            atualizarTexto(
                elementos.progressoDescricao,
                "Progresso de estudos neste testamento."
            );

        }

    }


    /* ======================================================
       15. ATUALIZAÇÃO COMPLETA DA PÁGINA
    ====================================================== */

    function carregarCatalogo() {

        const tipo = obterTipo();


        /*
           Parâmetro inválido.
        */

        if (!tipo) {

            exibirMensagem(
                "O testamento solicitado não é válido. Verifique o endereço da página.",
                "erro"
            );

            atualizarTexto(
                elementos.titulo,
                "Testamento não encontrado"
            );

            return;

        }


        /*
           Obtém os dados.
        */

        const dados = obterDadosTestamento(tipo);


        if (!dados) {

            exibirMensagem(
                "Não foi possível carregar os dados deste testamento.",
                "erro"
            );

            return;

        }


        /*
           Atualiza a página.
        */

        const categoriaId = obterCategoriaSolicitada();

        atualizarCabecalho(dados);

        atualizarEstatisticas(dados);

        renderizarCatalogo(dados, categoriaId);

        atualizarProgresso(tipo);


        /*
           Armazena o estado atual do catálogo.
        */

        CatalogoBIBLOS.estado = {

            tipo,

            categoria: categoriaId,

            quantidadeLivros: dados.livros.length,

            quantidadeCategorias: dados.categorias.length,

            quantidadeQuestionarios:
                dados.livros.length * TOTAL_NIVEIS

        };


    }


    /* ======================================================
       16. ATUALIZAÇÃO DO PROGRESSO POR EVENTO
    ====================================================== */

    document.addEventListener(
        "biblos:pontuacao-atualizada",
        function () {

            const tipo = obterTipo();

            if (tipo) {

                atualizarProgresso(tipo);

            }

        }
    );


    /* ======================================================
       17. INICIALIZAÇÃO
    ====================================================== */

    const CatalogoBIBLOS = {

        estado: null,

        iniciar: carregarCatalogo,

        atualizar: carregarCatalogo,

        atualizarProgresso,

        obterEstado: function () {

            return this.estado;

        },

        obterTipo,

        obterCategoriaSolicitada

    };


    /*
       Disponibiliza o catálogo para os demais módulos.
    */

    BIBLOS.catalogo = CatalogoBIBLOS;


    /*
       Inicialização compatível com scripts carregados
       antes ou depois do evento DOMContentLoaded.
    */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            carregarCatalogo,
            { once: true }
        );

    } else {

        carregarCatalogo();

    }

})();