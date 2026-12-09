/* =========================================================
   CENTRAL DA EMBAIXADA
   PLANEJAMENTO MENSAL E ANUAL
   Arquivo: js/planejamento.js
   ========================================================= */

const PlanejamentoER = (() => {

    "use strict";


    /* =====================================================
       ARMAZENAMENTO
       ===================================================== */

    const CHAVE = "central_er_planejamento";


    /* =====================================================
       CATEGORIAS DE PLANEJAMENTO
       ===================================================== */

    const categorias = {

        espiritual: "Formação Espiritual",

        biblico: "Estudo Bíblico",

        missionario: "Preparação Missionária",

        postos: "Desenvolvimento dos Postos",

        acampamento: "Acampamentos e Atividades Externas",

        servico: "Serviço Real",

        organizacao: "Organização da Embaixada",

        especial: "Atividade Especial"

    };


    /* =====================================================
       STATUS DO PLANEJAMENTO
       ===================================================== */

    const status = {

        planejado: "Planejado",

        andamento: "Em andamento",

        concluido: "Concluído",

        cancelado: "Cancelado"

    };


    /* =====================================================
       PRIORIDADES
       ===================================================== */

    const prioridades = {

        baixa: "Baixa",

        media: "Média",

        alta: "Alta"

    };


    /* =====================================================
       LEITURA DO ARMAZENAMENTO
       ===================================================== */

    function lerDados() {

        try {

            const dados = localStorage.getItem(CHAVE);

            if (!dados) return [];

            const resultado = JSON.parse(dados);

            return Array.isArray(resultado) ? resultado : [];

        } catch (erro) {

            console.error(
                "Erro ao consultar o planejamento:",
                erro
            );

            return [];

        }

    }


    /* =====================================================
       GRAVAÇÃO DO ARMAZENAMENTO
       ===================================================== */

    function gravarDados(dados) {

        try {

            localStorage.setItem(
                CHAVE,
                JSON.stringify(dados)
            );

            return true;

        } catch (erro) {

            console.error(
                "Erro ao salvar o planejamento:",
                erro
            );

            return false;

        }

    }


    /* =====================================================
       GERAR IDENTIFICADOR
       ===================================================== */

    function gerarID() {

        if (
            window.crypto &&
            typeof window.crypto.randomUUID === "function"
        ) {

            return window.crypto.randomUUID();

        }

        return (
            Date.now().toString(36) +
            Math.random().toString(36).substring(2)
        );

    }


    /* =====================================================
       DATA LOCAL
       ===================================================== */

    function obterDataAtual() {

        const agora = new Date();

        const ano = agora.getFullYear();

        const mes = String(agora.getMonth() + 1).padStart(2, "0");

        const dia = String(agora.getDate()).padStart(2, "0");

        return `${ano}-${mes}-${dia}`;

    }


    /* =====================================================
       VALIDAR DATA
       ===================================================== */

    function validarData(data) {

        if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {

            return false;

        }

        const partes = data.split("-").map(Number);

        const dataVerificada = new Date(
            partes[0],
            partes[1] - 1,
            partes[2]
        );

        return (
            dataVerificada.getFullYear() === partes[0] &&
            dataVerificada.getMonth() === partes[1] - 1 &&
            dataVerificada.getDate() === partes[2]
        );

    }


    /* =====================================================
       CADASTRAR ITEM NO PLANEJAMENTO
       ===================================================== */

    function adicionar(dados) {

        if (!dados || typeof dados !== "object") {

            return null;

        }

        const titulo = String(dados.titulo || "").trim();

        const data = String(dados.data || "");

        const categoria = String(dados.categoria || "");

        if (!titulo || !validarData(data)) {

            return null;

        }

        if (!categorias[categoria]) {

            return null;

        }

        const novoItem = {

            id: gerarID(),

            titulo,

            data,

            ano: Number(data.substring(0, 4)),

            mes: Number(data.substring(5, 7)),

            categoria,

            descricao: String(dados.descricao || "").trim(),

            responsavel: String(dados.responsavel || "").trim(),

            prioridade: prioridades[dados.prioridade]
                ? dados.prioridade
                : "media",

            status: "planejado",

            criadoEm: new Date().toISOString(),

            atualizadoEm: new Date().toISOString()

        };

        const dadosAtuais = lerDados();

        dadosAtuais.push(novoItem);

        if (!gravarDados(dadosAtuais)) {

            return null;

        }

        notificarAtualizacao();

        return novoItem;

    }


    /* =====================================================
       LISTAR TODOS OS ITENS
       ===================================================== */

    function listarTodos() {

        return lerDados().sort(function (a, b) {

            return a.data.localeCompare(b.data);

        });

    }


    /* =====================================================
       BUSCAR ITEM POR ID
       ===================================================== */

    function buscarPorID(id) {

        return lerDados().find(function (item) {

            return item.id === id;

        }) || null;

    }


    /* =====================================================
       ATUALIZAR ITEM
       ===================================================== */

    function atualizar(id, alteracoes) {

        if (!id || !alteracoes) {

            return false;

        }

        const dados = lerDados();

        const indice = dados.findIndex(function (item) {

            return item.id === id;

        });

        if (indice === -1) {

            return false;

        }

        const atual = dados[indice];

        const novoTitulo = alteracoes.titulo !== undefined
            ? String(alteracoes.titulo).trim()
            : atual.titulo;

        const novaData = alteracoes.data !== undefined
            ? String(alteracoes.data)
            : atual.data;

        const novaCategoria = alteracoes.categoria !== undefined
            ? String(alteracoes.categoria)
            : atual.categoria;

        if (!novoTitulo || !validarData(novaData)) {

            return false;

        }

        if (!categorias[novaCategoria]) {

            return false;

        }

        const novoStatus = alteracoes.status !== undefined
            ? alteracoes.status
            : atual.status;

        const novaPrioridade = alteracoes.prioridade !== undefined
            ? alteracoes.prioridade
            : atual.prioridade;

        if (!status[novoStatus] || !prioridades[novaPrioridade]) {

            return false;

        }

        dados[indice] = {

            ...atual,

            titulo: novoTitulo,

            data: novaData,

            ano: Number(novaData.substring(0, 4)),

            mes: Number(novaData.substring(5, 7)),

            categoria: novaCategoria,

            descricao: alteracoes.descricao !== undefined
                ? String(alteracoes.descricao).trim()
                : atual.descricao,

            responsavel: alteracoes.responsavel !== undefined
                ? String(alteracoes.responsavel).trim()
                : atual.responsavel,

            prioridade: novaPrioridade,

            status: novoStatus,

            atualizadoEm: new Date().toISOString()

        };

        if (!gravarDados(dados)) {

            return false;

        }

        notificarAtualizacao();

        return true;

    }


    /* =====================================================
       EXCLUIR ITEM
       ===================================================== */

    function excluir(id) {

        const dados = lerDados();

        const filtrados = dados.filter(function (item) {

            return item.id !== id;

        });

        if (filtrados.length === dados.length) {

            return false;

        }

        if (!gravarDados(filtrados)) {

            return false;

        }

        notificarAtualizacao();

        return true;

    }


    /* =====================================================
       FILTRAR POR ANO
       ===================================================== */

    function listarPorAno(ano) {

        const anoConsultado = Number(ano);

        return listarTodos().filter(function (item) {

            return item.ano === anoConsultado;

        });

    }


    /* =====================================================
       FILTRAR POR MÊS E ANO
       ===================================================== */

    function listarPorMes(mes, ano) {

        const mesConsultado = Number(mes);

        const anoConsultado = Number(ano);

        return listarTodos().filter(function (item) {

            return (
                item.mes === mesConsultado &&
                item.ano === anoConsultado
            );

        });

    }


    /* =====================================================
       FILTRAR POR STATUS
       ===================================================== */

    function listarPorStatus(statusConsultado) {

        if (!status[statusConsultado]) {

            return [];

        }

        return listarTodos().filter(function (item) {

            return item.status === statusConsultado;

        });

    }


    /* =====================================================
       CONTADORES
       ===================================================== */

    function contarTodos() {

        return lerDados().length;

    }


    function contarConcluidos(ano) {

        return listarPorAno(ano).filter(function (item) {

            return item.status === "concluido";

        }).length;

    }


    function contarPendentes(ano) {

        return listarPorAno(ano).filter(function (item) {

            return (
                item.status === "planejado" ||
                item.status === "andamento"
            );

        }).length;

    }


    /* =====================================================
       RESUMO ANUAL
       ===================================================== */

    function obterResumoAnual(ano) {

        const itens = listarPorAno(ano);

        return {

            ano: Number(ano),

            total: itens.length,

            planejados: itens.filter(function (item) {

                return item.status === "planejado";

            }).length,

            emAndamento: itens.filter(function (item) {

                return item.status === "andamento";

            }).length,

            concluidos: itens.filter(function (item) {

                return item.status === "concluido";

            }).length,

            cancelados: itens.filter(function (item) {

                return item.status === "cancelado";

            }).length

        };

    }


    /* =====================================================
       NOTIFICAR OUTROS MÓDULOS
       ===================================================== */

    function notificarAtualizacao() {

        document.dispatchEvent(

            new CustomEvent("planejamentoAtualizado")

        );

    }


    /* =====================================================
       NOMES DAS CATEGORIAS E STATUS
       ===================================================== */

    function obterNomeCategoria(categoria) {

        return categorias[categoria] || "Não definida";

    }


    function obterNomeStatus(valor) {

        return status[valor] || "Não definido";

    }


    function obterNomePrioridade(valor) {

        return prioridades[valor] || "Não definida";

    }


    /* =====================================================
       EXPORTAR PLANEJAMENTO
       ===================================================== */

    function exportarDados() {

        const dados = listarTodos();

        const arquivo = new Blob(

            [JSON.stringify(dados, null, 4)],

            { type: "application/json" }

        );

        const endereco = URL.createObjectURL(arquivo);

        const link = document.createElement("a");

        link.href = endereco;

        link.download = "planejamento_embaixada.json";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(endereco);

    }


    /* =====================================================
       API PÚBLICA
       ===================================================== */

    return {

        adicionar,

        listarTodos,

        buscarPorID,

        atualizar,

        excluir,

        listarPorAno,

        listarPorMes,

        listarPorStatus,

        contarTodos,

        contarConcluidos,

        contarPendentes,

        obterResumoAnual,

        obterNomeCategoria,

        obterNomeStatus,

        obterNomePrioridade,

        exportarDados,

        obterDataAtual

    };

})();


/* =========================================================
   DISPONIBILIZAR GLOBALMENTE
   ========================================================= */

window.PlanejamentoER = PlanejamentoER;


console.log("Módulo de planejamento da Embaixada carregado.");





/* ==========================================
   INTERFACE DA PÁGINA DE PLANEJAMENTO
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const botaoNovo = document.getElementById("botaoNovoPlanejamento");
    const modal = document.getElementById("modalPlanejamento");
    const botaoFechar = document.getElementById("fecharModalPlanejamento");
    const botaoCancelar = document.getElementById("cancelarPlanejamento");

    // Abrir modal para novo planejamento
    if (botaoNovo && modal) {

        botaoNovo.addEventListener("click", function () {

            modal.classList.add("aberto");
            modal.setAttribute("aria-hidden", "false");

        });

    }

    // Fechar modal
    function fecharModalPlanejamento() {

        if (modal) {

            modal.classList.remove("aberto");
            modal.setAttribute("aria-hidden", "true");

        }

    }

    if (botaoFechar) {
        botaoFechar.addEventListener("click", fecharModalPlanejamento);
    }

    if (botaoCancelar) {
        botaoCancelar.addEventListener("click", fecharModalPlanejamento);
    }

    // Fechar ao clicar fora do formulário
    if (modal) {

        modal.addEventListener("click", function (evento) {

            if (evento.target === modal) {
                fecharModalPlanejamento();
            }

        });

    }

    // Fechar com a tecla ESC
    document.addEventListener("keydown", function (evento) {

        if (evento.key === "Escape") {
            fecharModalPlanejamento();
        }

    });

});