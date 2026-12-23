/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: JUÍZES

   Arquivo: js/quizzes/antigo-testamento/juizes.js

   Níveis:
   01. Fácil
   02. Intermediário
   03. Difícil

   Total: 30 questões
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
            "BIBLOS: sistema de questionários não encontrado."
        );
        return;
    }

    const BIBLOS = window.BIBLOS;


    /* ======================================================
       02. NÍVEL FÁCIL
    ====================================================== */

    const facil = [

        {
            pergunta: "Qual era a situação espiritual de Israel descrita no início do livro de Juízes?",

            alternativas: [
                "O povo permaneceu fiel ao Senhor durante todo o período",
                "O povo abandonou o Senhor e passou a servir outros deuses",
                "Israel estabeleceu imediatamente uma monarquia",
                "Todas as tribos retornaram ao Egito"
            ],

            resposta: 1,

            explicacao: "Após a morte da geração que conheceu as obras do Senhor, Israel passou a abandonar a aliança e a adorar outros deuses. Referência: Juízes 2:10-13."
        },

        {
            pergunta: "Quem foi o primeiro juiz mencionado no livro de Juízes?",

            alternativas: [
                "Gideão",
                "Eúde",
                "Otniel",
                "Sansão"
            ],

            resposta: 2,

            explicacao: "Otniel, filho de Quenaz e irmão mais novo de Calebe, foi levantado pelo Senhor para libertar Israel. Referência: Juízes 3:7-11."
        },

        {
            pergunta: "Qual juiz de Israel era canhoto e libertou o povo das mãos de Eglom, rei de Moabe?",

            alternativas: [
                "Eúde",
                "Baraque",
                "Jefté",
                "Tola"
            ],

            resposta: 0,

            explicacao: "Eúde, benjamita e canhoto, foi usado para libertar Israel da opressão de Eglom, rei de Moabe. Referência: Juízes 3:12-30."
        },

        {
            pergunta: "Qual mulher exerceu liderança em Israel como profetisa e juíza?",

            alternativas: [
                "Jael",
                "Débora",
                "Dalila",
                "Ana"
            ],

            resposta: 1,

            explicacao: "Débora era profetisa e julgava Israel. Ela convocou Baraque para enfrentar o exército de Sísera. Referência: Juízes 4:4-9."
        },

        {
            pergunta: "Quem acompanhou Débora na batalha contra o exército de Sísera?",

            alternativas: [
                "Gideão",
                "Jefté",
                "Baraque",
                "Sansão"
            ],

            resposta: 2,

            explicacao: "Baraque foi convocado por Débora para reunir homens das tribos de Naftali e Zebulom contra Sísera. Referência: Juízes 4:6-10."
        },

        {
            pergunta: "Qual mulher matou Sísera, comandante do exército de Jabim?",

            alternativas: [
                "Raabe",
                "Jael",
                "Débora",
                "Dalila"
            ],

            resposta: 1,

            explicacao: "Jael recebeu Sísera em sua tenda e o matou enquanto ele dormia. Referência: Juízes 4:17-22."
        },

        {
            pergunta: "Qual juiz foi chamado por Deus enquanto malhava trigo no lagar, escondendo-se dos midianitas?",

            alternativas: [
                "Gideão",
                "Jefté",
                "Sansão",
                "Abimeleque"
            ],

            resposta: 0,

            explicacao: "Gideão estava malhando trigo no lagar para escondê-lo dos midianitas quando recebeu o chamado do Senhor. Referência: Juízes 6:11-16."
        },

        {
            pergunta: "Qual sinal Gideão pediu ao Senhor utilizando um pedaço de lã?",

            alternativas: [
                "Que o fogo consumisse uma árvore",
                "Que o orvalho molhasse a lã enquanto o chão permanecesse seco, e depois o contrário",
                "Que o rio Jordão mudasse de direção",
                "Que uma estrela aparecesse durante o dia"
            ],

            resposta: 1,

            explicacao: "Gideão pediu sinais envolvendo o orvalho e a lã para confirmar a palavra recebida do Senhor. Referência: Juízes 6:36-40."
        },

        {
            pergunta: "Quantos homens permaneceram no exército de Gideão depois da seleção feita pelo Senhor?",

            alternativas: [
                "300",
                "500",
                "1.000",
                "10.000"
            ],

            resposta: 0,

            explicacao: "O Senhor reduziu o exército de Gideão a trezentos homens para que Israel reconhecesse que a vitória vinha de Deus. Referência: Juízes 7:2-7."
        },

        {
            pergunta: "Qual juiz ficou conhecido por sua força extraordinária?",

            alternativas: [
                "Otniel",
                "Eúde",
                "Sansão",
                "Tola"
            ],

            resposta: 2,

            explicacao: "Sansão recebeu força extraordinária do Senhor e julgou Israel durante vinte anos. Referência: Juízes 13:24-25; 15:20."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual sequência descreve o ciclo recorrente apresentado no livro de Juízes?",

            alternativas: [
                "Prosperidade, construção de cidades, monarquia e exílio",
                "Infidelidade, opressão, clamor do povo e libertação por um juiz",
                "Guerra, conquista, divisão do reino e restauração",
                "Jejum, sacrifício, coroação e expansão territorial"
            ],

            resposta: 1,

            explicacao: "O livro apresenta repetidamente o abandono do Senhor, a opressão por inimigos, o clamor de Israel e o levantamento de libertadores. Referência: Juízes 2:11-19."
        },

        {
            pergunta: "Por que o Senhor permitiu que algumas nações permanecessem na terra durante o período dos juízes?",

            alternativas: [
                "Porque havia desistido definitivamente de Israel",
                "Para provar Israel e revelar se obedeceria aos mandamentos do Senhor",
                "Para entregar toda a terra aos filisteus",
                "Porque Israel havia perdido todas as promessas"
            ],

            resposta: 1,

            explicacao: "Juízes explica que algumas nações foram deixadas para provar Israel e verificar sua fidelidade aos mandamentos do Senhor. Referência: Juízes 2:20-23; 3:1-4."
        },

        {
            pergunta: "Qual foi a principal razão apresentada para a redução do exército de Gideão?",

            alternativas: [
                "Israel não possuía armas suficientes",
                "O Senhor queria impedir que Israel atribuísse a vitória à própria força",
                "Gideão havia perdido a confiança dos soldados",
                "Os midianitas haviam abandonado a região"
            ],

            resposta: 1,

            explicacao: "Deus reduziu o exército para que Israel não se gloriasse dizendo que sua própria força havia produzido a vitória. Referência: Juízes 7:2-8."
        },

        {
            pergunta: "Qual foi a atitude de Gideão depois de derrotar os midianitas, quando o povo lhe ofereceu o governo hereditário?",

            alternativas: [
                "Aceitou imediatamente e fundou uma monarquia",
                "Declarou que o Senhor governaria Israel, mas posteriormente fez um éfode que se tornou uma armadilha",
                "Abandonou Israel e foi morar no Egito",
                "Entregou o governo aos midianitas"
            ],

            resposta: 1,

            explicacao: "Gideão recusou formalmente o governo hereditário, afirmando que o Senhor governaria Israel. Entretanto, fez um éfode que se tornou objeto de idolatria. Referência: Juízes 8:22-27."
        },

        {
            pergunta: "Quem foi Abimeleque e qual foi sua principal ação política?",

            alternativas: [
                "Filho de Gideão que procurou estabelecer-se como rei mediante violência",
                "Filho de Sansão que libertou Israel dos filisteus",
                "Sacerdote que reconstruiu o tabernáculo",
                "Juiz que derrotou os midianitas com trezentos homens"
            ],

            resposta: 0,

            explicacao: "Abimeleque, filho de Gideão com uma concubina de Siquém, buscou o poder e assassinou seus irmãos, com exceção de Jotão. Referência: Juízes 9:1-6."
        },

        {
            pergunta: "Qual foi a atitude de Jefté antes de enfrentar os amonitas?",

            alternativas: [
                "Recusou qualquer responsabilidade de liderança",
                "Enviou mensageiros e apresentou argumentos históricos sobre a posse da terra",
                "Entregou Gileade aos amonitas sem resistência",
                "Solicitou auxílio militar aos filisteus"
            ],

            resposta: 1,

            explicacao: "Jefté enviou mensageiros ao rei dos amonitas e apresentou uma defesa histórica da posse israelita da região. Referência: Juízes 11:12-28."
        },

        {
            pergunta: "Qual foi o voto precipitado feito por Jefté antes da batalha?",

            alternativas: [
                "Prometeu abandonar a liderança",
                "Prometeu oferecer ao Senhor aquele que saísse primeiro de sua casa para recebê-lo",
                "Prometeu entregar todas as cidades de Gileade",
                "Prometeu nunca mais participar de uma guerra"
            ],

            resposta: 1,

            explicacao: "Jefté fez um voto precipitado, comprometendo-se a oferecer ao Senhor o primeiro que saísse de sua casa. O texto relata a tragédia envolvendo sua filha. Referência: Juízes 11:30-40."
        },

        {
            pergunta: "Qual era a condição especial relacionada ao nascimento de Sansão?",

            alternativas: [
                "Ele seria sacerdote desde o nascimento",
                "Seria nazireu de Deus desde o ventre materno",
                "Seria rei de Israel desde a infância",
                "Seria criado na casa de um sacerdote egípcio"
            ],

            resposta: 1,

            explicacao: "O anjo anunciou que Sansão seria nazireu de Deus desde o ventre materno e começaria a libertar Israel dos filisteus. Referência: Juízes 13:2-5."
        },

        {
            pergunta: "Qual foi a importância de Dalila na história de Sansão?",

            alternativas: [
                "Ela revelou aos filisteus o segredo relacionado à força de Sansão",
                "Ela ajudou Sansão a derrotar os filisteus",
                "Ela reconstruiu o templo de Dã",
                "Ela libertou Israel dos midianitas"
            ],

            resposta: 0,

            explicacao: "Dalila insistiu para descobrir a origem da força de Sansão e revelou aos filisteus que seu cabelo nunca havia sido cortado. Referência: Juízes 16:4-20."
        },

        {
            pergunta: "Qual frase resume a situação espiritual e política de Israel no final do livro de Juízes?",

            alternativas: [
                "Israel possuía um rei justo e fiel",
                "Cada tribo vivia em perfeita unidade",
                "Cada um fazia o que parecia certo aos seus próprios olhos",
                "Todos os povos estrangeiros haviam sido eliminados"
            ],

            resposta: 2,

            explicacao: "O livro termina repetindo que não havia rei em Israel e que cada um fazia o que parecia certo aos seus próprios olhos, revelando a desordem espiritual e social do período. Referência: Juízes 21:25."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a principal função teológica do ciclo de infidelidade e libertação apresentado em Juízes?",

            alternativas: [
                "Demonstrar que Israel sempre foi fiel à aliança",
                "Evidenciar a repetição da apostasia de Israel e a misericórdia do Senhor ao levantar libertadores",
                "Ensinar que os juízes eram reis perfeitos",
                "Mostrar que a idolatria não produzia consequências"
            ],

            resposta: 1,

            explicacao: "O ciclo demonstra a infidelidade recorrente de Israel, as consequências da desobediência e a misericórdia divina manifestada no levantamento de libertadores. Referência: Juízes 2:11-19."
        },

        {
            pergunta: "Qual é o significado da afirmação de Juízes 2:10 de que surgiu uma geração que não conhecia o Senhor nem as obras que ele havia realizado por Israel?",

            alternativas: [
                "A geração era incapaz de compreender qualquer conhecimento histórico",
                "A transmissão da memória da aliança e das obras divinas havia sido comprometida, favorecendo a infidelidade",
                "O Senhor havia deixado de revelar sua vontade",
                "Israel nunca havia recebido instruções religiosas"
            ],

            resposta: 1,

            explicacao: "O texto estabelece uma ligação entre a perda da memória espiritual e a apostasia da geração seguinte. Referência: Juízes 2:7-12."
        },

        {
            pergunta: "Como devemos compreender a escolha de Débora como profetisa e juíza dentro da narrativa?",

            alternativas: [
                "Como evidência de que o Senhor podia levantar diferentes pessoas para exercer liderança e libertar seu povo",
                "Como prova de que nenhuma mulher poderia exercer influência espiritual em Israel",
                "Como sinal de que a Lei havia sido abolida",
                "Como demonstração de que Baraque era o único líder legítimo"
            ],

            resposta: 0,

            explicacao: "Débora exerce autoridade profética e judicial, transmitindo a convocação divina a Baraque. Sua atuação demonstra que Deus levantava diferentes instrumentos para libertar Israel. Referência: Juízes 4:4-10."
        },

        {
            pergunta: "Qual é a ironia teológica da vitória de Gideão sobre os midianitas com apenas trezentos homens?",

            alternativas: [
                "A vitória demonstra que a superioridade numérica era indispensável",
                "A redução do exército evidencia que a libertação deveria ser atribuída ao Senhor, e não à força humana",
                "A vitória foi conquistada exclusivamente pela habilidade de Gideão",
                "O episódio demonstra que Israel não precisava confiar em Deus"
            ],

            resposta: 1,

            explicacao: "O Senhor reduziu deliberadamente o número de soldados para impedir que Israel atribuísse a vitória à própria força. Referência: Juízes 7:2-8."
        },

        {
            pergunta: "Qual é a importância da parábola das árvores narrada por Jotão em Juízes 9?",

            alternativas: [
                "Defender a legitimidade de qualquer governante que conquiste o poder",
                "Criticar a ambição destrutiva de Abimeleque e advertir sobre as consequências de uma liderança violenta",
                "Ensinar que Israel deveria abandonar a agricultura",
                "Apresentar Abimeleque como o libertador prometido"
            ],

            resposta: 1,

            explicacao: "A parábola denuncia a escolha de Abimeleque e dos homens de Siquém, advertindo sobre a destruição que resultaria dessa aliança injusta. Referência: Juízes 9:7-20, 56-57."
        },

        {
            pergunta: "O que a narrativa de Jefté ensina sobre o perigo de votos precipitados?",

            alternativas: [
                "Que qualquer promessa feita em situação de guerra deve ser cumprida sem discernimento",
                "Que a religiosidade sem conhecimento adequado da vontade divina pode produzir tragédias",
                "Que Deus sempre exige sacrifícios humanos como condição para a vitória",
                "Que os votos não possuem qualquer importância religiosa"
            ],

            resposta: 1,

            explicacao: "O voto de Jefté revela a imprudência de tentar assegurar a vitória por meio de uma promessa precipitada. A narrativa não apresenta seu voto como modelo de fidelidade. Referência: Juízes 11:30-40."
        },

        {
            pergunta: "Qual é a relação entre a condição de nazireu de Sansão e sua missão em Israel?",

            alternativas: [
                "Sua consagração estava relacionada ao propósito divino de iniciar a libertação de Israel dos filisteus",
                "Sua condição significava que ele seria sacerdote no tabernáculo",
                "Sua consagração o tornava imune a qualquer consequência moral",
                "Sua missão era estabelecer uma dinastia real"
            ],

            resposta: 0,

            explicacao: "O anúncio do nascimento de Sansão associa sua consagração desde o ventre materno à missão de começar a libertar Israel dos filisteus. Referência: Juízes 13:3-5."
        },

        {
            pergunta: "Por que é incorreto afirmar que o cabelo de Sansão, isoladamente, era a fonte mágica de sua força?",

            alternativas: [
                "Porque sua força vinha do Senhor, e o cabelo estava relacionado ao sinal de sua consagração nazireia",
                "Porque Sansão nunca teve força extraordinária",
                "Porque os filisteus inventaram toda a história",
                "Porque sua força dependia exclusivamente de sua alimentação"
            ],

            resposta: 0,

            explicacao: "O texto associa a força de Sansão à ação do Espírito do Senhor. O cabelo não é apresentado como objeto mágico, mas como sinal da consagração nazireia cuja violação marcou sua queda. Referência: Juízes 13:25; 14:6, 19; 16:17-20."
        },

        {
            pergunta: "Qual é a principal função dos capítulos 17 a 21 na estrutura e na mensagem do livro de Juízes?",

            alternativas: [
                "Apresentar a construção do primeiro templo de Israel",
                "Mostrar a deterioração religiosa, moral e social de Israel por meio de narrativas de idolatria e violência",
                "Relatar a conquista definitiva de Canaã",
                "Descrever a instituição da monarquia davídica"
            ],

            resposta: 1,

            explicacao: "Os capítulos finais apresentam episódios de idolatria, corrupção religiosa, violência e desordem tribal, ilustrando a profundidade da crise espiritual de Israel. Referência: Juízes 17–21."
        },

        {
            pergunta: "Qual é o sentido da repetição da frase 'naqueles dias, não havia rei em Israel' no encerramento de Juízes?",

            alternativas: [
                "É apenas uma informação administrativa sem relação com a mensagem do livro",
                "Destaca a ausência de uma liderança central e a desordem espiritual e social do povo, preparando a discussão sobre a monarquia",
                "Afirma que todos os juízes deveriam ser considerados reis",
                "Demonstra que Israel rejeitou definitivamente a aliança com Deus"
            ],

            resposta: 1,

            explicacao: "A expressão funciona como comentário sobre a anarquia religiosa e social do período e prepara o leitor para os acontecimentos relacionados ao surgimento da monarquia em Samuel. Referência: Juízes 17:6; 18:1; 19:1; 21:25."
        }

    ];


    /* ======================================================
       05. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "juizes",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "juizes",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "juizes",
        "dificil",
        dificil
    );


    /* ======================================================
       06. CONFIRMAÇÃO
    ====================================================== */

    console.info(
        "BIBLOS: questionários de Juízes carregados com sucesso."
    );

})();