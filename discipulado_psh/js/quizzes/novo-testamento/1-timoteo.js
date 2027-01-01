/* =====================================================
   BIBLOS — JORNADA DO NOVO TESTAMENTO
   LIVRO: 1 TIMÓTEO

   10 questões por nível
   Fácil | Intermediário | Difícil
===================================================== */

const facil = [

    {
        pergunta: "Quem é identificado como autor de 1 Timóteo?",
        alternativas: [
            "Pedro",
            "Paulo",
            "João",
            "Tiago"
        ],
        resposta: 1,
        explicacao: "A saudação inicial identifica Paulo como apóstolo de Cristo Jesus (1 Timóteo 1:1)."
    },

    {
        pergunta: "A quem Paulo dirige esta carta?",
        alternativas: [
            "A Tito",
            "A Timóteo",
            "A Filemom",
            "A Silas"
        ],
        resposta: 1,
        explicacao: "Paulo dirige a carta a Timóteo, a quem chama de verdadeiro filho na fé (1 Timóteo 1:2)."
    },

    {
        pergunta: "Em qual cidade Timóteo foi orientado a permanecer?",
        alternativas: [
            "Jerusalém",
            "Roma",
            "Éfeso",
            "Antioquia"
        ],
        resposta: 2,
        explicacao: "Paulo pediu a Timóteo que permanecesse em Éfeso para orientar a comunidade diante de ensinamentos diferentes (1 Timóteo 1:3)."
    },

    {
        pergunta: "Segundo 1 Timóteo 2:1, por quem os cristãos devem fazer orações e súplicas?",
        alternativas: [
            "Somente pelos líderes religiosos",
            "Por todos os seres humanos",
            "Apenas pelos membros da Igreja",
            "Somente pelos governantes"
        ],
        resposta: 1,
        explicacao: "Paulo recomenda súplicas, orações, intercessões e ações de graças em favor de todos os seres humanos (1 Timóteo 2:1)."
    },

    {
        pergunta: "Segundo 1 Timóteo 2:5, quantos mediadores existem entre Deus e os seres humanos?",
        alternativas: [
            "Dois",
            "Três",
            "Um: Jesus Cristo",
            "Um para cada povo"
        ],
        resposta: 2,
        explicacao: "Paulo afirma que há um só Deus e um só mediador entre Deus e os seres humanos: Cristo Jesus (1 Timóteo 2:5)."
    },

    {
        pergunta: "Qual é uma das qualificações exigidas de um bispo em 1 Timóteo 3?",
        alternativas: [
            "Ser rico",
            "Ser irrepreensível",
            "Possuir autoridade política",
            "Ser conhecido em todo o Império"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta uma lista de qualificações para quem deseja exercer a supervisão da comunidade, começando pela irrepreensibilidade (1 Timóteo 3:1-2)."
    },

    {
        pergunta: "Segundo 1 Timóteo 3:8, como devem ser os diáconos?",
        alternativas: [
            "Dignos e sinceros",
            "Ricos e influentes",
            "Jovens e solteiros obrigatoriamente",
            "Conhecidos por sua autoridade política"
        ],
        resposta: 0,
        explicacao: "Paulo orienta que os diáconos sejam respeitáveis, sinceros e não inclinados a práticas desonestas (1 Timóteo 3:8)."
    },

    {
        pergunta: "Segundo 1 Timóteo 4:12, em quais aspectos Timóteo deveria ser exemplo?",
        alternativas: [
            "Na riqueza e na autoridade",
            "Na palavra, no procedimento, no amor, na fé e na pureza",
            "Na força física e na política",
            "Na fama e no reconhecimento"
        ],
        resposta: 1,
        explicacao: "Paulo orienta Timóteo a ser exemplo dos fiéis na palavra, no procedimento, no amor, na fé e na pureza (1 Timóteo 4:12)."
    },

    {
        pergunta: "Segundo 1 Timóteo 6:10, o que é raiz de todos os males?",
        alternativas: [
            "A pobreza",
            "O amor ao dinheiro",
            "O conhecimento",
            "O trabalho"
        ],
        resposta: 1,
        explicacao: "Paulo adverte que o amor ao dinheiro é raiz de toda espécie de males (1 Timóteo 6:10)."
    },

    {
        pergunta: "Qual orientação Paulo apresenta a Timóteo em 1 Timóteo 6:12?",
        alternativas: [
            "Fugir de toda responsabilidade",
            "Combater o bom combate da fé",
            "Buscar reconhecimento político",
            "Abandonar o ministério"
        ],
        resposta: 1,
        explicacao: "Paulo encoraja Timóteo a combater o bom combate da fé e tomar posse da vida eterna (1 Timóteo 6:12)."
    }

];


const intermediario = [

    {
        pergunta: "Por que Paulo deixou Timóteo em Éfeso?",
        alternativas: [
            "Para administrar os recursos do Império Romano",
            "Para impedir que fossem ensinadas doutrinas diferentes da verdade apostólica",
            "Para construir um templo",
            "Para organizar uma viagem missionária a Jerusalém"
        ],
        resposta: 1,
        explicacao: "Timóteo deveria orientar determinadas pessoas a não ensinarem doutrinas diferentes nem se ocuparem com especulações inúteis (1 Timóteo 1:3-7)."
    },

    {
        pergunta: "Qual era a finalidade da instrução cristã mencionada em 1 Timóteo 1:5?",
        alternativas: [
            "Produzir reconhecimento social",
            "Promover o amor que procede de um coração puro, boa consciência e fé sem hipocrisia",
            "Estabelecer superioridade intelectual",
            "Criar disputas sobre genealogias"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta o amor como finalidade da instrução, procedente de um coração puro, boa consciência e fé sem hipocrisia (1 Timóteo 1:5)."
    },

    {
        pergunta: "Como Paulo descreve sua experiência pessoal com a misericórdia de Cristo?",
        alternativas: [
            "Como alguém que nunca cometeu erros",
            "Como alguém que recebeu misericórdia apesar de ter sido perseguidor",
            "Como alguém que conquistou a salvação por méritos",
            "Como alguém que nunca precisou de transformação"
        ],
        resposta: 1,
        explicacao: "Paulo recorda que havia sido blasfemo, perseguidor e insolente, mas recebeu misericórdia de Cristo (1 Timóteo 1:12-16)."
    },

    {
        pergunta: "Qual é a finalidade das orações pelos governantes em 1 Timóteo 2:2?",
        alternativas: [
            "Garantir que todos se tornem cristãos",
            "Favorecer uma vida tranquila e pacífica, com piedade e respeito",
            "Conceder poder religioso aos governantes",
            "Eliminar a necessidade de justiça"
        ],
        resposta: 1,
        explicacao: "Paulo recomenda orações pelas autoridades para que a comunidade possa viver de maneira tranquila e piedosa (1 Timóteo 2:2)."
    },

    {
        pergunta: "Qual é a importância da expressão 'coluna e fundamento da verdade' em 1 Timóteo 3:15?",
        alternativas: [
            "Descrever a função da Igreja na sustentação e manifestação da verdade",
            "Afirmar que a Igreja é superior a Cristo",
            "Referir-se à arquitetura do templo de Jerusalém",
            "Descrever uma instituição política"
        ],
        resposta: 0,
        explicacao: "Paulo apresenta a Igreja do Deus vivo como coluna e fundamento da verdade (1 Timóteo 3:15)."
    },

    {
        pergunta: "Segundo 1 Timóteo 4:7-8, qual exercício possui valor para a vida presente e futura?",
        alternativas: [
            "O treinamento militar",
            "A piedade",
            "A competição esportiva exclusivamente",
            "O acúmulo de riquezas"
        ],
        resposta: 1,
        explicacao: "Paulo reconhece algum valor no exercício físico, mas destaca a piedade como proveitosa para todas as coisas (1 Timóteo 4:7-8)."
    },

    {
        pergunta: "O que Paulo recomenda a Timóteo em relação ao uso dos dons recebidos?",
        alternativas: [
            "Abandoná-los para evitar responsabilidades",
            "Não negligenciar o dom que recebeu",
            "Utilizá-los exclusivamente para benefício pessoal",
            "Escondê-los da comunidade"
        ],
        resposta: 1,
        explicacao: "Paulo lembra Timóteo de não negligenciar o dom que recebeu mediante profecia e imposição de mãos (1 Timóteo 4:14)."
    },

    {
        pergunta: "Qual orientação Paulo apresenta sobre o cuidado com as viúvas?",
        alternativas: [
            "A Igreja deve ignorar suas necessidades",
            "A comunidade deve cuidar das verdadeiramente necessitadas, considerando também as responsabilidades familiares",
            "Somente viúvas ricas devem receber assistência",
            "O cuidado deve ser responsabilidade exclusiva dos governantes"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta orientações sobre a assistência às viúvas e destaca a responsabilidade das famílias no cuidado com seus parentes (1 Timóteo 5:3-8)."
    },

    {
        pergunta: "Segundo 1 Timóteo 5:17, quais presbíteros merecem especial consideração?",
        alternativas: [
            "Os que governam bem, especialmente os que trabalham na palavra e no ensino",
            "Os que possuem maior riqueza",
            "Os que exercem cargos políticos",
            "Os que evitam qualquer responsabilidade"
        ],
        resposta: 0,
        explicacao: "Paulo ensina que os presbíteros que lideram bem devem receber dupla honra, especialmente os que se dedicam à pregação e ao ensino (1 Timóteo 5:17)."
    },

    {
        pergunta: "Qual orientação Paulo oferece aos ricos em 1 Timóteo 6:17-18?",
        alternativas: [
            "Confiar exclusivamente nas riquezas",
            "Serem humildes, generosos e ricos em boas obras",
            "Acumular bens sem compartilhar",
            "Abandonar qualquer responsabilidade social"
        ],
        resposta: 1,
        explicacao: "Paulo orienta os ricos a não colocarem sua esperança nas riquezas, mas em Deus, praticando generosidade e boas obras (1 Timóteo 6:17-18)."
    }

];


const dificil = [

    {
        pergunta: "Qual é a relação entre Lei, pecado e evangelho em 1 Timóteo 1:8-11?",
        alternativas: [
            "A Lei é apresentada como algo necessariamente mau",
            "A Lei é boa quando utilizada legitimamente, em harmonia com a sã doutrina e a realidade do pecado",
            "A Lei substitui completamente o evangelho",
            "A Lei não possui qualquer função moral"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que a Lei é boa quando utilizada legitimamente e relaciona sua função à identificação de comportamentos contrários à sã doutrina (1 Timóteo 1:8-11)."
    },

    {
        pergunta: "Por que Paulo apresenta sua própria conversão como exemplo em 1 Timóteo 1:15-16?",
        alternativas: [
            "Para demonstrar que não precisava da graça",
            "Para evidenciar a paciência de Cristo e encorajar os que haveriam de crer nele",
            "Para afirmar que seu passado não teve importância",
            "Para defender que somente apóstolos podem receber misericórdia"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que recebeu misericórdia e se tornou exemplo da extraordinária paciência de Cristo para os que nele haveriam de crer (1 Timóteo 1:15-16)."
    },

    {
        pergunta: "Qual é a importância da expressão 'um só Deus e um só mediador' em 1 Timóteo 2:5?",
        alternativas: [
            "Estabelecer uma mediação exclusivamente política",
            "Afirmar a singularidade da mediação de Cristo entre Deus e a humanidade",
            "Negar a humanidade de Jesus",
            "Apresentar os apóstolos como mediadores equivalentes a Cristo"
        ],
        resposta: 1,
        explicacao: "Paulo fundamenta a unidade de Deus e a mediação singular de Cristo, que se entregou como resgate por todos (1 Timóteo 2:5-6)."
    },

    {
        pergunta: "Qual é a finalidade das qualificações dos bispos e diáconos em 1 Timóteo 3?",
        alternativas: [
            "Garantir que os líderes pertençam às famílias mais ricas",
            "Estabelecer padrões de caráter, maturidade e responsabilidade para o serviço comunitário",
            "Conceder privilégios políticos aos ministros",
            "Eliminar a necessidade de avaliação moral"
        ],
        resposta: 1,
        explicacao: "As qualificações destacam caráter, domínio próprio, capacidade de ensino, responsabilidade familiar e boa reputação (1 Timóteo 3:1-13)."
    },

    {
        pergunta: "Por que Paulo considera importante que o bispo não seja neófito?",
        alternativas: [
            "Porque pessoas jovens não podem exercer liderança",
            "Porque a maturidade ajuda a evitar orgulho e condenação espiritual",
            "Porque somente pessoas idosas podem ensinar",
            "Porque a liderança depende exclusivamente da idade"
        ],
        resposta: 1,
        explicacao: "Paulo adverte que um recém-convertido poderia se ensoberbecer e cair na condenação do diabo (1 Timóteo 3:6)."
    },

    {
        pergunta: "Qual é o significado da expressão 'mistério da piedade' em 1 Timóteo 3:16?",
        alternativas: [
            "Um conhecimento secreto reservado aos líderes",
            "Uma síntese cristológica que apresenta a manifestação de Cristo e sua exaltação",
            "Uma referência a rituais pagãos",
            "Uma doutrina sobre a origem do Império Romano"
        ],
        resposta: 1,
        explicacao: "O texto apresenta uma confissão cristológica sobre a manifestação de Cristo na carne, sua vindicação no Espírito, proclamação entre as nações e exaltação (1 Timóteo 3:16)."
    },

    {
        pergunta: "Qual equilíbrio Paulo estabelece entre disciplina corporal e piedade em 1 Timóteo 4:8?",
        alternativas: [
            "O exercício físico deve ser proibido",
            "A piedade possui valor mais abrangente, alcançando a vida presente e futura",
            "A disciplina corporal garante a salvação",
            "A piedade é útil somente para a vida futura"
        ],
        resposta: 1,
        explicacao: "Paulo reconhece que o exercício físico possui algum proveito, mas apresenta a piedade como proveitosa para todas as coisas (1 Timóteo 4:8)."
    },

    {
        pergunta: "Qual é a responsabilidade de Timóteo em relação à doutrina e à própria conduta, segundo 1 Timóteo 4:16?",
        alternativas: [
            "Cuidar apenas da reputação pública",
            "Ter cuidado de si mesmo e da doutrina, perseverando em ambos",
            "Concentrar-se exclusivamente na administração financeira",
            "Evitar ensinar para não cometer erros"
        ],
        resposta: 1,
        explicacao: "Paulo orienta Timóteo a cuidar de sua própria vida e do ensino, perseverando nessas responsabilidades (1 Timóteo 4:16)."
    },

    {
        pergunta: "Qual princípio orienta a avaliação de acusações contra presbíteros em 1 Timóteo 5:19-20?",
        alternativas: [
            "Aceitar qualquer acusação sem investigação",
            "Não aceitar acusação sem duas ou três testemunhas e tratar o pecado comprovado com responsabilidade",
            "Proteger os líderes independentemente de sua conduta",
            "Permitir que qualquer pessoa aplique punições pessoais"
        ],
        resposta: 1,
        explicacao: "Paulo estabelece critérios de testemunho e responsabilidade para preservar a justiça no tratamento dos presbíteros (1 Timóteo 5:19-20)."
    },

    {
        pergunta: "Qual é o sentido do conselho para Timóteo guardar o depósito confiado a ele em 1 Timóteo 6:20?",
        alternativas: [
            "Proteger recursos financeiros da comunidade",
            "Preservar fielmente o ensino recebido, evitando discursos vazios e falsos conhecimentos",
            "Guardar segredos políticos",
            "Evitar qualquer diálogo com outras pessoas"
        ],
        resposta: 1,
        explicacao: "Paulo encerra a carta exortando Timóteo a preservar o depósito da fé e evitar discursos vazios e conhecimentos falsamente assim chamados (1 Timóteo 6:20-21)."
    }

];


BIBLOS.cadastrarQuestionario("1-timoteo", "facil", facil);
BIBLOS.cadastrarQuestionario("1-timoteo", "intermediario", intermediario);
BIBLOS.cadastrarQuestionario("1-timoteo", "dificil", dificil);