/* =====================================================
   BIBLOS — JORNADA DO NOVO TESTAMENTO
   LIVRO: GÁLATAS

   10 questões por nível
   Fácil | Intermediário | Difícil
===================================================== */

const facil = [

    {
        pergunta: "Quem é tradicionalmente identificado como autor da Carta aos Gálatas?",
        alternativas: [
            "Pedro",
            "Paulo",
            "João",
            "Tiago"
        ],
        resposta: 1,
        explicacao: "Paulo se identifica como apóstolo na saudação inicial da carta (Gálatas 1:1)."
    },

    {
        pergunta: "A quem Paulo dirige sua carta?",
        alternativas: [
            "Aos cristãos de Roma",
            "Às igrejas da Galácia",
            "À igreja de Corinto",
            "Aos cristãos de Éfeso"
        ],
        resposta: 1,
        explicacao: "A carta é dirigida às igrejas da Galácia (Gálatas 1:2)."
    },

    {
        pergunta: "Qual era uma das principais preocupações de Paulo ao escrever aos gálatas?",
        alternativas: [
            "A construção de um templo",
            "A defesa do verdadeiro evangelho",
            "A organização de uma viagem missionária",
            "A escolha de um novo rei"
        ],
        resposta: 1,
        explicacao: "Paulo demonstra preocupação porque alguns estavam se afastando do evangelho de Cristo (Gálatas 1:6-9)."
    },

    {
        pergunta: "Segundo Gálatas 2:20, quem vive no cristão?",
        alternativas: [
            "A tradição dos antepassados",
            "A lei de Moisés",
            "Cristo",
            "O poder dos governantes"
        ],
        resposta: 2,
        explicacao: "Paulo afirma: 'Cristo vive em mim' (Gálatas 2:20)."
    },

    {
        pergunta: "Segundo Gálatas 3:6, quem creu em Deus e isso lhe foi atribuído como justiça?",
        alternativas: [
            "Moisés",
            "Abraão",
            "Davi",
            "Isaías"
        ],
        resposta: 1,
        explicacao: "Paulo utiliza o exemplo de Abraão, que creu em Deus e teve sua fé considerada como justiça (Gálatas 3:6)."
    },

    {
        pergunta: "Segundo Gálatas 3:26, os cristãos são filhos de Deus mediante:",
        alternativas: [
            "A descendência familiar",
            "A observância de costumes nacionais",
            "A fé em Cristo Jesus",
            "A posição social"
        ],
        resposta: 2,
        explicacao: "Paulo ensina que todos são filhos de Deus mediante a fé em Cristo Jesus (Gálatas 3:26)."
    },

    {
        pergunta: "Qual fruto do Espírito aparece em Gálatas 5?",
        alternativas: [
            "Orgulho",
            "Inveja",
            "Amor",
            "Ambição"
        ],
        resposta: 2,
        explicacao: "O amor é apresentado como parte do fruto do Espírito (Gálatas 5:22)."
    },

    {
        pergunta: "Segundo Gálatas 5:16, os cristãos devem andar:",
        alternativas: [
            "Segundo os desejos da carne",
            "Segundo o Espírito",
            "Segundo as riquezas",
            "Segundo os costumes políticos"
        ],
        resposta: 1,
        explicacao: "Paulo ensina que andar pelo Espírito impede que a pessoa satisfaça os desejos da carne (Gálatas 5:16)."
    },

    {
        pergunta: "Segundo Gálatas 6:2, os cristãos devem:",
        alternativas: [
            "Ignorar as dificuldades dos outros",
            "Levar as cargas uns dos outros",
            "Buscar reconhecimento pessoal",
            "Evitar qualquer relacionamento"
        ],
        resposta: 1,
        explicacao: "Paulo ensina que levar as cargas uns dos outros cumpre a lei de Cristo (Gálatas 6:2)."
    },

    {
        pergunta: "Segundo Gálatas 6:10, a quem devemos fazer o bem?",
        alternativas: [
            "Somente aos nossos familiares",
            "Somente aos membros da mesma comunidade",
            "A todos, especialmente aos da família da fé",
            "Apenas às pessoas influentes"
        ],
        resposta: 2,
        explicacao: "Paulo recomenda fazer o bem a todos, especialmente aos que pertencem à família da fé (Gálatas 6:10)."
    }

];


const intermediario = [

    {
        pergunta: "Por que Paulo afirma que seu apostolado não veio da parte de homens?",
        alternativas: [
            "Porque rejeitava qualquer forma de comunidade",
            "Porque seu chamado e comissão procediam de Jesus Cristo e de Deus Pai",
            "Porque nunca conheceu outros apóstolos",
            "Porque desejava fundar uma religião independente"
        ],
        resposta: 1,
        explicacao: "Paulo fundamenta sua autoridade apostólica em Jesus Cristo e em Deus Pai, que o ressuscitou dentre os mortos (Gálatas 1:1)."
    },

    {
        pergunta: "Segundo Gálatas 1:11-12, como Paulo recebeu o evangelho que anunciava?",
        alternativas: [
            "Por meio de uma tradição filosófica",
            "Por instrução dos sacerdotes de Jerusalém",
            "Por revelação de Jesus Cristo",
            "Por decisão de uma assembleia romana"
        ],
        resposta: 2,
        explicacao: "Paulo afirma que não recebeu o evangelho de origem humana, mas mediante revelação de Jesus Cristo (Gálatas 1:11-12)."
    },

    {
        pergunta: "Qual foi o motivo principal da repreensão de Paulo a Pedro em Antioquia?",
        alternativas: [
            "Pedro havia abandonado a pregação pública",
            "Pedro deixou de comer com gentios por receio do grupo ligado à circuncisão",
            "Pedro havia recusado uma viagem missionária",
            "Pedro discordava da ressurreição de Cristo"
        ],
        resposta: 1,
        explicacao: "Paulo confrontou Pedro porque seu comportamento estava comprometendo a verdade do evangelho e a comunhão entre judeus e gentios (Gálatas 2:11-14)."
    },

    {
        pergunta: "Segundo Gálatas 2:16, como uma pessoa é justificada?",
        alternativas: [
            "Pelas obras da Lei, independentemente da fé",
            "Pela descendência de Abraão",
            "Mediante a fé em Jesus Cristo",
            "Pela posição religiosa que ocupa"
        ],
        resposta: 2,
        explicacao: "Paulo ensina que a justificação não acontece pelas obras da Lei, mas mediante a fé em Jesus Cristo (Gálatas 2:16)."
    },

    {
        pergunta: "Na argumentação de Gálatas 3, qual papel a Lei exerceu até a chegada de Cristo?",
        alternativas: [
            "Substituiu definitivamente a promessa",
            "Serviu como tutor até Cristo",
            "Eliminou a necessidade da fé",
            "Tornou desnecessária a promessa feita a Abraão"
        ],
        resposta: 1,
        explicacao: "Paulo descreve a Lei como tutora até Cristo, para que os seres humanos fossem justificados pela fé (Gálatas 3:24-25)."
    },

    {
        pergunta: "Qual promessa feita a Abraão é destacada por Paulo em Gálatas 3?",
        alternativas: [
            "A promessa de um império militar",
            "A promessa de que todas as nações seriam abençoadas nele",
            "A promessa de que nunca haveria sofrimento",
            "A promessa de que Israel dominaria todos os povos"
        ],
        resposta: 1,
        explicacao: "Paulo relaciona a promessa feita a Abraão à bênção destinada a todas as nações em Cristo (Gálatas 3:8)."
    },

    {
        pergunta: "Em Gálatas 4, como Paulo descreve a condição dos que recebem a adoção em Cristo?",
        alternativas: [
            "Continuam sendo escravos sem herança",
            "Tornam-se filhos e herdeiros",
            "Tornam-se independentes de Deus",
            "Recebem autoridade política sobre os povos"
        ],
        resposta: 1,
        explicacao: "Paulo ensina que, por meio da adoção, os cristãos deixam a condição de escravos e se tornam filhos e herdeiros (Gálatas 4:4-7)."
    },

    {
        pergunta: "Na alegoria apresentada em Gálatas 4, quais mulheres representam duas alianças?",
        alternativas: [
            "Raquel e Lia",
            "Rute e Noemi",
            "Agar e Sara",
            "Marta e Maria"
        ],
        resposta: 2,
        explicacao: "Paulo utiliza Agar e Sara em uma alegoria relacionada às duas alianças (Gálatas 4:21-31)."
    },

    {
        pergunta: "O que Paulo ensina sobre a liberdade cristã em Gálatas 5:13?",
        alternativas: [
            "Que ela permite viver de maneira egoísta",
            "Que ela deve ser usada para servir uns aos outros em amor",
            "Que elimina qualquer responsabilidade moral",
            "Que dispensa a comunhão com outros cristãos"
        ],
        resposta: 1,
        explicacao: "A liberdade cristã não deve ser utilizada como oportunidade para a carne, mas como ocasião para servir em amor (Gálatas 5:13)."
    },

    {
        pergunta: "Segundo Gálatas 6:8, o que colhe aquele que semeia para o Espírito?",
        alternativas: [
            "Corrupção",
            "Honra política",
            "Vida eterna",
            "Riqueza garantida"
        ],
        resposta: 2,
        explicacao: "Paulo afirma que quem semeia para o Espírito colherá do Espírito a vida eterna (Gálatas 6:8)."
    }

];


const dificil = [

    {
        pergunta: "Qual era o problema teológico central enfrentado por Paulo nas igrejas da Galácia?",
        alternativas: [
            "A negação da existência de Deus",
            "A tentativa de exigir a circuncisão e a observância da Lei como condição para a plena pertença ao povo de Deus",
            "A rejeição da ressurreição corporal de Jesus",
            "A defesa da adoração aos imperadores romanos"
        ],
        resposta: 1,
        explicacao: "Paulo combate a imposição da circuncisão e de exigências da Lei aos gentios como condição para sua plena aceitação no povo de Deus (Gálatas 5:2-6)."
    },

    {
        pergunta: "Qual é a importância do episódio de Antioquia em Gálatas 2 para o argumento de Paulo?",
        alternativas: [
            "Demonstra que a autoridade apostólica dependia do poder romano",
            "Revela que a conduta comunitária pode contradizer a verdade do evangelho",
            "Estabelece que judeus e gentios deveriam manter comunidades completamente separadas",
            "Mostra que a circuncisão era obrigatória para todos os cristãos"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que a atitude de Pedro não correspondia à verdade do evangelho, pois prejudicava a comunhão entre judeus e gentios (Gálatas 2:11-14)."
    },

    {
        pergunta: "Ao utilizar Abraão como exemplo em Gálatas 3, Paulo procura demonstrar que:",
        alternativas: [
            "A promessa divina depende exclusivamente da observância da Lei mosaica",
            "A fé antecede a Lei mosaica e está relacionada à bênção prometida às nações",
            "A descendência física é suficiente para a justificação",
            "A promessa feita a Abraão foi anulada pela Lei"
        ],
        resposta: 1,
        explicacao: "Paulo argumenta que Abraão foi considerado justo pela fé e que a promessa precedeu a Lei, apontando para a bênção das nações em Cristo (Gálatas 3:6-18)."
    },

    {
        pergunta: "Qual é a função da expressão 'maldição da Lei' em Gálatas 3:13?",
        alternativas: [
            "Ensinar que a Lei foi criada por uma divindade maligna",
            "Apresentar Cristo como aquele que assumiu a maldição para resgatar os que estavam sob ela",
            "Afirmar que todas as pessoas que conheciam a Lei estavam condenadas sem exceção",
            "Defender que a morte de Cristo foi apenas simbólica"
        ],
        resposta: 1,
        explicacao: "Paulo apresenta Cristo como aquele que nos resgatou da maldição da Lei ao tornar-se maldição por nós (Gálatas 3:13)."
    },

    {
        pergunta: "Em Gálatas 3:28, qual é a consequência da união com Cristo para as distinções mencionadas por Paulo?",
        alternativas: [
            "As diferenças sociais e culturais deixam de existir em todos os sentidos",
            "As distinções deixam de determinar o status de pertencimento e unidade em Cristo",
            "A identidade de judeus e gentios deve ser eliminada culturalmente",
            "A posição econômica passa a determinar a maturidade espiritual"
        ],
        resposta: 1,
        explicacao: "Paulo afirma que, em Cristo, as distinções entre judeu e grego, escravo e livre, homem e mulher não estabelecem diferentes níveis de pertencimento à comunidade cristã (Gálatas 3:28)."
    },

    {
        pergunta: "Qual é o significado da expressão 'Aba, Pai' em Gálatas 4:6?",
        alternativas: [
            "Uma fórmula de autoridade política",
            "Uma expressão de intimidade filial produzida pelo Espírito",
            "Um título exclusivo dos sacerdotes de Israel",
            "Uma referência ao pai biológico de Jesus"
        ],
        resposta: 1,
        explicacao: "O Espírito do Filho é enviado ao coração dos cristãos, levando-os a clamar 'Aba, Pai', expressão de relacionamento filial com Deus (Gálatas 4:6)."
    },

    {
        pergunta: "Qual é a relação entre liberdade e amor na argumentação de Gálatas 5?",
        alternativas: [
            "A liberdade elimina a necessidade de amar",
            "O amor é uma forma de escravidão incompatível com a fé",
            "A liberdade cristã encontra expressão no serviço amoroso ao próximo",
            "O amor é necessário apenas para os líderes da comunidade"
        ],
        resposta: 2,
        explicacao: "Paulo apresenta a liberdade cristã como oportunidade para servir uns aos outros em amor, resumindo a Lei no mandamento de amar o próximo (Gálatas 5:13-14)."
    },

    {
        pergunta: "Por que Paulo utiliza a expressão 'fruto do Espírito' no singular?",
        alternativas: [
            "Porque existe somente uma virtude cristã",
            "Porque apresenta um conjunto integrado de características produzidas pelo Espírito",
            "Porque todas as virtudes são idênticas",
            "Porque os cristãos devem desenvolver apenas uma característica de cada vez"
        ],
        resposta: 1,
        explicacao: "A expressão apresenta uma unidade de caráter formada por diversas qualidades, como amor, alegria, paz e domínio próprio (Gálatas 5:22-23)."
    },

    {
        pergunta: "O que significa 'crucificar a carne' em Gálatas 5:24?",
        alternativas: [
            "Desprezar o corpo físico como algo intrinsecamente mau",
            "Abandonar a vida social e familiar",
            "Romper com as paixões e desejos que se opõem à vida conduzida pelo Espírito",
            "Buscar sofrimento físico como condição para a salvação"
        ],
        resposta: 2,
        explicacao: "Paulo descreve a ruptura com as paixões e desejos da carne como característica daqueles que pertencem a Cristo (Gálatas 5:24)."
    },

    {
        pergunta: "Qual é o sentido da expressão 'nova criação' em Gálatas 6:15?",
        alternativas: [
            "A reconstrução física do templo de Jerusalém",
            "A transformação da identidade humana em Cristo, para além da importância atribuída à circuncisão ou à incircuncisão",
            "A criação de uma nova instituição política",
            "A substituição da criação material por uma realidade exclusivamente espiritual"
        ],
        resposta: 1,
        explicacao: "Paulo declara que, em Cristo, o decisivo não é a circuncisão nem a incircuncisão, mas a nova criação (Gálatas 6:15)."
    }

];


BIBLOS.cadastrarQuestionario("galatas", "facil", facil);
BIBLOS.cadastrarQuestionario("galatas", "intermediario", intermediario);
BIBLOS.cadastrarQuestionario("galatas", "dificil", dificil);