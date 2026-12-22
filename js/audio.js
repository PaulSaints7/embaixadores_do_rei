/* =========================================
   VIRTUAL PIANO STUDIO
   MOTOR DE ÁUDIO
   Web Audio API
========================================= */

window.AudioPiano = (() => {

    "use strict";


    // =====================================
    // CONFIGURAÇÕES
    // =====================================

    let contextoAudio = null;

    let volumeGeral = null;

    const notasAtivas = new Map();

    let volumeMaster = 0.7;

    let audioInicializado = false;


    // =====================================
    // INICIALIZAR ÁUDIO
    // =====================================

    function inicializar() {

        if (audioInicializado) return;

        const AudioContext =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContext) {

            console.error(
                "Este navegador não suporta Web Audio API."
            );

            return;

        }

        contextoAudio = new AudioContext();

        volumeGeral = contextoAudio.createGain();

        volumeGeral.gain.value = volumeMaster;

        volumeGeral.connect(contextoAudio.destination);

        audioInicializado = true;

    }


    // =====================================
    // ATIVAR CONTEXTO DE ÁUDIO
    // =====================================

    async function ativarAudio() {

        inicializar();

        if (!contextoAudio) return;

        if (contextoAudio.state === "suspended") {

            await contextoAudio.resume();

        }

    }


    // =====================================
    // CONFIGURAÇÃO DOS TIMBRES
    // =====================================

    function configurarTimbre(frequencia, timbre) {

        const osciladores = [];

        switch (timbre) {

            // PIANO ACÚSTICO SINTETIZADO

            case "piano":

                osciladores.push({
                    tipo: "triangle",
                    frequencia: frequencia,
                    volume: 0.65
                });

                osciladores.push({
                    tipo: "sine",
                    frequencia: frequencia * 2,
                    volume: 0.20
                });

                osciladores.push({
                    tipo: "sine",
                    frequencia: frequencia * 3,
                    volume: 0.08
                });

                break;


            // PIANO ELÉTRICO

            case "eletrico":

                osciladores.push({
                    tipo: "sine",
                    frequencia: frequencia,
                    volume: 0.70
                });

                osciladores.push({
                    tipo: "triangle",
                    frequencia: frequencia * 2,
                    volume: 0.25
                });

                osciladores.push({
                    tipo: "sine",
                    frequencia: frequencia * 4,
                    volume: 0.05
                });

                break;


            // ÓRGÃO

            case "orgao":

                osciladores.push({
                    tipo: "sine",
                    frequencia: frequencia,
                    volume: 0.65
                });

                osciladores.push({
                    tipo: "sine",
                    frequencia: frequencia * 2,
                    volume: 0.30
                });

                osciladores.push({
                    tipo: "sine",
                    frequencia: frequencia * 3,
                    volume: 0.15
                });

                break;


            // SOM SUAVE

            case "senoidal":

                osciladores.push({
                    tipo: "sine",
                    frequencia: frequencia,
                    volume: 1
                });

                break;


            default:

                osciladores.push({
                    tipo: "triangle",
                    frequencia: frequencia,
                    volume: 1
                });

        }

        return osciladores;

    }


    // =====================================
    // CRIAR UMA NOTA
    // =====================================

    function criarNota(
        identificacao,
        frequencia,
        timbre,
        volume
    ) {

        const agora = contextoAudio.currentTime;

        const ganhoNota = contextoAudio.createGain();

        const filtro = contextoAudio.createBiquadFilter();

        filtro.type = "lowpass";

        filtro.frequency.value = 9000;

        filtro.Q.value = 0.7;

        ganhoNota.gain.setValueAtTime(0, agora);

        ganhoNota.gain.linearRampToValueAtTime(
            1,
            agora + 0.015
        );

        const nivelVolume = Math.max(
            0,
            Math.min(1, volume)
        );

        ganhoNota.connect(filtro);

        filtro.connect(volumeGeral);

        const configuracao = configurarTimbre(
            frequencia,
            timbre
        );

        const osciladores = [];

        configuracao.forEach(config => {

            const oscilador = contextoAudio.createOscillator();

            const ganhoOscilador = contextoAudio.createGain();

            oscilador.type = config.tipo;

            oscilador.frequency.value = config.frequencia;

            ganhoOscilador.gain.value =
                config.volume * nivelVolume;

            oscilador.connect(ganhoOscilador);

            ganhoOscilador.connect(ganhoNota);

            oscilador.start(agora);

            osciladores.push({
                oscilador,
                ganhoOscilador
            });

        });


        // Características do instrumento

        if (timbre === "piano") {

            filtro.frequency.value = Math.min(
                9000,
                frequencia * 12
            );

        }

        if (timbre === "eletrico") {

            filtro.frequency.value = 6500;

        }

        if (timbre === "orgao") {

            filtro.frequency.value = 10000;

        }


        return {

            identificacao,

            ganhoNota,

            filtro,

            osciladores,

            volume: nivelVolume,

            timbre,

            frequencia,

            liberando: false

        };

    }


    // =====================================
    // TOCAR NOTA
    // =====================================

    async function tocar(
        identificacao,
        frequencia,
        timbre = "piano",
        volume = volumeMaster
    ) {

        await ativarAudio();

        if (!contextoAudio) return;

        // Evitar duplicação da mesma nota

        if (notasAtivas.has(identificacao)) {

            return;

        }

        const nota = criarNota(
            identificacao,
            frequencia,
            timbre,
            volume
        );

        notasAtivas.set(
            identificacao,
            nota
        );

    }


    // =====================================
    // PARAR NOTA
    // =====================================

    function parar(identificacao) {

        if (!contextoAudio) return;

        const nota = notasAtivas.get(identificacao);

        if (!nota || nota.liberando) return;

        nota.liberando = true;

        const agora = contextoAudio.currentTime;

        const duracao = nota.timbre === "orgao"
            ? 0.12
            : 0.45;

        const ganho = nota.ganhoNota.gain;

        ganho.cancelScheduledValues(agora);

        ganho.setValueAtTime(
            ganho.value,
            agora
        );

        ganho.linearRampToValueAtTime(
            0,
            agora + duracao
        );

        nota.osciladores.forEach(item => {

            item.oscilador.stop(
                agora + duracao + 0.03
            );

        });


        setTimeout(() => {

            nota.ganhoNota.disconnect();

            nota.filtro.disconnect();

            nota.osciladores.forEach(item => {

                item.oscilador.disconnect();

                item.ganhoOscilador.disconnect();

            });

            notasAtivas.delete(identificacao);

        }, (duracao + 0.1) * 1000);

    }


    // =====================================
    // CONTROLE DE VOLUME GERAL
    // =====================================

    function alterarVolume(valor) {

        volumeMaster = Math.max(
            0,
            Math.min(1, valor)
        );

        if (volumeGeral && contextoAudio) {

            volumeGeral.gain.setTargetAtTime(
                volumeMaster,
                contextoAudio.currentTime,
                0.02
            );

        }

    }


    // =====================================
    // PARAR TODAS AS NOTAS
    // =====================================

    function pararTodas() {

        const identificacoes = [
            ...notasAtivas.keys()
        ];

        identificacoes.forEach(identificacao => {

            parar(identificacao);

        });

    }


    // =====================================
    // INFORMAÇÕES DO ÁUDIO
    // =====================================

    function obterEstado() {

        return {

            inicializado: audioInicializado,

            estado: contextoAudio
                ? contextoAudio.state
                : "não inicializado",

            volume: volumeMaster,

            notasAtivas: notasAtivas.size

        };

    }


    // =====================================
    // INTERFACE PÚBLICA
    // =====================================

    return {

        inicializar,

        ativarAudio,

        tocar,

        parar,

        pararTodas,

        alterarVolume,

        obterEstado

    };

})();
