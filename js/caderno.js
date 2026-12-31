/* =====================================================
   ÉTICA CRISTÃ
   LABORATÓRIO DE PENSAMENTO

   MÓDULO: CADERNO DE REFLEXÕES

   Funções:
   - Salvar reflexões
   - Recuperar anotações
   - Limpar anotações
   - Salvar automaticamente
===================================================== */

(function () {

    "use strict";

    /* =================================================
       01. CONFIGURAÇÕES
    ================================================= */

    const campo = document.getElementById("resposta-reflexao");

    if (!campo) {
        return;
    }

    const chave = "etica-crista:caderno:" +
        window.location.pathname +
        ":resposta-reflexao";


    /* =================================================
       02. CRIAÇÃO DOS CONTROLES
    ================================================= */

    const area = document.createElement("div");

    area.className = "caderno-controles";

    area.innerHTML = `

        <div class="caderno-acoes">

            <button
                type="button"
                id="salvar-reflexao"
                class="caderno-btn-salvar">

                Salvar reflexão

            </button>

            <button
                type="button"
                id="limpar-reflexao"
                class="caderno-btn-limpar">

                Limpar

            </button>

        </div>

        <p
            id="status-caderno"
            class="caderno-status"
            aria-live="polite">

            Suas anotações ainda não foram salvas.

        </p>

    `;

    campo.insertAdjacentElement("afterend", area);


    /* =================================================
       03. ELEMENTOS
    ================================================= */

    const botaoSalvar = document.getElementById(
        "salvar-reflexao"
    );

    const botaoLimpar = document.getElementById(
        "limpar-reflexao"
    );

    const status = document.getElementById(
        "status-caderno"
    );


    /* =================================================
       04. MENSAGENS DO CADERNO
    ================================================= */

    function informar(mensagem, tipo = "normal") {

        status.textContent = mensagem;

        status.className = "caderno-status";

        if (tipo === "sucesso") {
            status.classList.add("sucesso");
        }

        if (tipo === "erro") {
            status.classList.add("erro");
        }

    }


    /* =================================================
       05. RECUPERAR ANOTAÇÃO
    ================================================= */

    function recuperarReflexao() {

        try {

            const anotacao = localStorage.getItem(chave);

            if (anotacao !== null) {

                campo.value = anotacao;

                informar(
                    "Sua reflexão anterior foi recuperada.",
                    "sucesso"
                );

            }

        } catch (erro) {

            informar(
                "Não foi possível recuperar suas anotações.",
                "erro"
            );

            console.error(
                "Erro ao recuperar reflexão:",
                erro
            );

        }

    }


    /* =================================================
       06. SALVAR ANOTAÇÃO
    ================================================= */

    function salvarReflexao() {

        const texto = campo.value.trim();

        try {

            if (texto === "") {

                localStorage.removeItem(chave);

                informar(
                    "O campo está vazio. Não há reflexão para salvar."
                );

                return;

            }

            localStorage.setItem(chave, texto);

            informar(
                "Reflexão salva com sucesso!",
                "sucesso"
            );

        } catch (erro) {

            informar(
                "Não foi possível salvar. Verifique o armazenamento do navegador.",
                "erro"
            );

            console.error(
                "Erro ao salvar reflexão:",
                erro
            );

        }

    }


    /* =================================================
       07. LIMPAR ANOTAÇÃO
    ================================================= */

    function limparReflexao() {

        const confirmar = window.confirm(
            "Deseja realmente apagar esta reflexão?"
        );

        if (!confirmar) {
            return;
        }

        try {

            localStorage.removeItem(chave);

            campo.value = "";

            informar(
                "Sua reflexão foi apagada."
            );

            campo.focus();

        } catch (erro) {

            informar(
                "Não foi possível apagar a anotação.",
                "erro"
            );

            console.error(
                "Erro ao limpar reflexão:",
                erro
            );

        }

    }


    /* =================================================
       08. SALVAMENTO AUTOMÁTICO
    ================================================= */

    let temporizador = null;

    campo.addEventListener("input", function () {

        informar(
            "Você tem alterações não salvas."
        );

        clearTimeout(temporizador);

        temporizador = setTimeout(function () {

            salvarReflexao();

        }, 2000);

    });


    /* =================================================
       09. EVENTOS DOS BOTÕES
    ================================================= */

    botaoSalvar.addEventListener(
        "click",
        salvarReflexao
    );

    botaoLimpar.addEventListener(
        "click",
        limparReflexao
    );


    /* =================================================
       10. ESTILO DOS CONTROLES
    ================================================= */

    const estilo = document.createElement("style");

    estilo.textContent = `

        .caderno-controles {
            margin-top: 18px;
            width: 100%;
        }

        .caderno-acoes {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            align-items: center;
        }

        .caderno-acoes button {
            border: 2px solid #173653;
            border-radius: 9px;
            padding: 12px 20px;
            font-family: 'Inter', sans-serif;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
            transition: 0.25s ease;
        }

        .caderno-btn-salvar {
            background: #176B45;
            color: #FFFFFF;
        }

        .caderno-btn-salvar:hover {
            background: #10452F;
            transform: translateY(-2px);
        }

        .caderno-btn-limpar {
            background: #F8E8E9;
            color: #A52632;
        }

        .caderno-btn-limpar:hover {
            background: #A52632;
            color: #FFFFFF;
        }

        .caderno-status {
            margin-top: 12px;
            font-family: 'Inter', sans-serif;
            font-size: 0.88rem;
            color: #52616B;
        }

        .caderno-status.sucesso {
            color: #176B45;
            font-weight: 700;
        }

        .caderno-status.erro {
            color: #A52632;
            font-weight: 700;
        }

        @media (max-width: 480px) {

            .caderno-acoes {
                flex-direction: column;
                align-items: stretch;
            }

            .caderno-acoes button {
                width: 100%;
            }

        }

    `;

    document.head.appendChild(estilo);


    /* =================================================
       11. INICIALIZAÇÃO
    ================================================= */

    recuperarReflexao();

    console.log(
        "Ética Cristã: Caderno de reflexões iniciado."
    );

})();