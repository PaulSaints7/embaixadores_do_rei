/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   SISTEMA DE PONTUAÇÃO E DESEMPENHO

   Arquivo: js/pontuacao.js

   RESPONSABILIDADES:

   1. Registrar resultados dos questionários.
   2. Calcular acertos e erros.
   3. Calcular percentual de aproveitamento.
   4. Armazenar histórico de avaliações.
   5. Acompanhar desempenho por livro.
   6. Acompanhar desempenho por nível.
   7. Gerar estatísticas gerais.
   8. Identificar níveis concluídos.
   9. Preservar resultados no navegador.
  10. Comunicar atualizações ao sistema de progresso.

   ARMAZENAMENTO:
   localStorage

   COMPATIBILIDADE:
   js/quiz.js
   js/livros.js
   js/progresso.js
========================================================== */

(function () {

    "use strict";


    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    window.BIBLOS = window.BIBLOS || {};

    const BIBLOS = window.BIBLOS;


    /* ======================================================
       02. CONFIGURAÇÕES
    ====================================================== */

    const CONFIGURACAO = {

        chaveArmazenamento:
            "biblos_historico_avaliacoes",

        versao: 1,

        niveis: {

            facil: "Fácil",

            intermediario: "Intermediário",

            dificil: "Difícil"

        }

    };

    const NIVEIS_VALIDOS = Object.keys(
        CONFIGURACAO.niveis
    );


    /* ======================================================
       03. HISTÓRICO
    ====================================================== */

    let historico = [];

    let armazenamentoDisponivel = true;


    /* ======================================================
       04. UTILITÁRIOS
    ====================================================== */

    function numeroValido(valor) {

        return (
            typeof valor === "number" &&
            Number.isFinite(valor)
        );

    }


    function limitarNumero(valor, minimo, maximo) {

        return Math.min(
            maximo,
            Math.max(minimo, valor)
        );

    }


    function dataValida(data) {

        return (
            typeof data === "string" &&
            !Number.isNaN(Date.parse(data))
        );

    }


    /* ======================================================
       05. COPIAR RESPOSTAS
    ====================================================== */

    function copiarRespostas(respostas) {

        if (!Array.isArray(respostas)) {

            return [];

        }

        return respostas.map(resposta => ({

            numero: resposta.numero,

            pergunta: resposta.pergunta,

            alternativaSelecionada:
                resposta.alternativaSelecionada,

            alternativaCorreta:
                resposta.alternativaCorreta,

            indiceSelecionado:
                resposta.indiceSelecionado,

            indiceCorreto:
                resposta.indiceCorreto,

            correta: resposta.correta,

            explicacao:
                resposta.explicacao || ""

        }));

    }


    /* ======================================================
       06. COPIAR REGISTRO
    ====================================================== */

    function copiarRegistro(registro) {

        return {

            ...registro,

            respostas: copiarRespostas(
                registro.respostas
            )

        };

    }


    /* ======================================================
       07. GERAR IDENTIFICADOR
    ====================================================== */

    function gerarIdentificador() {

        if (
            window.crypto &&
            typeof window.crypto.randomUUID === "function"
        ) {

            return window.crypto.randomUUID();

        }

        return (
            Date.now().toString(36) +
            Math.random().toString(36).substring(2, 10)
        );

    }


    /* ======================================================
       08. CONSULTAR DADOS DO LIVRO
    ====================================================== */

    function obterDadosLivro(resultado) {

        let livro = null;

        const identificador =
            typeof resultado.livroId === "string"
                ? resultado.livroId
                : typeof resultado.livro === "string"
                    ? resultado.livro
                    : null;


        if (
            identificador &&
            typeof BIBLOS.buscarLivro === "function"
        ) {

            livro = BIBLOS.buscarLivro(
                identificador
            );

        }


        if (
            !livro &&
            resultado.livro &&
            typeof resultado.livro === "object"
        ) {

            livro = resultado.livro;

        }


        if (!livro) {

            return null;

        }


        const id = livro.id || identificador;

        const nome =
            livro.nome ||
            resultado.livroNome ||
            id;

        const testamento =
            livro.testamento ||
            livro.tipo ||
            null;


        if (
            typeof id !== "string" ||
            typeof nome !== "string"
        ) {

            return null;

        }


        return {

            id,

            nome,

            testamento

        };

    }


    /* ======================================================
       09. CLASSIFICAR APROVEITAMENTO
    ====================================================== */

    function classificarAproveitamento(percentual) {

        if (percentual >= 90) {

            return "Excelente";

        }

        if (percentual >= 75) {

            return "Muito bom";

        }

        if (percentual >= 60) {

            return "Bom";

        }

        if (percentual >= 40) {

            return "Em desenvolvimento";

        }

        return "Precisa revisar";

    }


    /* ======================================================
       10. VALIDAR UMA RESPOSTA
    ====================================================== */

    function validarResposta(resposta) {

        if (
            !resposta ||
            typeof resposta !== "object"
        ) {

            return false;

        }

        if (
            typeof resposta.pergunta !== "string" ||
            typeof resposta.alternativaSelecionada !== "string" ||
            typeof resposta.alternativaCorreta !== "string" ||
            typeof resposta.correta !== "boolean"
        ) {

            return false;

        }

        if (
            resposta.numero !== undefined &&
            (
                !Number.isInteger(resposta.numero) ||
                resposta.numero < 1
            )
        ) {

            return false;

        }

        if (
            resposta.indiceSelecionado !== undefined &&
            (
                !Number.isInteger(resposta.indiceSelecionado) ||
                resposta.indiceSelecionado < 0
            )
        ) {

            return false;

        }

        if (
            resposta.indiceCorreto !== undefined &&
            (
                !Number.isInteger(resposta.indiceCorreto) ||
                resposta.indiceCorreto < 0
            )
        ) {

            return false;

        }

        if (
            resposta.explicacao !== undefined &&
            typeof resposta.explicacao !== "string"
        ) {

            return false;

        }

        return true;

    }


    /* ======================================================
       11. VALIDAR CONJUNTO DE RESPOSTAS
    ====================================================== */

    function validarRespostas(respostas, total) {

        if (!Array.isArray(respostas)) {

            return false;

        }

        if (respostas.length !== total) {

            return false;

        }

        return respostas.every(
            validarResposta
        );

    }


    /* ======================================================
       12. VALIDAR RESULTADO
    ====================================================== */

    function validarResultado(resultado) {

        if (
            !resultado ||
            typeof resultado !== "object"
        ) {

            return {

                valido: false,

                mensagem: "Resultado não informado."

            };

        }


        const livro = obterDadosLivro(resultado);

        if (!livro) {

            return {

                valido: false,

                mensagem: "Não foi possível identificar o livro."

            };

        }


        if (!NIVEIS_VALIDOS.includes(resultado.nivel)) {

            return {

                valido: false,

                mensagem: "Nível de avaliação inválido."

            };

        }


        const total = resultado.total;

        const acertos = resultado.acertos;

        const erros = resultado.erros;


        if (
            !Number.isInteger(total) ||
            total <= 0
        ) {

            return {

                valido: false,

                mensagem: "Quantidade de perguntas inválida."

            };

        }


        if (
            !Number.isInteger(acertos) ||
            !Number.isInteger(erros) ||
            acertos < 0 ||
            erros < 0
        ) {

            return {

                valido: false,

                mensagem: "Quantidade de acertos ou erros inválida."

            };

        }


        if (acertos + erros !== total) {

            return {

                valido: false,

                mensagem: "A soma de acertos e erros não corresponde ao total."

            };

        }


        if (
            !numeroValido(resultado.percentual) ||
            resultado.percentual < 0 ||
            resultado.percentual > 100
        ) {

            return {

                valido: false,

                mensagem: "Percentual de aproveitamento inválido."

            };

        }


        const percentualCalculado = Math.round(
            (acertos / total) * 100
        );


        if (
            resultado.percentual !== percentualCalculado
        ) {

            return {

                valido: false,

                mensagem: "O percentual informado não corresponde aos acertos."

            };

        }


        if (
            !validarRespostas(
                resultado.respostas,
                total
            )
        ) {

            return {

                valido: false,

                mensagem: "As respostas da avaliação estão incompletas."

            };

        }


        if (
            resultado.duracao !== undefined &&
            (
                !numeroValido(resultado.duracao) ||
                resultado.duracao < 0
            )
        ) {

            return {

                valido: false,

                mensagem: "Duração da avaliação inválida."

            };

        }


        if (
            resultado.data !== undefined &&
            !dataValida(resultado.data)
        ) {

            return {

                valido: false,

                mensagem: "Data da avaliação inválida."

            };

        }


        return {

            valido: true,

            mensagem: "Resultado válido.",

            livro,

            percentual: percentualCalculado

        };

    }


    /* ======================================================
       13. VALIDAR REGISTRO DO HISTÓRICO
    ====================================================== */

    function validarRegistroHistorico(registro) {

        if (
            !registro ||
            typeof registro !== "object"
        ) {

            return false;

        }


        if (
            typeof registro.id !== "string" ||
            registro.id.trim() === ""
        ) {

            return false;

        }


        if (
            typeof registro.livroId !== "string" ||
            typeof registro.livroNome !== "string"
        ) {

            return false;

        }


        if (!NIVEIS_VALIDOS.includes(registro.nivel)) {

            return false;

        }


        if (
            !Number.isInteger(registro.total) ||
            registro.total <= 0
        ) {

            return false;

        }


        if (
            !Number.isInteger(registro.acertos) ||
            !Number.isInteger(registro.erros) ||
            registro.acertos < 0 ||
            registro.erros < 0
        ) {

            return false;

        }


        if (
            registro.acertos + registro.erros !==
            registro.total
        ) {

            return false;

        }


        if (
            !numeroValido(registro.percentual) ||
            registro.percentual < 0 ||
            registro.percentual > 100
        ) {

            return false;

        }


        if (
            registro.percentual !== Math.round(
                (registro.acertos / registro.total) * 100
            )
        ) {

            return false;

        }


        if (
            !Array.isArray(registro.respostas) ||
            !validarRespostas(
                registro.respostas,
                registro.total
            )
        ) {

            return false;

        }


        if (!dataValida(registro.data)) {

            return false;

        }


        if (
            registro.duracao !== undefined &&
            (
                !numeroValido(registro.duracao) ||
                registro.duracao < 0
            )
        ) {

            return false;

        }


        return true;

    }


    /* ======================================================
       14. CARREGAR HISTÓRICO
    ====================================================== */

    function carregarHistorico() {

        try {

            const dados = localStorage.getItem(
                CONFIGURACAO.chaveArmazenamento
            );


            if (!dados) {

                historico = [];

                armazenamentoDisponivel = true;

                return;

            }


            const armazenamento = JSON.parse(dados);


            if (
                !armazenamento ||
                !Array.isArray(armazenamento.avaliacoes)
            ) {

                historico = [];

                console.warn(
                    "BIBLOS: Estrutura do histórico inválida."
                );

                return;

            }


            if (
                armazenamento.versao !==
                CONFIGURACAO.versao
            ) {

                historico = [];

                console.warn(
                    "BIBLOS: Versão do histórico incompatível."
                );

                return;

            }


            historico = armazenamento.avaliacoes

                .filter(validarRegistroHistorico)

                .map(copiarRegistro);


            if (
                historico.length !==
                armazenamento.avaliacoes.length
            ) {

                console.warn(
                    "BIBLOS: Alguns registros inválidos foram ignorados."
                );

                salvarHistorico();

            }

            armazenamentoDisponivel = true;

        } catch (erro) {

            armazenamentoDisponivel = false;

            historico = [];

            console.error(
                "BIBLOS: Erro ao carregar histórico.",
                erro
            );

        }

    }


    /* ======================================================
       15. SALVAR HISTÓRICO
    ====================================================== */

    function salvarHistorico() {

        try {

            const dados = {

                versao: CONFIGURACAO.versao,

                avaliacoes: historico

            };


            localStorage.setItem(

                CONFIGURACAO.chaveArmazenamento,

                JSON.stringify(dados)

            );


            armazenamentoDisponivel = true;

            return true;

        } catch (erro) {

            armazenamentoDisponivel = false;

            console.error(
                "BIBLOS: Não foi possível salvar o histórico.",
                erro
            );

            return false;

        }

    }


    /* ======================================================
       16. REGISTRAR RESULTADO
    ====================================================== */

    function registrarResultado(resultado) {

        const validacao =
            validarResultado(resultado);


        if (!validacao.valido) {

            console.error(
                "BIBLOS: Resultado não registrado.",
                validacao.mensagem
            );

            return false;

        }


        const livro = validacao.livro;

        const percentual = validacao.percentual;


        const registro = {

            id: gerarIdentificador(),

            livroId: livro.id,

            livroNome: livro.nome,

            testamento: livro.testamento,

            nivel: resultado.nivel,

            nivelNome:
                CONFIGURACAO.niveis[resultado.nivel],

            total: resultado.total,

            acertos: resultado.acertos,

            erros: resultado.erros,

            percentual,

            classificacao:
                classificarAproveitamento(percentual),

            duracao: resultado.duracao || 0,

            data: resultado.data ||
                new Date().toISOString(),

            respostas: copiarRespostas(
                resultado.respostas
            )

        };


        /* ------------------------------------------
           REGISTRAR EM MEMÓRIA
        ------------------------------------------ */

        historico.push(registro);


        /* ------------------------------------------
           SALVAR NO NAVEGADOR
        ------------------------------------------ */

        const salvo = salvarHistorico();


        /* ------------------------------------------
           COMUNICAR ATUALIZAÇÃO
        ------------------------------------------ */

        document.dispatchEvent(

            new CustomEvent(
                "biblos:pontuacao-atualizada",

                {

                    detail: {

                        resultado:
                            copiarRegistro(registro),

                        historico:
                            obterHistorico(),

                        salvo

                    }

                }

            )

        );


        console.log(
            "BIBLOS: Resultado registrado.",
            registro
        );


        return salvo;

    }


    /* ======================================================
       17. CONSULTAR HISTÓRICO COMPLETO
    ====================================================== */

    function obterHistorico() {

        return historico.map(
            copiarRegistro
        );

    }


    /* ======================================================
       18. CONSULTAR AVALIAÇÕES DE UM LIVRO
    ====================================================== */

    function obterAvaliacoesLivro(idLivro) {

        if (!idLivro) {

            return [];

        }

        return historico

            .filter(
                registro => registro.livroId === idLivro
            )

            .map(copiarRegistro);

    }


    /* ======================================================
       19. CONSULTAR AVALIAÇÕES POR NÍVEL
    ====================================================== */

    function obterAvaliacoesNivel(nivel) {

        if (!NIVEIS_VALIDOS.includes(nivel)) {

            return [];

        }

        return historico

            .filter(
                registro => registro.nivel === nivel
            )

            .map(copiarRegistro);

    }


    /* ======================================================
       20. DESEMPENHO DE UM LIVRO
    ====================================================== */

    function obterDesempenhoLivro(idLivro) {

        const avaliacoes =
            obterAvaliacoesLivro(idLivro);


        if (!avaliacoes.length) {

            return {

                livroId: idLivro,

                quantidadeAvaliacoes: 0,

                totalAcertos: 0,

                totalErros: 0,

                totalPerguntas: 0,

                percentualMedio: 0,

                classificacao: "Sem avaliações",

                ultimaAvaliacao: null

            };

        }


        const totalAcertos = avaliacoes.reduce(

            (total, avaliacao) =>
                total + avaliacao.acertos,

            0

        );


        const totalErros = avaliacoes.reduce(

            (total, avaliacao) =>
                total + avaliacao.erros,

            0

        );


        const totalPerguntas = avaliacoes.reduce(

            (total, avaliacao) =>
                total + avaliacao.total,

            0

        );


        const percentualMedio = Math.round(
            (totalAcertos / totalPerguntas) * 100
        );


        return {

            livroId: idLivro,

            quantidadeAvaliacoes: avaliacoes.length,

            totalAcertos,

            totalErros,

            totalPerguntas,

            percentualMedio,

            classificacao:
                classificarAproveitamento(percentualMedio),

            ultimaAvaliacao:
                avaliacoes.reduce((maisRecente, atual) => {

                    return Date.parse(atual.data) >
                        Date.parse(maisRecente.data)
                        ? atual
                        : maisRecente;

                })

        };

    }


    /* ======================================================
       21. DESEMPENHO POR NÍVEL
    ====================================================== */

    function obterDesempenhoNivel(nivel) {

        if (!NIVEIS_VALIDOS.includes(nivel)) {

            return {

                nivel,

                nome: "Nível não identificado",

                quantidadeAvaliacoes: 0,

                percentualMedio: 0

            };

        }


        const avaliacoes =
            obterAvaliacoesNivel(nivel);


        if (!avaliacoes.length) {

            return {

                nivel,

                nome: CONFIGURACAO.niveis[nivel],

                quantidadeAvaliacoes: 0,

                totalAcertos: 0,

                totalPerguntas: 0,

                percentualMedio: 0,

                classificacao: "Sem avaliações"

            };

        }


        const acertos = avaliacoes.reduce(

            (total, avaliacao) =>
                total + avaliacao.acertos,

            0

        );


        const perguntas = avaliacoes.reduce(

            (total, avaliacao) =>
                total + avaliacao.total,

            0

        );


        const percentual = Math.round(
            (acertos / perguntas) * 100
        );


        return {

            nivel,

            nome: CONFIGURACAO.niveis[nivel],

            quantidadeAvaliacoes: avaliacoes.length,

            totalAcertos: acertos,

            totalPerguntas: perguntas,

            percentualMedio: percentual,

            classificacao:
                classificarAproveitamento(percentual)

        };

    }


    /* ======================================================
       22. ESTATÍSTICAS GERAIS
    ====================================================== */

    function obterEstatisticasGerais() {

        const quantidadeAvaliacoes =
            historico.length;


        const totalAcertos = historico.reduce(

            (total, avaliacao) =>
                total + avaliacao.acertos,

            0

        );


        const totalErros = historico.reduce(

            (total, avaliacao) =>
                total + avaliacao.erros,

            0

        );


        const totalPerguntas = historico.reduce(

            (total, avaliacao) =>
                total + avaliacao.total,

            0

        );


        const livrosEstudados = new Set(

            historico.map(
                avaliacao => avaliacao.livroId
            )

        ).size;


        const percentualMedio = totalPerguntas > 0

            ? Math.round(
                (totalAcertos / totalPerguntas) * 100
            )

            : 0;


        return {

            quantidadeAvaliacoes,

            livrosEstudados,

            totalAcertos,

            totalErros,

            totalPerguntas,

            percentualMedio,

            classificacao: quantidadeAvaliacoes > 0

                ? classificarAproveitamento(
                    percentualMedio
                )

                : "Sem avaliações"

        };

    }


    /* ======================================================
       23. VERIFICAR AVALIAÇÕES DE UM LIVRO
    ====================================================== */

    function livroPossuiAvaliacoes(idLivro) {

        return historico.some(

            avaliacao =>
                avaliacao.livroId === idLivro

        );

    }


    /* ======================================================
       24. IDENTIFICAR NÍVEIS CONCLUÍDOS
    ====================================================== */

    function obterNiveisConcluidos(idLivro) {

        const avaliacoes =
            obterAvaliacoesLivro(idLivro);


        return {

            facil: avaliacoes.some(
                avaliacao => avaliacao.nivel === "facil"
            ),

            intermediario: avaliacoes.some(
                avaliacao => avaliacao.nivel === "intermediario"
            ),

            dificil: avaliacoes.some(
                avaliacao => avaliacao.nivel === "dificil"
            )

        };

    }


    /* ======================================================
       25. ÚLTIMA AVALIAÇÃO
    ====================================================== */

    function obterUltimaAvaliacao() {

        if (!historico.length) {

            return null;

        }

        return copiarRegistro(
            historico.reduce((maisRecente, atual) => {

                return Date.parse(atual.data) >
                    Date.parse(maisRecente.data)
                    ? atual
                    : maisRecente;

            })
        );

    }


    /* ======================================================
       26. FORMATAR DATA
    ====================================================== */

    function formatarData(data) {

        if (!data) {

            return "";

        }

        const dataObjeto = new Date(data);

        if (
            Number.isNaN(dataObjeto.getTime())
        ) {

            return "";

        }

        return dataObjeto.toLocaleDateString(
            "pt-BR",

            {

                day: "2-digit",

                month: "2-digit",

                year: "numeric"

            }

        );

    }


    /* ======================================================
       27. DISPONIBILIZAR API
    ====================================================== */

    BIBLOS.pontuacao = {

        registrarResultado,

        obterHistorico,

        obterAvaliacoesLivro,

        obterAvaliacoesNivel,

        obterDesempenhoLivro,

        obterDesempenhoNivel,

        obterEstatisticasGerais,

        livroPossuiAvaliacoes,

        obterNiveisConcluidos,

        obterUltimaAvaliacao,

        classificarAproveitamento,

        formatarData,

        armazenamentoDisponivel: () =>
            armazenamentoDisponivel

    };


    /* ======================================================
       28. INTEGRAÇÃO COM O MOTOR DE QUESTIONÁRIOS
    ====================================================== */

    document.addEventListener(

        "biblos:quiz-finalizado",

        evento => {

            if (!evento.detail) {

                console.error(
                    "BIBLOS: Evento de finalização sem resultado."
                );

                return;

            }

            registrarResultado(
                evento.detail
            );

        }

    );


    /* ======================================================
       29. CARREGAR HISTÓRICO
    ====================================================== */

    carregarHistorico();


    /* ======================================================
       30. INICIALIZAÇÃO
    ====================================================== */

    console.log(
        "BIBLOS | Sistema de pontuação inicializado."
    );

    console.log(
        "Avaliações registradas:",
        historico.length
    );

    console.log(
        "Armazenamento disponível:",
        armazenamentoDisponivel
    );


})();
