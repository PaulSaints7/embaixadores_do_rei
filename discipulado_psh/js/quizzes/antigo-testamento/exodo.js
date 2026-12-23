/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   ANTIGO TESTAMENTO
   LIVRO DE ÊXODO

   Arquivo: js/quizzes/antigo-testamento/exodo.js

   QUESTIONÁRIOS:

   01. FÁCIL
   02. INTERMEDIÁRIO
   03. DIFÍCIL

   10 QUESTÕES POR NÍVEL
   TOTAL: 30 QUESTÕES

   Cadastro imediato para carregamento dinâmico.
========================================================== */

(function () {

    "use strict";


    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    if (!window.BIBLOS) {

        console.error(
            "BIBLOS não foi carregado."
        );

        return;

    }

    const BIBLOS = window.BIBLOS;

    if (typeof BIBLOS.cadastrarQuestionario !== "function") {

        console.error(
            "O motor de questionários não foi carregado."
        );

        return;

    }


    /* ======================================================
       02. NÍVEL FÁCIL
       CONHECIMENTOS FUNDAMENTAIS
    ====================================================== */

    const facil = [

        {
            pergunta: "Qual era o nome do homem que Deus chamou para libertar Israel do Egito?",
            alternativas: ["Abraão", "Moisés", "Josué", "Arão"],
            resposta: 1,
            explicacao: "Deus chamou Moisés para conduzir os israelitas para fora da escravidão egípcia. Êxodo 3."
        },

        {
            pergunta: "Quem era o irmão de Moisés que o acompanhou diante de Faraó?",
            alternativas: ["Calebe", "Josué", "Arão", "Gérson"],
            resposta: 2,
            explicacao: "Arão foi escolhido para falar juntamente com Moisés diante de Faraó. Êxodo 4:14-16."
        },

        {
            pergunta: "Em qual país os israelitas estavam escravizados?",
            alternativas: ["Babilônia", "Egito", "Assíria", "Canaã"],
            resposta: 1,
            explicacao: "Os descendentes de Jacó cresceram no Egito e posteriormente foram submetidos à escravidão. Êxodo 1."
        },

        {
            pergunta: "Qual foi o sinal que Deus utilizou para chamar Moisés no deserto?",
            alternativas: [
                "Uma coluna de nuvem",
                "Uma tempestade",
                "Uma sarça que ardia sem se consumir",
                "Uma voz vinda do rio"
            ],
            resposta: 2,
            explicacao: "Deus apareceu a Moisés em uma chama de fogo no meio de uma sarça que não se consumia. Êxodo 3:1-4."
        },

        {
            pergunta: "Qual era o nome do governante do Egito que resistiu à libertação dos israelitas?",
            alternativas: ["Nabucodonosor", "Ciro", "Faraó", "Herodes"],
            resposta: 2,
            explicacao: "Faraó resistiu repetidamente à ordem divina de deixar o povo de Israel sair do Egito. Êxodo 5–12."
        },

        {
            pergunta: "Quantas pragas Deus enviou sobre o Egito?",
            alternativas: ["Sete", "Dez", "Doze", "Quarenta"],
            resposta: 1,
            explicacao: "O relato de Êxodo apresenta dez pragas como juízo de Deus sobre o Egito. Êxodo 7–12."
        },

        {
            pergunta: "Qual mar foi atravessado pelos israelitas durante a saída do Egito?",
            alternativas: ["Mar Mediterrâneo", "Mar Morto", "Mar Vermelho", "Mar da Galileia"],
            resposta: 2,
            explicacao: "Deus abriu o caminho pelo mar, permitindo que os israelitas atravessassem em terra seca. Êxodo 14."
        },

        {
            pergunta: "Qual alimento Deus providenciou para o povo no deserto?",
            alternativas: ["Trigo", "Maná", "Peixe", "Uvas"],
            resposta: 1,
            explicacao: "Deus enviou o maná do céu para alimentar os israelitas durante sua caminhada pelo deserto. Êxodo 16."
        },

        {
            pergunta: "Em qual monte Moisés recebeu os Dez Mandamentos?",
            alternativas: ["Monte Carmelo", "Monte Sião", "Monte Sinai", "Monte das Oliveiras"],
            resposta: 2,
            explicacao: "Moisés subiu ao monte Sinai, onde Deus lhe entregou as palavras da aliança. Êxodo 19–20."
        },

        {
            pergunta: "Qual objeto foi construído para representar o lugar especial da presença de Deus entre Israel?",
            alternativas: ["Uma torre", "O tabernáculo", "Um palácio", "Uma muralha"],
            resposta: 1,
            explicacao: "Deus ordenou a construção do tabernáculo para habitar no meio do seu povo. Êxodo 25:8-9."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
       COMPREENSÃO HISTÓRICA E BÍBLICA
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Por que Faraó ordenou que os meninos hebreus recém-nascidos fossem mortos?",
            alternativas: [
                "Porque desejava eliminar a religião hebraica",
                "Porque temia o crescimento e a força do povo israelita",
                "Porque os hebreus haviam iniciado uma guerra",
                "Porque desejava conquistar Canaã"
            ],
            resposta: 1,
            explicacao: "Faraó temia que os israelitas se multiplicassem e, em caso de guerra, se unissem aos inimigos do Egito. Êxodo 1:8-10."
        },

        {
            pergunta: "Como Moisés foi preservado da ordem de morte decretada por Faraó?",
            alternativas: [
                "Foi escondido em uma caverna",
                "Foi levado para Midiã ainda bebê",
                "Foi colocado em um cesto no rio Nilo",
                "Foi protegido por soldados hebreus"
            ],
            resposta: 2,
            explicacao: "Sua mãe o colocou em um cesto de junco, que foi deixado entre os juncos à margem do Nilo. A filha de Faraó o encontrou. Êxodo 2:1-10."
        },

        {
            pergunta: "Qual foi a primeira praga enviada sobre o Egito?",
            alternativas: [
                "A morte dos primogênitos",
                "A transformação da água em sangue",
                "A invasão de gafanhotos",
                "A escuridão"
            ],
            resposta: 1,
            explicacao: "A primeira praga transformou as águas do Egito em sangue. Êxodo 7:14-25."
        },

        {
            pergunta: "Qual era o propósito do sangue do cordeiro colocado nas portas durante a Páscoa?",
            alternativas: [
                "Indicar as casas dos sacerdotes",
                "Marcar as casas dos israelitas para que fossem poupadas",
                "Representar a riqueza das famílias",
                "Impedir a entrada dos soldados egípcios"
            ],
            resposta: 1,
            explicacao: "O sangue serviu como sinal nas casas dos israelitas. Quando o juízo passou pelo Egito, aquelas casas foram poupadas. Êxodo 12:7,13."
        },

        {
            pergunta: "O que aconteceu quando Moisés estendeu sua mão sobre o mar?",
            alternativas: [
                "O mar se transformou em água doce",
                "O mar abriu passagem para os israelitas",
                "O mar desapareceu completamente",
                "Uma ponte de pedra surgiu"
            ],
            resposta: 1,
            explicacao: "Deus fez soprar um forte vento oriental durante a noite, dividindo as águas e abrindo caminho para o povo. Êxodo 14:21-22."
        },

        {
            pergunta: "Por que os israelitas receberam a orientação de descansar no sétimo dia ao recolher o maná?",
            alternativas: [
                "Porque o alimento acabaria naquele dia",
                "Porque o sábado deveria ser observado como dia de descanso",
                "Porque Moisés estava viajando",
                "Porque não havia água no deserto"
            ],
            resposta: 1,
            explicacao: "Deus estabeleceu o descanso do sétimo dia e orientou o povo a recolher porção dobrada no sexto dia. Êxodo 16:22-30."
        },

        {
            pergunta: "Quem ajudou Moisés a manter os braços levantados durante a batalha contra Amaleque?",
            alternativas: [
                "Josué e Calebe",
                "Arão e Hur",
                "Miriã e Zípora",
                "Eleazar e Itamar"
            ],
            resposta: 1,
            explicacao: "Arão e Hur sustentaram as mãos de Moisés até o pôr do sol, enquanto Josué conduzia o combate. Êxodo 17:8-13."
        },

        {
            pergunta: "Qual conselho Jetro deu a Moisés para melhorar a administração do povo?",
            alternativas: [
                "Transferir toda a liderança para Josué",
                "Escolher homens capazes para julgar as questões menores",
                "Abandonar o deserto imediatamente",
                "Criar um exército permanente"
            ],
            resposta: 1,
            explicacao: "Jetro aconselhou Moisés a estabelecer líderes responsáveis por grupos, reservando para si as questões mais difíceis. Êxodo 18:13-26."
        },

        {
            pergunta: "Qual foi a finalidade principal da aliança estabelecida entre Deus e Israel no Sinai?",
            alternativas: [
                "Transformar Israel em um império comercial",
                "Estabelecer Israel como povo separado e comprometido com Deus",
                "Conceder poder militar ilimitado aos israelitas",
                "Substituir todas as famílias de Israel por sacerdotes"
            ],
            resposta: 1,
            explicacao: "Deus chamou Israel para ser sua propriedade peculiar, reino de sacerdotes e nação santa. Êxodo 19:4-6."
        },

        {
            pergunta: "O que Arão fez enquanto Moisés estava no monte Sinai?",
            alternativas: [
                "Construiu uma arca",
                "Organizou uma campanha militar",
                "Fabricou um bezerro de ouro",
                "Conduziu o povo até Canaã"
            ],
            resposta: 2,
            explicacao: "Arão recolheu os objetos de ouro do povo e fez um bezerro de fundição, diante do qual os israelitas pecaram. Êxodo 32."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
       APROFUNDAMENTO TEOLÓGICO
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é o significado teológico da declaração divina 'EU SOU O QUE SOU' em Êxodo 3:14?",
            alternativas: [
                "Deus depende da existência humana para agir",
                "Deus revela sua existência própria e sua identidade soberana",
                "Deus é apenas uma representação da natureza",
                "Deus possui uma existência limitada ao tempo"
            ],
            resposta: 1,
            explicacao: "A declaração revela a identidade divina e sua existência independente. Deus não recebe sua existência de nenhuma criatura. Êxodo 3:14."
        },

        {
            pergunta: "Na narrativa do Êxodo, qual é a principal função das pragas contra o Egito?",
            alternativas: [
                "Demonstrar que Moisés possuía poderes superiores aos egípcios",
                "Revelar o juízo de Deus e manifestar sua soberania diante do Egito",
                "Ensinar aos israelitas técnicas agrícolas",
                "Preparar os egípcios para conquistar Canaã"
            ],
            resposta: 1,
            explicacao: "As pragas demonstram que o Senhor é Deus e que seu poder está acima de Faraó e dos deuses do Egito. Êxodo 7:5; 9:14-16."
        },

        {
            pergunta: "Qual relação existe entre a Páscoa de Êxodo 12 e a libertação de Israel?",
            alternativas: [
                "A Páscoa foi apenas uma celebração agrícola",
                "A Páscoa marcou a libertação do povo mediante a proteção associada ao sangue do cordeiro",
                "A Páscoa representou a coroação de Moisés",
                "A Páscoa foi instituída depois da conquista de Canaã"
            ],
            resposta: 1,
            explicacao: "A Páscoa recorda a intervenção salvadora de Deus no Egito, quando as casas marcadas pelo sangue foram poupadas. Êxodo 12."
        },

        {
            pergunta: "O que a travessia do mar representa na formação da identidade de Israel como povo de Deus?",
            alternativas: [
                "A independência política de Moisés",
                "A passagem da escravidão para a liberdade por meio da ação salvadora de Deus",
                "A substituição da aliança abraâmica por uma aliança egípcia",
                "A conquista definitiva da terra prometida"
            ],
            resposta: 1,
            explicacao: "A travessia manifesta a libertação divina e estabelece uma experiência fundamental na memória e identidade de Israel. Êxodo 14."
        },

        {
            pergunta: "Qual princípio fundamental está presente na proibição de fabricar imagens para adoração em Êxodo 20?",
            alternativas: [
                "A proibição de toda forma de expressão artística",
                "A exclusividade da adoração devida ao Deus verdadeiro",
                "A rejeição de qualquer representação histórica",
                "A obrigação de adorar elementos naturais"
            ],
            resposta: 1,
            explicacao: "O mandamento proíbe a fabricação e a adoração de imagens como divindades, preservando a adoração exclusiva ao Senhor. Êxodo 20:3-6."
        },

        {
            pergunta: "Qual é a importância da expressão 'reino de sacerdotes e nação santa' em Êxodo 19:6?",
            alternativas: [
                "Israel deveria abandonar todas as outras nações",
                "Israel recebeu uma vocação especial de pertencimento, santidade e testemunho diante de Deus",
                "Todos os israelitas deveriam exercer exclusivamente o sacerdócio levítico",
                "Israel deveria estabelecer um governo sem leis"
            ],
            resposta: 1,
            explicacao: "A expressão apresenta a vocação coletiva de Israel como povo pertencente a Deus, chamado à santidade e à representação de sua aliança. Êxodo 19:5-6."
        },

        {
            pergunta: "O episódio do bezerro de ouro demonstra principalmente qual problema espiritual?",
            alternativas: [
                "A ausência de conhecimento sobre agricultura",
                "A tendência humana de substituir o Deus verdadeiro por representações visíveis e controláveis",
                "A rejeição de qualquer liderança humana",
                "A impossibilidade de Israel receber uma aliança"
            ],
            resposta: 1,
            explicacao: "A fabricação do bezerro revela idolatria e infidelidade à aliança recém-estabelecida. Êxodo 32."
        },

        {
            pergunta: "O que a intercessão de Moisés após o episódio do bezerro de ouro revela?",
            alternativas: [
                "Que Moisés desejava assumir o lugar de Deus",
                "Que o líder do povo também exercia um papel de intercessão diante de Deus",
                "Que a aliança não possuía importância",
                "Que Israel não precisava de arrependimento"
            ],
            resposta: 1,
            explicacao: "Moisés intercede pelo povo, apelando às promessas e ao caráter de Deus. Êxodo 32:11-14; 32:30-32."
        },

        {
            pergunta: "Qual é a relação entre o tabernáculo e a afirmação de Êxodo 25:8?",
            alternativas: [
                "O tabernáculo foi construído para armazenar os tesouros do Egito",
                "O tabernáculo foi estabelecido como lugar da presença de Deus no meio do povo",
                "O tabernáculo substituiu a necessidade da aliança",
                "O tabernáculo foi construído como residência permanente de Moisés"
            ],
            resposta: 1,
            explicacao: "Deus ordenou a construção do santuário para habitar no meio dos israelitas, destacando a presença divina na caminhada do povo. Êxodo 25:8."
        },

        {
            pergunta: "Qual tema teológico une a libertação do Egito, a aliança do Sinai e a construção do tabernáculo?",
            alternativas: [
                "A ascensão militar de Israel entre os povos",
                "A ação de Deus que liberta, estabelece uma relação de aliança e habita no meio de seu povo",
                "A superioridade econômica dos hebreus",
                "A substituição da fé pela organização política"
            ],
            resposta: 1,
            explicacao: "O livro apresenta Deus libertando Israel da escravidão, estabelecendo sua aliança e ordenando o tabernáculo para habitar entre o povo. Esses temas estruturam a mensagem de Êxodo."
        }

    ];


    /* ======================================================
       05. VALIDAÇÃO DAS QUESTÕES
    ====================================================== */

    const questionarios = {

        facil,

        intermediario,

        dificil

    };

    Object.entries(questionarios).forEach(([nivel, perguntas]) => {

        if (perguntas.length !== 10) {

            console.error(
                `BIBLOS: O nível ${nivel} de Êxodo deveria possuir 10 questões.`
            );

        }

    });


    /* ======================================================
       06. CADASTRO DOS QUESTIONÁRIOS

       IMPORTANTE:

       O cadastro acontece imediatamente.

       Não utilizar DOMContentLoaded aqui, pois este
       arquivo é inserido dinamicamente pelo carregador.
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "exodo",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "exodo",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "exodo",
        "dificil",
        dificil
    );


    /* ======================================================
       07. CONFIRMAÇÃO
    ====================================================== */

    console.info(
        "BIBLOS — Questionários de Êxodo cadastrados."
    );

    console.info(
        "Nível Fácil:",
        facil.length,
        "questões"
    );

    console.info(
        "Nível Intermediário:",
        intermediario.length,
        "questões"
    );

    console.info(
        "Nível Difícil:",
        dificil.length,
        "questões"
    );

    console.info(
        "Total:",
        facil.length + intermediario.length + dificil.length,
        "questões"
    );


})();