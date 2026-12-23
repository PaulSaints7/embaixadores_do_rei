/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: LAMENTAÇÕES

   Arquivo: js/quizzes/antigo-testamento/lamentacoes.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   Total: 30 questões

   OBJETIVOS:
   - Conhecer o contexto histórico da destruição de Jerusalém.
   - Compreender a estrutura poética do livro.
   - Reconhecer os temas do sofrimento, juízo e arrependimento.
   - Estudar a esperança na misericórdia e fidelidade de Deus.
   - Compreender a importância do lamento na espiritualidade bíblica.
   - Relacionar a mensagem do livro ao conjunto das Escrituras.

========================================================== */


/* ==========================================================
   01. NÍVEL FÁCIL
========================================================== */

const facil = [

    {
        pergunta: "Qual acontecimento histórico está diretamente relacionado ao livro de Lamentações?",
        alternativas: [
            "A construção do templo de Salomão",
            "A destruição de Jerusalém pelos babilônios",
            "A conquista de Canaã por Josué",
            "A reconstrução dos muros de Jerusalém por Neemias"
        ],
        resposta: 1,
        explicacao: "Lamentações expressa o sofrimento provocado pela destruição de Jerusalém e do templo pelos babilônios, em 586 a.C. (Lamentações 1:1-4; 2:1-9)."
    },

    {
        pergunta: "Quantos capítulos possui o livro de Lamentações?",
        alternativas: [
            "Três",
            "Quatro",
            "Cinco",
            "Sete"
        ],
        resposta: 2,
        explicacao: "Lamentações possui cinco capítulos, cada um organizado como um poema."
    },

    {
        pergunta: "A qual profeta a tradição judaica e cristã frequentemente associa o livro de Lamentações?",
        alternativas: [
            "Isaías",
            "Jeremias",
            "Ezequiel",
            "Daniel"
        ],
        resposta: 1,
        explicacao: "A tradição atribui Lamentações a Jeremias, embora o próprio livro não identifique explicitamente seu autor."
    },

    {
        pergunta: "Qual cidade aparece como personagem central do sofrimento descrito no livro?",
        alternativas: [
            "Samaria",
            "Nínive",
            "Jerusalém",
            "Damasco"
        ],
        resposta: 2,
        explicacao: "Jerusalém é apresentada poeticamente como uma cidade devastada, abandonada e enlutada após a destruição (Lamentações 1:1-2)."
    },

    {
        pergunta: "Qual império destruiu Jerusalém no contexto histórico de Lamentações?",
        alternativas: [
            "O Império Assírio",
            "O Império Babilônico",
            "O Império Persa",
            "O Império Romano"
        ],
        resposta: 1,
        explicacao: "O exército babilônico, sob o governo de Nabucodonosor, conquistou Jerusalém e destruiu o templo (2 Reis 25:8-10)."
    },

    {
        pergunta: "Qual declaração de esperança aparece em Lamentações 3:22-23?",
        alternativas: [
            "As misericórdias do Senhor não têm fim e renovam-se a cada manhã",
            "O homem não precisa mais de Deus",
            "Jerusalém jamais enfrentará dificuldades",
            "A riqueza é a garantia da felicidade"
        ],
        resposta: 0,
        explicacao: "O poeta declara que as misericórdias do Senhor não se esgotam e que sua fidelidade se renova a cada manhã (Lamentações 3:22-23)."
    },

    {
        pergunta: "Qual sentimento predomina em grande parte do livro?",
        alternativas: [
            "Triunfo militar",
            "Alegria pelas conquistas territoriais",
            "Lamento e tristeza pela destruição",
            "Orgulho pelas riquezas acumuladas"
        ],
        resposta: 2,
        explicacao: "O livro é marcado pelo luto, pela dor e pela lamentação diante da destruição de Jerusalém e do sofrimento de seus habitantes."
    },

    {
        pergunta: "Qual expressão aparece em Lamentações 3:24?",
        alternativas: [
            "O Senhor é a minha porção",
            "O Senhor é o meu escudo de bronze",
            "O Senhor é a minha espada",
            "O Senhor é a minha fortaleza de ouro"
        ],
        resposta: 0,
        explicacao: "O autor declara que o Senhor é sua porção e, por isso, espera nele (Lamentações 3:24)."
    },

    {
        pergunta: "Qual prática espiritual é demonstrada pelo livro de Lamentações?",
        alternativas: [
            "A negação de toda forma de sofrimento",
            "A expressão sincera da dor diante de Deus",
            "A substituição da oração por rituais políticos",
            "O abandono definitivo da esperança"
        ],
        resposta: 1,
        explicacao: "Lamentações demonstra que o sofrimento pode ser levado a Deus por meio do choro, da oração e da expressão sincera da dor."
    },

    {
        pergunta: "Qual é a principal mensagem de esperança apresentada no livro?",
        alternativas: [
            "A misericórdia e a fidelidade de Deus permanecem mesmo em meio ao sofrimento",
            "O povo nunca mais enfrentará consequências por seus pecados",
            "A força militar de Judá reconstruirá tudo imediatamente",
            "A riqueza de Jerusalém será restaurada sem qualquer intervenção divina"
        ],
        resposta: 0,
        explicacao: "Mesmo diante da devastação, o livro reafirma a esperança na misericórdia, na compaixão e na fidelidade do Senhor (Lamentações 3:22-26)."
    }

];


/* ==========================================================
   02. NÍVEL INTERMEDIÁRIO
========================================================== */

const intermediario = [

    {
        pergunta: "Qual característica literária marca os capítulos 1, 2 e 4 de Lamentações?",
        alternativas: [
            "São poemas escritos em forma de narrativa histórica contínua",
            "São poemas acrósticos organizados segundo as letras do alfabeto hebraico",
            "São listas de genealogias dos reis de Judá",
            "São discursos em prosa dirigidos exclusivamente aos sacerdotes"
        ],
        resposta: 1,
        explicacao: "Os capítulos 1, 2 e 4 apresentam estruturas acrósticas baseadas nas 22 letras do alfabeto hebraico."
    },

    {
        pergunta: "O que caracteriza especialmente o capítulo 3 de Lamentações?",
        alternativas: [
            "É um poema acróstico no qual cada letra hebraica inicia três versos consecutivos",
            "É uma genealogia dos descendentes de Davi",
            "É uma narrativa sobre a construção do templo",
            "É uma profecia sobre a conquista do Egito"
        ],
        resposta: 0,
        explicacao: "O capítulo 3 possui 66 versículos, organizados em grupos de três versos para cada uma das 22 letras do alfabeto hebraico."
    },

    {
        pergunta: "Como Jerusalém é personificada em Lamentações 1?",
        alternativas: [
            "Como uma cidade que celebra sua prosperidade",
            "Como uma mulher viúva e abandonada, que lamenta sua condição",
            "Como uma rainha que conquista outras nações",
            "Como uma guerreira que derrota os babilônios"
        ],
        resposta: 1,
        explicacao: "Jerusalém é retratada como uma mulher viúva e solitária, imagem poética que expressa a perda de sua antiga posição e a devastação sofrida (Lamentações 1:1)."
    },

    {
        pergunta: "Qual relação o livro estabelece entre a destruição de Jerusalém e a infidelidade do povo?",
        alternativas: [
            "A destruição é apresentada como um acontecimento sem qualquer dimensão espiritual",
            "O sofrimento é interpretado, em parte, como consequência do pecado e da violação da aliança",
            "A queda da cidade é atribuída exclusivamente à fraqueza econômica",
            "O livro afirma que Jerusalém foi destruída por cumprir fielmente a vontade de Deus"
        ],
        resposta: 1,
        explicacao: "Lamentações reconhece que a infidelidade e a desobediência do povo estão relacionadas ao juízo experimentado por Jerusalém (Lamentações 1:5, 8, 18)."
    },

    {
        pergunta: "O que Lamentações 2 destaca sobre a destruição do templo?",
        alternativas: [
            "Que o templo permaneceu intacto durante a invasão",
            "Que a destruição do santuário representou uma profunda expressão do juízo divino",
            "Que o templo foi transferido para a Babilônia",
            "Que os sacerdotes reconstruíram imediatamente o santuário"
        ],
        resposta: 1,
        explicacao: "O capítulo descreve a devastação do santuário e a interrupção da vida religiosa de Jerusalém como parte da experiência de juízo (Lamentações 2:6-7)."
    },

    {
        pergunta: "Qual é a importância de Lamentações 3:21-26 dentro do livro?",
        alternativas: [
            "Apresenta uma mudança de perspectiva, na qual o poeta recorda a misericórdia de Deus e encontra motivos para esperar",
            "Anuncia a conquista militar da Babilônia por Judá",
            "Descreve a construção de um novo palácio",
            "Afirma que o sofrimento humano não possui importância"
        ],
        resposta: 0,
        explicacao: "Nesse trecho, o poeta recorda a fidelidade e a misericórdia do Senhor, encontrando esperança em meio à aflição."
    },

    {
        pergunta: "O que significa a afirmação de Lamentações 3:33 de que Deus não aflige de bom grado nem entristece os filhos dos homens?",
        alternativas: [
            "Que Deus jamais permite qualquer sofrimento",
            "Que a aflição não representa seu prazer último, revelando uma distinção entre o juízo e sua disposição misericordiosa",
            "Que o sofrimento é sempre uma ilusão",
            "Que Deus não possui autoridade para julgar as nações"
        ],
        resposta: 1,
        explicacao: "O texto apresenta a aflição como algo que não constitui o prazer último de Deus, destacando sua compaixão mesmo no contexto do juízo (Lamentações 3:31-33)."
    },

    {
        pergunta: "Qual orientação aparece em Lamentações 3:26?",
        alternativas: [
            "É bom esperar em silêncio pela salvação do Senhor",
            "É necessário abandonar toda esperança",
            "A força humana deve substituir a confiança em Deus",
            "O povo deve procurar vingança imediatamente"
        ],
        resposta: 0,
        explicacao: "O poeta declara que é bom aguardar em silêncio a salvação do Senhor, expressando confiança paciente em Deus (Lamentações 3:26)."
    },

    {
        pergunta: "Qual realidade social é denunciada em Lamentações 5?",
        alternativas: [
            "A prosperidade dos comerciantes estrangeiros",
            "A humilhação, a opressão e o sofrimento dos sobreviventes",
            "A expansão das fronteiras de Judá",
            "A construção de novas cidades fortificadas"
        ],
        resposta: 1,
        explicacao: "O último capítulo descreve a humilhação, a exploração, a fome e a perda de dignidade vividas pelos sobreviventes da catástrofe (Lamentações 5:1-18)."
    },

    {
        pergunta: "Como termina o livro de Lamentações?",
        alternativas: [
            "Com a descrição da reconstrução completa de Jerusalém",
            "Com um apelo para que Deus restaure seu povo e renove seus dias",
            "Com a coroação de um novo rei",
            "Com a celebração da vitória sobre a Babilônia"
        ],
        resposta: 1,
        explicacao: "O livro termina com uma oração que pede a restauração do povo e questiona se Deus o teria rejeitado definitivamente (Lamentações 5:19-22)."
    }

];


/* ==========================================================
   03. NÍVEL DIFÍCIL
========================================================== */

const dificil = [

    {
        pergunta: "Qual é a importância da estrutura acróstica de Lamentações para sua interpretação literária?",
        alternativas: [
            "Ela demonstra que o livro é uma narrativa cronológica sem recursos poéticos",
            "Ela organiza a expressão do sofrimento dentro de uma estrutura alfabética, conferindo forma literária ao lamento",
            "Ela elimina a dimensão emocional dos poemas",
            "Ela indica que cada capítulo foi escrito por um rei diferente"
        ],
        resposta: 1,
        explicacao: "A estrutura acróstica organiza os poemas segundo o alfabeto hebraico, oferecendo uma forma literária elaborada para expressar a dor e a devastação."
    },

    {
        pergunta: "Qual cuidado teológico deve ser observado ao interpretar o sofrimento em Lamentações?",
        alternativas: [
            "Concluir que todo sofrimento individual é consequência direta de um pecado específico",
            "Reconhecer o contexto histórico do juízo sobre Judá sem transformar a experiência de Jerusalém em uma explicação universal para todo sofrimento humano",
            "Negar que o livro relacione pecado e juízo",
            "Afirmar que Deus é indiferente à dor dos seres humanos"
        ],
        resposta: 1,
        explicacao: "Lamentações relaciona a catástrofe de Jerusalém à infidelidade da comunidade, mas isso não autoriza generalizar que toda pessoa que sofre esteja sendo punida por um pecado específico."
    },

    {
        pergunta: "Qual é o significado teológico da expressão 'as misericórdias do Senhor' em Lamentações 3:22?",
        alternativas: [
            "A misericórdia divina é apresentada como fundamento da preservação e da esperança do povo em meio ao juízo",
            "A misericórdia significa que o pecado não possui consequências",
            "A misericórdia depende exclusivamente da força política de Israel",
            "A misericórdia é apresentada como uma característica exclusiva dos reis"
        ],
        resposta: 0,
        explicacao: "A afirmação aponta para a compaixão de Deus como fundamento da esperança, mesmo depois da devastação provocada pelo juízo."
    },

    {
        pergunta: "Como deve ser interpretada a tensão entre a esperança de Lamentações 3 e a angústia expressa no capítulo 5?",
        alternativas: [
            "Como uma contradição que torna o livro incoerente",
            "Como a coexistência de confiança em Deus e sofrimento ainda não resolvido",
            "Como uma prova de que o autor abandonou sua fé",
            "Como uma indicação de que o capítulo 5 foi escrito antes do capítulo 1"
        ],
        resposta: 1,
        explicacao: "O livro não apresenta uma resolução fácil para a dor. A esperança na misericórdia divina convive com a realidade de uma comunidade que ainda sofre e clama por restauração."
    },

    {
        pergunta: "Qual é a importância de Lamentações 3:31-32 para a compreensão da relação entre juízo e misericórdia?",
        alternativas: [
            "O texto afirma que Deus rejeita eternamente todos os que sofrem",
            "O texto reconhece a possibilidade de aflição, mas afirma que Deus não rejeita para sempre e que sua compaixão é grande",
            "O texto ensina que o juízo divino nunca possui finalidade alguma",
            "O texto declara que a misericórdia depende da ausência de arrependimento"
        ],
        resposta: 1,
        explicacao: "O poeta reconhece a realidade do sofrimento, mas afirma que Deus não rejeita para sempre e que sua misericórdia acompanha sua compaixão (Lamentações 3:31-32)."
    },

    {
        pergunta: "Qual relação pode ser estabelecida entre Lamentações e a teologia da aliança?",
        alternativas: [
            "O livro ignora completamente a relação entre Deus e Israel",
            "A catástrofe é compreendida à luz da infidelidade do povo à aliança, enquanto a oração final expressa esperança na misericórdia de Deus",
            "O livro ensina que a aliança foi estabelecida exclusivamente com a Babilônia",
            "A aliança é apresentada apenas como um acordo comercial"
        ],
        resposta: 1,
        explicacao: "A linguagem de culpa, juízo e súplica presente em Lamentações deve ser compreendida no contexto da relação de aliança entre Deus e seu povo."
    },

    {
        pergunta: "Qual é a importância da oração final de Lamentações 5:19-22?",
        alternativas: [
            "Ela encerra o livro com uma resposta definitiva sobre a restauração imediata",
            "Ela reafirma a soberania de Deus e apresenta um apelo comunitário por restauração, sem esconder a tensão da dor",
            "Ela declara que Jerusalém nunca pertenceu ao povo de Deus",
            "Ela anuncia que os sobreviventes não precisam mais orar"
        ],
        resposta: 1,
        explicacao: "A oração reconhece que Deus permanece entronizado para sempre e suplica pela restauração do povo, terminando com uma pergunta dolorosa sobre a extensão de sua rejeição."
    },

    {
        pergunta: "Qual característica de Lamentações contribui para uma teologia bíblica do lamento?",
        alternativas: [
            "O livro apresenta o lamento como expressão legítima de fé, permitindo que a comunidade leve sua dor e suas perguntas a Deus",
            "O livro proíbe a expressão de tristeza diante de Deus",
            "O livro ensina que a fé verdadeira exige ausência de sofrimento emocional",
            "O livro substitui a oração por silêncio permanente"
        ],
        resposta: 0,
        explicacao: "Lamentações demonstra que a fé bíblica não exige esconder a dor: o sofrimento pode ser expresso diante de Deus por meio de oração, confissão e súplica."
    },

    {
        pergunta: "Qual relação literária e teológica pode ser estabelecida entre Lamentações e o livro de Jeremias?",
        alternativas: [
            "Ambos apresentam contextos completamente distintos e sem relação histórica",
            "Ambos estão relacionados à crise de Judá, à ameaça babilônica, à queda de Jerusalém e à reflexão sobre o juízo divino",
            "Ambos foram escritos exclusivamente para celebrar a prosperidade de Jerusalém",
            "Ambos descrevem a conquista de Canaã por Israel"
        ],
        resposta: 1,
        explicacao: "Jeremias anuncia o juízo que se aproxima e Lamentações expressa a dor provocada pela catástrofe, formando um importante conjunto de reflexão sobre a queda de Jerusalém."
    },

    {
        pergunta: "Qual síntese representa melhor a mensagem teológica de Lamentações?",
        alternativas: [
            "A dor deve ser negada para preservar a fé",
            "O juízo de Deus é levado a sério, o sofrimento é expresso honestamente e a esperança permanece fundamentada na misericórdia e fidelidade do Senhor",
            "A destruição de Jerusalém demonstra que Deus perdeu o controle da história",
            "A restauração depende exclusivamente do poder militar dos sobreviventes"
        ],
        resposta: 1,
        explicacao: "Lamentações une reconhecimento do pecado, experiência real do sofrimento, súplica comunitária e esperança na misericórdia de Deus (Lamentações 3:22-26; 5:19-22)."
    }

];


/* ==========================================================
   04. CADASTRO DOS QUESTIONÁRIOS
========================================================== */

BIBLOS.cadastrarQuestionario("lamentacoes", "facil", facil);

BIBLOS.cadastrarQuestionario("lamentacoes", "intermediario", intermediario);

BIBLOS.cadastrarQuestionario("lamentacoes", "dificil", dificil);


/* ==========================================================
   FIM DO QUESTIONÁRIO — LAMENTAÇÕES
========================================================== */