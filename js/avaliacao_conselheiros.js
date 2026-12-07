/* ==========================================================
   AVALIAÇÃO DE HABILITAÇÃO DE CONSELHEIROS
   EMBAIXADORES DO REI

   Banco: 120 questões
   6 módulos
   20 questões por módulo
   Sorteio: 5 questões por módulo
   Total aplicado: 30 questões
   Aprovação: 70% (21 acertos)
   ========================================================== */


/* ==========================================================
   1. CONFIGURAÇÕES
   ========================================================== */

const TOTAL_QUESTOES = 30;
const QUESTOES_POR_MODULO = 5;
const NOTA_APROVACAO = 70;


/* ==========================================================
   2. CADASTRO DOS CONSELHEIROS
   ========================================================== */

const conselheiros = [
    "Helson Melo",
    "Moisés",
    "Paulo Leão",
    "Annes Paulo",
    "Visitante"
];


/* ==========================================================
   3. BANCO DE QUESTÕES
   ========================================================== */

const bancoQuestoes = [

    /* ======================================================
       MÓDULO 01 - IDENTIDADE E HISTÓRIA
       ====================================================== */

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual é a finalidade fundamental dos Embaixadores do Rei?",

        alternativas: [
            "Organizar competições esportivas entre adolescentes.",
            "Formar meninos e adolescentes cristãos com identidade missionária e compromisso com Cristo.",
            "Preparar exclusivamente líderes para atividades recreativas.",
            "Substituir as organizações de jovens das igrejas."
        ],

        correta: 1
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Em qual país surgiu o movimento Embaixadores do Rei?",

        alternativas: [
            "Brasil.",
            "Inglaterra.",
            "Estados Unidos.",
            "Alemanha."
        ],

        correta: 2
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual passagem bíblica está diretamente relacionada à divisa dos Embaixadores do Rei?",

        alternativas: [
            "Salmos 23:1.",
            "João 3:16.",
            "Mateus 5:14.",
            "2 Coríntios 5:20."
        ],

        correta: 3
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "O que significa a palavra embaixador no contexto cristão?",

        alternativas: [
            "Representante que transmite a mensagem de seu reino.",
            "Pessoa responsável por organizar eventos.",
            "Atleta que representa sua equipe.",
            "Pessoa que exerce autoridade política."
        ],

        correta: 0
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual deve ser a principal referência da identidade de um Embaixador do Rei?",

        alternativas: [
            "A popularidade entre os colegas.",
            "O desempenho nas competições.",
            "Jesus Cristo e sua missão.",
            "A quantidade de atividades realizadas."
        ],

        correta: 2
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual é a importância de conhecer a história dos Embaixadores do Rei?",

        alternativas: [
            "Apenas cumprir uma exigência de avaliação.",
            "Compreender a origem, a identidade e os propósitos da organização.",
            "Reproduzir todas as práticas antigas sem reflexão.",
            "Conhecer somente os nomes de seus fundadores."
        ],

        correta: 1
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "O que deve acontecer quando uma organização deseja modernizar seus métodos?",

        alternativas: [
            "Abandonar seus princípios históricos.",
            "Eliminar suas características tradicionais.",
            "Substituir a Bíblia por novas tendências.",
            "Adaptar os métodos sem abandonar sua identidade e seus princípios."
        ],

        correta: 3
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual é o significado central da divisa dos Embaixadores do Rei?",

        alternativas: [
            "Representar Cristo e anunciar sua mensagem.",
            "Conquistar reconhecimento social.",
            "Desenvolver habilidades esportivas.",
            "Demonstrar superioridade sobre outras organizações."
        ],

        correta: 0
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "A organização Embaixadores do Rei está historicamente ligada a qual tradição denominacional?",

        alternativas: [
            "Metodista.",
            "Presbiteriana.",
            "Batista.",
            "Luterana."
        ],

        correta: 2
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual atitude demonstra respeito pela identidade histórica dos Embaixadores do Rei?",

        alternativas: [
            "Ignorar os símbolos da organização.",
            "Conhecer sua história e transmitir seus princípios às novas gerações.",
            "Transformar a organização em um clube recreativo.",
            "Retirar a dimensão missionária das atividades."
        ],

        correta: 1
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Na insígnia dos Embaixadores do Rei, o escudo está associado principalmente a qual significado?",

        alternativas: [
            "A competição.",
            "A autoridade política.",
            "A riqueza material.",
            "A fé e a identidade cristã."
        ],

        correta: 3
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "A coroa da insígnia está relacionada a quais princípios?",

        alternativas: [
            "Bíblia, oração, missões, mordomia e Serviço Real.",
            "Esportes, lazer e competições.",
            "Disciplina militar e autoridade.",
            "Popularidade e reconhecimento."
        ],

        correta: 0
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "O louro presente na insígnia representa simbolicamente:",

        alternativas: [
            "A riqueza da organização.",
            "A autoridade do conselheiro.",
            "A vitória.",
            "A quantidade de participantes."
        ],

        correta: 2
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual deve ser a relação do Embaixador do Rei com a igreja local?",

        alternativas: [
            "Manter atividades independentes da igreja.",
            "Participar da vida da igreja e colaborar com sua missão.",
            "Frequentar somente os encontros da embaixada.",
            "Substituir as demais organizações da igreja."
        ],

        correta: 1
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "O que representa a faixa com as letras E.R. na insígnia?",

        alternativas: [
            "A identificação de uma equipe esportiva.",
            "A hierarquia dos participantes.",
            "A identificação de uma instituição militar.",
            "O trabalhador que fala de Cristo."
        ],

        correta: 3
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual é uma das responsabilidades históricas da organização?",

        alternativas: [
            "Contribuir para a formação cristã e missionária de meninos e adolescentes.",
            "Promover exclusivamente atividades recreativas.",
            "Formar atletas profissionais.",
            "Organizar campanhas políticas."
        ],

        correta: 0
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Conhecer os símbolos da organização deve conduzir o Embaixador a:",

        alternativas: [
            "Memorizar apenas suas cores.",
            "Utilizar os símbolos como decoração.",
            "Compreender seus significados e praticar os princípios que representam.",
            "Considerar os símbolos mais importantes que a Bíblia."
        ],

        correta: 2
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual deve ser o principal legado transmitido às novas gerações de Embaixadores?",

        alternativas: [
            "Apenas as atividades tradicionais.",
            "A fidelidade a Cristo, à Palavra e à missão.",
            "A preferência por competições.",
            "A manutenção de costumes sem compreender seus propósitos."
        ],

        correta: 1
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Um conselheiro percebe que os meninos conhecem a insígnia, mas desconhecem seu significado. O que deve fazer?",

        alternativas: [
            "Retirar a insígnia das atividades.",
            "Ignorar o assunto.",
            "Aplicar somente uma prova de memorização.",
            "Ensinar o significado dos símbolos e relacioná-los à vida cristã."
        ],

        correta: 3
    },

    {
        modulo: 1,
        titulo: "Identidade e História",

        pergunta: "Qual deve ser a atitude diante dos desafios atuais da organização?",

        alternativas: [
            "Buscar soluções coerentes com sua identidade e missão.",
            "Abandonar todos os princípios históricos.",
            "Priorizar a popularidade.",
            "Eliminar a formação bíblica."
        ],

        correta: 0
    },


    /* ======================================================
       MÓDULO 02 - FUNDAMENTOS BÍBLICOS E MISSIONÁRIOS
       ====================================================== */

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é a principal fonte de orientação para a fé e a prática cristã?",

        alternativas: [
            "A opinião da maioria.",
            "As tradições culturais.",
            "A Bíblia.",
            "As tendências sociais."
        ],

        correta: 2
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual passagem bíblica apresenta a Grande Comissão?",

        alternativas: [
            "Mateus 28:19-20.",
            "Salmos 91:1.",
            "Provérbios 3:5.",
            "João 11:35."
        ],

        correta: 0
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é a relação entre a vida cristã e a missão?",

        alternativas: [
            "A missão é responsabilidade exclusiva dos pastores.",
            "A missão acontece somente em outros países.",
            "A missão é uma atividade eventual.",
            "O cristão é chamado a testemunhar de Cristo em sua vida e onde estiver."
        ],

        correta: 3
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é a importância da oração na formação do Embaixador do Rei?",

        alternativas: [
            "Substituir o estudo bíblico.",
            "Desenvolver comunhão e dependência de Deus.",
            "Garantir que todos os desejos pessoais sejam atendidos.",
            "Ser utilizada somente nas reuniões."
        ],

        correta: 1
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "O que significa mordomia cristã?",

        alternativas: [
            "Acumular bens materiais.",
            "Controlar os recursos dos outros.",
            "Administrar com responsabilidade aquilo que Deus nos confia.",
            "Utilizar os recursos somente para benefício pessoal."
        ],

        correta: 2
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é o papel do estudo da Bíblia na formação cristã?",

        alternativas: [
            "Orientar a fé, o caráter e a prática da vida cristã.",
            "Servir somente para responder provas.",
            "Substituir a convivência na igreja.",
            "Ser realizado apenas pelos conselheiros."
        ],

        correta: 0
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Romanos 10:14-15 destaca especialmente a importância de:",

        alternativas: [
            "Organizar eventos religiosos.",
            "Conhecer a história das igrejas.",
            "Desenvolver habilidades esportivas.",
            "Anunciar o evangelho para que as pessoas possam ouvir e crer."
        ],

        correta: 3
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "O que caracteriza um verdadeiro testemunho cristão?",

        alternativas: [
            "Falar de religião sem praticar seus ensinamentos.",
            "Demonstrar coerência entre fé, palavras e atitudes.",
            "Impor suas opiniões aos outros.",
            "Buscar reconhecimento pessoal."
        ],

        correta: 1
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual foi a importância histórica de William Carey para o movimento missionário moderno?",

        alternativas: [
            "Fundar a organização Embaixadores do Rei.",
            "Criar os primeiros postos brasileiros.",
            "Contribuir para o desenvolvimento do movimento missionário protestante moderno, especialmente em sua atuação na Índia.",
            "Organizar a primeira igreja batista brasileira."
        ],

        correta: 2
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual deve ser a atitude de um conselheiro diante da tarefa missionária?",

        alternativas: [
            "Despertar, ensinar e incentivar o compromisso com a missão de Deus.",
            "Deixar o assunto exclusivamente para os pastores.",
            "Tratar missões como um tema secundário.",
            "Falar de missões somente em datas comemorativas."
        ],

        correta: 0
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é a relação entre mordomia e responsabilidade missionária?",

        alternativas: [
            "Não existe relação entre elas.",
            "A mordomia trata somente de dinheiro.",
            "A mordomia impede o envolvimento missionário.",
            "Os recursos, dons e oportunidades devem ser administrados para a glória de Deus."
        ],

        correta: 3
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "O que significa desenvolver uma mentalidade missionária?",

        alternativas: [
            "Pensar somente em viagens internacionais.",
            "Reconhecer a responsabilidade de participar da missão de Deus em diferentes contextos.",
            "Limitar a missão aos cultos.",
            "Aguardar que outras pessoas realizem o trabalho."
        ],

        correta: 1
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é a relação entre oração e missões?",

        alternativas: [
            "A oração substitui a ação missionária.",
            "A oração é necessária somente antes das viagens.",
            "A oração sustenta espiritualmente a obra missionária.",
            "A oração deve ser realizada apenas pelos líderes."
        ],

        correta: 2
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é o propósito do Serviço Real?",

        alternativas: [
            "Expressar o amor cristão por meio do serviço ao próximo.",
            "Conquistar reconhecimento público.",
            "Substituir a evangelização.",
            "Organizar competições entre embaixadas."
        ],

        correta: 0
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Um Embaixador deseja falar de Cristo, mas tem vergonha. Qual orientação é mais adequada?",

        alternativas: [
            "Obrigá-lo a falar imediatamente diante de todos.",
            "Dizer que evangelização não é responsabilidade dele.",
            "Evitar o assunto para não constrangê-lo.",
            "Prepará-lo com ensino bíblico, exemplos e oportunidades graduais de testemunho."
        ],

        correta: 3
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é a função da igreja na formação missionária?",

        alternativas: [
            "Apenas oferecer espaço para reuniões.",
            "Ensinar, apoiar, discipular e envolver seus membros na missão.",
            "Delegar toda a responsabilidade aos conselheiros.",
            "Realizar somente campanhas financeiras."
        ],

        correta: 1
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "O que significa viver a fé cristã de maneira prática?",

        alternativas: [
            "Conhecer versículos sem aplicá-los.",
            "Participar somente das solenidades.",
            "Demonstrar os princípios bíblicos nas decisões e relacionamentos.",
            "Falar de Cristo somente dentro da igreja."
        ],

        correta: 2
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Por que a formação missionária deve começar ainda na infância e adolescência?",

        alternativas: [
            "Porque valores, fé e compromisso podem ser desenvolvidos desde cedo.",
            "Porque todos precisam ser missionários profissionais.",
            "Porque os adultos não precisam de formação.",
            "Porque as crianças devem assumir responsabilidades de adultos."
        ],

        correta: 0
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual é a atitude correta diante de pessoas de diferentes culturas durante uma ação missionária?",

        alternativas: [
            "Desconsiderar seus costumes.",
            "Impor hábitos pessoais.",
            "Evitar qualquer aproximação.",
            "Agir com respeito, amor e fidelidade à mensagem bíblica."
        ],

        correta: 3
    },

    {
        modulo: 2,
        titulo: "Fundamentos Bíblicos e Missionários",

        pergunta: "Qual deve ser o resultado esperado da formação bíblica e missionária?",

        alternativas: [
            "Apenas aumentar o conhecimento teórico.",
            "Formar cristãos comprometidos com Cristo e sua missão.",
            "Preparar exclusivamente dirigentes.",
            "Criar participantes interessados somente em atividades."
        ],

        correta: 1
    },


    /* ======================================================
       MÓDULO 03 - O CONSELHEIRO E SUA MISSÃO
       ====================================================== */

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual é a principal responsabilidade do conselheiro?",

        alternativas: [
            "Organizar exclusivamente eventos.",
            "Controlar todas as decisões dos meninos.",
            "Orientar e contribuir para a formação cristã, moral e missionária dos Embaixadores.",
            "Substituir a liderança pastoral."
        ],

        correta: 2
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual passagem bíblica apresenta o princípio de transmitir o ensino a pessoas fiéis que possam ensinar outras?",

        alternativas: [
            "2 Timóteo 2:2.",
            "Salmos 1:1.",
            "Gênesis 1:1.",
            "João 14:6."
        ],

        correta: 0
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "O que significa ser exemplo para os Embaixadores?",

        alternativas: [
            "Exigir comportamentos que ele próprio não pratica.",
            "Demonstrar autoridade por meio do medo.",
            "Evitar compartilhar experiências pessoais.",
            "Viver de maneira coerente com os princípios que ensina."
        ],

        correta: 3
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Um conselheiro percebe que um Embaixador está desanimado e afastado das atividades. Qual deve ser sua primeira atitude?",

        alternativas: [
            "Retirá-lo definitivamente da organização.",
            "Conversar, ouvir e procurar compreender a situação.",
            "Expor o problema diante dos colegas.",
            "Ignorar o comportamento."
        ],

        correta: 1
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual deve ser a postura do conselheiro diante de um erro cometido por um Embaixador?",

        alternativas: [
            "Humilhá-lo publicamente.",
            "Ignorar todas as consequências.",
            "Orientar com firmeza, respeito e propósito educativo.",
            "Afastá-lo imediatamente de todas as atividades."
        ],

        correta: 2
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual é a importância do planejamento no trabalho do conselheiro?",

        alternativas: [
            "Organizar as ações de acordo com os objetivos formativos.",
            "Eliminar a espontaneidade de todas as reuniões.",
            "Impedir sugestões dos participantes.",
            "Priorizar somente atividades recreativas."
        ],

        correta: 0
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Como o conselheiro deve agir diante de uma situação que ultrapassa sua capacidade de orientação?",

        alternativas: [
            "Resolver tudo sozinho.",
            "Ignorar a situação.",
            "Compartilhar o caso com todos os participantes.",
            "Buscar apoio da liderança pastoral e dos responsáveis apropriados."
        ],

        correta: 3
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual é a importância do relacionamento entre conselheiro e Embaixador?",

        alternativas: [
            "Estabelecer dependência pessoal.",
            "Criar confiança, respeito e oportunidades de orientação.",
            "Garantir obediência sem questionamentos.",
            "Substituir a relação familiar."
        ],

        correta: 1
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Um conselheiro deseja preparar futuros líderes. Qual atitude é mais adequada?",

        alternativas: [
            "Centralizar todas as tarefas.",
            "Evitar delegar responsabilidades.",
            "Ensinar, acompanhar e oferecer oportunidades progressivas de liderança.",
            "Escolher somente os participantes mais antigos."
        ],

        correta: 2
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual é a importância de conhecer a realidade dos Embaixadores?",

        alternativas: [
            "Permite orientar considerando suas necessidades, idades e contextos.",
            "Permite estabelecer comparações entre famílias.",
            "Ajuda a selecionar somente os melhores participantes.",
            "Substitui o planejamento."
        ],

        correta: 0
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual deve ser a atitude do conselheiro diante de informações pessoais confiadas por um Embaixador?",

        alternativas: [
            "Divulgá-las para a liderança informal.",
            "Utilizá-las como exemplo público.",
            "Ignorar a confiança recebida.",
            "Tratar a informação com responsabilidade e buscar ajuda adequada quando necessário, especialmente diante de riscos à segurança."
        ],

        correta: 3
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "O que caracteriza uma liderança cristã saudável?",

        alternativas: [
            "Autoritarismo e imposição.",
            "Serviço, responsabilidade, humildade e compromisso com Cristo.",
            "Busca de reconhecimento pessoal.",
            "Controle absoluto das atividades."
        ],

        correta: 1
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual é o papel do conselheiro na integração entre família e igreja?",

        alternativas: [
            "Substituir os pais na educação dos filhos.",
            "Evitar contato com os responsáveis.",
            "Manter diálogo respeitoso e cooperar com a igreja e as famílias.",
            "Assumir todas as decisões familiares."
        ],

        correta: 2
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Por que o conselheiro precisa continuar estudando e se aperfeiçoando?",

        alternativas: [
            "Para desenvolver conhecimentos e melhorar sua capacidade de orientar.",
            "Para demonstrar superioridade.",
            "Para evitar compartilhar responsabilidades.",
            "Para substituir a experiência prática."
        ],

        correta: 0
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Um conselheiro percebe que suas reuniões estão se tornando apenas recreativas. O que deve fazer?",

        alternativas: [
            "Eliminar toda atividade recreativa.",
            "Encerrar a embaixada.",
            "Manter tudo como está.",
            "Reorganizar o planejamento, recuperando os objetivos bíblicos e missionários."
        ],

        correta: 3
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual deve ser a atitude do conselheiro diante de diferenças entre os participantes?",

        alternativas: [
            "Favorecer os mais próximos.",
            "Agir com justiça, respeito e cuidado com todos.",
            "Evitar a participação dos mais tímidos.",
            "Separar os participantes por popularidade."
        ],

        correta: 1
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual é a relação entre disciplina e formação cristã?",

        alternativas: [
            "Disciplina significa punição constante.",
            "Disciplina elimina a liberdade.",
            "Disciplina envolve orientação, responsabilidade e desenvolvimento de hábitos saudáveis.",
            "Disciplina é responsabilidade exclusiva dos pais."
        ],

        correta: 2
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Um Embaixador apresenta dificuldades para acompanhar as atividades. Qual deve ser a postura do conselheiro?",

        alternativas: [
            "Identificar as dificuldades e oferecer acompanhamento adequado.",
            "Excluí-lo imediatamente.",
            "Compará-lo com os outros.",
            "Ignorar suas necessidades."
        ],

        correta: 0
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual deve ser a relação do conselheiro com a liderança da igreja?",

        alternativas: [
            "Trabalhar sem prestar contas.",
            "Manter independência total.",
            "Procurar a liderança somente em emergências.",
            "Atuar em cooperação, diálogo e alinhamento com a igreja."
        ],

        correta: 3
    },

    {
        modulo: 3,
        titulo: "O Conselheiro e sua Missão",

        pergunta: "Qual é o principal resultado esperado do trabalho de um conselheiro?",

        alternativas: [
            "Aumentar o número de eventos.",
            "Contribuir para a formação de discípulos de Cristo comprometidos com a missão.",
            "Conquistar reconhecimento pessoal.",
            "Organizar a maior embaixada da região."
        ],

        correta: 1
    },


    /* ======================================================
       MÓDULO 04 - DESENVOLVIMENTO DOS EMBAIXADORES
       ====================================================== */

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Quais são os quatro postos atualmente adotados na estrutura dos Embaixadores do Rei trabalhada na formação?",

        alternativas: [
            "Iniciante, Intermediário, Avançado e Mestre.",
            "Escudeiro, Soldado, Capitão e General.",
            "Escudeiro, Arauto, Sênior e Emérito.",
            "Aprendiz, Monitor, Conselheiro e Diretor."
        ],

        correta: 2
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual deve ser o princípio orientador do desenvolvimento dos postos?",

        alternativas: [
            "Formação progressiva, considerando conhecimentos, maturidade e compromisso cristão.",
            "Competição entre os participantes.",
            "Apenas a idade cronológica.",
            "Conquista de títulos sem aprendizagem."
        ],

        correta: 0
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual é a função pedagógica dos postos?",

        alternativas: [
            "Criar diferenças de valor entre os meninos.",
            "Estabelecer privilégios permanentes.",
            "Organizar competições internas.",
            "Orientar etapas de aprendizagem e desenvolvimento."
        ],

        correta: 3
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "O conselheiro percebe que um Embaixador deseja avançar de posto sem dominar os conhecimentos anteriores. O que deve fazer?",

        alternativas: [
            "Aprovar para evitar desmotivação.",
            "Orientar a completar a aprendizagem necessária antes de avançar.",
            "Ignorar o processo dos postos.",
            "Impedir definitivamente seu desenvolvimento."
        ],

        correta: 1
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Por que o acompanhamento individual é importante?",

        alternativas: [
            "Para estabelecer competição.",
            "Para diminuir a participação coletiva.",
            "Para reconhecer necessidades e acompanhar o desenvolvimento de cada Embaixador.",
            "Para evitar atividades em grupo."
        ],

        correta: 2
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual deve ser a relação entre conhecimento bíblico e prática cristã?",

        alternativas: [
            "O conhecimento deve produzir aplicação na vida cotidiana.",
            "O conhecimento dispensa a prática.",
            "A prática dispensa a Bíblia.",
            "São dimensões sem relação."
        ],

        correta: 0
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual atitude favorece o desenvolvimento da responsabilidade?",

        alternativas: [
            "Fazer todas as tarefas pelos participantes.",
            "Evitar atribuir responsabilidades.",
            "Cobrar resultados sem ensinar.",
            "Oferecer tarefas adequadas à idade e acompanhar sua realização."
        ],

        correta: 3
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Como o conselheiro deve lidar com as diferenças de aprendizagem entre os meninos?",

        alternativas: [
            "Exigir o mesmo ritmo de todos.",
            "Respeitar os ritmos individuais e oferecer apoio adequado.",
            "Afastar os que apresentam dificuldades.",
            "Comparar publicamente os resultados."
        ],

        correta: 1
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual é o propósito do incentivo à liderança entre os Embaixadores?",

        alternativas: [
            "Criar competição por autoridade.",
            "Substituir o conselheiro.",
            "Desenvolver responsabilidade, iniciativa e capacidade de servir.",
            "Conceder privilégios aos mais antigos."
        ],

        correta: 2
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Um participante tem excelente desempenho nas atividades, mas demonstra desrespeito aos colegas. Como o conselheiro deve agir?",

        alternativas: [
            "Trabalhar também seu caráter, relacionamento e responsabilidade cristã.",
            "Ignorar o comportamento porque ele tem bom desempenho.",
            "Premiá-lo por suas habilidades.",
            "Retirá-lo de todas as atividades sem orientação."
        ],

        correta: 0
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "O que caracteriza uma avaliação saudável do desenvolvimento de um Embaixador?",

        alternativas: [
            "Comparar todos os participantes.",
            "Avaliar somente a participação esportiva.",
            "Considerar apenas a idade.",
            "Observar aprendizagem, atitudes, participação e aplicação dos conhecimentos."
        ],

        correta: 3
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual deve ser a finalidade do ensino dos ideais dos Embaixadores do Rei?",

        alternativas: [
            "Memorização sem aplicação.",
            "Conhecimento e prática dos princípios na vida cristã.",
            "Exigência de respostas padronizadas.",
            "Preparação exclusiva para avaliações."
        ],

        correta: 1
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual é o papel da reflexão depois de uma atividade?",

        alternativas: [
            "Prolongar desnecessariamente a reunião.",
            "Substituir o planejamento.",
            "Ajudar o participante a compreender o que aprendeu e como aplicar.",
            "Avaliar somente quem teve melhor desempenho."
        ],

        correta: 2
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual atitude demonstra valorização do crescimento espiritual?",

        alternativas: [
            "Incentivar oração, leitura bíblica, comunhão e serviço.",
            "Priorizar somente os resultados externos.",
            "Evitar conversas sobre fé.",
            "Limitar o desenvolvimento espiritual às solenidades."
        ],

        correta: 0
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Um Embaixador demonstra interesse em servir, mas ainda não tem experiência. O que fazer?",

        alternativas: [
            "Impedir sua participação.",
            "Entregar responsabilidades sem orientação.",
            "Esperar que ele aprenda sozinho.",
            "Oferecer oportunidades adequadas e acompanhá-lo durante o serviço."
        ],

        correta: 3
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Por que a formação deve considerar as diferentes fases de desenvolvimento?",

        alternativas: [
            "Para separar definitivamente os participantes.",
            "Porque necessidades e capacidades variam conforme a idade e a maturidade.",
            "Para reduzir a participação dos mais novos.",
            "Para eliminar atividades coletivas."
        ],

        correta: 1
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual é a finalidade do reconhecimento das conquistas de aprendizagem?",

        alternativas: [
            "Estabelecer superioridade.",
            "Criar privilégios.",
            "Valorizar o esforço e incentivar a continuidade do desenvolvimento.",
            "Substituir a formação espiritual."
        ],

        correta: 2
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual deve ser a atitude diante de um Embaixador que apresenta dificuldades persistentes?",

        alternativas: [
            "Investigar as necessidades, adaptar o acompanhamento e incentivar sua continuidade.",
            "Desconsiderar suas dificuldades.",
            "Compará-lo com os melhores.",
            "Impedir sua participação."
        ],

        correta: 0
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual é a relação entre formação e discipulado?",

        alternativas: [
            "São atividades sem relação.",
            "Discipulado acontece somente nos cultos.",
            "Formação é exclusivamente técnica.",
            "A formação deve ajudar o participante a crescer como discípulo de Cristo."
        ],

        correta: 3
    },

    {
        modulo: 4,
        titulo: "Desenvolvimento dos Embaixadores",

        pergunta: "Qual é o objetivo maior do desenvolvimento dos Embaixadores?",

        alternativas: [
            "Conquistar o maior número de certificados.",
            "Formar vidas comprometidas com Cristo, a igreja e a missão.",
            "Desenvolver somente habilidades práticas.",
            "Preparar exclusivamente futuros conselheiros."
        ],

        correta: 1
    },


    /* ======================================================
       MÓDULO 05 - ORGANIZAÇÃO E FUNCIONAMENTO DA EMBAIXADA
       ====================================================== */

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "O que é uma embaixada no contexto da organização?",

        alternativas: [
            "Um grupo esportivo independente.",
            "Uma associação sem vínculo com a igreja.",
            "Um grupo organizado de Embaixadores do Rei vinculado à igreja local.",
            "Uma instituição que substitui a igreja."
        ],

        correta: 2
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual deve ser o primeiro passo para organizar uma embaixada?",

        alternativas: [
            "Buscar alinhamento com a liderança da igreja e estabelecer objetivos.",
            "Comprar materiais recreativos.",
            "Organizar uma competição.",
            "Definir uniformes antes de qualquer planejamento."
        ],

        correta: 0
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual é a importância de um calendário de atividades?",

        alternativas: [
            "Impedir mudanças necessárias.",
            "Eliminar a participação dos Embaixadores.",
            "Organizar somente eventos externos.",
            "Planejar as atividades e manter continuidade na formação."
        ],

        correta: 3
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Uma reunião bem organizada deve apresentar:",

        alternativas: [
            "Somente brincadeiras.",
            "Objetivos, atividades coerentes, participação e encerramento adequado.",
            "Apenas avisos administrativos.",
            "Atividades sem planejamento."
        ],

        correta: 1
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual é a função da liderança dos Embaixadores dentro da embaixada?",

        alternativas: [
            "Substituir todas as funções do conselheiro.",
            "Exercer autoridade sem prestar contas.",
            "Contribuir para a organização e desenvolver responsabilidade e serviço.",
            "Controlar os demais participantes."
        ],

        correta: 2
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Por que é importante manter registros das atividades?",

        alternativas: [
            "Acompanhar a participação, o planejamento e o desenvolvimento da embaixada.",
            "Criar burocracia sem finalidade.",
            "Substituir o relacionamento pessoal.",
            "Controlar exclusivamente os horários."
        ],

        correta: 0
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual deve ser a relação entre a embaixada e a igreja local?",

        alternativas: [
            "Independência absoluta.",
            "Competição por participantes.",
            "Participação somente em datas especiais.",
            "Integração, cooperação e compromisso com a missão da igreja."
        ],

        correta: 3
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "O que deve orientar a escolha das atividades da embaixada?",

        alternativas: [
            "A preferência pessoal do conselheiro.",
            "Os objetivos formativos e as necessidades dos participantes.",
            "A popularidade das atividades.",
            "A quantidade de prêmios disponíveis."
        ],

        correta: 1
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual é a importância da solenidade na vida da embaixada?",

        alternativas: [
            "Substituir a formação bíblica.",
            "Servir somente como apresentação pública.",
            "Valorizar compromissos, conquistas e identidade cristã.",
            "Promover competição entre participantes."
        ],

        correta: 2
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "O conselheiro percebe baixa frequência nas reuniões. Qual é a atitude mais adequada?",

        alternativas: [
            "Conversar com os participantes e famílias, identificar causas e revisar o planejamento.",
            "Culpar os participantes.",
            "Cancelar as reuniões.",
            "Aumentar as exigências sem investigar o problema."
        ],

        correta: 0
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual deve ser a finalidade das atividades recreativas?",

        alternativas: [
            "Substituir o ensino bíblico.",
            "Ser o principal objetivo da organização.",
            "Ocupar todo o tempo das reuniões.",
            "Contribuir para a integração e aprendizagem, sem substituir a missão formativa."
        ],

        correta: 3
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual é a importância da comunicação com as famílias?",

        alternativas: [
            "Transferir toda a responsabilidade para elas.",
            "Fortalecer a parceria e manter os responsáveis informados.",
            "Evitar questionamentos.",
            "Substituir a comunicação com a igreja."
        ],

        correta: 1
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Uma atividade externa está sendo planejada. O que deve ser providenciado?",

        alternativas: [
            "Apenas escolher o local.",
            "Somente informar o horário.",
            "Planejamento, autorização dos responsáveis, supervisão e medidas de segurança.",
            "Deixar os participantes decidirem tudo sozinhos."
        ],

        correta: 2
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual é a importância de distribuir responsabilidades?",

        alternativas: [
            "Desenvolver participação, cooperação e liderança.",
            "Eliminar o papel do conselheiro.",
            "Criar competição por tarefas.",
            "Evitar o planejamento coletivo."
        ],

        correta: 0
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "O que deve ser feito quando uma atividade planejada não apresenta os resultados esperados?",

        alternativas: [
            "Repeti-la indefinidamente.",
            "Culpar os participantes.",
            "Abandonar o planejamento.",
            "Avaliar os resultados e fazer os ajustes necessários."
        ],

        correta: 3
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual deve ser a atitude do conselheiro diante de conflitos internos?",

        alternativas: [
            "Favorecer os mais antigos.",
            "Ouvir os envolvidos e orientar a resolução respeitosa.",
            "Expor os conflitos publicamente.",
            "Ignorar o problema."
        ],

        correta: 1
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Por que a continuidade das atividades é importante?",

        alternativas: [
            "Para manter a rotina sem objetivos.",
            "Para evitar mudanças.",
            "Para garantir um processo de formação consistente e progressivo.",
            "Para aumentar somente o número de reuniões."
        ],

        correta: 2
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual é o papel do conselheiro na preparação de uma solenidade?",

        alternativas: [
            "Planejar, orientar e garantir que a solenidade preserve seu significado formativo.",
            "Deixar toda a organização para os meninos.",
            "Priorizar apenas a decoração.",
            "Transformar a solenidade em competição."
        ],

        correta: 0
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual deve ser o critério para avaliar o funcionamento da embaixada?",

        alternativas: [
            "Somente a quantidade de participantes.",
            "A quantidade de eventos realizados.",
            "O número de fotografias publicadas.",
            "O cumprimento de seus objetivos espirituais, missionários e formativos."
        ],

        correta: 3
    },

    {
        modulo: 5,
        titulo: "Organização e Funcionamento da Embaixada",

        pergunta: "Qual é o principal propósito da organização administrativa?",

        alternativas: [
            "Criar regras sem finalidade.",
            "Favorecer um funcionamento responsável, seguro e coerente com a missão.",
            "Centralizar todas as decisões.",
            "Substituir o ensino bíblico."
        ],

        correta: 1
    },


    /* ======================================================
       MÓDULO 06 - ACAMPAMENTOS E HABILIDADES PRÁTICAS
       ====================================================== */

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a principal finalidade educativa das atividades de acampamento?",

        alternativas: [
            "Promover somente lazer.",
            "Substituir as reuniões da embaixada.",
            "Desenvolver autonomia, responsabilidade, cooperação e habilidades práticas.",
            "Realizar competições esportivas."
        ],

        correta: 2
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual deve ser a primeira preocupação na escolha de um local para acampamento?",

        alternativas: [
            "Segurança, condições do terreno e acesso a recursos essenciais.",
            "A beleza das fotografias.",
            "A distância da igreja.",
            "A quantidade de árvores."
        ],

        correta: 0
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Por que é importante conhecer diferentes tipos de barracas?",

        alternativas: [
            "Para comprar sempre a mais cara.",
            "Para evitar aprender abrigos improvisados.",
            "Para utilizar qualquer modelo em qualquer situação.",
            "Para escolher o abrigo adequado às condições e necessidades do acampamento."
        ],

        correta: 3
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a função principal de um nó bem executado em atividades de campo?",

        alternativas: [
            "Servir apenas como decoração.",
            "Garantir uma amarração adequada à finalidade e às condições de uso.",
            "Substituir todos os equipamentos.",
            "Aumentar o comprimento da corda."
        ],

        correta: 1
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual atitude é correta ao encontrar uma corda danificada durante uma atividade?",

        alternativas: [
            "Utilizá-la normalmente.",
            "Esconder o defeito.",
            "Retirá-la de uso para avaliação e substituição.",
            "Amarrá-la de qualquer maneira."
        ],

        correta: 2
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a importância de conhecer técnicas de orientação em ambientes naturais?",

        alternativas: [
            "Ajudar na localização, no deslocamento seguro e na prevenção de desorientação.",
            "Permitir que todos caminhem sem planejamento.",
            "Substituir a supervisão.",
            "Evitar o uso de mapas."
        ],

        correta: 0
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Um grupo precisa montar um abrigo improvisado utilizando um lençol e bastões. O que deve ser observado?",

        alternativas: [
            "Apenas a aparência do abrigo.",
            "A altura máxima possível.",
            "A velocidade, independentemente da segurança.",
            "A estabilidade da estrutura, a fixação e a proteção contra as condições ambientais."
        ],

        correta: 3
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a atitude correta em relação à água durante um acampamento?",

        alternativas: [
            "Consumir água de qualquer fonte.",
            "Utilizar água potável ou submetida a tratamento adequado.",
            "Evitar levar água para reduzir peso.",
            "Considerar toda água transparente própria para consumo."
        ],

        correta: 1
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a principal finalidade de um kit de primeiros socorros?",

        alternativas: [
            "Substituir profissionais de saúde.",
            "Permitir procedimentos avançados sem treinamento.",
            "Oferecer recursos básicos para atendimento inicial até a assistência adequada.",
            "Servir apenas como item obrigatório de decoração."
        ],

        correta: 2
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Um participante sofre uma queda e apresenta dor intensa. Qual deve ser a atitude do conselheiro?",

        alternativas: [
            "Interromper a atividade, avaliar a segurança, evitar movimentação desnecessária e buscar atendimento adequado.",
            "Mandá-lo continuar caminhando.",
            "Ignorar a dor.",
            "Tentar corrigir qualquer lesão sem treinamento."
        ],

        correta: 0
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual deve ser o cuidado com o fogo em um acampamento?",

        alternativas: [
            "Acender fogueiras em qualquer local.",
            "Deixar o fogo sem supervisão.",
            "Utilizar fogo próximo às barracas.",
            "Observar as regras locais, escolher local apropriado e manter controle e supervisão."
        ],

        correta: 3
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Por que é importante conhecer técnicas básicas de conservação de alimentos?",

        alternativas: [
            "Para dispensar recipientes adequados.",
            "Para evitar contaminação e preservar a segurança alimentar.",
            "Para permitir o consumo de alimentos deteriorados.",
            "Para dispensar a higiene."
        ],

        correta: 1
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual atitude demonstra responsabilidade ambiental durante um acampamento?",

        alternativas: [
            "Retirar plantas indiscriminadamente.",
            "Abandonar resíduos no local.",
            "Preservar a natureza e deixar o ambiente limpo.",
            "Destruir abrigos naturais."
        ],

        correta: 2
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a importância de aprender a montar e desmontar barracas corretamente?",

        alternativas: [
            "Garantir utilização adequada, conservação do equipamento e segurança.",
            "Apenas acelerar o encerramento.",
            "Evitar a necessidade de planejamento.",
            "Substituir o conhecimento sobre o terreno."
        ],

        correta: 0
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a atitude adequada ao identificar sinais de tempestade durante uma atividade externa?",

        alternativas: [
            "Continuar a atividade normalmente.",
            "Procurar abrigo sob árvores isoladas.",
            "Permanecer próximo de estruturas metálicas.",
            "Interromper a atividade e buscar abrigo seguro conforme as orientações de segurança."
        ],

        correta: 3
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Por que o conselheiro deve conhecer as habilidades práticas ensinadas?",

        alternativas: [
            "Para dispensar os participantes de aprender.",
            "Para ensinar corretamente, supervisionar e identificar riscos.",
            "Para realizar todas as tarefas sozinho.",
            "Para transformar toda atividade em competição."
        ],

        correta: 1
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a finalidade educativa do trabalho em equipe durante um acampamento?",

        alternativas: [
            "Determinar quem é o melhor participante.",
            "Evitar a distribuição de tarefas.",
            "Desenvolver cooperação, responsabilidade e respeito mútuo.",
            "Permitir que somente os mais experientes trabalhem."
        ],

        correta: 2
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Um grupo encontra lixo em uma área utilizada para acampamento. Qual deve ser a atitude?",

        alternativas: [
            "Recolher os resíduos com segurança e destiná-los corretamente.",
            "Ignorar porque não foi produzido pelo grupo.",
            "Queimar todo o material.",
            "Enterrar qualquer tipo de resíduo."
        ],

        correta: 0
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual é a importância de ensinar habilidades de sobrevivência aos Embaixadores?",

        alternativas: [
            "Estimular aventuras sem planejamento.",
            "Incentivar atividades individuais de risco.",
            "Substituir a formação espiritual.",
            "Prepará-los para agir com responsabilidade, prudência e segurança em diferentes ambientes."
        ],

        correta: 3
    },

    {
        modulo: 6,
        titulo: "Acampamentos e Habilidades Práticas",

        pergunta: "Qual deve ser a prioridade do conselheiro durante uma atividade de campo?",

        alternativas: [
            "Cumprir o cronograma a qualquer custo.",
            "Preservar a segurança, o bem-estar e os objetivos educativos da atividade.",
            "Realizar todas as atividades previstas, mesmo diante de riscos.",
            "Evitar interromper atividades por questões climáticas."
        ],

        correta: 1
    }

];


/* ==========================================================
   4. ELEMENTOS HTML
   ========================================================== */

const telaInicial = document.getElementById("tela-inicial");

const telaAvaliacao = document.getElementById("tela-avaliacao");

const telaResultado = document.getElementById("tela-resultado");

const campoNome = document.getElementById("nome-conselheiro");

const btnIniciar = document.getElementById("btn-iniciar");

const btnAnterior = document.getElementById("btn-anterior");

const btnProxima = document.getElementById("btn-proxima");

const btnFinalizar = document.getElementById("btn-finalizar");

const btnImprimir = document.getElementById("btn-imprimir");

const btnReiniciar = document.getElementById("btn-reiniciar");

const enunciado = document.getElementById("enunciado-questao");

const alternativas = document.getElementById("alternativas");

const numeroQuestao = document.getElementById("numero-questao");

const nomeModulo = document.getElementById("nome-modulo");

const nomeExibicao = document.getElementById("nome-exibicao");

const barraPreenchimento = document.getElementById("barra-preenchimento");

const porcentagemProgresso = document.getElementById("porcentagem-progresso");

const relatorio = document.getElementById("relatorio-impressao");


/* ==========================================================
   5. ESTADO DA AVALIAÇÃO
   ========================================================== */

let nomeAluno = "";

let questoesSorteadas = [];

let respostas = [];

let indiceAtual = 0;

let avaliacaoFinalizada = false;


/* ==========================================================
   6. IDENTIFICAÇÃO DOS CONSELHEIROS
   ========================================================== */

// Transforma o campo de texto em uma lista de nomes.

const seletorNome = document.createElement("select");

seletorNome.id = "nome-conselheiro";

seletorNome.className = campoNome.className;

seletorNome.required = true;

seletorNome.innerHTML = `
    <option value="">Selecione seu nome</option>

    ${conselheiros.map(nome => `
        <option value="${nome}">${nome}</option>
    `).join("")}
`;

campoNome.replaceWith(seletorNome);


// Campo complementar para visitantes.

const campoVisitante = document.createElement("input");

campoVisitante.type = "text";

campoVisitante.id = "nome-visitante";

campoVisitante.placeholder = "Digite seu nome completo";

campoVisitante.autocomplete = "name";

campoVisitante.style.marginTop = "12px";

campoVisitante.style.display = "none";

seletorNome.parentNode.insertBefore(
    campoVisitante,
    seletorNome.nextSibling
);


// Exibir campo quando selecionar visitante.

seletorNome.addEventListener("change", () => {

    if (seletorNome.value === "Visitante") {

        campoVisitante.style.display = "block";

        campoVisitante.focus();

    } else {

        campoVisitante.style.display = "none";

        campoVisitante.value = "";

    }

});


/* ==========================================================
   7. EMBARALHAR QUESTÕES
   ========================================================== */

function embaralhar(array) {

    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;

}


/* ==========================================================
   8. SORTEIO EQUILIBRADO
   ========================================================== */

function sortearQuestoes() {

    const sorteioFinal = [];

    for (let modulo = 1; modulo <= 6; modulo++) {

        const questoesModulo = bancoQuestoes.filter(
            questao => questao.modulo === modulo
        );

        if (questoesModulo.length < QUESTOES_POR_MODULO) {

            throw new Error(
                `O módulo ${modulo} não possui questões suficientes.`
            );

        }

        const sorteadas = embaralhar(questoesModulo)
            .slice(0, QUESTOES_POR_MODULO);

        sorteioFinal.push(...sorteadas);

    }

    return embaralhar(sorteioFinal);

}


/* ==========================================================
   9. INICIAR A AVALIAÇÃO
   ========================================================== */

function iniciarAvaliacao() {

    const nomeSelecionado = seletorNome.value;

    if (!nomeSelecionado) {

        alert("Selecione o nome do conselheiro.");

        seletorNome.focus();

        return;

    }

    if (nomeSelecionado === "Visitante") {

        nomeAluno = campoVisitante.value.trim();

        if (!nomeAluno) {

            alert("Informe o nome completo do visitante.");

            campoVisitante.focus();

            return;

        }

    } else {

        nomeAluno = nomeSelecionado;

    }


    if (bancoQuestoes.length !== 120) {

        alert("O banco de questões precisa conter exatamente 120 questões.");

        return;

    }


    questoesSorteadas = sortearQuestoes();

    respostas = new Array(TOTAL_QUESTOES).fill(null);

    indiceAtual = 0;

    avaliacaoFinalizada = false;

    nomeExibicao.textContent = nomeAluno;

    telaInicial.hidden = true;

    telaResultado.hidden = true;

    telaAvaliacao.hidden = false;

    mostrarQuestao();

}


/* ==========================================================
   10. EXIBIR QUESTÃO
   ========================================================== */

function mostrarQuestao() {

    const questao = questoesSorteadas[indiceAtual];

    numeroQuestao.textContent = String(indiceAtual + 1).padStart(2, "0");

    enunciado.textContent = questao.pergunta;

    nomeModulo.textContent = questao.titulo.toUpperCase();

    alternativas.innerHTML = "";


    questao.alternativas.forEach((alternativa, indice) => {

        const letra = String.fromCharCode(65 + indice);

        const label = document.createElement("label");

        label.className = "alternativa";

        if (respostas[indiceAtual] === indice) {

            label.classList.add("selecionada");

        }

        const input = document.createElement("input");

        input.type = "radio";

        input.name = "resposta";

        input.value = indice;

        input.checked = respostas[indiceAtual] === indice;


        const letraSpan = document.createElement("span");

        letraSpan.className = "letra";

        letraSpan.textContent = letra + ")";


        const textoSpan = document.createElement("span");

        textoSpan.className = "texto-alternativa";

        textoSpan.textContent = alternativa;


        label.appendChild(input);

        label.appendChild(letraSpan);

        label.appendChild(textoSpan);


        label.addEventListener("click", () => {

            selecionarResposta(indice);

        });


        alternativas.appendChild(label);

    });


    atualizarProgresso();

    atualizarBotoes();

}


/* ==========================================================
   11. SELECIONAR RESPOSTA
   ========================================================== */

function selecionarResposta(indice) {

    if (avaliacaoFinalizada) return;

    respostas[indiceAtual] = indice;

    mostrarQuestao();

}


/* ==========================================================
   12. ATUALIZAR PROGRESSO
   ========================================================== */

function atualizarProgresso() {

    const respondidas = respostas.filter(
        resposta => resposta !== null
    ).length;

    const percentual = Math.round(
        (respondidas / TOTAL_QUESTOES) * 100
    );

    barraPreenchimento.style.width = percentual + "%";

    porcentagemProgresso.textContent = percentual + "%";

}


/* ==========================================================
   13. ATUALIZAR BOTÕES
   ========================================================== */

function atualizarBotoes() {

    btnAnterior.hidden = indiceAtual === 0;

    btnProxima.hidden = indiceAtual === TOTAL_QUESTOES - 1;

    btnFinalizar.hidden = indiceAtual !== TOTAL_QUESTOES - 1;

}


/* ==========================================================
   14. NAVEGAÇÃO
   ========================================================== */

btnAnterior.addEventListener("click", () => {

    if (indiceAtual > 0) {

        indiceAtual--;

        mostrarQuestao();

    }

});


btnProxima.addEventListener("click", () => {

    if (respostas[indiceAtual] === null) {

        alert("Selecione uma alternativa antes de avançar.");

        return;

    }

    if (indiceAtual < TOTAL_QUESTOES - 1) {

        indiceAtual++;

        mostrarQuestao();

    }

});


/* ==========================================================
   15. CORREÇÃO DA AVALIAÇÃO
   ========================================================== */

function corrigirAvaliacao() {

    let acertos = 0;

    questoesSorteadas.forEach((questao, indice) => {

        if (respostas[indice] === questao.correta) {

            acertos++;

        }

    });


    const erros = TOTAL_QUESTOES - acertos;

    const percentual = Math.round(
        (acertos / TOTAL_QUESTOES) * 100
    );

    const aprovado = percentual >= NOTA_APROVACAO;


    return {

        acertos,

        erros,

        percentual,

        aprovado

    };

}


/* ==========================================================
   16. FINALIZAR A AVALIAÇÃO
   ========================================================== */

function finalizarAvaliacao() {

    const questaoSemResposta = respostas.findIndex(
        resposta => resposta === null
    );

    if (questaoSemResposta !== -1) {

        alert(
            `Você ainda não respondeu à questão ${questaoSemResposta + 1}.`
        );

        indiceAtual = questaoSemResposta;

        mostrarQuestao();

        return;

    }


    const confirmar = confirm(
        "Deseja realmente finalizar sua avaliação?\n\n" +
        "Após a confirmação, suas respostas serão corrigidas."
    );

    if (!confirmar) return;


    avaliacaoFinalizada = true;

    const resultado = corrigirAvaliacao();

    apresentarResultado(resultado);

    gerarRelatorio(resultado);


    telaAvaliacao.hidden = true;

    telaResultado.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==========================================================
   17. APRESENTAR RESULTADO
   ========================================================== */

function apresentarResultado(resultado) {

    document.getElementById("percentual-final").textContent =
        resultado.percentual + "%";

    document.getElementById("total-acertos").textContent =
        resultado.acertos;

    document.getElementById("total-erros").textContent =
        resultado.erros;

    document.getElementById("resultado-nome").textContent =
        nomeAluno;


    const titulo = document.getElementById("titulo-resultado");

    const mensagem = document.getElementById("mensagem-resultado");

    const situacao = document.getElementById("situacao-final");


    if (resultado.aprovado) {

        titulo.textContent = "PARABÉNS!";

        mensagem.textContent =
            "Você alcançou o aproveitamento mínimo exigido na avaliação.";

        situacao.className = "situacao-final aprovado";

        situacao.textContent = "✓ APROVADO";

    } else {

        titulo.textContent = "AVALIAÇÃO CONCLUÍDA";

        mensagem.textContent =
            "Você concluiu a avaliação, mas ainda não alcançou o percentual mínimo de aprovação.";

        situacao.className = "situacao-final reprovado";

        situacao.textContent = "✗ NÃO APROVADO";

    }

}


/* ==========================================================
   18. GERAR RELATÓRIO PARA IMPRESSÃO
   ========================================================== */

function gerarRelatorio(resultado) {

    const data = new Date();

    const dataFormatada = data.toLocaleDateString("pt-BR");

    const horaFormatada = data.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });


    let html = `

        <h1>EMBAIXADORES DO REI</h1>

        <p style="text-align:center;">
            <strong>AVALIAÇÃO DE HABILITAÇÃO DE CONSELHEIROS</strong>
        </p>

        <p style="text-align:center;">
            Formação, conhecimento e compromisso com a missão.
        </p>

        <h2>IDENTIFICAÇÃO DO CONSELHEIRO</h2>

        <p><strong>Nome:</strong> ${escaparHTML(nomeAluno)}</p>

        <p><strong>Data:</strong> ${dataFormatada}</p>

        <p><strong>Horário:</strong> ${horaFormatada}</p>

        <h2>QUESTÕES E RESPOSTAS</h2>

    `;


    questoesSorteadas.forEach((questao, indice) => {

        const respostaMarcada = respostas[indice];

        const acertou = respostaMarcada === questao.correta;

        const letras = ["A", "B", "C", "D"];


        html += `

            <div class="questao-relatorio">

                <p>
                    <strong>QUESTÃO ${String(indice + 1).padStart(2, "0")}</strong>
                </p>

                <p>
                    <strong>Módulo:</strong>
                    ${escaparHTML(questao.titulo)}
                </p>

                <p>
                    <strong>${escaparHTML(questao.pergunta)}</strong>
                </p>

        `;


        questao.alternativas.forEach((alternativa, i) => {

            const marcada = respostaMarcada === i;

            const correta = questao.correta === i;

            let classe = "";

            if (correta) {

                classe = "resposta-correta";

            } else if (marcada) {

                classe = "resposta-incorreta";

            }


            let identificacao = "";

            if (marcada && correta) {

                identificacao = " ← RESPOSTA MARCADA (CORRETA)";

            } else if (marcada && !correta) {

                identificacao = " ← RESPOSTA MARCADA";

            } else if (correta) {

                identificacao = " ← RESPOSTA CORRETA";

            }


            html += `

                <p class="alternativa-relatorio ${classe}">

                    ${letras[i]}) ${escaparHTML(alternativa)}

                    ${identificacao}

                </p>

            `;

        });


        html += `

                <p style="margin-top:10px;">

                    <strong>Resultado:</strong>

                    <span class="${acertou ? "resposta-correta" : "resposta-incorreta"}">

                        ${acertou ? "ACERTO" : "ERRO"}

                    </span>

                </p>

            </div>

        `;

    });


    html += `

        <div class="resultado-relatorio">

            <h2>RESULTADO FINAL</h2>

            <p><strong>Conselheiro:</strong> ${escaparHTML(nomeAluno)}</p>

            <p><strong>Total de questões:</strong> ${TOTAL_QUESTOES}</p>

            <p><strong>Acertos:</strong> ${resultado.acertos}</p>

            <p><strong>Erros:</strong> ${resultado.erros}</p>

            <p><strong>Aproveitamento:</strong> ${resultado.percentual}%</p>

            <p><strong>Nota mínima:</strong> 70% (21 acertos)</p>

            <h2>

                ${resultado.aprovado ? "APROVADO" : "NÃO APROVADO"}

            </h2>

        </div>


        <div class="assinaturas">

            <div class="assinatura">

                Responsável pela Formação

            </div>

            <div class="assinatura">

                Conselheiro Avaliado

            </div>

        </div>


        <p style="text-align:center; margin-top:35px;">

            <strong>EMBAIXADORES DO REI</strong>

        </p>

        <p style="text-align:center;">

            UMA ORGANIZAÇÃO, UMA IDENTIDADE, UMA MISSÃO!

        </p>

    `;


    relatorio.innerHTML = html;

}


/* ==========================================================
   19. PROTEÇÃO DE TEXTO NO RELATÓRIO
   ========================================================== */

function escaparHTML(texto) {

    return String(texto).replace(/[&<>"']/g, caractere => {

        const entidades = {

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#039;"

        };

        return entidades[caractere];

    });

}


/* ==========================================================
   20. IMPRIMIR RELATÓRIO
   ========================================================== */

btnImprimir.addEventListener("click", () => {

    if (!avaliacaoFinalizada) return;

    window.print();

});


/* ==========================================================
   21. NOVA AVALIAÇÃO
   ========================================================== */

btnReiniciar.addEventListener("click", () => {

    const confirmar = confirm(
        "Deseja iniciar uma nova avaliação?"
    );

    if (!confirmar) return;


    nomeAluno = "";

    questoesSorteadas = [];

    respostas = [];

    indiceAtual = 0;

    avaliacaoFinalizada = false;

    seletorNome.value = "";

    campoVisitante.value = "";

    campoVisitante.style.display = "none";

    relatorio.innerHTML = "";

    telaResultado.hidden = true;

    telaAvaliacao.hidden = true;

    telaInicial.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ==========================================================
   22. EVENTOS INICIAIS
   ========================================================== */

btnIniciar.addEventListener("click", iniciarAvaliacao);

btnFinalizar.addEventListener("click", finalizarAvaliacao);


/* ==========================================================
   23. VERIFICAÇÃO DO BANCO DE QUESTÕES
   ========================================================== */

function verificarBancoQuestoes() {

    console.log("====================================");

    console.log("AVALIAÇÃO DE CONSELHEIROS");

    console.log("Total de questões:", bancoQuestoes.length);


    for (let modulo = 1; modulo <= 6; modulo++) {

        const quantidade = bancoQuestoes.filter(
            questao => questao.modulo === modulo
        ).length;

        console.log(
            `Módulo ${modulo}: ${quantidade} questões`
        );

    }


    console.log("====================================");

}


verificarBancoQuestoes();


/* ==========================================================
   FIM DO SISTEMA
   ========================================================== */
