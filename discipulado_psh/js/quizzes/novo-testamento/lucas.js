/* =====================================================
   BIBLOS — DISCIPULADO BÍBLICO
   NOVO TESTAMENTO — EVANGELHO DE LUCAS

   30 QUESTÕES
   10 FÁCEIS
   10 INTERMEDIÁRIAS
   10 DIFÍCEIS
===================================================== */

const facil = [

    {
        pergunta: "Quem recebeu a mensagem do anjo Gabriel anunciando o nascimento de Jesus?",
        alternativas: ["Isabel", "Maria", "Marta", "Ana"],
        resposta: 1,
        explicacao: "O anjo Gabriel foi enviado a Nazaré para anunciar a Maria que ela daria à luz Jesus (Lucas 1:26-31)."
    },
    {
        pergunta: "Quem era o pai de João Batista?",
        alternativas: ["José", "Zacarias", "Simeão", "Joaquim"],
        resposta: 1,
        explicacao: "Zacarias era sacerdote e marido de Isabel, mãe de João Batista (Lucas 1:5-13)."
    },
    {
        pergunta: "Em qual cidade Jesus nasceu?",
        alternativas: ["Jerusalém", "Nazaré", "Belém", "Cafarnaum"],
        resposta: 2,
        explicacao: "Jesus nasceu em Belém, cidade de Davi, durante o recenseamento ordenado por César Augusto (Lucas 2:1-7)."
    },
    {
        pergunta: "Quem recebeu o anúncio do nascimento de Jesus enquanto cuidava de rebanhos durante a noite?",
        alternativas: ["Os pastores", "Os sacerdotes", "Os soldados romanos", "Os escribas"],
        resposta: 0,
        explicacao: "Um anjo anunciou aos pastores que havia nascido o Salvador, Cristo, o Senhor (Lucas 2:8-11)."
    },
    {
        pergunta: "Onde Jesus foi encontrado aos doze anos, depois de seus pais perceberem que ele não estava na caravana?",
        alternativas: ["No palácio de Herodes", "No templo, entre os mestres", "Em uma sinagoga de Nazaré", "Na casa de Zacarias"],
        resposta: 1,
        explicacao: "Jesus foi encontrado no templo, sentado entre os mestres, ouvindo-os e fazendo perguntas (Lucas 2:41-47)."
    },
    {
        pergunta: "Quem preparou o caminho para o ministério público de Jesus?",
        alternativas: ["Pedro", "João Batista", "Paulo", "André"],
        resposta: 1,
        explicacao: "João Batista pregava o batismo de arrependimento e preparava o caminho do Senhor (Lucas 3:1-6)."
    },
    {
        pergunta: "Qual profissão Jesus exercia antes de iniciar seu ministério público?",
        alternativas: ["Pescador", "Carpinteiro", "Soldado", "Cobrador de impostos"],
        resposta: 1,
        explicacao: "Jesus era conhecido como filho de José, o carpinteiro, conforme também registrado em Mateus 13:55. Lucas destaca sua família e origem em Lucas 4:22."
    },
    {
        pergunta: "Qual discípulo era cobrador de impostos antes de seguir Jesus?",
        alternativas: ["Levi", "Tomé", "João", "Tiago"],
        resposta: 0,
        explicacao: "Jesus chamou Levi, que estava sentado na coletoria, para segui-lo (Lucas 5:27-28)."
    },
    {
        pergunta: "Quem era o homem que subiu em uma árvore para conseguir ver Jesus?",
        alternativas: ["Jairo", "Zaqueu", "Bartimeu", "Nicodemos"],
        resposta: 1,
        explicacao: "Zaqueu subiu em um sicômoro para ver Jesus, que o chamou e foi hospedar-se em sua casa (Lucas 19:1-10)."
    },
    {
        pergunta: "Qual discípulo negou Jesus três vezes?",
        alternativas: ["João", "Pedro", "Filipe", "André"],
        resposta: 1,
        explicacao: "Pedro negou conhecer Jesus três vezes, conforme Jesus havia anunciado (Lucas 22:54-62)."
    }

];


/* =====================================================
   NÍVEL INTERMEDIÁRIO
===================================================== */

const intermediario = [

    {
        pergunta: "Qual é o propósito declarado por Lucas ao escrever seu Evangelho?",
        alternativas: [
            "Apresentar uma genealogia exclusivamente sacerdotal",
            "Oferecer um relato organizado para que Teófilo conhecesse a certeza dos ensinamentos recebidos",
            "Escrever apenas sobre as viagens de Paulo",
            "Substituir os escritos dos profetas"
        ],
        resposta: 1,
        explicacao: "Lucas declara que investigou cuidadosamente os acontecimentos para escrever um relato ordenado e proporcionar certeza a Teófilo (Lucas 1:1-4)."
    },
    {
        pergunta: "Qual cântico Maria pronuncia após a saudação de Isabel?",
        alternativas: ["Benedictus", "Magnificat", "Nunc Dimittis", "Kyrie"],
        resposta: 1,
        explicacao: "O cântico tradicionalmente chamado Magnificat começa com a declaração de Maria: 'A minha alma engrandece ao Senhor' (Lucas 1:46-55)."
    },
    {
        pergunta: "Qual era a relação familiar entre Isabel e Maria?",
        alternativas: [
            "Eram irmãs",
            "Eram parentes",
            "Eram mãe e filha",
            "Não havia relação familiar"
        ],
        resposta: 1,
        explicacao: "Lucas identifica Isabel como parenta de Maria, sem especificar o grau exato de parentesco (Lucas 1:36)."
    },
    {
        pergunta: "Qual passagem profética Jesus leu na sinagoga de Nazaré?",
        alternativas: [
            "Uma passagem de Isaías sobre o Espírito do Senhor e a libertação dos oprimidos",
            "Uma passagem de Daniel sobre os quatro animais",
            "Uma passagem de Jeremias sobre o exílio",
            "Uma passagem de Ezequiel sobre o templo"
        ],
        resposta: 0,
        explicacao: "Jesus leu uma passagem de Isaías que anuncia boas-novas aos pobres, libertação aos cativos e restauração aos oprimidos (Lucas 4:16-21; Isaías 61:1-2)."
    },
    {
        pergunta: "Na parábola do bom samaritano, quem demonstrou misericórdia ao homem ferido?",
        alternativas: ["O sacerdote", "O levita", "O samaritano", "O dono da hospedaria"],
        resposta: 2,
        explicacao: "O samaritano interrompeu sua viagem, cuidou do homem ferido e providenciou sua hospedagem (Lucas 10:30-37)."
    },
    {
        pergunta: "Qual das duas irmãs estava sentada aos pés de Jesus ouvindo sua palavra?",
        alternativas: ["Marta", "Maria", "Isabel", "Joana"],
        resposta: 1,
        explicacao: "Maria sentou-se aos pés de Jesus para ouvir sua palavra, enquanto Marta estava ocupada com os preparativos (Lucas 10:38-42)."
    },
    {
        pergunta: "Na parábola do filho pródigo, qual foi a atitude do pai quando o filho retornou?",
        alternativas: [
            "Recusou-se a recebê-lo",
            "Mandou prendê-lo",
            "Correu ao seu encontro e o recebeu com alegria",
            "Exigiu que permanecesse como empregado"
        ],
        resposta: 2,
        explicacao: "O pai teve compaixão, correu ao encontro do filho e celebrou seu retorno (Lucas 15:20-24)."
    },
    {
        pergunta: "Qual era a principal característica do homem rico na parábola do rico e Lázaro?",
        alternativas: [
            "Era um homem que vivia em grande luxo enquanto Lázaro sofria à sua porta",
            "Era um homem que trabalhava para ajudar os pobres",
            "Era um sacerdote que cuidava de Lázaro",
            "Era um viajante que desconhecia a existência de Lázaro"
        ],
        resposta: 0,
        explicacao: "O rico vivia em abundância, enquanto Lázaro permanecia à sua porta em condição de sofrimento (Lucas 16:19-21)."
    },
    {
        pergunta: "Quantos leprosos foram curados por Jesus, dos quais apenas um voltou para agradecer?",
        alternativas: ["Três", "Cinco", "Dez", "Doze"],
        resposta: 2,
        explicacao: "Jesus curou dez leprosos, mas somente um retornou para glorificar a Deus e agradecer (Lucas 17:11-19)."
    },
    {
        pergunta: "A quem Jesus prometeu o paraíso durante a crucificação?",
        alternativas: [
            "A um dos soldados",
            "Ao criminoso que demonstrou fé e pediu que Jesus se lembrasse dele",
            "A José de Arimateia",
            "A um dos sacerdotes"
        ],
        resposta: 1,
        explicacao: "Jesus prometeu ao criminoso arrependido que estaria com ele no paraíso naquele mesmo dia (Lucas 23:39-43)."
    }

];


/* =====================================================
   NÍVEL DIFÍCIL
===================================================== */

const dificil = [

    {
        pergunta: "Qual característica literária distingue o início do Evangelho de Lucas?",
        alternativas: [
            "Uma genealogia que começa em Abraão",
            "Um prólogo que explica a investigação e a organização dos relatos",
            "Uma coleção de cartas apostólicas",
            "Uma descrição da criação do universo"
        ],
        resposta: 1,
        explicacao: "Lucas apresenta um prólogo historiográfico, explicando sua investigação e seu propósito de oferecer um relato ordenado (Lucas 1:1-4)."
    },
    {
        pergunta: "Qual é a importância do cântico de Maria para a compreensão da teologia de Lucas?",
        alternativas: [
            "Destaca a exaltação dos poderosos e a rejeição dos humildes",
            "Apresenta a misericórdia de Deus, que exalta os humildes e questiona as estruturas de orgulho e poder",
            "Ensina que a riqueza é a principal evidência de aprovação divina",
            "Afirma que Deus abandonou as promessas feitas a Israel"
        ],
        resposta: 1,
        explicacao: "O Magnificat celebra a misericórdia divina, a lembrança das promessas a Israel e a reversão das condições dos poderosos e humildes (Lucas 1:46-55)."
    },
    {
        pergunta: "Qual é a importância da genealogia de Jesus em Lucas 3?",
        alternativas: [
            "Apresenta Jesus como descendente exclusivamente de sacerdotes",
            "Relaciona Jesus à história humana desde Adão, ampliando o horizonte de sua identidade",
            "Demonstra que Jesus não tinha ligação com Israel",
            "Apresenta apenas os reis de Judá"
        ],
        resposta: 1,
        explicacao: "A genealogia de Lucas retrocede até Adão, filho de Deus, destacando a dimensão universal da história de Jesus (Lucas 3:23-38)."
    },
    {
        pergunta: "Qual é a importância do episódio de Jesus na sinagoga de Nazaré em Lucas 4?",
        alternativas: [
            "Apresenta um resumo programático de sua missão, marcada por boas-novas e libertação",
            "Anuncia o fim de todas as Escrituras de Israel",
            "Estabelece Nazaré como capital política do Reino",
            "Apresenta Jesus como um governante romano"
        ],
        resposta: 0,
        explicacao: "A leitura de Isaías e a declaração de cumprimento apresentam a missão de Jesus em favor dos pobres, cativos e oprimidos (Lucas 4:16-21)."
    },
    {
        pergunta: "Na parábola do rico insensato, qual é o problema central apresentado por Jesus?",
        alternativas: [
            "O trabalho agrícola",
            "A acumulação de bens sem considerar Deus e a fragilidade da vida",
            "A existência de propriedades familiares",
            "A necessidade de planejamento financeiro"
        ],
        resposta: 1,
        explicacao: "O rico planeja acumular e desfrutar seus bens, mas ignora sua própria mortalidade e sua relação com Deus (Lucas 12:16-21)."
    },
    {
        pergunta: "O que a parábola da ovelha perdida, da moeda perdida e do filho perdido enfatiza em Lucas 15?",
        alternativas: [
            "A indiferença de Deus diante dos pecadores",
            "A alegria divina diante do arrependimento e da recuperação dos perdidos",
            "A superioridade dos ricos sobre os pobres",
            "A impossibilidade de reconciliação"
        ],
        resposta: 1,
        explicacao: "As três parábolas enfatizam a alegria pela recuperação do que estava perdido e pela mudança de vida do pecador (Lucas 15:1-32)."
    },
    {
        pergunta: "Qual é a principal lição da parábola do fariseu e do publicano?",
        alternativas: [
            "A oração deve ser uma demonstração de superioridade",
            "A justificação está relacionada à humildade diante de Deus, e não à autoconfiança orgulhosa",
            "A posição religiosa garante automaticamente a justiça",
            "Os publicanos não podem receber misericórdia"
        ],
        resposta: 1,
        explicacao: "Jesus ensina que o publicano, que reconheceu sua condição e pediu misericórdia, voltou justificado, ao contrário do fariseu orgulhoso (Lucas 18:9-14)."
    },
    {
        pergunta: "Qual é o significado do episódio dos discípulos no caminho de Emaús?",
        alternativas: [
            "Demonstra que a ressurreição era apenas uma metáfora",
            "Mostra Jesus interpretando as Escrituras e sendo reconhecido no partir do pão",
            "Apresenta a rejeição definitiva dos discípulos",
            "Relata a fundação de uma comunidade romana"
        ],
        resposta: 1,
        explicacao: "Jesus explicou aos discípulos o que as Escrituras diziam sobre o Messias e foi reconhecido quando partiu o pão (Lucas 24:13-35)."
    },
    {
        pergunta: "Qual é a relação entre o final do Evangelho de Lucas e o início do livro de Atos?",
        alternativas: [
            "São narrativas sem qualquer ligação temática",
            "Ambos apresentam a continuidade da obra de Jesus, especialmente por meio da promessa do Espírito e da missão das testemunhas",
            "Atos contradiz completamente o Evangelho",
            "Lucas encerra sua narrativa sem mencionar Jerusalém"
        ],
        resposta: 1,
        explicacao: "Lucas termina com a promessa do Espírito e a missão das testemunhas; Atos retoma esses temas e apresenta sua expansão (Lucas 24:46-49; Atos 1:1-8)."
    },
    {
        pergunta: "Qual é a importância da expressão 'hoje' em algumas declarações importantes de Jesus no Evangelho de Lucas?",
        alternativas: [
            "Indica que a salvação e a ação de Deus são apresentadas como realidade que irrompe no presente",
            "Indica que Jesus falava somente sobre acontecimentos antigos",
            "Significa que todas as profecias já haviam sido esquecidas",
            "É uma expressão sem importância narrativa"
        ],
        resposta: 0,
        explicacao: "Lucas utiliza o 'hoje' para destacar a atualidade da salvação, como no anúncio em Nazaré, na casa de Zaqueu e na promessa ao criminoso arrependido (Lucas 4:21; 19:9; 23:43)."
    }

];


/* =====================================================
   CADASTRO DOS QUESTIONÁRIOS
===================================================== */

BIBLOS.cadastrarQuestionario("lucas", "facil", facil);
BIBLOS.cadastrarQuestionario("lucas", "intermediario", intermediario);
BIBLOS.cadastrarQuestionario("lucas", "dificil", dificil);