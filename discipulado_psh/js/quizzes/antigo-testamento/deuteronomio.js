/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: DEUTERONÔMIO

   Arquivo: js/quizzes/antigo-testamento/deuteronomio.js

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
            pergunta: "Quem é o principal personagem humano que transmite os discursos registrados em Deuteronômio?",

            alternativas: [
                "Josué",
                "Moisés",
                "Arão",
                "Calebe"
            ],

            resposta: 1,

            explicacao: "Moisés apresenta os discursos de Deuteronômio ao povo de Israel antes da entrada na Terra Prometida. Referência: Deuteronômio 1:1-5."
        },

        {
            pergunta: "Em que região Moisés pronunciou os discursos registrados no início do livro?",

            alternativas: [
                "Nas planícies de Moabe",
                "No Egito",
                "Em Belém",
                "No monte Carmelo"
            ],

            resposta: 0,

            explicacao: "Os discursos de Moisés foram pronunciados nas planícies de Moabe, além do Jordão. Referência: Deuteronômio 1:5."
        },

        {
            pergunta: "Qual geração de israelitas estava sendo preparada para entrar na Terra Prometida?",

            alternativas: [
                "A geração que saiu do Egito",
                "A geração dos patriarcas",
                "A nova geração que cresceu durante a caminhada no deserto",
                "A geração que viveu no exílio"
            ],

            resposta: 2,

            explicacao: "Deuteronômio dirige-se à geração que estava prestes a atravessar o Jordão e ocupar a terra prometida aos seus antepassados. Referência: Deuteronômio 1:39; 6:1-3."
        },

        {
            pergunta: "Qual mandamento começa com as palavras: 'Ouve, Israel, o Senhor nosso Deus é o único Senhor'?",

            alternativas: [
                "O mandamento do sábado",
                "O Shemá",
                "A lei do jubileu",
                "A lei das primícias"
            ],

            resposta: 1,

            explicacao: "O Shemá é uma declaração central da fé de Israel, convocando o povo a reconhecer a unicidade do Senhor e a amá-lo integralmente. Referência: Deuteronômio 6:4-5."
        },

        {
            pergunta: "Segundo Deuteronômio 6, onde os israelitas deveriam ensinar os mandamentos de Deus?",

            alternativas: [
                "Somente no templo",
                "Apenas durante as festas religiosas",
                "Em sua vida cotidiana, ensinando também aos filhos",
                "Somente aos sacerdotes"
            ],

            resposta: 2,

            explicacao: "Os mandamentos deveriam fazer parte da vida cotidiana, sendo ensinados aos filhos em diferentes circunstâncias. Referência: Deuteronômio 6:6-9."
        },

        {
            pergunta: "Qual alimento é mencionado como parte da descrição da abundância da Terra Prometida?",

            alternativas: [
                "Trigo",
                "Arroz",
                "Milho",
                "Café"
            ],

            resposta: 0,

            explicacao: "Deuteronômio descreve a terra como lugar de abundância, mencionando trigo, cevada, vinhas, figueiras, romãzeiras, oliveiras e mel. Referência: Deuteronômio 8:7-8."
        },

        {
            pergunta: "Qual foi a atitude de Moisés quando recebeu a notícia de que não entraria na Terra Prometida?",

            alternativas: [
                "Abandonou Israel",
                "Pediu para voltar ao Egito",
                "Suplicou ao Senhor que lhe permitisse atravessar o Jordão",
                "Declarou que Josué não deveria liderar o povo"
            ],

            resposta: 2,

            explicacao: "Moisés suplicou ao Senhor que lhe permitisse atravessar o Jordão e contemplar a terra, mas seu pedido não foi concedido. Referência: Deuteronômio 3:23-27."
        },

        {
            pergunta: "Quem foi escolhido para suceder Moisés na liderança de Israel?",

            alternativas: [
                "Calebe",
                "Josué",
                "Eleazar",
                "Fineias"
            ],

            resposta: 1,

            explicacao: "Josué foi comissionado para conduzir o povo e atravessar o Jordão. Referência: Deuteronômio 31:7-8."
        },

        {
            pergunta: "Qual monte é apresentado como o lugar onde Moisés morreu?",

            alternativas: [
                "Monte Sinai",
                "Monte Carmelo",
                "Monte Nebo",
                "Monte das Oliveiras"
            ],

            resposta: 2,

            explicacao: "Moisés subiu ao monte Nebo, de onde contemplou a Terra Prometida antes de morrer. Referência: Deuteronômio 34:1-5."
        },

        {
            pergunta: "Segundo Deuteronômio 34, como é descrita a relação de Moisés com o Senhor?",

            alternativas: [
                "Como um profeta desconhecido",
                "Como um rei de Israel",
                "Como um homem que conheceu pessoalmente o Senhor",
                "Como um sacerdote que nunca deixou o tabernáculo"
            ],

            resposta: 2,

            explicacao: "O encerramento de Deuteronômio destaca que nunca mais se levantou em Israel profeta como Moisés, a quem o Senhor conhecera face a face. Referência: Deuteronômio 34:10."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual é a principal função dos discursos de Moisés em Deuteronômio?",

            alternativas: [
                "Apresentar uma nova religião diferente da aliança do Sinai",
                "Relembrar a história, reafirmar a aliança e orientar a nova geração",
                "Descrever exclusivamente as guerras futuras de Israel",
                "Substituir todos os livros anteriores da Lei"
            ],

            resposta: 1,

            explicacao: "Deuteronômio retoma a história e os mandamentos recebidos anteriormente, preparando a nova geração para viver fielmente na terra. Referência: Deuteronômio 1:1-8; 4:1-8."
        },

        {
            pergunta: "Por que Moisés relembra repetidamente a libertação do Egito?",

            alternativas: [
                "Para demonstrar que Israel conquistou sua liberdade por força militar",
                "Para justificar a superioridade econômica de Israel",
                "Para fundamentar a identidade de Israel na ação libertadora e na fidelidade de Deus",
                "Para ensinar que o Egito deveria ser imitado"
            ],

            resposta: 2,

            explicacao: "A memória do Êxodo fundamenta a obediência, a gratidão e a identidade de Israel como povo libertado pelo Senhor. Referência: Deuteronômio 5:6; 6:20-23; 15:15."
        },

        {
            pergunta: "Qual advertência aparece em Deuteronômio 8 sobre a prosperidade na Terra Prometida?",

            alternativas: [
                "A riqueza deveria ser abandonada imediatamente",
                "O povo não deveria esquecer o Senhor ao desfrutar da prosperidade",
                "A prosperidade seria sempre sinal de desobediência",
                "Somente os sacerdotes poderiam possuir propriedades"
            ],

            resposta: 1,

            explicacao: "Moisés adverte que a abundância poderia levar Israel ao orgulho e ao esquecimento daquele que lhe concedeu prosperidade. Referência: Deuteronômio 8:11-18."
        },

        {
            pergunta: "Qual era a finalidade das cidades de refúgio mencionadas em Deuteronômio?",

            alternativas: [
                "Abrigar exclusivamente sacerdotes",
                "Proteger pessoas que matassem alguém involuntariamente, até que seu caso fosse julgado",
                "Servir como centros comerciais",
                "Receber estrangeiros que desejassem morar em Israel"
            ],

            resposta: 1,

            explicacao: "As cidades de refúgio ofereciam proteção ao homicida involuntário, distinguindo esse caso do assassinato intencional. Referência: Deuteronômio 19:1-13."
        },

        {
            pergunta: "Qual princípio deveria orientar a administração da justiça em Israel?",

            alternativas: [
                "Favorecer os ricos e influentes",
                "Considerar a posição social do acusado",
                "Julgar com imparcialidade e não aceitar suborno",
                "Permitir que cada tribo estabelecesse sua própria verdade"
            ],

            resposta: 2,

            explicacao: "Os juízes deveriam julgar com justiça, sem parcialidade e sem aceitar suborno, pois a justiça pertence ao Senhor. Referência: Deuteronômio 16:18-20."
        },

        {
            pergunta: "Qual era a orientação de Deuteronômio em relação aos estrangeiros, órfãos e viúvas?",

            alternativas: [
                "Deveriam ser excluídos das celebrações",
                "Deveriam receber proteção e consideração nas práticas sociais e econômicas",
                "Deveriam pagar tributos superiores",
                "Deveriam permanecer fora das cidades"
            ],

            resposta: 1,

            explicacao: "A Lei ordenava que Israel tratasse essas pessoas com justiça e generosidade, lembrando-se de que também havia sido estrangeiro no Egito. Referência: Deuteronômio 10:17-19; 24:17-22."
        },

        {
            pergunta: "O que deveria acontecer com a Lei quando o povo se reunisse a cada sete anos na Festa dos Tabernáculos?",

            alternativas: [
                "Deveria ser escondida para evitar alterações",
                "Deveria ser lida publicamente diante de todo o povo",
                "Deveria ser ensinada somente aos sacerdotes",
                "Deveria ser substituída por novas leis"
            ],

            resposta: 1,

            explicacao: "A Lei deveria ser lida diante de homens, mulheres, crianças e estrangeiros, para que todos ouvissem, aprendessem e temessem ao Senhor. Referência: Deuteronômio 31:9-13."
        },

        {
            pergunta: "Qual era a importância da escolha de um rei segundo Deuteronômio 17?",

            alternativas: [
                "O rei estaria acima da Lei",
                "O rei deveria acumular riquezas e poder militar",
                "O rei deveria submeter-se à Lei de Deus e não se exaltar sobre seus irmãos",
                "O rei deveria estabelecer uma religião própria"
            ],

            resposta: 2,

            explicacao: "O rei deveria escrever e ler uma cópia da Lei, aprendendo a temer ao Senhor e evitando exaltar-se sobre seus irmãos. Referência: Deuteronômio 17:14-20."
        },

        {
            pergunta: "Qual é o sentido da declaração de Deuteronômio 30 sobre a palavra de Deus estar próxima do povo?",

            alternativas: [
                "A Lei era impossível de compreender",
                "A vontade revelada de Deus não estava inacessível, mas próxima para ser conhecida e praticada",
                "Somente os profetas poderiam conhecer os mandamentos",
                "A obediência dependia de viagens a terras distantes"
            ],

            resposta: 1,

            explicacao: "Moisés declara que a palavra está perto, na boca e no coração do povo, para que seja praticada. Referência: Deuteronômio 30:11-14."
        },

        {
            pergunta: "Qual foi a instrução dada por Moisés a Josué diante de todo Israel?",

            alternativas: [
                "Que abandonasse a liderança após a morte de Moisés",
                "Que confiasse apenas na força militar",
                "Que fosse forte e corajoso, pois o Senhor estaria com ele",
                "Que esperasse uma nova revelação antes de entrar na terra"
            ],

            resposta: 2,

            explicacao: "Moisés encoraja Josué a ser forte e corajoso, lembrando-lhe que o Senhor iria adiante dele e não o abandonaria. Referência: Deuteronômio 31:7-8."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a relação entre Deuteronômio e a aliança estabelecida no Sinai?",

            alternativas: [
                "Deuteronômio rejeita a aliança anterior e estabelece uma religião inteiramente diferente",
                "Deuteronômio reafirma e aplica os compromissos da aliança à geração que entraria na terra",
                "Deuteronômio elimina os mandamentos relacionados à vida comunitária",
                "Deuteronômio apresenta uma aliança exclusiva para os sacerdotes"
            ],

            resposta: 1,

            explicacao: "O livro retoma os mandamentos e a história da aliança, convocando a nova geração a assumir suas responsabilidades diante do Senhor. Referência: Deuteronômio 5:1-5; 29:1-15."
        },

        {
            pergunta: "Em Deuteronômio 6:4-5, qual é a relação entre a afirmação da unicidade do Senhor e o mandamento de amá-lo?",

            alternativas: [
                "A unicidade de Deus fundamenta uma devoção integral e exclusiva ao Senhor",
                "O amor a Deus é apresentado como uma prática restrita aos sacerdotes",
                "A declaração ensina que Israel deveria adorar várias divindades",
                "O mandamento trata apenas de sentimentos, sem relação com a obediência"
            ],

            resposta: 0,

            explicacao: "O reconhecimento de que o Senhor é o único Deus fundamenta o chamado para amá-lo com todo o coração, alma e força. Referência: Deuteronômio 6:4-6."
        },

        {
            pergunta: "Qual é o significado teológico da afirmação de Deuteronômio 7 de que Israel foi escolhido pelo Senhor?",

            alternativas: [
                "Israel foi escolhido por possuir maior força militar",
                "Israel foi escolhido por sua superioridade numérica",
                "A eleição está fundamentada no amor e na fidelidade do Senhor à aliança",
                "A escolha significava que Israel nunca poderia ser disciplinado"
            ],

            resposta: 2,

            explicacao: "Moisés afirma que Israel não foi escolhido por ser numeroso, mas porque o Senhor o amou e permaneceu fiel ao juramento feito aos antepassados. Referência: Deuteronômio 7:6-9."
        },

        {
            pergunta: "Como Deuteronômio 8 relaciona a experiência do deserto à formação espiritual de Israel?",

            alternativas: [
                "O deserto demonstrou que Deus havia abandonado definitivamente o povo",
                "O deserto foi uma experiência de humilhação, prova e ensino, para revelar a dependência humana de Deus",
                "O deserto serviu apenas como preparação militar",
                "O deserto provou que Israel não precisava da palavra divina"
            ],

            resposta: 1,

            explicacao: "A caminhada no deserto é interpretada como disciplina e ensino, revelando que o ser humano não vive somente de pão, mas de tudo o que procede do Senhor. Referência: Deuteronômio 8:2-3."
        },

        {
            pergunta: "Qual é a importância de Deuteronômio 10:12-13 para a compreensão da obediência à aliança?",

            alternativas: [
                "Deus exige apenas sacrifícios externos",
                "A fidelidade envolve temor, amor, serviço e observância dos mandamentos",
                "A obediência é necessária somente em tempos de guerra",
                "A Lei não possui relação com a vida interior"
            ],

            resposta: 1,

            explicacao: "O texto reúne dimensões interiores e práticas da fidelidade: temer, andar nos caminhos do Senhor, amá-lo, servi-lo de todo o coração e guardar seus mandamentos. Referência: Deuteronômio 10:12-13."
        },

        {
            pergunta: "Qual é o significado da cerimônia de bênçãos e maldições descrita em Deuteronômio 27 e 28?",

            alternativas: [
                "A aliança não possuía consequências para a vida nacional",
                "A cerimônia expressava solenemente as consequências da fidelidade e da infidelidade à aliança",
                "As maldições eram dirigidas exclusivamente aos povos estrangeiros",
                "As bênçãos dependiam apenas da riqueza individual"
            ],

            resposta: 1,

            explicacao: "As bênçãos e maldições apresentam as consequências pactuais da obediência e da desobediência, abrangendo a vida comunitária e nacional de Israel. Referência: Deuteronômio 27:11-26; 28:1-68."
        },

        {
            pergunta: "Qual é a importância da expressão 'escolhe, pois, a vida', em Deuteronômio 30:19?",

            alternativas: [
                "É um convite à escolha entre a fidelidade ao Senhor, que conduz à vida, e a infidelidade, que conduz à morte",
                "É uma promessa de que Israel nunca enfrentaria dificuldades",
                "É uma ordem para abandonar a aliança e buscar outros deuses",
                "É uma referência exclusiva à longevidade física"
            ],

            resposta: 0,

            explicacao: "Moisés apresenta diante do povo a vida e o bem, a morte e o mal, convocando Israel a escolher a vida por meio do amor e da fidelidade ao Senhor. Referência: Deuteronômio 30:15-20."
        },

        {
            pergunta: "Como Deuteronômio 18:15-19 apresenta a expectativa de um profeta semelhante a Moisés?",

            alternativas: [
                "Como a promessa de que todos os reis seriam profetas",
                "Como a promessa de um profeta levantado por Deus, cuja palavra deveria ser ouvida",
                "Como uma autorização para qualquer pessoa falar em nome de Deus",
                "Como uma rejeição definitiva da função profética"
            ],

            resposta: 1,

            explicacao: "Moisés anuncia que o Senhor levantaria um profeta semelhante a ele, dentre os próprios israelitas, e ordena que o povo o ouça. O Novo Testamento relaciona essa passagem a Jesus em Atos 3:22-23."
        },

        {
            pergunta: "Qual é a relação entre Deuteronômio 21:22-23 e Gálatas 3:13?",

            alternativas: [
                "Paulo rejeita completamente a Lei de Moisés",
                "Paulo utiliza a linguagem da maldição da Lei para explicar como Cristo assumiu a maldição em favor dos que creem",
                "Paulo afirma que Jesus foi condenado por desobedecer à Lei",
                "A passagem trata exclusivamente das regras de sepultamento"
            ],

            resposta: 1,

            explicacao: "Deuteronômio estabelece que o pendurado no madeiro está sob maldição. Paulo aplica essa linguagem à obra de Cristo, que se fez maldição em favor de nós. Referência: Deuteronômio 21:22-23; Gálatas 3:13."
        },

        {
            pergunta: "Qual é a importância do encerramento de Deuteronômio 34 para a compreensão da história bíblica?",

            alternativas: [
                "Moisés é apresentado como o último personagem importante da história de Israel",
                "A morte de Moisés encerra a promessa feita a Abraão",
                "O livro reconhece a singularidade de Moisés e prepara a continuidade da história sob a liderança de Josué",
                "A morte de Moisés significa que Deus deixou de conduzir Israel"
            ],

            resposta: 2,

            explicacao: "O encerramento destaca a singularidade de Moisés como servo e profeta do Senhor, mas a missão de conduzir Israel continua com Josué. Referência: Deuteronômio 34:9-12; Josué 1:1-9."
        }

    ];


    /* ======================================================
       05. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "deuteronomio",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "deuteronomio",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "deuteronomio",
        "dificil",
        dificil
    );


    /* ======================================================
       06. CONFIRMAÇÃO
    ====================================================== */

    console.info(
        "BIBLOS: questionários de Deuteronômio carregados com sucesso."
    );

})();