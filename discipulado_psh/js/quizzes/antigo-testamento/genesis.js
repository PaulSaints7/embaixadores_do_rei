/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   ANTIGO TESTAMENTO
   LIVRO DE GÊNESIS

   QUESTIONÁRIOS:
   01. FÁCIL
   02. INTERMEDIÁRIO
   03. DIFÍCIL

   10 QUESTÕES POR NÍVEL
   TOTAL: 30 QUESTÕES
========================================================== */

(function () {

    "use strict";

    /* ======================================================
       VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    if (!window.BIBLOS) {
        console.error("BIBLOS não foi carregado.");
        return;
    }

    if (typeof BIBLOS.cadastrarQuestionario !== "function") {
        console.error("O motor de questionários não foi carregado.");
        return;
    }


    /* ======================================================
       01. NÍVEL FÁCIL
       CONHECIMENTOS FUNDAMENTAIS
    ====================================================== */

    const facil = [

        {
            pergunta: "Qual é o primeiro livro da Bíblia?",

            alternativas: [
                "Êxodo",
                "Gênesis",
                "Levítico",
                "Deuteronômio"
            ],

            resposta: 1,

            explicacao: "Gênesis é o primeiro livro da Bíblia e abre o Pentateuco, conjunto dos cinco primeiros livros das Escrituras."
        },

        {
            pergunta: "Segundo Gênesis 1, quem criou os céus e a terra?",

            alternativas: [
                "Os anjos",
                "Moisés",
                "Deus",
                "Os seres humanos"
            ],

            resposta: 2,

            explicacao: "Gênesis 1:1 declara: 'No princípio, criou Deus os céus e a terra'. A criação tem sua origem na ação soberana de Deus."
        },

        {
            pergunta: "Qual foi o primeiro homem criado por Deus?",

            alternativas: [
                "Abel",
                "Adão",
                "Noé",
                "Abraão"
            ],

            resposta: 1,

            explicacao: "Gênesis 2 apresenta a formação de Adão a partir do pó da terra, recebendo de Deus o fôlego de vida."
        },

        {
            pergunta: "Qual foi o nome da primeira mulher?",

            alternativas: [
                "Sara",
                "Rebeca",
                "Eva",
                "Raquel"
            ],

            resposta: 2,

            explicacao: "Gênesis 3:20 informa que Adão chamou sua mulher de Eva, porque ela seria a mãe de todos os viventes."
        },

        {
            pergunta: "Em qual jardim Deus colocou Adão?",

            alternativas: [
                "Jardim do Carmelo",
                "Jardim do Getsêmani",
                "Jardim do Éden",
                "Jardim de Betel"
            ],

            resposta: 2,

            explicacao: "Segundo Gênesis 2:8, Deus plantou um jardim no Éden e colocou ali o homem que havia formado."
        },

        {
            pergunta: "Quem matou Abel?",

            alternativas: [
                "Sete",
                "Caim",
                "Lameque",
                "Enoque"
            ],

            resposta: 1,

            explicacao: "Gênesis 4 relata que Caim, dominado pelo pecado e pela ira, matou seu irmão Abel."
        },

        {
            pergunta: "Quem construiu a arca antes do dilúvio?",

            alternativas: [
                "Abraão",
                "Isaque",
                "Noé",
                "Jacó"
            ],

            resposta: 2,

            explicacao: "Gênesis 6 apresenta Noé como um homem justo que recebeu de Deus a instrução para construir a arca."
        },

        {
            pergunta: "Qual sinal Deus estabeleceu como aliança após o dilúvio?",

            alternativas: [
                "Uma estrela",
                "Um altar",
                "O arco nas nuvens",
                "Uma coluna de fogo"
            ],

            resposta: 2,

            explicacao: "Em Gênesis 9:12-17, Deus estabeleceu o arco nas nuvens como sinal da aliança com Noé, seus descendentes e todos os seres vivos."
        },

        {
            pergunta: "Qual era o nome do filho prometido a Abraão e Sara?",

            alternativas: [
                "Ismael",
                "Isaque",
                "Jacó",
                "Esaú"
            ],

            resposta: 1,

            explicacao: "Deus prometeu um filho a Abraão e Sara, e o menino recebeu o nome de Isaque, conforme Gênesis 17:19 e 21:1-3."
        },

        {
            pergunta: "Qual dos filhos de Jacó recebeu uma túnica especial de seu pai?",

            alternativas: [
                "Judá",
                "Benjamim",
                "José",
                "Rúben"
            ],

            resposta: 2,

            explicacao: "Gênesis 37:3 relata que Jacó amava José mais do que os outros filhos e lhe fez uma túnica especial."
        }

    ];


    /* ======================================================
       02. NÍVEL INTERMEDIÁRIO
       COMPREENSÃO BÍBLICA
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual foi a ordem de Deus a Adão em relação à árvore do conhecimento do bem e do mal?",

            alternativas: [
                "Que ele comesse de seus frutos diariamente",
                "Que ele não comesse do seu fruto",
                "Que ele oferecesse seus frutos aos animais",
                "Que ele guardasse seus frutos para o sábado"
            ],

            resposta: 1,

            explicacao: "Em Gênesis 2:16-17, Deus permitiu que Adão comesse das árvores do jardim, mas proibiu o fruto da árvore do conhecimento do bem e do mal."
        },

        {
            pergunta: "Qual foi a consequência imediata da expulsão de Adão e Eva do Éden?",

            alternativas: [
                "Foram impedidos de acessar a árvore da vida",
                "Perderam imediatamente a capacidade de falar",
                "Foram transformados em animais",
                "Deixaram de existir"
            ],

            resposta: 0,

            explicacao: "Gênesis 3:22-24 relata que Deus impediu o acesso à árvore da vida, colocando querubins e uma espada flamejante para guardar o caminho."
        },

        {
            pergunta: "Por que Deus rejeitou a oferta de Caim, segundo a narrativa de Gênesis 4?",

            alternativas: [
                "Porque Caim era o filho mais velho",
                "Porque a oferta não continha animais",
                "Porque Deus não se agradou de Caim e de sua oferta",
                "Porque toda oferta agrícola era proibida"
            ],

            resposta: 2,

            explicacao: "Gênesis 4:3-5 afirma que Deus atentou para Abel e sua oferta, mas não atentou para Caim e sua oferta. O texto não estabelece uma proibição geral das ofertas agrícolas."
        },

        {
            pergunta: "O que significa o nome Noé, conforme a explicação apresentada por seu pai?",

            alternativas: [
                "Guerreiro",
                "Descanso ou consolo",
                "Rei das nações",
                "Servo do Altíssimo"
            ],

            resposta: 1,

            explicacao: "Em Gênesis 5:29, Lameque associa o nome Noé à esperança de consolo diante do trabalho e do sofrimento decorrentes da maldição da terra."
        },

        {
            pergunta: "Qual foi a atitude de Noé depois de sair da arca?",

            alternativas: [
                "Construiu uma cidade",
                "Levantou um altar ao Senhor",
                "Fundou uma torre",
                "Construiu um palácio"
            ],

            resposta: 1,

            explicacao: "Gênesis 8:20 relata que Noé edificou um altar ao Senhor e ofereceu holocaustos dos animais e das aves limpos."
        },

        {
            pergunta: "Qual foi o propósito da construção da torre de Babel, segundo Gênesis 11?",

            alternativas: [
                "Construir um templo para adorar o Senhor",
                "Alcançar o céu e tornar célebre o próprio nome",
                "Proteger os animais de outro dilúvio",
                "Construir uma cidade para Abraão"
            ],

            resposta: 1,

            explicacao: "Em Gênesis 11:4, os construtores desejavam edificar uma cidade e uma torre cujo topo chegasse aos céus, tornando célebre o próprio nome e evitando sua dispersão."
        },

        {
            pergunta: "Qual foi a promessa de Deus a Abraão quando o chamou para sair de sua terra?",

            alternativas: [
                "Que receberia imediatamente um reino",
                "Que se tornaria uma grande nação e seria uma bênção",
                "Que nunca enfrentaria dificuldades",
                "Que seria sacerdote de todas as nações"
            ],

            resposta: 1,

            explicacao: "Gênesis 12:1-3 apresenta a promessa de Deus a Abraão: fazer dele uma grande nação, abençoá-lo e fazer dele uma bênção para todas as famílias da terra."
        },

        {
            pergunta: "Por que Ló escolheu a região do Jordão quando se separou de Abraão?",

            alternativas: [
                "Porque era a terra de seus antepassados",
                "Porque era uma região bem regada, semelhante ao jardim do Senhor",
                "Porque Deus ordenou diretamente que ele escolhesse aquela região",
                "Porque Abraão o expulsou de suas terras"
            ],

            resposta: 1,

            explicacao: "Gênesis 13:10-11 descreve a região do Jordão como bem regada, e Ló escolheu para si toda a campina do Jordão."
        },

        {
            pergunta: "Qual foi o novo nome dado por Deus a Jacó?",

            alternativas: [
                "Israel",
                "Efraim",
                "Manassés",
                "Judá"
            ],

            resposta: 0,

            explicacao: "Em Gênesis 32:28, Jacó recebe o nome Israel, pois lutou com Deus e com os homens e prevaleceu."
        },

        {
            pergunta: "Qual foi a atitude de José diante de seus irmãos quando teve a oportunidade de se vingar deles?",

            alternativas: [
                "Mandou prendê-los para sempre",
                "Negou que os conhecia",
                "Perdoou-os e reconheceu a providência de Deus",
                "Expulsou-os do Egito sem alimento"
            ],

            resposta: 2,

            explicacao: "Gênesis 45 e 50 mostram José reconciliando-se com seus irmãos e reconhecendo que Deus transformou em bem aquilo que eles haviam planejado para o mal."
        }

    ];


    /* ======================================================
       03. NÍVEL DIFÍCIL
       APROFUNDAMENTO TEOLÓGICO E INTERPRETATIVO
    ====================================================== */

    const dificil = [

        {
            pergunta: "Em Gênesis 1:26, Deus declara: 'Façamos o homem à nossa imagem, conforme a nossa semelhança'. Qual afirmação expressa melhor o sentido teológico dessa declaração?",

            alternativas: [
                "O ser humano possui a mesma natureza divina de Deus",
                "O ser humano foi criado para representar Deus na criação, refletindo sua imagem e exercendo responsabilidade sobre ela",
                "O ser humano é imortal em sua existência física",
                "O ser humano possui conhecimento absoluto do bem e do mal"
            ],

            resposta: 1,

            explicacao: "Gênesis 1:26-28 associa a imagem de Deus à identidade e à vocação humana, incluindo o domínio responsável sobre a criação. A imagem divina não significa igualdade de essência com Deus."
        },

        {
            pergunta: "Qual é a importância teológica da promessa de Gênesis 3:15, conhecida tradicionalmente na teologia cristã como protoevangelho?",

            alternativas: [
                "Anuncia a construção do templo de Jerusalém",
                "Apresenta a promessa de conflito entre a serpente e a descendência da mulher, interpretada pela tradição cristã como antecipação da vitória de Cristo sobre o mal",
                "Estabelece a instituição da monarquia em Israel",
                "Anuncia diretamente a destruição de Babilônia"
            ],

            resposta: 1,

            explicacao: "Gênesis 3:15 anuncia inimizade entre a serpente e a mulher, e entre suas descendências. Na interpretação cristã, o texto possui significado messiânico e aponta para a vitória definitiva de Cristo sobre Satanás."
        },

        {
            pergunta: "Em Gênesis 4:7, Deus adverte Caim dizendo que o pecado jaz à porta e que ele deveria dominá-lo. Qual é a principal dimensão moral dessa advertência?",

            alternativas: [
                "O pecado é inevitável e não existe responsabilidade humana",
                "Caim deveria reconhecer o perigo do pecado e exercer responsabilidade diante de sua inclinação para o mal",
                "Deus estava proibindo Caim de trabalhar na agricultura",
                "A advertência significava que Abel deveria abandonar sua família"
            ],

            resposta: 1,

            explicacao: "Gênesis 4:6-7 apresenta uma advertência divina antes do assassinato. Caim é chamado a reconhecer o perigo do pecado e não se entregar a ele."
        },

        {
            pergunta: "Em Gênesis 15:6, afirma-se que Abraão creu no Senhor, e isso lhe foi imputado para justiça. Qual é a relevância desse texto para a teologia bíblica?",

            alternativas: [
                "Ensina que Abraão alcançou justiça exclusivamente por suas obras",
                "Apresenta a fé de Abraão como fundamento de sua justificação diante de Deus",
                "Afirma que Abraão nunca cometeu pecados",
                "Ensina que a circuncisão já havia sido instituída antes da promessa"
            ],

            resposta: 1,

            explicacao: "Gênesis 15:6 apresenta a fé de Abraão e sua relação com a justiça diante de Deus. Paulo retoma esse texto em Romanos 4 e Gálatas 3 ao desenvolver a doutrina da justificação pela fé."
        },

        {
            pergunta: "Qual é o significado da mudança de nome de Abrão para Abraão em Gênesis 17?",

            alternativas: [
                "A indicação de que Abraão havia se tornado rei",
                "A confirmação de sua identidade como pai de numerosas nações, conforme a promessa divina",
                "A indicação de que Abraão havia abandonado sua fé",
                "A substituição da aliança por um novo sistema religioso"
            ],

            resposta: 1,

            explicacao: "Gênesis 17:5 relaciona o novo nome Abraão à promessa de que ele seria pai de numerosas nações. A mudança de nome está associada à aliança estabelecida por Deus."
        },

        {
            pergunta: "Na narrativa de Gênesis 22, quando Abraão é provado com a ordem de oferecer Isaque, qual elemento recebe destaque especial no desfecho do episódio?",

            alternativas: [
                "A superioridade militar de Abraão",
                "A provisão de Deus e a confiança de Abraão na promessa divina",
                "A rejeição definitiva da descendência de Abraão",
                "A instituição do sacerdócio levítico"
            ],

            resposta: 1,

            explicacao: "Gênesis 22 destaca a obediência de Abraão, sua confiança em Deus e a provisão do cordeiro substituto. O próprio Abraão declara que Deus proveria para si o cordeiro do holocausto."
        },

        {
            pergunta: "Em Gênesis 28, Jacó sonha com uma escada ou estrutura que liga a terra ao céu. Qual é a principal mensagem da experiência em Betel?",

            alternativas: [
                "A superioridade de Jacó sobre todos os seus parentes",
                "A presença de Deus, a promessa de proteção e a continuidade da aliança feita aos patriarcas",
                "A necessidade de construir uma torre para alcançar o céu",
                "O fim definitivo das promessas feitas a Abraão"
            ],

            resposta: 1,

            explicacao: "Em Gênesis 28:10-22, Deus reafirma a Jacó as promessas feitas a Abraão e Isaque, assegurando sua presença, proteção e futura descendência."
        },

        {
            pergunta: "Qual é a relação entre a narrativa de José e a declaração encontrada em Gênesis 50:20?",

            alternativas: [
                "O mal praticado pelos irmãos de José anulou os planos de Deus",
                "Deus transformou em bem aquilo que os irmãos de José haviam planejado para o mal, preservando muitas vidas",
                "José concluiu que o sofrimento era sempre uma punição direta pelo pecado",
                "A reconciliação familiar aconteceu sem qualquer reconhecimento do passado"
            ],

            resposta: 1,

            explicacao: "Gênesis 50:20 apresenta uma das grandes declarações sobre a providência divina no livro: os irmãos planejaram o mal, mas Deus o encaminhou para o bem, preservando muitas vidas."
        },

        {
            pergunta: "Como a promessa feita a Abraão em Gênesis 12:3 se relaciona com a missão universal de Deus na narrativa bíblica?",

            alternativas: [
                "A bênção divina seria restrita exclusivamente à família de Abraão",
                "Todas as famílias da terra seriam alcançadas pela bênção relacionada à promessa feita a Abraão",
                "A promessa eliminaria a necessidade de fé",
                "A promessa se referia somente à conquista militar de Canaã"
            ],

            resposta: 1,

            explicacao: "Gênesis 12:3 apresenta uma dimensão universal na aliança abraâmica: todas as famílias da terra seriam abençoadas. Paulo relaciona essa promessa à bênção dos gentios em Gálatas 3:8."
        },

        {
            pergunta: "Por que Gênesis termina com a morte de José no Egito, mencionando que seus ossos deveriam ser levados posteriormente à terra prometida?",

            alternativas: [
                "Porque a promessa feita aos patriarcas havia sido cancelada",
                "Porque a história de Israel havia terminado definitivamente no Egito",
                "Porque a esperança na promessa de Deus continuava viva, mesmo antes da posse definitiva da terra",
                "Porque José pretendia estabelecer uma nova capital egípcia"
            ],

            resposta: 2,

            explicacao: "Gênesis 50:24-26 termina apontando para o futuro cumprimento da promessa divina. José demonstra confiança de que Deus visitaria seu povo e o faria subir à terra prometida. Hebreus 11:22 também recorda esse episódio como expressão de fé."
        }

    ];


    /* ======================================================
       04. CADASTRAMENTO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "genesis",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "genesis",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "genesis",
        "dificil",
        dificil
    );


    /* ======================================================
       05. CONFIRMAÇÃO DO CADASTRAMENTO
    ====================================================== */

    console.info(
        "BIBLOS | Gênesis: 3 questionários cadastrados.",
        {
            facil: facil.length,
            intermediario: intermediario.length,
            dificil: dificil.length,
            total: facil.length + intermediario.length + dificil.length
        }
    );

})();