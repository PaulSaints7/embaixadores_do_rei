/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO BÍBLICO — 1 REIS

   Arquivo: js/quizzes/antigo-testamento/1-reis.js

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
            pergunta: "Quem sucedeu Davi no trono de Israel?",

            alternativas: [
                "Absalão",
                "Salomão",
                "Adonias",
                "Joabe"
            ],

            resposta: 1,

            explicacao: "Salomão foi escolhido por Davi, conforme a orientação do Senhor, para sucedê-lo como rei de Israel (1 Reis 1:28-40; 2:12)."
        },

        {
            pergunta: "Qual era o nome da mãe de Salomão?",

            alternativas: [
                "Abigail",
                "Mical",
                "Bate-Seba",
                "Tamar"
            ],

            resposta: 2,

            explicacao: "Bate-Seba era mãe de Salomão e participou dos acontecimentos relacionados à sua confirmação como sucessor de Davi (1 Reis 1:11-31)."
        },

        {
            pergunta: "O que Salomão pediu a Deus quando o Senhor lhe apareceu em sonho?",

            alternativas: [
                "Riquezas e propriedades",
                "Uma vida longa",
                "Sabedoria para governar o povo",
                "Vitória sobre todos os povos vizinhos"
            ],

            resposta: 2,

            explicacao: "Salomão pediu um coração compreensivo para governar o povo e discernir entre o bem e o mal (1 Reis 3:5-12)."
        },

        {
            pergunta: "Qual foi a atitude de Salomão diante das duas mulheres que disputavam a maternidade de uma criança?",

            alternativas: [
                "Mandou prender as duas mulheres.",
                "Determinou que a criança fosse dividida em duas partes.",
                "Entregou a criança à mulher que demonstrou compaixão, revelando ser sua verdadeira mãe.",
                "Transferiu o julgamento aos sacerdotes."
            ],

            resposta: 2,

            explicacao: "Salomão identificou a verdadeira mãe quando ela preferiu entregar a criança viva a perdê-la. O episódio revelou a sabedoria concedida por Deus (1 Reis 3:16-28)."
        },

        {
            pergunta: "Qual rei de Tiro ajudou Salomão fornecendo materiais para a construção do templo?",

            alternativas: [
                "Hirão",
                "Acabe",
                "Ben-Hadade",
                "Jeú"
            ],

            resposta: 0,

            explicacao: "Hirão, rei de Tiro, estabeleceu relações com Salomão e forneceu madeira de cedro e cipreste para as construções reais e para o templo (1 Reis 5:1-10)."
        },

        {
            pergunta: "Qual construção ficou especialmente associada ao reinado de Salomão?",

            alternativas: [
                "A reconstrução dos muros de Jericó",
                "O templo do Senhor em Jerusalém",
                "A torre de Babel",
                "O palácio de Faraó"
            ],

            resposta: 1,

            explicacao: "Salomão construiu o templo em Jerusalém, realizando o projeto que havia sido preparado por Davi (1 Reis 6:1-14; 1 Crônicas 22:6-10)."
        },

        {
            pergunta: "Quem foi o primeiro rei do reino do Norte depois da divisão de Israel?",

            alternativas: [
                "Roboão",
                "Jeroboão",
                "Onri",
                "Acabe"
            ],

            resposta: 1,

            explicacao: "Jeroboão tornou-se rei das dez tribos do Norte depois da divisão do reino, enquanto Roboão permaneceu governando Judá (1 Reis 12:16-20)."
        },

        {
            pergunta: "Qual rei governou Judá depois da divisão do reino?",

            alternativas: [
                "Roboão",
                "Jeroboão",
                "Acabe",
                "Nadabe"
            ],

            resposta: 0,

            explicacao: "Roboão, filho de Salomão, permaneceu como rei sobre Judá depois que as dez tribos do Norte se separaram (1 Reis 12:16-17)."
        },

        {
            pergunta: "Qual profeta anunciou a Acabe uma seca sobre Israel?",

            alternativas: [
                "Eliseu",
                "Natã",
                "Elias",
                "Isaías"
            ],

            resposta: 2,

            explicacao: "Elias anunciou a Acabe que não haveria chuva nem orvalho em Israel durante aqueles anos, conforme sua palavra (1 Reis 17:1)."
        },

        {
            pergunta: "Em qual monte Elias confrontou os profetas de Baal?",

            alternativas: [
                "Monte Sinai",
                "Monte Carmelo",
                "Monte Nebo",
                "Monte das Oliveiras"
            ],

            resposta: 1,

            explicacao: "No monte Carmelo, Elias confrontou os profetas de Baal e demonstrou ao povo que o Senhor é o verdadeiro Deus (1 Reis 18:19-39)."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
       Compreensão narrativa, histórica e institucional.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Por que Adonias tentou assumir o trono enquanto Davi ainda estava vivo?",

            alternativas: [
                "Porque Salomão havia renunciado publicamente à sucessão.",
                "Porque desejava estabelecer sua própria autoridade como sucessor de Davi, sem aguardar a decisão real.",
                "Porque havia recebido uma ordem direta do profeta Elias.",
                "Porque o povo havia destruído o palácio de Jerusalém."
            ],

            resposta: 1,

            explicacao: "Adonias exaltou-se, preparou carros e cavaleiros e reuniu apoiadores para proclamar-se rei. Sua iniciativa contrariava a decisão de Davi sobre a sucessão (1 Reis 1:5-10, 17-30)."
        },

        {
            pergunta: "Qual foi a principal razão apresentada por Salomão para pedir sabedoria em vez de riquezas ou longevidade?",

            alternativas: [
                "Queria tornar-se conhecido entre os reis estrangeiros.",
                "Reconhecia sua inexperiência e precisava de discernimento para governar o povo escolhido por Deus.",
                "Desejava substituir os sacerdotes no serviço religioso.",
                "Pretendia conquistar os territórios do Egito."
            ],

            resposta: 1,

            explicacao: "Salomão reconheceu sua limitação diante da responsabilidade de governar um povo numeroso e pediu discernimento para exercer a justiça (1 Reis 3:7-9)."
        },

        {
            pergunta: "Qual foi o principal significado da dedicação do templo realizada por Salomão?",

            alternativas: [
                "Demonstrar que Deus poderia ser limitado a uma construção humana.",
                "Celebrar a presença e a fidelidade de Deus, reconhecendo que nem os céus poderiam contê-lo.",
                "Estabelecer Jerusalém como centro político de todos os povos da terra.",
                "Substituir definitivamente a aliança feita com Abraão."
            ],

            resposta: 1,

            explicacao: "Na oração de dedicação, Salomão reconheceu que nem os céus dos céus poderiam conter Deus, muito menos o templo construído por mãos humanas (1 Reis 8:22-30)."
        },

        {
            pergunta: "Qual foi a principal causa apresentada em 1 Reis para a divisão do reino após a morte de Salomão?",

            alternativas: [
                "A invasão dos filisteus durante a coroação de Roboão.",
                "A infidelidade religiosa de Salomão e o juízo anunciado por Deus, associado à resposta insensata de Roboão ao povo.",
                "A morte de Elias antes da coroação de Jeroboão.",
                "A destruição do templo pelos exércitos assírios."
            ],

            resposta: 1,

            explicacao: "Deus anunciou a divisão do reino por causa da infidelidade de Salomão. A atitude de Roboão diante das reivindicações do povo contribuiu diretamente para a ruptura política (1 Reis 11:9-13; 12:1-20)."
        },

        {
            pergunta: "Por que Jeroboão estabeleceu centros de culto em Betel e Dã?",

            alternativas: [
                "Para facilitar a peregrinação do povo e preservar integralmente o culto estabelecido por Deus.",
                "Para impedir que o povo continuasse subindo a Jerusalém, estabelecendo santuários e imagens de bezerros de ouro.",
                "Para transferir a arca da aliança para o reino do Norte.",
                "Para reconstruir o templo destruído por Nabucodonosor."
            ],

            resposta: 1,

            explicacao: "Jeroboão temia perder o apoio do povo caso este continuasse indo a Jerusalém. Por isso estabeleceu bezerros de ouro em Betel e Dã, introduzindo práticas condenadas pelo texto bíblico (1 Reis 12:26-33)."
        },

        {
            pergunta: "Quem sustentou Elias durante parte do período de seca, quando ele estava junto ao ribeiro de Querite?",

            alternativas: [
                "Os sacerdotes de Jerusalém",
                "Os corvos",
                "Os soldados de Acabe",
                "Os habitantes de Samaria"
            ],

            resposta: 1,

            explicacao: "Deus ordenou aos corvos que levassem pão e carne a Elias pela manhã e à tarde, enquanto ele permanecia junto ao ribeiro de Querite (1 Reis 17:2-6)."
        },

        {
            pergunta: "O que aconteceu com o filho da viúva de Sarepta durante a permanência de Elias em sua casa?",

            alternativas: [
                "Foi escolhido para servir no templo.",
                "Ficou gravemente doente e morreu, mas foi restaurado à vida depois da oração de Elias.",
                "Foi levado para o palácio de Acabe.",
                "Tornou-se rei de uma cidade fenícia."
            ],

            resposta: 1,

            explicacao: "O filho da viúva morreu, mas Elias clamou ao Senhor e a vida do menino voltou. A mulher reconheceu a verdade da palavra de Deus anunciada pelo profeta (1 Reis 17:17-24)."
        },

        {
            pergunta: "Qual foi a resposta do povo depois que o fogo do Senhor consumiu o sacrifício de Elias no monte Carmelo?",

            alternativas: [
                "O povo declarou que Baal também era poderoso.",
                "O povo reconheceu: 'Só o Senhor é Deus! Só o Senhor é Deus!'.",
                "O povo pediu que Elias fosse coroado rei.",
                "O povo abandonou imediatamente todas as cidades de Israel."
            ],

            resposta: 1,

            explicacao: "Ao testemunhar a resposta divina, o povo prostrou-se e declarou que o Senhor era Deus (1 Reis 18:36-39)."
        },

        {
            pergunta: "Qual foi a principal característica da manifestação de Deus a Elias no monte Horebe?",

            alternativas: [
                "Deus falou exclusivamente por meio de um terremoto.",
                "Deus se manifestou a Elias por meio de um sussurro tranquilo, depois de acontecimentos extraordinários.",
                "Deus apareceu na forma de um exército de anjos.",
                "Deus permaneceu em silêncio e não transmitiu nenhuma orientação."
            ],

            resposta: 1,

            explicacao: "Depois do vento forte, do terremoto e do fogo, Elias ouviu um som tranquilo e suave, no qual Deus lhe falou e renovou suas orientações (1 Reis 19:11-18)."
        },

        {
            pergunta: "Qual foi a atitude de Acabe diante da vinha de Nabote?",

            alternativas: [
                "Comprou legalmente a propriedade por um preço justo.",
                "Mandou destruir a vinha para construir um templo.",
                "Apropriou-se da vinha depois que Jezabel organizou uma acusação falsa que levou à morte de Nabote.",
                "Entregou a propriedade aos sacerdotes de Baal."
            ],

            resposta: 2,

            explicacao: "Jezabel organizou falsas acusações contra Nabote, que foi condenado à morte. Depois disso, Acabe tomou posse de sua vinha (1 Reis 21:1-16)."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
       Teologia bíblica, aliança e interpretação.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual princípio teológico é apresentado na oração de dedicação do templo feita por Salomão?",

            alternativas: [
                "Deus passa a habitar exclusivamente no edifício construído em Jerusalém.",
                "A presença de Deus é maior que qualquer construção humana, embora o templo tenha sido estabelecido como lugar especial de oração e culto.",
                "O templo substitui a necessidade de arrependimento e obediência.",
                "A oração somente possui validade quando realizada diante da arca da aliança."
            ],

            resposta: 1,

            explicacao: "Salomão reconhece a transcendência de Deus, afirmando que nem os céus dos céus podem contê-lo. Ainda assim, pede que o Senhor ouça as orações dirigidas para aquele lugar (1 Reis 8:27-30)."
        },

        {
            pergunta: "Como 1 Reis apresenta a relação entre a promessa divina à casa de Davi e a divisão do reino?",

            alternativas: [
                "A divisão demonstra que Deus abandonou completamente a promessa feita a Davi.",
                "A divisão ocorre como juízo sobre a infidelidade de Salomão, mas Deus preserva uma tribo por amor a Davi e a Jerusalém.",
                "A promessa davídica garantia que todas as tribos permaneceriam unidas independentemente da fidelidade do rei.",
                "A divisão foi determinada exclusivamente por conflitos econômicos, sem qualquer dimensão teológica."
            ],

            resposta: 1,

            explicacao: "Deus anunciou que retiraria grande parte do reino da casa de Salomão, mas preservaria uma tribo por amor a Davi e por causa de Jerusalém (1 Reis 11:11-13, 32-36)."
        },

        {
            pergunta: "Qual é a importância da promessa feita por Deus a Jeroboão por meio do profeta Aías?",

            alternativas: [
                "Demonstra que Jeroboão receberia autorização para estabelecer qualquer forma de culto.",
                "Apresenta uma oportunidade de estabilidade dinástica condicionada à obediência aos mandamentos de Deus.",
                "Estabelece Jeroboão como descendente legítimo da linhagem de Davi.",
                "Anuncia que o reino do Norte jamais seria submetido a julgamento."
            ],

            resposta: 1,

            explicacao: "Deus prometeu estabelecer uma casa duradoura para Jeroboão se ele andasse nos caminhos do Senhor. Contudo, sua infidelidade religiosa comprometeu essa possibilidade (1 Reis 11:29-39; 14:7-16)."
        },

        {
            pergunta: "Qual é o significado teológico da seca anunciada por Elias durante o reinado de Acabe?",

            alternativas: [
                "Representa somente uma dificuldade climática sem relação com a situação religiosa de Israel.",
                "Confronta a idolatria e demonstra que o Senhor, e não Baal, possui autoridade sobre a chuva e a fertilidade da terra.",
                "Indica que Deus havia abandonado definitivamente todas as tribos de Israel.",
                "Demonstra que Elias tinha poder independente para controlar os fenômenos naturais."
            ],

            resposta: 1,

            explicacao: "A seca confronta a adoração de Baal, divindade associada à fertilidade e à tempestade na religião cananeia. O episódio demonstra a soberania do Senhor sobre a natureza (1 Reis 17:1; 18:1, 41-45)."
        },

        {
            pergunta: "Qual aspecto da atuação de Elias no monte Carmelo está relacionado à restauração da aliança de Israel?",

            alternativas: [
                "A construção de um novo templo independente da adoração ao Senhor.",
                "A convocação do povo a abandonar a indecisão religiosa e retornar ao reconhecimento exclusivo do Senhor como Deus.",
                "A substituição dos sacerdotes levíticos por profetas estrangeiros.",
                "A instituição de um novo sistema de sacrifícios dedicado a Baal."
            ],

            resposta: 1,

            explicacao: "Elias convocou o povo a decidir entre o Senhor e Baal, restaurou o altar do Senhor e ofereceu o sacrifício diante de todo Israel (1 Reis 18:21, 30-39)."
        },

        {
            pergunta: "Por que a experiência de Elias no Horebe é importante para compreender o ministério profético?",

            alternativas: [
                "Porque demonstra que Deus somente se manifesta por meio de fenômenos naturais extraordinários.",
                "Porque revela que a ação e a palavra de Deus não devem ser reduzidas a manifestações espetaculares, além de renovar a missão do profeta.",
                "Porque encerra definitivamente o ministério profético em Israel.",
                "Porque ensina que Elias deveria abandonar todos os conflitos religiosos."
            ],

            resposta: 1,

            explicacao: "No Horebe, Deus se revelou a Elias de maneira diferente dos fenômenos anteriores e lhe deu novas orientações, incluindo a indicação de sucessores e a informação de que havia um remanescente fiel (1 Reis 19:9-18)."
        },

        {
            pergunta: "Qual princípio de justiça é violado no episódio da vinha de Nabote?",

            alternativas: [
                "O direito do rei de confiscar qualquer propriedade sem justificativa.",
                "A proteção da propriedade e da herança familiar diante do abuso do poder político.",
                "A obrigação de todo israelita entregar suas terras ao palácio.",
                "A proibição de cultivar vinhas próximas às cidades."
            ],

            resposta: 1,

            explicacao: "Nabote recusou entregar a herança de seus pais, em conformidade com a importância da herança familiar em Israel. Acabe e Jezabel violaram esse direito por meio de abuso de autoridade e assassinato (1 Reis 21:1-19; Levítico 25:23-28)."
        },

        {
            pergunta: "Como a narrativa da morte de Acabe demonstra a relação entre a palavra profética e a autoridade política?",

            alternativas: [
                "A palavra profética pode ser modificada livremente pelo rei conforme seus interesses.",
                "O poder político não pode impedir o cumprimento da palavra anunciada por Deus, mesmo quando o rei tenta evitar o juízo.",
                "Os profetas devem obedecer às decisões militares dos reis.",
                "A morte de Acabe ocorreu sem qualquer relação com as advertências proféticas anteriores."
            ],

            resposta: 1,

            explicacao: "Apesar de Acabe tentar disfarçar-se na batalha, foi atingido por uma flecha, e sua morte ocorreu conforme a palavra anunciada pelo Senhor por meio de seus profetas (1 Reis 22:1-38)."
        },

        {
            pergunta: "Qual é a principal crítica teológica que o livro apresenta ao reinado de Salomão em seus capítulos finais?",

            alternativas: [
                "Salomão fracassou por não possuir recursos suficientes para governar.",
                "A multiplicação de alianças matrimoniais e a influência de suas esposas levaram Salomão à infidelidade, com a introdução da idolatria.",
                "Salomão abandonou completamente a construção de obras públicas.",
                "Salomão recusou qualquer relação diplomática com povos estrangeiros."
            ],

            resposta: 1,

            explicacao: "Salomão amou muitas mulheres estrangeiras e, em sua velhice, seu coração foi desviado para outros deuses. O texto relaciona sua infidelidade ao juízo anunciado sobre seu reino (1 Reis 11:1-13)."
        },

        {
            pergunta: "Considerando a estrutura de 1 Reis, qual interpretação melhor expressa o critério utilizado pelo livro para avaliar os reis de Israel e Judá?",

            alternativas: [
                "O sucesso econômico e a expansão territorial são os únicos critérios de avaliação.",
                "A fidelidade ao Senhor e à sua aliança constitui um critério fundamental para avaliar a atuação dos reis.",
                "A duração do reinado determina automaticamente a aprovação divina.",
                "A capacidade militar dos reis é apresentada como superior à obediência religiosa."
            ],

            resposta: 1,

            explicacao: "O livro avalia repetidamente os reis segundo sua fidelidade ou infidelidade ao Senhor. A idolatria, a desobediência e o abandono da aliança aparecem como elementos centrais na avaliação dos governos (1 Reis 11:4-13; 14:21-24; 15:3-5)."
        }

    ];


    /* ======================================================
       05. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "1-reis",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "1-reis",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "1-reis",
        "dificil",
        dificil
    );


    /* ======================================================
       06. REGISTRO DE CONFERÊNCIA
    ====================================================== */

    console.info(
        "BIBLOS: questionários de 1 Reis cadastrados.",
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