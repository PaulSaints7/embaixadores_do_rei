
/* ==========================================================
   CENTRAL DA EMBAIXADA
   SISTEMA DE ARMAZENAMENTO DE DADOS
   ========================================================== */


/* ==========================================================
   1. CONFIGURAÇÕES
   ========================================================== */

const ArmazenamentoER = (() => {

    const CHAVES = {

        ATIVIDADES: "central_er_atividades",
        EMBAIXADORES: "central_er_embaixadores",
        CONFIGURACOES: "central_er_configuracoes"

    };


    const VERSAO = "1.0";


    /* ======================================================
       2. VERIFICAÇÃO DO ARMAZENAMENTO
       ====================================================== */

    function verificarDisponibilidade() {

        try {

            const teste = "__teste_armazenamento_er__";

            localStorage.setItem(teste, "ok");

            localStorage.removeItem(teste);

            return true;

        } catch (erro) {

            console.error(
                "Armazenamento indisponível:",
                erro
            );

            return false;

        }

    }


    /* ======================================================
       3. FUNÇÕES GERAIS
       ====================================================== */

    function obter(chave, valorPadrao = []) {

        try {

            const dados = localStorage.getItem(chave);

            if (!dados) {

                return valorPadrao;

            }

            return JSON.parse(dados);

        } catch (erro) {

            console.error(
                "Erro ao recuperar dados:",
                erro
            );

            return valorPadrao;

        }

    }


    function salvar(chave, dados) {

        try {

            localStorage.setItem(
                chave,
                JSON.stringify(dados)
            );

            return true;

        } catch (erro) {

            console.error(
                "Erro ao salvar dados:",
                erro
            );

            alert(
                "Não foi possível salvar os dados. " +
                "Verifique o espaço disponível no navegador."
            );

            return false;

        }

    }


    function gerarID() {

        if (window.crypto && crypto.randomUUID) {

            return crypto.randomUUID();

        }

        return (
            Date.now().toString(36) +
            Math.random().toString(36).substring(2, 10)
        );

    }


    /* ======================================================
       4. GERENCIAMENTO DE ATIVIDADES
       ====================================================== */

    function listarAtividades() {

        return obter(CHAVES.ATIVIDADES, []);

    }


    function buscarAtividade(id) {

        const atividades = listarAtividades();

        return atividades.find(
            atividade => atividade.id === id
        ) || null;

    }


    function adicionarAtividade(dados) {

        const atividades = listarAtividades();

        const novaAtividade = {

            id: gerarID(),

            titulo: dados.titulo,

            data: dados.data,

            horario: dados.horario || "",

            categoria: dados.categoria,

            descricao: dados.descricao || "",

            criadoEm: new Date().toISOString(),

            atualizadoEm: new Date().toISOString()

        };


        atividades.push(novaAtividade);


        if (!salvar(CHAVES.ATIVIDADES, atividades)) {

            return null;

        }


        return novaAtividade;

    }


    function atualizarAtividade(id, novosDados) {

        const atividades = listarAtividades();

        const indice = atividades.findIndex(
            atividade => atividade.id === id
        );


        if (indice === -1) {

            return false;

        }


        atividades[indice] = {

            ...atividades[indice],

            ...novosDados,

            id: id,

            atualizadoEm: new Date().toISOString()

        };


        return salvar(
            CHAVES.ATIVIDADES,
            atividades
        );

    }


    function excluirAtividade(id) {

        const atividades = listarAtividades();

        const atualizadas = atividades.filter(
            atividade => atividade.id !== id
        );


        if (atualizadas.length === atividades.length) {

            return false;

        }


        return salvar(
            CHAVES.ATIVIDADES,
            atualizadas
        );

    }


    function listarAtividadesPorData(data) {

        return listarAtividades().filter(
            atividade => atividade.data === data
        );

    }


    function contarAtividades() {

        return listarAtividades().length;

    }


    /* ======================================================
       5. GERENCIAMENTO DE EMBAIXADORES
       ====================================================== */

    function listarEmbaixadores() {

        return obter(CHAVES.EMBAIXADORES, []);

    }


    function buscarEmbaixador(id) {

        const embaixadores = listarEmbaixadores();

        return embaixadores.find(
            embaixador => embaixador.id === id
        ) || null;

    }


    function adicionarEmbaixador(dados) {

        const embaixadores = listarEmbaixadores();

        const novoEmbaixador = {

            id: gerarID(),

            nome: dados.nome || "",

            nascimento: dados.nascimento || "",

            endereco: dados.endereco || "",

            telefone: dados.telefone || "",

            responsavel: dados.responsavel || "",

            posto: dados.posto || "Escudeiro",

            dataIngresso: dados.dataIngresso || "",

            criadoEm: new Date().toISOString()

        };


        embaixadores.push(novoEmbaixador);


        if (!salvar(CHAVES.EMBAIXADORES, embaixadores)) {

            return null;

        }


        return novoEmbaixador;

    }


    function atualizarEmbaixador(id, novosDados) {

        const embaixadores = listarEmbaixadores();

        const indice = embaixadores.findIndex(
            embaixador => embaixador.id === id
        );


        if (indice === -1) {

            return false;

        }


        embaixadores[indice] = {

            ...embaixadores[indice],

            ...novosDados,

            id: id,

            atualizadoEm: new Date().toISOString()

        };


        return salvar(
            CHAVES.EMBAIXADORES,
            embaixadores
        );

    }


    function excluirEmbaixador(id) {

        const embaixadores = listarEmbaixadores();

        const atualizados = embaixadores.filter(
            embaixador => embaixador.id !== id
        );


        if (atualizados.length === embaixadores.length) {

            return false;

        }


        return salvar(
            CHAVES.EMBAIXADORES,
            atualizados
        );

    }


    function contarEmbaixadores() {

        return listarEmbaixadores().length;

    }


    /* ======================================================
       6. CONFIGURAÇÕES DA PLATAFORMA
       ====================================================== */

    function obterConfiguracoes() {

        return obter(
            CHAVES.CONFIGURACOES,
            {

                nomeEmbaixada: "Minha Embaixada",

                nomeConselheiro: "Conselheiro",

                anoPlanejamento: new Date().getFullYear(),

                versao: VERSAO

            }

        );

    }


    function salvarConfiguracoes(dados) {

        const atuais = obterConfiguracoes();

        const atualizadas = {

            ...atuais,

            ...dados,

            versao: VERSAO

        };


        return salvar(
            CHAVES.CONFIGURACOES,
            atualizadas
        );

    }


    /* ======================================================
       7. EXPORTAÇÃO DE DADOS
       ====================================================== */

    function exportarDados() {

        return {

            sistema: "Central da Embaixada",

            versao: VERSAO,

            dataExportacao: new Date().toISOString(),

            atividades: listarAtividades(),

            embaixadores: listarEmbaixadores(),

            configuracoes: obterConfiguracoes()

        };

    }


    /* ======================================================
       8. IMPORTAÇÃO DE DADOS
       ====================================================== */

    function importarDados(dados) {

        try {

            if (
                !dados ||
                !Array.isArray(dados.atividades) ||
                !Array.isArray(dados.embaixadores) ||
                typeof dados.configuracoes !== "object" ||
                dados.configuracoes === null
            ) {

                throw new Error("Arquivo de dados inválido.");

            }


            const atividadesSalvas = salvar(
                CHAVES.ATIVIDADES,
                dados.atividades
            );


            const embaixadoresSalvos = salvar(
                CHAVES.EMBAIXADORES,
                dados.embaixadores
            );


            const configuracoesSalvas = salvar(
                CHAVES.CONFIGURACOES,
                dados.configuracoes
            );


            return (
                atividadesSalvas &&
                embaixadoresSalvos &&
                configuracoesSalvas
            );

        } catch (erro) {

            console.error(
                "Erro na importação:",
                erro
            );

            return false;

        }

    }


    /* ======================================================
       9. LIMPEZA DOS DADOS
       ====================================================== */

    function limparDados() {

        const confirmacao = confirm(
            "ATENÇÃO!\n\n" +
            "Esta operação apagará todos os dados " +
            "da Central da Embaixada neste navegador.\n\n" +
            "Deseja realmente continuar?"
        );


        if (!confirmacao) {

            return false;

        }


        Object.values(CHAVES).forEach(chave => {

            localStorage.removeItem(chave);

        });


        return true;

    }


    /* ======================================================
       10. DISPONIBILIZAÇÃO DAS FUNÇÕES
       ====================================================== */

    return {

        verificarDisponibilidade,

        gerarID,

        listarAtividades,

        buscarAtividade,

        adicionarAtividade,

        atualizarAtividade,

        excluirAtividade,

        listarAtividadesPorData,

        contarAtividades,

        listarEmbaixadores,

        buscarEmbaixador,

        adicionarEmbaixador,

        atualizarEmbaixador,

        excluirEmbaixador,

        contarEmbaixadores,

        obterConfiguracoes,

        salvarConfiguracoes,

        exportarDados,

        importarDados,

        limparDados

    };


})();


/* ==========================================================
   11. INICIALIZAÇÃO
   ========================================================== */

if (ArmazenamentoER.verificarDisponibilidade()) {

    console.log(
        "Central da Embaixada: armazenamento disponível."
    );

} else {

    console.warn(
        "Central da Embaixada: armazenamento indisponível."
    );

}


/* ==========================================================
   FIM DO ARQUIVO
   ARMAZENAMENTO.JS
   ========================================================== */
