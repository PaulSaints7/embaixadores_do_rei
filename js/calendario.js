/* =========================================================
   CENTRAL DA EMBAIXADA
   CALENDÁRIO MENSAL
   Arquivo: js/calendario.js
   ========================================================= */

const CalendarioER = (() => {

    "use strict";

    /* =====================================================
       ELEMENTOS
       ===================================================== */

    let elementoMesAno;
    let elementoGrade;
    let elementoAno;
    let elementoBotaoAnterior;
    let elementoBotaoProximo;
    let elementoBotaoHoje;

    let dataVisualizada = new Date();
    let dataSelecionada = obterDataISO(new Date());


    /* =====================================================
       NOMES DOS MESES
       ===================================================== */

    const meses = [
        "Janeiro",
        "Fevereiro",
        "Março",
        "Abril",
        "Maio",
        "Junho",
        "Julho",
        "Agosto",
        "Setembro",
        "Outubro",
        "Novembro",
        "Dezembro"
    ];


    /* =====================================================
       DIAS DA SEMANA
       ===================================================== */

    const diasSemana = [
        "Segunda",
        "Terça",
        "Quarta",
        "Quinta",
        "Sexta",
        "Sábado",
        "Domingo"
    ];


    /* =====================================================
       DATA ISO LOCAL
       ===================================================== */

    function obterDataISO(data) {

        const ano = data.getFullYear();
        const mes = String(data.getMonth() + 1).padStart(2, "0");
        const dia = String(data.getDate()).padStart(2, "0");

        return `${ano}-${mes}-${dia}`;

    }


    /* =====================================================
       INICIALIZAÇÃO
       ===================================================== */

    function inicializar() {

        elementoMesAno = document.getElementById("mesAno");
        elementoGrade = document.getElementById("calendarioGrade");

        elementoAno = document.getElementById("seletorAno");

        elementoBotaoAnterior = document.getElementById("mesAnterior");
        elementoBotaoProximo = document.getElementById("proximoMes");
        elementoBotaoHoje = document.getElementById("botaoHoje");

        if (!elementoGrade || !elementoMesAno) {

            console.error(
                "Central ER: elementos do calendário não encontrados."
            );

            return;

        }

        configurarEventos();

        renderizar();

    }


    /* =====================================================
       EVENTOS
       ===================================================== */

    function configurarEventos() {

        if (elementoBotaoAnterior) {

            elementoBotaoAnterior.addEventListener("click", function () {

                alterarMes(-1);

            });

        }

        if (elementoBotaoProximo) {

            elementoBotaoProximo.addEventListener("click", function () {

                alterarMes(1);

            });

        }

        if (elementoBotaoHoje) {

            elementoBotaoHoje.addEventListener("click", function () {

                voltarParaHoje();

            });

        }

        if (elementoAno) {

            elementoAno.addEventListener("change", function () {

                const ano = Number(elementoAno.value);

                if (!Number.isInteger(ano) || ano < 1900 || ano > 2100) {
                    return;
                }

                dataVisualizada.setFullYear(ano);

                renderizar();

            });

        }

        document.addEventListener("atividadesAtualizadas", function () {

            renderizar();

        });

    }


    /* =====================================================
       NAVEGAÇÃO ENTRE MESES
       ===================================================== */

    function alterarMes(direcao) {

        dataVisualizada.setDate(1);

        dataVisualizada.setMonth(
            dataVisualizada.getMonth() + direcao
        );

        renderizar();

    }


    /* =====================================================
       VOLTAR PARA HOJE
       ===================================================== */

    function voltarParaHoje() {

        const hoje = new Date();

        dataVisualizada = new Date(
            hoje.getFullYear(),
            hoje.getMonth(),
            1
        );

        dataSelecionada = obterDataISO(hoje);

        renderizar();

    }


    /* =====================================================
       RENDERIZAR CALENDÁRIO
       ===================================================== */

    function renderizar() {

        const ano = dataVisualizada.getFullYear();
        const mes = dataVisualizada.getMonth();

        atualizarCabecalho(ano, mes);

        elementoGrade.replaceChildren();

        criarCabecalhoDias();

        criarDiasCalendario(ano, mes);

    }


    /* =====================================================
       ATUALIZAR CABEÇALHO
       ===================================================== */

    function atualizarCabecalho(ano, mes) {

        elementoMesAno.textContent = `${meses[mes]} de ${ano}`;

        if (elementoAno) {

            elementoAno.value = ano;

        }

    }


    /* =====================================================
       CABEÇALHO DOS DIAS DA SEMANA
       ===================================================== */

    function criarCabecalhoDias() {

        diasSemana.forEach(function (dia) {

            const elemento = document.createElement("div");

            elemento.className = "dia-semana";

            elemento.textContent = dia;

            elementoGrade.appendChild(elemento);

        });

    }


    /* =====================================================
       CRIAR OS DIAS DO CALENDÁRIO
       Grade fixa de 42 dias (6 semanas).
       Segunda-feira é o primeiro dia.
       ===================================================== */

    function criarDiasCalendario(ano, mes) {

        const primeiroDia = new Date(ano, mes, 1);

        const deslocamento = (primeiroDia.getDay() + 6) % 7;

        const dataInicial = new Date(ano, mes, 1 - deslocamento);

        for (let i = 0; i < 42; i++) {

            const data = new Date(
                dataInicial.getFullYear(),
                dataInicial.getMonth(),
                dataInicial.getDate() + i
            );

            criarCelulaDia(data, mes);

        }

    }


    /* =====================================================
       CRIAR CÉLULA DO DIA
       ===================================================== */

    function criarCelulaDia(data, mesAtual) {

        const dataISO = obterDataISO(data);

        const hojeISO = obterDataISO(new Date());

        const atividades = ArmazenamentoER.listarAtividadesPorData(dataISO);

        const celula = document.createElement("div");

        celula.className = "dia-calendario";

        if (data.getMonth() !== mesAtual) {

            celula.classList.add("outro-mes");

        }

        if (data.getDay() === 0 || data.getDay() === 6) {

            celula.classList.add("fim-de-semana");

        }

        if (dataISO === hojeISO) {

            celula.classList.add("hoje");

        }

        if (dataISO === dataSelecionada) {

            celula.classList.add("selecionado");

        }

        if (atividades.length > 0) {

            celula.classList.add("com-evento");

        }

        const numero = document.createElement("span");

        numero.className = "numero-dia";

        numero.textContent = data.getDate();

        celula.appendChild(numero);

        const lista = document.createElement("div");

        lista.className = "lista-eventos";

        atividades.slice(0, 3).forEach(function (atividade) {

            const evento = document.createElement("div");

            evento.className = "evento-calendario";

            evento.classList.add(
                categoriasCSS(atividade.categoria)
            );

            evento.title = atividade.titulo;

            if (atividade.horario) {

                const horario = document.createElement("span");

                horario.className = "horario-evento";

                horario.textContent = atividade.horario;

                evento.appendChild(horario);

            }

            const titulo = document.createElement("span");

            titulo.className = "titulo-evento";

            titulo.textContent = atividade.titulo;

            evento.appendChild(titulo);

            lista.appendChild(evento);

        });

        if (atividades.length > 3) {

            const mais = document.createElement("span");

            mais.className = "mais-eventos";

            mais.textContent = `+${atividades.length - 3} atividades`;

            lista.appendChild(mais);

        }

        celula.appendChild(lista);

        celula.addEventListener("click", function () {

            selecionarDia(dataISO);

        });

        celula.addEventListener("dblclick", function () {

            abrirNovaAtividadeNaData(dataISO);

        });

        elementoGrade.appendChild(celula);

    }


    /* =====================================================
       CATEGORIAS CSS
       ===================================================== */

    function categoriasCSS(categoria) {

        const permitidas = [
            "reuniao",
            "estudo",
            "externa",
            "especial"
        ];

        return permitidas.includes(categoria)
            ? categoria
            : "especial";

    }


    /* =====================================================
       SELECIONAR DIA
       ===================================================== */

    function selecionarDia(dataISO) {

        dataSelecionada = dataISO;

        renderizar();

        document.dispatchEvent(

            new CustomEvent("diaSelecionado", {

                detail: {
                    data: dataISO,
                    atividades: ArmazenamentoER.listarAtividadesPorData(dataISO)
                }

            })

        );

    }


    /* =====================================================
       ABRIR NOVA ATIVIDADE EM UMA DATA
       ===================================================== */

    function abrirNovaAtividadeNaData(dataISO) {

        selecionarDia(dataISO);

        AtividadesER.abrirNovaAtividade();

        const campoData = document.getElementById("dataAtividade");

        if (campoData) {

            campoData.value = dataISO;

        }

    }


    /* =====================================================
       INFORMAÇÕES DO CALENDÁRIO
       ===================================================== */

    function obterDataSelecionada() {

        return dataSelecionada;

    }


    function obterMesVisualizado() {

        return {

            mes: dataVisualizada.getMonth(),

            ano: dataVisualizada.getFullYear()

        };

    }


    /* =====================================================
       API PÚBLICA
       ===================================================== */

    return {

        inicializar,

        renderizar,

        alterarMes,

        voltarParaHoje,

        selecionarDia,

        obterDataSelecionada,

        obterMesVisualizado

    };

})();


/* =========================================================
   DISPONIBILIZAR FUNÇÕES GLOBALMENTE
   ========================================================= */

window.CalendarioER = CalendarioER;

window.renderizarCalendarioER = function () {

    CalendarioER.renderizar();

};


/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", function () {

        CalendarioER.inicializar();

    });

} else {

    CalendarioER.inicializar();

}