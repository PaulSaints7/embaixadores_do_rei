/* =========================================================
   BIBLIOTECA DIGITAL DE INSTRUÇÕES E MANUAIS
   EMBAIXADORES DO REI

   Arquivo: navegacao.js
   Funções:
   - Navegação suave entre capítulos
   - Botão de impressão
   - Botão voltar ao topo
   - Recursos de acessibilidade
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. NAVEGAÇÃO SUAVE PELOS CAPÍTULOS
       ===================================================== */

    const linksInternos = document.querySelectorAll(
        'a[href^="#"]'
    );

    linksInternos.forEach(link => {

        link.addEventListener("click", event => {

            const destino = link.getAttribute("href");

            if (!destino || destino === "#") {
                return;
            }

            const elemento = document.querySelector(destino);

            if (!elemento) {
                return;
            }

            event.preventDefault();

            elemento.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "start"
            });

            // Atualiza a identificação do capítulo na URL.
            history.replaceState(null, "", destino);

        });

    });


    /* =====================================================
       2. BOTÃO DE IMPRESSÃO
       ===================================================== */

    const conteudoManual = document.querySelector(
        ".conteudo-manual"
    );

    if (conteudoManual) {

        let botaoImprimir = document.querySelector(
            ".botao-imprimir"
        );

        if (!botaoImprimir) {

            botaoImprimir = document.createElement("button");

            botaoImprimir.type = "button";
            botaoImprimir.className = "botao-imprimir";

            botaoImprimir.innerHTML = `
                <span aria-hidden="true">🖨</span>
                Imprimir / Salvar em PDF
            `;

            botaoImprimir.setAttribute(
                "aria-label",
                "Imprimir ou salvar este manual em PDF"
            );

            const controles = document.createElement("div");

            controles.className = "controles-manual";

            controles.appendChild(botaoImprimir);

            conteudoManual.insertBefore(
                controles,
                conteudoManual.firstChild
            );

        }

        botaoImprimir.addEventListener("click", () => {
            window.print();
        });

    }


    /* =====================================================
       3. BOTÃO VOLTAR AO TOPO
       ===================================================== */

    let botaoTopo = document.querySelector(
        ".botao-topo"
    );

    if (!botaoTopo) {

        botaoTopo = document.createElement("button");

        botaoTopo.type = "button";
        botaoTopo.className = "botao-topo";

        botaoTopo.innerHTML = `
            <span aria-hidden="true">↑</span>
        `;

        botaoTopo.setAttribute(
            "aria-label",
            "Voltar ao início da página"
        );

        botaoTopo.setAttribute(
            "title",
            "Voltar ao topo"
        );

        document.body.appendChild(botaoTopo);

    }

    botaoTopo.addEventListener("click", () => {

        const movimentoReduzido = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: movimentoReduzido ? "auto" : "smooth"
        });

    });


    /* =====================================================
       4. EXIBIÇÃO DO BOTÃO VOLTAR AO TOPO
       ===================================================== */

    function atualizarBotaoTopo() {

        if (window.scrollY > 400) {

            botaoTopo.classList.add("visivel");

        } else {

            botaoTopo.classList.remove("visivel");

        }

    }

    window.addEventListener(
        "scroll",
        atualizarBotaoTopo,
        { passive: true }
    );

    atualizarBotaoTopo();


    /* =====================================================
       5. IDENTIFICAÇÃO DO ANO ATUAL
       ===================================================== */

    const anoAtual = document.querySelector("#ano-atual");

    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }


    /* =====================================================
       6. ACESSIBILIDADE DOS ELEMENTOS
       ===================================================== */

    document.querySelectorAll("img").forEach(imagem => {

        if (!imagem.hasAttribute("loading")) {
            imagem.setAttribute("loading", "lazy");
        }

    });


    /* =====================================================
       7. FINALIZAÇÃO
       ===================================================== */

    console.log(
        "Biblioteca ER: navegação carregada com sucesso."
    );

});