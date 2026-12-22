/* =========================================================
   VIRTUAL PIANO STUDIO
   Módulo: Teoria Musical
   Arquivo: js/teoria.js
   ========================================================= */

(() => {
    "use strict";

    document.addEventListener("DOMContentLoaded", iniciarTeoria);

    const notasMusicais = [
        { nome: "Dó", simbolo: "C", frequencia: 261.63 },
        { nome: "Dó sustenido", simbolo: "C#", frequencia: 277.18 },
        { nome: "Ré", simbolo: "D", frequencia: 293.66 },
        { nome: "Ré sustenido", simbolo: "D#", frequencia: 311.13 },
        { nome: "Mi", simbolo: "E", frequencia: 329.63 },
        { nome: "Fá", simbolo: "F", frequencia: 349.23 },
        { nome: "Fá sustenido", simbolo: "F#", frequencia: 369.99 },
        { nome: "Sol", simbolo: "G", frequencia: 392.00 },
        { nome: "Sol sustenido", simbolo: "G#", frequencia: 415.30 },
        { nome: "Lá", simbolo: "A", frequencia: 440.00 },
        { nome: "Lá sustenido", simbolo: "A#", frequencia: 466.16 },
        { nome: "Si", simbolo: "B", frequencia: 493.88 }
    ];

    const acordes = {
        "C": {
            nome: "Dó maior",
            notas: ["Dó", "Mi", "Sol"],
            intervalos: "1ª, 3ª maior e 5ª justa"
        },
        "Cm": {
            nome: "Dó menor",
            notas: ["Dó", "Mi♭", "Sol"],
            intervalos: "1ª, 3ª menor e 5ª justa"
        },
        "D": {
            nome: "Ré maior",
            notas: ["Ré", "Fá#", "Lá"],
            intervalos: "1ª, 3ª maior e 5ª justa"
        },
        "Dm": {
            nome: "Ré menor",
            notas: ["Ré", "Fá", "Lá"],
            intervalos: "1ª, 3ª menor e 5ª justa"
        },
        "E": {
            nome: "Mi maior",
            notas: ["Mi", "Sol#", "Si"],
            intervalos: "1ª, 3ª maior e 5ª justa"
        },
        "Em": {
            nome: "Mi menor",
            notas: ["Mi", "Sol", "Si"],
            intervalos: "1ª, 3ª menor e 5ª justa"
        },
        "F": {
            nome: "Fá maior",
            notas: ["Fá", "Lá", "Dó"],
            intervalos: "1ª, 3ª maior e 5ª justa"
        },
        "G": {
            nome: "Sol maior",
            notas: ["Sol", "Si", "Ré"],
            intervalos: "1ª, 3ª maior e 5ª justa"
        },
        "Am": {
            nome: "Lá menor",
            notas: ["Lá", "Dó", "Mi"],
            intervalos: "1ª, 3ª menor e 5ª justa"
        },
        "Bdim": {
            nome: "Si diminuto",
            notas: ["Si", "Ré", "Fá"],
            intervalos: "1ª, 3ª menor e 5ª diminuta"
        }
    };

    const escalas = {
        maior: {
            nome: "Escala maior",
            exemplo: "Dó maior",
            notas: ["Dó", "Ré", "Mi", "Fá", "Sol", "Lá", "Si"],
            intervalos: "Tom – Tom – Semitom – Tom – Tom – Tom – Semitom"
        },
        menor: {
            nome: "Escala menor natural",
            exemplo: "Lá menor",
            notas: ["Lá", "Si", "Dó", "Ré", "Mi", "Fá", "Sol"],
            intervalos: "Tom – Semitom – Tom – Tom – Semitom – Tom – Tom"
        }
    };

    let pontuacao = 0;
    let perguntaAtual = null;

    function iniciarTeoria() {
        const botaoNotas = document.getElementById("btn-notas");
        const botaoAcordes = document.getElementById("btn-acordes");
        const botaoEscalas = document.getElementById("btn-escalas");
        const botaoAprendizagem = document.getElementById("btn-aprendizagem");

        const modal = document.getElementById("modal-didatico");
        const fecharModal = document.getElementById("fechar-modal");
        const conteudoModal = document.getElementById("conteudo-modal");

        if (!modal || !conteudoModal) {
            console.warn("Virtual Piano Studio: modal didático não encontrado.");
            return;
        }

        botaoNotas?.addEventListener("click", mostrarNotas);
        botaoAcordes?.addEventListener("click", mostrarAcordes);
        botaoEscalas?.addEventListener("click", mostrarEscalas);
        botaoAprendizagem?.addEventListener("click", iniciarAprendizagem);

        fecharModal?.addEventListener("click", fechar);

        modal.addEventListener("click", (evento) => {
            if (evento.target === modal) {
                fechar();
            }
        });

        document.addEventListener("keydown", (evento) => {
            if (evento.key === "Escape") {
                fechar();
            }
        });

        function abrir() {
            modal.classList.add("ativo");
            modal.setAttribute("aria-hidden", "false");
        }

        function fechar() {
            modal.classList.remove("ativo");
            modal.setAttribute("aria-hidden", "true");
        }

        function exibirConteudo(html) {
            conteudoModal.innerHTML = html;
            abrir();
        }

        function mostrarNotas() {
            const linhas = notasMusicais.map(nota => `
                <tr>
                    <td>${nota.nome}</td>
                    <td>${nota.simbolo}</td>
                    <td>${nota.frequencia.toFixed(2)} Hz</td>
                </tr>
            `).join("");

            exibirConteudo(`
                <h2>As notas musicais</h2>

                <p>
                    A música ocidental utiliza sete notas naturais:
                    Dó, Ré, Mi, Fá, Sol, Lá e Si.
                </p>

                <p>
                    Entre essas notas também existem alterações
                    chamadas sustenidos (#) e bemóis (♭).
                </p>

                <div class="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Nota</th>
                                <th>Símbolo</th>
                                <th>Frequência aproximada</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${linhas}
                        </tbody>
                    </table>
                </div>

                <div class="dica-musical">
                    <strong>Você sabia?</strong>
                    <p>
                        A frequência de referência para a nota Lá
                        da quarta oitava é 440 Hz. Ela é utilizada
                        como padrão de afinação.
                    </p>
                </div>
            `);
        }

        function mostrarAcordes() {
            const opcoes = Object.entries(acordes).map(([codigo, acorde]) => `
                <button class="botao-secundario botao-acorde"
                        data-acorde="${codigo}">
                    ${codigo}
                </button>
            `).join("");

            exibirConteudo(`
                <h2>Conhecendo os acordes</h2>

                <p>
                    Um acorde é formado pela combinação de três
                    ou mais notas musicais tocadas simultaneamente.
                </p>

                <p>Selecione um acorde para conhecer sua formação:</p>

                <div class="lista-acordes">
                    ${opcoes}
                </div>

                <div id="detalhes-acorde" class="dica-musical">
                    <p>Escolha um acorde acima para visualizar suas notas.</p>
                </div>
            `);

            conteudoModal.querySelectorAll("[data-acorde]").forEach(botao => {
                botao.addEventListener("click", () => {
                    const acorde = acordes[botao.dataset.acorde];

                    document.getElementById("detalhes-acorde").innerHTML = `
                        <h3>${acorde.nome}</h3>

                        <p><strong>Notas:</strong> ${acorde.notas.join(" – ")}</p>

                        <p><strong>Formação:</strong> ${acorde.intervalos}</p>
                    `;
                });
            });
        }

        function mostrarEscalas() {
            const conteudo = Object.values(escalas).map(escala => `
                <div class="card-escala">
                    <h3>${escala.nome}</h3>

                    <p><strong>Exemplo:</strong> ${escala.exemplo}</p>

                    <p><strong>Notas:</strong></p>

                    <div class="notas-escala">
                        ${escala.notas.map(nota => `
                            <span>${nota}</span>
                        `).join("")}
                    </div>

                    <p>
                        <strong>Intervalos:</strong><br>
                        ${escala.intervalos}
                    </p>
                </div>
            `).join("");

            exibirConteudo(`
                <h2>Conhecendo as escalas</h2>

                <p>
                    Uma escala musical é uma sequência organizada
                    de notas que segue determinado padrão de intervalos.
                </p>

                ${conteudo}

                <div class="dica-musical">
                    <strong>Experimente!</strong>
                    <p>
                        Toque as notas de cada escala no teclado
                        e perceba como elas se relacionam.
                    </p>
                </div>
            `);
        }

        function iniciarAprendizagem() {
            pontuacao = 0;

            exibirConteudo(`
                <h2>Desafio musical</h2>

                <p>
                    Vamos testar seus conhecimentos sobre as
                    notas musicais!
                </p>

                <div class="pontuacao-aprendizagem">
                    Pontuação: <strong id="pontuacao-quiz">0</strong>
                </div>

                <div id="area-pergunta"></div>
            `);

            novaPergunta();
        }

        function novaPergunta() {
            const indice = Math.floor(Math.random() * notasMusicais.length);
            perguntaAtual = notasMusicais[indice];

            const alternativas = [...notasMusicais]
                .sort(() => Math.random() - 0.5)
                .slice(0, 4);

            if (!alternativas.some(nota => nota.simbolo === perguntaAtual.simbolo)) {
                alternativas[Math.floor(Math.random() * 4)] = perguntaAtual;
            }

            alternativas.sort(() => Math.random() - 0.5);

            const areaPergunta = document.getElementById("area-pergunta");

            if (!areaPergunta) return;

            areaPergunta.innerHTML = `
                <div class="pergunta-musical">
                    <h3>Qual é o símbolo desta nota?</h3>

                    <div class="nota-desafio">
                        ${perguntaAtual.nome}
                    </div>

                    <div class="alternativas-quiz">
                        ${alternativas.map(nota => `
                            <button class="botao-secundario alternativa-quiz"
                                    data-resposta="${nota.simbolo}">
                                ${nota.simbolo}
                            </button>
                        `).join("")}
                    </div>

                    <p id="resultado-quiz" aria-live="polite"></p>

                    <button id="nova-pergunta" class="botao-principal" disabled>
                        Próxima pergunta
                    </button>
                </div>
            `;

            areaPergunta.querySelectorAll("[data-resposta]").forEach(botao => {
                botao.addEventListener("click", () => {
                    responderPergunta(botao);
                });
            });

            document.getElementById("nova-pergunta")
                ?.addEventListener("click", novaPergunta);
        }

        function responderPergunta(botao) {
            const resultado = document.getElementById("resultado-quiz");
            const botaoProximo = document.getElementById("nova-pergunta");

            if (!resultado || !botaoProximo) return;

            const alternativas = conteudoModal.querySelectorAll("[data-resposta]");

            alternativas.forEach(alternativa => {
                alternativa.disabled = true;
            });

            if (botao.dataset.resposta === perguntaAtual.simbolo) {
                pontuacao++;

                resultado.innerHTML = `
                    <span class="resposta-correta">
                        Muito bem! Resposta correta!
                    </span>
                `;
            } else {
                resultado.innerHTML = `
                    <span class="resposta-incorreta">
                        Não foi dessa vez! A resposta correta é
                        ${perguntaAtual.simbolo}.
                    </span>
                `;
            }

            const visorPontuacao = document.getElementById("pontuacao-quiz");

            if (visorPontuacao) {
                visorPontuacao.textContent = pontuacao;
            }

            botaoProximo.disabled = false;
        }
    }

    window.TeoriaMusical = {
        notas: notasMusicais,
        acordes,
        escalas
    };

})();