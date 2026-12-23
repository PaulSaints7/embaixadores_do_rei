/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   SISTEMA DE ESTUDO BÍBLICO

   Arquivo: js/estudo.js

   Responsabilidades:
   - Identificar o livro selecionado.
   - Apresentar suas informações gerais.
   - Exibir autoria e contexto histórico.
   - Apresentar propósito e data.
   - Organizar a apresentação do livro.
   - Exibir sua estrutura literária.
   - Apresentar temas e referências bíblicas.
   - Permitir o cadastro independente dos 66 estudos.

   Compatibilidade:
   - livro.html
   - livros.js
   - navegacao.js

========================================================== */

(function () {

    "use strict";


    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    window.BIBLOS = window.BIBLOS || {};

    const BIBLOS = window.BIBLOS;

    if (
        !BIBLOS.livros ||
        typeof BIBLOS.buscarLivro !== "function"
    ) {

        console.error(
            "BIBLOS: o sistema de estudos depende de livros.js."
        );

        return;

    }


    /* ======================================================
       02. CONFIGURAÇÕES
    ====================================================== */

    const MENSAGENS = {

        indisponivel: "Informação em preparação.",

        apresentacao:
            "A apresentação deste livro será disponibilizada em breve.",

        estrutura:
            "A estrutura deste livro será disponibilizada em breve.",

        temas:
            "Os temas principais serão apresentados em breve.",

        referencias:
            "As referências bíblicas serão disponibilizadas em breve."

    };


    /* ======================================================
       03. IDENTIFICAÇÃO DOS ELEMENTOS HTML
    ====================================================== */

    const elementos = {

        linkTestamento:
            document.getElementById("link-testamento"),

        breadcrumb:
            document.getElementById("breadcrumb-livro"),

        categoria:
            document.getElementById("livro-categoria"),

        nome:
            document.getElementById("livro-nome"),

        subtitulo:
            document.getElementById("livro-subtitulo"),

        testamento:
            document.getElementById("livro-testamento"),

        capitulos:
            document.getElementById("livro-capitulos"),

        tema:
            document.getElementById("livro-tema"),

        autoria:
            document.getElementById("livro-autoria"),

        contexto:
            document.getElementById("livro-contexto"),

        proposito:
            document.getElementById("livro-proposito"),

        data:
            document.getElementById("livro-data"),

        apresentacao:
            document.getElementById("livro-apresentacao"),

        estrutura:
            document.getElementById("livro-estrutura"),

        temas:
            document.getElementById("livro-temas"),

        referencias:
            document.getElementById("livro-referencias"),


        /* Compatibilidade com a estrutura anterior. */

        tituloAntigo:
            document.getElementById("titulo-livro"),

        abreviacaoAntiga:
            document.getElementById("abreviacao-livro"),

        testamentoAntigo:
            document.getElementById("testamento-livro"),

        capitulosAntigos:
            document.getElementById("capitulos-livro"),

        apresentacaoAntiga:
            document.getElementById("apresentacao-livro"),

        objetivosAntigos:
            document.getElementById("objetivos-estudo"),

        estudoAntigo:
            document.getElementById("conteudo-estudo"),

        reflexaoAntiga:
            document.getElementById("reflexao-estudo"),

        praticaAntiga:
            document.getElementById("pratica-estudo")

    };


    /* ======================================================
       04. BANCO DE ESTUDOS
    ====================================================== */

    BIBLOS.estudos = BIBLOS.estudos || {};


    /* ======================================================
       05. FUNÇÕES AUXILIARES
    ====================================================== */

    function obterTexto(valor) {

        if (typeof valor === "string") {

            return valor.trim();

        }

        if (
            typeof valor === "number" &&
            Number.isFinite(valor)
        ) {

            return String(valor);

        }

        return "";

    }


    function normalizarLista(valor) {

        if (!Array.isArray(valor)) {

            return [];

        }

        return valor
            .map(function (item) {

                if (typeof item === "string") {

                    return item.trim();

                }

                if (
                    typeof item === "number" &&
                    Number.isFinite(item)
                ) {

                    return String(item);

                }

                if (
                    item &&
                    typeof item === "object" &&
                    !Array.isArray(item)
                ) {

                    return obterTexto(
                        item.texto ||
                        item.titulo ||
                        item.referencia ||
                        item.nome
                    );

                }

                return "";

            })
            .filter(Boolean);

    }


    function atualizarTexto(elemento, texto) {

        if (!elemento) {

            return;

        }

        elemento.textContent = texto || "";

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
       06. NORMALIZAÇÃO DO CONTEÚDO
    ====================================================== */

    function normalizarConteudo(conteudo) {

        return {

            autoria: obterTexto(conteudo.autoria),

            contexto: obterTexto(conteudo.contexto),

            proposito: obterTexto(
                conteudo.proposito || conteudo.propositoLivro
            ),

            data: obterTexto(
                conteudo.data || conteudo.dataComposicao
            ),

            tema: obterTexto(
                conteudo.tema || conteudo.temaCentral
            ),

            apresentacao: obterTexto(
                conteudo.apresentacao
            ),

            estrutura: normalizarLista(
                conteudo.estrutura
            ),

            temas: normalizarLista(
                conteudo.temas
            ),

            referencias: normalizarLista(
                conteudo.referencias
            ),

            objetivos: normalizarLista(
                conteudo.objetivos
            ),

            estudo: obterTexto(
                conteudo.estudo
            ),

            reflexao: obterTexto(
                conteudo.reflexao
            ),

            pratica: obterTexto(
                conteudo.pratica
            )

        };

    }


    /* ======================================================
       07. CADASTRAMENTO DOS ESTUDOS

       Cada livro poderá receber seu conteúdo
       independentemente dos demais.

       Exemplo futuro:

       BIBLOS.cadastrarEstudo("genesis", {

           autoria: "Moisés, segundo a tradição judaico-cristã.",

           contexto: "Contexto histórico do livro.",

           proposito: "Apresentar as origens da criação e da humanidade.",

           data: "Data tradicional de composição.",

           tema: "Deus é o Criador e Senhor de todas as coisas.",

           apresentacao: "Apresentação geral do livro.",

           estrutura: [
               "A criação",
               "A queda",
               "Os patriarcas"
           ],

           temas: [
               "Criação",
               "Pecado",
               "Aliança",
               "Providência"
           ],

           referencias: [
               "Gênesis 1:1",
               "Gênesis 12:1-3",
               "Gênesis 15:6"
           ]

       });

    ====================================================== */

    BIBLOS.cadastrarEstudo = function (idLivro, conteudo) {

        const livro = BIBLOS.buscarLivro(idLivro);


        if (!livro) {

            console.error(
                "BIBLOS: livro não encontrado para cadastramento:",
                idLivro
            );

            return false;

        }


        if (
            !conteudo ||
            typeof conteudo !== "object" ||
            Array.isArray(conteudo)
        ) {

            console.error(
                "BIBLOS: o conteúdo do estudo deve ser um objeto válido.",
                idLivro
            );

            return false;

        }


        /*
           A normalização acontece antes da substituição
           do conteúdo já cadastrado.
        */

        const novoConteudo = normalizarConteudo(conteudo);


        BIBLOS.estudos[idLivro] = novoConteudo;


        /*
           Se o estudo cadastrado pertence ao livro
           atualmente aberto, atualiza a página.
        */

        if (livroAtualId === idLivro) {

            carregarEstudo(idLivro);

        }


        return true;

    };


    /* ======================================================
       08. CONSULTA DOS ESTUDOS
    ====================================================== */

    BIBLOS.buscarEstudo = function (idLivro) {

        if (!idLivro) {

            return null;

        }

        return BIBLOS.estudos[idLivro] || null;

    };


    /* ======================================================
       09. IDENTIFICAÇÃO DO LIVRO PELA URL
    ====================================================== */

    function obterLivroAtual() {

        const parametros = new URLSearchParams(
            window.location.search
        );

        const idLivro = parametros.get("livro");

        if (!idLivro) {

            return null;

        }

        return BIBLOS.buscarLivro(idLivro);

    }


    /* ======================================================
       10. INFORMAÇÕES GERAIS DO LIVRO
    ====================================================== */

    function exibirInformacoes(livro) {

        const nome = obterTexto(livro.nome);

        const quantidadeCapitulos = Number(livro.capitulos);


        /*
           Nome.
        */

        atualizarTexto(
            elementos.nome,
            nome
        );

        atualizarTexto(
            elementos.tituloAntigo,
            nome
        );


        /*
           Abreviação.
        */

        atualizarTexto(
            elementos.abreviacaoAntiga,
            obterTexto(livro.abreviacao)
        );


        /*
           Testamento.
        */

        const nomeTestamento =
            livro.testamento === "antigo"
                ? "Antigo Testamento"
                : "Novo Testamento";


        atualizarTexto(
            elementos.testamento,
            nomeTestamento
        );

        atualizarTexto(
            elementos.testamentoAntigo,
            nomeTestamento
        );


        /*
           Quantidade de capítulos.
        */

        const textoCapitulos =
            quantidadeCapitulos +
            (quantidadeCapitulos === 1
                ? " capítulo"
                : " capítulos");


        atualizarTexto(
            elementos.capitulos,
            textoCapitulos
        );

        atualizarTexto(
            elementos.capitulosAntigos,
            textoCapitulos
        );


        /*
           Categoria.
        */

        if (elementos.categoria) {

            const categoria = obterTexto(livro.categoria);

            atualizarTexto(
                elementos.categoria,
                categoria
            );

        }


        /*
           Subtítulo.
        */

        atualizarTexto(
            elementos.subtitulo,
            "Estudo bíblico • " + textoCapitulos
        );


        /*
           Navegação para o testamento correspondente.
        */

        if (elementos.linkTestamento) {

            elementos.linkTestamento.href =
                "testamento.html?tipo=" +
                encodeURIComponent(livro.testamento);

        }


        /*
           Breadcrumb.
        */

        if (elementos.breadcrumb) {

            atualizarTexto(
                elementos.breadcrumb,
                nome
            );

        }

    }


    /* ======================================================
       11. EXIBIÇÃO DE INFORMAÇÕES TEXTUAIS
    ====================================================== */

    function exibirCampo(elemento, conteudo, mensagem) {

        if (!elemento) {

            return;

        }

        atualizarTexto(
            elemento,
            conteudo || mensagem || MENSAGENS.indisponivel
        );

    }


    /* ======================================================
       12. APRESENTAÇÃO DO LIVRO
    ====================================================== */

    function exibirApresentacao(conteudo) {

        exibirCampo(
            elementos.apresentacao,
            conteudo.apresentacao,
            MENSAGENS.apresentacao
        );


        /* Compatibilidade com o HTML anterior. */

        exibirCampo(
            elementos.apresentacaoAntiga,
            conteudo.apresentacao,
            MENSAGENS.apresentacao
        );

    }


    /* ======================================================
       13. AUTORIA
    ====================================================== */

    function exibirAutoria(conteudo) {

        exibirCampo(
            elementos.autoria,
            conteudo.autoria
        );

    }


    /* ======================================================
       14. CONTEXTO HISTÓRICO
    ====================================================== */

    function exibirContexto(conteudo) {

        exibirCampo(
            elementos.contexto,
            conteudo.contexto
        );

    }


    /* ======================================================
       15. PROPÓSITO
    ====================================================== */

    function exibirProposito(conteudo) {

        exibirCampo(
            elementos.proposito,
            conteudo.proposito
        );

    }


    /* ======================================================
       16. DATA
    ====================================================== */

    function exibirData(conteudo) {

        exibirCampo(
            elementos.data,
            conteudo.data
        );

    }


    /* ======================================================
       17. TEMA CENTRAL
    ====================================================== */

    function exibirTema(conteudo) {

        exibirCampo(
            elementos.tema,
            conteudo.tema
        );

    }


    /* ======================================================
       18. EXIBIÇÃO DE LISTAS
    ====================================================== */

    function exibirLista(elemento, itens, mensagem) {

        if (!elemento) {

            return;

        }

        elemento.replaceChildren();


        if (!Array.isArray(itens) || itens.length === 0) {

            elemento.textContent =
                mensagem || MENSAGENS.indisponivel;

            return;

        }


        const lista = document.createElement("ul");


        itens.forEach(function (item) {

            const texto = obterTexto(item);

            if (!texto) {

                return;

            }

            const elementoLista = criarElemento(
                "li",
                "",
                texto
            );

            lista.appendChild(elementoLista);

        });


        if (!lista.children.length) {

            elemento.textContent =
                mensagem || MENSAGENS.indisponivel;

            return;

        }


        elemento.appendChild(lista);

    }


    /* ======================================================
       19. ESTRUTURA DO LIVRO
    ====================================================== */

    function exibirEstrutura(conteudo) {

        exibirLista(
            elementos.estrutura,
            conteudo.estrutura,
            MENSAGENS.estrutura
        );

    }


    /* ======================================================
       20. TEMAS PRINCIPAIS
    ====================================================== */

    function exibirTemas(conteudo) {

        exibirLista(
            elementos.temas,
            conteudo.temas,
            MENSAGENS.temas
        );

    }


    /* ======================================================
       21. REFERÊNCIAS BÍBLICAS
    ====================================================== */

    function exibirReferencias(conteudo) {

        exibirLista(
            elementos.referencias,
            conteudo.referencias,
            MENSAGENS.referencias
        );

    }


    /* ======================================================
       22. COMPATIBILIDADE COM OBJETIVOS ANTIGOS
    ====================================================== */

    function exibirObjetivosAntigos(conteudo) {

        exibirLista(
            elementos.objetivosAntigos,
            conteudo.objetivos,
            "Os objetivos deste estudo serão disponibilizados em breve."
        );

    }


    /* ======================================================
       23. COMPATIBILIDADE COM ESTUDO ANTIGO
    ====================================================== */

    function exibirEstudoAntigo(conteudo) {

        exibirCampo(
            elementos.estudoAntigo,
            conteudo.estudo,
            MENSAGENS.apresentacao
        );

    }


    /* ======================================================
       24. COMPATIBILIDADE COM REFLEXÃO ANTIGA
    ====================================================== */

    function exibirReflexaoAntiga(conteudo) {

        exibirCampo(
            elementos.reflexaoAntiga,
            conteudo.reflexao,
            MENSAGENS.indisponivel
        );

    }


    /* ======================================================
       25. COMPATIBILIDADE COM APLICAÇÃO PRÁTICA ANTIGA
    ====================================================== */

    function exibirPraticaAntiga(conteudo) {

        exibirCampo(
            elementos.praticaAntiga,
            conteudo.pratica,
            MENSAGENS.indisponivel
        );

    }


    /* ======================================================
       26. APRESENTAR ESTUDO NÃO CADASTRADO
    ====================================================== */

    function exibirEstudoVazio() {

        const conteudoVazio = normalizarConteudo({});

        exibirAutoria(conteudoVazio);

        exibirContexto(conteudoVazio);

        exibirProposito(conteudoVazio);

        exibirData(conteudoVazio);

        exibirTema(conteudoVazio);

        exibirApresentacao(conteudoVazio);

        exibirEstrutura(conteudoVazio);

        exibirTemas(conteudoVazio);

        exibirReferencias(conteudoVazio);

        exibirObjetivosAntigos(conteudoVazio);

        exibirEstudoAntigo(conteudoVazio);

        exibirReflexaoAntiga(conteudoVazio);

        exibirPraticaAntiga(conteudoVazio);

    }


    /* ======================================================
       27. CARREGAR ESTUDO COMPLETO
    ====================================================== */

    let livroAtualId = null;


    function carregarEstudo(idLivro) {

        const livro = BIBLOS.buscarLivro(idLivro);


        /*
           Verificação do livro.
        */

        if (!livro) {

            console.error(
                "BIBLOS: livro não encontrado:",
                idLivro
            );

            return false;

        }


        livroAtualId = idLivro;


        /*
           Informações gerais sempre são apresentadas,
           mesmo quando o estudo ainda não foi cadastrado.
        */

        exibirInformacoes(livro);


        /*
           Busca o conteúdo.
        */

        const conteudo = BIBLOS.buscarEstudo(idLivro);


        /*
           Livro ainda sem conteúdo cadastrado.
        */

        if (!conteudo) {

            console.warn(
                "BIBLOS: estudo ainda não cadastrado para:",
                livro.nome
            );

            exibirEstudoVazio();

            return false;

        }


        /*
           Apresentação dos campos.
        */

        exibirAutoria(conteudo);

        exibirContexto(conteudo);

        exibirProposito(conteudo);

        exibirData(conteudo);

        exibirTema(conteudo);

        exibirApresentacao(conteudo);

        exibirEstrutura(conteudo);

        exibirTemas(conteudo);

        exibirReferencias(conteudo);


        /*
           Compatibilidade com campos antigos.
        */

        exibirObjetivosAntigos(conteudo);

        exibirEstudoAntigo(conteudo);

        exibirReflexaoAntiga(conteudo);

        exibirPraticaAntiga(conteudo);


        return true;

    }


    /*
       Disponibiliza a função para os demais módulos.
    */

    BIBLOS.carregarEstudo = carregarEstudo;


    /* ======================================================
       28. CONSULTAR LIVRO ATUAL
    ====================================================== */

    BIBLOS.obterLivroAtual = function () {

        if (!livroAtualId) {

            return null;

        }

        return BIBLOS.buscarLivro(livroAtualId);

    };


    /* ======================================================
       29. CONSULTAR CONTEÚDO ATUAL
    ====================================================== */

    BIBLOS.obterEstudoAtual = function () {

        if (!livroAtualId) {

            return null;

        }

        return BIBLOS.buscarEstudo(livroAtualId);

    };


    /* ======================================================
       30. INICIALIZAÇÃO
    ====================================================== */

    function inicializarEstudos() {

        const arquivoAtual = window.location.pathname
            .split("/")
            .pop();


        if (arquivoAtual !== "livro.html") {

            return;

        }


        const livro = obterLivroAtual();


        if (!livro) {

            console.warn(
                "BIBLOS: nenhum livro válido foi selecionado."
            );

            atualizarTexto(
                elementos.nome,
                "Livro não encontrado"
            );

            return;

        }


        carregarEstudo(livro.id);


        console.log(
            "BIBLOS | Estudo carregado:",
            livro.nome
        );

    }


    /* ======================================================
       31. EXECUÇÃO
    ====================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            inicializarEstudos,
            { once: true }
        );

    } else {

        inicializarEstudos();

    }


    /* ======================================================
       32. CONFIRMAÇÃO DO MOTOR
    ====================================================== */

    console.log(
        "BIBLOS | Sistema de estudos inicializado."
    );


})();