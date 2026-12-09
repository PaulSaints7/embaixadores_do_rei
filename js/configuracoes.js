/* =========================================================
   CENTRAL DA EMBAIXADA
   MÓDULO DE CONFIGURAÇÕES
   Arquivo: js/configuracoes.js
   ========================================================= */

const ConfiguracoesER = (() => {

    "use strict";


    /* =====================================================
       CONFIGURAÇÕES PADRÃO
       ===================================================== */

    const configuracoesPadrao = {

        nomeEmbaixada: "Embaixadores do Rei",

        nomeIgreja: "",

        nomeConselheiro: "",

        cidade: "",

        estado: "",

        anoPlanejamento: new Date().getFullYear(),

        primeiroDiaSemana: 1,

        exibirAtividadesConcluidas: true,

        notificacoesAtivas: true,

        ultimaAtualizacao: null

    };


    /* =====================================================
       OBTENÇÃO DAS CONFIGURAÇÕES
       ===================================================== */

    function obterTodas() {

        try {

            const dados = ArmazenamentoER.obterConfiguracoes();

            return {

                ...configuracoesPadrao,

                ...(dados || {})

            };

        } catch (erro) {

            console.error(
                "Erro ao carregar configurações:",
                erro
            );

            return { ...configuracoesPadrao };

        }

    }


    /* =====================================================
       SALVAR CONFIGURAÇÕES
       ===================================================== */

    function salvar(dados) {

        if (!dados || typeof dados !== "object") {

            return false;

        }

        const atuais = obterTodas();

        const novas = {

            ...atuais,

            ...dados,

            ultimaAtualizacao: new Date().toISOString()

        };

        const resultado = ArmazenamentoER.salvarConfiguracoes(novas);

        if (!resultado) {

            return false;

        }

        document.dispatchEvent(

            new CustomEvent("configuracoesAtualizadas", {

                detail: novas

            })

        );

        return true;

    }


    /* =====================================================
       IDENTIFICAÇÃO DA EMBAIXADA
       ===================================================== */

    function obterIdentificacao() {

        const dados = obterTodas();

        return {

            nomeEmbaixada: dados.nomeEmbaixada,

            nomeIgreja: dados.nomeIgreja,

            nomeConselheiro: dados.nomeConselheiro,

            cidade: dados.cidade,

            estado: dados.estado

        };

    }


    /* =====================================================
       ATUALIZAR IDENTIFICAÇÃO
       ===================================================== */

    function salvarIdentificacao(dados) {

        if (!dados) return false;

        return salvar({

            nomeEmbaixada: String(
                dados.nomeEmbaixada || ""
            ).trim(),

            nomeIgreja: String(
                dados.nomeIgreja || ""
            ).trim(),

            nomeConselheiro: String(
                dados.nomeConselheiro || ""
            ).trim(),

            cidade: String(
                dados.cidade || ""
            ).trim(),

            estado: String(
                dados.estado || ""
            ).trim()

        });

    }


    /* =====================================================
       ANO DE PLANEJAMENTO
       ===================================================== */

    function obterAnoPlanejamento() {

        return Number(obterTodas().anoPlanejamento);

    }


    function definirAnoPlanejamento(ano) {

        const valor = Number(ano);

        if (
            !Number.isInteger(valor) ||
            valor < 1900 ||
            valor > 2100
        ) {

            return false;

        }

        return salvar({

            anoPlanejamento: valor

        });

    }


    /* =====================================================
       PREFERÊNCIAS DO CALENDÁRIO
       ===================================================== */

    function obterPreferenciasCalendario() {

        const dados = obterTodas();

        return {

            primeiroDiaSemana: dados.primeiroDiaSemana,

            exibirAtividadesConcluidas:
                dados.exibirAtividadesConcluidas

        };

    }


    function salvarPreferenciasCalendario(dados) {

        if (!dados) return false;

        const primeiroDia = Number(dados.primeiroDiaSemana);

        if (![0, 1].includes(primeiroDia)) {

            return false;

        }

        return salvar({

            primeiroDiaSemana: primeiroDia,

            exibirAtividadesConcluidas:
                Boolean(dados.exibirAtividadesConcluidas)

        });

    }


    /* =====================================================
       NOTIFICAÇÕES
       ===================================================== */

    function notificacoesAtivas() {

        return Boolean(obterTodas().notificacoesAtivas);

    }


    function definirNotificacoes(ativar) {

        return salvar({

            notificacoesAtivas: Boolean(ativar)

        });

    }


    /* =====================================================
       EXPORTAR TODOS OS DADOS
       ===================================================== */

    function exportarBackup() {

        try {

            const dados = {

                sistema: "Central da Embaixada",

                versao: "1.0",

                dataExportacao: new Date().toISOString(),

                atividades: ArmazenamentoER.listarAtividades(),

                embaixadores: ArmazenamentoER.listarEmbaixadores(),

                configuracoes: obterTodas(),

                planejamento: PlanejamentoER.listarTodos()

            };

            const arquivo = new Blob(

                [JSON.stringify(dados, null, 4)],

                { type: "application/json" }

            );

            const endereco = URL.createObjectURL(arquivo);

            const link = document.createElement("a");

            link.href = endereco;

            link.download = "backup_central_embaixada.json";

            document.body.appendChild(link);

            link.click();

            link.remove();

            URL.revokeObjectURL(endereco);

            return true;

        } catch (erro) {

            console.error(
                "Erro ao exportar backup:",
                erro
            );

            return false;

        }

    }


    /* =====================================================
       IMPORTAR BACKUP
       ===================================================== */

    function importarBackup(arquivo) {

        return new Promise(function (resolve, reject) {

            if (!arquivo) {

                reject(new Error("Nenhum arquivo selecionado."));

                return;

            }

            const leitor = new FileReader();

            leitor.onload = function () {

                try {

                    const dados = JSON.parse(leitor.result);

                    if (
                        !dados ||
                        !Array.isArray(dados.atividades) ||
                        !Array.isArray(dados.embaixadores) ||
                        !Array.isArray(dados.planejamento)
                    ) {

                        throw new Error(
                            "O arquivo não possui uma estrutura de backup válida."
                        );

                    }

                    const resultado = ArmazenamentoER.importarDados({

                        atividades: dados.atividades,

                        embaixadores: dados.embaixadores,

                        configuracoes: dados.configuracoes || {}

                    });

                    if (!resultado) {

                        throw new Error(
                            "Não foi possível importar os dados principais."
                        );

                    }

                    // Restaura o planejamento separadamente.

                    const chavePlanejamento = "central_er_planejamento";

                    localStorage.setItem(

                        chavePlanejamento,

                        JSON.stringify(dados.planejamento)

                    );

                    document.dispatchEvent(

                        new CustomEvent("atividadesAtualizadas")

                    );

                    document.dispatchEvent(

                        new CustomEvent("embaixadoresAtualizados")

                    );

                    document.dispatchEvent(

                        new CustomEvent("planejamentoAtualizado")

                    );

                    document.dispatchEvent(

                        new CustomEvent("configuracoesAtualizadas")

                    );

                    resolve(true);

                } catch (erro) {

                    reject(erro);

                }

            };

            leitor.onerror = function () {

                reject(
                    new Error("Não foi possível ler o arquivo.")
                );

            };

            leitor.readAsText(arquivo);

        });

    }


    /* =====================================================
       LIMPAR DADOS DA APLICAÇÃO
       ===================================================== */

    function limparDados() {

        const confirmar = confirm(

            "ATENÇÃO!\n\n" +

            "Esta operação apagará os dados armazenados " +

            "nesta instalação da Central da Embaixada.\n\n" +

            "Deseja realmente continuar?"

        );

        if (!confirmar) return false;

        try {

            localStorage.removeItem("central_er_atividades");

            localStorage.removeItem("central_er_embaixadores");

            localStorage.removeItem("central_er_configuracoes");

            localStorage.removeItem("central_er_planejamento");

            location.reload();

            return true;

        } catch (erro) {

            console.error(
                "Erro ao limpar os dados:",
                erro
            );

            return false;

        }

    }


    /* =====================================================
       API PÚBLICA
       ===================================================== */

    return {

        obterTodas,

        salvar,

        obterIdentificacao,

        salvarIdentificacao,

        obterAnoPlanejamento,

        definirAnoPlanejamento,

        obterPreferenciasCalendario,

        salvarPreferenciasCalendario,

        notificacoesAtivas,

        definirNotificacoes,

        exportarBackup,

        importarBackup,

        limparDados

    };

})();


/* =========================================================
   DISPONIBILIZAR GLOBALMENTE
   ========================================================= */

window.ConfiguracoesER = ConfiguracoesER;


console.log("Módulo de configurações da Central ER carregado.");