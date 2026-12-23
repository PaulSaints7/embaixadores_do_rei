/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO BÍBLICO — 2 REIS

   Arquivo: js/quizzes/antigo-testamento/2-reis.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   TOTAL: 30 QUESTÕES

   Cadastro imediato para compatibilidade com
   o carregador dinâmico de questionários.
========================================================== */

(function () {

    "use strict";

    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    window.BIBLOS = window.BIBLOS || {};

    const BIBLOS = window.BIBLOS;

    if (typeof BIBLOS.cadastrarQuestionario !== "function") {
        console.error(
            "BIBLOS: função cadastrarQuestionario não encontrada."
        );
        return;
    }


    /* ======================================================
       02. NÍVEL FÁCIL
       Conhecimento dos personagens e acontecimentos.
    ====================================================== */

    const facil = [

        {
            pergunta: "Quem sucedeu Elias em seu ministério profético?",

            alternativas: [
                "Natã",
                "Eliseu",
                "Isaías",
                "Miqueias"
            ],

            resposta: 1,

            explicacao: "Eliseu recebeu a missão profética depois que Elias foi levado ao céu, conforme o relato de 2 Reis 2:9-15."
        },

        {
            pergunta: "O que Eliseu pediu a Elias antes de sua partida?",

            alternativas: [
                "Uma posição de autoridade em Israel",
                "Uma porção dobrada de seu espírito",
                "Uma grande quantidade de riquezas",
                "O direito de governar Samaria"
            ],

            resposta: 1,

            explicacao: "Eliseu pediu porção dobrada do espírito de Elias, expressando seu desejo de receber uma capacitação especial para continuar o ministério profético (2 Reis 2:9)."
        },

        {
            pergunta: "Qual objeto Elias deixou cair quando foi levado ao céu?",

            alternativas: [
                "Sua espada",
                "Seu manto",
                "Seu cajado",
                "Seu livro"
            ],

            resposta: 1,

            explicacao: "O manto de Elias caiu quando ele foi levado ao céu, e Eliseu o recolheu, utilizando-o posteriormente ao atravessar o Jordão (2 Reis 2:11-14)."
        },

        {
            pergunta: "Qual comandante sírio foi curado de sua lepra depois de obedecer à orientação de Eliseu?",

            alternativas: [
                "Naamã",
                "Ben-Hadade",
                "Hazael",
                "Rezim"
            ],

            resposta: 0,

            explicacao: "Naamã, comandante do exército da Síria, foi curado depois de mergulhar sete vezes no rio Jordão, conforme a palavra de Eliseu (2 Reis 5:1-14)."
        },

        {
            pergunta: "Em qual rio Naamã precisou mergulhar para ser curado?",

            alternativas: [
                "Nilo",
                "Eufrates",
                "Jordão",
                "Tigre"
            ],

            resposta: 2,

            explicacao: "Naamã mergulhou sete vezes no rio Jordão e sua pele tornou-se como a de uma criança (2 Reis 5:10-14)."
        },

        {
            pergunta: "Quem foi a mulher que recebeu Eliseu em sua casa e preparou um quarto para ele?",

            alternativas: [
                "A viúva de Sarepta",
                "A sunamita",
                "A esposa de Naamã",
                "A filha de Acabe"
            ],

            resposta: 1,

            explicacao: "Uma mulher sunamita ofereceu hospitalidade a Eliseu e preparou um quarto para que ele pudesse descansar durante suas viagens (2 Reis 4:8-10)."
        },

        {
            pergunta: "O que Eliseu fez com o machado que havia caído na água?",

            alternativas: [
                "Encontrou outro machado na cidade.",
                "Fez o ferro flutuar.",
                "Mandou construir uma ponte.",
                "Pediu ajuda ao rei de Israel."
            ],

            resposta: 1,

            explicacao: "Eliseu lançou um pedaço de madeira na água, e o ferro do machado flutuou, permitindo que fosse recuperado (2 Reis 6:1-7)."
        },

        {
            pergunta: "Qual cidade teve seus habitantes cercados pelo exército assírio durante o reinado de Ezequias?",

            alternativas: [
                "Jerusalém",
                "Belém",
                "Hebrom",
                "Jericó"
            ],

            resposta: 0,

            explicacao: "Senaqueribe, rei da Assíria, invadiu Judá e ameaçou Jerusalém durante o reinado de Ezequias (2 Reis 18:13-17)."
        },

        {
            pergunta: "Qual rei de Judá promoveu uma importante reforma religiosa depois que o Livro da Lei foi encontrado no templo?",

            alternativas: [
                "Manassés",
                "Acaz",
                "Josias",
                "Jeoaquim"
            ],

            resposta: 2,

            explicacao: "Josias promoveu uma reforma religiosa depois que o Livro da Lei foi encontrado no templo e sua mensagem foi lida diante do rei (2 Reis 22:8-13; 23:1-25)."
        },

        {
            pergunta: "Qual império conquistou Jerusalém e levou muitos habitantes de Judá para o exílio?",

            alternativas: [
                "Egípcio",
                "Assírio",
                "Babilônico",
                "Persa"
            ],

            resposta: 2,

            explicacao: "Os babilônios conquistaram Jerusalém, destruíram o templo e deportaram habitantes de Judá para a Babilônia (2 Reis 25:1-21)."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
       Compreensão narrativa, histórica e institucional.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Por que Eliseu pediu uma porção dobrada do espírito de Elias?",

            alternativas: [
                "Porque desejava possuir o dobro dos milagres realizados por Elias.",
                "Porque buscava receber a capacitação necessária para continuar o ministério profético, utilizando uma expressão associada ao direito do filho primogênito.",
                "Porque pretendia tornar-se rei de Israel.",
                "Porque desejava substituir todos os sacerdotes do templo."
            ],

            resposta: 1,

            explicacao: "A expressão porção dobrada lembra a parte destinada ao primogênito na herança familiar. Eliseu pediu uma capacitação especial para dar continuidade à missão profética de Elias (2 Reis 2:9; Deuteronômio 21:17)."
        },

        {
            pergunta: "Qual foi a atitude de Naamã antes de obedecer à orientação de Eliseu?",

            alternativas: [
                "Aceitou imediatamente a orientação sem questionar.",
                "Ficou indignado porque esperava que Eliseu realizasse pessoalmente um gesto extraordinário e considerava os rios de sua terra superiores ao Jordão.",
                "Decidiu abandonar seu exército e permanecer em Israel.",
                "Exigiu que o rei de Israel realizasse o milagre."
            ],

            resposta: 1,

            explicacao: "Naamã ficou indignado porque esperava uma manifestação diferente do profeta e questionou a qualidade das águas do Jordão. Seus servos o convenceram a obedecer (2 Reis 5:9-14)."
        },

        {
            pergunta: "Qual foi o pecado de Geazi depois que Naamã foi curado?",

            alternativas: [
                "Destruiu os utensílios do templo.",
                "Mentiu para obter presentes de Naamã, contrariando a atitude de Eliseu.",
                "Abandonou o ministério profético para servir ao rei da Síria.",
                "Escondeu os cavalos do exército de Israel."
            ],

            resposta: 1,

            explicacao: "Geazi foi atrás de Naamã e mentiu para conseguir presentes. Eliseu o confrontou, e a lepra de Naamã passou a acompanhá-lo (2 Reis 5:20-27)."
        },

        {
            pergunta: "O que aconteceu quando o rei da Síria enviou um exército para capturar Eliseu em Dotã?",

            alternativas: [
                "Eliseu foi imediatamente levado para a Síria.",
                "Deus abriu os olhos do servo de Eliseu, permitindo que ele visse o monte cheio de cavalos e carros de fogo.",
                "O exército sírio abandonou definitivamente a guerra contra Israel.",
                "O rei de Israel destruiu pessoalmente todo o exército inimigo."
            ],

            resposta: 1,

            explicacao: "Eliseu orou para que seu servo tivesse os olhos abertos. Ele então viu o monte cheio de cavalos e carros de fogo ao redor do profeta (2 Reis 6:15-17)."
        },

        {
            pergunta: "Como Eliseu reagiu quando o rei de Israel perguntou se deveria matar os soldados sírios capturados?",

            alternativas: [
                "Ordenou que todos fossem executados imediatamente.",
                "Orientou que fossem alimentados e enviados de volta ao seu senhor.",
                "Mandou que fossem vendidos como escravos no Egito.",
                "Determinou que fossem entregues aos profetas de Baal."
            ],

            resposta: 1,

            explicacao: "Eliseu orientou o rei a oferecer alimento e bebida aos soldados sírios e depois enviá-los de volta. Depois disso, as tropas sírias deixaram de realizar incursões em Israel por algum tempo (2 Reis 6:21-23)."
        },

        {
            pergunta: "Qual foi a consequência da desobediência de um dos profetas que procurou Eliseu para ser curado da lepra?",

            alternativas: [
                "Recebeu uma posição no palácio.",
                "Foi curado, mas perdeu suas propriedades.",
                "Foi atingido pela lepra de Naamã por causa de sua ganância e mentira.",
                "Foi enviado para ensinar os sacerdotes de Jerusalém."
            ],

            resposta: 2,

            explicacao: "Geazi foi atingido pela lepra que havia sido retirada de Naamã, pois mentiu para obter vantagens pessoais (2 Reis 5:25-27)."
        },

        {
            pergunta: "Qual foi a importância da reforma religiosa promovida por Ezequias?",

            alternativas: [
                "Restaurou práticas de idolatria introduzidas por seus antecessores.",
                "Removeu altares idólatras e procurou restabelecer a adoração ao Senhor.",
                "Abandonou o templo e transferiu o culto para Samaria.",
                "Proibiu a celebração da Páscoa em Jerusalém."
            ],

            resposta: 1,

            explicacao: "Ezequias removeu os lugares altos, destruiu colunas e postes sagrados e também despedaçou a serpente de bronze porque o povo passou a oferecer-lhe incenso (2 Reis 18:1-6)."
        },

        {
            pergunta: "Qual foi a atitude do rei Josias quando ouviu a leitura do Livro da Lei?",

            alternativas: [
                "Ignorou a mensagem porque considerava o documento ultrapassado.",
                "Rasgou o livro e proibiu sua leitura.",
                "Rasgou suas vestes e buscou orientação diante da palavra de Deus.",
                "Mandou esconder o livro novamente no templo."
            ],

            resposta: 2,

            explicacao: "Quando ouviu as palavras do Livro da Lei, Josias rasgou suas vestes e reconheceu a gravidade da situação espiritual de Judá (2 Reis 22:10-13)."
        },

        {
            pergunta: "Por que o reino do Norte, Israel, foi conquistado pelos assírios?",

            alternativas: [
                "Porque deixou de construir cidades fortificadas.",
                "Por causa de sua persistente infidelidade ao Senhor, incluindo idolatria e rejeição das advertências proféticas.",
                "Porque Judá declarou guerra contra Samaria.",
                "Porque todos os seus habitantes abandonaram a agricultura."
            ],

            resposta: 1,

            explicacao: "O texto explica que Israel foi levado ao exílio por ter pecado contra o Senhor, adorado outros deuses e rejeitado os mandamentos e advertências divinas (2 Reis 17:7-23)."
        },

        {
            pergunta: "Qual foi o destino de Zedequias depois da queda de Jerusalém?",

            alternativas: [
                "Foi reconhecido como rei da Babilônia.",
                "Foi levado diante de Nabucodonosor, teve seus filhos mortos diante dele e depois foi cegado e levado para a Babilônia.",
                "Foi libertado e retornou imediatamente a Jerusalém.",
                "Foi escolhido como sacerdote do templo reconstruído."
            ],

            resposta: 1,

            explicacao: "Zedequias foi capturado, levado a Ribla, testemunhou a execução de seus filhos, teve os olhos vazados e foi conduzido à Babilônia (2 Reis 25:4-7)."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
       Teologia bíblica, aliança e interpretação.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a importância teológica da narrativa da partida de Elias e da sucessão de Eliseu?",

            alternativas: [
                "Demonstra que a missão profética dependia exclusivamente da presença física de Elias.",
                "Apresenta a continuidade da ação de Deus por meio de Eliseu, mostrando que a missão profética não termina com a partida de um servo.",
                "Ensina que Eliseu recebeu autoridade para modificar a aliança mosaica.",
                "Estabelece que os milagres seriam realizados somente por reis de Israel."
            ],

            resposta: 1,

            explicacao: "A partida de Elias não encerra a atividade profética. Eliseu recebe o manto, atravessa o Jordão e passa a exercer seu ministério, demonstrando a continuidade da ação divina (2 Reis 2:9-15)."
        },

        {
            pergunta: "Qual é o significado teológico da cura de Naamã, um comandante estrangeiro, no contexto do ministério de Eliseu?",

            alternativas: [
                "Demonstra que a aliança de Deus com Israel havia sido definitivamente cancelada.",
                "Revela que a graça e o poder de Deus não estão limitados às fronteiras de Israel e alcançam também pessoas de outras nações.",
                "Ensina que a salvação depende da posição militar de uma pessoa.",
                "Apresenta Naamã como sucessor legítimo do rei de Israel."
            ],

            resposta: 1,

            explicacao: "A cura de Naamã demonstra o poder do Senhor sobre uma pessoa estrangeira e conduz o comandante ao reconhecimento de que não há Deus em toda a terra, senão em Israel (2 Reis 5:1-19)."
        },

        {
            pergunta: "Qual princípio espiritual é evidenciado pelo contraste entre a cura de Naamã e a atitude de Geazi?",

            alternativas: [
                "A graça divina pode ser transformada em instrumento de enriquecimento pessoal.",
                "A ação de Deus é gratuita, e a ganância e a mentira contradizem a natureza do ministério profético.",
                "Os profetas devem receber presentes de todos os estrangeiros.",
                "A riqueza é sempre um sinal de aprovação divina."
            ],

            resposta: 1,

            explicacao: "Eliseu recusou os presentes de Naamã, mas Geazi agiu por ganância e mentiu para obtê-los. O episódio apresenta um contraste entre a gratuidade da ação divina e a corrupção humana (2 Reis 5:15-27)."
        },

        {
            pergunta: "Qual é a principal mensagem teológica da narrativa do cerco de Samaria e da libertação anunciada por Eliseu?",

            alternativas: [
                "A segurança de Israel dependia exclusivamente de suas reservas militares.",
                "Deus pode intervir de maneira inesperada e cumprir sua palavra mesmo em situações aparentemente impossíveis.",
                "A fome era apresentada como prova de que os profetas haviam perdido sua autoridade.",
                "O exército sírio possuía poder superior ao do Senhor."
            ],

            resposta: 1,

            explicacao: "Durante o cerco, a situação de Samaria parecia desesperadora. Eliseu anunciou que haveria abundância no dia seguinte, e Deus provocou o abandono do acampamento sírio, cumprindo a palavra profética (2 Reis 6:24-33; 7:1-16)."
        },

        {
            pergunta: "Como a narrativa da queda de Samaria interpreta teologicamente o exílio do reino do Norte?",

            alternativas: [
                "Como um acontecimento exclusivamente militar, sem relação com a aliança.",
                "Como consequência da persistente infidelidade de Israel, que rejeitou os mandamentos e as advertências dos profetas.",
                "Como cumprimento de uma ordem para que Israel abandonasse definitivamente o culto ao Senhor.",
                "Como resultado da ausência de qualquer profeta durante o reinado de Oseias."
            ],

            resposta: 1,

            explicacao: "O autor relaciona a queda de Samaria à idolatria, à desobediência e à rejeição das advertências divinas, interpretando o exílio como juízo da aliança (2 Reis 17:7-23)."
        },

        {
            pergunta: "Qual é a importância da reforma de Josias para a compreensão da relação entre Escritura, culto e renovação espiritual?",

            alternativas: [
                "A reforma demonstra que a tradição política deve ter autoridade superior à palavra de Deus.",
                "A redescoberta e leitura da Lei conduziram ao reconhecimento do pecado, à renovação da aliança e à reorganização do culto.",
                "A reforma estabeleceu uma nova religião independente da aliança mosaica.",
                "A leitura da Lei foi considerada desnecessária depois da purificação do templo."
            ],

            resposta: 1,

            explicacao: "A descoberta do Livro da Lei provocou arrependimento, consulta profética, renovação da aliança e reformas no culto e na vida religiosa de Judá (2 Reis 22:8-20; 23:1-25)."
        },

        {
            pergunta: "Por que a reforma de Josias não impediu definitivamente a queda de Jerusalém?",

            alternativas: [
                "Porque Josias rejeitou a aliança imediatamente depois da reforma.",
                "Porque o livro apresenta a reforma como insuficiente para apagar a culpa acumulada de Judá e o juízo anunciado anteriormente, especialmente em relação aos pecados de Manassés.",
                "Porque o templo havia sido transferido para Samaria.",
                "Porque a Babilônia já havia sido destruída antes do reinado de Josias."
            ],

            resposta: 1,

            explicacao: "Embora Josias tenha promovido uma reforma significativa, o texto afirma que o Senhor não afastou o juízo contra Judá por causa das provocações associadas aos pecados de Manassés (2 Reis 23:25-27; 24:3-4)."
        },

        {
            pergunta: "Qual é a importância da preservação da linhagem davídica no encerramento de 2 Reis?",

            alternativas: [
                "Demonstra que o reino de Judá continuou politicamente independente.",
                "Indica que a esperança relacionada à casa de Davi não desapareceu completamente, mesmo após a queda de Jerusalém.",
                "Comprova que o exílio babilônico foi imediatamente encerrado.",
                "Estabelece Joaquim como imperador da Babilônia."
            ],

            resposta: 1,

            explicacao: "O livro termina relatando a libertação e a honra concedida a Joaquim, descendente de Davi, na Babilônia. Esse encerramento mantém aberta a perspectiva de continuidade da linhagem davídica (2 Reis 25:27-30)."
        },

        {
            pergunta: "Qual contraste teológico pode ser observado entre os reinados de Ezequias e Manassés?",

            alternativas: [
                "Ambos são apresentados como reis igualmente fiéis ao Senhor.",
                "Ezequias é apresentado como um rei que buscou fidelidade ao Senhor, enquanto Manassés promoveu práticas idólatras que contribuíram para o juízo sobre Judá.",
                "Manassés restaurou integralmente todas as reformas de Ezequias.",
                "Ezequias e Manassés governaram exclusivamente o reino do Norte."
            ],

            resposta: 1,

            explicacao: "Ezequias confiou no Senhor e removeu práticas idólatras, enquanto Manassés introduziu e promoveu abominações religiosas. O texto relaciona os pecados de Manassés ao juízo posterior sobre Judá (2 Reis 18:1-6; 21:1-16; 24:3-4)."
        },

        {
            pergunta: "Considerando o conjunto de 2 Reis, qual tema melhor explica a queda dos dois reinos de Israel?",

            alternativas: [
                "A incapacidade de construir muralhas suficientemente resistentes.",
                "A superioridade militar permanente das nações estrangeiras.",
                "A infidelidade persistente à aliança, manifestada na idolatria, na injustiça e na rejeição da palavra profética.",
                "A ausência de qualquer promessa divina relacionada à descendência de Abraão."
            ],

            resposta: 2,

            explicacao: "O livro interpreta a queda de Israel e Judá à luz da aliança, destacando a persistente desobediência, a idolatria e a rejeição das advertências proféticas (2 Reis 17:7-23; 21:10-15; 24:3-4)."
        }

    ];


    /* ======================================================
       05. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "2-reis",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "2-reis",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "2-reis",
        "dificil",
        dificil
    );


    /* ======================================================
       06. REGISTRO DE CONFERÊNCIA
    ====================================================== */

    console.info(
        "BIBLOS: questionários de 2 Reis cadastrados.",
        {
            facil: facil.length,
            intermediario: intermediario.length,
            dificil: dificil.length,
            total:
                facil.length +
                intermediario.length +
                dificil.length
        }
    );

})();