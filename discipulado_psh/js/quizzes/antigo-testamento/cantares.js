/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: CANTARES DE SALOMÃO

   Arquivo: js/quizzes/antigo-testamento/cantares.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   Total: 30 questões

   OBJETIVOS:
   - Compreender o conteúdo poético de Cantares.
   - Reconhecer suas imagens, personagens e temas.
   - Estudar o amor, o desejo e a fidelidade.
   - Conhecer as principais interpretações do livro.
   - Relacionar sua mensagem ao conjunto das Escrituras.

========================================================== */


/* ==========================================================
   01. NÍVEL FÁCIL
========================================================== */

const facil = [

    {
        pergunta: "Qual é o gênero literário predominante no livro de Cantares?",
        alternativas: [
            "Literatura profética",
            "Poesia amorosa",
            "Literatura apocalíptica",
            "Narrativa histórica"
        ],
        resposta: 1,
        explicacao: "Cantares é uma coleção de poemas que celebra o amor e a união entre os amantes."
    },

    {
        pergunta: "A quem é tradicionalmente associado o livro de Cantares em seu título?",
        alternativas: [
            "Moisés",
            "Davi",
            "Salomão",
            "Isaías"
        ],
        resposta: 2,
        explicacao: "O título tradicional apresenta Cantares como o cântico dos cânticos de Salomão (Cantares 1:1)."
    },

    {
        pergunta: "Qual é um dos principais temas desenvolvidos em Cantares?",
        alternativas: [
            "A conquista militar de Israel",
            "O amor entre os amantes",
            "A construção do tabernáculo",
            "O julgamento das nações"
        ],
        resposta: 1,
        explicacao: "O livro apresenta poeticamente o amor, o desejo, a admiração e a união entre os amantes."
    },

    {
        pergunta: "Como a mulher amada é frequentemente apresentada em Cantares?",
        alternativas: [
            "Como uma personagem sem voz",
            "Como uma mulher que expressa seus sentimentos e desejos",
            "Como uma rainha que governa Israel",
            "Como uma profetisa que anuncia o exílio"
        ],
        resposta: 1,
        explicacao: "A mulher possui voz ativa nos poemas, expressando seu amor, sua admiração e seu desejo (Cantares 1:2-4; 2:8-17)."
    },

    {
        pergunta: "Qual imagem natural aparece frequentemente na poesia de Cantares?",
        alternativas: [
            "Desertos cobertos de neve",
            "Rios congelados",
            "Jardins, flores e vinhas",
            "Vulcões e terremotos"
        ],
        resposta: 2,
        explicacao: "Jardins, flores, vinhas e paisagens naturais compõem parte importante da linguagem poética do livro (Cantares 2:11-13; 4:12-16)."
    },

    {
        pergunta: "Qual declaração aparece em Cantares 2:16?",
        alternativas: [
            "O Senhor é o meu pastor",
            "O meu amado é meu, e eu sou dele",
            "O justo viverá pela fé",
            "O temor do Senhor é o princípio da sabedoria"
        ],
        resposta: 1,
        explicacao: "Cantares 2:16 expressa a reciprocidade e a pertença amorosa entre os amantes."
    },

    {
        pergunta: "Que animal é mencionado na comparação poética do amado em Cantares 2:9?",
        alternativas: [
            "Leão",
            "Cervo",
            "Águia",
            "Cavalo"
        ],
        resposta: 1,
        explicacao: "O amado é comparado a um gamo ou jovem cervo, imagem associada à agilidade e à beleza."
    },

    {
        pergunta: "Qual estação do ano é evocada em Cantares 2:11-13?",
        alternativas: [
            "O inverno que nunca termina",
            "A primavera",
            "O outono",
            "A estação das tempestades"
        ],
        resposta: 1,
        explicacao: "O fim do inverno e o florescimento da natureza simbolizam a chegada de um novo tempo."
    },

    {
        pergunta: "Que imagem é utilizada para representar a força do amor em Cantares 8:6?",
        alternativas: [
            "A força de um exército",
            "A força da morte",
            "A força do ouro",
            "A força dos reis"
        ],
        resposta: 1,
        explicacao: "Cantares 8:6 afirma que o amor é forte como a morte, destacando sua intensidade."
    },

    {
        pergunta: "O que Cantares 8:7 afirma sobre as muitas águas?",
        alternativas: [
            "Que podem apagar completamente o amor",
            "Que podem comprar o amor",
            "Que não podem apagar o amor",
            "Que representam a sabedoria humana"
        ],
        resposta: 2,
        explicacao: "O texto declara que muitas águas não podem apagar o amor, nem os rios afogá-lo (Cantares 8:7)."
    }

];


/* ==========================================================
   02. NÍVEL INTERMEDIÁRIO
========================================================== */

const intermediario = [

    {
        pergunta: "Por que Cantares é considerado um livro singular dentro do Antigo Testamento?",
        alternativas: [
            "Porque apresenta uma cronologia dos reis de Israel",
            "Porque desenvolve sua mensagem principalmente por meio da poesia amorosa",
            "Porque contém exclusivamente leis cerimoniais",
            "Porque descreve as viagens missionárias dos profetas"
        ],
        resposta: 1,
        explicacao: "Cantares se distingue por sua poesia amorosa, sem apresentar uma narrativa histórica ou uma exposição legislativa convencional."
    },

    {
        pergunta: "Qual característica literária é especialmente importante para interpretar Cantares?",
        alternativas: [
            "A interpretação literal de todas as comparações",
            "O reconhecimento de metáforas, imagens sensoriais e linguagem poética",
            "A eliminação das referências à natureza",
            "A leitura do livro como uma lista cronológica de acontecimentos"
        ],
        resposta: 1,
        explicacao: "O livro utiliza metáforas, comparações, imagens sensoriais e recursos poéticos que devem ser interpretados dentro de seu gênero literário."
    },

    {
        pergunta: "Em Cantares 4:12, a mulher é comparada a quê?",
        alternativas: [
            "Uma vinha abandonada",
            "Um jardim fechado e uma fonte selada",
            "Uma cidade cercada por inimigos",
            "Uma árvore sem frutos"
        ],
        resposta: 1,
        explicacao: "A imagem do jardim fechado e da fonte selada expressa exclusividade e intimidade amorosa."
    },

    {
        pergunta: "Qual é o significado mais adequado da expressão 'não desperteis nem acordeis o amor, até que queira', repetida em Cantares?",
        alternativas: [
            "Uma proibição de qualquer relacionamento amoroso",
            "Uma advertência poética para não antecipar o amor fora de seu tempo",
            "Uma declaração de que o amor é sempre prejudicial",
            "Uma ordem para abandonar os sentimentos"
        ],
        resposta: 1,
        explicacao: "A expressão aparece como uma advertência poética sobre respeitar o tempo apropriado do amor (Cantares 2:7; 3:5; 8:4)."
    },

    {
        pergunta: "Qual aspecto da personagem feminina merece destaque na estrutura do livro?",
        alternativas: [
            "Sua completa ausência de iniciativa",
            "Sua participação ativa na expressão do amor e do desejo",
            "Sua função exclusiva como personagem política",
            "Seu silêncio diante do amado"
        ],
        resposta: 1,
        explicacao: "A mulher fala, procura o amado, descreve seus sentimentos e manifesta seus desejos, ocupando posição expressiva na poesia."
    },

    {
        pergunta: "O que a imagem da vinha em Cantares pode representar dentro da linguagem poética do livro?",
        alternativas: [
            "Somente uma referência à produção de impostos",
            "Imagens relacionadas à beleza, ao desejo, à fecundidade e ao cuidado",
            "Uma representação exclusiva da guerra",
            "A condenação de toda atividade agrícola"
        ],
        resposta: 1,
        explicacao: "A vinha aparece em diferentes contextos poéticos, associada à fertilidade, ao desejo e ao cuidado (Cantares 1:6; 2:15; 7:12)."
    },

    {
        pergunta: "Qual afirmação descreve melhor a relação entre Cantares e a literatura sapiencial bíblica?",
        alternativas: [
            "Cantares não possui nenhuma relação com a tradição sapiencial",
            "Sua associação tradicional com Salomão e sua reflexão sobre a experiência humana o aproximam da tradição sapiencial",
            "Cantares é um livro exclusivamente legislativo",
            "O livro substitui os ensinamentos de Provérbios"
        ],
        resposta: 1,
        explicacao: "Cantares é tradicionalmente associado a Salomão e integra o conjunto dos livros poéticos e sapienciais na organização cristã do Antigo Testamento."
    },

    {
        pergunta: "Qual é a importância da declaração de Cantares 8:6-7 para a compreensão do amor?",
        alternativas: [
            "O amor pode ser adquirido por qualquer preço",
            "O amor é apresentado como poderoso, persistente e impossível de comprar",
            "O amor depende exclusivamente da riqueza",
            "O amor desaparece diante de qualquer dificuldade"
        ],
        resposta: 1,
        explicacao: "O poema apresenta o amor como uma força intensa, que não pode ser apagada pelas águas nem comprada com riquezas."
    },

    {
        pergunta: "Como a tradição judaica frequentemente interpretou Cantares?",
        alternativas: [
            "Como uma narrativa sobre a conquista de Canaã",
            "Como uma alegoria do amor entre Deus e Israel",
            "Como um tratado sobre a administração do templo",
            "Como uma profecia sobre o reinado de Ciro"
        ],
        resposta: 1,
        explicacao: "Uma importante tradição judaica compreendeu o amor entre os amantes como figura da relação de aliança entre Deus e Israel."
    },

    {
        pergunta: "Qual interpretação cristã tradicional relaciona Cantares à pessoa de Cristo?",
        alternativas: [
            "O amor entre os amantes pode ser lido tipologicamente como imagem do amor entre Cristo e sua Igreja",
            "O livro apresenta diretamente a genealogia de Jesus",
            "O livro descreve os milagres realizados por Jesus na Galileia",
            "Cantares é uma narrativa histórica da crucificação"
        ],
        resposta: 0,
        explicacao: "Na tradição cristã, o amor dos amantes foi frequentemente interpretado como imagem espiritual do amor de Cristo pela Igreja, em diálogo com textos como Efésios 5:25-32."
    }

];


/* ==========================================================
   03. NÍVEL DIFÍCIL
========================================================== */

const dificil = [

    {
        pergunta: "Qual é uma das principais dificuldades hermenêuticas na interpretação de Cantares?",
        alternativas: [
            "Determinar a sequência dos reis do Reino do Norte",
            "Compreender a relação entre seu sentido poético literal e suas interpretações alegóricas e teológicas",
            "Identificar as leis sacerdotais que regulam os sacrifícios",
            "Reconstruir as viagens de Paulo pelo Mediterrâneo"
        ],
        resposta: 1,
        explicacao: "A interpretação de Cantares envolve o reconhecimento de sua poesia amorosa e a avaliação cuidadosa das leituras alegóricas desenvolvidas nas tradições judaica e cristã."
    },

    {
        pergunta: "Qual posição interpretativa reconhece o amor humano como tema legítimo e central de Cantares?",
        alternativas: [
            "A interpretação que considera o livro exclusivamente uma profecia política",
            "A interpretação que reconhece o valor da poesia amorosa em seu próprio contexto literário",
            "A interpretação que elimina todas as referências ao corpo",
            "A interpretação que considera o livro uma coleção de leis sacerdotais"
        ],
        resposta: 1,
        explicacao: "Uma leitura histórico-literária reconhece que Cantares celebra o amor humano, a atração e a intimidade, sem exigir que cada imagem seja transformada em alegoria."
    },

    {
        pergunta: "Qual é a importância teológica de reconhecer a dimensão corporal e afetiva do amor em Cantares?",
        alternativas: [
            "Demonstrar que a dimensão física é incompatível com a espiritualidade bíblica",
            "Reconhecer que a experiência amorosa e corporal faz parte da existência humana criada por Deus",
            "Ensinar que os sentimentos substituem a obediência a Deus",
            "Defender que o casamento não possui dimensão relacional"
        ],
        resposta: 1,
        explicacao: "A poesia de Cantares valoriza a beleza, o corpo, o desejo e a intimidade, permitindo reconhecer a dignidade da dimensão corporal da experiência humana."
    },

    {
        pergunta: "Qual é a relação entre a imagem do amor forte como a morte e a linguagem de Cantares 8:6?",
        alternativas: [
            "O poema apresenta uma comparação hiperbólica que expressa a intensidade e a força do amor",
            "O texto ensina que o amor elimina literalmente a mortalidade",
            "A passagem afirma que a morte é uma ilusão",
            "O texto estabelece uma doutrina sobre a ressurreição dos mortos"
        ],
        resposta: 0,
        explicacao: "A comparação poética utiliza a força da morte para comunicar a intensidade do amor e sua resistência diante das adversidades."
    },

    {
        pergunta: "Em Cantares 8:7, por que a impossibilidade de comprar o amor é teologicamente significativa?",
        alternativas: [
            "Porque estabelece o preço obrigatório do casamento",
            "Porque apresenta o amor como uma realidade que não pode ser reduzida a uma mercadoria",
            "Porque proíbe toda forma de propriedade",
            "Porque ensina que os bens materiais são sempre pecaminosos"
        ],
        resposta: 1,
        explicacao: "O poema contrasta a riqueza material com o valor do amor, afirmando que nenhuma fortuna pode comprá-lo."
    },

    {
        pergunta: "Como a leitura alegórica de Cantares deve ser avaliada em relação ao seu sentido literário?",
        alternativas: [
            "A alegoria deve eliminar necessariamente o significado amoroso dos poemas",
            "A leitura alegórica faz parte da história da interpretação, mas deve ser distinguida do sentido literário imediato",
            "A alegoria é a única interpretação possível e historicamente comprovada",
            "O sentido literário deve ser descartado por completo"
        ],
        resposta: 1,
        explicacao: "A tradição alegórica é historicamente importante, mas não deve apagar o caráter poético e amoroso do texto em seu contexto literário."
    },

    {
        pergunta: "Qual relação intertextual pode ser estabelecida entre Cantares e Gênesis 2:23-24?",
        alternativas: [
            "Ambos tratam exclusivamente da organização política de Israel",
            "Ambos permitem refletir sobre a união entre homem e mulher no contexto da criação",
            "Ambos apresentam leis sobre a construção do templo",
            "Ambos narram a libertação dos hebreus do Egito"
        ],
        resposta: 1,
        explicacao: "Gênesis apresenta a união entre homem e mulher na criação, enquanto Cantares celebra poeticamente o amor e a intimidade entre os amantes."
    },

    {
        pergunta: "Qual cuidado deve ser observado ao relacionar Cantares 8:6-7 com a doutrina cristã do amor?",
        alternativas: [
            "Ignorar o sentido original do poema e utilizar apenas interpretações posteriores",
            "Reconhecer primeiro o sentido poético do texto e, depois, estabelecer relações teológicas coerentes com o restante das Escrituras",
            "Considerar que toda expressão poética constitui uma afirmação doutrinária literal",
            "Concluir que o livro apresenta uma sistematização completa da doutrina cristã do amor"
        ],
        resposta: 1,
        explicacao: "A interpretação responsável respeita o gênero e o contexto original, estabelecendo relações teológicas sem atribuir ao texto afirmações que ele não desenvolve diretamente."
    },

    {
        pergunta: "Qual característica da estrutura de Cantares dificulta sua leitura como uma narrativa linear convencional?",
        alternativas: [
            "A presença de poemas, diálogos, mudanças de voz e imagens que não formam necessariamente uma sequência cronológica explícita",
            "A ausência completa de personagens",
            "A apresentação de uma genealogia detalhada",
            "A utilização exclusiva de discursos jurídicos"
        ],
        resposta: 0,
        explicacao: "Cantares apresenta uma composição poética marcada por diálogos, vozes alternadas, repetições e imagens, sem uma narrativa linear claramente estabelecida."
    },

    {
        pergunta: "Qual síntese expressa melhor a contribuição de Cantares para a compreensão bíblica do amor?",
        alternativas: [
            "O amor é apresentado como uma fraqueza que deve ser eliminada da experiência humana",
            "O amor humano, em sua beleza, reciprocidade, desejo e fidelidade, é celebrado por meio de uma poesia que também inspirou profundas leituras teológicas",
            "O amor é definido exclusivamente como obediência a autoridades políticas",
            "O livro ensina que a riqueza é a principal medida de uma relação amorosa"
        ],
        resposta: 1,
        explicacao: "Cantares celebra o amor humano por meio de imagens poéticas intensas e, ao longo da história, também inspirou reflexões judaicas e cristãs sobre o amor divino."
    }

];


/* ==========================================================
   04. CADASTRO DOS QUESTIONÁRIOS
========================================================== */

BIBLOS.cadastrarQuestionario("cantares", "facil", facil);

BIBLOS.cadastrarQuestionario("cantares", "intermediario", intermediario);

BIBLOS.cadastrarQuestionario("cantares", "dificil", dificil);


/* ==========================================================
   FIM DO QUESTIONÁRIO — CANTARES
========================================================== */