/* =========================================
   VIRTUAL PIANO STUDIO
   SISTEMA DE GRAVAÇÃO MUSICAL
========================================= */

window.GravacaoPiano = (() => {

    "use strict";


    // =====================================
    // ELEMENTOS
    // =====================================

    const btnGravar = document.getElementById("btn-gravar");
    const btnParar = document.getElementById("btn-parar");
    const btnReproduzir = document.getElementById("btn-reproduzir");
    const btnLimpar = document.getElementById("btn-limpar");

    const statusGravacao = document.getElementById("status-gravacao");


    // =====================================
    // ESTADO DO SISTEMA
    // =====================================

    let gravando = false;
    let reproduzindo = false;

    let inicioGravacao = 0;

    let eventos = [];

    let notasEmExecucao = new Map();

    let temporizadores = [];

    let inicioReproducao = 0;


    // =====================================
    // ATUALIZAR INTERFACE
    // =====================================

    function atualizarInterface() {

        if (btnGravar) {
            btnGravar.disabled = gravando || reproduzindo;
        }

        if (btnParar) {
            btnParar.disabled = !gravando && !reproduzindo;
        }

        if (btnReproduzir) {
            btnReproduzir.disabled =
                eventos.length === 0 || gravando || reproduzindo;
        }

        if (btnLimpar) {
            btnLimpar.disabled =
                eventos.length === 0 || gravando || reproduzindo;
        }

        if (statusGravacao) {

            if (gravando) {

                statusGravacao.textContent = "● Gravando";

                statusGravacao.style.color = "#E46D6D";

            } else if (reproduzindo) {

                statusGravacao.textContent = "▶ Reproduzindo";

                statusGravacao.style.color = "#55C98A";

            } else if (eventos.length > 0) {

                statusGravacao.textContent =
                    `${eventos.length} eventos registrados`;

                statusGravacao.style.color = "#E0C98F";

            } else {

                statusGravacao.textContent = "Aguardando";

                statusGravacao.style.color = "#A8B3BF";

            }

        }

    }


    // =====================================
    // INICIAR GRAVAÇÃO
    // =====================================

    function iniciarGravacao() {

        if (gravando || reproduzindo) return;

        eventos = [];

        notasEmExecucao.clear();

        inicioGravacao = performance.now();

        gravando = true;

        atualizarInterface();

        console.log("Gravação iniciada.");

    }


    // =====================================
    // REGISTRAR INÍCIO DE UMA NOTA
    // =====================================

    function registrarNotaInicio(dados) {

        if (!gravando) return;

        const instante = performance.now();

        const evento = {

            tipo: "inicio",

            nota: dados.nota,

            frequencia: dados.frequencia,

            timbre: dados.timbre,

            volume: dados.volume,

            tempo: instante - inicioGravacao,

            duracao: 0

        };

        eventos.push(evento);

        notasEmExecucao.set(
            dados.nota,
            evento
        );

    }


    // =====================================
    // REGISTRAR FIM DE UMA NOTA
    // =====================================

    function registrarNotaFim(identificacao) {

        if (!gravando) return;

        const evento = notasEmExecucao.get(identificacao);

        if (!evento) return;

        evento.duracao =
            performance.now() -
            inicioGravacao -
            evento.tempo;

        notasEmExecucao.delete(identificacao);

    }


    // =====================================
    // FINALIZAR GRAVAÇÃO
    // =====================================

    function pararGravacao() {

        if (!gravando) return;

        const instanteFinal = performance.now();

        notasEmExecucao.forEach(evento => {

            evento.duracao =
                instanteFinal -
                inicioGravacao -
                evento.tempo;

        });

        notasEmExecucao.clear();

        gravando = false;

        atualizarInterface();

        console.log(
            "Gravação finalizada:",
            eventos
        );

    }


    // =====================================
    // LIMPAR GRAVAÇÃO
    // =====================================

    function limparGravacao() {

        if (gravando || reproduzindo) return;

        eventos = [];

        notasEmExecucao.clear();

        atualizarInterface();

        console.log("Gravação apagada.");

    }


    // =====================================
    // AGENDAR UMA AÇÃO
    // =====================================

    function agendar(callback, tempo) {

        const temporizador = setTimeout(
            callback,
            Math.max(0, tempo)
        );

        temporizadores.push(temporizador);

    }


    // =====================================
    // CANCELAR TEMPORIZADORES
    // =====================================

    function cancelarTemporizadores() {

        temporizadores.forEach(id => {

            clearTimeout(id);

        });

        temporizadores = [];

    }


    // =====================================
    // REPRODUZIR MELODIA
    // =====================================

    async function reproduzirGravacao() {

        if (
            eventos.length === 0 ||
            gravando ||
            reproduzindo
        ) {
            return;
        }

        if (!window.AudioPiano) {

            console.error("Motor de áudio não encontrado.");

            return;

        }

        reproduzindo = true;

        atualizarInterface();

        await window.AudioPiano.ativarAudio();

        const copiaEventos = [...eventos];

        const inicio = performance.now();

        inicioReproducao = inicio;

        copiaEventos.forEach(evento => {

            // Início da nota

            agendar(() => {

                if (!reproduzindo) return;

                window.AudioPiano.tocar(
                    evento.nota,
                    evento.frequencia,
                    evento.timbre,
                    evento.volume
                );

                if (window.PianoVirtual) {

                    const tecla = window.PianoVirtual
                        .getTeclas()
                        .find(item =>
                            item.elemento.dataset.nota === evento.nota
                        );

                    if (tecla) {

                        tecla.elemento.classList.add("ativa");

                    }

                }

            }, evento.tempo);


            // Final da nota

            agendar(() => {

                if (!reproduzindo) return;

                window.AudioPiano.parar(
                    evento.nota
                );

                if (window.PianoVirtual) {

                    const tecla = window.PianoVirtual
                        .getTeclas()
                        .find(item =>
                            item.elemento.dataset.nota === evento.nota
                        );

                    if (tecla) {

                        tecla.elemento.classList.remove("ativa");

                    }

                }

            }, evento.tempo + Math.max(50, evento.duracao));

        });


        // Finalização automática

        const ultimoEvento = copiaEventos.reduce(
            (maior, evento) => {

                return Math.max(
                    maior,
                    evento.tempo + Math.max(50, evento.duracao)
                );

            },
            0
        );

        agendar(() => {

            finalizarReproducao();

        }, ultimoEvento + 500);

    }


    // =====================================
    // FINALIZAR REPRODUÇÃO
    // =====================================

    function finalizarReproducao() {

        cancelarTemporizadores();

        reproduzindo = false;

        if (window.AudioPiano) {

            window.AudioPiano.pararTodas();

        }

        if (window.PianoVirtual) {

            window.PianoVirtual.liberarTodasTeclas();

        }

        atualizarInterface();

    }


    // =====================================
    // PARAR SISTEMA
    // =====================================

    function pararTudo() {

        if (gravando) {

            pararGravacao();

        }

        if (reproduzindo) {

            finalizarReproducao();

        }

    }


    // =====================================
    // CONECTAR BOTÕES
    // =====================================

    if (btnGravar) {

        btnGravar.addEventListener(
            "click",
            iniciarGravacao
        );

    }

    if (btnParar) {

        btnParar.addEventListener(
            "click",
            pararTudo
        );

    }

    if (btnReproduzir) {

        btnReproduzir.addEventListener(
            "click",
            reproduzirGravacao
        );

    }

    if (btnLimpar) {

        btnLimpar.addEventListener(
            "click",
            limparGravacao
        );

    }


    // =====================================
    // INTERFACE PÚBLICA
    // =====================================

    atualizarInterface();

    return {

        iniciarGravacao,

        pararGravacao,

        registrarNotaInicio,

        registrarNotaFim,

        reproduzirGravacao,

        limparGravacao,

        pararTudo,

        obterGravacao() {

            return [...eventos];

        },

        estaGravando() {

            return gravando;

        },

        estaReproduzindo() {

            return reproduzindo;

        }

    };

})();
