/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   ANTIGO TESTAMENTO
   LIVRO DE LEVÍTICO

   Arquivo: js/quizzes/antigo-testamento/levitico.js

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
            pergunta: "Qual é o tema central apresentado no livro de Levítico?",
            alternativas: [
                "A conquista da terra de Canaã",
                "A santidade e o relacionamento de Israel com Deus",
                "A construção do templo de Jerusalém",
                "O reinado de Davi"
            ],
            resposta: 1,
            explicacao: "Levítico apresenta instruções sobre sacrifícios, sacerdócio, pureza e santidade, orientando Israel a viver como povo separado para Deus. Levítico 11:44-45; 19:2."
        },

        {
            pergunta: "Quem era o irmão de Moisés que foi escolhido como sumo sacerdote?",
            alternativas: [
                "Josué",
                "Calebe",
                "Arão",
                "Hur"
            ],
            resposta: 2,
            explicacao: "Arão foi separado para exercer o sumo sacerdócio, e seus filhos também receberam funções sacerdotais. Levítico 8:1-13."
        },

        {
            pergunta: "Qual era a finalidade principal dos sacrifícios apresentados no livro de Levítico?",
            alternativas: [
                "Demonstrar a riqueza das famílias",
                "Expressar adoração, consagração, comunhão e expiação, conforme cada oferta",
                "Substituir todas as leis de Israel",
                "Conquistar territórios inimigos"
            ],
            resposta: 1,
            explicacao: "Levítico apresenta diferentes ofertas, cada uma com finalidades específicas relacionadas à adoração, gratidão, consagração e expiação. Levítico 1–7."
        },

        {
            pergunta: "Qual animal era frequentemente utilizado nos sacrifícios apresentados pelos israelitas?",
            alternativas: [
                "Leão",
                "Lobo",
                "Cordeiro",
                "Elefante"
            ],
            resposta: 2,
            explicacao: "O cordeiro estava entre os animais permitidos para determinadas ofertas. Levítico 1:10; 3:7."
        },

        {
            pergunta: "Qual era a função dos sacerdotes em Israel?",
            alternativas: [
                "Governar todas as nações vizinhas",
                "Administrar os assuntos comerciais do povo",
                "Ministrar diante de Deus e ensinar suas instruções ao povo",
                "Comandar exclusivamente os exércitos"
            ],
            resposta: 2,
            explicacao: "Os sacerdotes exerciam funções relacionadas ao culto, aos sacrifícios e ao ensino das instruções divinas. Levítico 10:10-11."
        },

        {
            pergunta: "Qual capítulo de Levítico apresenta de maneira especial o Dia da Expiação?",
            alternativas: [
                "Levítico 1",
                "Levítico 8",
                "Levítico 16",
                "Levítico 27"
            ],
            resposta: 2,
            explicacao: "Levítico 16 apresenta as instruções para o Dia da Expiação, incluindo os ritos realizados pelo sumo sacerdote."
        },

        {
            pergunta: "O que Deus ordenou ao seu povo em Levítico 19:2?",
            alternativas: [
                "Que construísse uma grande cidade",
                "Que fosse santo, porque Ele é santo",
                "Que abandonasse a agricultura",
                "Que estabelecesse uma monarquia"
            ],
            resposta: 1,
            explicacao: "Deus ordenou que Israel fosse santo, refletindo em sua vida o caráter daquele que o chamou. Levítico 19:2."
        },

        {
            pergunta: "Qual festa israelita recordava a libertação do povo da escravidão no Egito?",
            alternativas: [
                "Festa dos Tabernáculos",
                "Festa das Trombetas",
                "Páscoa",
                "Festa das Semanas"
            ],
            resposta: 2,
            explicacao: "A Páscoa recordava a libertação de Israel do Egito e a intervenção salvadora de Deus. Levítico 23:4-8."
        },

        {
            pergunta: "O que significa a palavra expiação no contexto de Levítico?",
            alternativas: [
                "Conquista militar",
                "Ação ritual relacionada à purificação do pecado e à restauração da relação com Deus",
                "Construção de uma cidade",
                "Organização das tribos"
            ],
            resposta: 1,
            explicacao: "Os ritos de expiação tratavam da impureza e do pecado diante de Deus, conforme as prescrições da aliança. Levítico 16:30."
        },

        {
            pergunta: "Qual era o principal propósito das instruções sobre alimentação e pureza em Levítico?",
            alternativas: [
                "Ensinar técnicas de agricultura",
                "Distinguir entre o puro e o impuro e orientar a vida religiosa de Israel",
                "Impedir todo contato com estrangeiros",
                "Estabelecer uma dieta para os sacerdotes exclusivamente"
            ],
            resposta: 1,
            explicacao: "As instruções ajudavam Israel a distinguir entre o puro e o impuro, integrando a santidade à vida cotidiana. Levítico 11:44-47."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
       COMPREENSÃO HISTÓRICA E BÍBLICA
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual era a diferença fundamental entre a oferta queimada e a oferta pelo pecado?",
            alternativas: [
                "A oferta queimada era exclusivamente para reis",
                "A oferta queimada expressava consagração e adoração, enquanto a oferta pelo pecado tratava da expiação",
                "Ambas eram exclusivamente ofertas agrícolas",
                "A oferta pelo pecado era realizada somente durante a Páscoa"
            ],
            resposta: 1,
            explicacao: "A oferta queimada era inteiramente queimada sobre o altar como expressão de consagração, enquanto a oferta pelo pecado tratava da expiação de transgressões e impurezas. Levítico 1; 4."
        },

        {
            pergunta: "Por que Nadabe e Abiú foram julgados quando ofereceram fogo diante do Senhor?",
            alternativas: [
                "Porque se recusaram a construir o tabernáculo",
                "Porque ofereceram fogo não autorizado, contrariando a ordem divina",
                "Porque abandonaram o sacerdócio",
                "Porque se recusaram a participar da Páscoa"
            ],
            resposta: 1,
            explicacao: "Nadabe e Abiú ofereceram diante do Senhor fogo não autorizado, algo que Ele não lhes havia ordenado. Levítico 10:1-3."
        },

        {
            pergunta: "Qual era a função do bode emissário no Dia da Expiação?",
            alternativas: [
                "Ser utilizado como alimento dos sacerdotes",
                "Representar simbolicamente a remoção das iniquidades de Israel para longe do povo",
                "Ser oferecido diariamente no altar do incenso",
                "Substituir todos os sacrifícios da Páscoa"
            ],
            resposta: 1,
            explicacao: "O bode emissário recebia simbolicamente as iniquidades do povo e era enviado ao deserto, representando sua remoção. Levítico 16:20-22."
        },

        {
            pergunta: "Por que o sangue ocupava um lugar tão importante nos sacrifícios de Levítico?",
            alternativas: [
                "Porque era considerado uma fonte de riqueza",
                "Porque a vida da carne está no sangue, e Deus o designou para a expiação sobre o altar",
                "Porque substituía a necessidade de arrependimento",
                "Porque era utilizado apenas para purificar os sacerdotes"
            ],
            resposta: 1,
            explicacao: "Levítico ensina que a vida da carne está no sangue e que Deus o concedeu sobre o altar para fazer expiação. Levítico 17:11."
        },

        {
            pergunta: "Qual era a responsabilidade dos sacerdotes em relação às leis de pureza?",
            alternativas: [
                "Ignorar as condições de impureza",
                "Ensinar o povo a distinguir entre o santo e o profano, o puro e o impuro",
                "Determinar quais nações deveriam ser conquistadas",
                "Administrar os campos de todas as tribos"
            ],
            resposta: 1,
            explicacao: "Os sacerdotes deveriam ensinar as distinções estabelecidas por Deus e orientar Israel na observância de suas instruções. Levítico 10:10-11."
        },

        {
            pergunta: "Qual princípio é ensinado pela proibição de colher completamente as extremidades dos campos?",
            alternativas: [
                "A obrigação de abandonar a agricultura",
                "A responsabilidade de deixar provisão para o pobre e o estrangeiro",
                "A proibição de comercializar alimentos",
                "A obrigação de entregar toda a colheita aos sacerdotes"
            ],
            resposta: 1,
            explicacao: "Deus ordenou que parte da colheita fosse deixada para o pobre e o estrangeiro, demonstrando justiça e cuidado social. Levítico 19:9-10."
        },

        {
            pergunta: "Qual era o significado da observância do Ano do Jubileu?",
            alternativas: [
                "A celebração de uma vitória militar",
                "A proclamação de liberdade, restituição de propriedades e reorganização das condições sociais",
                "A substituição dos sacerdotes por juízes",
                "A obrigação de abandonar permanentemente as terras"
            ],
            resposta: 1,
            explicacao: "No Jubileu, havia proclamação de liberdade, retorno às propriedades familiares e orientações sobre a organização econômica do povo. Levítico 25:8-17."
        },

        {
            pergunta: "Por que o povo de Israel deveria evitar práticas semelhantes às das nações vizinhas?",
            alternativas: [
                "Porque todas as culturas estrangeiras eram idênticas",
                "Porque Israel deveria viver segundo os mandamentos de Deus e não segundo práticas contrárias à sua aliança",
                "Porque Deus proibiu toda relação comercial",
                "Porque Israel não poderia desenvolver atividades agrícolas"
            ],
            resposta: 1,
            explicacao: "Israel foi chamado a viver segundo os estatutos divinos, distinguindo-se das práticas pecaminosas das nações. Levítico 18:1-5."
        },

        {
            pergunta: "Qual era a finalidade das festas solenes apresentadas em Levítico 23?",
            alternativas: [
                "Organizar exclusivamente as atividades militares",
                "Estabelecer tempos de adoração, memória e celebração diante de Deus",
                "Determinar os períodos de conquista territorial",
                "Substituir a observância do sábado"
            ],
            resposta: 1,
            explicacao: "As festas solenes organizavam o calendário religioso de Israel e recordavam a ação de Deus na história do povo. Levítico 23."
        },

        {
            pergunta: "Qual princípio está presente nas instruções de Levítico sobre o tratamento dos estrangeiros?",
            alternativas: [
                "O estrangeiro deveria ser privado de toda proteção",
                "O estrangeiro deveria ser tratado com justiça e amor, como alguém que vive entre o povo",
                "O estrangeiro deveria assumir imediatamente o sacerdócio",
                "O estrangeiro não poderia participar de nenhuma atividade comunitária"
            ],
            resposta: 1,
            explicacao: "Levítico ordena que o estrangeiro residente seja tratado com amor, lembrando que Israel também foi estrangeiro no Egito. Levítico 19:33-34."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
       APROFUNDAMENTO TEOLÓGICO
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a relação entre a santidade de Deus e a santidade exigida de Israel em Levítico?",
            alternativas: [
                "A santidade de Israel deveria ser independente do caráter de Deus",
                "A santidade de Israel deveria refletir seu pertencimento ao Deus santo e sua vocação dentro da aliança",
                "A santidade era uma exigência exclusiva dos sacerdotes",
                "A santidade significava isolamento absoluto de toda atividade humana"
            ],
            resposta: 1,
            explicacao: "A santidade exigida de Israel deriva do próprio caráter de Deus e de seu chamado para ser um povo separado para Ele. Levítico 11:44-45; 19:2."
        },

        {
            pergunta: "Qual é a importância teológica do Dia da Expiação em Levítico 16?",
            alternativas: [
                "Demonstrar que o pecado não possui consequências",
                "Apresentar um rito anual de purificação do santuário e expiação pelas impurezas e transgressões de Israel",
                "Substituir definitivamente todas as festas israelitas",
                "Estabelecer uma cerimônia de coroação do sumo sacerdote"
            ],
            resposta: 1,
            explicacao: "O Dia da Expiação tratava da purificação do santuário e da expiação pelos pecados e impurezas do povo, ressaltando a necessidade de purificação diante de Deus. Levítico 16:16-34."
        },

        {
            pergunta: "O que a declaração de Levítico 17:11 ensina sobre o significado do sangue na expiação?",
            alternativas: [
                "O sangue possui valor mágico independente de Deus",
                "Deus designou o sangue, associado à vida, para realizar expiação sobre o altar",
                "O sangue substitui a obediência à aliança",
                "O sangue era utilizado apenas para fins alimentares"
            ],
            resposta: 1,
            explicacao: "O texto associa o sangue à vida e afirma que Deus o concedeu sobre o altar para fazer expiação pelas pessoas. Levítico 17:11."
        },

        {
            pergunta: "Como a legislação de Levítico 25 relaciona a propriedade da terra à soberania divina?",
            alternativas: [
                "A terra pertencia exclusivamente aos governantes humanos",
                "A terra pertence a Deus, e Israel deveria administrá-la reconhecendo essa soberania",
                "A terra poderia ser negociada sem qualquer limite",
                "A propriedade da terra era considerada superior à aliança"
            ],
            resposta: 1,
            explicacao: "Deus declara que a terra lhe pertence e que os israelitas são estrangeiros e peregrinos diante dele. Isso fundamenta as normas do Jubileu e da restituição. Levítico 25:23."
        },

        {
            pergunta: "Qual princípio teológico pode ser identificado nas leis de Levítico sobre justiça social?",
            alternativas: [
                "A riqueza determina o valor espiritual de uma pessoa",
                "A santidade deve alcançar também as relações sociais, econômicas e comunitárias",
                "A justiça deve ser aplicada somente aos sacerdotes",
                "A vida religiosa deve permanecer separada da vida cotidiana"
            ],
            resposta: 1,
            explicacao: "Levítico integra santidade e justiça, exigindo honestidade, cuidado com os necessitados e tratamento digno do próximo. Levítico 19:9-18."
        },

        {
            pergunta: "Qual é a relação entre as ofertas sacrificiais de Levítico e a compreensão bíblica posterior da obra de Cristo?",
            alternativas: [
                "Os sacrifícios levíticos e a obra de Cristo são apresentados como acontecimentos sem qualquer relação",
                "O Novo Testamento utiliza a linguagem sacrificial para explicar a obra de Cristo como sacrifício definitivo e superior",
                "Cristo é apresentado como alguém que aboliu a necessidade de perdão",
                "Os sacrifícios de Levítico são considerados superiores à obra de Cristo"
            ],
            resposta: 1,
            explicacao: "Hebreus apresenta Cristo como sumo sacerdote e sacrifício superior, cuja oferta é realizada uma vez por todas, em contraste com a repetição dos sacrifícios da antiga aliança. Hebreus 9:11-14; 10:10-14."
        },

        {
            pergunta: "O que a proibição de consumir sangue em Levítico 17 revela sobre a compreensão bíblica da vida?",
            alternativas: [
                "A vida pertence exclusivamente ao indivíduo",
                "A vida possui caráter sagrado e está sob a soberania de Deus",
                "A vida animal não possui qualquer relação com a criação",
                "O sangue era considerado uma mercadoria comum"
            ],
            resposta: 1,
            explicacao: "O texto ensina que a vida está no sangue e que Deus estabeleceu limites para seu uso, demonstrando sua autoridade sobre a vida. Levítico 17:10-14."
        },

        {
            pergunta: "Por que Levítico associa frequentemente a pureza ritual à possibilidade de aproximação do santuário?",
            alternativas: [
                "Porque toda impureza ritual era necessariamente um pecado moral",
                "Porque o santuário representava a presença santa de Deus, exigindo que o culto obedecesse às distinções estabelecidas por Ele",
                "Porque somente os ricos podiam entrar no santuário",
                "Porque as regras de pureza substituíam completamente os mandamentos morais"
            ],
            resposta: 1,
            explicacao: "As leis de pureza organizavam a aproximação do espaço sagrado. Impureza ritual e pecado moral não são categorias idênticas, embora algumas transgressões também produzissem impureza. Levítico 11–15."
        },

        {
            pergunta: "Qual é a relação entre a expressão 'Eu sou o Senhor' e os mandamentos de Levítico?",
            alternativas: [
                "É apenas uma fórmula literária sem função teológica",
                "Fundamenta a autoridade divina sobre a vida moral, religiosa e comunitária de Israel",
                "Indica que os mandamentos eram sugestões humanas",
                "Representa exclusivamente a autoridade política de Moisés"
            ],
            resposta: 1,
            explicacao: "A repetição da expressão 'Eu sou o Senhor' fundamenta os mandamentos na identidade e autoridade daquele que estabeleceu a aliança com Israel. Levítico 18–20."
        },

        {
            pergunta: "Qual é a mensagem teológica que une o sacerdócio, os sacrifícios, a santidade e a presença divina em Levítico?",
            alternativas: [
                "O ser humano pode aproximar-se de Deus sem considerar sua santidade",
                "O Deus santo estabelece meios de culto, purificação e consagração para habitar no meio de seu povo",
                "O sacerdócio existe apenas para organizar a política nacional",
                "A santidade é uma condição exclusiva da vida após a morte"
            ],
            resposta: 1,
            explicacao: "Levítico apresenta um Deus santo que deseja habitar no meio de seu povo e estabelece instruções para o culto, a purificação, a expiação e uma vida de santidade. Levítico 16:16; 19:2; 26:11-12."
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
                `BIBLOS: O nível ${nivel} de Levítico deveria possuir 10 questões.`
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
        "levitico",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "levitico",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "levitico",
        "dificil",
        dificil
    );


    /* ======================================================
       07. CONFIRMAÇÃO
    ====================================================== */

    console.info(
        "BIBLOS — Questionários de Levítico cadastrados."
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