/* =====================================================
   BIBLOS — JORNADA DO NOVO TESTAMENTO
   LIVRO: COLOSSENSES

   10 questões por nível
   Fácil | Intermediário | Difícil
===================================================== */

const facil = [

    {
        pergunta: "Quem é identificado como autor da Carta aos Colossenses?",
        alternativas: [
            "Pedro",
            "Paulo",
            "Tiago",
            "João"
        ],
        resposta: 1,
        explicacao: "A saudação inicial identifica Paulo como apóstolo de Cristo Jesus (Colossenses 1:1)."
    },

    {
        pergunta: "A quem Paulo dirige sua carta?",
        alternativas: [
            "À igreja de Roma",
            "Aos santos e fiéis irmãos em Cristo que estavam em Colossos",
            "À igreja de Jerusalém",
            "Aos cristãos de Filipos"
        ],
        resposta: 1,
        explicacao: "Paulo dirige a carta aos santos e fiéis irmãos em Cristo que estavam em Colossos (Colossenses 1:2)."
    },

    {
        pergunta: "Quem acompanhou Paulo na saudação inicial da carta?",
        alternativas: [
            "Timóteo",
            "Barnabé",
            "Silas",
            "Tito"
        ],
        resposta: 0,
        explicacao: "Timóteo aparece ao lado de Paulo na saudação inicial de Colossenses (Colossenses 1:1)."
    },

    {
        pergunta: "Segundo Colossenses 1:15, Cristo é:",
        alternativas: [
            "Uma criatura entre outras",
            "A imagem do Deus invisível",
            "Um anjo de posição inferior",
            "Apenas um mestre moral"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta Cristo como a imagem do Deus invisível e o primogênito de toda a criação (Colossenses 1:15)."
    },

    {
        pergunta: "Segundo Colossenses 1:16, todas as coisas foram criadas:",
        alternativas: [
            "Por acaso",
            "Por meio de Cristo e para Cristo",
            "Pelos anjos independentemente de Deus",
            "Pelo poder dos seres humanos"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que todas as coisas foram criadas por meio de Cristo e para ele (Colossenses 1:16)."
    },

    {
        pergunta: "Segundo Colossenses 2:6, como os cristãos devem continuar vivendo?",
        alternativas: [
            "Como viveram antes de conhecer Cristo",
            "Da maneira como receberam Cristo Jesus, o Senhor",
            "Segundo as tradições humanas exclusivamente",
            "Buscando reconhecimento social"
        ],
        resposta: 1,
        explicacao: "Paulo orienta os cristãos a continuarem vivendo em Cristo da mesma maneira como o receberam (Colossenses 2:6)."
    },

    {
        pergunta: "Segundo Colossenses 3:2, onde os cristãos devem concentrar seus pensamentos?",
        alternativas: [
            "Nas coisas terrenas exclusivamente",
            "Nas coisas do alto",
            "Nas riquezas materiais",
            "Nas disputas políticas"
        ],
        resposta: 1,
        explicacao: "Paulo orienta os cristãos a pensarem nas coisas do alto, onde Cristo está (Colossenses 3:1-2)."
    },

    {
        pergunta: "Qual virtude Paulo destaca em Colossenses 3:14 como vínculo da perfeição?",
        alternativas: [
            "Orgulho",
            "Ambição",
            "Amor",
            "Competição"
        ],
        resposta: 2,
        explicacao: "O amor é apresentado como o vínculo da perfeição, unindo as virtudes cristãs (Colossenses 3:14)."
    },

    {
        pergunta: "Segundo Colossenses 3:16, a palavra de Cristo deve:",
        alternativas: [
            "Habitar ricamente nos cristãos",
            "Ser esquecida nas reuniões",
            "Ser substituída por tradições humanas",
            "Ser reservada exclusivamente aos líderes"
        ],
        resposta: 0,
        explicacao: "Paulo ensina que a palavra de Cristo deve habitar ricamente na comunidade, acompanhada de ensino, aconselhamento e louvor (Colossenses 3:16)."
    },

    {
        pergunta: "Quem Paulo menciona como um colaborador que enviaria notícias sobre sua situação?",
        alternativas: [
            "Tíquico",
            "Herodes",
            "Pilatos",
            "Caifás"
        ],
        resposta: 0,
        explicacao: "Tíquico foi enviado para informar os colossenses sobre a situação de Paulo e encorajá-los (Colossenses 4:7-8)."
    }

];


const intermediario = [

    {
        pergunta: "Qual era uma das preocupações centrais de Paulo ao escrever aos colossenses?",
        alternativas: [
            "Incentivar a construção de um novo templo",
            "Advertir contra ensinamentos que ameaçavam afastá-los da suficiência de Cristo",
            "Organizar uma revolta contra Roma",
            "Substituir a fé cristã pela filosofia grega"
        ],
        resposta: 1,
        explicacao: "Paulo alerta contra filosofias, tradições humanas e práticas que poderiam desviar os cristãos da centralidade de Cristo (Colossenses 2:8)."
    },

    {
        pergunta: "Como Paulo descreve o papel de Cristo em relação à Igreja em Colossenses 1:18?",
        alternativas: [
            "Cristo é a cabeça do corpo, que é a Igreja",
            "Cristo é apenas um membro da Igreja",
            "Cristo é um fundador sem autoridade atual",
            "Cristo é subordinado aos líderes humanos"
        ],
        resposta: 0,
        explicacao: "Paulo apresenta Cristo como cabeça do corpo, que é a Igreja, e como princípio e primogênito dentre os mortos (Colossenses 1:18)."
    },

    {
        pergunta: "Segundo Colossenses 1:20, o que Deus realizou por meio de Cristo?",
        alternativas: [
            "Apenas a restauração de Israel como potência política",
            "A reconciliação de todas as coisas consigo mesmo",
            "A eliminação da criação material",
            "A substituição da humanidade pelos anjos"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta a reconciliação de todas as coisas por meio do sangue da cruz de Cristo (Colossenses 1:20)."
    },

    {
        pergunta: "Qual é o significado do 'mistério' mencionado em Colossenses 1:26-27?",
        alternativas: [
            "Um conhecimento secreto reservado a uma elite",
            "Cristo entre os gentios, a esperança da glória",
            "A identidade de um futuro imperador",
            "Um calendário secreto de acontecimentos"
        ],
        resposta: 1,
        explicacao: "Paulo explica que o mistério antes oculto foi manifestado e envolve Cristo entre os gentios, esperança da glória (Colossenses 1:26-27)."
    },

    {
        pergunta: "Segundo Colossenses 2:9, onde habita corporalmente toda a plenitude da divindade?",
        alternativas: [
            "Em Moisés",
            "Em Cristo",
            "Nos anjos",
            "Nos apóstolos"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que toda a plenitude da divindade habita corporalmente em Cristo (Colossenses 2:9)."
    },

    {
        pergunta: "Qual perigo Paulo aponta em Colossenses 2:8?",
        alternativas: [
            "O estudo das Escrituras",
            "Ser levado cativo por filosofias e tradições humanas que não estão fundamentadas em Cristo",
            "A prática da oração",
            "A comunhão entre os cristãos"
        ],
        resposta: 1,
        explicacao: "Paulo alerta contra ensinamentos baseados em tradições humanas e princípios elementares do mundo, em contraste com Cristo (Colossenses 2:8)."
    },

    {
        pergunta: "O que significa buscar as coisas do alto em Colossenses 3:1-2?",
        alternativas: [
            "Abandonar todas as responsabilidades terrenas",
            "Orientar a vida segundo a realidade de Cristo e os valores do Reino de Deus",
            "Buscar exclusivamente experiências extraordinárias",
            "Desprezar a existência corporal"
        ],
        resposta: 1,
        explicacao: "Paulo relaciona a busca das coisas do alto à nova vida dos que ressuscitaram com Cristo (Colossenses 3:1-4)."
    },

    {
        pergunta: "Qual atitude deve substituir a mentira, segundo Colossenses 3:9-10?",
        alternativas: [
            "O silêncio permanente",
            "A vida do novo homem, renovado segundo a imagem daquele que o criou",
            "A competição entre os irmãos",
            "A defesa de interesses pessoais"
        ],
        resposta: 1,
        explicacao: "Paulo ensina que os cristãos devem abandonar o velho homem e revestir-se do novo, que se renova no conhecimento (Colossenses 3:9-10)."
    },

    {
        pergunta: "Como Paulo orienta os cristãos a realizarem suas atividades cotidianas?",
        alternativas: [
            "Somente quando houver reconhecimento público",
            "Como quem trabalha para o Senhor e não apenas para os homens",
            "Buscando exclusivamente vantagens materiais",
            "Evitando qualquer responsabilidade"
        ],
        resposta: 1,
        explicacao: "Paulo ensina que as atividades devem ser realizadas de coração, como serviço ao Senhor (Colossenses 3:23-24)."
    },

    {
        pergunta: "Qual recomendação Paulo apresenta sobre a maneira de falar com os de fora da comunidade?",
        alternativas: [
            "Falar sempre com agressividade",
            "Agir com sabedoria e manter uma palavra agradável e temperada com sal",
            "Evitar qualquer diálogo",
            "Utilizar apenas argumentos de autoridade"
        ],
        resposta: 1,
        explicacao: "Paulo recomenda sabedoria no relacionamento com os de fora e uma comunicação marcada pela graça (Colossenses 4:5-6)."
    }

];


const dificil = [

    {
        pergunta: "Qual é a importância do hino cristológico de Colossenses 1:15-20?",
        alternativas: [
            "Apresentar Cristo apenas como um exemplo moral",
            "Descrever a supremacia de Cristo sobre a criação e sua função na reconciliação",
            "Defender que Cristo pertence à ordem dos anjos",
            "Ensinar que a criação existe independentemente de Cristo"
        ],
        resposta: 1,
        explicacao: "O texto apresenta Cristo como agente e finalidade da criação, sustentador de todas as coisas e cabeça da Igreja, além de destacar sua obra reconciliadora (Colossenses 1:15-20)."
    },

    {
        pergunta: "Qual é o sentido da expressão 'primogênito de toda a criação' em Colossenses 1:15?",
        alternativas: [
            "Cristo foi necessariamente a primeira criatura produzida por Deus",
            "A expressão destaca a posição de supremacia e autoridade de Cristo sobre toda a criação",
            "Cristo pertence à mesma categoria dos seres humanos",
            "A expressão nega sua participação na criação"
        ],
        resposta: 1,
        explicacao: "O contexto seguinte afirma que todas as coisas foram criadas por meio dele e para ele, destacando sua supremacia sobre a criação (Colossenses 1:15-17)."
    },

    {
        pergunta: "Como Colossenses 1:24 deve ser compreendido no contexto da missão apostólica de Paulo?",
        alternativas: [
            "Paulo afirma que a morte de Cristo foi insuficiente para a salvação",
            "Paulo descreve seus sofrimentos ministeriais como participação no serviço em favor do corpo de Cristo",
            "Paulo afirma que o sofrimento humano substitui a cruz",
            "Paulo considera o sofrimento uma forma de conquistar autoridade política"
        ],
        resposta: 1,
        explicacao: "O texto relaciona os sofrimentos de Paulo ao seu ministério em favor da Igreja, sem afirmar que a obra redentora de Cristo seja insuficiente (Colossenses 1:24-25)."
    },

    {
        pergunta: "Qual é a relação entre a plenitude de Cristo e a condição dos cristãos em Colossenses 2:9-10?",
        alternativas: [
            "Os cristãos precisam buscar uma plenitude independente de Cristo",
            "Os cristãos encontram em Cristo a plenitude e não necessitam de poderes espirituais adicionais para completar sua união com ele",
            "A plenitude de Cristo está disponível somente aos apóstolos",
            "A plenitude depende de práticas secretas e conhecimentos reservados"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que a plenitude da divindade habita corporalmente em Cristo e que os cristãos foram completados nele (Colossenses 2:9-10)."
    },

    {
        pergunta: "Qual é a crítica de Paulo às práticas religiosas discutidas em Colossenses 2:16-23?",
        alternativas: [
            "Toda disciplina espiritual é necessariamente errada",
            "Práticas humanas não devem ser tratadas como fundamento da plenitude espiritual quando afastam da união com Cristo",
            "A observância de datas garante a salvação",
            "A severidade corporal é suficiente para transformar o coração"
        ],
        resposta: 1,
        explicacao: "Paulo questiona a imposição de regras alimentares, calendários e práticas ascéticas como fundamento de espiritualidade, destacando sua incapacidade de transformar profundamente a pessoa (Colossenses 2:16-23)."
    },

    {
        pergunta: "O que significa a afirmação de que os cristãos morreram e ressuscitaram com Cristo em Colossenses 3:1-4?",
        alternativas: [
            "Que a morte física já aconteceu para todos os cristãos",
            "Que sua identidade e orientação de vida estão vinculadas à morte e à ressurreição de Cristo",
            "Que o corpo humano perdeu qualquer importância",
            "Que a vida cristã não envolve transformação moral"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza a linguagem da participação na morte e ressurreição de Cristo para fundamentar uma nova maneira de viver (Colossenses 3:1-4)."
    },

    {
        pergunta: "Qual é a relação entre a renovação do novo homem e a superação de distinções humanas em Colossenses 3:10-11?",
        alternativas: [
            "A nova humanidade elimina toda diversidade cultural",
            "A nova humanidade relativiza distinções como grego e judeu, escravo e livre, pois Cristo é tudo em todos",
            "A nova humanidade estabelece a superioridade de um povo",
            "A renovação depende da posição social de cada pessoa"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que, na nova humanidade, as antigas distinções não determinam o pertencimento, pois Cristo é tudo e está em todos (Colossenses 3:10-11)."
    },

    {
        pergunta: "Por que a paz de Cristo deve governar o coração dos cristãos em Colossenses 3:15?",
        alternativas: [
            "Porque a paz substitui a necessidade de verdade",
            "Porque os cristãos foram chamados para viver como um só corpo, em uma comunidade marcada pela paz",
            "Porque a paz exige ausência de qualquer divergência",
            "Porque a paz depende exclusivamente de circunstâncias favoráveis"
        ],
        resposta: 1,
        explicacao: "Paulo relaciona a paz de Cristo ao chamado comunitário dos cristãos como membros de um só corpo (Colossenses 3:15)."
    },

    {
        pergunta: "Qual é a importância da expressão 'em nome do Senhor Jesus' em Colossenses 3:17?",
        alternativas: [
            "Restringe a autoridade de Cristo às atividades religiosas",
            "Indica que todas as palavras e ações devem estar submetidas à identidade e à autoridade de Cristo",
            "Transforma qualquer ação humana em algo automaticamente correto",
            "Refere-se apenas à utilização de uma fórmula verbal"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta Cristo como referência para a totalidade da vida, incluindo palavras, ações e gratidão a Deus (Colossenses 3:17)."
    },

    {
        pergunta: "Qual é a importância de Onésimo na conclusão de Colossenses?",
        alternativas: [
            "É apresentado como governador romano",
            "É identificado como irmão fiel e amado, relacionado à rede de colaboradores de Paulo",
            "É apresentado como adversário da comunidade",
            "É identificado como autor da carta"
        ],
        resposta: 1,
        explicacao: "Onésimo é mencionado junto de Tíquico como irmão fiel e amado, demonstrando a rede de relações e colaboradores ligada ao ministério de Paulo (Colossenses 4:7-9)."
    }

];


BIBLOS.cadastrarQuestionario("colossenses", "facil", facil);
BIBLOS.cadastrarQuestionario("colossenses", "intermediario", intermediario);
BIBLOS.cadastrarQuestionario("colossenses", "dificil", dificil);