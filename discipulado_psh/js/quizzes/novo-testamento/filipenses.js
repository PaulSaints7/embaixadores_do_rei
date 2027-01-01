/* =====================================================
   BIBLOS — JORNADA DO NOVO TESTAMENTO
   LIVRO: FILIPENSES

   10 questões por nível
   Fácil | Intermediário | Difícil
===================================================== */

const facil = [

    {
        pergunta: "Quem é identificado como autor da Carta aos Filipenses?",
        alternativas: [
            "Pedro",
            "Paulo",
            "João",
            "Tiago"
        ],
        resposta: 1,
        explicacao: "Paulo e Timóteo aparecem na saudação inicial, com Paulo identificado como servo de Cristo Jesus (Filipenses 1:1)."
    },

    {
        pergunta: "A quem Paulo dirige sua carta?",
        alternativas: [
            "Aos cristãos de Corinto",
            "Aos cristãos de Filipos",
            "Aos cristãos de Roma",
            "Aos cristãos de Jerusalém"
        ],
        resposta: 1,
        explicacao: "A carta é dirigida aos santos em Cristo Jesus que estão em Filipos, incluindo bispos e diáconos (Filipenses 1:1)."
    },

    {
        pergunta: "Qual sentimento Paulo demonstra frequentemente na Carta aos Filipenses?",
        alternativas: [
            "Desespero",
            "Alegria",
            "Ressentimento",
            "Indiferença"
        ],
        resposta: 1,
        explicacao: "A alegria é um dos temas centrais da carta, aparecendo mesmo no contexto das dificuldades enfrentadas por Paulo (Filipenses 1:4; 4:4)."
    },

    {
        pergunta: "Segundo Filipenses 1:21, qual afirmação Paulo faz?",
        alternativas: [
            "Viver é conquistar riquezas",
            "Viver é Cristo, e morrer é lucro",
            "Viver é buscar reconhecimento",
            "Morrer é o fim de toda esperança"
        ],
        resposta: 1,
        explicacao: "Paulo expressa sua profunda identificação com Cristo ao afirmar que viver é Cristo e morrer é lucro (Filipenses 1:21)."
    },

    {
        pergunta: "Qual personagem é apresentado como exemplo de humildade em Filipenses 2?",
        alternativas: [
            "Nabucodonosor",
            "Cristo Jesus",
            "César Augusto",
            "Herodes"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta Cristo Jesus como exemplo de humildade e obediência (Filipenses 2:5-8)."
    },

    {
        pergunta: "Quem Paulo menciona como seu cooperador e filho na fé, demonstrando grande preocupação com os filipenses?",
        alternativas: [
            "Timóteo",
            "Tito",
            "Apolo",
            "Barnabé"
        ],
        resposta: 0,
        explicacao: "Paulo destaca o interesse sincero de Timóteo pelo bem-estar da comunidade de Filipos (Filipenses 2:19-22)."
    },

    {
        pergunta: "Qual colaborador dos filipenses ficou gravemente doente?",
        alternativas: [
            "Silas",
            "Epafrodito",
            "Lucas",
            "Marcos"
        ],
        resposta: 1,
        explicacao: "Epafrodito adoeceu gravemente, mas Deus teve misericórdia dele e de Paulo (Filipenses 2:25-27)."
    },

    {
        pergunta: "Segundo Filipenses 3:20, onde está a cidadania dos cristãos?",
        alternativas: [
            "Em Jerusalém",
            "Em Roma",
            "Nos céus",
            "Em Atenas"
        ],
        resposta: 2,
        explicacao: "Paulo afirma que a nossa pátria está nos céus, de onde aguardamos o Salvador, Jesus Cristo (Filipenses 3:20)."
    },

    {
        pergunta: "Segundo Filipenses 4:6, o que os cristãos devem fazer diante das preocupações?",
        alternativas: [
            "Entregar-se ao desespero",
            "Apresentar seus pedidos a Deus por meio da oração e da súplica",
            "Confiar exclusivamente na própria força",
            "Evitar qualquer pedido a Deus"
        ],
        resposta: 1,
        explicacao: "Paulo orienta que as necessidades sejam apresentadas a Deus por meio da oração, súplica e ações de graças (Filipenses 4:6)."
    },

    {
        pergunta: "Segundo Filipenses 4:13, Paulo afirma que pode enfrentar todas as coisas:",
        alternativas: [
            "Por meio de sua própria força ilimitada",
            "Naquele que o fortalece",
            "Pela riqueza que possui",
            "Pelo apoio do Império Romano"
        ],
        resposta: 1,
        explicacao: "Paulo declara que pode enfrentar as diferentes circunstâncias por meio daquele que o fortalece, referindo-se a Cristo (Filipenses 4:13)."
    }

];


const intermediario = [

    {
        pergunta: "Qual era a situação de Paulo quando escreveu Filipenses?",
        alternativas: [
            "Estava desfrutando de uma posição política privilegiada",
            "Estava preso",
            "Estava governando uma cidade",
            "Estava viajando sem qualquer dificuldade"
        ],
        resposta: 1,
        explicacao: "A carta apresenta referências à prisão de Paulo e à divulgação do evangelho nesse contexto (Filipenses 1:12-14)."
    },

    {
        pergunta: "Segundo Filipenses 1:12-14, qual resultado inesperado ocorreu por causa da prisão de Paulo?",
        alternativas: [
            "O evangelho deixou de ser anunciado",
            "A situação contribuiu para o progresso do evangelho",
            "Todos os cristãos abandonaram a fé",
            "A igreja de Filipos deixou de existir"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que suas circunstâncias contribuíram para o progresso do evangelho, inclusive entre os que estavam ao seu redor (Filipenses 1:12-14)."
    },

    {
        pergunta: "Qual era a preocupação de Paulo em Filipenses 1:27?",
        alternativas: [
            "Que os cristãos vivessem de maneira digna do evangelho",
            "Que os cristãos conquistassem cargos políticos",
            "Que a igreja abandonasse a missão",
            "Que cada membro buscasse seus próprios interesses"
        ],
        resposta: 0,
        explicacao: "Paulo deseja que a comunidade viva de maneira digna do evangelho de Cristo, permanecendo firme e unida (Filipenses 1:27)."
    },

    {
        pergunta: "O que Paulo recomenda em Filipenses 2:3?",
        alternativas: [
            "Agir por rivalidade e vaidade",
            "Considerar os outros superiores a si mesmo, com humildade",
            "Buscar reconhecimento acima de tudo",
            "Evitar qualquer colaboração"
        ],
        resposta: 1,
        explicacao: "Paulo recomenda que os cristãos não ajam por rivalidade ou vaidade, mas com humildade, considerando os outros (Filipenses 2:3-4)."
    },

    {
        pergunta: "Qual atitude de Cristo é destacada no conhecido hino de Filipenses 2:6-11?",
        alternativas: [
            "A busca por domínio político",
            "A humilhação voluntária e a obediência até a morte",
            "A rejeição da condição humana",
            "A conquista de um reino terreno"
        ],
        resposta: 1,
        explicacao: "O texto apresenta Cristo assumindo a forma de servo e tornando-se obediente até a morte, sendo exaltado por Deus (Filipenses 2:6-11)."
    },

    {
        pergunta: "Por que Paulo recomenda que os filipenses desenvolvam sua salvação com temor e tremor?",
        alternativas: [
            "Porque a salvação depende exclusivamente de esforço humano",
            "Porque devem viver responsavelmente a salvação que Deus opera neles",
            "Porque Deus não participa da transformação humana",
            "Porque o temor elimina a alegria cristã"
        ],
        resposta: 1,
        explicacao: "Paulo associa a responsabilidade cristã à ação de Deus, que opera tanto o querer quanto o realizar (Filipenses 2:12-13)."
    },

    {
        pergunta: "Como Paulo descreve seu antigo conjunto de privilégios religiosos em Filipenses 3?",
        alternativas: [
            "Como fundamento definitivo de sua justiça",
            "Como perda diante da superioridade do conhecimento de Cristo",
            "Como motivo para abandonar Cristo",
            "Como prova de superioridade política"
        ],
        resposta: 1,
        explicacao: "Paulo considera seus antigos privilégios como perda diante do valor incomparável de conhecer Cristo (Filipenses 3:4-8)."
    },

    {
        pergunta: "Qual orientação Paulo oferece a Evódia e Síntique?",
        alternativas: [
            "Que abandonassem a comunidade",
            "Que pensassem concordemente no Senhor",
            "Que disputassem a liderança",
            "Que interrompessem o serviço cristão"
        ],
        resposta: 1,
        explicacao: "Paulo pede que Evódia e Síntique tenham o mesmo modo de pensar no Senhor (Filipenses 4:2-3)."
    },

    {
        pergunta: "Qual atitude Paulo demonstra diante das diferentes condições materiais?",
        alternativas: [
            "Aprendeu a viver contente em qualquer circunstância",
            "Considerava a riqueza indispensável à fé",
            "Rejeitava qualquer tipo de trabalho",
            "Acreditava que a pobreza impedia a comunhão com Deus"
        ],
        resposta: 0,
        explicacao: "Paulo afirma ter aprendido a viver contente tanto na abundância quanto na necessidade (Filipenses 4:11-12)."
    },

    {
        pergunta: "Como Paulo descreve a contribuição financeira enviada pelos filipenses?",
        alternativas: [
            "Como uma obrigação política",
            "Como uma oferta agradável e aceitável a Deus",
            "Como um pagamento por seus ensinamentos",
            "Como uma contribuição sem valor espiritual"
        ],
        resposta: 1,
        explicacao: "Paulo descreve a oferta dos filipenses como aroma suave, sacrifício aceitável e agradável a Deus (Filipenses 4:18)."
    }

];


const dificil = [

    {
        pergunta: "Qual é a importância da expressão 'comportai-vos de modo digno do evangelho' em Filipenses 1:27?",
        alternativas: [
            "Estabelece a superioridade social dos cristãos",
            "Relaciona a identidade comunitária à coerência prática com a mensagem do evangelho",
            "Ensina que a salvação depende de comportamento moral perfeito",
            "Restringe a vida cristã às atividades religiosas"
        ],
        resposta: 1,
        explicacao: "Paulo relaciona a conduta comunitária à mensagem anunciada, destacando unidade, firmeza e cooperação na fé (Filipenses 1:27-30)."
    },

    {
        pergunta: "Qual é a função do hino cristológico de Filipenses 2:6-11 na argumentação de Paulo?",
        alternativas: [
            "Apresentar Cristo apenas como exemplo de sucesso político",
            "Fundamentar a humildade e a unidade comunitária na trajetória de Cristo",
            "Defender que a divindade de Cristo foi conquistada por mérito humano",
            "Negar a realidade da encarnação"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza a humilhação e a exaltação de Cristo como fundamento para uma vida comunitária marcada pela humildade e pelo serviço (Filipenses 2:5-11)."
    },

    {
        pergunta: "O que significa afirmar que Cristo assumiu a 'forma de servo' em Filipenses 2:7?",
        alternativas: [
            "Que deixou de possuir qualquer natureza divina",
            "Que assumiu uma condição de serviço e humilhação ao tornar-se semelhante aos seres humanos",
            "Que se tornou apenas um líder político",
            "Que sua humanidade foi uma aparência sem realidade"
        ],
        resposta: 1,
        explicacao: "O texto descreve a autohumilhação de Cristo, que assumiu a forma de servo e participou verdadeiramente da condição humana (Filipenses 2:6-8)."
    },

    {
        pergunta: "Qual é o significado da afirmação de que Deus exaltou sobremaneira Cristo em Filipenses 2:9-11?",
        alternativas: [
            "Cristo recebeu reconhecimento apenas de seus discípulos",
            "A exaltação divina manifesta a soberania de Cristo e conduz ao reconhecimento universal de seu senhorio",
            "Cristo conquistou sua autoridade por meio de uma campanha militar",
            "A exaltação elimina a necessidade de sua encarnação"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que Deus exaltou Cristo e lhe concedeu o nome acima de todo nome, para que todos reconheçam seu senhorio (Filipenses 2:9-11)."
    },

    {
        pergunta: "Qual é a relação entre a ação de Deus e a responsabilidade humana em Filipenses 2:12-13?",
        alternativas: [
            "A ação divina elimina completamente a responsabilidade humana",
            "A responsabilidade humana acontece em resposta à ação de Deus, que opera o querer e o realizar",
            "O esforço humano torna Deus desnecessário",
            "A salvação é apresentada como resultado exclusivo de disciplina pessoal"
        ],
        resposta: 1,
        explicacao: "Paulo mantém juntas a responsabilidade dos cristãos em desenvolver sua salvação e a ação de Deus, que opera neles o querer e o realizar (Filipenses 2:12-13)."
    },

    {
        pergunta: "Por que Paulo considera seus privilégios anteriores como perda em Filipenses 3:7-8?",
        alternativas: [
            "Porque toda formação religiosa é necessariamente inútil",
            "Porque o conhecimento de Cristo possui valor incomparavelmente superior a suas antigas credenciais",
            "Porque Paulo passou a negar sua história pessoal",
            "Porque a tradição judaica não possuía qualquer importância histórica"
        ],
        resposta: 1,
        explicacao: "Paulo não está simplesmente negando sua história, mas afirmando que nenhuma credencial anterior se compara ao valor de conhecer Cristo (Filipenses 3:4-8)."
    },

    {
        pergunta: "Qual é a relação entre justiça e fé em Filipenses 3:9?",
        alternativas: [
            "A justiça vem exclusivamente da observância de regras religiosas",
            "Paulo deseja possuir a justiça que vem de Deus mediante a fé em Cristo",
            "A justiça depende da descendência familiar",
            "A justiça é apresentada como conquista política"
        ],
        resposta: 1,
        explicacao: "Paulo contrasta a justiça própria baseada na Lei com a justiça que procede de Deus e se recebe mediante a fé em Cristo (Filipenses 3:9)."
    },

    {
        pergunta: "O que significa a expressão 'conhecer Cristo' em Filipenses 3:10?",
        alternativas: [
            "Conhecer apenas informações históricas sobre Jesus",
            "Participar de uma relação profunda com Cristo, incluindo o poder de sua ressurreição e a comunhão de seus sofrimentos",
            "Alcançar conhecimento filosófico independente da fé",
            "Evitar qualquer experiência de sofrimento"
        ],
        resposta: 1,
        explicacao: "Paulo descreve o conhecimento de Cristo como participação existencial em sua vida, ressurreição e sofrimentos (Filipenses 3:10-11)."
    },

    {
        pergunta: "Como Filipenses 3:20-21 relaciona a cidadania celestial à esperança cristã?",
        alternativas: [
            "A cidadania celestial significa abandonar qualquer responsabilidade terrena",
            "Os cristãos aguardam o Salvador, que transformará o corpo de humilhação para conformá-lo ao corpo glorioso de Cristo",
            "A esperança cristã se limita à prosperidade material presente",
            "O texto ensina que a existência corporal não possui valor"
        ],
        resposta: 1,
        explicacao: "Paulo relaciona a cidadania celestial à expectativa da vinda de Cristo e à transformação do corpo humano conforme sua glória (Filipenses 3:20-21)."
    },

    {
        pergunta: "Qual é a relação entre contentamento e dependência de Cristo em Filipenses 4:11-13?",
        alternativas: [
            "Paulo ensina que Cristo garante sucesso material em todas as circunstâncias",
            "O contentamento aprendido permite enfrentar tanto a abundância quanto a necessidade mediante a força recebida de Cristo",
            "O contentamento exige ausência de necessidades",
            "A força de Cristo é apresentada como instrumento para conquistar poder político"
        ],
        resposta: 1,
        explicacao: "Filipenses 4:13 deve ser compreendido no contexto do aprendizado de Paulo sobre viver com abundância ou necessidade, fortalecido por Cristo (Filipenses 4:11-13)."
    }

];


BIBLOS.cadastrarQuestionario("filipenses", "facil", facil);
BIBLOS.cadastrarQuestionario("filipenses", "intermediario", intermediario);
BIBLOS.cadastrarQuestionario("filipenses", "dificil", dificil);