/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   SISTEMA DE ACOMPANHAMENTO DO PROGRESSO

   Arquivo: js/progresso.js

   RESPONSABILIDADES:

   1. Acompanhar o progresso individual dos livros.
   2. Identificar os níveis de questionários concluídos.
   3. Calcular o progresso geral do discipulado.
   4. Calcular o progresso por testamento.
   5. Atualizar os indicadores de progresso na interface.
   6. Integrar-se ao histórico de avaliações.
========================================================== */

(function () {

    "use strict";


    /* ======================================================
       01. CONFIGURAÇÕES INICIAIS
    ====================================================== */

    window.BIBLOS = window.BIBLOS || {};

    const BIBLOS = window.BIBLOS;

    BIBLOS.progresso = BIBLOS.progresso || {};

    const progresso = BIBLOS.progresso;

    const NIVEIS = [
        "facil",
        "intermediario",
        "dificil"
    ];

    const TOTAL_LIVROS = 66;

    const TOTAL_NIVEIS_POR_LIVRO = 3;


    /* ======================================================
       02. OBTENÇÃO DO HISTÓRICO
    ====================================================== */

    function obterHistorico() {

        if (
            !BIBLOS.pontuacao ||
            typeof BIBLOS.pontuacao.obterHistorico !== "function"
        ) {
            return [];
        }

        const historico = BIBLOS.pontuacao.obterHistorico();

        return Array.isArray(historico)
            ? historico
            : [];

    }


    /* ======================================================
       03. AVALIAÇÕES DE UM LIVRO
    ====================================================== */

    function obterAvaliacoesLivro(idLivro) {

        if (!idLivro) {
            return [];
        }

        return obterHistorico().filter(avaliacao => {

            const identificador =
                avaliacao.livroId ||
                avaliacao.idLivro;

            return identificador === idLivro;

        });

    }


    /* ======================================================
       04. NÍVEIS CONCLUÍDOS
    ====================================================== */

    function obterNiveisConcluidos(idLivro) {

        const avaliacoes = obterAvaliacoesLivro(idLivro);

        const niveisConcluidos = new Set();

        avaliacoes.forEach(avaliacao => {

            if (NIVEIS.includes(avaliacao.nivel)) {

                niveisConcluidos.add(avaliacao.nivel);

            }

        });

        return NIVEIS.filter(nivel =>
            niveisConcluidos.has(nivel)
        );

    }


    /* ======================================================
       05. PROGRESSO INDIVIDUAL DO LIVRO
    ====================================================== */

    function obterProgressoLivro(idLivro) {

        const avaliacoes = obterAvaliacoesLivro(idLivro);

        const niveisConcluidos = obterNiveisConcluidos(idLivro);

        const quantidadeNiveis = niveisConcluidos.length;

        const possuiAvaliacoes = avaliacoes.length > 0;

        const percentualNiveis = Math.round(
            (quantidadeNiveis / TOTAL_NIVEIS_POR_LIVRO) * 100
        );

        let situacao = "nao-iniciado";

        if (quantidadeNiveis === TOTAL_NIVEIS_POR_LIVRO) {

            situacao = "concluido";

        } else if (possuiAvaliacoes) {

            situacao = "em-andamento";

        }

        const ultimaAvaliacao = avaliacoes.length
            ? avaliacoes.reduce((maisRecente, atual) => {

                return new Date(atual.data) >
                    new Date(maisRecente.data)
                    ? atual
                    : maisRecente;

            })
            : null;

        return {

            livroId: idLivro,

            totalAvaliacoes: avaliacoes.length,

            niveisConcluidos,

            quantidadeNiveis,

            totalNiveis: TOTAL_NIVEIS_POR_LIVRO,

            percentualNiveis,

            possuiAvaliacoes,

            situacao,

            ultimaAvaliacao

        };

    }


    /* ======================================================
       06. PROGRESSO GERAL
    ====================================================== */

    function obterProgressoGeral() {

        const livros = Array.isArray(BIBLOS.livros)
            ? BIBLOS.livros
            : [];

        let livrosIniciados = 0;

        let livrosConcluidos = 0;

        let niveisRealizados = 0;

        let totalAvaliacoes = 0;

        livros.forEach(livro => {

            const resultado = obterProgressoLivro(livro.id);

            if (resultado.possuiAvaliacoes) {

                livrosIniciados++;

            }

            if (resultado.situacao === "concluido") {

                livrosConcluidos++;

            }

            niveisRealizados += resultado.quantidadeNiveis;

            totalAvaliacoes += resultado.totalAvaliacoes;

        });

        const totalLivros = livros.length;

        const livrosPendentes = Math.max(
            0,
            totalLivros - livrosIniciados
        );

        const totalNiveis = totalLivros * TOTAL_NIVEIS_POR_LIVRO;

        const percentualLivros = totalLivros > 0
            ? Math.round((livrosConcluidos / totalLivros) * 100)
            : 0;

        const percentualNiveis = totalNiveis > 0
            ? Math.round((niveisRealizados / totalNiveis) * 100)
            : 0;

        return {

            totalLivros,

            livrosIniciados,

            livrosConcluidos,

            livrosPendentes,

            niveisRealizados,

            totalNiveis,

            totalAvaliacoes,

            percentualLivros,

            percentualNiveis

        };

    }


    /* ======================================================
       07. PROGRESSO POR TESTAMENTO
    ====================================================== */

    function obterProgressoTestamento(tipo) {

        if (
            tipo !== "antigo" &&
            tipo !== "novo"
        ) {

            return null;

        }

        if (typeof BIBLOS.listarLivros !== "function") {

            return null;

        }

        const livros = BIBLOS.listarLivros(tipo);

        if (!Array.isArray(livros)) {

            return null;

        }

        let iniciados = 0;

        let concluidos = 0;

        let niveisRealizados = 0;

        let totalAvaliacoes = 0;

        livros.forEach(livro => {

            const resultado = obterProgressoLivro(livro.id);

            if (resultado.possuiAvaliacoes) {

                iniciados++;

            }

            if (resultado.situacao === "concluido") {

                concluidos++;

            }

            niveisRealizados += resultado.quantidadeNiveis;

            totalAvaliacoes += resultado.totalAvaliacoes;

        });

        const total = livros.length;

        const pendentes = Math.max(
            0,
            total - iniciados
        );

        const totalNiveis = total * TOTAL_NIVEIS_POR_LIVRO;

        const percentualLivros = total > 0
            ? Math.round((concluidos / total) * 100)
            : 0;

        const percentualNiveis = totalNiveis > 0
            ? Math.round((niveisRealizados / totalNiveis) * 100)
            : 0;

        return {

            tipo,

            total,

            iniciados,

            concluidos,

            pendentes,

            niveisRealizados,

            totalNiveis,

            totalAvaliacoes,

            percentual: percentualLivros,

            percentualLivros,

            percentualNiveis

        };

    }


    /* ======================================================
       08. RESUMO COMPLETO
    ====================================================== */

    function obterResumo() {

        return {

            geral: obterProgressoGeral(),

            antigo: obterProgressoTestamento("antigo"),

            novo: obterProgressoTestamento("novo")

        };

    }


    /* ======================================================
       09. LIMITAÇÃO DE PERCENTUAL
    ====================================================== */

    function limitarPercentual(valor) {

        const numero = Number(valor);

        if (!Number.isFinite(numero)) {

            return 0;

        }

        return Math.min(
            100,
            Math.max(0, numero)
        );

    }


    /* ======================================================
       10. ATUALIZAÇÃO DE BARRAS
    ====================================================== */

    function atualizarBarra(elemento, percentual) {

        if (!elemento) {
            return;
        }

        const valor = limitarPercentual(percentual);

        elemento.style.width = `${valor}%`;

        elemento.setAttribute(
            "aria-valuenow",
            String(valor)
        );

        elemento.setAttribute(
            "aria-valuemin",
            "0"
        );

        elemento.setAttribute(
            "aria-valuemax",
            "100"
        );

    }


    /* ======================================================
       11. ATUALIZAÇÃO DOS INDICADORES GERAIS
    ====================================================== */

    function atualizarIndicadoresGerais(dados) {

        const elementos = {

            iniciados: document.getElementById(
                "livros-iniciados"
            ),

            concluidos: document.getElementById(
                "livros-concluidos"
            ),

            pendentes: document.getElementById(
                "livros-pendentes"
            ),

            percentual: document.getElementById(
                "percentual-progresso"
            ),

            barra: document.getElementById(
                "barra-progresso-geral"
            )

        };

        if (elementos.iniciados) {

            elementos.iniciados.textContent =
                dados.livrosIniciados;

        }

        if (elementos.concluidos) {

            elementos.concluidos.textContent =
                dados.livrosConcluidos;

        }

        if (elementos.pendentes) {

            elementos.pendentes.textContent =
                dados.livrosPendentes;

        }

        if (elementos.percentual) {

            elementos.percentual.textContent =
                `${dados.percentualLivros}%`;

        }

        atualizarBarra(
            elementos.barra,
            dados.percentualLivros
        );

    }


    /* ======================================================
       12. ATUALIZAÇÃO DO PROGRESSO POR TESTAMENTO
    ====================================================== */

    function atualizarIndicadoresTestamento(tipo, dados) {

        if (!dados) {
            return;
        }

        const percentual = document.getElementById(
            "progresso-percentual"
        );

        const barra = document.getElementById(
            "progresso-preenchimento"
        );

        const descricao = document.getElementById(
            "progresso-descricao"
        );

        if (percentual) {

            percentual.textContent =
                `${dados.percentualLivros}%`;

        }

        atualizarBarra(
            barra,
            dados.percentualLivros
        );

        if (descricao) {

            descricao.textContent =
                `${dados.concluidos} de ${dados.total} livros concluídos · ` +
                `${dados.niveisRealizados} de ${dados.totalNiveis} níveis realizados`;

        }

        /*
           Compatibilidade com identificadores antigos.
        */

        const percentualAntigo = document.getElementById(
            tipo === "antigo"
                ? "progresso-antigo"
                : "progresso-novo"
        );

        const barraAntiga = document.getElementById(
            tipo === "antigo"
                ? "barra-progresso-antigo"
                : "barra-progresso-novo"
        );

        if (percentualAntigo) {

            percentualAntigo.textContent =
                `${dados.percentualLivros}%`;

        }

        atualizarBarra(
            barraAntiga,
            dados.percentualLivros
        );

    }


    /* ======================================================
       13. ATUALIZAÇÃO DA INTERFACE
    ====================================================== */

    function atualizarInterface() {

        if (typeof document === "undefined") {
            return;
        }

        const geral = obterProgressoGeral();

        atualizarIndicadoresGerais(geral);

        const parametros = new URLSearchParams(
            window.location.search
        );

        const tipo = parametros.get("tipo");

        if (
            tipo === "antigo" ||
            tipo === "novo"
        ) {

            const dadosTestamento =
                obterProgressoTestamento(tipo);

            atualizarIndicadoresTestamento(
                tipo,
                dadosTestamento
            );

        }

        document.dispatchEvent(
            new CustomEvent("biblos:progresso-atualizado", {

                detail: {

                    geral,

                    antigo: obterProgressoTestamento("antigo"),

                    novo: obterProgressoTestamento("novo")

                }

            })
        );

    }


    /* ======================================================
       14. DISPONIBILIZAÇÃO DA API
    ====================================================== */

    progresso.obterAvaliacoesLivro =
        obterAvaliacoesLivro;

    progresso.obterNiveisConcluidos =
        obterNiveisConcluidos;

    progresso.obterProgressoLivro =
        obterProgressoLivro;

    progresso.obterProgressoGeral =
        obterProgressoGeral;

    progresso.obterProgressoTestamento =
        obterProgressoTestamento;

    progresso.obterResumo =
        obterResumo;

    progresso.atualizarInterface =
        atualizarInterface;


    /* ======================================================
       15. EVENTOS DO SISTEMA
    ====================================================== */

    document.addEventListener(
        "biblos:pontuacao-atualizada",
        atualizarInterface
    );


    /* ======================================================
       16. INICIALIZAÇÃO
    ====================================================== */

    function inicializar() {

        atualizarInterface();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            inicializar,
            { once: true }
        );

    } else {

        inicializar();

    }


})();