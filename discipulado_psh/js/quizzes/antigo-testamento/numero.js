/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   ANTIGO TESTAMENTO
   LIVRO DE NÚMEROS

   Arquivo: js/quizzes/antigo-testamento/numeros.js

   QUESTIONÁRIOS:

   01. FÁCIL
   02. INTERMEDIÁRIO
   03. DIFÍCIL

   10 QUESTÕES POR NÍVEL
   TOTAL: 30 QUESTÕES

   Cadastro imediato para carregamento dinâmico.
========================================================== */

(function () {

    "use strict";


    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    if (!window.BIBLOS) {

        console.error("BIBLOS não foi carregado.");

        return;

    }

    const BIBLOS = window.BIBLOS;

    if (typeof BIBLOS.cadastrarQuestionario !== "function") {

        console.error("O motor de questionários não foi carregado.");

        return;

    }


    /* ======================================================
       02. NÍVEL FÁCIL
       CONHECIMENTOS FUNDAMENTAIS
    ====================================================== */

    const facil = [

        {
            pergunta: "Qual é o principal cenário histórico apresentado no livro de Números?",
            alternativas: [
                "A conquista de Jerusalém",
                "A caminhada de Israel pelo deserto",
                "O exílio na Babilônia",
                "A construção do templo"
            ],
            resposta: 1,
            explicacao: "Números relata a organização de Israel e sua caminhada pelo deserto em direção à terra prometida. Números 1–36."
        },

        {
            pergunta: "Quem recebeu de Deus a responsabilidade de conduzir os israelitas durante sua jornada?",
            alternativas: [
                "Arão",
                "Josué",
                "Moisés",
                "Calebe"
            ],
            resposta: 2,
            explicacao: "Moisés foi o líder escolhido por Deus para conduzir Israel durante a jornada pelo deserto. Números 12:7-8."
        },

        {
            pergunta: "Quantas tribos de Israel foram contadas no primeiro recenseamento militar?",
            alternativas: [
                "Sete",
                "Dez",
                "Doze",
                "Quatorze"
            ],
            resposta: 2,
            explicacao: "O recenseamento registrou os homens das tribos de Israel aptos para o serviço militar, excluindo a tribo de Levi dessa contagem. Números 1."
        },

        {
            pergunta: "Qual tribo foi separada especialmente para o serviço relacionado ao tabernáculo?",
            alternativas: [
                "Judá",
                "Levi",
                "Benjamim",
                "Efraim"
            ],
            resposta: 1,
            explicacao: "A tribo de Levi foi separada para o serviço do tabernáculo e para as responsabilidades relacionadas ao culto. Números 3:5-13."
        },

        {
            pergunta: "Quem foram os doze homens enviados para observar a terra de Canaã?",
            alternativas: [
                "Doze reis",
                "Doze sacerdotes",
                "Doze representantes das tribos de Israel",
                "Doze guerreiros egípcios"
            ],
            resposta: 2,
            explicacao: "Moisés enviou um representante de cada tribo para explorar a terra de Canaã. Números 13:1-16."
        },

        {
            pergunta: "Quais foram os dois espias que demonstraram confiança na promessa de Deus?",
            alternativas: [
                "Moisés e Arão",
                "Josué e Calebe",
                "Nadabe e Abiú",
                "Eleazar e Itamar"
            ],
            resposta: 1,
            explicacao: "Josué e Calebe confiaram que Deus poderia conduzir Israel à conquista da terra prometida. Números 14:6-9."
        },

        {
            pergunta: "Qual alimento Deus continuou fornecendo aos israelitas durante a caminhada pelo deserto?",
            alternativas: [
                "Trigo",
                "Maná",
                "Uvas",
                "Peixes"
            ],
            resposta: 1,
            explicacao: "Deus sustentou o povo com o maná durante sua peregrinação pelo deserto. Números 11:7-9."
        },

        {
            pergunta: "Qual foi o castigo anunciado à geração que se recusou a confiar na promessa de Deus após o relatório dos espias?",
            alternativas: [
                "Retornar imediatamente ao Egito",
                "Peregrinar pelo deserto até que aquela geração morresse",
                "Construir uma nova cidade",
                "Permanecer em Canaã sem conquistar a terra"
            ],
            resposta: 1,
            explicacao: "Deus declarou que aquela geração não entraria na terra prometida, com exceção de Josué e Calebe entre os homens contados. Números 14:26-35."
        },

        {
            pergunta: "Qual objeto Moisés levantou no deserto para que os israelitas mordidos por serpentes pudessem olhar e viver?",
            alternativas: [
                "Uma espada de bronze",
                "Uma serpente de bronze",
                "Uma arca de madeira",
                "Uma coluna de pedra"
            ],
            resposta: 1,
            explicacao: "Deus ordenou que Moisés fizesse uma serpente de bronze e a colocasse sobre uma haste. Quem olhasse para ela após ser mordido viveria. Números 21:4-9."
        },

        {
            pergunta: "Quem foi escolhido para suceder Moisés na liderança de Israel?",
            alternativas: [
                "Calebe",
                "Arão",
                "Josué",
                "Eleazar"
            ],
            resposta: 2,
            explicacao: "Deus ordenou que Josué fosse separado para suceder Moisés e conduzir o povo. Números 27:18-23."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
       COMPREENSÃO HISTÓRICA E BÍBLICA
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual era a finalidade principal do primeiro recenseamento realizado no livro de Números?",
            alternativas: [
                "Contar apenas os sacerdotes",
                "Registrar os homens de vinte anos para cima aptos para o serviço militar",
                "Determinar a quantidade de alimentos no Egito",
                "Escolher os reis das tribos"
            ],
            resposta: 1,
            explicacao: "O recenseamento registrou os homens de vinte anos para cima, aptos para sair à guerra em Israel. Números 1:2-3."
        },

        {
            pergunta: "Por que os levitas não foram incluídos no mesmo recenseamento militar das outras tribos?",
            alternativas: [
                "Porque não pertenciam ao povo de Israel",
                "Porque foram separados para o serviço do tabernáculo",
                "Porque estavam proibidos de viver no deserto",
                "Porque eram responsáveis exclusivamente pela agricultura"
            ],
            resposta: 1,
            explicacao: "Os levitas receberam responsabilidades especiais relacionadas ao tabernáculo e não foram contados no mesmo recenseamento militar. Números 1:47-53."
        },

        {
            pergunta: "Qual foi o motivo principal da revolta de Corá, Datã e Abirão?",
            alternativas: [
                "A rejeição da alimentação no deserto",
                "A contestação da autoridade estabelecida por Deus em Moisés e Arão",
                "A recusa em atravessar o Jordão",
                "A tentativa de reconstruir o Egito"
            ],
            resposta: 1,
            explicacao: "Os revoltosos contestaram a liderança de Moisés e o sacerdócio de Arão, questionando a autoridade estabelecida por Deus. Números 16."
        },

        {
            pergunta: "O que aconteceu com a vara de Arão que foi colocada diante do testemunho?",
            alternativas: [
                "Transformou-se em uma serpente",
                "Floresceu, produziu brotos e amêndoas",
                "Desapareceu completamente",
                "Transformou-se em uma espada"
            ],
            resposta: 1,
            explicacao: "A vara de Arão floresceu e produziu amêndoas, confirmando a escolha divina de sua família para o sacerdócio. Números 17:1-10."
        },

        {
            pergunta: "Por que Moisés não recebeu permissão para entrar na terra prometida?",
            alternativas: [
                "Porque abandonou o povo no deserto",
                "Porque desobedeceu à ordem divina ao ferir a rocha em Meribá",
                "Porque se recusou a conduzir Israel",
                "Porque adorou os deuses de Moabe"
            ],
            resposta: 1,
            explicacao: "Moisés e Arão não santificaram o Senhor diante do povo em Meribá, pois Moisés feriu a rocha em vez de cumprir a orientação divina. Números 20:7-12."
        },

        {
            pergunta: "Qual era a função da bênção sacerdotal registrada em Números 6:24-26?",
            alternativas: [
                "Declarar a vitória militar de Israel",
                "Invocar sobre o povo a proteção, a graça e a paz do Senhor",
                "Escolher os líderes das tribos",
                "Anunciar o início da conquista de Canaã"
            ],
            resposta: 1,
            explicacao: "A bênção sacerdotal expressava o desejo de que o Senhor abençoasse, guardasse, iluminasse seu rosto sobre o povo e lhe concedesse paz. Números 6:22-27."
        },

        {
            pergunta: "Qual foi a atitude de Balaão quando foi contratado por Balaque para amaldiçoar Israel?",
            alternativas: [
                "Conseguiu amaldiçoar Israel sem dificuldade",
                "Pronunciou bênçãos sobre Israel conforme Deus dirigiu suas palavras",
                "Tornou-se rei de Moabe",
                "Conduziu Israel de volta ao Egito"
            ],
            resposta: 1,
            explicacao: "Embora Balaque desejasse uma maldição, Deus conduziu Balaão a pronunciar palavras de bênção sobre Israel. Números 22–24."
        },

        {
            pergunta: "Qual foi o papel de Eleazar após a morte de Arão?",
            alternativas: [
                "Tornou-se rei de Israel",
                "Assumiu o sumo sacerdócio",
                "Substituiu Josué como comandante",
                "Foi enviado como espia a Canaã"
            ],
            resposta: 1,
            explicacao: "Eleazar recebeu as vestes sacerdotais de Arão e assumiu a função de sumo sacerdote. Números 20:22-29."
        },

        {
            pergunta: "Qual foi a importância do segundo recenseamento realizado nas planícies de Moabe?",
            alternativas: [
                "Contar os egípcios que desejavam entrar em Israel",
                "Registrar a nova geração de israelitas antes da entrada em Canaã",
                "Determinar o número de sacerdotes de outras nações",
                "Escolher os construtores do tabernáculo"
            ],
            resposta: 1,
            explicacao: "O segundo recenseamento registrou a nova geração que se preparava para entrar na terra prometida. Números 26."
        },

        {
            pergunta: "O que a experiência de Israel com Balaão e Baal-Peor revela sobre a infidelidade do povo?",
            alternativas: [
                "Que Israel abandonou completamente a agricultura",
                "Que a sedução da idolatria e da imoralidade comprometeu a fidelidade à aliança",
                "Que os israelitas rejeitaram a liderança de Josué",
                "Que Moisés estabeleceu uma nova aliança com Moabe"
            ],
            resposta: 1,
            explicacao: "Israel foi seduzido à idolatria e à imoralidade em Baal-Peor, provocando o juízo divino sobre os infiéis. Números 25:1-9."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
       APROFUNDAMENTO TEOLÓGICO
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a importância teológica da organização do acampamento de Israel ao redor do tabernáculo?",
            alternativas: [
                "Demonstrar que o tabernáculo era apenas um depósito militar",
                "Expressar que a presença de Deus ocupava o centro da vida comunitária e da organização de Israel",
                "Estabelecer a superioridade política de uma tribo sobre todas as outras",
                "Separar definitivamente os levitas do restante do povo"
            ],
            resposta: 1,
            explicacao: "A disposição das tribos ao redor do tabernáculo demonstra a centralidade da presença divina na identidade, organização e caminhada de Israel. Números 2."
        },

        {
            pergunta: "O que a incredulidade da geração que recebeu o relatório dos espias revela sobre a relação entre fé e obediência?",
            alternativas: [
                "Que a fé bíblica consiste apenas em conhecer promessas",
                "Que a confiança em Deus deve conduzir à obediência, mesmo diante de circunstâncias difíceis",
                "Que a obediência torna desnecessária a confiança em Deus",
                "Que as promessas divinas dependem exclusivamente da força militar humana"
            ],
            resposta: 1,
            explicacao: "Israel ouviu o relato dos espias, mas não confiou na promessa divina. A incredulidade manifestou-se em rebelião e recusa de obedecer. Números 13–14."
        },

        {
            pergunta: "Qual princípio teológico é evidenciado pelo julgamento de Corá e seus companheiros?",
            alternativas: [
                "Toda autoridade humana é absoluta",
                "A aproximação do serviço sagrado deve respeitar a ordem e a designação estabelecidas por Deus",
                "O sacerdócio pode ser adquirido por riqueza",
                "A liderança espiritual deve ser determinada exclusivamente pela força física"
            ],
            resposta: 1,
            explicacao: "A revolta de Corá demonstrou a gravidade de contestar a ordem estabelecida por Deus para o sacerdócio e a liderança do povo. Números 16."
        },

        {
            pergunta: "Qual é o significado da serpente de bronze quando Jesus a utiliza como referência em João 3:14-15?",
            alternativas: [
                "A serpente representa a capacidade humana de conquistar a salvação",
                "O episódio é utilizado como figura da elevação do Filho do Homem, para que todo aquele que nele crê tenha vida eterna",
                "Jesus ensina que objetos materiais possuem poder salvador independente de Deus",
                "A serpente representa a substituição definitiva da aliança por Moisés"
            ],
            resposta: 1,
            explicacao: "Jesus relaciona o episódio da serpente levantada por Moisés à sua própria elevação, indicando que a vida eterna é concedida àquele que crê nele. Números 21:4-9; João 3:14-15."
        },

        {
            pergunta: "Qual é a importância da declaração de Balaão de que Deus não é homem para que minta, nem filho do homem para que se arrependa?",
            alternativas: [
                "Ensinar que Deus não se relaciona com a história humana",
                "Afirmar a fidelidade e a confiabilidade de Deus em suas promessas",
                "Demonstrar que Israel não precisava obedecer à aliança",
                "Ensinar que todas as palavras proféticas são condicionais"
            ],
            resposta: 1,
            explicacao: "A declaração destaca a fidelidade divina: Deus não age como os seres humanos, que mentem ou deixam de cumprir suas palavras. Números 23:19."
        },

        {
            pergunta: "Qual é o significado da profecia de Balaão sobre uma estrela que procederia de Jacó e um cetro que se levantaria de Israel?",
            alternativas: [
                "Uma referência à construção do tabernáculo",
                "Uma imagem de autoridade real e vitória futura procedente de Israel",
                "Uma previsão da destruição imediata do Egito",
                "Uma ordem para que Israel abandonasse Canaã"
            ],
            resposta: 1,
            explicacao: "A profecia anuncia uma figura de autoridade e vitória que surgiria de Israel. Sua interpretação messiânica é desenvolvida na tradição judaica e cristã. Números 24:17."
        },

        {
            pergunta: "Como o episódio de Moisés em Meribá deve ser compreendido teologicamente?",
            alternativas: [
                "Como demonstração de que a liderança humana está acima da palavra divina",
                "Como advertência de que até os líderes escolhidos por Deus são responsáveis por santificá-lo diante do povo",
                "Como prova de que Deus abandonou Israel",
                "Como uma situação sem consequências para a liderança"
            ],
            resposta: 1,
            explicacao: "Moisés recebeu uma responsabilidade especial, mas sua desobediência em Meribá teve consequências. O episódio ressalta a santidade e a autoridade de Deus. Números 20:7-12."
        },

        {
            pergunta: "Qual princípio da providência divina aparece na história de Balaão?",
            alternativas: [
                "Deus não possui autoridade sobre as palavras humanas",
                "Deus pode impedir que uma intenção de maldição prevaleça contra o propósito de sua bênção",
                "A vontade de Balaque era superior à vontade divina",
                "A bênção de Israel dependia da capacidade de Balaão"
            ],
            resposta: 1,
            explicacao: "Deus impediu que Balaão amaldiçoasse Israel e conduziu suas palavras para declarar bênçãos, demonstrando sua soberania. Números 22–24."
        },

        {
            pergunta: "Qual é a relação entre o segundo recenseamento e a continuidade das promessas feitas a Israel?",
            alternativas: [
                "O segundo recenseamento demonstra que as promessas foram canceladas",
                "A nova geração é preparada para receber a terra, evidenciando a continuidade do propósito divino apesar do julgamento da geração anterior",
                "O segundo recenseamento tinha como objetivo retornar ao Egito",
                "A nova geração deveria abandonar a aliança do Sinai"
            ],
            resposta: 1,
            explicacao: "Embora a geração incrédula tenha sido julgada, Deus preservou uma nova geração e continuou conduzindo seu povo em direção à terra prometida. Números 26."
        },

        {
            pergunta: "Qual tema teológico reúne a peregrinação, a disciplina e a fidelidade divina no livro de Números?",
            alternativas: [
                "A capacidade humana de controlar o futuro",
                "A fidelidade de Deus às suas promessas, mesmo diante da incredulidade e das falhas de seu povo",
                "A superioridade política de Israel sobre todas as nações",
                "A inutilidade da aliança no relacionamento com Deus"
            ],
            resposta: 1,
            explicacao: "Números apresenta repetidas rebeliões e consequências, mas também mostra Deus preservando Israel e conduzindo uma nova geração à terra prometida. Números 14:20-23; 23:19; 26."
        }

    ];


    /* ======================================================
       05. VALIDAÇÃO DOS QUESTIONÁRIOS
    ====================================================== */

    const questionarios = {

        facil,

        intermediario,

        dificil

    };

    let totalQuestoes = 0;

    Object.entries(questionarios).forEach(([nivel, perguntas]) => {

        if (perguntas.length !== 10) {

            console.error(
                `BIBLOS: O nível ${nivel} de Números deveria possuir 10 questões.`
            );

        }

        perguntas.forEach((questao, indice) => {

            if (
                !questao.pergunta ||
                !Array.isArray(questao.alternativas) ||
                questao.alternativas.length !== 4 ||
                !Number.isInteger(questao.resposta) ||
                questao.resposta < 0 ||
                questao.resposta >= questao.alternativas.length ||
                !questao.explicacao
            ) {

                console.error(
                    `BIBLOS: Questão inválida no nível ${nivel}, questão ${indice + 1}.`
                );

            }

        });

        totalQuestoes += perguntas.length;

    });


    /* ======================================================
       06. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "numeros",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "numeros",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "numeros",
        "dificil",
        dificil
    );


    /* ======================================================
       07. CONFIRMAÇÃO
    ====================================================== */

    console.info(
        "BIBLOS — Questionários de Números cadastrados."
    );

    console.info(
        "Nível Fácil:",
        facil.length,
        "questões"
    );

    console.info(
        "Nível Intermediário:",
        intermediario.length,
        "questões"
    );

    console.info(
        "Nível Difícil:",
        dificil.length,
        "questões"
    );

    console.info(
        "Total:",
        totalQuestoes,
        "questões"
    );


})();