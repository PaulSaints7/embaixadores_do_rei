/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: RUTE

   Arquivo: js/quizzes/antigo-testamento/rute.js

   Níveis:
   - Fácil
   - Intermediário
   - Difícil

   Total: 30 questões
   Cadastro imediato para carregamento dinâmico.
========================================================== */

(function () {

    "use strict";

    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    if (
        !window.BIBLOS ||
        typeof window.BIBLOS.cadastrarQuestionario !== "function"
    ) {
        console.error(
            "BIBLOS: sistema de questionários indisponível para Rute."
        );
        return;
    }

    const BIBLOS = window.BIBLOS;


    /* ======================================================
       02. NÍVEL FÁCIL
    ====================================================== */

    const facil = [

        {
            pergunta: "Em qual parte da Bíblia encontramos o livro de Rute?",
            alternativas: [
                "No Novo Testamento",
                "No Antigo Testamento",
                "Entre os livros proféticos maiores",
                "Depois do livro de Salmos"
            ],
            resposta: 1,
            explicacao: "Rute faz parte do Antigo Testamento e está situado entre Juízes e 1 Samuel."
        },

        {
            pergunta: "Durante o governo de quem acontece a história de Rute?",
            alternativas: [
                "Dos reis de Israel",
                "Dos juízes",
                "Dos profetas",
                "Dos sacerdotes do templo"
            ],
            resposta: 1,
            explicacao: "Rute 1:1 situa os acontecimentos nos dias em que julgavam os juízes em Israel."
        },

        {
            pergunta: "Qual era o nome da mulher que se tornou sogra de Rute?",
            alternativas: [
                "Ana",
                "Miriã",
                "Noemi",
                "Débora"
            ],
            resposta: 2,
            explicacao: "Noemi era a sogra de Rute e desempenha papel central na narrativa (Rute 1:2-4)."
        },

        {
            pergunta: "De qual região Rute era natural?",
            alternativas: [
                "Moabe",
                "Egito",
                "Babilônia",
                "Filístia"
            ],
            resposta: 0,
            explicacao: "Rute era moabita e vivia em Moabe antes de acompanhar Noemi até Belém (Rute 1:4,22)."
        },

        {
            pergunta: "Por que Noemi e sua família deixaram Belém inicialmente?",
            alternativas: [
                "Por causa de uma guerra",
                "Por causa de uma perseguição religiosa",
                "Por causa de uma fome",
                "Por causa de uma ordem do rei"
            ],
            resposta: 2,
            explicacao: "Uma fome atingiu a região de Belém de Judá, levando Elimeleque e sua família a morar em Moabe (Rute 1:1-2)."
        },

        {
            pergunta: "Qual era o nome do marido de Noemi?",
            alternativas: [
                "Boaz",
                "Elimeleque",
                "Malom",
                "Quiliom"
            ],
            resposta: 1,
            explicacao: "Elimeleque era o marido de Noemi. Seus filhos eram Malom e Quiliom (Rute 1:2)."
        },

        {
            pergunta: "Como se chamava a outra nora de Noemi?",
            alternativas: [
                "Orfa",
                "Raquel",
                "Tamar",
                "Abigail"
            ],
            resposta: 0,
            explicacao: "Orfa e Rute eram as duas noras de Noemi, ambas moabitas (Rute 1:4)."
        },

        {
            pergunta: "Qual das noras decidiu acompanhar Noemi até Belém?",
            alternativas: [
                "Orfa",
                "Rute",
                "As duas",
                "Nenhuma delas"
            ],
            resposta: 1,
            explicacao: "Rute permaneceu com Noemi, enquanto Orfa retornou ao seu povo (Rute 1:14-18)."
        },

        {
            pergunta: "Em qual cidade Noemi e Rute chegaram?",
            alternativas: [
                "Jerusalém",
                "Hebrom",
                "Belém",
                "Jericó"
            ],
            resposta: 2,
            explicacao: "Noemi e Rute chegaram a Belém no início da colheita da cevada (Rute 1:19,22)."
        },

        {
            pergunta: "Qual era o nome do homem que se tornou marido de Rute?",
            alternativas: [
                "Boaz",
                "Elimeleque",
                "Malom",
                "Obede"
            ],
            resposta: 0,
            explicacao: "Boaz casou-se com Rute e tornou-se o resgatador da família de Elimeleque (Rute 4:9-13)."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual foi a declaração de fidelidade de Rute a Noemi?",
            alternativas: [
                "Voltarei para Moabe quando você morrer",
                "Seu povo será meu povo, e seu Deus será meu Deus",
                "Seguirei apenas os costumes de Israel",
                "Não permanecerei mais em sua companhia"
            ],
            resposta: 1,
            explicacao: "Rute declarou sua lealdade a Noemi e sua identificação com o povo e o Deus de Israel (Rute 1:16-17)."
        },

        {
            pergunta: "Qual nome Noemi pediu que as mulheres de Belém usassem para chamá-la?",
            alternativas: [
                "Sara",
                "Mara",
                "Raquel",
                "Ester"
            ],
            resposta: 1,
            explicacao: "Noemi pediu que a chamassem de Mara, dizendo que o Todo-Poderoso havia tornado sua vida amarga (Rute 1:20)."
        },

        {
            pergunta: "O que Rute fazia nos campos para conseguir alimento?",
            alternativas: [
                "Vendia tecidos",
                "Recolhia as espigas deixadas pelos trabalhadores",
                "Preparava refeições para os proprietários",
                "Cuidava dos animais"
            ],
            resposta: 1,
            explicacao: "Rute recolhia espigas deixadas para trás pelos ceifeiros, conforme a prática de respiga prevista na Lei (Rute 2:2-3; Levítico 19:9-10)."
        },

        {
            pergunta: "Qual era o parentesco de Boaz com a família de Elimeleque?",
            alternativas: [
                "Era um parente de Elimeleque",
                "Era irmão de Noemi",
                "Era filho de Elimeleque",
                "Era um sacerdote de Belém"
            ],
            resposta: 0,
            explicacao: "Boaz era parente da família do marido de Noemi, pertencendo ao círculo familiar relacionado ao resgate (Rute 2:1; 3:12)."
        },

        {
            pergunta: "Por que Boaz demonstrou bondade especial para com Rute?",
            alternativas: [
                "Porque desejava comprar suas terras",
                "Porque conhecia sua fidelidade a Noemi e seu cuidado com ela",
                "Porque Rute era uma mulher israelita",
                "Porque havia recebido uma ordem do sacerdote"
            ],
            resposta: 1,
            explicacao: "Boaz soube da dedicação de Rute a Noemi e reconheceu sua atitude de buscar refúgio sob as asas do Deus de Israel (Rute 2:11-12)."
        },

        {
            pergunta: "O que Boaz ordenou aos seus trabalhadores em relação a Rute?",
            alternativas: [
                "Que a impedissem de recolher espigas",
                "Que deixassem espigas de propósito para ela recolher",
                "Que exigissem pagamento pelo alimento",
                "Que a mandassem trabalhar em outra cidade"
            ],
            resposta: 1,
            explicacao: "Boaz orientou seus trabalhadores a deixarem espigas para Rute e a não a repreenderem (Rute 2:15-16)."
        },

        {
            pergunta: "Qual era uma das funções do resgatador no contexto familiar de Israel?",
            alternativas: [
                "Assumir o governo de uma tribo",
                "Proteger determinados direitos e interesses familiares",
                "Substituir o sumo sacerdote",
                "Conduzir os exércitos de Israel"
            ],
            resposta: 1,
            explicacao: "O resgatador, ou goel, podia atuar na preservação dos direitos familiares, incluindo questões relacionadas à propriedade e à continuidade da família (Levítico 25:25; Rute 4:3-6)."
        },

        {
            pergunta: "Por que Boaz informou Rute de que havia outro resgatador com prioridade?",
            alternativas: [
                "Porque não desejava ajudá-la",
                "Porque havia um parente mais próximo que tinha precedência no direito de resgate",
                "Porque Rute não poderia se casar novamente",
                "Porque Noemi havia proibido o casamento"
            ],
            resposta: 1,
            explicacao: "Boaz reconheceu que havia um parente mais próximo e respeitou a ordem de precedência antes de assumir o resgate (Rute 3:12-13)."
        },

        {
            pergunta: "Qual foi o nome do filho de Rute e Boaz?",
            alternativas: [
                "Jessé",
                "Obede",
                "Davi",
                "Salomão"
            ],
            resposta: 1,
            explicacao: "Rute deu à luz Obede, que se tornou pai de Jessé e avô do rei Davi (Rute 4:13,17)."
        },

        {
            pergunta: "Qual rei de Israel aparece na genealogia apresentada no final do livro?",
            alternativas: [
                "Saul",
                "Salomão",
                "Davi",
                "Ezequias"
            ],
            resposta: 2,
            explicacao: "A genealogia de Rute termina com Davi, demonstrando a ligação da família de Rute e Boaz com a linhagem real (Rute 4:17-22)."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual tema teológico é especialmente evidenciado pela história de Rute, apesar de a narrativa não apresentar intervenções miraculosas explícitas?",
            alternativas: [
                "A soberania divina atuando também por meio de acontecimentos cotidianos",
                "A impossibilidade de Deus agir fora do templo",
                "A superioridade espiritual de Israel sobre todas as nações",
                "A rejeição divina de pessoas estrangeiras"
            ],
            resposta: 0,
            explicacao: "A narrativa apresenta a providência divina por meio de decisões humanas, encontros, trabalho, fidelidade e circunstâncias comuns (Rute 2:3,12; 4:13-17)."
        },

        {
            pergunta: "Como a declaração de Rute em Rute 1:16 deve ser compreendida dentro da narrativa?",
            alternativas: [
                "Como uma promessa de enriquecimento pessoal",
                "Como uma expressão de lealdade a Noemi e de compromisso com o povo e o Deus de Israel",
                "Como uma declaração de que Moabe deveria governar Israel",
                "Como uma tentativa de assumir o sacerdócio"
            ],
            resposta: 1,
            explicacao: "A declaração reúne compromisso familiar, identificação comunitária e fidelidade religiosa, evidenciando a transformação da relação de Rute com o povo de Israel (Rute 1:16-17)."
        },

        {
            pergunta: "Qual relação existe entre a respiga praticada por Rute e a legislação de Israel?",
            alternativas: [
                "A respiga era proibida aos estrangeiros",
                "A legislação determinava que toda a colheita fosse entregue ao rei",
                "A Lei previa que parte da produção fosse deixada para pobres e estrangeiros",
                "A respiga era uma prática exclusiva dos sacerdotes"
            ],
            resposta: 2,
            explicacao: "A Lei orientava os proprietários a não recolherem toda a produção, deixando parte para o pobre e o estrangeiro (Levítico 19:9-10; Deuteronômio 24:19-22)."
        },

        {
            pergunta: "Qual aspecto da atitude de Boaz demonstra que sua atuação como resgatador não era simplesmente uma decisão sentimental?",
            alternativas: [
                "Ele ignorou os direitos do parente mais próximo",
                "Ele respeitou a precedência do outro resgatador e resolveu a questão publicamente",
                "Ele decidiu assumir sozinho a autoridade sobre Belém",
                "Ele exigiu que Rute abandonasse sua origem moabita"
            ],
            resposta: 1,
            explicacao: "Boaz respeitou o procedimento familiar e tratou da questão diante das testemunhas na porta da cidade (Rute 4:1-10)."
        },

        {
            pergunta: "Qual é a importância da genealogia de Rute 4:18-22 dentro do conjunto das Escrituras?",
            alternativas: [
                "Ela demonstra que Boaz foi o primeiro rei de Israel",
                "Ela conecta a história de Rute e Boaz à linhagem de Davi",
                "Ela apresenta todos os reis de Judá",
                "Ela substitui a genealogia de Abraão"
            ],
            resposta: 1,
            explicacao: "A genealogia conecta Perez a Davi, situando a história familiar de Rute na linhagem davídica (Rute 4:18-22)."
        },

        {
            pergunta: "Como a presença de Rute, uma mulher moabita, na genealogia de Davi contribui para a compreensão da narrativa?",
            alternativas: [
                "Mostra que a origem estrangeira de Rute não impediu sua participação na história do povo de Deus",
                "Ensina que todas as diferenças entre os povos foram eliminadas em Israel",
                "Demonstra que a Lei de Israel foi completamente abandonada",
                "Afirma que Rute assumiu o governo de Moabe"
            ],
            resposta: 0,
            explicacao: "Rute, embora estrangeira, é apresentada como mulher fiel e passa a integrar a linhagem de Davi, mostrando a atuação da providência divina na história de Israel (Rute 1:16; 4:13-22)."
        },

        {
            pergunta: "Qual é a relação entre a narrativa de Rute e a expressão bíblica hesed, frequentemente associada à bondade e à fidelidade?",
            alternativas: [
                "A narrativa destaca a lealdade e a bondade demonstradas nas relações entre Noemi, Rute e Boaz",
                "A palavra descreve exclusivamente os sacrifícios do templo",
                "O termo representa a condenação dos estrangeiros",
                "A palavra é utilizada apenas para designar a autoridade dos reis"
            ],
            resposta: 0,
            explicacao: "A narrativa evidencia a bondade leal nas relações humanas e a fidelidade divina, especialmente nas atitudes de Rute e Boaz (Rute 1:8; 2:20; 3:10)."
        },

        {
            pergunta: "Qual é a importância da afirmação de que o Senhor concedeu a Rute a capacidade de conceber?",
            alternativas: [
                "A narrativa atribui o nascimento de Obede apenas à capacidade humana",
                "O texto apresenta Deus como aquele que concede a vida e conduz a história familiar",
                "O nascimento de Obede foi considerado uma punição",
                "A afirmação demonstra que Boaz não participou da história"
            ],
            resposta: 1,
            explicacao: "Rute 4:13 atribui ao Senhor a concessão da concepção, destacando a ação divina na restauração da família de Noemi."
        },

        {
            pergunta: "Qual transformação é percebida na trajetória de Noemi ao longo do livro?",
            alternativas: [
                "Ela abandona definitivamente seu povo e retorna a Moabe",
                "Ela passa da experiência de perda e amargura para uma situação de restauração e esperança",
                "Ela se torna governante de Belém",
                "Ela rejeita Rute depois do casamento com Boaz"
            ],
            resposta: 1,
            explicacao: "Noemi começa a narrativa marcada pela perda, mas termina acolhendo Obede, cuja chegada é celebrada como sinal de restauração familiar (Rute 1:20-21; 4:14-17)."
        },

        {
            pergunta: "Considerando a relação entre Rute e a genealogia de Jesus em Mateus 1, qual afirmação é correta?",
            alternativas: [
                "Rute é apresentada como ancestral de Jesus por meio da linhagem de Davi",
                "Rute foi mãe de Davi e avó de Salomão",
                "Rute pertence exclusivamente à genealogia de José, filho de Jacó, no Egito",
                "Rute não possui qualquer relação com a genealogia messiânica"
            ],
            resposta: 0,
            explicacao: "Mateus 1:5 menciona Rute na genealogia de Jesus, conectando sua história à linhagem de Davi e à genealogia apresentada no Evangelho."
        }

    ];


    /* ======================================================
       05. CADASTRO IMEDIATO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario("rute", "facil", facil);

    BIBLOS.cadastrarQuestionario("rute", "intermediario", intermediario);

    BIBLOS.cadastrarQuestionario("rute", "dificil", dificil);


    console.log("BIBLOS: questionários de Rute carregados com sucesso.");

})();