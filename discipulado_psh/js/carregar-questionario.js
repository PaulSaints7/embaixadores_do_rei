/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   CARREGADOR AUTOMÁTICO DE QUESTIONÁRIOS

   Arquivo: js/carregar-questionario.js

   RESPONSABILIDADES:

   1. Identificar o livro solicitado pela URL.
   2. Consultar o catálogo do BIBLOS.
   3. Identificar o respectivo testamento.
   4. Localizar o arquivo JavaScript do livro.
   5. Carregar automaticamente os questionários.
   6. Disponibilizar os três níveis de avaliação.
   7. Informar erros de carregamento.

========================================================== */

(function () {

    "use strict";


    /* ======================================================
       01. CONFIGURAÇÕES
    ====================================================== */

    window.BIBLOS = window.BIBLOS || {};

    const BIBLOS = window.BIBLOS;

    const CONFIGURACAO = {

        diretorio: "js/quizzes/",

        diretorios: {

            antigo: "antigo-testamento",

            novo: "novo-testamento"

        },

        niveis: [

            "facil",

            "intermediario",

            "dificil"

        ]

    };


    /* ======================================================
       02. CONTROLE DO CARREGADOR
    ====================================================== */

    const estado = {

        carregando: false,

        carregado: false,

        erro: null,

        livro: null,

        arquivo: null,

        promessa: null

    };


    /* ======================================================
       03. IDENTIFICAÇÃO DO LIVRO
    ====================================================== */

    function obterLivroSolicitado() {

        const parametros = new URLSearchParams(
            window.location.search
        );

        return parametros.get("livro");

    }


    /* ======================================================
       04. CONSULTA AO CATÁLOGO
    ====================================================== */

    function buscarLivro(id) {

        if (!id) {

            throw new Error(
                "Nenhum livro foi informado na URL."
            );

        }

        if (typeof BIBLOS.buscarLivro !== "function") {

            throw new Error(
                "O catálogo de livros ainda não foi inicializado."
            );

        }

        const livro = BIBLOS.buscarLivro(id);

        if (!livro) {

            throw new Error(
                `O livro "${id}" não foi encontrado no catálogo.`
            );

        }

        return livro;

    }


    /* ======================================================
       05. IDENTIFICAÇÃO DO TESTAMENTO
    ====================================================== */

    function obterDiretorio(testamento) {

        const diretorio =
            CONFIGURACAO.diretorios[testamento];

        if (!diretorio) {

            throw new Error(
                `Testamento inválido: ${testamento}.`
            );

        }

        return diretorio;

    }


    /* ======================================================
       06. CONSTRUÇÃO DO CAMINHO
    ====================================================== */

    function construirCaminho(livro) {

        const diretorio = obterDiretorio(
            livro.testamento
        );

        return (
            CONFIGURACAO.diretorio +
            diretorio +
            "/" +
            livro.id +
            ".js"
        );

    }


    /* ======================================================
       07. VERIFICAÇÃO DOS QUESTIONÁRIOS
    ====================================================== */

    function verificarQuestionarios(idLivro) {

        if (typeof BIBLOS.buscarQuestionario !== "function") {

            throw new Error(
                "O sistema de questionários ainda não está disponível."
            );

        }

        const disponiveis = [];

        const ausentes = [];

        CONFIGURACAO.niveis.forEach(nivel => {

            const questionario = BIBLOS.buscarQuestionario(
                idLivro,
                nivel
            );

            if (
                Array.isArray(questionario) &&
                questionario.length > 0
            ) {

                disponiveis.push(nivel);

            } else {

                ausentes.push(nivel);

            }

        });

        return {

            disponiveis,

            ausentes,

            completo: ausentes.length === 0

        };

    }


    /* ======================================================
       08. CARREGAMENTO DO ARQUIVO
    ====================================================== */

    function carregarArquivo(caminho) {

        return new Promise((resolve, reject) => {

            const script = document.createElement("script");

            script.src = caminho;

            script.async = true;

            script.dataset.biblosQuestionario = "true";

            script.onload = () => {

                resolve(caminho);

            };

            script.onerror = () => {

                reject(
                    new Error(
                        `Não foi possível carregar o arquivo: ${caminho}`
                    )
                );

            };

            document.body.appendChild(script);

        });

    }


    /* ======================================================
       09. INICIALIZAÇÃO DO CARREGADOR
    ====================================================== */

    async function iniciar() {

        if (estado.carregado) {

            return {

                sucesso: true,

                livro: estado.livro,

                arquivo: estado.arquivo

            };

        }

        if (estado.promessa) {

            return estado.promessa;

        }

        estado.carregando = true;

        estado.promessa = (async () => {

            try {

                /* Identifica o livro */

                const idLivro = obterLivroSolicitado();

                const livro = buscarLivro(idLivro);


                /* Identifica o arquivo */

                const caminho = construirCaminho(livro);


                /* Carrega o arquivo JavaScript */

                await carregarArquivo(caminho);


                /* Verifica os três níveis */

                const verificacao = verificarQuestionarios(
                    livro.id
                );


                /* Atualiza o estado */

                estado.livro = livro;

                estado.arquivo = caminho;

                estado.carregado = true;

                estado.carregando = false;

                estado.erro = null;


                const resultado = {

                    sucesso: true,

                    livro: livro,

                    arquivo: caminho,

                    niveis: verificacao.disponiveis,

                    niveisAusentes: verificacao.ausentes,

                    completo: verificacao.completo

                };


                console.log(
                    "BIBLOS | Questionários carregados:",
                    resultado
                );


                document.dispatchEvent(
                    new CustomEvent(
                        "biblos:questionarios-carregados",
                        {

                            detail: resultado

                        }
                    )
                );


                return resultado;

            } catch (erro) {

                estado.carregando = false;

                estado.carregado = false;

                estado.erro = erro.message;

                estado.promessa = null;


                console.error(
                    "BIBLOS | Erro ao carregar questionários:",
                    erro
                );


                document.dispatchEvent(
                    new CustomEvent(
                        "biblos:erro-questionarios",
                        {

                            detail: {

                                mensagem: erro.message,

                                erro: erro

                            }

                        }
                    )
                );


                return {

                    sucesso: false,

                    erro: erro.message

                };

            }

        })();

        return estado.promessa;

    }


    /* ======================================================
       10. CONSULTA DO ESTADO
    ====================================================== */

    function obterEstado() {

        return {

            carregando: estado.carregando,

            carregado: estado.carregado,

            erro: estado.erro,

            livro: estado.livro,

            arquivo: estado.arquivo

        };

    }


    /* ======================================================
       11. NOVA TENTATIVA DE CARREGAMENTO
    ====================================================== */

    function reiniciar() {

        if (estado.carregando) {

            return false;

        }

        estado.carregado = false;

        estado.erro = null;

        estado.livro = null;

        estado.arquivo = null;

        estado.promessa = null;

        return true;

    }


    /* ======================================================
       12. DISPONIBILIZAÇÃO DA API
    ====================================================== */

    BIBLOS.carregadorQuestionarios = {

        iniciar,

        obterEstado,

        verificarQuestionarios,

        reiniciar,

        obterLivroSolicitado,

        construirCaminho

    };


    /* ======================================================
       13. INICIALIZAÇÃO AUTOMÁTICA
    ====================================================== */

    function inicializarCarregador() {

        const paginaLivro = document.getElementById(
            "area-questionario"
        );

        if (!paginaLivro) return;

        iniciar();

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            inicializarCarregador,
            { once: true }
        );

    } else {

        inicializarCarregador();

    }


})();