/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: JOSUÉ

   Arquivo: js/quizzes/antigo-testamento/josue.js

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
            pergunta: "Quem assumiu a liderança de Israel depois da morte de Moisés?",

            alternativas: [
                "Arão",
                "Calebe",
                "Josué",
                "Eleazar"
            ],

            resposta: 2,

            explicacao: "Josué foi escolhido para suceder Moisés e conduzir Israel à Terra Prometida. Referência: Josué 1:1-2."
        },

        {
            pergunta: "Qual rio os israelitas atravessaram para entrar na Terra Prometida?",

            alternativas: [
                "Rio Nilo",
                "Rio Jordão",
                "Rio Eufrates",
                "Rio Tigre"
            ],

            resposta: 1,

            explicacao: "O povo atravessou o rio Jordão em terra seca, pela intervenção do Senhor. Referência: Josué 3:14-17."
        },

        {
            pergunta: "Qual cidade foi conquistada depois que os israelitas marcharam ao seu redor durante sete dias?",

            alternativas: [
                "Jericó",
                "Ai",
                "Hebrom",
                "Betel"
            ],

            resposta: 0,

            explicacao: "As muralhas de Jericó caíram depois que Israel cumpriu as instruções recebidas do Senhor. Referência: Josué 6:1-20."
        },

        {
            pergunta: "Qual mulher escondeu os espias israelitas em Jericó?",

            alternativas: [
                "Débora",
                "Rute",
                "Raabe",
                "Miriã"
            ],

            resposta: 2,

            explicacao: "Raabe recebeu os espias e os escondeu, demonstrando confiança no Deus de Israel. Referência: Josué 2:1-6."
        },

        {
            pergunta: "Qual era o nome do companheiro de Josué que permaneceu fiel durante a exploração de Canaã?",

            alternativas: [
                "Gideão",
                "Calebe",
                "Fineias",
                "Eleazar"
            ],

            resposta: 1,

            explicacao: "Calebe, juntamente com Josué, demonstrou confiança no Senhor quando os espias avaliaram a terra. Referência: Números 14:6-9; Josué 14:6-9."
        },

        {
            pergunta: "Qual foi o pecado cometido por Acã?",

            alternativas: [
                "Adorou publicamente um ídolo",
                "Escondeu objetos proibidos que havia tomado durante a conquista de Jericó",
                "Abandonou o exército de Israel",
                "Destruiu o altar do Senhor"
            ],

            resposta: 1,

            explicacao: "Acã tomou e escondeu objetos que deveriam ser consagrados ao Senhor, desobedecendo à ordem recebida. Referência: Josué 7:1, 20-21."
        },

        {
            pergunta: "Qual povo enganou os israelitas para conseguir estabelecer uma aliança com eles?",

            alternativas: [
                "Filisteus",
                "Gibeonitas",
                "Moabitas",
                "Amalequitas"
            ],

            resposta: 1,

            explicacao: "Os habitantes de Gibeão fingiram vir de uma terra distante e conseguiram estabelecer uma aliança com Israel. Referência: Josué 9:3-15."
        },

        {
            pergunta: "Qual foi o pedido especial de Josué durante a batalha contra os amorreus?",

            alternativas: [
                "Que o mar se abrisse novamente",
                "Que o sol se detivesse sobre Gibeão",
                "Que as muralhas de Jerusalém caíssem",
                "Que o Jordão voltasse a transbordar"
            ],

            resposta: 1,

            explicacao: "Josué pediu ao Senhor que o sol se detivesse sobre Gibeão e a lua sobre o vale de Aijalom. Referência: Josué 10:12-14."
        },

        {
            pergunta: "Qual foi o local escolhido para reunir Israel e renovar o compromisso com Deus no final do livro?",

            alternativas: [
                "Jericó",
                "Siquém",
                "Gibeão",
                "Betel"
            ],

            resposta: 1,

            explicacao: "Josué reuniu as tribos em Siquém, onde relembrou a história da ação divina e renovou a aliança com o povo. Referência: Josué 24:1-25."
        },

        {
            pergunta: "Qual declaração de compromisso Josué fez diante de Israel?",

            alternativas: [
                "Eu e minha casa serviremos ao Senhor",
                "Eu e minha casa governaremos Israel",
                "Eu e minha casa construiremos um reino",
                "Eu e minha casa voltaremos ao Egito"
            ],

            resposta: 0,

            explicacao: "Josué declarou publicamente seu compromisso de servir ao Senhor, convocando o povo a fazer sua escolha. Referência: Josué 24:15."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual foi a principal orientação que o Senhor deu a Josué no início de sua liderança?",

            alternativas: [
                "Confiar exclusivamente em sua capacidade militar",
                "Ser forte e corajoso, obedecendo à Lei e confiando na presença divina",
                "Evitar qualquer contato com outros povos",
                "Estabelecer imediatamente uma monarquia"
            ],

            resposta: 1,

            explicacao: "Josué deveria ser forte e corajoso, meditar na Lei e não se desviar dela, confiando na presença do Senhor. Referência: Josué 1:6-9."
        },

        {
            pergunta: "Qual foi o significado das doze pedras retiradas do leito do Jordão?",

            alternativas: [
                "Representavam os doze reis derrotados",
                "Serviriam como memorial para que as futuras gerações se lembrassem da travessia milagrosa",
                "Indicavam os limites das cidades levíticas",
                "Eram destinadas à construção do altar de Jericó"
            ],

            resposta: 1,

            explicacao: "As doze pedras foram levantadas como memorial da travessia, para que os filhos de Israel conhecessem o significado da intervenção divina. Referência: Josué 4:1-9, 20-24."
        },

        {
            pergunta: "Por que a conquista de Ai foi inicialmente malsucedida?",

            alternativas: [
                "Porque Josué abandonou o exército",
                "Porque os habitantes de Jericó ajudaram Ai",
                "Porque havia pecado no meio de Israel por causa da transgressão de Acã",
                "Porque o Jordão voltou a transbordar"
            ],

            resposta: 2,

            explicacao: "A derrota foi relacionada à transgressão de Acã, que tomou objetos consagrados ao Senhor, comprometendo a comunidade da aliança. Referência: Josué 7:1-12."
        },

        {
            pergunta: "Qual foi o erro cometido pelos líderes israelitas no episódio dos gibeonitas?",

            alternativas: [
                "Consultaram outros reis antes de tomar uma decisão",
                "Fizeram aliança sem consultar o Senhor",
                "Permitiram que os gibeonitas se tornassem sacerdotes",
                "Entregaram Jericó aos gibeonitas"
            ],

            resposta: 1,

            explicacao: "Os líderes examinaram as provisões dos visitantes, mas não buscaram a orientação do Senhor antes de estabelecer a aliança. Referência: Josué 9:14-15."
        },

        {
            pergunta: "Qual foi a atitude de Calebe ao receber sua herança na Terra Prometida?",

            alternativas: [
                "Recusou a herança e voltou ao deserto",
                "Pediu a região montanhosa de Hebrom, confiando na promessa recebida",
                "Exigiu a liderança de todas as tribos",
                "Solicitou a cidade de Jericó"
            ],

            resposta: 1,

            explicacao: "Calebe reivindicou a região de Hebrom, lembrando-se da promessa feita por Moisés e demonstrando confiança no Senhor. Referência: Josué 14:6-14."
        },

        {
            pergunta: "Qual era a função das cidades de refúgio estabelecidas em Israel?",

            alternativas: [
                "Servir como centros de treinamento militar",
                "Proteger o homicida involuntário até que seu caso fosse julgado",
                "Receber exclusivamente os estrangeiros",
                "Armazenar os tesouros conquistados nas guerras"
            ],

            resposta: 1,

            explicacao: "As cidades de refúgio ofereciam proteção ao homicida involuntário contra a vingança imediata, permitindo a aplicação da justiça. Referência: Josué 20:1-9."
        },

        {
            pergunta: "Por que as tribos de Rúben, Gade e meia tribo de Manassés receberam uma orientação especial antes de retornar às suas terras?",

            alternativas: [
                "Porque haviam sido excluídas da aliança",
                "Porque deveriam construir um novo templo",
                "Porque precisavam manter seu compromisso de ajudar as demais tribos e permanecer fiéis ao Senhor",
                "Porque haviam perdido suas heranças"
            ],

            resposta: 2,

            explicacao: "Josué reconheceu que essas tribos haviam cumprido seu compromisso de auxiliar seus irmãos e as exortou a permanecerem fiéis ao Senhor. Referência: Josué 22:1-6."
        },

        {
            pergunta: "Qual foi a controvérsia envolvendo o altar construído pelas tribos que retornaram ao lado oriental do Jordão?",

            alternativas: [
                "As outras tribos pensaram que o altar representava uma rebelião religiosa, mas ele havia sido construído como testemunho de unidade",
                "O altar foi construído para substituir o tabernáculo",
                "O altar foi dedicado aos deuses de Canaã",
                "O altar foi construído para impedir a travessia do Jordão"
            ],

            resposta: 0,

            explicacao: "As tribos orientais explicaram que o altar não seria usado para sacrifícios, mas serviria como testemunho de que também pertenciam ao povo do Senhor. Referência: Josué 22:10-29."
        },

        {
            pergunta: "Qual foi o propósito do discurso final de Josué em Siquém?",

            alternativas: [
                "Anunciar a escolha de um novo rei",
                "Relembrar a fidelidade de Deus e convocar Israel à renovação da aliança",
                "Declarar encerrada a adoração ao Senhor",
                "Determinar a construção de um novo templo"
            ],

            resposta: 1,

            explicacao: "Josué relembrou a história da salvação e convocou o povo a abandonar os deuses estrangeiros e servir exclusivamente ao Senhor. Referência: Josué 24:1-25."
        },

        {
            pergunta: "O que aconteceu com a geração que havia testemunhado as obras do Senhor durante a liderança de Josué?",

            alternativas: [
                "Foi levada imediatamente para o exílio",
                "Permaneceu fiel durante todas as gerações seguintes",
                "Serviu ao Senhor durante a vida de Josué e dos anciãos que conheceram suas obras",
                "Abandonou a terra e retornou ao Egito"
            ],

            resposta: 2,

            explicacao: "Josué 24:31 registra que Israel serviu ao Senhor durante a vida de Josué e dos anciãos que sobreviveram a ele e conheceram as obras realizadas pelo Senhor. Referência: Josué 24:29-31."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a importância teológica da repetição da expressão 'sê forte e corajoso' em Josué 1?",

            alternativas: [
                "A coragem humana é apresentada como substituta da obediência",
                "A missão de Josué depende da presença de Deus e de sua fidelidade à Lei",
                "Josué deveria conquistar a terra sem considerar a vontade divina",
                "A expressão significa que Israel não enfrentaria oposição"
            ],

            resposta: 1,

            explicacao: "A coragem de Josué está fundamentada na promessa da presença divina e na responsabilidade de obedecer à Lei, não em autossuficiência militar. Referência: Josué 1:5-9."
        },

        {
            pergunta: "Qual é a relação entre a travessia do Jordão em Josué 3 e a travessia do mar Vermelho em Êxodo 14?",

            alternativas: [
                "Os dois acontecimentos são apresentados como manifestações da ação poderosa de Deus em favor de seu povo",
                "O episódio do Jordão demonstra que Israel já não dependia de Deus",
                "A travessia do Jordão ocorreu antes da libertação do Egito",
                "Os dois acontecimentos representam derrotas militares de Israel"
            ],

            resposta: 0,

            explicacao: "Ambas as travessias demonstram o poder do Senhor para abrir caminho ao seu povo e reforçam a continuidade entre a libertação do Egito e a entrada na terra. Referência: Êxodo 14:21-31; Josué 3:14-17; 4:23-24."
        },

        {
            pergunta: "Qual é o significado da inclusão de Raabe na narrativa da conquista de Jericó?",

            alternativas: [
                "A salvação de Raabe demonstra que a origem estrangeira não impedia alguém de reconhecer o Senhor e encontrar lugar entre seu povo",
                "A narrativa ensina que todos os habitantes de Canaã deveriam ser excluídos da comunidade",
                "Raabe foi escolhida por pertencer à linhagem sacerdotal de Israel",
                "A história demonstra que a fé não possui importância na relação com Deus"
            ],

            resposta: 0,

            explicacao: "Raabe reconheceu o Senhor como Deus nos céus e na terra, protegeu os espias e foi preservada com sua família. O Novo Testamento também destaca sua fé. Referência: Josué 2:8-14; 6:22-25; Hebreus 11:31; Tiago 2:25."
        },

        {
            pergunta: "Como o episódio de Acã em Josué 7 contribui para a compreensão da responsabilidade comunitária na aliança?",

            alternativas: [
                "Demonstra que as ações individuais nunca afetam a comunidade",
                "Apresenta a transgressão individual como algo que pode comprometer toda a comunidade da aliança",
                "Ensina que a justiça deveria ser aplicada somente aos líderes",
                "Afirma que o pecado não possui consequências para a vida coletiva"
            ],

            resposta: 1,

            explicacao: "A narrativa mostra que a transgressão de Acã afetou Israel como comunidade, ressaltando a dimensão coletiva da aliança. Referência: Josué 7:1, 10-12."
        },

        {
            pergunta: "Qual é a importância da distribuição da terra entre as tribos no desenvolvimento da narrativa bíblica?",

            alternativas: [
                "Demonstra que as promessas feitas aos patriarcas não tinham relação com a história de Israel",
                "Representa a concretização histórica da promessa da terra, embora a narrativa também reconheça territórios ainda não conquistados",
                "Significa que todas as dificuldades de Israel haviam desaparecido definitivamente",
                "Estabelece que somente a tribo de Judá poderia possuir terras"
            ],

            resposta: 1,

            explicacao: "A distribuição da terra representa o cumprimento da promessa divina aos patriarcas, mas Josué 13:1 reconhece que ainda restava muita terra a possuir. Referência: Josué 13:1-7; 21:43-45."
        },

        {
            pergunta: "O que Josué 21:43-45 afirma sobre o cumprimento das promessas divinas?",

            alternativas: [
                "Que o Senhor cumpriu as promessas feitas a Israel, e nenhuma delas falhou",
                "Que Israel conquistou a terra sem qualquer intervenção divina",
                "Que somente algumas tribos receberam herança",
                "Que a promessa da terra foi cancelada após a morte de Moisés"
            ],

            resposta: 0,

            explicacao: "O texto declara que o Senhor deu a Israel toda a terra prometida, concedeu descanso e cumpriu todas as boas promessas feitas ao povo. Referência: Josué 21:43-45."
        },

        {
            pergunta: "Qual é a principal lição teológica do episódio do altar em Josué 22?",

            alternativas: [
                "A unidade do povo deveria ser preservada por meio da comunicação, do discernimento e da fidelidade ao Senhor",
                "Qualquer construção religiosa deveria ser imediatamente destruída",
                "As tribos orientais não faziam parte da aliança",
                "A adoração deveria ser realizada independentemente da Lei"
            ],

            resposta: 0,

            explicacao: "A controvérsia demonstra os perigos de julgamentos precipitados e a importância do diálogo para preservar a unidade e a fidelidade da comunidade. Referência: Josué 22:10-34."
        },

        {
            pergunta: "Como a declaração 'eu e a minha casa serviremos ao Senhor', em Josué 24:15, deve ser compreendida no contexto do capítulo?",

            alternativas: [
                "Como uma declaração isolada sobre a vida doméstica, sem relação com a aliança",
                "Como uma afirmação de compromisso familiar inserida em uma convocação nacional à fidelidade exclusiva ao Senhor",
                "Como uma ordem para abandonar a comunidade de Israel",
                "Como uma promessa de que a família de Josué governaria todas as tribos"
            ],

            resposta: 1,

            explicacao: "A declaração de Josué faz parte de uma convocação para que Israel escolha a quem servirá, rejeitando outros deuses e renovando seu compromisso com o Senhor. Referência: Josué 24:14-25."
        },

        {
            pergunta: "Qual é a relação entre a liderança de Josué e a futura narrativa do livro de Juízes?",

            alternativas: [
                "Josué estabelece uma monarquia que continuará em Juízes",
                "A morte de Josué e dos anciãos prepara a narrativa de uma geração posterior marcada por infidelidade e instabilidade espiritual",
                "Juízes narra acontecimentos anteriores à conquista de Canaã",
                "O livro de Juízes afirma que Israel permaneceu fiel durante toda a sua história"
            ],

            resposta: 1,

            explicacao: "Josué termina destacando a fidelidade da geração que conheceu as obras do Senhor. Juízes começa apresentando uma geração posterior que não conhecia o Senhor nem as suas obras. Referência: Josué 24:31; Juízes 2:7-12."
        },

        {
            pergunta: "Qual é a importância da morte de Josué e da preservação dos ossos de José no encerramento do livro?",

            alternativas: [
                "Indica que a história da aliança havia terminado definitivamente",
                "Marca a memória de uma geração que testemunhou o cumprimento das promessas e recorda a antiga promessa feita aos patriarcas",
                "Demonstra que Josué deveria ser adorado como uma divindade",
                "Significa que todas as tribos deveriam abandonar suas heranças"
            ],

            resposta: 1,

            explicacao: "O encerramento registra a morte de Josué e também o sepultamento dos ossos de José em Siquém, recordando a promessa divina de dar aquela terra aos descendentes de Jacó. Referência: Josué 24:29-32; Gênesis 50:24-25."
        }

    ];


    /* ======================================================
       05. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "josue",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "josue",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "josue",
        "dificil",
        dificil
    );


    /* ======================================================
       06. CONFIRMAÇÃO
    ====================================================== */

    console.info(
        "BIBLOS: questionários de Josué carregados com sucesso."
    );

})();