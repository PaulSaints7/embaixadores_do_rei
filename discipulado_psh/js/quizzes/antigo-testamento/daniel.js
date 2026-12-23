/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: DANIEL

   Arquivo: js/quizzes/antigo-testamento/daniel.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   Total: 30 questões

   OBJETIVOS:
   - Conhecer o contexto do exílio babilônico.
   - Compreender as narrativas sobre Daniel e seus companheiros.
   - Estudar os sonhos e as visões proféticas.
   - Reconhecer os temas da soberania divina e da fidelidade.
   - Conhecer a linguagem apocalíptica do livro.
   - Refletir sobre a esperança da ressurreição e do Reino eterno.

========================================================== */


/* ==========================================================
   01. NÍVEL FÁCIL
========================================================== */

const facil = [

    {
        pergunta: "Em qual contexto histórico se desenvolve grande parte do livro de Daniel?",
        alternativas: [
            "Durante a conquista romana de Jerusalém",
            "Durante o exílio dos judeus na Babilônia",
            "Durante a peregrinação de Israel pelo deserto",
            "Durante a conquista de Canaã por Josué"
        ],
        resposta: 1,
        explicacao: "O livro apresenta acontecimentos relacionados à experiência dos judeus no exílio babilônico e aos impérios que sucederam a Babilônia (Daniel 1:1-2)."
    },

    {
        pergunta: "Quem foi levado para a Babilônia junto com outros jovens judeus e recebeu formação na corte real?",
        alternativas: [
            "Ezequiel",
            "Daniel",
            "Esdras",
            "Neemias"
        ],
        resposta: 1,
        explicacao: "Daniel foi levado para a Babilônia e escolhido, juntamente com outros jovens, para receber formação na corte do rei (Daniel 1:3-6)."
    },

    {
        pergunta: "Quais eram os nomes hebraicos dos três companheiros de Daniel conhecidos na Babilônia como Sadraque, Mesaque e Abede-Nego?",
        alternativas: [
            "Misael, Azarias e Hananias",
            "Elias, Eliseu e Samuel",
            "Josué, Calebe e Eleazar",
            "Gade, Aser e Naftali"
        ],
        resposta: 0,
        explicacao: "Hananias, Misael e Azarias receberam os nomes babilônicos Sadraque, Mesaque e Abede-Nego, respectivamente (Daniel 1:6-7)."
    },

    {
        pergunta: "O que Daniel decidiu não fazer em relação à comida e à bebida oferecidas pelo rei?",
        alternativas: [
            "Comer apenas alimentos trazidos de Jerusalém",
            "Contaminar-se com as iguarias do rei e com o vinho que ele bebia",
            "Recusar qualquer alimento durante três anos",
            "Alimentar-se exclusivamente de frutas"
        ],
        resposta: 1,
        explicacao: "Daniel decidiu não se contaminar com as iguarias e o vinho do rei, solicitando uma alimentação diferente (Daniel 1:8-16)."
    },

    {
        pergunta: "Qual rei teve um sonho com uma grande estátua que Daniel interpretou?",
        alternativas: [
            "Ciro",
            "Dario",
            "Nabucodonosor",
            "Belsazar"
        ],
        resposta: 2,
        explicacao: "Nabucodonosor teve um sonho com uma grande estátua, cuja interpretação foi revelada a Daniel por Deus (Daniel 2:1-45)."
    },

    {
        pergunta: "O que aconteceu com Sadraque, Mesaque e Abede-Nego quando se recusaram a adorar a estátua de ouro?",
        alternativas: [
            "Foram enviados para o exílio no Egito",
            "Foram lançados na fornalha de fogo ardente",
            "Foram condenados a trabalhar nas minas",
            "Foram presos na casa de Daniel"
        ],
        resposta: 1,
        explicacao: "Os três jovens foram lançados na fornalha por se recusarem a adorar a imagem erguida por Nabucodonosor (Daniel 3:13-23)."
    },

    {
        pergunta: "Qual animal aparece na narrativa de Daniel 6, quando Daniel é lançado na cova?",
        alternativas: [
            "Leões",
            "Ursos",
            "Lobos",
            "Serpentes"
        ],
        resposta: 0,
        explicacao: "Daniel foi lançado na cova dos leões por continuar orando a Deus, apesar do decreto real (Daniel 6:10-16)."
    },

    {
        pergunta: "Qual rei reconheceu, depois de uma experiência de humilhação, a soberania de Deus?",
        alternativas: [
            "Nabucodonosor",
            "Saul",
            "Herodes",
            "Faraó"
        ],
        resposta: 0,
        explicacao: "Nabucodonosor passou por uma experiência de humilhação e, ao final, reconheceu o domínio do Altíssimo sobre os reinos humanos (Daniel 4:28-37)."
    },

    {
        pergunta: "Quem interpretou a escrita misteriosa que apareceu na parede durante o banquete de Belsazar?",
        alternativas: [
            "Jeremias",
            "Daniel",
            "Moisés",
            "Ezequiel"
        ],
        resposta: 1,
        explicacao: "Daniel foi chamado para interpretar a inscrição na parede, anunciando o juízo sobre o reino de Belsazar (Daniel 5:5-28)."
    },

    {
        pergunta: "Qual importante esperança aparece em Daniel 12:2?",
        alternativas: [
            "A reconstrução imediata do templo de Salomão",
            "A ressurreição dos mortos, uns para a vida eterna e outros para vergonha",
            "O retorno de Israel ao Egito",
            "A destruição definitiva de toda a criação"
        ],
        resposta: 1,
        explicacao: "Daniel 12:2 apresenta uma das declarações mais explícitas do Antigo Testamento sobre a ressurreição dos mortos e o destino eterno."
    }

];


/* ==========================================================
   02. NÍVEL INTERMEDIÁRIO
========================================================== */

const intermediario = [

    {
        pergunta: "Por que Daniel e seus companheiros receberam novos nomes na corte babilônica?",
        alternativas: [
            "Porque os nomes hebraicos eram proibidos em todas as regiões do império",
            "Porque foram inseridos na estrutura administrativa e cultural da corte, recebendo nomes babilônicos",
            "Porque decidiram abandonar voluntariamente sua identidade israelita",
            "Porque os nomes foram escolhidos por sacerdotes de Jerusalém"
        ],
        resposta: 1,
        explicacao: "A mudança de nomes fazia parte da integração dos jovens à corte babilônica e de seu processo de formação (Daniel 1:3-7)."
    },

    {
        pergunta: "Na interpretação da estátua de Nabucodonosor, o que representa a pedra que destrói a imagem e se transforma em um grande monte?",
        alternativas: [
            "A restauração do império egípcio",
            "O Reino estabelecido pelo Deus dos céus, que jamais será destruído",
            "A expansão militar da Babilônia",
            "A reconstrução das muralhas de Jerusalém"
        ],
        resposta: 1,
        explicacao: "Daniel interpreta a pedra como o Reino de Deus, que destruirá os reinos humanos e permanecerá para sempre (Daniel 2:34-35, 44-45)."
    },

    {
        pergunta: "Qual foi o principal motivo da condenação dos três companheiros de Daniel na narrativa da fornalha?",
        alternativas: [
            "Eles se recusaram a pagar os impostos reais",
            "Eles se recusaram a adorar a imagem de ouro levantada por Nabucodonosor",
            "Eles tentaram fugir da Babilônia",
            "Eles conspiraram contra os governadores"
        ],
        resposta: 1,
        explicacao: "A acusação foi fundamentada na recusa dos três jovens em prestar adoração à imagem de ouro (Daniel 3:12)."
    },

    {
        pergunta: "Qual é a principal mensagem teológica do sonho de Nabucodonosor em Daniel 4?",
        alternativas: [
            "Os reis possuem autoridade absoluta sobre todos os povos",
            "Deus governa sobre os reinos humanos e pode humilhar os soberbos",
            "A sabedoria humana é suficiente para governar o mundo",
            "A Babilônia permaneceria eternamente como império"
        ],
        resposta: 1,
        explicacao: "O capítulo ensina que o Altíssimo domina sobre os reinos humanos e concede autoridade a quem deseja (Daniel 4:17, 25, 32)."
    },

    {
        pergunta: "Qual foi o significado da expressão 'Mene, Mene, Tequel e Parsim' interpretada por Daniel?",
        alternativas: [
            "O anúncio de uma aliança entre Babilônia e Pérsia",
            "A declaração de que o reino de Belsazar havia sido contado, pesado e dividido",
            "A promessa de reconstrução do templo",
            "O anúncio do nascimento de um novo rei em Jerusalém"
        ],
        resposta: 1,
        explicacao: "Daniel interpretou a inscrição como anúncio do juízo divino: o reino havia sido contado, pesado e entregue aos medos e persas (Daniel 5:25-28)."
    },

    {
        pergunta: "Por que Daniel foi lançado na cova dos leões durante o governo de Dario?",
        alternativas: [
            "Porque se recusou a servir no governo",
            "Porque continuou orando a Deus apesar do decreto que proibia petições a qualquer pessoa além do rei",
            "Porque destruiu os ídolos do palácio",
            "Porque se recusou a interpretar os sonhos reais"
        ],
        resposta: 1,
        explicacao: "Daniel manteve sua prática de oração, mesmo diante do decreto que proibia dirigir petições a qualquer pessoa ou deus durante determinado período (Daniel 6:6-13)."
    },

    {
        pergunta: "Na visão de Daniel 7, o que representam as quatro grandes bestas que sobem do mar?",
        alternativas: [
            "Quatro sacerdotes de Israel",
            "Quatro reinos ou poderes políticos sucessivos",
            "Quatro rios do jardim do Éden",
            "Quatro tribos do Reino do Sul"
        ],
        resposta: 1,
        explicacao: "As quatro bestas representam quatro reis ou reinos que se levantariam sobre a terra (Daniel 7:17, 23)."
    },

    {
        pergunta: "Quem é apresentado em Daniel 7:13-14 como alguém semelhante a um filho do homem?",
        alternativas: [
            "Um personagem que recebe domínio, glória e reino do Ancião de Dias",
            "Um sacerdote que reconstrói o templo",
            "Um rei babilônico que conquista Jerusalém",
            "Um profeta que anuncia a destruição de Nínive"
        ],
        resposta: 0,
        explicacao: "A figura semelhante a um filho do homem recebe domínio, glória e um reino eterno, ao qual todos os povos devem servir (Daniel 7:13-14)."
    },

    {
        pergunta: "Qual é o assunto principal da oração de Daniel em Daniel 9?",
        alternativas: [
            "A conquista militar da Babilônia",
            "A confissão dos pecados de Israel e o pedido de misericórdia e restauração",
            "A escolha de um novo rei para Jerusalém",
            "A construção de um novo palácio"
        ],
        resposta: 1,
        explicacao: "Daniel confessa os pecados do povo e suplica pela misericórdia divina e pela restauração de Jerusalém (Daniel 9:3-19)."
    },

    {
        pergunta: "Qual acontecimento futuro é apresentado em Daniel 12:1-3?",
        alternativas: [
            "A reconstrução das muralhas de Jericó",
            "Um tempo de angústia, seguido de livramento e ressurreição",
            "A volta dos israelitas para o Egito",
            "A coroação de Nabucodonosor como rei de Jerusalém"
        ],
        resposta: 1,
        explicacao: "A visão anuncia um tempo de angústia, o livramento daqueles inscritos no livro e a ressurreição dos mortos (Daniel 12:1-3)."
    }

];


/* ==========================================================
   03. NÍVEL DIFÍCIL
========================================================== */

const dificil = [

    {
        pergunta: "Qual característica estrutural importante aparece na composição do livro de Daniel?",
        alternativas: [
            "Todo o livro foi escrito exclusivamente em grego",
            "O livro apresenta seções em hebraico e em aramaico",
            "O livro foi escrito integralmente em latim",
            "O livro não apresenta nenhuma divisão linguística"
        ],
        resposta: 1,
        explicacao: "Daniel 1:1–2:4a e 8:1–12:13 estão em hebraico, enquanto Daniel 2:4b–7:28 está em aramaico, característica importante para o estudo literário do livro."
    },

    {
        pergunta: "Qual é a principal mensagem teológica da sequência de impérios apresentada em Daniel 2 e 7?",
        alternativas: [
            "Os impérios humanos são manifestações permanentes da vontade divina",
            "Os poderes políticos são temporários e estão sujeitos à soberania de Deus",
            "A história humana é governada exclusivamente pelo acaso",
            "O Reino de Deus depende da estabilidade dos impérios terrenos"
        ],
        resposta: 1,
        explicacao: "As visões apresentam a sucessão e a transitoriedade dos poderes humanos diante do domínio definitivo de Deus (Daniel 2:44; 7:9-14)."
    },

    {
        pergunta: "Qual é o significado da figura do Ancião de Dias em Daniel 7?",
        alternativas: [
            "Representa um rei humano que governa a Babilônia",
            "É uma representação divina associada à autoridade, eternidade e julgamento",
            "Representa um sacerdote responsável pelos sacrifícios",
            "É o nome dado ao quarto animal da visão"
        ],
        resposta: 1,
        explicacao: "O Ancião de Dias aparece como figura de autoridade celestial, assentado para julgar os poderes representados pelas bestas (Daniel 7:9-10)."
    },

    {
        pergunta: "Qual é a importância da figura semelhante a um filho do homem em Daniel 7:13-14 para a teologia cristã?",
        alternativas: [
            "Ela é utilizada exclusivamente para descrever Nabucodonosor",
            "Ela se relaciona à linguagem utilizada por Jesus para falar de sua identidade e autoridade",
            "Ela representa somente o sacerdócio levítico",
            "Ela descreve a reconstrução do templo por Zorobabel"
        ],
        resposta: 1,
        explicacao: "Jesus utiliza a expressão 'Filho do Homem' em contextos que evocam Daniel 7, especialmente ao falar de autoridade, glória e vindicação (Mateus 26:64; Marcos 14:62)."
    },

    {
        pergunta: "Qual é o principal desafio interpretativo relacionado às setenta semanas de Daniel 9:24-27?",
        alternativas: [
            "Determinar o número de tribos que participaram da conquista de Canaã",
            "Compreender a estrutura temporal e a identificação dos acontecimentos e personagens da profecia",
            "Reconstruir a genealogia completa dos reis egípcios",
            "Determinar a quantidade de sacrifícios oferecidos no deserto"
        ],
        resposta: 1,
        explicacao: "A profecia das setenta semanas possui diferentes interpretações quanto à sua cronologia, aos personagens envolvidos e ao cumprimento dos acontecimentos anunciados."
    },

    {
        pergunta: "Qual cuidado hermenêutico é necessário ao estudar as visões de Daniel sobre os animais e os impérios?",
        alternativas: [
            "Interpretar cada animal como uma criatura zoológica literal",
            "Considerar o gênero apocalíptico, o simbolismo político e o contexto histórico das visões",
            "Ignorar as explicações fornecidas pelo próprio livro",
            "Tratar todas as imagens como acontecimentos sem relação com a história"
        ],
        resposta: 1,
        explicacao: "A literatura apocalíptica utiliza imagens simbólicas para comunicar realidades históricas e teológicas. Daniel 7:17 e 7:23 apresenta explicações para as bestas e os reinos."
    },

    {
        pergunta: "Qual relação existe entre Daniel 12:2 e o desenvolvimento da esperança escatológica no Antigo Testamento?",
        alternativas: [
            "O texto nega qualquer possibilidade de vida após a morte",
            "O texto apresenta explicitamente a ressurreição dos mortos e a distinção entre destinos eternos",
            "O texto trata exclusivamente da restauração econômica de Jerusalém",
            "O texto ensina que todos os mortos retornarão imediatamente à vida terrena"
        ],
        resposta: 1,
        explicacao: "Daniel 12:2 apresenta a ressurreição de muitos dos que dormem no pó da terra, uns para a vida eterna e outros para vergonha e desprezo eterno."
    },

    {
        pergunta: "Qual é a relação entre Daniel 10 e a compreensão bíblica dos conflitos espirituais?",
        alternativas: [
            "O capítulo apresenta uma visão na qual conflitos entre poderes espirituais aparecem associados aos acontecimentos envolvendo reinos humanos",
            "O capítulo afirma que os acontecimentos políticos não possuem qualquer dimensão espiritual",
            "O capítulo descreve exclusivamente uma guerra entre os exércitos de Israel e Moabe",
            "O capítulo apresenta uma lista de anjos responsáveis pela construção do templo"
        ],
        resposta: 0,
        explicacao: "Daniel 10 apresenta referências ao príncipe do reino da Pérsia, a Miguel e a conflitos espirituais relacionados à compreensão das realidades históricas."
    },

    {
        pergunta: "Qual é a importância de Miguel em Daniel 10:13, 10:21 e 12:1?",
        alternativas: [
            "É apresentado como um governante humano da Pérsia",
            "É apresentado como um príncipe celestial associado à proteção do povo de Deus",
            "É identificado como o sumo sacerdote de Jerusalém",
            "É o nome dado ao rei que sucede Nabucodonosor"
        ],
        resposta: 1,
        explicacao: "Miguel é apresentado como um dos principais príncipes celestiais e como o grande príncipe que se levanta em favor do povo de Daniel (Daniel 10:13, 21; 12:1)."
    },

    {
        pergunta: "Qual síntese representa melhor a mensagem teológica do livro de Daniel?",
        alternativas: [
            "A fidelidade a Deus depende da ausência de perseguição e dificuldades",
            "Deus permanece soberano sobre a história, sustenta seus servos em meio à perseguição e estabelecerá um Reino eterno",
            "Os impérios humanos possuem autoridade definitiva sobre o destino do povo de Deus",
            "A sabedoria humana é suficiente para compreender todos os mistérios da história"
        ],
        resposta: 1,
        explicacao: "Daniel apresenta a soberania de Deus sobre os reinos, a fidelidade em tempos de perseguição e a esperança no estabelecimento definitivo do Reino divino (Daniel 2:44; 3:17-18; 7:13-14)."
    }

];


/* ==========================================================
   04. CADASTRO DOS QUESTIONÁRIOS
========================================================== */

BIBLOS.cadastrarQuestionario("daniel", "facil", facil);

BIBLOS.cadastrarQuestionario("daniel", "intermediario", intermediario);

BIBLOS.cadastrarQuestionario("daniel", "dificil", dificil);


/* ==========================================================
   FIM DO QUESTIONÁRIO — DANIEL
========================================================== */