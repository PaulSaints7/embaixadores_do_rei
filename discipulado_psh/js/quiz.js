/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   MOTOR PRINCIPAL DOS QUESTIONÁRIOS

   Arquivo: js/quiz.js

   RESPONSABILIDADES:

   1. Cadastrar questionários dos livros bíblicos.
   2. Disponibilizar os questionários por livro e nível.
   3. Controlar a seleção dos níveis.
   4. Apresentar perguntas e alternativas.
   5. Corrigir respostas imediatamente.
   6. Controlar o avanço das perguntas.
   7. Calcular o aproveitamento.
   8. Apresentar o resultado final.
   9. Permitir reiniciar uma avaliação.
  10. Comunicar os resultados ao sistema de pontuação.

   NÍVEIS:

   - facil
   - intermediario
   - dificil
========================================================== */


(function () {

    "use strict";


    /* ======================================================
       01. INICIALIZAÇÃO DO SISTEMA
    ====================================================== */

    window.BIBLOS = window.BIBLOS || {};

    const BIBLOS = window.BIBLOS;

    const NIVEIS_VALIDOS = [
        "facil",
        "intermediario",
        "dificil"
    ];

    const NOMES_NIVEIS = {
        facil: "Nível Fácil",
        intermediario: "Nível Intermediário",
        dificil: "Nível Difícil"
    };

    const LETRAS_ALTERNATIVAS = [
        "A",
        "B",
        "C",
        "D",
        "E",
        "F"
    ];

    const EVENTO_FINALIZADO = "biblos:quiz-finalizado";


    /* ======================================================
       02. BANCO DE QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.questionarios = BIBLOS.questionarios || {};


    /* ======================================================
       03. VALIDAÇÃO DOS QUESTIONÁRIOS
    ====================================================== */

    function validarQuestionario(perguntas) {

        if (!Array.isArray(perguntas)) {
            return {
                valido: false,
                mensagem: "O questionário precisa ser um array."
            };
        }

        if (perguntas.length === 0) {
            return {
                valido: false,
                mensagem: "O questionário não possui perguntas."
            };
        }

        for (let i = 0; i < perguntas.length; i++) {

            const pergunta = perguntas[i];

            if (
                !pergunta ||
                typeof pergunta !== "object"
            ) {
                return {
                    valido: false,
                    mensagem: `A pergunta ${i + 1} possui estrutura inválida.`
                };
            }

            if (
                typeof pergunta.pergunta !== "string" ||
                pergunta.pergunta.trim() === ""
            ) {
                return {
                    valido: false,
                    mensagem: `A pergunta ${i + 1} não possui enunciado válido.`
                };
            }

            if (
                !Array.isArray(pergunta.alternativas) ||
                pergunta.alternativas.length < 2
            ) {
                return {
                    valido: false,
                    mensagem: `A pergunta ${i + 1} precisa possuir pelo menos duas alternativas.`
                };
            }

            if (
                !pergunta.alternativas.every(alternativa =>
                    typeof alternativa === "string" &&
                    alternativa.trim() !== ""
                )
            ) {
                return {
                    valido: false,
                    mensagem: `A pergunta ${i + 1} possui alternativas inválidas.`
                };
            }

            if (
                !Number.isInteger(pergunta.resposta) ||
                pergunta.resposta < 0 ||
                pergunta.resposta >= pergunta.alternativas.length
            ) {
                return {
                    valido: false,
                    mensagem: `A pergunta ${i + 1} possui índice de resposta incorreto.`
                };
            }

            if (
                pergunta.explicacao !== undefined &&
                typeof pergunta.explicacao !== "string"
            ) {
                return {
                    valido: false,
                    mensagem: `A explicação da pergunta ${i + 1} precisa ser um texto.`
                };
            }

        }

        return {
            valido: true,
            mensagem: "Questionário validado."
        };

    }


    /* ======================================================
       04. CÓPIA SEGURA DOS QUESTIONÁRIOS
    ====================================================== */

    function copiarQuestionario(perguntas) {

        return perguntas.map(pergunta => ({

            pergunta: pergunta.pergunta,

            alternativas: [
                ...pergunta.alternativas
            ],

            resposta: pergunta.resposta,

            explicacao: pergunta.explicacao || ""

        }));

    }


    /* ======================================================
       05. CADASTRAR QUESTIONÁRIO
    ====================================================== */

    BIBLOS.cadastrarQuestionario = function (
        livroId,
        nivel,
        perguntas
    ) {

        if (
            typeof livroId !== "string" ||
            livroId.trim() === ""
        ) {
            console.error(
                "BIBLOS: identificador do livro inválido."
            );

            return false;
        }

        if (!NIVEIS_VALIDOS.includes(nivel)) {

            console.error(
                `BIBLOS: nível "${nivel}" não reconhecido.`
            );

            return false;

        }

        const validacao = validarQuestionario(perguntas);

        if (!validacao.valido) {

            console.error(
                `BIBLOS: erro no questionário ${livroId} (${nivel}):`,
                validacao.mensagem
            );

            return false;

        }

        if (!BIBLOS.questionarios[livroId]) {

            BIBLOS.questionarios[livroId] = {};

        }

        BIBLOS.questionarios[livroId][nivel] =
            copiarQuestionario(perguntas);

        return true;

    };


    /* ======================================================
       06. BUSCAR QUESTIONÁRIO
    ====================================================== */

    BIBLOS.buscarQuestionario = function (
        livroId,
        nivel
    ) {

        if (
            typeof livroId !== "string" ||
            !NIVEIS_VALIDOS.includes(nivel)
        ) {
            return null;
        }

        const livro = BIBLOS.questionarios[livroId];

        if (!livro || !Array.isArray(livro[nivel])) {
            return null;
        }

        return copiarQuestionario(livro[nivel]);

    };


    /* ======================================================
       07. VERIFICAR DISPONIBILIDADE
    ====================================================== */

    BIBLOS.questionarioDisponivel = function (
        livroId,
        nivel
    ) {

        const questionario = BIBLOS.buscarQuestionario(
            livroId,
            nivel
        );

        return Array.isArray(questionario) &&
            questionario.length > 0;

    };


    /* ======================================================
       08. ESTADO DO MOTOR
    ====================================================== */

    const estado = {

        livroId: null,

        nivel: null,

        perguntas: [],

        indiceAtual: 0,

        respostas: [],

        acertos: 0,

        erros: 0,

        respondida: false,

        finalizado: false,

        iniciadoEm: null,

        finalizadoEm: null,

        resultado: null

    };

    BIBLOS.quiz = estado;


    /* ======================================================
       09. ELEMENTOS DA INTERFACE
    ====================================================== */

    let elementos = null;


    function localizarElementos() {

        return {

            area: document.getElementById("area-questionario"),

            nivel: document.getElementById("quiz-nivel"),

            titulo: document.getElementById("quiz-titulo"),

            descricao: document.getElementById("quiz-descricao"),

            contador: document.getElementById("quiz-contador"),

            percentual: document.getElementById("quiz-percentual"),

            barra: document.getElementById("quiz-barra-preenchimento"),

            barraAlternativa: document.getElementById("quiz-progresso-barra"),

            enunciado: document.getElementById("quiz-enunciado"),

            alternativas: document.getElementById("quiz-alternativas"),

            referencia: document.getElementById("quiz-referencia"),

            proxima: document.getElementById("quiz-proxima"),

            resultado: document.getElementById("quiz-resultado"),

            pontuacao: document.getElementById("quiz-pontuacao"),

            mensagem: document.getElementById("quiz-mensagem"),

            reiniciar: document.getElementById("quiz-reiniciar")

        };

    }


    /* ======================================================
       10. UTILITÁRIOS DA INTERFACE
    ====================================================== */

    function definirTexto(elemento, texto) {

        if (!elemento) return;

        elemento.textContent = texto;

    }


    function definirVisibilidade(elemento, visivel) {

        if (!elemento) return;

        elemento.hidden = !visivel;

    }


    function atualizarBarra(percentual) {

        const valor = Math.max(
            0,
            Math.min(100, percentual)
        );

        if (elementos.barra) {

            elementos.barra.style.width = `${valor}%`;

        }

        if (elementos.barraAlternativa) {

            elementos.barraAlternativa.style.width = `${valor}%`;

            elementos.barraAlternativa.setAttribute(
                "aria-valuenow",
                String(Math.round(valor))
            );

        }

        if (elementos.percentual) {

            elementos.percentual.textContent =
                `${Math.round(valor)}%`;

        }

    }


    function obterNomeLivro() {

        if (
            BIBLOS.buscarLivro &&
            estado.livroId
        ) {

            const livro = BIBLOS.buscarLivro(
                estado.livroId
            );

            if (livro && livro.nome) {
                return livro.nome;
            }

        }

        return estado.livroId || "Livro bíblico";

    }


    function apresentarMensagemErro(mensagem) {

        console.error("BIBLOS — Questionário:", mensagem);

        if (elementos.mensagem) {

            elementos.mensagem.textContent = mensagem;

            definirVisibilidade(
                elementos.mensagem,
                true
            );

        } else if (elementos.referencia) {

            elementos.referencia.textContent = mensagem;

        }

    }


    /* ======================================================
       11. PREPARAR A INTERFACE
    ====================================================== */

    function prepararInterface() {

        elementos = localizarElementos();

        if (!elementos.area) {
            return false;
        }

        definirVisibilidade(
            elementos.area,
            false
        );

        definirVisibilidade(
            elementos.resultado,
            false
        );

        definirVisibilidade(
            elementos.proxima,
            false
        );

        if (elementos.proxima) {
            elementos.proxima.disabled = true;
        }

        return true;

    }


    /* ======================================================
       12. ATUALIZAR INFORMAÇÕES DO QUESTIONÁRIO
    ====================================================== */

    function atualizarIdentificacao() {

        definirTexto(
            elementos.titulo,
            `${obterNomeLivro()} — ${NOMES_NIVEIS[estado.nivel]}`
        );

        definirTexto(
            elementos.descricao,
            `Avaliação bíblica com ${estado.perguntas.length} perguntas.`
        );

        if (elementos.nivel) {

            if (elementos.nivel.tagName === "SELECT") {

                elementos.nivel.value = estado.nivel;

            } else {

                elementos.nivel.textContent =
                    NOMES_NIVEIS[estado.nivel];

            }

        }

    }


    /* ======================================================
       13. ATUALIZAR PROGRESSO
    ====================================================== */

    function atualizarProgresso() {

        const total = estado.perguntas.length;

        const respondidas = estado.respostas.length;

        const percentual = total > 0
            ? (respondidas / total) * 100
            : 0;

        definirTexto(
            elementos.contador,
            `Pergunta ${estado.indiceAtual + 1} de ${total}`
        );

        atualizarBarra(percentual);

    }


    /* ======================================================
       14. LIMPAR FEEDBACK
    ====================================================== */

    function limparFeedback() {

        if (elementos.referencia) {

            elementos.referencia.textContent = "";

        }

        if (elementos.alternativas) {

            elementos.alternativas
                .querySelectorAll(".quiz-alternativa")
                .forEach(botao => {

                    botao.classList.remove(
                        "selecionada",
                        "correta",
                        "incorreta"
                    );

                    botao.disabled = false;

                    botao.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                });

        }

    }


    /* ======================================================
       15. CRIAR ALTERNATIVA
    ====================================================== */

    function criarAlternativa(texto, indice) {

        const botao = document.createElement("button");

        botao.type = "button";

        botao.className = "quiz-alternativa";

        botao.dataset.indice = String(indice);

        botao.setAttribute(
            "aria-pressed",
            "false"
        );

        const letra = document.createElement("span");

        letra.className = "alternativa-letra";

        letra.textContent =
            LETRAS_ALTERNATIVAS[indice] || String(indice + 1);

        const conteudo = document.createElement("span");

        conteudo.className = "alternativa-texto";

        conteudo.textContent = texto;

        botao.appendChild(letra);

        botao.appendChild(conteudo);

        return botao;

    }


    /* ======================================================
       16. APRESENTAR PERGUNTA
    ====================================================== */

    function apresentarPergunta() {

        if (
            estado.finalizado ||
            estado.indiceAtual >= estado.perguntas.length
        ) {
            finalizarQuestionario();
            return;
        }

        const pergunta = estado.perguntas[
            estado.indiceAtual
        ];

        estado.respondida = false;

        limparFeedback();


        /* ------------------------------------------
           PREPARAR BOTÃO DE AVANÇO

           O botão fica oculto e desabilitado
           enquanto a pergunta não for respondida.
        ------------------------------------------ */

        if (elementos.proxima) {

            elementos.proxima.disabled = true;

            definirVisibilidade(
                elementos.proxima,
                false
            );

        }


        /* ------------------------------------------
           APRESENTAR ENUNCIADO
        ------------------------------------------ */

        definirTexto(
            elementos.enunciado,
            pergunta.pergunta
        );


        /* ------------------------------------------
           GERAR ALTERNATIVAS
        ------------------------------------------ */

        if (elementos.alternativas) {

            elementos.alternativas.replaceChildren();

            pergunta.alternativas.forEach(
                (alternativa, indice) => {

                    const botao = criarAlternativa(
                        alternativa,
                        indice
                    );

                    elementos.alternativas.appendChild(
                        botao
                    );

                }
            );

        }

        atualizarProgresso();

    }


    /* ======================================================
       17. SELECIONAR ALTERNATIVA
    ====================================================== */

    function selecionarAlternativa(indice) {

        if (
            estado.finalizado ||
            estado.respondida
        ) {
            return;
        }

        const pergunta = estado.perguntas[
            estado.indiceAtual
        ];

        if (
            !pergunta ||
            !Number.isInteger(indice) ||
            indice < 0 ||
            indice >= pergunta.alternativas.length
        ) {
            return;
        }

        estado.respondida = true;

        const correta = indice === pergunta.resposta;

        if (correta) {

            estado.acertos++;

        } else {

            estado.erros++;

        }

        estado.respostas.push({

            numero: estado.indiceAtual + 1,

            pergunta: pergunta.pergunta,

            alternativaSelecionada:
                pergunta.alternativas[indice],

            alternativaCorreta:
                pergunta.alternativas[pergunta.resposta],

            indiceSelecionado: indice,

            indiceCorreto: pergunta.resposta,

            correta: correta,

            explicacao: pergunta.explicacao || ""

        });


        /* ------------------------------------------
           ATUALIZAR APARÊNCIA DAS ALTERNATIVAS
        ------------------------------------------ */

        const botoes = elementos.alternativas
            ? elementos.alternativas.querySelectorAll(
                ".quiz-alternativa"
            )
            : [];

        botoes.forEach((botao, posicao) => {

            botao.disabled = true;

            if (posicao === pergunta.resposta) {

                botao.classList.add("correta");

            }

            if (posicao === indice) {

                botao.classList.add("selecionada");

                botao.setAttribute(
                    "aria-pressed",
                    "true"
                );

                if (!correta) {

                    botao.classList.add("incorreta");

                }

            }

        });


        /* ------------------------------------------
           APRESENTAR EXPLICAÇÃO
        ------------------------------------------ */

        if (elementos.referencia) {

            const explicacao = pergunta.explicacao
                ? pergunta.explicacao
                : "Resposta registrada.";

            elementos.referencia.textContent = correta
                ? `Resposta correta! ${explicacao}`
                : `Resposta incorreta. A alternativa correta é ${LETRAS_ALTERNATIVAS[pergunta.resposta] || pergunta.resposta + 1}. ${explicacao}`;

        }


        /* ------------------------------------------
           ATUALIZAR PROGRESSO
        ------------------------------------------ */

        atualizarProgresso();


        /* ------------------------------------------
           CONFIGURAR BOTÃO DE AVANÇO

           CORREÇÃO:
           O botão precisa ter o atributo disabled
           removido depois que a resposta é registrada.
        ------------------------------------------ */

        if (elementos.proxima) {

            elementos.proxima.textContent =
                estado.indiceAtual === estado.perguntas.length - 1
                    ? "Ver resultado"
                    : "Próxima pergunta";

            elementos.proxima.disabled = false;

            definirVisibilidade(
                elementos.proxima,
                true
            );

        }

    }


    /* ======================================================
       18. AVANÇAR PERGUNTA
    ====================================================== */

    function proximaPergunta() {

        if (
            estado.finalizado ||
            !estado.respondida
        ) {
            return;
        }

        if (
            estado.indiceAtual >=
            estado.perguntas.length - 1
        ) {

            finalizarQuestionario();

            return;

        }

        estado.indiceAtual++;

        apresentarPergunta();

    }


    /* ======================================================
       19. CLASSIFICAR APROVEITAMENTO
    ====================================================== */

    function obterClassificacao(percentual) {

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
       20. FINALIZAR QUESTIONÁRIO
    ====================================================== */

    function finalizarQuestionario() {

        if (estado.finalizado) {
            return;
        }

        const total = estado.perguntas.length;

        if (
            total === 0 ||
            estado.respostas.length !== total
        ) {
            return;
        }

        estado.finalizado = true;

        estado.finalizadoEm = Date.now();

        const percentual = Math.round(
            (estado.acertos / total) * 100
        );

        const duracao = Math.max(
            0,
            Math.round(
                (estado.finalizadoEm - estado.iniciadoEm) / 1000
            )
        );

        const resultado = {

            livroId: estado.livroId,

            livro: estado.livroId,

            livroNome: obterNomeLivro(),

            nivel: estado.nivel,

            total: total,

            acertos: estado.acertos,

            erros: estado.erros,

            percentual: percentual,

            classificacao:
                obterClassificacao(percentual),

            duracao: duracao,

            respostas: estado.respostas.map(resposta => ({
                ...resposta
            })),

            data: new Date().toISOString()

        };


        /* ------------------------------------------
           REGISTRAR RESULTADO ANTES DO EVENTO
        ------------------------------------------ */

        estado.resultado = resultado;

        BIBLOS.ultimoResultado = resultado;


        /* ------------------------------------------
           ATUALIZAR INTERFACE
        ------------------------------------------ */

        definirVisibilidade(
            elementos.area,
            false
        );

        definirVisibilidade(
            elementos.resultado,
            true
        );

        definirVisibilidade(
            elementos.proxima,
            false
        );

        if (elementos.proxima) {
            elementos.proxima.disabled = true;
        }

        definirTexto(
            elementos.pontuacao,
            `${estado.acertos} de ${total} acertos — ${percentual}%`
        );

        definirTexto(
            elementos.mensagem,
            `${obterClassificacao(percentual)}! ${obterNomeLivro()} — ${NOMES_NIVEIS[estado.nivel]}.`
        );

        atualizarBarra(100);

        definirTexto(
            elementos.contador,
            `${total} de ${total} perguntas`
        );


        /* ------------------------------------------
           COMUNICAR AO SISTEMA DE PONTUAÇÃO
        ------------------------------------------ */

        document.dispatchEvent(
            new CustomEvent(EVENTO_FINALIZADO, {

                detail: resultado

            })
        );

    }


    /* ======================================================
       21. INICIAR QUESTIONÁRIO
    ====================================================== */

    function iniciarQuestionario(livroId, nivel) {

        if (!elementos) {

            if (!prepararInterface()) {
                return false;
            }

        }

        if (
            typeof livroId !== "string" ||
            livroId.trim() === ""
        ) {

            apresentarMensagemErro(
                "Não foi possível identificar o livro bíblico."
            );

            return false;

        }

        if (!NIVEIS_VALIDOS.includes(nivel)) {

            apresentarMensagemErro(
                "O nível selecionado não é válido."
            );

            return false;

        }

        const perguntas = BIBLOS.buscarQuestionario(
            livroId,
            nivel
        );

        if (
            !Array.isArray(perguntas) ||
            perguntas.length === 0
        ) {

            apresentarMensagemErro(
                `O questionário do nível ${NOMES_NIVEIS[nivel]} ainda não está disponível para este livro.`
            );

            return false;

        }


        /* ------------------------------------------
           REINICIALIZAR ESTADO DA TENTATIVA
        ------------------------------------------ */

        estado.livroId = livroId;

        estado.nivel = nivel;

        estado.perguntas = perguntas;

        estado.indiceAtual = 0;

        estado.respostas = [];

        estado.acertos = 0;

        estado.erros = 0;

        estado.respondida = false;

        estado.finalizado = false;

        estado.iniciadoEm = Date.now();

        estado.finalizadoEm = null;

        estado.resultado = null;


        /* ------------------------------------------
           PREPARAR APRESENTAÇÃO
        ------------------------------------------ */

        atualizarIdentificacao();

        definirVisibilidade(
            elementos.resultado,
            false
        );

        definirVisibilidade(
            elementos.area,
            true
        );

        if (elementos.mensagem) {

            elementos.mensagem.textContent = "";

        }

        atualizarBarra(0);

        apresentarPergunta();

        elementos.area.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
                ? "auto"
                : "smooth",

            block: "start"

        });

        return true;

    }


    /* ======================================================
       22. REINICIAR QUESTIONÁRIO
    ====================================================== */

    function reiniciarQuestionario() {

        if (
            !estado.livroId ||
            !estado.nivel
        ) {
            return false;
        }

        return iniciarQuestionario(
            estado.livroId,
            estado.nivel
        );

    }


    /* ======================================================
       23. SELEÇÃO DO NÍVEL
    ====================================================== */

    function selecionarNivel(nivel) {

        if (!NIVEIS_VALIDOS.includes(nivel)) {
            return;
        }

        document.querySelectorAll("[data-nivel]")
            .forEach(elemento => {

                const selecionado =
                    elemento.dataset.nivel === nivel;

                elemento.classList.toggle(
                    "selecionado",
                    selecionado
                );

                elemento.setAttribute(
                    "aria-pressed",
                    String(selecionado)
                );

            });

    }


    /* ======================================================
       24. IDENTIFICAR LIVRO ATUAL
    ====================================================== */

    function obterLivroDaPagina() {

        const parametros = new URLSearchParams(
            window.location.search
        );

        const livroId = parametros.get("livro");

        if (!livroId) {
            return null;
        }

        return livroId;

    }


    /* ======================================================
       25. EVENTOS DA INTERFACE
    ====================================================== */

    function registrarEventos() {

        if (!elementos || !elementos.area) {
            return;
        }


        /* ------------------------------------------
           SELEÇÃO DAS ALTERNATIVAS
        ------------------------------------------ */

        if (elementos.alternativas) {

            elementos.alternativas.addEventListener(
                "click",
                evento => {

                    const botao = evento.target.closest(
                        ".quiz-alternativa"
                    );

                    if (
                        !botao ||
                        !elementos.alternativas.contains(botao)
                    ) {
                        return;
                    }

                    evento.preventDefault();

                    const indice = Number(
                        botao.dataset.indice
                    );

                    selecionarAlternativa(indice);

                }
            );

        }


        /* ------------------------------------------
           AVANÇAR PARA A PRÓXIMA PERGUNTA
        ------------------------------------------ */

        if (elementos.proxima) {

            elementos.proxima.addEventListener(
                "click",
                evento => {

                    evento.preventDefault();

                    proximaPergunta();

                }
            );

        }


        /* ------------------------------------------
           REINICIAR QUESTIONÁRIO
        ------------------------------------------ */

        if (elementos.reiniciar) {

            elementos.reiniciar.addEventListener(
                "click",
                evento => {

                    evento.preventDefault();

                    reiniciarQuestionario();

                }
            );

        }


        /* ------------------------------------------
           SELEÇÃO DO NÍVEL E INÍCIO DO QUESTIONÁRIO

           Compatibilidade com:
           - .botao-quiz[data-nivel]
           - [data-iniciar-quiz][data-nivel]
        ------------------------------------------ */

        document.addEventListener(
            "click",
            evento => {

                const botao = evento.target.closest(
                    ".botao-quiz[data-nivel], [data-iniciar-quiz][data-nivel]"
                );

                if (!botao) {
                    return;
                }

                evento.preventDefault();

                const nivel = botao.dataset.nivel;

                const livroId = obterLivroDaPagina();


                if (!livroId) {

                    apresentarMensagemErro(
                        "Não foi possível identificar o livro bíblico."
                    );

                    return;

                }


                if (!NIVEIS_VALIDOS.includes(nivel)) {

                    apresentarMensagemErro(
                        "Selecione um nível válido para iniciar."
                    );

                    return;

                }


                selecionarNivel(nivel);

                iniciarQuestionario(
                    livroId,
                    nivel
                );

            }
        );

    }


    /* ======================================================
       26. SELEÇÃO VISUAL DOS NÍVEIS
    ====================================================== */

    function registrarSelecaoNiveis() {

        document.addEventListener(
            "click",
            evento => {

                const seletor = evento.target.closest(
                    "[data-nivel]"
                );

                if (!seletor) {
                    return;
                }

                const nivel = seletor.dataset.nivel;

                if (!NIVEIS_VALIDOS.includes(nivel)) {
                    return;
                }

                selecionarNivel(nivel);

            }
        );

    }


    /* ======================================================
       27. API PÚBLICA DO MOTOR
    ====================================================== */

    BIBLOS.motorQuiz = {

        iniciar: iniciarQuestionario,

        reiniciar: reiniciarQuestionario,

        selecionarAlternativa: selecionarAlternativa,

        proximaPergunta: proximaPergunta,

        finalizar: finalizarQuestionario,

        obterEstado: function () {

            return {

                livroId: estado.livroId,

                nivel: estado.nivel,

                indiceAtual: estado.indiceAtual,

                totalPerguntas: estado.perguntas.length,

                acertos: estado.acertos,

                erros: estado.erros,

                respondidas: estado.respostas.length,

                finalizado: estado.finalizado,

                resultado: estado.resultado

            };

        }

    };


    /* ======================================================
       28. INICIALIZAÇÃO DA INTERFACE
    ====================================================== */

    function inicializar() {

        if (!prepararInterface()) {

            /*
             * O motor também é carregado na página inicial.
             * A ausência da área de questionários nessa página
             * não representa um erro.
             */

            return;

        }

        registrarEventos();

    }


    /* ======================================================
       29. EXECUTAR
    ====================================================== */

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