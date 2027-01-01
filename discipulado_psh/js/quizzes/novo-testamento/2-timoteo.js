/* =====================================================
   BIBLOS — JORNADA DO NOVO TESTAMENTO
   LIVRO: 2 TIMÓTEO

   10 questões por nível
   Fácil | Intermediário | Difícil
===================================================== */

const facil = [

    {
        pergunta: "Quem é identificado como autor de 2 Timóteo?",
        alternativas: [
            "Pedro",
            "Paulo",
            "João",
            "Tito"
        ],
        resposta: 1,
        explicacao: "A carta começa identificando Paulo como apóstolo de Cristo Jesus (2 Timóteo 1:1)."
    },

    {
        pergunta: "A quem Paulo dirige sua segunda carta?",
        alternativas: [
            "A Timóteo",
            "A Filemom",
            "A Tito",
            "A Lucas"
        ],
        resposta: 0,
        explicacao: "Paulo dirige a carta a Timóteo, seu amado filho na fé (2 Timóteo 1:2)."
    },

    {
        pergunta: "Qual sentimento Paulo demonstra ao recordar a fé de Timóteo?",
        alternativas: [
            "Desconfiança",
            "Gratidão",
            "Indiferença",
            "Ressentimento"
        ],
        resposta: 1,
        explicacao: "Paulo recorda a fé sincera de Timóteo e menciona a herança espiritual de sua família (2 Timóteo 1:3-5)."
    },

    {
        pergunta: "Quem eram a avó e a mãe de Timóteo mencionadas por Paulo?",
        alternativas: [
            "Sara e Rebeca",
            "Lóide e Eunice",
            "Marta e Maria",
            "Ana e Isabel"
        ],
        resposta: 1,
        explicacao: "Paulo menciona a fé sincera que habitou primeiro em Lóide, avó de Timóteo, e em Eunice, sua mãe (2 Timóteo 1:5)."
    },

    {
        pergunta: "Segundo 2 Timóteo 1:7, Deus não nos deu espírito de:",
        alternativas: [
            "Amor",
            "Poder",
            "Moderação",
            "Covardia"
        ],
        resposta: 3,
        explicacao: "Paulo afirma que Deus não nos deu espírito de covardia, mas de poder, amor e equilíbrio (2 Timóteo 1:7)."
    },

    {
        pergunta: "Qual orientação Paulo apresenta a Timóteo em 2 Timóteo 2:3?",
        alternativas: [
            "Participar dos sofrimentos como bom soldado de Cristo",
            "Buscar riquezas",
            "Evitar qualquer dificuldade",
            "Abandonar o ministério"
        ],
        resposta: 0,
        explicacao: "Paulo utiliza a imagem do soldado para ensinar perseverança e dedicação no serviço cristão (2 Timóteo 2:3)."
    },

    {
        pergunta: "Segundo 2 Timóteo 2:15, Timóteo deveria procurar apresentar-se a Deus como:",
        alternativas: [
            "Alguém que busca fama",
            "Obreiro aprovado, que maneja corretamente a palavra da verdade",
            "Alguém que evita estudar",
            "Alguém que procura agradar a todos"
        ],
        resposta: 1,
        explicacao: "Paulo orienta Timóteo a apresentar-se como obreiro aprovado, que maneja corretamente a palavra da verdade (2 Timóteo 2:15)."
    },

    {
        pergunta: "Segundo 2 Timóteo 3:16, toda a Escritura é:",
        alternativas: [
            "Inspirada por Deus",
            "Uma produção exclusivamente humana",
            "Destinada apenas aos sacerdotes",
            "Inútil para o ensino"
        ],
        resposta: 0,
        explicacao: "Paulo afirma que toda a Escritura é inspirada por Deus e útil para ensinar, corrigir e instruir (2 Timóteo 3:16)."
    },

    {
        pergunta: "Qual ordem Paulo apresenta em 2 Timóteo 4:2?",
        alternativas: [
            "Abandonar o ensino",
            "Pregar a palavra",
            "Buscar reconhecimento político",
            "Evitar corrigir qualquer pessoa"
        ],
        resposta: 1,
        explicacao: "Paulo ordena que Timóteo pregue a palavra, estando preparado em todo tempo (2 Timóteo 4:2)."
    },

    {
        pergunta: "Qual declaração Paulo faz em 2 Timóteo 4:7?",
        alternativas: [
            "Combati o bom combate, completei a carreira e guardei a fé",
            "Conquistei o poder de Roma",
            "Nunca enfrentei dificuldades",
            "Abandonei minha missão"
        ],
        resposta: 0,
        explicacao: "Paulo utiliza a imagem de uma corrida e de um combate para expressar sua perseverança na fé (2 Timóteo 4:7)."
    }

];


const intermediario = [

    {
        pergunta: "Qual era a situação de Paulo quando escreveu 2 Timóteo, segundo o testemunho da própria carta?",
        alternativas: [
            "Estava governando uma cidade",
            "Encontrava-se preso e enfrentava uma situação difícil",
            "Estava realizando uma viagem comercial",
            "Estava vivendo em liberdade e tranquilidade"
        ],
        resposta: 1,
        explicacao: "Paulo menciona suas cadeias e a situação de sofrimento enfrentada por causa do evangelho (2 Timóteo 1:8, 16; 2:9)."
    },

    {
        pergunta: "Qual responsabilidade Timóteo deveria assumir em relação ao dom recebido?",
        alternativas: [
            "Escondê-lo da comunidade",
            "Reavivá-lo e exercer seu ministério com coragem",
            "Abandoná-lo diante das dificuldades",
            "Utilizá-lo exclusivamente para benefício pessoal"
        ],
        resposta: 1,
        explicacao: "Paulo exorta Timóteo a reavivar o dom de Deus que havia recebido pela imposição das mãos de Paulo (2 Timóteo 1:6-8)."
    },

    {
        pergunta: "Segundo 2 Timóteo 1:13, o que Timóteo deveria conservar?",
        alternativas: [
            "O modelo das sãs palavras recebidas de Paulo",
            "As tradições políticas romanas",
            "As opiniões dos falsos mestres",
            "Os costumes de sua cidade"
        ],
        resposta: 0,
        explicacao: "Paulo recomenda que Timóteo conserve o padrão das sãs palavras recebidas, na fé e no amor em Cristo (2 Timóteo 1:13)."
    },

    {
        pergunta: "Qual é o propósito da transmissão do ensino mencionada em 2 Timóteo 2:2?",
        alternativas: [
            "Manter o conhecimento restrito a Paulo e Timóteo",
            "Transmitir os ensinamentos a pessoas fiéis e capacitadas para ensinar outras",
            "Substituir o ensino por tradições políticas",
            "Impedir que novas gerações participem do ministério"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta uma cadeia de transmissão do ensino: Paulo, Timóteo, pessoas fiéis e outras que também poderão ensinar (2 Timóteo 2:2)."
    },

    {
        pergunta: "Qual comparação Paulo utiliza para ilustrar a dedicação no ministério?",
        alternativas: [
            "Soldado, atleta e agricultor",
            "Rei, comerciante e juiz",
            "Pescador, sacerdote e escriba",
            "Governador, soldado e filósofo"
        ],
        resposta: 0,
        explicacao: "Paulo utiliza as imagens do soldado, do atleta e do agricultor para ilustrar dedicação, disciplina e perseverança (2 Timóteo 2:3-6)."
    },

    {
        pergunta: "Qual é o significado da afirmação de que a palavra de Deus não está algemada?",
        alternativas: [
            "O evangelho depende da liberdade política de Paulo",
            "Mesmo preso, Paulo não pode impedir o avanço da mensagem de Deus",
            "A palavra de Deus não possui relação com a história",
            "A prisão eliminou a missão cristã"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que, embora esteja preso, a palavra de Deus não está algemada (2 Timóteo 2:9)."
    },

    {
        pergunta: "O que Timóteo deveria evitar em relação às discussões inúteis?",
        alternativas: [
            "Participar de controvérsias que produzem conflitos",
            "Estudar as Escrituras",
            "Ensinar a verdade",
            "Corrigir com mansidão"
        ],
        resposta: 0,
        explicacao: "Paulo orienta Timóteo a evitar discussões insensatas e sem proveito, que produzem contendas (2 Timóteo 2:23)."
    },

    {
        pergunta: "Como o servo do Senhor deve corrigir os que se opõem à verdade?",
        alternativas: [
            "Com violência",
            "Com mansidão e paciência",
            "Com desprezo",
            "Com humilhação pública"
        ],
        resposta: 1,
        explicacao: "Paulo orienta que o servo do Senhor seja paciente e corrija com mansidão aqueles que se opõem (2 Timóteo 2:24-25)."
    },

    {
        pergunta: "Qual era uma das características dos tempos difíceis mencionados em 2 Timóteo 3?",
        alternativas: [
            "O aumento do amor ao próximo",
            "O egoísmo e o amor ao dinheiro",
            "A ausência de qualquer pecado",
            "O crescimento universal da justiça"
        ],
        resposta: 1,
        explicacao: "Paulo descreve pessoas egoístas, avarentas, arrogantes e desobedientes aos pais, entre outras características (2 Timóteo 3:1-5)."
    },

    {
        pergunta: "Por que Paulo recomenda que Timóteo permaneça naquilo que aprendeu?",
        alternativas: [
            "Porque deveria rejeitar todo aprendizado futuro",
            "Porque conhecia aqueles de quem havia aprendido e as Escrituras desde a infância",
            "Porque o conhecimento não precisava de fundamento",
            "Porque deveria seguir qualquer ensinamento popular"
        ],
        resposta: 1,
        explicacao: "Paulo lembra Timóteo de sua formação nas Escrituras e o encoraja a permanecer firme no ensino recebido (2 Timóteo 3:14-15)."
    }

];


const dificil = [

    {
        pergunta: "Qual é a importância da expressão 'guarda o bom depósito' em 2 Timóteo 1:14?",
        alternativas: [
            "Preservar recursos financeiros da comunidade",
            "Conservar fielmente o evangelho e o ensino apostólico mediante a ação do Espírito Santo",
            "Guardar documentos políticos",
            "Proteger tradições culturais sem avaliação"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza a imagem do depósito para destacar a responsabilidade de preservar fielmente o ensino recebido, com a ajuda do Espírito Santo (2 Timóteo 1:13-14)."
    },

    {
        pergunta: "Qual é a relação entre graça, chamado e obras em 2 Timóteo 1:9?",
        alternativas: [
            "Deus chama as pessoas com base em seus méritos",
            "O chamado está fundamentado no propósito e na graça de Deus, não nas obras humanas",
            "As obras humanas tornam a graça desnecessária",
            "A graça é concedida somente aos líderes religiosos"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que Deus nos salvou e chamou segundo seu propósito e graça, concedidos em Cristo antes dos tempos eternos (2 Timóteo 1:9)."
    },

    {
        pergunta: "Qual é a importância da imagem do agricultor em 2 Timóteo 2:6?",
        alternativas: [
            "O agricultor representa a necessidade de abandonar o trabalho",
            "A imagem destaca dedicação e perseverança, sendo apropriado que quem trabalha participe primeiro dos frutos",
            "O agricultor representa o poder político",
            "A imagem ensina que o ministério não exige esforço"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza o exemplo do agricultor para ilustrar a dedicação e a participação nos frutos do trabalho (2 Timóteo 2:6)."
    },

    {
        pergunta: "O que significa a afirmação de que Deus conhece os que lhe pertencem em 2 Timóteo 2:19?",
        alternativas: [
            "Que a identidade do povo de Deus está fundamentada no conhecimento e na fidelidade divina",
            "Que a comunidade não precisa de responsabilidade moral",
            "Que a salvação depende da reputação pública",
            "Que somente os líderes são conhecidos por Deus"
        ],
        resposta: 0,
        explicacao: "Paulo utiliza a imagem de um fundamento firme e destaca tanto o conhecimento de Deus quanto a responsabilidade de abandonar a iniquidade (2 Timóteo 2:19)."
    },

    {
        pergunta: "Qual é a finalidade da metáfora dos vasos de honra e desonra em 2 Timóteo 2:20-21?",
        alternativas: [
            "Defender a superioridade social dos ricos",
            "Enfatizar a necessidade de purificação e preparação para toda boa obra",
            "Ensinar que a condição material determina a santidade",
            "Afirmar que a transformação moral é impossível"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza a imagem dos vasos para ensinar que quem se purifica se torna instrumento útil ao Senhor, preparado para toda boa obra (2 Timóteo 2:20-21)."
    },

    {
        pergunta: "Como devemos compreender a descrição dos tempos difíceis em 2 Timóteo 3:1-5?",
        alternativas: [
            "Como uma descrição de comportamentos que contradizem a verdadeira piedade",
            "Como uma lista de características necessárias aos líderes",
            "Como uma previsão de prosperidade material",
            "Como uma defesa de comportamentos egoístas"
        ],
        resposta: 0,
        explicacao: "Paulo descreve comportamentos moralmente degradantes e alerta contra uma aparência de piedade que nega seu poder transformador (2 Timóteo 3:1-5)."
    },

    {
        pergunta: "Qual é a importância da expressão 'toda a Escritura é inspirada por Deus' em 2 Timóteo 3:16?",
        alternativas: [
            "A Escritura possui utilidade exclusivamente histórica",
            "A origem divina da Escritura fundamenta sua utilidade para ensinar, corrigir, repreender e instruir na justiça",
            "Somente os textos poéticos são inspirados",
            "A Escritura substitui qualquer necessidade de maturidade"
        ],
        resposta: 1,
        explicacao: "Paulo destaca a origem divina e a utilidade formativa das Escrituras na preparação do servo de Deus (2 Timóteo 3:16-17)."
    },

    {
        pergunta: "Qual é a finalidade da expressão 'perfeitamente habilitado para toda boa obra' em 2 Timóteo 3:17?",
        alternativas: [
            "Afirmar que o cristão se torna incapaz de errar",
            "Demonstrar que a Escritura equipa o servo de Deus para uma vida de fidelidade e serviço",
            "Garantir superioridade intelectual",
            "Eliminar a necessidade de comunhão"
        ],
        resposta: 1,
        explicacao: "A Escritura prepara o homem de Deus para o serviço e para a prática de toda boa obra (2 Timóteo 3:16-17)."
    },

    {
        pergunta: "O que significa Paulo afirmar que chegou o momento de sua partida em 2 Timóteo 4:6?",
        alternativas: [
            "Que pretendia abandonar definitivamente a fé",
            "Que compreendia sua morte como próxima e utilizava imagens de sacrifício e partida",
            "Que estava iniciando uma viagem missionária",
            "Que havia sido nomeado governante"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza imagens de libação e partida para expressar sua consciência de que o fim de sua vida estava próximo (2 Timóteo 4:6)."
    },

    {
        pergunta: "Qual é a importância da coroa da justiça mencionada em 2 Timóteo 4:8?",
        alternativas: [
            "Representa uma recompensa política concedida por Roma",
            "Expressa a esperança da recompensa concedida pelo Senhor, justo juiz, aos que amam sua manifestação",
            "É uma referência à riqueza acumulada por Paulo",
            "Representa uma posição de autoridade na Igreja"
        ],
        resposta: 1,
        explicacao: "Paulo expressa confiança na recompensa do Senhor, justo juiz, reservada não apenas a ele, mas a todos os que amam a manifestação de Cristo (2 Timóteo 4:8)."
    }

];


BIBLOS.cadastrarQuestionario("2-timoteo", "facil", facil);
BIBLOS.cadastrarQuestionario("2-timoteo", "intermediario", intermediario);
BIBLOS.cadastrarQuestionario("2-timoteo", "dificil", dificil);