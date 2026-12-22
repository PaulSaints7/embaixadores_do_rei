/* =========================================
   VIRTUAL PIANO STUDIO
   MOTOR DO TECLADO VIRTUAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // CONFIGURAÇÕES
    // =====================================

    const teclado = document.getElementById("teclado-piano");

    const notaAtual = document.getElementById("nota-atual");
    const displayNota = document.getElementById("display-nota");
    const displayFrequencia = document.getElementById("display-frequencia");

    const seletorTimbre = document.getElementById("seletor-timbre");
    const seletorOitava = document.getElementById("seletor-oitava");

    const controleVolume = document.getElementById("controle-volume");
    const valorVolume = document.getElementById("valor-volume");

    const mostrarNotas = document.getElementById("mostrar-notas");

    const btnModoPiano = document.getElementById("btn-modo-piano");

    const areaInstrumento = document.querySelector(".area-instrumento");


    if (!teclado) {
        console.error("Teclado do piano não encontrado.");
        return;
    }


    // =====================================
    // NOTAS MUSICAIS
    // =====================================

    const notas = [
        { nome: "Dó", simbolo: "C", preta: false },
        { nome: "Dó#", simbolo: "C#", preta: true },
        { nome: "Ré", simbolo: "D", preta: false },
        { nome: "Ré#", simbolo: "D#", preta: true },
        { nome: "Mi", simbolo: "E", preta: false },
        { nome: "Fá", simbolo: "F", preta: false },
        { nome: "Fá#", simbolo: "F#", preta: true },
        { nome: "Sol", simbolo: "G", preta: false },
        { nome: "Sol#", simbolo: "G#", preta: true },
        { nome: "Lá", simbolo: "A", preta: false },
        { nome: "Lá#", simbolo: "A#", preta: true },
        { nome: "Si", simbolo: "B", preta: false }
    ];


    // =====================================
    // CONFIGURAÇÃO DAS OITAVAS
    // =====================================

    const oitavaInicial = 3;

    const totalOitavas = 3;

    const totalNotas = totalOitavas * 12;

    let teclasCriadas = [];

    let teclasPressionadas = new Set();

    let teclasFisicasPressionadas = new Set();


    // =====================================
    // FREQUÊNCIA DAS NOTAS
    // =====================================

    function calcularFrequencia(midi) {

        return 440 * Math.pow(2, (midi - 69) / 12);

    }


    // =====================================
    // LARGURA DAS TECLAS
    // =====================================

    function obterLarguraTecla(nomeVariavel) {

        const valor = getComputedStyle(document.documentElement)
            .getPropertyValue(nomeVariavel);

        return parseFloat(valor);

    }


    // =====================================
    // CRIAR TECLA
    // =====================================

    function criarTecla(indice, nota, midi, oitava) {

        const tecla = document.createElement("button");

        const identificacao = `${nota.simbolo}${oitava}`;

        tecla.type = "button";

        tecla.className = nota.preta
            ? "tecla-preta"
            : "tecla-branca";

        tecla.dataset.nota = identificacao;
        tecla.dataset.simbolo = nota.simbolo;
        tecla.dataset.oitava = oitava;
        tecla.dataset.midi = midi;
        tecla.dataset.frequencia = calcularFrequencia(midi);

        tecla.setAttribute(
            "aria-label",
            `${nota.nome}, oitava ${oitava}`
        );

        tecla.title = `${nota.nome} ${oitava}`;


        // Identificação visual

        const legenda = document.createElement("span");

        legenda.textContent = mostrarNotas?.value === "nao"
            ? ""
            : nota.simbolo;

        tecla.appendChild(legenda);


        // Posicionamento das teclas pretas

        if (nota.preta) {

            const teclasBrancasAnteriores = teclasCriadas
                .filter(item => !item.preta).length;

            const larguraBranca = obterLarguraTecla(
                "--largura-tecla-branca"
            );

            const larguraPreta = obterLarguraTecla(
                "--largura-tecla-preta"
            );

            tecla.style.left =
                `${teclasBrancasAnteriores * larguraBranca -
                larguraPreta / 2}px`;

        }


        // Interação com mouse e toque

        tecla.addEventListener("pointerdown", evento => {

            evento.preventDefault();

            tocarTecla(tecla);

        });

        tecla.addEventListener("pointerup", () => {

            liberarTecla(tecla);

        });

        tecla.addEventListener("pointerleave", () => {

            liberarTecla(tecla);

        });

        tecla.addEventListener("pointercancel", () => {

            liberarTecla(tecla);

        });

        return tecla;

    }


    // =====================================
    // CONSTRUIR O TECLADO
    // =====================================

    function construirTeclado() {

        teclado.innerHTML = "";

        teclasCriadas = [];

        const fragmento = document.createDocumentFragment();

        for (let i = 0; i < totalNotas; i++) {

            const indiceNota = i % 12;

            const nota = notas[indiceNota];

            const oitava = oitavaInicial + Math.floor(i / 12);

            const midi = 48 + i;

            const tecla = criarTecla(
                i,
                nota,
                midi,
                oitava
            );

            teclasCriadas.push({

                elemento: tecla,

                nota: nota.simbolo,

                oitava: oitava,

                midi: midi,

                preta: nota.preta

            });

            fragmento.appendChild(tecla);

        }

        teclado.appendChild(fragmento);

        atualizarVisualizacaoNotas();

    }


    // =====================================
    // TOCAR UMA TECLA
    // =====================================

    function tocarTecla(tecla) {

        if (!tecla || teclasPressionadas.has(tecla)) {
            return;
        }

        teclasPressionadas.add(tecla);

        tecla.classList.add("ativa");

        const frequencia = Number(tecla.dataset.frequencia);

        const identificacao = tecla.dataset.nota;

        const timbre = seletorTimbre?.value || "piano";

        const volume = controleVolume
            ? Number(controleVolume.value) / 100
            : 0.7;


        // Atualizar visor

        const frequenciaFormatada = frequencia.toFixed(2);

        if (notaAtual) {
            notaAtual.textContent = identificacao;
        }

        if (displayNota) {
            displayNota.textContent = identificacao;
        }

        if (displayFrequencia) {
            displayFrequencia.textContent =
                `${frequenciaFormatada} Hz`;
        }


        // Motor de áudio

        if (window.AudioPiano) {

            window.AudioPiano.tocar(
                identificacao,
                frequencia,
                timbre,
                volume
            );

        }

    }


    // =====================================
    // LIBERAR UMA TECLA
    // =====================================

    function liberarTecla(tecla) {

        if (!tecla || !teclasPressionadas.has(tecla)) {
            return;
        }

        teclasPressionadas.delete(tecla);

        tecla.classList.remove("ativa");

        if (window.AudioPiano) {

            window.AudioPiano.parar(tecla.dataset.nota);

        }

    }


    // =====================================
    // MAPEAMENTO DO TECLADO FÍSICO
    // =====================================

    const mapaTeclado = [

        "a", "w", "s", "e",
        "d", "f", "t", "g",
        "y", "h", "u", "j"

    ];


    const teclasFisicas = new Map();


    function pressionarTeclaFisica(evento) {

        if (evento.repeat) return;

        if (
            evento.target.tagName === "INPUT" ||
            evento.target.tagName === "SELECT" ||
            evento.target.tagName === "TEXTAREA" ||
            evento.target.isContentEditable
        ) {
            return;
        }

        const teclaFisica = evento.key.toLowerCase();

        const indice = mapaTeclado.indexOf(teclaFisica);

        if (indice === -1) return;

        evento.preventDefault();

        if (teclasFisicasPressionadas.has(teclaFisica)) {
            return;
        }

        const tecla = teclasCriadas[indice];

        if (!tecla) return;

        teclasFisicasPressionadas.add(teclaFisica);

        teclasFisicas.set(
            teclaFisica,
            tecla.elemento
        );

        tocarTecla(tecla.elemento);

    }


    function soltarTeclaFisica(evento) {

        const teclaFisica = evento.key.toLowerCase();

        if (!teclasFisicasPressionadas.has(teclaFisica)) {
            return;
        }

        const tecla = teclasFisicas.get(teclaFisica);

        if (tecla) {
            liberarTecla(tecla);
        }

        teclasFisicasPressionadas.delete(teclaFisica);

        teclasFisicas.delete(teclaFisica);

    }


    document.addEventListener(
        "keydown",
        pressionarTeclaFisica
    );

    document.addEventListener(
        "keyup",
        soltarTeclaFisica
    );


    // =====================================
    // CONTROLE DE VOLUME
    // =====================================

    if (controleVolume && valorVolume) {

        controleVolume.addEventListener("input", () => {

            valorVolume.textContent =
                `${controleVolume.value}%`;

        });

    }


    // =====================================
    // IDENTIFICAÇÃO DAS NOTAS
    // =====================================

    function atualizarVisualizacaoNotas() {

        if (!mostrarNotas) return;

        const exibir = mostrarNotas.value === "sim";

        teclasCriadas.forEach(item => {

            const legenda = item.elemento.querySelector("span");

            if (legenda) {

                legenda.textContent = exibir
                    ? item.nota
                    : "";

            }

        });

    }


    if (mostrarNotas) {

        mostrarNotas.addEventListener(
            "change",
            atualizarVisualizacaoNotas
        );

    }


    // =====================================
    // LIBERAR TODAS AS TECLAS
    // =====================================

    function liberarTodasTeclas() {

        teclasCriadas.forEach(item => {

            liberarTecla(item.elemento);

        });

        teclasFisicasPressionadas.clear();

        teclasFisicas.clear();

    }


    // =====================================
    // CONTROLE DE OITAVA
    // =====================================

    if (seletorOitava) {

        seletorOitava.addEventListener("change", () => {

            liberarTodasTeclas();

            const deslocamento = Number(seletorOitava.value);

            teclasCriadas.forEach(item => {

                const novoMidi = item.midi + deslocamento * 12;

                item.elemento.dataset.midi = novoMidi;

                item.elemento.dataset.frequencia =
                    calcularFrequencia(novoMidi);

                const novaOitava =
                    Math.floor(novoMidi / 12) - 1;

                item.elemento.dataset.oitava = novaOitava;

                item.elemento.dataset.nota =
                    `${item.nota}${novaOitava}`;

                item.elemento.title =
                    `${item.nota} ${novaOitava}`;

                item.elemento.setAttribute(
                    "aria-label",
                    `${item.nota}, oitava ${novaOitava}`
                );

            });

        });

    }


    window.addEventListener("blur", liberarTodasTeclas);


    // =====================================
    // MODO PIANO — TELA INTEIRA
    // =====================================

    function atualizarBotaoModoPiano() {

        const ativo = document.body.classList.contains("modo-piano");

        if (!btnModoPiano) return;

        btnModoPiano.textContent = ativo ? "×" : "⛶";

        btnModoPiano.setAttribute(
            "aria-label",
            ativo ? "Sair da tela inteira" : "Expandir piano"
        );

        btnModoPiano.setAttribute(
            "aria-pressed",
            ativo ? "true" : "false"
        );

        btnModoPiano.title = ativo
            ? "Voltar à página normal"
            : "Expandir piano";

    }


    async function ativarModoPiano() {

        document.body.classList.add("modo-piano");

        atualizarBotaoModoPiano();

        /*
           O modo visual funciona mesmo quando
           o navegador não oferece tela cheia.
        */

        if (areaInstrumento && areaInstrumento.requestFullscreen) {

            try {

                await areaInstrumento.requestFullscreen();

            } catch (erro) {

                console.log(
                    "Tela cheia nativa indisponível. Modo imersivo mantido."
                );

            }

        }

    }


    async function desativarModoPiano() {

        document.body.classList.remove("modo-piano");

        atualizarBotaoModoPiano();

        if (document.fullscreenElement) {

            try {

                await document.exitFullscreen();

            } catch (erro) {

                console.log(
                    "Não foi possível sair da tela cheia nativa."
                );

            }

        }

    }


    if (btnModoPiano) {

        btnModoPiano.addEventListener("click", () => {

            const ativo = document.body.classList.contains("modo-piano");

            if (ativo) {

                desativarModoPiano();

            } else {

                ativarModoPiano();

            }

        });

    }


    // Detectar saída da tela cheia pelo navegador

    document.addEventListener("fullscreenchange", () => {

        if (!document.fullscreenElement) {

            document.body.classList.remove("modo-piano");

            atualizarBotaoModoPiano();

        }

    });


    // =====================================
    // INICIALIZAÇÃO
    // =====================================

    construirTeclado();

    atualizarBotaoModoPiano();


    // =====================================
    // DISPONIBILIZAR PARA OUTROS MÓDULOS
    // =====================================

    window.PianoVirtual = {

        tocarTecla,

        liberarTecla,

        liberarTodasTeclas,

        construirTeclado,

        calcularFrequencia,

        getTeclas() {
            return teclasCriadas;
        }

    };


    console.log(
        "Virtual Piano Studio: teclado criado com sucesso!"
    );

});