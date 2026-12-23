/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: ECLESIASTES

   Arquivo: js/quizzes/antigo-testamento/eclesiastes.js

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
       Conhecimento geral do livro e de seus ensinamentos.
    ====================================================== */

    const facil = [

        {
            pergunta: "Qual expressão aparece repetidamente no livro de Eclesiastes?",
            alternativas: [
                "O Senhor é minha fortaleza",
                "Vaidade de vaidades",
                "O justo viverá pela fé",
                "O princípio da sabedoria"
            ],
            resposta: 1,
            explicacao: "A expressão 'Vaidade de vaidades' aparece na abertura do livro e resume sua reflexão sobre a transitoriedade da existência (Eclesiastes 1:2)."
        },

        {
            pergunta: "Como o personagem principal do livro é identificado em Eclesiastes 1:1?",
            alternativas: [
                "Como o filho de Jessé",
                "Como o filho de Davi e rei em Jerusalém",
                "Como sacerdote de Siló",
                "Como profeta de Judá"
            ],
            resposta: 1,
            explicacao: "O texto apresenta o Pregador como filho de Davi e rei em Jerusalém (Eclesiastes 1:1)."
        },

        {
            pergunta: "O que o Pregador observa sobre as gerações humanas em Eclesiastes 1:4?",
            alternativas: [
                "Todas as gerações permanecem eternamente na terra",
                "Uma geração vai, e outra geração vem, mas a terra permanece",
                "As gerações não possuem qualquer relação entre si",
                "A humanidade nunca experimenta mudanças"
            ],
            resposta: 1,
            explicacao: "O versículo destaca a sucessão das gerações humanas em contraste com a permanência da terra (Eclesiastes 1:4)."
        },

        {
            pergunta: "Segundo Eclesiastes 3:1, o que existe para todo propósito debaixo do céu?",
            alternativas: [
                "Uma recompensa imediata",
                "Um tempo determinado",
                "Uma explicação completa",
                "Uma solução exclusivamente humana"
            ],
            resposta: 1,
            explicacao: "O Pregador afirma que tudo tem seu tempo determinado e que há tempo para todo propósito debaixo do céu (Eclesiastes 3:1)."
        },

        {
            pergunta: "Qual é a origem da sabedoria e do conhecimento, segundo Eclesiastes 2:26?",
            alternativas: [
                "Apenas o esforço humano",
                "A capacidade de acumular riquezas",
                "Deus",
                "A posição política"
            ],
            resposta: 2,
            explicacao: "O texto afirma que Deus concede sabedoria, conhecimento e alegria àquele que lhe agrada (Eclesiastes 2:26)."
        },

        {
            pergunta: "O que Eclesiastes 4:9 ensina sobre a vida em companhia de outra pessoa?",
            alternativas: [
                "É sempre melhor viver isolado",
                "Melhor é serem dois do que um, porque têm melhor recompensa pelo seu trabalho",
                "A convivência impede o crescimento pessoal",
                "A amizade não possui qualquer utilidade"
            ],
            resposta: 1,
            explicacao: "O texto destaca o valor da cooperação e do companheirismo, apresentando benefícios da vida compartilhada (Eclesiastes 4:9-12)."
        },

        {
            pergunta: "O que Eclesiastes 5:10 afirma sobre o amor ao dinheiro?",
            alternativas: [
                "Quem ama o dinheiro nunca terá problemas",
                "Quem ama o dinheiro nunca se satisfaz com ele",
                "O dinheiro é suficiente para produzir felicidade permanente",
                "A riqueza elimina todas as preocupações humanas"
            ],
            resposta: 1,
            explicacao: "O Pregador observa que aquele que ama o dinheiro nunca se satisfaz com sua quantidade, mostrando os limites da riqueza (Eclesiastes 5:10)."
        },

        {
            pergunta: "Segundo Eclesiastes 7:1, o que é melhor do que o bom perfume?",
            alternativas: [
                "O dinheiro acumulado",
                "A fama passageira",
                "O bom nome",
                "A força física"
            ],
            resposta: 2,
            explicacao: "O texto afirma que melhor é o bom nome do que o bom perfume, destacando o valor do caráter e da reputação (Eclesiastes 7:1)."
        },

        {
            pergunta: "Qual é o conselho de Eclesiastes 11:9 aos jovens?",
            alternativas: [
                "Que abandonem todas as responsabilidades",
                "Que desfrutem da juventude, lembrando-se de que Deus os chamará a prestar contas",
                "Que busquem somente riquezas",
                "Que evitem qualquer tipo de alegria"
            ],
            resposta: 1,
            explicacao: "O texto incentiva a alegria na juventude, mas lembra que as escolhas humanas estão sujeitas ao julgamento de Deus (Eclesiastes 11:9)."
        },

        {
            pergunta: "Qual é a conclusão apresentada em Eclesiastes 12:13?",
            alternativas: [
                "Acumular riquezas é o objetivo principal da existência",
                "Temer a Deus e guardar seus mandamentos é o dever de todo ser humano",
                "A sabedoria humana resolve todos os mistérios",
                "A vida não possui qualquer responsabilidade moral"
            ],
            resposta: 1,
            explicacao: "O encerramento apresenta o temor de Deus e a obediência aos seus mandamentos como a conclusão fundamental do livro (Eclesiastes 12:13)."
        }

    ];


    /* ======================================================
       02. NÍVEL INTERMEDIÁRIO
       Compreensão dos argumentos, imagens e reflexões.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual é o sentido da palavra hebraica 'hevel', frequentemente traduzida como 'vaidade' em Eclesiastes?",
            alternativas: [
                "Pecado exclusivamente relacionado ao orgulho",
                "Vapor, sopro ou algo transitório e difícil de apreender",
                "Riqueza permanente",
                "Conhecimento absoluto"
            ],
            resposta: 1,
            explicacao: "A palavra hebraica 'hevel' possui o sentido literal de vapor ou sopro e, no contexto de Eclesiastes, comunica transitoriedade, fugacidade e dificuldade de compreensão (Eclesiastes 1:2; 2:1; 3:19)."
        },

        {
            pergunta: "Por que o Pregador considera a busca pela sabedoria uma experiência dolorosa em Eclesiastes 1:18?",
            alternativas: [
                "Porque a sabedoria impede qualquer relacionamento humano",
                "Porque o aumento do conhecimento também amplia a percepção das contradições e sofrimentos da existência",
                "Porque Deus proíbe o desenvolvimento intelectual",
                "Porque a ignorância é apresentada como superior em todas as circunstâncias"
            ],
            resposta: 1,
            explicacao: "O Pregador afirma que, com o aumento da sabedoria, também aumenta a consciência das aflições e limitações da experiência humana (Eclesiastes 1:17-18)."
        },

        {
            pergunta: "Qual é a principal reflexão de Eclesiastes 3:11?",
            alternativas: [
                "O ser humano compreende integralmente todos os acontecimentos",
                "Deus fez tudo apropriado ao seu tempo, mas o ser humano não consegue compreender plenamente sua obra",
                "O tempo existe independentemente de Deus",
                "A eternidade pode ser controlada pela sabedoria humana"
            ],
            resposta: 1,
            explicacao: "O texto afirma que Deus fez tudo apropriado ao seu tempo e colocou a ideia da eternidade no coração humano, sem que este consiga compreender plenamente sua obra (Eclesiastes 3:11)."
        },

        {
            pergunta: "O que Eclesiastes 3:12-13 recomenda diante dos limites da existência humana?",
            alternativas: [
                "Rejeitar o trabalho e os relacionamentos",
                "Reconhecer a possibilidade de alegrar-se, fazer o bem e desfrutar dos frutos do trabalho como dádivas de Deus",
                "Buscar exclusivamente a riqueza",
                "Ignorar a responsabilidade moral"
            ],
            resposta: 1,
            explicacao: "O Pregador reconhece como dádiva divina a capacidade de alegrar-se, fazer o bem e desfrutar do trabalho (Eclesiastes 3:12-13)."
        },

        {
            pergunta: "Qual problema é apresentado em Eclesiastes 4:1?",
            alternativas: [
                "A ausência de atividades agrícolas",
                "A opressão sofrida pelos vulneráveis e a falta de consoladores",
                "A dificuldade de construir o templo",
                "A inexistência de governos"
            ],
            resposta: 1,
            explicacao: "O Pregador observa as lágrimas dos oprimidos, a ausência de consoladores e o poder exercido pelos opressores (Eclesiastes 4:1)."
        },

        {
            pergunta: "Qual é a advertência de Eclesiastes 5:1-2?",
            alternativas: [
                "Falar sem pensar é uma demonstração de sabedoria",
                "Aproximar-se de Deus exige reverência, atenção e prudência nas palavras",
                "A oração deve ser substituída por sacrifícios materiais",
                "Deus não se importa com as palavras humanas"
            ],
            resposta: 1,
            explicacao: "O texto aconselha a aproximar-se de Deus para ouvir e a evitar palavras precipitadas diante dele (Eclesiastes 5:1-2)."
        },

        {
            pergunta: "Qual é o ensinamento de Eclesiastes 7:14 sobre os dias bons e os dias difíceis?",
            alternativas: [
                "Os dias difíceis demonstram necessariamente abandono divino",
                "É importante desfrutar dos dias bons e refletir nos dias difíceis, reconhecendo a soberania de Deus sobre ambos",
                "O ser humano pode controlar todas as circunstâncias",
                "A adversidade deve ser ignorada"
            ],
            resposta: 1,
            explicacao: "O Pregador recomenda desfrutar dos dias bons e considerar os dias maus, reconhecendo que Deus permite ambos e que o futuro não está sob controle humano (Eclesiastes 7:14)."
        },

        {
            pergunta: "Qual é a principal advertência de Eclesiastes 9:11?",
            alternativas: [
                "A vitória pertence sempre ao mais forte",
                "O sucesso humano não depende exclusivamente de capacidade, velocidade ou força",
                "A sabedoria não possui qualquer valor",
                "A sorte é a única força que governa o universo"
            ],
            resposta: 1,
            explicacao: "O texto observa que nem sempre os mais rápidos vencem, nem os mais fortes triunfam, pois circunstâncias e acontecimentos inesperados afetam a experiência humana (Eclesiastes 9:11)."
        },

        {
            pergunta: "O que significa a imagem do pão lançado sobre as águas em Eclesiastes 11:1?",
            alternativas: [
                "Uma ordem para desperdiçar alimentos",
                "Uma expressão de incentivo à generosidade, à iniciativa e à disposição de agir mesmo sem controlar os resultados",
                "Uma proibição de realizar investimentos",
                "Uma descrição literal do comércio marítimo de Israel"
            ],
            resposta: 1,
            explicacao: "A imagem é interpretada de diferentes maneiras, mas frequentemente está associada à disposição de agir com generosidade, iniciativa e confiança diante da incerteza (Eclesiastes 11:1-2)."
        },

        {
            pergunta: "Qual é a função da descrição da velhice em Eclesiastes 12:1-7?",
            alternativas: [
                "Ensinar que a velhice deve ser desprezada",
                "Utilizar imagens poéticas para representar o declínio das capacidades humanas e lembrar o Criador antes da morte",
                "Descrever exclusivamente a construção de um palácio",
                "Negar a importância da memória"
            ],
            resposta: 1,
            explicacao: "O texto utiliza imagens poéticas para representar o envelhecimento, a fragilidade humana e a aproximação da morte, convidando à lembrança do Criador (Eclesiastes 12:1-7)."
        }

    ];


    /* ======================================================
       03. NÍVEL DIFÍCIL
       Teologia, filosofia bíblica, hermenêutica e
       relações com o restante das Escrituras.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual interpretação melhor representa o conceito de 'hevel' em Eclesiastes?",
            alternativas: [
                "A afirmação de que a criação de Deus não possui qualquer valor",
                "A constatação de que a existência humana é transitória, difícil de controlar e incapaz de oferecer satisfação definitiva por si mesma",
                "A declaração de que toda ação humana é necessariamente pecaminosa",
                "A afirmação de que Deus não participa da história"
            ],
            resposta: 1,
            explicacao: "O conceito de 'hevel' não significa simplesmente que tudo é inútil ou sem valor. A imagem do vapor expressa transitoriedade, fragilidade e a dificuldade de apreender plenamente a realidade (Eclesiastes 1:2-3; 2:11; 3:19)."
        },

        {
            pergunta: "Qual é a relação entre Eclesiastes 3:11 e os limites do conhecimento humano?",
            alternativas: [
                "O ser humano possui capacidade ilimitada de compreender os planos divinos",
                "O ser humano possui consciência da eternidade, mas não consegue compreender integralmente a obra de Deus do princípio ao fim",
                "A eternidade é apresentada como uma invenção humana",
                "Deus não possui qualquer relação com a história"
            ],
            resposta: 1,
            explicacao: "Eclesiastes 3:11 apresenta a tensão entre a percepção humana da eternidade e a incapacidade de compreender plenamente a obra de Deus."
        },

        {
            pergunta: "Como deve ser interpretada a afirmação de Eclesiastes 9:5 de que os mortos não sabem coisa alguma?",
            alternativas: [
                "Como uma descrição filosófica que deve ser lida dentro do argumento de Eclesiastes sobre a experiência consciente da vida debaixo do sol e a realidade da morte",
                "Como uma negação explícita de toda esperança de ressurreição em qualquer parte da Bíblia",
                "Como uma declaração de que a morte não existe",
                "Como uma afirmação de que os seres humanos são eternos por natureza"
            ],
            resposta: 0,
            explicacao: "O texto trata da condição dos mortos em contraste com a participação dos vivos nas atividades da existência terrena. Sua interpretação deve considerar o contexto imediato e o desenvolvimento progressivo da revelação bíblica (Eclesiastes 9:4-10; comparar com Daniel 12:2 e João 5:28-29)."
        },

        {
            pergunta: "Qual é a importância da expressão 'debaixo do sol' em Eclesiastes?",
            alternativas: [
                "É uma referência exclusiva à agricultura",
                "É uma expressão recorrente que delimita a observação da experiência humana no mundo terreno",
                "É uma referência geográfica ao deserto do Sinai",
                "É uma declaração de que Deus habita fisicamente no sol"
            ],
            resposta: 1,
            explicacao: "A expressão 'debaixo do sol' aparece repetidamente e caracteriza a investigação da existência humana em sua realidade terrena, marcada por limites, injustiças e transitoriedade (Eclesiastes 1:3; 2:11; 9:9)."
        },

        {
            pergunta: "Como Eclesiastes trata a relação entre sabedoria e insensatez?",
            alternativas: [
                "Afirma que a sabedoria não possui nenhuma vantagem sobre a insensatez",
                "Reconhece vantagens reais da sabedoria, mas demonstra que ambas enfrentam os limites da morte e da transitoriedade",
                "Ensina que o insensato sempre vive mais do que o sábio",
                "Afirma que a sabedoria elimina completamente a possibilidade de sofrimento"
            ],
            resposta: 1,
            explicacao: "O Pregador reconhece que a sabedoria é superior à insensatez, assim como a luz é superior às trevas, mas observa que sábios e insensatos estão sujeitos à morte (Eclesiastes 2:13-16)."
        },

        {
            pergunta: "Qual é o significado teológico da crítica de Eclesiastes à acumulação de riquezas?",
            alternativas: [
                "Ensinar que toda propriedade material é necessariamente pecaminosa",
                "Mostrar que a riqueza não pode garantir satisfação definitiva, segurança absoluta ou controle sobre o futuro",
                "Defender que o trabalho deve ser abandonado",
                "Ensinar que a pobreza é sempre sinal de maior espiritualidade"
            ],
            resposta: 1,
            explicacao: "Eclesiastes demonstra que a riqueza é incapaz de oferecer satisfação definitiva e pode ser perdida ou deixada a outros, revelando os limites da segurança material (Eclesiastes 5:10-17; 6:1-2)."
        },

        {
            pergunta: "Qual é a importância da afirmação de Eclesiastes 7:20 para a compreensão da condição moral humana?",
            alternativas: [
                "Ensina que existem pessoas completamente isentas de pecado",
                "Reconhece que não há ser humano justo que faça sempre o bem e nunca peque",
                "Afirma que o pecado não possui consequências",
                "Declara que a justiça é impossível em qualquer circunstância"
            ],
            resposta: 1,
            explicacao: "O texto reconhece a universalidade da falibilidade moral humana, afirmando que não existe justo que faça somente o bem e nunca peque (Eclesiastes 7:20)."
        },

        {
            pergunta: "Como a conclusão de Eclesiastes 12:13-14 se relaciona com as reflexões anteriores do livro?",
            alternativas: [
                "Abandona todos os questionamentos anteriores e afirma que a vida não possui qualquer sentido",
                "Apresenta o temor de Deus e a responsabilidade diante do julgamento divino como fundamento para a vida humana",
                "Ensina que a riqueza é a finalidade última da existência",
                "Declara que a sabedoria humana é suficiente para substituir a obediência a Deus"
            ],
            resposta: 1,
            explicacao: "A conclusão orienta o leitor ao temor de Deus, à obediência e à consciência de que todas as obras humanas serão submetidas ao julgamento divino (Eclesiastes 12:13-14)."
        },

        {
            pergunta: "Qual é a relação entre Eclesiastes e a esperança apresentada no restante da revelação bíblica?",
            alternativas: [
                "Eclesiastes encerra toda possibilidade de esperança para a humanidade",
                "Eclesiastes expõe os limites da vida terrena e da sabedoria humana, enquanto outras partes das Escrituras desenvolvem mais plenamente a esperança da ressurreição e da vida eterna",
                "Eclesiastes ensina que a morte não possui qualquer importância",
                "Eclesiastes substitui a esperança bíblica pela busca de riqueza"
            ],
            resposta: 1,
            explicacao: "Eclesiastes evidencia a transitoriedade da existência e os limites humanos. A esperança da ressurreição é desenvolvida explicitamente em outras passagens, como Daniel 12:2, João 11:25-26 e 1 Coríntios 15:20-26."
        },

        {
            pergunta: "Qual afirmação sintetiza melhor a contribuição de Eclesiastes para a teologia bíblica?",
            alternativas: [
                "A vida humana pode alcançar satisfação absoluta por meio da riqueza, do prazer e do conhecimento",
                "A existência terrena é marcada por transitoriedade e limites, mas deve ser vivida diante de Deus, com gratidão, responsabilidade e temor do Senhor",
                "O trabalho, a alegria e os relacionamentos são completamente inúteis",
                "A morte torna desnecessária qualquer responsabilidade moral"
            ],
            resposta: 1,
            explicacao: "Eclesiastes confronta a pretensão humana de encontrar satisfação definitiva nas realizações terrenas e conduz o leitor a reconhecer os dons de Deus, viver com responsabilidade e temê-lo (Eclesiastes 2:24-26; 3:12-13; 12:13-14)."
        }

    ];


    /* ======================================================
       04. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario("eclesiastes", "facil", facil);

    BIBLOS.cadastrarQuestionario("eclesiastes", "intermediario", intermediario);

    BIBLOS.cadastrarQuestionario("eclesiastes", "dificil", dificil);


    /* ======================================================
       05. VERIFICAÇÃO DE INTEGRIDADE
    ====================================================== */

    console.info("BIBLOS — Questionários de Eclesiastes carregados.");

    console.info("Nível fácil:", facil.length, "questões.");

    console.info("Nível intermediário:", intermediario.length, "questões.");

    console.info("Nível difícil:", dificil.length, "questões.");

    console.info(
        "Total:",
        facil.length + intermediario.length + dificil.length,
        "questões."
    );

})();