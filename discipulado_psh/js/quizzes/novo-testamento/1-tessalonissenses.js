/* =====================================================
   BIBLOS — JORNADA DO NOVO TESTAMENTO
   LIVRO: 1 TESSALONICENSES

   10 questões por nível
   Fácil | Intermediário | Difícil
===================================================== */

const facil = [

    {
        pergunta: "Quem aparece como remetente da Primeira Carta aos Tessalonicenses?",
        alternativas: [
            "Paulo, Silvano e Timóteo",
            "Pedro, Tiago e João",
            "Paulo e Barnabé",
            "Lucas e Marcos"
        ],
        resposta: 0,
        explicacao: "A saudação inicial apresenta Paulo, Silvano e Timóteo como remetentes da carta (1 Tessalonicenses 1:1)."
    },

    {
        pergunta: "A quem Paulo dirige sua carta?",
        alternativas: [
            "À igreja de Corinto",
            "À igreja dos tessalonicenses",
            "À igreja de Éfeso",
            "À igreja de Roma"
        ],
        resposta: 1,
        explicacao: "A carta é dirigida à igreja dos tessalonicenses, em Deus Pai e no Senhor Jesus Cristo (1 Tessalonicenses 1:1)."
    },

    {
        pergunta: "Quais virtudes Paulo destaca em 1 Tessalonicenses 1:3?",
        alternativas: [
            "Fé, amor e esperança",
            "Riqueza, fama e poder",
            "Força, domínio e conquista",
            "Conhecimento, posição e prestígio"
        ],
        resposta: 0,
        explicacao: "Paulo recorda a obra da fé, o trabalho do amor e a perseverança da esperança dos tessalonicenses (1 Tessalonicenses 1:3)."
    },

    {
        pergunta: "Segundo 1 Tessalonicenses 1:5, o evangelho chegou aos tessalonicenses:",
        alternativas: [
            "Somente por discursos humanos",
            "Em poder, no Espírito Santo e com plena convicção",
            "Por imposição política",
            "Por meio de rituais secretos"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que o evangelho chegou não somente em palavras, mas também em poder, no Espírito Santo e em plena convicção (1 Tessalonicenses 1:5)."
    },

    {
        pergunta: "Segundo 1 Tessalonicenses 4:3, qual é a vontade de Deus para os cristãos?",
        alternativas: [
            "A santificação",
            "A riqueza material",
            "A fama pública",
            "O domínio político"
        ],
        resposta: 0,
        explicacao: "Paulo afirma que a vontade de Deus é a santificação dos cristãos (1 Tessalonicenses 4:3)."
    },

    {
        pergunta: "Segundo 1 Tessalonicenses 4:16, quem ressuscitará primeiro na vinda do Senhor?",
        alternativas: [
            "Os governantes",
            "Os mortos em Cristo",
            "Os anjos",
            "Os profetas do Antigo Testamento exclusivamente"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que os mortos em Cristo ressuscitarão primeiro quando o Senhor descer do céu (1 Tessalonicenses 4:16)."
    },

    {
        pergunta: "Segundo 1 Tessalonicenses 5:16, os cristãos devem:",
        alternativas: [
            "Regozijar-se sempre",
            "Evitar toda alegria",
            "Buscar somente reconhecimento",
            "Viver dominados pelo medo"
        ],
        resposta: 0,
        explicacao: "Paulo apresenta a alegria constante como uma das orientações para a vida cristã (1 Tessalonicenses 5:16)."
    },

    {
        pergunta: "Qual orientação aparece em 1 Tessalonicenses 5:17?",
        alternativas: [
            "Orar sem cessar",
            "Orar apenas uma vez por ano",
            "Evitar a oração comunitária",
            "Orar somente em momentos de dificuldade"
        ],
        resposta: 0,
        explicacao: "Paulo recomenda uma vida marcada pela oração constante (1 Tessalonicenses 5:17)."
    },

    {
        pergunta: "Segundo 1 Tessalonicenses 5:18, os cristãos devem dar graças:",
        alternativas: [
            "Somente quando tudo estiver favorável",
            "Em todas as circunstâncias",
            "Apenas durante as celebrações",
            "Somente quando receberem recompensas"
        ],
        resposta: 1,
        explicacao: "Paulo orienta os cristãos a darem graças em todas as circunstâncias, pois essa é a vontade de Deus em Cristo (1 Tessalonicenses 5:18)."
    },

    {
        pergunta: "Como Paulo encerra sua primeira carta aos tessalonicenses?",
        alternativas: [
            "Com uma convocação militar",
            "Com uma bênção de paz e graça",
            "Com uma lista de impostos",
            "Com uma ameaça aos leitores"
        ],
        resposta: 1,
        explicacao: "Paulo encerra a carta com uma oração pela paz e com a bênção da graça do Senhor Jesus Cristo (1 Tessalonicenses 5:23-28)."
    }

];


const intermediario = [

    {
        pergunta: "Qual foi a reação dos tessalonicenses ao receberem a mensagem anunciada por Paulo?",
        alternativas: [
            "Receberam a palavra com alegria do Espírito Santo, apesar das tribulações",
            "Rejeitaram imediatamente a mensagem",
            "Aceitaram apenas por interesse político",
            "Exigiram que Paulo abandonasse sua missão"
        ],
        resposta: 0,
        explicacao: "Os tessalonicenses receberam a palavra em meio a muitas tribulações, com alegria proveniente do Espírito Santo (1 Tessalonicenses 1:6)."
    },

    {
        pergunta: "Como Paulo descreve a transformação dos tessalonicenses em 1 Tessalonicenses 1:9?",
        alternativas: [
            "Abandonaram a esperança cristã",
            "Converteram-se dos ídolos para servir ao Deus vivo e verdadeiro",
            "Passaram a adorar o imperador",
            "Deixaram de participar da comunidade"
        ],
        resposta: 1,
        explicacao: "Paulo destaca que eles abandonaram os ídolos para servir ao Deus vivo e verdadeiro (1 Tessalonicenses 1:9)."
    },

    {
        pergunta: "Como Paulo descreve seu comportamento durante a missão entre os tessalonicenses?",
        alternativas: [
            "Como alguém que buscava prestígio e riqueza",
            "Como alguém que trabalhou e se dedicou com cuidado à comunidade",
            "Como alguém que evitava qualquer relacionamento",
            "Como alguém que exigia autoridade política"
        ],
        resposta: 1,
        explicacao: "Paulo recorda seu trabalho, dedicação e cuidado pastoral, comparando seu tratamento aos tessalonicenses ao cuidado de uma mãe e à orientação de um pai (1 Tessalonicenses 2:7-12)."
    },

    {
        pergunta: "Por que Paulo enviou Timóteo a Tessalônica?",
        alternativas: [
            "Para cobrar impostos",
            "Para fortalecer e encorajar os cristãos na fé",
            "Para assumir um cargo político",
            "Para encerrar a comunidade"
        ],
        resposta: 1,
        explicacao: "Timóteo foi enviado para fortalecer e encorajar os tessalonicenses em sua fé diante das tribulações (1 Tessalonicenses 3:1-3)."
    },

    {
        pergunta: "Qual preocupação motivou parte do ensino de Paulo sobre a ressurreição em 1 Tessalonicenses 4?",
        alternativas: [
            "O medo de que os mortos em Cristo não participassem da esperança futura",
            "A necessidade de construir um novo templo",
            "A escolha de novos governantes",
            "A disputa sobre os alimentos permitidos"
        ],
        resposta: 0,
        explicacao: "Paulo escreve para que os cristãos não se entristeçam como aqueles que não têm esperança, explicando o destino dos que morreram em Cristo (1 Tessalonicenses 4:13-18)."
    },

    {
        pergunta: "Qual é a finalidade da esperança na vinda de Cristo apresentada em 1 Tessalonicenses 4:18?",
        alternativas: [
            "Promover especulações sobre datas",
            "Consolar e encorajar os cristãos",
            "Produzir medo e desespero",
            "Eliminar a responsabilidade comunitária"
        ],
        resposta: 1,
        explicacao: "Paulo conclui o ensino sobre a ressurreição orientando os cristãos a consolarem uns aos outros com essas palavras (1 Tessalonicenses 4:18)."
    },

    {
        pergunta: "Como Paulo descreve o Dia do Senhor em 1 Tessalonicenses 5:2?",
        alternativas: [
            "Como uma data que todos poderiam calcular",
            "Como algo que virá como ladrão de noite",
            "Como um acontecimento exclusivamente simbólico do passado",
            "Como um evento anunciado por governantes humanos"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza a imagem do ladrão de noite para destacar o caráter inesperado do Dia do Senhor (1 Tessalonicenses 5:2)."
    },

    {
        pergunta: "O que Paulo recomenda aos cristãos em relação aos que trabalham na liderança da comunidade?",
        alternativas: [
            "Ignorá-los completamente",
            "Reconhecê-los e estimá-los com amor por causa do trabalho que realizam",
            "Considerá-los superiores em todos os aspectos",
            "Evitar qualquer relacionamento com eles"
        ],
        resposta: 1,
        explicacao: "Paulo orienta os cristãos a reconhecerem e estimarem aqueles que trabalham entre eles e os lideram no Senhor (1 Tessalonicenses 5:12-13)."
    },

    {
        pergunta: "Qual orientação Paulo oferece sobre a profecia em 1 Tessalonicenses 5:20-21?",
        alternativas: [
            "Desprezar todas as manifestações proféticas",
            "Examinar tudo e reter o que é bom",
            "Aceitar qualquer declaração sem avaliação",
            "Substituir as Escrituras por revelações particulares"
        ],
        resposta: 1,
        explicacao: "Paulo recomenda não desprezar as profecias, mas examinar todas as coisas e reter o que é bom (1 Tessalonicenses 5:20-21)."
    },

    {
        pergunta: "Segundo 1 Tessalonicenses 5:23, quem é responsável pela santificação dos cristãos?",
        alternativas: [
            "Apenas a capacidade humana",
            "O próprio Deus da paz",
            "Os governantes da comunidade",
            "A tradição cultural"
        ],
        resposta: 1,
        explicacao: "Paulo ora para que o próprio Deus da paz santifique completamente os cristãos e preserve seu ser integral (1 Tessalonicenses 5:23)."
    }

];


const dificil = [

    {
        pergunta: "Qual é a importância da combinação entre fé, amor e esperança em 1 Tessalonicenses 1:3?",
        alternativas: [
            "Representa três virtudes independentes da vida comunitária",
            "Resume aspectos fundamentais da existência cristã: confiança em Deus, serviço amoroso e perseverança na esperança",
            "Descreve exclusivamente práticas litúrgicas",
            "Apresenta condições econômicas para a salvação"
        ],
        resposta: 1,
        explicacao: "Paulo associa a fé à obra, o amor ao trabalho e a esperança à perseverança, mostrando como essas virtudes se expressam concretamente na comunidade (1 Tessalonicenses 1:3)."
    },

    {
        pergunta: "Qual é a importância do exemplo dos tessalonicenses para outras comunidades cristãs?",
        alternativas: [
            "Eles se tornaram um modelo de acolhimento da palavra e perseverança na fé",
            "Eles conquistaram autoridade sobre todas as igrejas",
            "Eles abandonaram a missão evangelizadora",
            "Eles estabeleceram uma nova estrutura política"
        ],
        resposta: 0,
        explicacao: "Paulo afirma que os tessalonicenses se tornaram exemplo para os cristãos da Macedônia e da Acaia (1 Tessalonicenses 1:6-8)."
    },

    {
        pergunta: "Qual é a importância da metáfora materna e paterna utilizada por Paulo em 1 Tessalonicenses 2?",
        alternativas: [
            "Defender que a liderança cristã deve ser baseada no domínio",
            "Expressar cuidado, dedicação, ternura e orientação pastoral",
            "Estabelecer uma estrutura familiar obrigatória para as igrejas",
            "Substituir o ensino pela autoridade emocional"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza imagens familiares para descrever o cuidado afetuoso e a orientação responsável que caracterizaram seu ministério entre os tessalonicenses (1 Tessalonicenses 2:7-12)."
    },

    {
        pergunta: "Qual é a relação entre sofrimento e esperança em 1 Tessalonicenses 3?",
        alternativas: [
            "O sofrimento prova necessariamente que Deus abandonou os cristãos",
            "As tribulações fazem parte da experiência cristã, mas não anulam a fé e a esperança",
            "A esperança cristã elimina todas as dificuldades presentes",
            "O sofrimento é apresentado como objetivo da vida cristã"
        ],
        resposta: 1,
        explicacao: "Paulo reconhece que os cristãos enfrentariam tribulações e envia Timóteo para fortalecê-los, evitando que fossem abalados pelas dificuldades (1 Tessalonicenses 3:2-5)."
    },

    {
        pergunta: "O que significa a expressão 'os que dormem' em 1 Tessalonicenses 4:13-15?",
        alternativas: [
            "Refere-se exclusivamente aos cristãos que estavam fisicamente descansando",
            "É uma maneira de se referir aos cristãos que morreram, no contexto da esperança da ressurreição",
            "Refere-se aos cristãos que abandonaram a fé",
            "Descreve uma condição espiritual de inconsciência sem relação com a morte"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza a linguagem do sono para falar dos que morreram em Cristo e explicar sua participação na esperança futura (1 Tessalonicenses 4:13-15)."
    },

    {
        pergunta: "Qual é o objetivo principal da descrição da vinda do Senhor em 1 Tessalonicenses 4:16-17?",
        alternativas: [
            "Fornecer um calendário detalhado dos acontecimentos finais",
            "Ensinar sobre a reunião dos cristãos com o Senhor e fortalecer sua esperança",
            "Estabelecer uma sequência política de governos futuros",
            "Apresentar uma descrição científica dos fenômenos celestes"
        ],
        resposta: 1,
        explicacao: "A descrição procura assegurar que os mortos em Cristo não serão esquecidos e que todos os que pertencem ao Senhor estarão com ele (1 Tessalonicenses 4:16-17)."
    },

    {
        pergunta: "Qual é a relação entre vigilância e sobriedade em 1 Tessalonicenses 5:4-8?",
        alternativas: [
            "A vigilância permite calcular com precisão a data do Dia do Senhor",
            "Os cristãos devem viver conscientes de sua identidade como filhos da luz, exercendo fé, amor e esperança",
            "A sobriedade exige afastamento de toda convivência social",
            "A vigilância depende de conhecimento secreto sobre o futuro"
        ],
        resposta: 1,
        explicacao: "Paulo contrasta os filhos da luz com aqueles que estão nas trevas e utiliza a armadura da fé, do amor e da esperança (1 Tessalonicenses 5:4-8)."
    },

    {
        pergunta: "Qual é o sentido da afirmação de que Deus não destinou os cristãos para a ira, mas para a salvação em 1 Tessalonicenses 5:9?",
        alternativas: [
            "Que os cristãos nunca enfrentarão dificuldades",
            "Que a esperança cristã está fundamentada na salvação por meio de Jesus Cristo",
            "Que a ira divina não aparece na linguagem bíblica",
            "Que a salvação depende de isolamento social"
        ],
        resposta: 1,
        explicacao: "Paulo fundamenta a esperança da comunidade na obra de Jesus Cristo, que morreu por nós para que vivamos com ele (1 Tessalonicenses 5:9-10)."
    },

    {
        pergunta: "Por que Paulo afirma que os cristãos não devem apagar o Espírito nem desprezar as profecias?",
        alternativas: [
            "Porque toda manifestação deve ser aceita sem discernimento",
            "Porque a comunidade deve permanecer aberta à ação do Espírito, examinando cuidadosamente o que é apresentado",
            "Porque as profecias substituem o evangelho",
            "Porque a avaliação das manifestações espirituais demonstra falta de fé"
        ],
        resposta: 1,
        explicacao: "Paulo equilibra abertura à ação do Espírito e discernimento, orientando a examinar todas as coisas e reter o que é bom (1 Tessalonicenses 5:19-22)."
    },

    {
        pergunta: "Qual é a importância da oração final de 1 Tessalonicenses 5:23-24?",
        alternativas: [
            "Atribui a santificação exclusivamente à disciplina humana",
            "Apresenta Deus como aquele que santifica e permanece fiel para cumprir seu chamado",
            "Ensina que a santificação acontece automaticamente sem relação com a vida cristã",
            "Afirma que a fidelidade divina depende da ausência de sofrimento"
        ],
        resposta: 1,
        explicacao: "Paulo ora pela santificação integral dos cristãos e afirma que aquele que os chama é fiel e também o fará (1 Tessalonicenses 5:23-24)."
    }

];


BIBLOS.cadastrarQuestionario("1-tessalonicenses", "facil", facil);
BIBLOS.cadastrarQuestionario("1-tessalonicenses", "intermediario", intermediario);
BIBLOS.cadastrarQuestionario("1-tessalonicenses", "dificil", dificil);