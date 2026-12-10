/* =====================================================
   BIBLIOTECA DIGITAL DE INSTRUÇÕES
   EMBAIXADORES DO REI

   Arquivo: biblioteca.js
   Função: Funcionalidades da página principal
   ===================================================== */


document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       1. BOTÃO DE IMPRESSÃO
       ===================================== */

    const botaoImprimir = document.createElement("button");

    botaoImprimir.type = "button";
    botaoImprimir.innerHTML = "🖨️ Imprimir biblioteca";
    botaoImprimir.className = "botao-imprimir";

    botaoImprimir.addEventListener("click", function () {

        window.print();

    });


    const rodape = document.querySelector(".rodape");

    if (rodape) {

        const areaImpressao = document.createElement("div");

        areaImpressao.className = "area-impressao";

        areaImpressao.appendChild(botaoImprimir);

        rodape.insertBefore(areaImpressao, rodape.firstChild);

    }


    /* =====================================
       2. BOTÃO VOLTAR AO TOPO
       ===================================== */

    const botaoTopo = document.createElement("button");

    botaoTopo.type = "button";
    botaoTopo.innerHTML = "↑";
    botaoTopo.className = "botao-topo";

    botaoTopo.setAttribute("aria-label", "Voltar ao início da página");

    document.body.appendChild(botaoTopo);


    botaoTopo.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });


    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            botaoTopo.classList.add("visivel");

        } else {

            botaoTopo.classList.remove("visivel");

        }

    });


    /* =====================================
       3. NAVEGAÇÃO SUAVE
       ===================================== */

    const linksInternos = document.querySelectorAll(
        'a[href^="#"]'
    );

    linksInternos.forEach(function (link) {

        link.addEventListener("click", function (evento) {

            const destino = link.getAttribute("href");

            if (destino === "#") return;

            const elemento = document.querySelector(destino);

            if (elemento) {

                evento.preventDefault();

                elemento.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });


    /* =====================================
       4. IDENTIFICAÇÃO DOS MANUAIS
       ===================================== */

    const manuais = document.querySelectorAll(".card-manual");


    manuais.forEach(function (manual, indice) {

        manual.setAttribute("data-manual", indice + 1);

        manual.setAttribute("tabindex", "0");

    });


    /* =====================================
       5. EFEITO DE ENTRADA DOS CARDS
       ===================================== */

    if ("IntersectionObserver" in window) {

        const observador = new IntersectionObserver(

            function (entradas, observador) {

                entradas.forEach(function (entrada) {

                    if (entrada.isIntersecting) {

                        entrada.target.classList.add("manual-visivel");

                        observador.unobserve(entrada.target);

                    }

                });

            },

            {

                threshold: 0.12

            }

        );


        manuais.forEach(function (manual) {

            observador.observe(manual);

        });

    } else {

        manuais.forEach(function (manual) {

            manual.classList.add("manual-visivel");

        });

    }


    /* =====================================
       6. ANO ATUAL NO RODAPÉ
       ===================================== */

    const anoAtual = new Date().getFullYear();

    const rodapeTexto = document.querySelector(".rodape small");

    if (rodapeTexto) {

        rodapeTexto.textContent =
            "Material complementar de apoio às Embaixadas do Rei. © " +
            anoAtual;

    }


    /* =====================================
       7. IDENTIFICAÇÃO DE LINKS
       ===================================== */

    const linksManuais = document.querySelectorAll(
        ".card-manual a"
    );


    linksManuais.forEach(function (link) {

        link.setAttribute("aria-label",
            "Abrir " + link.closest(".card-manual").querySelector("h3").textContent
        );

    });


    console.log(
        "Biblioteca Digital dos Embaixadores do Rei carregada."
    );


});
