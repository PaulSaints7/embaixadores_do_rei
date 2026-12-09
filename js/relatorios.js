/* =========================================================
   CENTRAL DA EMBAIXADA
   MÓDULO DE RELATÓRIOS
   Arquivo: js/relatorios.js
   ========================================================= */

const RelatoriosER = (() => {

    "use strict";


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
       DATA ATUAL
       ===================================================== */

    function obterDataAtual() {

        const agora = new Date();

        const ano = agora.getFullYear();

        const mes = String(agora.getMonth() + 1).padStart(2, "0");

        const dia = String(agora.getDate()).padStart(2, "0");

        return `${ano}-${mes}-${dia}`;

    }


    /* =====================================================
       LISTAR ATIVIDADES
       ===================================================== */

    function obterAtividades() {

        return ArmazenamentoER.listarAtividades();

    }


    /* =====================================================
       LISTAR EMBAIXADORES
       ===================================================== */

    function obterEmbaixadores() {

        return ArmazenamentoER.listarEmbaixadores();

    }


    /* =====================================================
       RELATÓRIO GERAL
       ===================================================== */

    function gerarRelatorioGeral() {

        const embaixadores = obterEmbaixadores();

        const atividades = obterAtividades();

        const planejamento = PlanejamentoER.listarTodos();

        return {

            dataGeracao: obterDataAtual(),

            totalEmbaixadores: embaixadores.length,

            totalAtividades: atividades.length,

            totalPlanejamentos: planejamento.length,

            postos: obterResumoPostos(embaixadores),

            categorias: obterResumoCategorias(atividades),

            atividadesConcluidas: planejamento.filter(function (item) {

                return item.status === "concluido";

            }).length,

            atividadesPendentes: planejamento.filter(function (item) {

                return (
                    item.status === "planejado" ||
                    item.status === "andamento"
                );

            }).length

        };

    }


    /* =====================================================
       RESUMO DOS POSTOS
       ===================================================== */

    function obterResumoPostos(embaixadores) {

        const resultado = {

            escudeiro: 0,

            arauto: 0,

            senior: 0,

            emerito: 0

        };

        embaixadores.forEach(function (embaixador) {

            if (Object.prototype.hasOwnProperty.call(
                resultado,
                embaixador.posto
            )) {

                resultado[embaixador.posto]++;

            }

        });

        return resultado;

    }


    /* =====================================================
       RESUMO DAS CATEGORIAS
       ===================================================== */

    function obterResumoCategorias(atividades) {

        const resultado = {

            reuniao: 0,

            estudo: 0,

            externa: 0,

            especial: 0

        };

        atividades.forEach(function (atividade) {

            if (Object.prototype.hasOwnProperty.call(
                resultado,
                atividade.categoria
            )) {

                resultado[atividade.categoria]++;

            }

        });

        return resultado;

    }


    /* =====================================================
       RELATÓRIO MENSAL
       ===================================================== */

    function gerarRelatorioMensal(mes, ano) {

        const mesConsultado = Number(mes);

        const anoConsultado = Number(ano);

        if (
            !Number.isInteger(mesConsultado) ||
            mesConsultado < 1 ||
            mesConsultado > 12 ||
            !Number.isInteger(anoConsultado)
        ) {

            return null;

        }

        const atividades = obterAtividades().filter(function (atividade) {

            const partes = atividade.data.split("-");

            return (
                Number(partes[1]) === mesConsultado &&
                Number(partes[0]) === anoConsultado
            );

        });

        const planejamento = PlanejamentoER.listarPorMes(
            mesConsultado,
            anoConsultado
        );

        return {

            mes: mesConsultado,

            nomeMes: meses[mesConsultado - 1],

            ano: anoConsultado,

            totalAtividades: atividades.length,

            atividades: atividades,

            totalPlanejamentos: planejamento.length,

            planejamento: planejamento

        };

    }


    /* =====================================================
       RELATÓRIO ANUAL
       ===================================================== */

    function gerarRelatorioAnual(ano) {

        const anoConsultado = Number(ano);

        if (!Number.isInteger(anoConsultado)) {

            return null;

        }

        const atividades = obterAtividades().filter(function (atividade) {

            return Number(atividade.data.substring(0, 4)) === anoConsultado;

        });

        const planejamento = PlanejamentoER.listarPorAno(anoConsultado);

        const distribuicaoMensal = [];

        for (let mes = 1; mes <= 12; mes++) {

            const total = atividades.filter(function (atividade) {

                return Number(atividade.data.substring(5, 7)) === mes;

            }).length;

            distribuicaoMensal.push({

                mes,

                nome: meses[mes - 1],

                total

            });

        }

        return {

            ano: anoConsultado,

            totalAtividades: atividades.length,

            totalPlanejamentos: planejamento.length,

            atividades: atividades,

            planejamento: planejamento,

            distribuicaoMensal,

            resumoPlanejamento:
                PlanejamentoER.obterResumoAnual(anoConsultado)

        };

    }


    /* =====================================================
       RELATÓRIO DE FREQUÊNCIA CADASTRAL
       ===================================================== */

    function gerarRelatorioEmbaixadores() {

        const embaixadores = obterEmbaixadores();

        const postos = obterResumoPostos(embaixadores);

        return {

            total: embaixadores.length,

            postos,

            embaixadores: embaixadores.map(function (item) {

                return {

                    nome: item.nome,

                    posto: item.posto,

                    nascimento: item.nascimento,

                    dataIngresso: item.dataIngresso

                };

            })

        };

    }


    /* =====================================================
       RELATÓRIO DE ATIVIDADES POR CATEGORIA
       ===================================================== */

    function gerarRelatorioCategorias() {

        const atividades = obterAtividades();

        const categorias = obterResumoCategorias(atividades);

        return {

            total: atividades.length,

            categorias

        };

    }


    /* =====================================================
       EXPORTAR RELATÓRIO JSON
       ===================================================== */

    function exportarJSON(dados, nomeArquivo) {

        if (!dados) return false;

        const arquivo = new Blob(

            [JSON.stringify(dados, null, 4)],

            { type: "application/json" }

        );

        const endereco = URL.createObjectURL(arquivo);

        const link = document.createElement("a");

        link.href = endereco;

        link.download = nomeArquivo || "relatorio_embaixada.json";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(endereco);

        return true;

    }


    /* =====================================================
       EXPORTAR RELATÓRIO GERAL
       ===================================================== */

    function exportarRelatorioGeral() {

        return exportarJSON(

            gerarRelatorioGeral(),

            "relatorio_geral_embaixada.json"

        );

    }


    /* =====================================================
       EXPORTAR RELATÓRIO MENSAL
       ===================================================== */

    function exportarRelatorioMensal(mes, ano) {

        const relatorio = gerarRelatorioMensal(mes, ano);

        if (!relatorio) return false;

        return exportarJSON(

            relatorio,

            `relatorio_${mes}_${ano}.json`

        );

    }


    /* =====================================================
       EXPORTAR RELATÓRIO ANUAL
       ===================================================== */

    function exportarRelatorioAnual(ano) {

        const relatorio = gerarRelatorioAnual(ano);

        if (!relatorio) return false;

        return exportarJSON(

            relatorio,

            `relatorio_anual_${ano}.json`

        );

    }


    /* =====================================================
       API PÚBLICA
       ===================================================== */

    return {

        obterDataAtual,

        gerarRelatorioGeral,

        gerarRelatorioMensal,

        gerarRelatorioAnual,

        gerarRelatorioEmbaixadores,

        gerarRelatorioCategorias,

        exportarJSON,

        exportarRelatorioGeral,

        exportarRelatorioMensal,

        exportarRelatorioAnual

    };

})();


/* =========================================================
   DISPONIBILIZAR GLOBALMENTE
   ========================================================= */

window.RelatoriosER = RelatoriosER;


console.log("Módulo de relatórios da Embaixada carregado.");