/* =====================================================
   BIBLOS — JORNADA DO NOVO TESTAMENTO
   LIVRO: TITO

   10 questões por nível
   Fácil | Intermediário | Difícil
===================================================== */

const facil = [

    {
        pergunta: "Quem é identificado como autor da Carta a Tito?",
        alternativas: [
            "Pedro",
            "Paulo",
            "João",
            "Tiago"
        ],
        resposta: 1,
        explicacao: "A saudação inicial identifica Paulo como servo de Deus e apóstolo de Jesus Cristo (Tito 1:1)."
    },

    {
        pergunta: "A quem Paulo dirige sua carta?",
        alternativas: [
            "A Timóteo",
            "A Tito",
            "A Filemom",
            "A Lucas"
        ],
        resposta: 1,
        explicacao: "Paulo dirige a carta a Tito, a quem chama de verdadeiro filho segundo a fé comum (Tito 1:4)."
    },

    {
        pergunta: "Em qual ilha Tito recebeu a missão de organizar as igrejas?",
        alternativas: [
            "Chipre",
            "Creta",
            "Patmos",
            "Rodes"
        ],
        resposta: 1,
        explicacao: "Paulo deixou Tito em Creta para que organizasse o que ainda faltava e estabelecesse presbíteros nas cidades (Tito 1:5)."
    },

    {
        pergunta: "Segundo Tito 1:5, qual era uma das responsabilidades de Tito em Creta?",
        alternativas: [
            "Nomear governadores romanos",
            "Estabelecer presbíteros em cada cidade",
            "Construir um palácio",
            "Organizar um exército"
        ],
        resposta: 1,
        explicacao: "Tito deveria estabelecer presbíteros em cada cidade, conforme as orientações recebidas de Paulo (Tito 1:5)."
    },

    {
        pergunta: "Segundo Tito 2:11, a graça de Deus se manifestou trazendo:",
        alternativas: [
            "Salvação a todos os seres humanos",
            "Riqueza apenas aos líderes",
            "Poder político aos cristãos",
            "Ausência de responsabilidades"
        ],
        resposta: 0,
        explicacao: "Paulo afirma que a graça de Deus se manifestou trazendo salvação a todos os seres humanos (Tito 2:11)."
    },

    {
        pergunta: "Segundo Tito 2:12, a graça nos ensina a viver:",
        alternativas: [
            "De maneira irreverente",
            "Com sensatez, justiça e piedade",
            "Buscando apenas prazeres",
            "Sem responsabilidade moral"
        ],
        resposta: 1,
        explicacao: "A graça educa os cristãos a renunciarem à impiedade e aos desejos mundanos, vivendo com sensatez, justiça e piedade (Tito 2:12)."
    },

    {
        pergunta: "Segundo Tito 3:1, os cristãos devem estar sujeitos a:",
        alternativas: [
            "Autoridades e governantes",
            "Qualquer pessoa que exija obediência injusta",
            "Somente líderes religiosos",
            "Nenhuma autoridade"
        ],
        resposta: 0,
        explicacao: "Paulo orienta os cristãos a se sujeitarem aos governantes e autoridades, estando preparados para toda boa obra (Tito 3:1)."
    },

    {
        pergunta: "Segundo Tito 3:5, Deus nos salvou:",
        alternativas: [
            "Por causa de nossas obras de justiça",
            "Segundo sua misericórdia",
            "Por causa de nossa posição social",
            "Por nossa descendência familiar"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que Deus nos salvou não por obras de justiça praticadas por nós, mas segundo sua misericórdia (Tito 3:5)."
    },

    {
        pergunta: "Qual atitude Paulo recomenda em relação às boas obras?",
        alternativas: [
            "Evitá-las",
            "Dedicarmo-nos à sua prática",
            "Praticá-las somente quando houver recompensa",
            "Reservá-las aos líderes"
        ],
        resposta: 1,
        explicacao: "Paulo enfatiza repetidamente a importância de os cristãos se dedicarem às boas obras (Tito 3:8)."
    },

    {
        pergunta: "Qual orientação Paulo apresenta sobre discussões inúteis?",
        alternativas: [
            "Alimentá-las constantemente",
            "Evitá-las quando são insensatas e sem proveito",
            "Transformá-las em disputas pessoais",
            "Considerá-las mais importantes que a fé"
        ],
        resposta: 1,
        explicacao: "Paulo orienta Tito a evitar controvérsias insensatas, genealogias e discussões sobre a Lei que não produzem proveito (Tito 3:9)."
    }

];


const intermediario = [

    {
        pergunta: "Qual era a finalidade da missão de Tito em Creta?",
        alternativas: [
            "Organizar a comunidade e estabelecer presbíteros nas cidades",
            "Criar uma administração política romana",
            "Construir um templo judaico",
            "Organizar uma escola militar"
        ],
        resposta: 0,
        explicacao: "Paulo deixou Tito em Creta para organizar o que ainda faltava e estabelecer presbíteros nas cidades (Tito 1:5)."
    },

    {
        pergunta: "Qual característica deveria marcar um presbítero, segundo Tito 1:7-8?",
        alternativas: [
            "Arrogância e agressividade",
            "Hospitalidade, domínio próprio e amor ao bem",
            "Riqueza e influência política",
            "Desejo de controlar os outros"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta qualificações relacionadas ao caráter, como hospitalidade, justiça, santidade e domínio próprio (Tito 1:7-8)."
    },

    {
        pergunta: "Qual é a importância de o líder ser apegado à palavra fiel?",
        alternativas: [
            "Para poder ensinar a sã doutrina e corrigir os que se opõem",
            "Para evitar qualquer contato com a comunidade",
            "Para impor opiniões pessoais",
            "Para substituir as Escrituras por tradições humanas"
        ],
        resposta: 0,
        explicacao: "O presbítero deve apegar-se firmemente à palavra fiel, sendo capaz de ensinar a sã doutrina e refutar os contradizentes (Tito 1:9)."
    },

    {
        pergunta: "Qual problema Paulo identifica entre alguns mestres em Creta?",
        alternativas: [
            "Ensinavam coisas que não deveriam, por motivos desonestos",
            "Defendiam a generosidade",
            "Praticavam o serviço comunitário",
            "Incentivavam o estudo das Escrituras"
        ],
        resposta: 0,
        explicacao: "Paulo denuncia pessoas insubordinadas que ensinavam o que não deviam por ganância desonesta (Tito 1:10-11)."
    },

    {
        pergunta: "Qual orientação Paulo oferece aos homens idosos em Tito 2:2?",
        alternativas: [
            "Que sejam sóbrios, respeitáveis, sensatos e firmes na fé, no amor e na perseverança",
            "Que busquem prestígio",
            "Que abandonem a comunidade",
            "Que evitem ensinar pelo exemplo"
        ],
        resposta: 0,
        explicacao: "Paulo apresenta orientações específicas sobre maturidade, equilíbrio e perseverança para os homens idosos (Tito 2:2)."
    },

    {
        pergunta: "Qual era a responsabilidade de Tito em relação aos jovens?",
        alternativas: [
            "Incentivar comportamentos irresponsáveis",
            "Ser exemplo de boas obras e integridade no ensino",
            "Evitar qualquer orientação",
            "Exigir reconhecimento público"
        ],
        resposta: 1,
        explicacao: "Paulo orienta Tito a apresentar-se como exemplo de boas obras, integridade e seriedade no ensino (Tito 2:6-8)."
    },

    {
        pergunta: "O que a graça de Deus ensina os cristãos a aguardarem?",
        alternativas: [
            "A manifestação da glória de Cristo",
            "A conquista de um império",
            "A ausência de qualquer dificuldade",
            "A riqueza material garantida"
        ],
        resposta: 0,
        explicacao: "Paulo ensina que os cristãos aguardam a bendita esperança e a manifestação da glória de Jesus Cristo (Tito 2:13)."
    },

    {
        pergunta: "Segundo Tito 2:14, Cristo se entregou para:",
        alternativas: [
            "Formar um povo exclusivamente político",
            "Redimir e purificar um povo dedicado às boas obras",
            "Eliminar toda responsabilidade humana",
            "Conquistar riquezas materiais"
        ],
        resposta: 1,
        explicacao: "Cristo se entregou para nos redimir de toda iniquidade e purificar para si um povo exclusivamente seu, zeloso de boas obras (Tito 2:14)."
    },

    {
        pergunta: "Qual é a relação entre regeneração e renovação em Tito 3:5?",
        alternativas: [
            "A salvação depende da capacidade humana",
            "Deus salva por sua misericórdia, mediante a regeneração e renovação do Espírito Santo",
            "A renovação é exclusivamente física",
            "A regeneração depende da riqueza"
        ],
        resposta: 1,
        explicacao: "Paulo descreve a salvação como obra da misericórdia divina, relacionada à regeneração e à renovação do Espírito Santo (Tito 3:5)."
    },

    {
        pergunta: "Como Paulo orienta Tito a tratar uma pessoa facciosa após advertências?",
        alternativas: [
            "Ignorar imediatamente qualquer problema",
            "Adverti-la uma primeira e uma segunda vez e, persistindo a divisão, afastar-se dela",
            "Agredi-la publicamente",
            "Permitir que continue causando divisões sem correção"
        ],
        resposta: 1,
        explicacao: "Paulo orienta que a pessoa facciosa seja advertida uma e outra vez e, persistindo, seja evitada (Tito 3:10-11)."
    }

];


const dificil = [

    {
        pergunta: "Qual é a relação entre conhecimento da verdade e piedade em Tito 1:1?",
        alternativas: [
            "O conhecimento é independente da vida moral",
            "O conhecimento da verdade está relacionado à piedade e à esperança da vida eterna",
            "A piedade elimina a necessidade da verdade",
            "A verdade é apresentada apenas como conhecimento filosófico"
        ],
        resposta: 1,
        explicacao: "Paulo relaciona seu apostolado à fé dos eleitos de Deus e ao conhecimento da verdade que conduz à piedade (Tito 1:1-2)."
    },

    {
        pergunta: "Por que a hospitalidade aparece entre as qualificações de um presbítero em Tito 1:8?",
        alternativas: [
            "Porque era uma forma de demonstrar riqueza",
            "Porque expressa abertura, cuidado e responsabilidade no acolhimento de outras pessoas",
            "Porque substitui a necessidade de ensinar",
            "Porque era uma exigência exclusivamente cultural"
        ],
        resposta: 1,
        explicacao: "A hospitalidade integra o perfil moral do líder cristão, juntamente com o amor ao bem, a justiça e o domínio próprio (Tito 1:8)."
    },

    {
        pergunta: "Qual é a importância da sã doutrina em Tito 1:9?",
        alternativas: [
            "Servir apenas como instrumento de autoridade pessoal",
            "Orientar a comunidade na verdade e permitir que o líder instrua e corrija adequadamente",
            "Eliminar a necessidade de testemunho cristão",
            "Substituir o amor pela argumentação"
        ],
        resposta: 1,
        explicacao: "A fidelidade à palavra recebida permite ao presbítero ensinar a sã doutrina e corrigir os que se opõem a ela (Tito 1:9)."
    },

    {
        pergunta: "Qual é o sentido da expressão 'todas as coisas são puras para os puros' em Tito 1:15?",
        alternativas: [
            "Que qualquer comportamento é permitido",
            "Que a pureza interior está relacionada à consciência diante de Deus, enquanto a corrupção interior compromete a percepção moral",
            "Que as pessoas puras não precisam de discernimento",
            "Que a pureza depende exclusivamente de rituais externos"
        ],
        resposta: 1,
        explicacao: "Paulo contrasta a pureza dos que são puros com a corrupção da mente e da consciência daqueles que estão contaminados (Tito 1:15-16)."
    },

    {
        pergunta: "Qual é a importância das orientações específicas para diferentes grupos em Tito 2?",
        alternativas: [
            "Criar comunidades separadas sem valores comuns",
            "Aplicar os princípios da sã doutrina às diferentes responsabilidades e etapas da vida",
            "Estabelecer superioridade de um grupo sobre outro",
            "Eliminar a responsabilidade dos líderes"
        ],
        resposta: 1,
        explicacao: "Paulo aplica a sã doutrina a homens idosos, mulheres idosas, mulheres jovens, jovens e servos, relacionando a fé à vida cotidiana (Tito 2:1-10)."
    },

    {
        pergunta: "Como Tito 2:11-12 apresenta a graça de Deus?",
        alternativas: [
            "Como permissão para viver sem transformação",
            "Como manifestação salvadora que também educa e transforma o comportamento humano",
            "Como recompensa por boas obras anteriores",
            "Como uma ideia sem consequências práticas"
        ],
        resposta: 1,
        explicacao: "A graça não apenas traz salvação, mas também educa os cristãos a renunciarem à impiedade e viverem de maneira sensata, justa e piedosa (Tito 2:11-12)."
    },

    {
        pergunta: "Qual é a relação entre a redenção realizada por Cristo e as boas obras em Tito 2:14?",
        alternativas: [
            "As boas obras compram a redenção",
            "A redenção produz um povo purificado e zeloso de boas obras",
            "A redenção elimina a necessidade de transformação",
            "As boas obras são independentes da obra de Cristo"
        ],
        resposta: 1,
        explicacao: "Cristo se entregou para redimir e purificar um povo que lhe pertence e que se dedica às boas obras (Tito 2:14)."
    },

    {
        pergunta: "Qual é a importância do batismo e da renovação do Espírito na linguagem de Tito 3:5?",
        alternativas: [
            "O texto ensina que a salvação é conquistada por rituais humanos",
            "O texto apresenta a salvação como obra misericordiosa de Deus, associada à regeneração e à renovação do Espírito",
            "A renovação é apenas uma mudança social",
            "A salvação depende da posição religiosa"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza a linguagem do lavar regenerador e renovador do Espírito Santo para descrever a obra salvadora de Deus, não como mérito humano (Tito 3:5-6)."
    },

    {
        pergunta: "Qual é a relação entre justificação pela graça e esperança da vida eterna em Tito 3:7?",
        alternativas: [
            "A vida eterna é apresentada como resultado de mérito econômico",
            "A justificação pela graça conduz à condição de herdeiros segundo a esperança da vida eterna",
            "A graça elimina qualquer esperança futura",
            "A esperança depende exclusivamente das boas obras"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que, justificados pela graça, os cristãos se tornam herdeiros segundo a esperança da vida eterna (Tito 3:7)."
    },

    {
        pergunta: "Por que Paulo insiste que os cristãos se dediquem às boas obras em Tito 3:8?",
        alternativas: [
            "Porque as boas obras substituem a fé",
            "Porque as boas obras são proveitosas e expressam concretamente a vida cristã",
            "Porque somente os líderes devem praticá-las",
            "Porque garantem reconhecimento social"
        ],
        resposta: 1,
        explicacao: "Paulo destaca que os que creem em Deus devem se empenhar na prática das boas obras, pois elas são boas e úteis aos seres humanos (Tito 3:8)."
    }

];


BIBLOS.cadastrarQuestionario("tito", "facil", facil);
BIBLOS.cadastrarQuestionario("tito", "intermediario", intermediario);
BIBLOS.cadastrarQuestionario("tito", "dificil", dificil);