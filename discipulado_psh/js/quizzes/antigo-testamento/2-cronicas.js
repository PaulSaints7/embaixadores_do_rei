/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIOS DO ANTIGO TESTAMENTO

   LIVRO: 2 CRÔNICAS

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   TOTAL: 30 QUESTÕES

   Cada nível contém 10 questões.
========================================================== */

(function () {

    "use strict";

    /* ======================================================
       01. NÍVEL FÁCIL
       Conhecimento dos acontecimentos e personagens
       apresentados em 2 Crônicas.
    ====================================================== */

    const facil = [

        {
            pergunta: "Quem sucedeu Davi como rei de Israel e construiu o templo em Jerusalém?",

            alternativas: [
                "Salomão",
                "Roboão",
                "Abias",
                "Josafá"
            ],

            resposta: 0,

            explicacao: "Salomão sucedeu Davi no trono e foi responsável pela construção do templo do Senhor em Jerusalém. (2 Crônicas 1:1; 3:1)"
        },

        {
            pergunta: "O que Salomão pediu a Deus quando o Senhor lhe apareceu em Gibeão?",

            alternativas: [
                "Riquezas e propriedades",
                "Uma vida longa e sem inimigos",
                "Sabedoria e conhecimento para governar o povo",
                "Vitória sobre todas as nações vizinhas"
            ],

            resposta: 2,

            explicacao: "Salomão pediu sabedoria e conhecimento para governar o povo de Deus. O Senhor também lhe concedeu riquezas, bens e honra. (2 Crônicas 1:7-12)"
        },

        {
            pergunta: "Em qual cidade Salomão construiu o templo do Senhor?",

            alternativas: [
                "Belém",
                "Jerusalém",
                "Hebrom",
                "Samaria"
            ],

            resposta: 1,

            explicacao: "Salomão construiu o templo em Jerusalém, no monte Moriá, lugar que havia sido indicado a Davi. (2 Crônicas 3:1)"
        },

        {
            pergunta: "Quem forneceu madeira de cedro e outros materiais para a construção do templo?",

            alternativas: [
                "Hirão, rei de Tiro",
                "Faraó, rei do Egito",
                "Ben-Hadade, rei da Síria",
                "Senaqueribe, rei da Assíria"
            ],

            resposta: 0,

            explicacao: "Hirão, rei de Tiro, colaborou com Salomão, fornecendo madeira e outros recursos necessários para a construção. (2 Crônicas 2:3-16)"
        },

        {
            pergunta: "O que aconteceu quando a arca da aliança foi colocada no templo durante sua dedicação?",

            alternativas: [
                "O templo foi destruído por um terremoto",
                "Uma nuvem encheu a Casa do Senhor",
                "O povo abandonou Jerusalém",
                "O fogo consumiu todos os objetos do templo"
            ],

            resposta: 1,

            explicacao: "Quando os sacerdotes saíram do Santo dos Santos, uma nuvem encheu a Casa do Senhor, manifestando a glória de Deus. (2 Crônicas 5:13-14)"
        },

        {
            pergunta: "Quem foi o primeiro rei de Judá depois da divisão do reino?",

            alternativas: [
                "Jeroboão",
                "Abias",
                "Roboão",
                "Asa"
            ],

            resposta: 2,

            explicacao: "Roboão, filho de Salomão, tornou-se rei após a morte de seu pai. Durante seu reinado ocorreu a divisão do reino. (2 Crônicas 10:1-19)"
        },

        {
            pergunta: "Qual rei de Judá promoveu uma importante reforma religiosa, removendo altares e postes-ídolos?",

            alternativas: [
                "Asa",
                "Acaz",
                "Manassés",
                "Zedequias"
            ],

            resposta: 0,

            explicacao: "O rei Asa fez o que era bom e reto diante do Senhor, removendo altares estrangeiros, imagens e postes-ídolos. (2 Crônicas 14:2-5)"
        },

        {
            pergunta: "Qual rei de Judá organizou uma grande celebração da Páscoa, convidando também pessoas das tribos do norte?",

            alternativas: [
                "Jotão",
                "Ezequias",
                "Jeorão",
                "Amazias"
            ],

            resposta: 1,

            explicacao: "Ezequias enviou mensageiros por Israel e Judá, convidando o povo para celebrar a Páscoa em Jerusalém. (2 Crônicas 30:1-12)"
        },

        {
            pergunta: "Qual rei de Judá foi levado preso pelos assírios e posteriormente se humilhou diante de Deus?",

            alternativas: [
                "Josias",
                "Uzias",
                "Manassés",
                "Josafá"
            ],

            resposta: 2,

            explicacao: "Manassés foi levado preso pelos assírios. Em sua angústia, humilhou-se diante do Senhor, que ouviu sua oração e permitiu seu retorno a Jerusalém. (2 Crônicas 33:10-13)"
        },

        {
            pergunta: "Qual rei da Pérsia autorizou os judeus a retornarem a Jerusalém e reconstruírem o templo?",

            alternativas: [
                "Dario",
                "Assuero",
                "Artaxerxes",
                "Ciro"
            ],

            resposta: 3,

            explicacao: "Ciro, rei da Pérsia, publicou um decreto autorizando a reconstrução do templo do Senhor em Jerusalém e o retorno dos exilados. (2 Crônicas 36:22-23)"
        }

    ];


    /* ======================================================
       02. NÍVEL INTERMEDIÁRIO
       Compreensão dos acontecimentos, das reformas,
       das decisões dos reis e das consequências espirituais.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Por que o reino de Israel se dividiu durante o reinado de Roboão?",

            alternativas: [
                "Porque Roboão abandonou Jerusalém e mudou a capital",
                "Porque Roboão rejeitou o conselho dos anciãos e respondeu duramente ao povo",
                "Porque Salomão havia escolhido Jeroboão como seu sucessor",
                "Porque os sacerdotes decidiram estabelecer um novo reino"
            ],

            resposta: 1,

            explicacao: "Roboão rejeitou o conselho dos anciãos, que recomendavam aliviar a carga do povo, e seguiu o conselho dos jovens, respondendo com dureza. Isso contribuiu para a divisão do reino. (2 Crônicas 10:6-19)"
        },

        {
            pergunta: "O que o profeta Semaías declarou quando Roboão reuniu um exército para lutar contra as tribos do norte?",

            alternativas: [
                "Que deveria conquistar Samaria imediatamente",
                "Que deveria procurar auxílio do Egito",
                "Que não deveria lutar contra seus irmãos, pois aquela divisão havia ocorrido por determinação do Senhor",
                "Que deveria transferir o templo para Betel"
            ],

            resposta: 2,

            explicacao: "Semaías transmitiu a palavra do Senhor ordenando que Roboão e Judá não guerreassem contra seus irmãos, pois a divisão do reino havia ocorrido por determinação divina. (2 Crônicas 11:1-4)"
        },

        {
            pergunta: "Qual foi a consequência espiritual da infidelidade de Roboão e dos líderes de Judá?",

            alternativas: [
                "O Senhor entregou Judá nas mãos de Sisaque, rei do Egito",
                "O reino foi imediatamente destruído pelos assírios",
                "O templo foi reconstruído pelos filisteus",
                "Jerusalém tornou-se a capital do Egito"
            ],

            resposta: 0,

            explicacao: "Por abandonarem a lei do Senhor, Roboão e os líderes de Judá sofreram a invasão de Sisaque, rei do Egito. Após se humilharem, receberam uma medida de livramento, embora permanecessem sob o domínio egípcio. (2 Crônicas 12:1-12)"
        },

        {
            pergunta: "Qual atitude de Asa demonstrou sua confiança no Senhor diante da ameaça de Zerá, o etíope?",

            alternativas: [
                "Firmou uma aliança militar com a Assíria",
                "Abandonou Jerusalém e fugiu para o norte",
                "Entregou o templo aos invasores",
                "Clamou ao Senhor, reconhecendo que Deus poderia ajudar tanto o poderoso quanto o fraco"
            ],

            resposta: 3,

            explicacao: "Asa orou ao Senhor, reconhecendo que não havia diferença para Deus entre ajudar os que tinham muitos recursos ou os que não tinham força. O Senhor derrotou os inimigos. (2 Crônicas 14:9-12)"
        },

        {
            pergunta: "Qual foi o erro cometido por Asa em sua relação com o rei da Síria, depois de inicialmente confiar no Senhor?",

            alternativas: [
                "Destruiu o altar de Jerusalém",
                "Fez uma aliança com Ben-Hadade e não confiou no Senhor",
                "Entregou o reino a seu filho",
                "Abandonou definitivamente a adoração no templo"
            ],

            resposta: 1,

            explicacao: "Asa enviou tesouros do templo e do palácio para conseguir uma aliança com Ben-Hadade, rei da Síria. O profeta Hanani o repreendeu por não ter confiado no Senhor. (2 Crônicas 16:1-9)"
        },

        {
            pergunta: "Qual foi uma das principais ações de Josafá para fortalecer espiritualmente o povo de Judá?",

            alternativas: [
                "Enviou príncipes, levitas e sacerdotes para ensinar a Lei do Senhor nas cidades",
                "Proibiu a leitura da Lei de Moisés",
                "Transferiu os sacerdotes para o exército",
                "Construiu altares para os deuses das nações vizinhas"
            ],

            resposta: 0,

            explicacao: "Josafá enviou líderes, levitas e sacerdotes por Judá para ensinar o Livro da Lei do Senhor ao povo. (2 Crônicas 17:7-9)"
        },

        {
            pergunta: "Qual foi o papel dos cantores na batalha contra os povos de Moabe, Amom e da região montanhosa de Seir, durante o reinado de Josafá?",

            alternativas: [
                "Eles foram enviados para negociar uma rendição",
                "Eles permaneceram no templo sem participar da mobilização",
                "Eles foram à frente do exército, louvando ao Senhor por sua misericórdia",
                "Eles conduziram os inimigos até Jerusalém"
            ],

            resposta: 2,

            explicacao: "Josafá colocou cantores à frente do exército para louvar ao Senhor. Enquanto cantavam, Deus estabeleceu emboscadas contra os inimigos. (2 Crônicas 20:20-23)"
        },

        {
            pergunta: "Por que Ezequias mandou purificar o templo no início de seu reinado?",

            alternativas: [
                "Porque pretendia transformar o templo em um palácio",
                "Porque o templo havia sido dedicado a deuses estrangeiros por Salomão",
                "Porque os sacerdotes haviam abandonado definitivamente Jerusalém",
                "Porque seu pai Acaz havia profanado o templo e interrompido o culto ao Senhor"
            ],

            resposta: 3,

            explicacao: "Acaz havia fechado as portas do templo e introduzido práticas idólatras. Ezequias iniciou seu reinado restaurando o santuário e o serviço religioso. (2 Crônicas 28:24; 29:3-11)"
        },

        {
            pergunta: "O que aconteceu quando Josias ouviu a leitura do Livro da Lei encontrado no templo?",

            alternativas: [
                "Rasgou suas vestes, reconhecendo a gravidade da desobediência do povo",
                "Ordenou que o livro fosse destruído",
                "Decidiu abandonar Jerusalém",
                "Proibiu os sacerdotes de lerem as Escrituras"
            ],

            resposta: 0,

            explicacao: "Ao ouvir as palavras da Lei, Josias rasgou suas vestes e buscou a orientação do Senhor, reconhecendo que Judá não havia obedecido aos mandamentos divinos. (2 Crônicas 34:14-21)"
        },

        {
            pergunta: "Qual foi a consequência final da persistente infidelidade de Judá, segundo o relato de 2 Crônicas?",

            alternativas: [
                "A transferência definitiva do templo para Samaria",
                "A destruição de Jerusalém e do templo, seguida do exílio na Babilônia",
                "A conquista de todo o território da Assíria",
                "A divisão de Judá em três reinos independentes"
            ],

            resposta: 1,

            explicacao: "A persistente infidelidade do povo e a rejeição às advertências dos mensageiros de Deus culminaram na invasão babilônica, na destruição de Jerusalém e no exílio. (2 Crônicas 36:14-20)"
        }

    ];


    /* ======================================================
       03. NÍVEL DIFÍCIL
       Teologia bíblica, aliança, providência, culto,
       arrependimento e interpretação da narrativa.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Na oração de dedicação do templo, Salomão reconhece que nem mesmo os céus podem conter Deus. Qual é a principal implicação teológica dessa declaração?",

            alternativas: [
                "Que Deus está limitado aos espaços de culto construídos pelos homens",
                "Que o templo substitui a necessidade de oração pessoal",
                "Que a presença de Deus não pode ser confinada a uma construção, embora Ele tenha escolhido ouvir as orações dirigidas a esse lugar",
                "Que o templo possui uma natureza divina independente de Deus"
            ],

            resposta: 2,

            explicacao: "Salomão reconhece a transcendência de Deus: nem os céus dos céus podem contê-lo. Ainda assim, pede que o Senhor ouça as orações dirigidas ao templo. O edifício é lugar de culto, mas não limita a presença divina. (2 Crônicas 6:18-21)"
        },

        {
            pergunta: "Em 2 Crônicas 7:14, quais condições são apresentadas para que Deus ouça, perdoe e restaure seu povo?",

            alternativas: [
                "Riqueza, poder militar e expansão territorial",
                "Humilhação, oração, busca da face de Deus e conversão dos maus caminhos",
                "Construção de novos templos e multiplicação de sacrifícios",
                "Aliança política com nações estrangeiras"
            ],

            resposta: 1,

            explicacao: "Deus apresenta uma convocação à humilhação, à oração, à busca de sua face e ao abandono dos maus caminhos. A promessa está inserida no contexto da aliança com Israel e da dedicação do templo. (2 Crônicas 7:12-16)"
        },

        {
            pergunta: "Qual aspecto da história de Roboão revela a relação entre responsabilidade humana e soberania divina em 2 Crônicas 10–11?",

            alternativas: [
                "A decisão de Roboão foi irrelevante para a divisão do reino",
                "A divisão aconteceu exclusivamente por uma revolta sem relação com a história anterior",
                "Deus aprovou moralmente todas as decisões políticas de Roboão",
                "A divisão fazia parte do juízo anunciado por Deus, mas Roboão também tomou decisões humanas que contribuíram para sua concretização"
            ],

            resposta: 3,

            explicacao: "O relato apresenta a divisão como parte do propósito judicial de Deus, relacionado à infidelidade da casa de Salomão, sem eliminar a responsabilidade pelas decisões de Roboão. (2 Crônicas 10:15; 11:1-4)"
        },

        {
            pergunta: "Qual é a importância da repreensão do profeta Hanani ao rei Asa para a compreensão da confiança em Deus?",

            alternativas: [
                "A confiança no Senhor não deve ser substituída por alianças humanas tratadas como garantia de segurança, mesmo quando o rei já experimentou livramentos anteriores",
                "A utilização de diplomacia é sempre proibida aos reis de Israel",
                "A vitória militar depende exclusivamente do tamanho do exército",
                "A experiência religiosa passada torna desnecessária a confiança presente"
            ],

            resposta: 0,

            explicacao: "Hanani lembra que Deus havia livrado Asa de um exército numeroso porque ele confiara no Senhor. A aliança com o rei da Síria revelou uma mudança de confiança. (2 Crônicas 16:7-9)"
        },

        {
            pergunta: "A aliança matrimonial de Josafá com a casa de Acabe produziu consequências importantes. Qual foi uma delas?",

            alternativas: [
                "A extinção imediata do reino do norte",
                "A transferência do sacerdócio de Jerusalém para Samaria",
                "O envolvimento de Josafá em uma campanha militar ao lado de Acabe, que terminou com a morte deste último",
                "A destruição do templo pelos exércitos de Judá"
            ],

            resposta: 2,

            explicacao: "Josafá estabeleceu uma aliança familiar com Acabe e participou de uma campanha militar em Ramote-Gileade. Acabe morreu na batalha, e Josafá foi repreendido pelo profeta Jeú por ajudar o ímpio. (2 Crônicas 18:1-34; 19:1-3)"
        },

        {
            pergunta: "Qual princípio teológico é evidenciado pela atuação de Deus na batalha durante o reinado de Josafá?",

            alternativas: [
                "A vitória de Judá dependia exclusivamente da superioridade numérica de seus soldados",
                "O livramento foi atribuído à intervenção soberana de Deus, que respondeu à busca do povo e agiu em favor de Judá",
                "A música substituiu permanentemente a necessidade de qualquer ação humana",
                "Os inimigos foram derrotados porque Judá possuía armas superiores"
            ],

            resposta: 1,

            explicacao: "Diante da ameaça, Josafá convocou o povo à busca do Senhor e reconheceu sua incapacidade. Deus anunciou que a batalha lhe pertencia e concedeu o livramento. (2 Crônicas 20:3-17, 20-24)"
        },

        {
            pergunta: "O relato sobre Uzias apresenta uma advertência importante sobre o exercício da autoridade. Qual foi seu pecado central?",

            alternativas: [
                "Abandonar o trono para viver no Egito",
                "Recusar-se a defender Jerusalém contra os inimigos",
                "Destruir os livros da Lei",
                "Usurpar uma função sacerdotal, entrando no templo para queimar incenso, apesar da oposição dos sacerdotes"
            ],

            resposta: 3,

            explicacao: "Uzias tornou-se orgulhoso e tentou exercer uma função que não lhe cabia, queimando incenso no altar. Os sacerdotes o confrontaram, e ele foi ferido com lepra. (2 Crônicas 26:16-21)"
        },

        {
            pergunta: "Por que a reforma de Josias possui significado especial na narrativa de 2 Crônicas?",

            alternativas: [
                "Porque envolveu o retorno à Lei do Senhor, a renovação da aliança e a restauração da celebração da Páscoa",
                "Porque estabeleceu uma nova religião independente da aliança mosaica",
                "Porque eliminou a necessidade do sacerdócio levítico",
                "Porque transferiu o centro de adoração de Jerusalém para Betel"
            ],

            resposta: 0,

            explicacao: "Josias promoveu uma reforma fundamentada na Palavra encontrada no templo, renovou a aliança diante de Deus e restaurou a celebração da Páscoa. (2 Crônicas 34:14-33; 35:1-19)"
        },

        {
            pergunta: "O que o relato sobre Manassés ensina a respeito do arrependimento e da misericórdia divina?",

            alternativas: [
                "Que o passado de uma pessoa não possui consequências em sua vida",
                "Que a posição de rei garante automaticamente o perdão",
                "Que a humilhação e a oração de arrependimento são apresentadas como resposta à disciplina divina, e Deus ouviu Manassés",
                "Que o arrependimento elimina a necessidade de reconhecer os próprios pecados"
            ],

            resposta: 2,

            explicacao: "Manassés praticou graves abominações, mas, depois de ser levado cativo, humilhou-se profundamente e orou. Deus ouviu sua súplica e o restaurou ao reino, levando-o a reconhecer que o Senhor é Deus. (2 Crônicas 33:10-16)"
        },

        {
            pergunta: "Qual é o significado teológico do encerramento de 2 Crônicas com o decreto de Ciro?",

            alternativas: [
                "O reconhecimento de que a Babilônia havia se tornado o centro definitivo da fé de Israel",
                "A indicação de que o exílio não representava necessariamente o fim da história do povo, pois Deus moveu Ciro a permitir o retorno e a reconstrução do templo",
                "A declaração de que as promessas feitas a Davi haviam sido definitivamente anuladas",
                "A afirmação de que Jerusalém nunca mais poderia ser reconstruída"
            ],

            resposta: 1,

            explicacao: "O livro termina com o decreto de Ciro, apresentado como instrumento da ação de Deus. O retorno e a reconstrução do templo apontam para a continuidade da história do povo da aliança após o exílio. (2 Crônicas 36:22-23)"
        }

    ];


    /* ======================================================
       04. CADASTRO DOS QUESTIONÁRIOS

       O registro é realizado imediatamente para permitir
       o carregamento dinâmico dos arquivos pelo sistema.
    ====================================================== */

    if (
        !window.BIBLOS ||
        typeof window.BIBLOS.cadastrarQuestionario !== "function"
    ) {

        console.error(
            "BIBLOS: sistema de cadastro de questionários não encontrado."
        );

        return;

    }


    window.BIBLOS.cadastrarQuestionario(
        "2-cronicas",
        "facil",
        facil
    );


    window.BIBLOS.cadastrarQuestionario(
        "2-cronicas",
        "intermediario",
        intermediario
    );


    window.BIBLOS.cadastrarQuestionario(
        "2-cronicas",
        "dificil",
        dificil
    );


    console.info(
        "BIBLOS: questionários de 2 Crônicas cadastrados com sucesso."
    );


})();