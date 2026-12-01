"use strict";

// ======================================================
// FORMAÇÃO DE CONSELHEIROS
// SISTEMA DE SONORIZAÇÃO DA APRESENTAÇÃO
// ======================================================

document.addEventListener("DOMContentLoaded", function () {

    // ==================================================
    // CONFIGURAÇÃO DAS FAIXAS
    // ==================================================

    const faixas = [

        {
            nome: "Abertura",
            arquivo: "midia/audios/hino_er.mpeg",
            inicio: 0,
            fim: 0
        },

        {
            nome: "Identidade",
            arquivo: "midia/audios/abertura/02_identidade_documentary.mp3",
            inicio: 1,
            fim: 2
        },

        {
            nome: "Missão",
            arquivo: "midia/audios/abertura/03_missao_inspirational.mp3",
            inicio: 3,
            fim: 7
        },

        {
            nome: "Encerramento",
            arquivo: "midia/audios/abertura/04_encerramento_epic.mp3",
            inicio: 8,
            fim: 9
        }

    ];


    // ==================================================
    // ELEMENTOS DA SONORIZAÇÃO
    // ==================================================

    const apresentacao =
        document.getElementById("apresentacao");

    const controles =
        document.querySelector(".controles");

    if (!apresentacao || !controles) {

        console.error(
            "Não foi possível localizar a área da apresentação."
        );

        return;
    }


    // ==================================================
    // CRIAR ELEMENTO DE ÁUDIO
    // ==================================================

    const audio = new Audio();

    audio.preload = "auto";
    audio.volume = 0.35;
    audio.loop = true;


    // ==================================================
    // ESTADO DO SISTEMA
    // ==================================================

    let faixaAtual = -1;

    let reproduzindo = false;

    let silenciado = false;

    let volumeAnterior = 0.35;

    let transicao = null;


    // ==================================================
    // CRIAR PAINEL DE CONTROLE
    // ==================================================

    const painel = document.createElement("div");

    painel.id = "painel-sonorizacao";

    painel.className = "painel-sonorizacao";

    painel.innerHTML = `

        <div class="audio-identificacao">

            <span class="audio-indicador"></span>

            <span id="nome-faixa">
                Sonorização desligada
            </span>

        </div>

        <div class="audio-controles">

            <button
                type="button"
                id="btn-audio"
                aria-label="Iniciar sonorização"
            >
                ▶ INICIAR SOM
            </button>

            <button
                type="button"
                id="btn-mudo"
                aria-label="Silenciar áudio"
            >
                🔊
            </button>

            <label for="volume-audio">
                VOLUME
            </label>

            <input
                type="range"
                id="volume-audio"
                min="0"
                max="100"
                value="35"
                aria-label="Controle de volume"
            >

        </div>

    `;

    apresentacao.appendChild(painel);


    // ==================================================
    // ELEMENTOS DOS CONTROLES
    // ==================================================

    const botaoAudio =
        document.getElementById("btn-audio");

    const botaoMudo =
        document.getElementById("btn-mudo");

    const controleVolume =
        document.getElementById("volume-audio");

    const nomeFaixa =
        document.getElementById("nome-faixa");


    // ==================================================
    // LOCALIZAR FAIXA PELO SLIDE
    // ==================================================

    function localizarFaixa(indiceSlide) {

        return faixas.findIndex(function (faixa) {

            return (
                indiceSlide >= faixa.inicio &&
                indiceSlide <= faixa.fim
            );

        });

    }


    // ==================================================
    // ATUALIZAR IDENTIFICAÇÃO
    // ==================================================

    function atualizarIdentificacao() {

        if (faixaAtual < 0) {

            nomeFaixa.textContent =
                "Sonorização desligada";

            return;
        }

        nomeFaixa.textContent =
            "Trilha: " + faixas[faixaAtual].nome;

    }


    // ==================================================
    // ATUALIZAR BOTÃO DE REPRODUÇÃO
    // ==================================================

    function atualizarBotao() {

        if (reproduzindo) {

            botaoAudio.textContent = "❚❚ PAUSAR SOM";

            botaoAudio.setAttribute(
                "aria-label",
                "Pausar sonorização"
            );

        } else {

            botaoAudio.textContent = "▶ INICIAR SOM";

            botaoAudio.setAttribute(
                "aria-label",
                "Iniciar sonorização"
            );

        }

    }


    // ==================================================
    // TRANSIÇÃO DE VOLUME
    // ==================================================

    function alterarVolume(destino, duracao, concluir) {

        if (transicao) {

            clearInterval(transicao);

            transicao = null;

        }

        const volumeInicial = audio.volume;

        const diferenca = destino - volumeInicial;

        const passos = 20;

        const intervalo = duracao / passos;

        let passoAtual = 0;


        transicao = setInterval(function () {

            passoAtual++;

            const progresso = passoAtual / passos;

            audio.volume =
                volumeInicial + (diferenca * progresso);

            if (passoAtual >= passos) {

                clearInterval(transicao);

                transicao = null;

                audio.volume = destino;

                if (concluir) {
                    concluir();
                }

            }

        }, intervalo);

    }


    // ==================================================
    // TROCAR FAIXA MUSICAL
    // ==================================================

    function trocarFaixa(novaFaixa) {

        if (
            novaFaixa < 0 ||
            novaFaixa >= faixas.length
        ) {
            return;
        }

        if (novaFaixa === faixaAtual) {
            return;
        }

        const estavaTocando = reproduzindo;

        const novaMusica = faixas[novaFaixa];

        // Cancela transições anteriores
        if (transicao) {

            clearInterval(transicao);

            transicao = null;

        }

        // Atualiza a faixa selecionada
        faixaAtual = novaFaixa;

        atualizarIdentificacao();


        // Se o áudio estiver pausado,
        // apenas prepara a próxima música.

        if (!estavaTocando) {

            audio.pause();

            audio.src = novaMusica.arquivo;

            audio.load();

            audio.volume = silenciado ? 0 : audio.volume;

            return;
        }


        // Diminui o volume antes da troca
        alterarVolume(0, 900, function () {

            audio.pause();

            audio.src = novaMusica.arquivo;

            audio.load();

            audio.volume = 0;

            audio.play()

                .then(function () {

                    reproduzindo = true;

                    atualizarBotao();

                    if (!silenciado) {

                        alterarVolume(volumeAnterior, 1400);

                    }

                })

                .catch(function (erro) {

                    console.error(
                        "Erro ao iniciar a nova faixa:",
                        erro
                    );

                    reproduzindo = false;

                    atualizarBotao();

                });

        });

    }


    // ==================================================
    // INICIAR REPRODUÇÃO
    // ==================================================

    async function iniciarSom() {

        if (faixaAtual === -1) {

            const indiceSlide =
                window.NavegacaoSlidesER
                    ? window.NavegacaoSlidesER.obterSlideAtual()
                    : 0;

            const indiceFaixa =
                localizarFaixa(indiceSlide);

            trocarFaixa(
                indiceFaixa >= 0 ? indiceFaixa : 0
            );

        }

        try {

            if (audio.src === "") {

                audio.src = faixas[faixaAtual].arquivo;

            }

            audio.volume = silenciado ? 0 : volumeAnterior;

            await audio.play();

            reproduzindo = true;

            atualizarBotao();

        } catch (erro) {

            console.error(
                "Não foi possível iniciar a sonorização:",
                erro
            );

            reproduzindo = false;

            atualizarBotao();

            alert(
                "Não foi possível reproduzir a música. " +
                "Verifique se o arquivo MP3 está na pasta correta."
            );

        }

    }


    // ==================================================
    // PAUSAR REPRODUÇÃO
    // ==================================================

    function pausarSom() {

        audio.pause();

        reproduzindo = false;

        atualizarBotao();

    }


    // ==================================================
    // BOTÃO INICIAR / PAUSAR
    // ==================================================

    botaoAudio.addEventListener("click", function () {

        if (reproduzindo) {

            pausarSom();

        } else {

            iniciarSom();

        }

    });


    // ==================================================
    // CONTROLE DE VOLUME
    // ==================================================

    controleVolume.addEventListener("input", function () {

        const valor = Number(controleVolume.value) / 100;

        volumeAnterior = valor;

        if (!silenciado) {

            audio.volume = valor;

        }

    });


    // ==================================================
    // BOTÃO SILENCIAR
    // ==================================================

    botaoMudo.addEventListener("click", function () {

        silenciado = !silenciado;

        if (silenciado) {

            audio.volume = 0;

            botaoMudo.textContent = "🔇";

            botaoMudo.setAttribute(
                "aria-label",
                "Ativar som"
            );

        } else {

            audio.volume = volumeAnterior;

            botaoMudo.textContent = "🔊";

            botaoMudo.setAttribute(
                "aria-label",
                "Silenciar áudio"
            );

        }

    });


    // ==================================================
    // SINCRONIZAÇÃO COM OS SLIDES
    // ==================================================

    document.addEventListener(
        "er:slidechange",
        function (evento) {

            const indiceSlide = evento.detail.indice;

            const novaFaixa =
                localizarFaixa(indiceSlide);

            if (novaFaixa >= 0) {

                trocarFaixa(novaFaixa);

            }

        }
    );


    // ==================================================
    // INICIALIZAÇÃO
    // ==================================================

    atualizarBotao();

    atualizarIdentificacao();

    console.log(
        "Sistema de sonorização dos Embaixadores do Rei inicializado!"
    );

});