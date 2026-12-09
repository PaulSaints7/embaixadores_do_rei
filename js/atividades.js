/* =========================================================
   CENTRAL DA EMBAIXADA
   GERENCIAMENTO DE ATIVIDADES
   Arquivo: js/atividades.js
   ========================================================= */

const AtividadesER = (() => {

    "use strict";

    /* =====================================================
       ELEMENTOS DO HTML
       ===================================================== */

    let modal;
    let formulario;
    let campoTitulo;
    let campoData;
    let campoHorario;
    let campoCategoria;
    let campoDescricao;

    let atividadeEmEdicao = null;


    /* =====================================================
       CATEGORIAS
       ===================================================== */

    const categorias = {
        reuniao: "Reunião",
        estudo: "Estudo Bíblico",
        externa: "Atividade Externa",
        especial: "Atividade Especial"
    };


    /* =====================================================
       DATA LOCAL
       Evita problemas de fuso horário.
       ===================================================== */

    function obterDataLocal() {

        const agora = new Date();

        const ano = agora.getFullYear();
        const mes = String(agora.getMonth() + 1).padStart(2, "0");
        const dia = String(agora.getDate()).padStart(2, "0");

        return `${ano}-${mes}-${dia}`;
    }


    /* =====================================================
       INICIALIZAÇÃO
       ===================================================== */

    function inicializar() {

        modal = document.getElementById("modalAtividade");
        formulario = document.getElementById("formAtividade");

        campoTitulo = document.getElementById("tituloAtividade");
        campoData = document.getElementById("dataAtividade");
        campoHorario = document.getElementById("horarioAtividade");
        campoCategoria = document.getElementById("categoriaAtividade");
        campoDescricao = document.getElementById("descricaoAtividade");

        const botaoNova = document.getElementById("botaoNovaAtividade");
        const botaoFechar = document.getElementById("fecharModal");
        const botaoCancelar = document.getElementById("cancelarAtividade");

        if (!modal || !formulario) {
            console.error("Central ER: elementos do formulário de atividades não encontrados.");
            return;
        }

        if (botaoNova) {
            botaoNova.addEventListener("click", abrirNovaAtividade);
        }

        if (botaoFechar) {
            botaoFechar.addEventListener("click", fecharModal);
        }

        if (botaoCancelar) {
            botaoCancelar.addEventListener("click", fecharModal);
        }

        formulario.addEventListener("submit", salvarAtividade);

        // Fecha o modal ao clicar fora do formulário.
        modal.addEventListener("click", function (evento) {

            if (evento.target === modal) {
                fecharModal();
            }

        });

        // Fecha o modal com a tecla ESC.
        document.addEventListener("keydown", function (evento) {

            if (evento.key === "Escape" && modal.classList.contains("aberto")) {
                fecharModal();
            }

        });

    }


    /* =====================================================
       ABRIR NOVA ATIVIDADE
       ===================================================== */

    function abrirNovaAtividade() {

        atividadeEmEdicao = null;

        formulario.reset();

        campoData.value = obterDataLocal();

        alterarTituloModal("Nova atividade");
        alterarTextoBotao("Salvar atividade");

        modal.classList.add("aberto");

        campoTitulo.focus();

    }


    /* =====================================================
       ABRIR EDIÇÃO DE ATIVIDADE
       ===================================================== */

    function abrirEdicaoAtividade(id) {

        const atividade = ArmazenamentoER.buscarAtividade(id);

        if (!atividade) {
            alert("Não foi possível localizar esta atividade.");
            return;
        }

        atividadeEmEdicao = id;

        campoTitulo.value = atividade.titulo || "";
        campoData.value = atividade.data || "";
        campoHorario.value = atividade.horario || "";
        campoCategoria.value = atividade.categoria || "reuniao";
        campoDescricao.value = atividade.descricao || "";

        alterarTituloModal("Editar atividade");
        alterarTextoBotao("Atualizar atividade");

        modal.classList.add("aberto");

        campoTitulo.focus();

    }


    /* =====================================================
       SALVAR OU ATUALIZAR ATIVIDADE
       ===================================================== */

    function salvarAtividade(evento) {

        evento.preventDefault();

        const titulo = campoTitulo.value.trim();
        const data = campoData.value;
        const horario = campoHorario.value;
        const categoria = campoCategoria.value;
        const descricao = campoDescricao.value.trim();

        if (!titulo) {
            alert("Informe o nome da atividade.");
            campoTitulo.focus();
            return;
        }

        if (!data) {
            alert("Informe a data da atividade.");
            campoData.focus();
            return;
        }

        if (!categorias[categoria]) {
            alert("Selecione uma categoria válida.");
            campoCategoria.focus();
            return;
        }

        const dadosAtividade = {
            titulo,
            data,
            horario,
            categoria,
            descricao
        };

        let resultado;

        if (atividadeEmEdicao) {

            resultado = ArmazenamentoER.atualizarAtividade(
                atividadeEmEdicao,
                dadosAtividade
            );

            if (!resultado) {
                alert("Não foi possível atualizar a atividade.");
                return;
            }

        } else {

            resultado = ArmazenamentoER.adicionarAtividade(
                dadosAtividade
            );

            if (!resultado) {
                alert("Não foi possível cadastrar a atividade.");
                return;
            }

        }

        fecharModal();

        // Avisa os demais módulos que houve alteração.
        document.dispatchEvent(
            new CustomEvent("atividadesAtualizadas")
        );

    }


    /* =====================================================
       EXCLUIR ATIVIDADE
       ===================================================== */

    function excluirAtividade(id) {

        const atividade = ArmazenamentoER.buscarAtividade(id);

        if (!atividade) {
            alert("Atividade não encontrada.");
            return false;
        }

        const confirmar = confirm(
            `Deseja realmente excluir a atividade "${atividade.titulo}"?`
        );

        if (!confirmar) {
            return false;
        }

        const resultado = ArmazenamentoER.excluirAtividade(id);

        if (resultado) {

            fecharModal();

            document.dispatchEvent(
                new CustomEvent("atividadesAtualizadas")
            );

            return true;

        }

        alert("Não foi possível excluir a atividade.");

        return false;

    }


    /* =====================================================
       FECHAR MODAL
       ===================================================== */

    function fecharModal() {

        if (!modal) return;

        modal.classList.remove("aberto");

        atividadeEmEdicao = null;

        formulario.reset();

        alterarTituloModal("Nova atividade");
        alterarTextoBotao("Salvar atividade");

    }


    /* =====================================================
       ALTERAR TÍTULO DO MODAL
       ===================================================== */

    function alterarTituloModal(texto) {

        const titulo = modal.querySelector("h2");

        if (titulo) {
            titulo.textContent = texto;
        }

    }


    /* =====================================================
       ALTERAR TEXTO DO BOTÃO
       ===================================================== */

    function alterarTextoBotao(texto) {

        const botao = formulario.querySelector(
            'button[type="submit"]'
        );

        if (botao) {
            botao.textContent = texto;
        }

    }


    /* =====================================================
       CONSULTAS
       ===================================================== */

    function listarTodas() {

        return ArmazenamentoER.listarAtividades();

    }


    function listarPorData(data) {

        return ArmazenamentoER.listarAtividadesPorData(data);

    }


    function obterNomeCategoria(categoria) {

        return categorias[categoria] || "Outra atividade";

    }


    /* =====================================================
       API PÚBLICA
       ===================================================== */

    return {

        inicializar,

        abrirNovaAtividade,
        abrirEdicaoAtividade,
        fecharModal,

        salvarAtividade,
        excluirAtividade,

        listarTodas,
        listarPorData,

        obterNomeCategoria

    };

})();


/* =========================================================
   DISPONIBILIZAR FUNÇÕES GLOBALMENTE
   ========================================================= */

window.AtividadesER = AtividadesER;

window.editarAtividadeER = function (id) {

    AtividadesER.abrirEdicaoAtividade(id);

};


/* =========================================================
   INICIALIZAR QUANDO O HTML ESTIVER PRONTO
   ========================================================= */

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", function () {
        AtividadesER.inicializar();
    });

} else {

    AtividadesER.inicializar();

}