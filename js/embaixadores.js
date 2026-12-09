/* =========================================================
   CENTRAL DA EMBAIXADA
   GERENCIAMENTO DOS EMBAIXADORES
   Arquivo: js/embaixadores.js
   ========================================================= */

const EmbaixadoresER = (() => {

    "use strict";

    let formulario;
    let modal;
    let listaEmbaixadores;

    let campoNome;
    let campoNascimento;
    let campoEndereco;
    let campoTelefone;
    let campoResponsavel;
    let campoPosto;
    let campoIngresso;

    let embaixadorEmEdicao = null;


    /* =====================================================
       POSTOS DOS EMBAIXADORES
       ===================================================== */

    const postos = {

        escudeiro: "Escudeiro",
        arauto: "Arauto",
        senior: "Sênior",
        emerito: "Emérito"

    };


    /* =====================================================
       INICIALIZAÇÃO
       ===================================================== */

    function inicializar() {

        formulario = document.getElementById("formEmbaixador");

        modal = document.getElementById("modalEmbaixador");

        listaEmbaixadores = document.getElementById("listaEmbaixadores");

        campoNome = document.getElementById("nomeEmbaixador");
        campoNascimento = document.getElementById("nascimentoEmbaixador");
        campoEndereco = document.getElementById("enderecoEmbaixador");
        campoTelefone = document.getElementById("telefoneEmbaixador");
        campoResponsavel = document.getElementById("responsavelEmbaixador");
        campoPosto = document.getElementById("postoEmbaixador");
        campoIngresso = document.getElementById("ingressoEmbaixador");

        configurarEventos();

        renderizarLista();

    }


    /* =====================================================
       EVENTOS
       ===================================================== */

    function configurarEventos() {

        const botaoNovo = document.getElementById("botaoNovoEmbaixador");

        const botaoFechar = document.getElementById("fecharModalEmbaixador");

        const botaoCancelar = document.getElementById("cancelarEmbaixador");

        if (botaoNovo) {

            botaoNovo.addEventListener("click", abrirNovo);

        }

        if (botaoFechar) {

            botaoFechar.addEventListener("click", fecharModal);

        }

        if (botaoCancelar) {

            botaoCancelar.addEventListener("click", fecharModal);

        }

        if (formulario) {

            formulario.addEventListener("submit", salvar);

        }

        if (modal) {

            modal.addEventListener("click", function (evento) {

                if (evento.target === modal) {

                    fecharModal();

                }

            });

        }

        document.addEventListener("keydown", function (evento) {

            if (
                evento.key === "Escape" &&
                modal &&
                modal.classList.contains("aberto")
            ) {

                fecharModal();

            }

        });

    }


    /* =====================================================
       ABRIR NOVO CADASTRO
       ===================================================== */

    function abrirNovo() {

        if (!formulario || !modal) return;

        embaixadorEmEdicao = null;

        formulario.reset();

        alterarTitulo("Cadastrar Embaixador");

        alterarBotao("Salvar cadastro");

        modal.classList.add("aberto");

        campoNome.focus();

    }


    /* =====================================================
       ABRIR EDIÇÃO
       ===================================================== */

    function abrirEdicao(id) {

        const embaixador = ArmazenamentoER.buscarEmbaixador(id);

        if (!embaixador) {

            alert("Embaixador não encontrado.");

            return;

        }

        embaixadorEmEdicao = id;

        campoNome.value = embaixador.nome || "";
        campoNascimento.value = embaixador.nascimento || "";
        campoEndereco.value = embaixador.endereco || "";
        campoTelefone.value = embaixador.telefone || "";
        campoResponsavel.value = embaixador.responsavel || "";
        campoPosto.value = embaixador.posto || "escudeiro";
        campoIngresso.value = embaixador.dataIngresso || "";

        alterarTitulo("Editar cadastro");

        alterarBotao("Atualizar cadastro");

        modal.classList.add("aberto");

        campoNome.focus();

    }


    /* =====================================================
       SALVAR CADASTRO
       ===================================================== */

    function salvar(evento) {

        evento.preventDefault();

        const nome = campoNome.value.trim();

        const nascimento = campoNascimento.value;

        const endereco = campoEndereco.value.trim();

        const telefone = campoTelefone.value.trim();

        const responsavel = campoResponsavel.value.trim();

        const posto = campoPosto.value;

        const dataIngresso = campoIngresso.value;

        if (!nome) {

            alert("Informe o nome do Embaixador.");

            campoNome.focus();

            return;

        }

        if (nascimento && nascimento > obterDataAtual()) {

            alert("A data de nascimento não pode estar no futuro.");

            campoNascimento.focus();

            return;

        }

        if (!postos[posto]) {

            alert("Selecione um posto válido.");

            campoPosto.focus();

            return;

        }

        const dados = {

            nome,
            nascimento,
            endereco,
            telefone,
            responsavel,
            posto,
            dataIngresso

        };

        let resultado;

        if (embaixadorEmEdicao) {

            resultado = ArmazenamentoER.atualizarEmbaixador(
                embaixadorEmEdicao,
                dados
            );

            if (!resultado) {

                alert("Não foi possível atualizar o cadastro.");

                return;

            }

        } else {

            resultado = ArmazenamentoER.adicionarEmbaixador(dados);

            if (!resultado) {

                alert("Não foi possível cadastrar o Embaixador.");

                return;

            }

        }

        fecharModal();

        renderizarLista();

        document.dispatchEvent(
            new CustomEvent("embaixadoresAtualizados")
        );

    }


    /* =====================================================
       EXCLUIR CADASTRO
       ===================================================== */

    function excluir(id) {

        const embaixador = ArmazenamentoER.buscarEmbaixador(id);

        if (!embaixador) {

            alert("Embaixador não encontrado.");

            return false;

        }

        const confirmar = confirm(
            `Deseja realmente excluir o cadastro de ${embaixador.nome}?`
        );

        if (!confirmar) return false;

        const resultado = ArmazenamentoER.excluirEmbaixador(id);

        if (!resultado) {

            alert("Não foi possível excluir o cadastro.");

            return false;

        }

        renderizarLista();

        document.dispatchEvent(
            new CustomEvent("embaixadoresAtualizados")
        );

        return true;

    }


    /* =====================================================
       RENDERIZAR LISTA
       ===================================================== */

    function renderizarLista() {

        if (!listaEmbaixadores) return;

        listaEmbaixadores.replaceChildren();

        const embaixadores = ArmazenamentoER.listarEmbaixadores();

        if (embaixadores.length === 0) {

            const mensagem = document.createElement("p");

            mensagem.className = "lista-vazia";

            mensagem.textContent =
                "Ainda não existem Embaixadores cadastrados.";

            listaEmbaixadores.appendChild(mensagem);

            return;

        }

        embaixadores.sort(function (a, b) {

            return a.nome.localeCompare(b.nome, "pt-BR");

        });

        embaixadores.forEach(function (embaixador) {

            const cartao = document.createElement("article");

            cartao.className = "cartao-embaixador";

            const informacoes = document.createElement("div");

            informacoes.className = "informacoes-embaixador";

            const nome = document.createElement("h3");

            nome.textContent = embaixador.nome;

            const posto = document.createElement("p");

            posto.className = "posto-embaixador";

            posto.textContent = obterNomePosto(embaixador.posto);

            const responsavel = document.createElement("p");

            responsavel.textContent =
                "Responsável: " + (embaixador.responsavel || "Não informado");

            const telefone = document.createElement("p");

            telefone.textContent =
                "Telefone: " + (embaixador.telefone || "Não informado");

            informacoes.appendChild(nome);

            informacoes.appendChild(posto);

            informacoes.appendChild(responsavel);

            informacoes.appendChild(telefone);

            const acoes = document.createElement("div");

            acoes.className = "acoes-embaixador";

            const botaoEditar = document.createElement("button");

            botaoEditar.type = "button";

            botaoEditar.textContent = "Editar";

            botaoEditar.addEventListener("click", function () {

                abrirEdicao(embaixador.id);

            });

            const botaoExcluir = document.createElement("button");

            botaoExcluir.type = "button";

            botaoExcluir.textContent = "Excluir";

            botaoExcluir.addEventListener("click", function () {

                excluir(embaixador.id);

            });

            acoes.appendChild(botaoEditar);

            acoes.appendChild(botaoExcluir);

            cartao.appendChild(informacoes);

            cartao.appendChild(acoes);

            listaEmbaixadores.appendChild(cartao);

        });

    }


    /* =====================================================
       OBTER NOME DO POSTO
       ===================================================== */

    function obterNomePosto(posto) {

        return postos[posto] || "Posto não informado";

    }


    /* =====================================================
       OBTER DATA ATUAL
       ===================================================== */

    function obterDataAtual() {

        const agora = new Date();

        const ano = agora.getFullYear();

        const mes = String(agora.getMonth() + 1).padStart(2, "0");

        const dia = String(agora.getDate()).padStart(2, "0");

        return `${ano}-${mes}-${dia}`;

    }


    /* =====================================================
       ALTERAR TÍTULO DO MODAL
       ===================================================== */

    function alterarTitulo(texto) {

        if (!modal) return;

        const titulo = modal.querySelector("h2");

        if (titulo) {

            titulo.textContent = texto;

        }

    }


    /* =====================================================
       ALTERAR TEXTO DO BOTÃO
       ===================================================== */

    function alterarBotao(texto) {

        if (!formulario) return;

        const botao = formulario.querySelector(
            'button[type="submit"]'
        );

        if (botao) {

            botao.textContent = texto;

        }

    }


    /* =====================================================
       FECHAR MODAL
       ===================================================== */

    function fecharModal() {

        if (!modal || !formulario) return;

        modal.classList.remove("aberto");

        formulario.reset();

        embaixadorEmEdicao = null;

        alterarTitulo("Cadastrar Embaixador");

        alterarBotao("Salvar cadastro");

    }


    /* =====================================================
       CONSULTAS
       ===================================================== */

    function listarTodos() {

        return ArmazenamentoER.listarEmbaixadores();

    }


    function buscarPorId(id) {

        return ArmazenamentoER.buscarEmbaixador(id);

    }


    function contar() {

        return ArmazenamentoER.contarEmbaixadores();

    }


    /* =====================================================
       API PÚBLICA
       ===================================================== */

    return {

        inicializar,

        abrirNovo,

        abrirEdicao,

        fecharModal,

        salvar,

        excluir,

        renderizarLista,

        listarTodos,

        buscarPorId,

        contar,

        obterNomePosto

    };

})();


/* =========================================================
   DISPONIBILIZAR GLOBALMENTE
   ========================================================= */

window.EmbaixadoresER = EmbaixadoresER;

window.editarEmbaixadorER = function (id) {

    EmbaixadoresER.abrirEdicao(id);

};


/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", function () {

        EmbaixadoresER.inicializar();

    });

} else {

    EmbaixadoresER.inicializar();

}