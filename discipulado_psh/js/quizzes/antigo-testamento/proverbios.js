/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: PROVÉRBIOS

   Arquivo: js/quizzes/antigo-testamento/proverbios.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   Total: 30 questões

   Cada questão contém:
   - Enunciado
   - Quatro alternativas
   - Uma resposta correta
   - Explicação com referência bíblica

   Cadastro imediato para carregamento dinâmico.
========================================================== */

(function () {

    "use strict";

    if (!window.BIBLOS) {
        console.error("BIBLOS: sistema principal não encontrado.");
        return;
    }


    /* ======================================================
       01. NÍVEL FÁCIL
       Conhecimento geral do livro, seus temas e ensinamentos.
    ====================================================== */

    const facil = [

        {
            pergunta: "Qual é o tema fundamental apresentado em Provérbios 1:7?",
            alternativas: [
                "A riqueza é o princípio de toda sabedoria",
                "O temor do Senhor é o princípio do conhecimento",
                "A força física é superior à inteligência",
                "O sucesso depende exclusivamente da experiência"
            ],
            resposta: 1,
            explicacao: "Provérbios apresenta o temor do Senhor como princípio do conhecimento, enquanto os insensatos desprezam a sabedoria e a instrução (Provérbios 1:7)."
        },

        {
            pergunta: "Qual personagem é tradicionalmente associado à maior parte dos provérbios do livro?",
            alternativas: [
                "Moisés",
                "Davi",
                "Salomão",
                "Samuel"
            ],
            resposta: 2,
            explicacao: "Grande parte dos provérbios é associada a Salomão, embora o livro também contenha coleções atribuídas a outros sábios (Provérbios 1:1; 10:1; 25:1)."
        },

        {
            pergunta: "Segundo Provérbios 3:5, em quem o ser humano deve confiar?",
            alternativas: [
                "Exclusivamente em sua própria capacidade intelectual",
                "No Senhor, de todo o coração",
                "Na riqueza acumulada",
                "Na opinião da maioria"
            ],
            resposta: 1,
            explicacao: "O texto ensina a confiar no Senhor de todo o coração e a não depender exclusivamente do próprio entendimento (Provérbios 3:5)."
        },

        {
            pergunta: "O que Provérbios 4:23 ensina sobre o coração?",
            alternativas: [
                "Que deve ser ignorado nas decisões",
                "Que dele procedem as fontes da vida e, por isso, deve ser guardado",
                "Que não possui relação com o comportamento",
                "Que deve ser orientado somente pelos sentimentos"
            ],
            resposta: 1,
            explicacao: "O coração deve ser guardado acima de tudo, pois dele procedem as fontes da vida (Provérbios 4:23)."
        },

        {
            pergunta: "Segundo Provérbios 6:6, qual animal é apresentado como exemplo de diligência?",
            alternativas: [
                "O leão",
                "A águia",
                "A formiga",
                "O cavalo"
            ],
            resposta: 2,
            explicacao: "O texto convida o preguiçoso a observar a formiga e aprender com sua diligência e organização (Provérbios 6:6-8)."
        },

        {
            pergunta: "Qual é a atitude recomendada em Provérbios 15:1?",
            alternativas: [
                "Responder à ira com palavras ainda mais duras",
                "Evitar qualquer tipo de diálogo",
                "Dar uma resposta branda para desviar o furor",
                "Responder imediatamente sem refletir"
            ],
            resposta: 2,
            explicacao: "Uma resposta branda desvia o furor, enquanto uma palavra dura provoca a ira (Provérbios 15:1)."
        },

        {
            pergunta: "O que Provérbios 16:18 ensina sobre o orgulho?",
            alternativas: [
                "O orgulho sempre conduz à prosperidade",
                "A soberba precede a ruína, e a altivez do espírito precede a queda",
                "O orgulho é necessário para adquirir sabedoria",
                "A humildade impede o desenvolvimento pessoal"
            ],
            resposta: 1,
            explicacao: "O provérbio adverte que a soberba precede a destruição e a altivez do espírito precede a queda (Provérbios 16:18)."
        },

        {
            pergunta: "Segundo Provérbios 18:21, qual é o poder da língua?",
            alternativas: [
                "A língua não produz consequências",
                "A língua possui poder de vida e de morte",
                "A língua serve exclusivamente para transmitir informações",
                "A língua não influencia os relacionamentos"
            ],
            resposta: 1,
            explicacao: "O texto afirma que a morte e a vida estão no poder da língua, e aqueles que a amam comerão do seu fruto (Provérbios 18:21)."
        },

        {
            pergunta: "O que Provérbios 22:6 ensina sobre a formação da criança?",
            alternativas: [
                "Que a educação deve ser completamente evitada",
                "Que a criança deve ser ensinada no caminho em que deve andar",
                "Que somente a experiência adulta produz sabedoria",
                "Que a formação moral não possui importância"
            ],
            resposta: 1,
            explicacao: "O provérbio destaca a importância da instrução desde a infância, orientando a criança no caminho em que deve andar (Provérbios 22:6)."
        },

        {
            pergunta: "Segundo Provérbios 31, qual característica é destacada na mulher virtuosa?",
            alternativas: [
                "A dependência exclusiva de sua aparência",
                "A preguiça e a negligência",
                "A força, a dignidade, a sabedoria e o temor do Senhor",
                "A busca constante por reconhecimento público"
            ],
            resposta: 2,
            explicacao: "A mulher descrita em Provérbios 31 é apresentada como trabalhadora, sábia, generosa, forte e temente ao Senhor (Provérbios 31:10-31)."
        }

    ];


    /* ======================================================
       02. NÍVEL INTERMEDIÁRIO
       Compreensão literária, moral e prática dos provérbios.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual é a finalidade apresentada em Provérbios 1:2-4?",
            alternativas: [
                "Ensinar exclusivamente técnicas de administração financeira",
                "Proporcionar sabedoria, instrução, entendimento e prudência",
                "Registrar a história dos reis de Israel",
                "Apresentar somente regras para o culto religioso"
            ],
            resposta: 1,
            explicacao: "O livro declara que foi escrito para ensinar sabedoria, instrução, compreensão de palavras de entendimento, justiça, juízo e equidade (Provérbios 1:2-4)."
        },

        {
            pergunta: "O que significa a expressão 'temor do Senhor' no contexto da literatura sapiencial?",
            alternativas: [
                "Um pavor irracional que impede qualquer relacionamento com Deus",
                "Uma postura de reverência, submissão e reconhecimento da autoridade divina",
                "Uma obrigação exclusivamente cerimonial",
                "Uma forma de evitar qualquer responsabilidade humana"
            ],
            resposta: 1,
            explicacao: "O temor do Senhor representa uma atitude de reverência e submissão a Deus, constituindo o fundamento da verdadeira sabedoria (Provérbios 1:7; 9:10)."
        },

        {
            pergunta: "Qual é a principal advertência de Provérbios 1:10-19?",
            alternativas: [
                "Contra a influência de companheiros que convidam à violência e à exploração",
                "Contra a prática de atividades comerciais",
                "Contra a aquisição de conhecimento",
                "Contra o trabalho realizado em grupo"
            ],
            resposta: 0,
            explicacao: "O texto adverte contra a sedução de pessoas que procuram envolver o jovem em violência, roubo e obtenção injusta de riquezas (Provérbios 1:10-19)."
        },

        {
            pergunta: "Qual é a relação entre sabedoria e disciplina em Provérbios 12:1?",
            alternativas: [
                "A disciplina é apresentada como algo inútil",
                "A pessoa que ama a disciplina ama o conhecimento, enquanto quem rejeita a repreensão demonstra insensatez",
                "A sabedoria depende exclusivamente da idade",
                "A disciplina deve ser aplicada somente aos governantes"
            ],
            resposta: 1,
            explicacao: "Provérbios apresenta a disposição para receber correção como característica de quem deseja adquirir conhecimento (Provérbios 12:1)."
        },

        {
            pergunta: "O que Provérbios 11:1 ensina sobre a honestidade nos negócios?",
            alternativas: [
                "Que qualquer estratégia comercial é válida quando produz lucro",
                "Que pesos desonestos são abomináveis ao Senhor, enquanto pesos justos lhe agradam",
                "Que a honestidade é necessária apenas em transações religiosas",
                "Que o lucro deve ser buscado independentemente da justiça"
            ],
            resposta: 1,
            explicacao: "O provérbio condena a desonestidade nas medidas comerciais e apresenta a justiça como algo agradável ao Senhor (Provérbios 11:1)."
        },

        {
            pergunta: "Qual é o ensinamento central de Provérbios 13:20?",
            alternativas: [
                "As amizades não influenciam o comportamento humano",
                "Quem anda com sábios tende a adquirir sabedoria, enquanto a companhia dos insensatos traz consequências prejudiciais",
                "A sabedoria deve ser desenvolvida exclusivamente em isolamento",
                "A convivência social é sempre prejudicial"
            ],
            resposta: 1,
            explicacao: "O texto destaca a influência das companhias sobre a formação do caráter e as consequências dos relacionamentos (Provérbios 13:20)."
        },

        {
            pergunta: "Como Provérbios 14:31 relaciona o tratamento dos pobres à relação com Deus?",
            alternativas: [
                "Afirma que a exploração dos pobres demonstra autoridade legítima",
                "Ensina que oprimir o pobre é insultar seu Criador, enquanto honrá-lo é demonstrar reverência a Deus",
                "Afirma que a pobreza é necessariamente consequência de preguiça",
                "Ensina que a situação dos pobres não possui relevância moral"
            ],
            resposta: 1,
            explicacao: "O provérbio estabelece uma relação entre o tratamento dispensado ao pobre e a honra devida ao seu Criador (Provérbios 14:31)."
        },

        {
            pergunta: "Qual é o princípio apresentado em Provérbios 16:9?",
            alternativas: [
                "O ser humano controla integralmente o futuro",
                "O coração humano planeja seu caminho, mas o Senhor dirige seus passos",
                "Os planos humanos não possuem qualquer valor",
                "A direção divina elimina toda responsabilidade humana"
            ],
            resposta: 1,
            explicacao: "O texto reconhece a capacidade humana de planejar, mas afirma que a direção última dos passos pertence ao Senhor (Provérbios 16:9)."
        },

        {
            pergunta: "O que Provérbios 27:17 ensina por meio da imagem do ferro que afia o ferro?",
            alternativas: [
                "Que a convivência entre pessoas sempre produz conflitos",
                "Que relacionamentos saudáveis podem promover aperfeiçoamento e crescimento mútuo",
                "Que a sabedoria deve ser adquirida sem qualquer interação humana",
                "Que a correção deve ser realizada por meio de violência"
            ],
            resposta: 1,
            explicacao: "A comparação mostra que, assim como o ferro afia o ferro, uma pessoa pode contribuir para o aperfeiçoamento de outra (Provérbios 27:17)."
        },

        {
            pergunta: "Qual é a principal mensagem de Provérbios 30:7-9?",
            alternativas: [
                "O pedido por riqueza ilimitada e reconhecimento público",
                "A busca por uma vida equilibrada, livre da mentira e dos extremos da pobreza e da riqueza",
                "A rejeição de qualquer necessidade material",
                "A afirmação de que a prosperidade é a única evidência de fidelidade"
            ],
            resposta: 1,
            explicacao: "Agur pede que Deus afaste dele a falsidade e lhe conceda o necessário, para que nem a riqueza o leve a negar Deus nem a pobreza o conduza ao pecado (Provérbios 30:7-9)."
        }

    ];


    /* ======================================================
       03. NÍVEL DIFÍCIL
       Teologia sapiencial, hermenêutica e relações bíblicas.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a relação entre Provérbios 1:7 e Provérbios 9:10?",
            alternativas: [
                "Ambos apresentam o temor do Senhor como fundamento da sabedoria e do conhecimento",
                "O primeiro rejeita a sabedoria, enquanto o segundo rejeita a instrução",
                "O primeiro trata exclusivamente da riqueza, enquanto o segundo trata exclusivamente da guerra",
                "Ambos ensinam que a sabedoria humana é independente de Deus"
            ],
            resposta: 0,
            explicacao: "Os dois textos apresentam o temor do Senhor como fundamento da verdadeira sabedoria, estabelecendo a reverência a Deus como princípio da formação moral e intelectual (Provérbios 1:7; 9:10)."
        },

        {
            pergunta: "Qual é a importância literária da personificação da Sabedoria em Provérbios 8?",
            alternativas: [
                "Apresentar a sabedoria como uma personagem que convida os seres humanos a reconhecerem seu valor e seguirem sua instrução",
                "Ensinar que a sabedoria é uma divindade independente do Senhor",
                "Apresentar uma descrição literal de uma mulher que governava Israel",
                "Demonstrar que a sabedoria é acessível exclusivamente aos reis"
            ],
            resposta: 0,
            explicacao: "Em Provérbios 8, a Sabedoria é personificada como uma mulher que fala publicamente, convida à instrução e destaca seu valor diante das riquezas e do poder (Provérbios 8:1-36)."
        },

        {
            pergunta: "Como deve ser interpretada a declaração de Provérbios 22:6 sobre a instrução da criança?",
            alternativas: [
                "Como uma garantia matemática de que toda criança instruída jamais se desviará",
                "Como uma máxima sapiencial que destaca a importância da formação desde a infância, sem funcionar como promessa absoluta sobre todos os resultados futuros",
                "Como uma ordem para impedir qualquer desenvolvimento de autonomia",
                "Como uma instrução destinada exclusivamente aos sacerdotes"
            ],
            resposta: 1,
            explicacao: "Provérbios apresenta princípios gerais de sabedoria para a formação humana. O gênero sapiencial não transforma cada provérbio em promessa automática e universal (Provérbios 22:6; comparar com a complexidade da experiência humana em Jó e Eclesiastes)."
        },

        {
            pergunta: "Qual é a relação entre sabedoria e justiça social no livro de Provérbios?",
            alternativas: [
                "A sabedoria está restrita à vida intelectual e não possui implicações sociais",
                "A sabedoria exige práticas de justiça, honestidade, generosidade e proteção dos vulneráveis",
                "A justiça social é apresentada como responsabilidade exclusiva dos pobres",
                "A sabedoria permite explorar outras pessoas quando isso produz benefícios"
            ],
            resposta: 1,
            explicacao: "A sabedoria bíblica possui dimensão ética e social: condena a exploração, exige honestidade e orienta o tratamento digno dos necessitados (Provérbios 11:1; 14:31; 19:17; 31:8-9)."
        },

        {
            pergunta: "Qual é a importância da coleção dos provérbios de Salomão transcritos pelos homens de Ezequias?",
            alternativas: [
                "Demonstra que o livro foi organizado exclusivamente por Davi",
                "Revela que a tradição sapiencial foi preservada e organizada em diferentes períodos da história de Israel",
                "Prova que todos os provérbios foram escritos durante o exílio babilônico",
                "Indica que os provérbios foram retirados dos livros proféticos"
            ],
            resposta: 1,
            explicacao: "Provérbios 25:1 identifica uma coleção de provérbios de Salomão transcrita pelos homens de Ezequias, indicando um processo de preservação e organização da tradição sapiencial."
        },

        {
            pergunta: "Como a figura da mulher estrangeira em Provérbios 5–7 deve ser compreendida dentro do contexto literário do livro?",
            alternativas: [
                "Como uma condenação étnica de todas as mulheres estrangeiras",
                "Como uma representação da sedução sexual e da infidelidade, contrastando com o chamado à fidelidade e à sabedoria",
                "Como uma defesa da infidelidade conjugal",
                "Como uma descrição histórica de todas as mulheres de outras nações"
            ],
            resposta: 1,
            explicacao: "As advertências utilizam a figura da mulher adúltera ou sedutora para ensinar sobre fidelidade, autocontrole e consequências da insensatez (Provérbios 5:1-23; 6:20-35; 7:1-27)."
        },

        {
            pergunta: "Qual é a contribuição de Provérbios 30 para a compreensão da humildade intelectual?",
            alternativas: [
                "Ensinar que o ser humano possui conhecimento absoluto",
                "Reconhecer os limites do conhecimento humano e valorizar a palavra de Deus",
                "Declarar que a investigação da realidade é inútil",
                "Defender que a sabedoria pertence exclusivamente aos governantes"
            ],
            resposta: 1,
            explicacao: "Agur reconhece seus limites diante da grandeza divina e destaca a pureza das palavras de Deus, rejeitando a pretensão de conhecimento absoluto (Provérbios 30:1-6)."
        },

        {
            pergunta: "Qual é a relação entre Provérbios e a tradição sapiencial de Jó e Eclesiastes?",
            alternativas: [
                "Os três livros apresentam exatamente a mesma perspectiva e utilizam o mesmo gênero literário",
                "Os três participam da reflexão sapiencial de Israel, mas abordam a vida por perspectivas complementares e, em alguns pontos, tensionadas",
                "Provérbios rejeita completamente os outros dois livros",
                "Jó e Eclesiastes não possuem relação com a busca pela sabedoria"
            ],
            resposta: 1,
            explicacao: "Provérbios apresenta princípios gerais de sabedoria prática; Jó questiona explicações simplistas sobre sofrimento e justiça; Eclesiastes investiga os limites da experiência humana e da busca por sentido. Juntos, enriquecem a reflexão sapiencial bíblica."
        },

        {
            pergunta: "Como o Novo Testamento utiliza a tradição sapiencial relacionada a Provérbios?",
            alternativas: [
                "Rejeita completamente a literatura sapiencial de Israel",
                "Retoma seus ensinamentos sobre sabedoria, disciplina, justiça e formação moral",
                "Utiliza Provérbios exclusivamente para tratar de assuntos financeiros",
                "Afirma que os ensinamentos de Provérbios não possuem relevância para a vida cristã"
            ],
            resposta: 1,
            explicacao: "O Novo Testamento retoma ensinamentos de Provérbios, como a disciplina divina e a humildade, aplicando-os à formação dos cristãos (Romanos 12:20; Hebreus 12:5-6; Tiago 4:6)."
        },

        {
            pergunta: "Qual afirmação sintetiza adequadamente a concepção de sabedoria apresentada em Provérbios?",
            alternativas: [
                "Sabedoria é acumular informações sem considerar a conduta moral",
                "Sabedoria é uma habilidade prática e moral fundamentada no temor do Senhor, que orienta a vida diante de Deus e do próximo",
                "Sabedoria é possuir riqueza e autoridade política",
                "Sabedoria é alcançar independência absoluta em relação a Deus"
            ],
            resposta: 1,
            explicacao: "Provérbios apresenta a sabedoria como uma forma de viver fundamentada no temor do Senhor, envolvendo discernimento, justiça, prudência, disciplina e integridade (Provérbios 1:7; 2:1-11; 9:10)."
        }

    ];


    /* ======================================================
       04. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario("proverbios", "facil", facil);

    BIBLOS.cadastrarQuestionario("proverbios", "intermediario", intermediario);

    BIBLOS.cadastrarQuestionario("proverbios", "dificil", dificil);


    /* ======================================================
       05. VERIFICAÇÃO DE INTEGRIDADE
    ====================================================== */

    console.info("BIBLOS — Questionários de Provérbios carregados.");

    console.info("Nível fácil:", facil.length, "questões.");

    console.info("Nível intermediário:", intermediario.length, "questões.");

    console.info("Nível difícil:", dificil.length, "questões.");

    console.info(
        "Total:",
        facil.length + intermediario.length + dificil.length,
        "questões."
    );

})();