/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO BÍBLICO — 1 CRÔNICAS

   Arquivo: js/quizzes/antigo-testamento/1-cronicas.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   TOTAL: 30 QUESTÕES

   Cadastro imediato para compatibilidade com
   o carregador dinâmico de questionários.
========================================================== */

(function () {

    "use strict";

    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    window.BIBLOS = window.BIBLOS || {};

    const BIBLOS = window.BIBLOS;

    if (typeof BIBLOS.cadastrarQuestionario !== "function") {
        console.error(
            "BIBLOS: função cadastrarQuestionario não encontrada."
        );
        return;
    }


    /* ======================================================
       02. NÍVEL FÁCIL
       Conhecimento dos personagens e acontecimentos.
    ====================================================== */

    const facil = [

        {
            pergunta: "Qual personagem aparece no início das genealogias de 1 Crônicas?",

            alternativas: [
                "Abraão",
                "Adão",
                "Noé",
                "Sete"
            ],

            resposta: 1,

            explicacao: "O livro inicia sua apresentação genealógica com Adão, percorrendo as gerações até os descendentes de Israel (1 Crônicas 1:1)."
        },

        {
            pergunta: "Qual era o nome do pai de Davi?",

            alternativas: [
                "Boaz",
                "Obede",
                "Jessé",
                "Naassom"
            ],

            resposta: 2,

            explicacao: "Davi era filho de Jessé, descendente de Obede e Boaz (1 Crônicas 2:12-15)."
        },

        {
            pergunta: "Qual tribo de Israel foi especialmente relacionada ao serviço religioso no templo?",

            alternativas: [
                "Judá",
                "Levi",
                "Benjamim",
                "Efraim"
            ],

            resposta: 1,

            explicacao: "Os levitas foram separados para responsabilidades relacionadas ao serviço do tabernáculo e posteriormente do templo (1 Crônicas 6:1-48; 23:24-32)."
        },

        {
            pergunta: "Quem foi o primeiro rei de Israel mencionado na narrativa histórica de 1 Crônicas?",

            alternativas: [
                "Davi",
                "Salomão",
                "Saul",
                "Roboão"
            ],

            resposta: 2,

            explicacao: "A narrativa histórica apresenta a morte de Saul e seus filhos, encerrando seu reinado e preparando a transição para Davi (1 Crônicas 10:1-14)."
        },

        {
            pergunta: "Qual cidade Davi conquistou e estabeleceu como centro de seu reino?",

            alternativas: [
                "Samaria",
                "Jerusalém",
                "Jericó",
                "Betel"
            ],

            resposta: 1,

            explicacao: "Davi conquistou a fortaleza de Sião, em Jerusalém, e estabeleceu ali a Cidade de Davi (1 Crônicas 11:4-9)."
        },

        {
            pergunta: "Qual objeto sagrado Davi levou para Jerusalém?",

            alternativas: [
                "O altar de bronze",
                "A arca da aliança",
                "O candelabro de ouro",
                "As tábuas de pedra"
            ],

            resposta: 1,

            explicacao: "Davi organizou a transferência da arca da aliança para Jerusalém, celebrando sua chegada com grande alegria (1 Crônicas 15:25-29)."
        },

        {
            pergunta: "Quem recebeu de Deus a promessa de que sua descendência teria um reino estabelecido para sempre?",

            alternativas: [
                "Saul",
                "Davi",
                "Samuel",
                "Josué"
            ],

            resposta: 1,

            explicacao: "Deus prometeu a Davi que estabeleceria sua descendência e confirmaria seu reino (1 Crônicas 17:11-14)."
        },

        {
            pergunta: "Qual filho de Davi foi escolhido para construir o templo do Senhor?",

            alternativas: [
                "Absalão",
                "Adonias",
                "Salomão",
                "Amnom"
            ],

            resposta: 2,

            explicacao: "Salomão foi escolhido por Deus para construir o templo, enquanto Davi preparou os recursos e organizou os trabalhos necessários (1 Crônicas 22:6-10)."
        },

        {
            pergunta: "Quem sucedeu Davi como rei de Israel?",

            alternativas: [
                "Joabe",
                "Salomão",
                "Abner",
                "Adonias"
            ],

            resposta: 1,

            explicacao: "Salomão foi estabelecido como rei depois de Davi, conforme a escolha e a orientação divina (1 Crônicas 23:1; 29:22-25)."
        },

        {
            pergunta: "Qual foi a atitude de Davi ao entregar os recursos preparados para a construção do templo?",

            alternativas: [
                "Exigiu que o povo pagasse impostos adicionais.",
                "Contribuiu voluntariamente e convocou o povo a participar das ofertas.",
                "Transferiu todos os recursos para o exército.",
                "Abandonou o projeto e ordenou a construção de outro palácio."
            ],

            resposta: 1,

            explicacao: "Davi ofereceu voluntariamente seus próprios recursos e convidou os líderes e o povo a contribuírem para a construção do templo (1 Crônicas 29:1-9)."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
       Compreensão narrativa, histórica e institucional.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual é a função das genealogias apresentadas nos primeiros capítulos de 1 Crônicas?",

            alternativas: [
                "Apresentar exclusivamente uma lista de reis estrangeiros.",
                "Demonstrar a continuidade histórica do povo de Deus e sua identidade familiar, tribal e religiosa.",
                "Registrar apenas os soldados que participaram das guerras de Davi.",
                "Substituir os relatos da criação e dos patriarcas."
            ],

            resposta: 1,

            explicacao: "As genealogias conectam Israel à história desde Adão, identificando famílias e tribos e reforçando a continuidade da identidade do povo (1 Crônicas 1–9)."
        },

        {
            pergunta: "Segundo 1 Crônicas 10, qual foi a razão teológica apresentada para a morte de Saul e a transferência do reino?",

            alternativas: [
                "Saul morreu porque perdeu uma batalha contra os filisteus, sem qualquer avaliação espiritual.",
                "Saul morreu por sua infidelidade ao Senhor, por não guardar sua palavra e por consultar uma médium.",
                "Saul foi condenado por construir o templo em Jerusalém.",
                "Saul perdeu o reino porque se recusou a escolher Davi como comandante."
            ],

            resposta: 1,

            explicacao: "O cronista relaciona a morte de Saul à sua infidelidade, à desobediência à palavra do Senhor e à consulta à médium, afirmando que o reino foi transferido a Davi (1 Crônicas 10:13-14)."
        },

        {
            pergunta: "Por que a primeira tentativa de transportar a arca para Jerusalém terminou com a morte de Uzá?",

            alternativas: [
                "Porque a arca foi entregue aos filisteus.",
                "Porque a arca foi transportada em um carro, sem observar a maneira determinada por Deus para seu transporte.",
                "Porque Davi ordenou que os levitas abandonassem o serviço.",
                "Porque os sacerdotes ofereceram sacrifícios a outros deuses."
            ],

            resposta: 1,

            explicacao: "A arca foi transportada em um carro novo, e Uzá morreu ao tocá-la. Depois, Davi reconheceu que não haviam buscado o Senhor conforme a ordenança (1 Crônicas 13:7-14; 15:11-15)."
        },

        {
            pergunta: "Qual foi a responsabilidade dos levitas na organização do culto durante o reinado de Davi?",

            alternativas: [
                "Exercer exclusivamente funções militares.",
                "Servir no transporte e cuidado dos objetos sagrados, além de participar da música e de outras atividades religiosas.",
                "Governar as cidades de todas as tribos.",
                "Substituir os reis na administração política."
            ],

            resposta: 1,

            explicacao: "Davi organizou os levitas em diferentes funções, incluindo o serviço do templo, a música, a guarda e outras responsabilidades relacionadas ao culto (1 Crônicas 23:24-32; 25:1-8)."
        },

        {
            pergunta: "Qual foi a principal razão apresentada por Deus para não permitir que Davi construísse o templo?",

            alternativas: [
                "Davi não possuía recursos financeiros suficientes.",
                "Davi havia sido homem de guerra e derramado sangue, e seu filho Salomão seria responsável pela construção.",
                "Davi havia abandonado Jerusalém.",
                "O templo deveria ser construído exclusivamente pelos profetas."
            ],

            resposta: 1,

            explicacao: "Davi declarou que não poderia construir o templo porque havia derramado muito sangue em guerras. Deus escolheu Salomão para realizar essa obra (1 Crônicas 22:7-10; 28:2-6)."
        },

        {
            pergunta: "Qual orientação Davi transmitiu a Salomão antes de sua morte?",

            alternativas: [
                "Concentrar-se apenas na expansão militar do reino.",
                "Conhecer o Deus de seu pai, servi-lo com coração íntegro e construir o santuário.",
                "Abandonar Jerusalém e estabelecer uma nova capital.",
                "Substituir os sacerdotes por oficiais militares."
            ],

            resposta: 1,

            explicacao: "Davi exortou Salomão a conhecer e servir ao Senhor de todo o coração e com disposição voluntária, além de concluir a construção do santuário (1 Crônicas 28:9-10)."
        },

        {
            pergunta: "O que Davi fez para preparar a construção do templo antes de sua morte?",

            alternativas: [
                "Deixou toda a responsabilidade exclusivamente para Salomão.",
                "Reuniu materiais, organizou trabalhadores e preparou recursos para a construção.",
                "Ordenou que o templo fosse construído em Hebrom.",
                "Transferiu a responsabilidade para os reis estrangeiros."
            ],

            resposta: 1,

            explicacao: "Davi preparou materiais, organizou trabalhadores e reuniu recursos para que Salomão pudesse executar a construção do templo (1 Crônicas 22:1-5; 28:11-21)."
        },

        {
            pergunta: "Qual foi a atitude dos líderes de Israel diante das ofertas voluntárias para a construção do templo?",

            alternativas: [
                "Recusaram contribuir, alegando que a obra pertencia somente ao rei.",
                "Contribuíram voluntariamente, demonstrando disposição para participar da obra.",
                "Exigiram que os estrangeiros financiassem toda a construção.",
                "Entregaram seus recursos aos exércitos filisteus."
            ],

            resposta: 1,

            explicacao: "Os líderes e o povo contribuíram voluntariamente com ouro, prata, bronze, ferro e pedras preciosas para a construção do templo (1 Crônicas 29:6-9)."
        },

        {
            pergunta: "Qual foi o conteúdo central da oração de Davi depois que o povo contribuiu para a construção do templo?",

            alternativas: [
                "Afirmou que todas as riquezas pertenciam exclusivamente ao rei.",
                "Reconheceu que todas as coisas vêm de Deus e que o povo apenas lhe oferecia aquilo que já pertencia ao Senhor.",
                "Pediu que Israel nunca mais enfrentasse guerras.",
                "Declarou que o templo garantiria prosperidade automática ao reino."
            ],

            resposta: 1,

            explicacao: "Davi reconheceu que as riquezas e tudo o que existe pertencem ao Senhor, e que as ofertas do povo eram provenientes da própria mão de Deus (1 Crônicas 29:10-16)."
        },

        {
            pergunta: "Como terminou o reinado de Davi segundo o relato de 1 Crônicas?",

            alternativas: [
                "Com sua derrota diante dos filisteus.",
                "Com sua morte em idade avançada, depois de um reinado marcado por realizações e pela sucessão de Salomão.",
                "Com sua deportação para a Babilônia.",
                "Com a divisão definitiva do reino entre seus filhos."
            ],

            resposta: 1,

            explicacao: "Davi morreu em boa velhice, cheio de dias, riquezas e honra, e Salomão reinou em seu lugar (1 Crônicas 29:26-30)."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
       Teologia bíblica, aliança e interpretação.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a importância teológica das genealogias de 1 Crônicas para a compreensão da identidade de Israel?",

            alternativas: [
                "Demonstram que a identidade de Israel depende exclusivamente de sua força militar.",
                "Relacionam a história de Israel à criação e às promessas feitas aos patriarcas, preservando a memória da aliança e a continuidade do povo.",
                "Ensina que as tribos de Israel não possuíam qualquer relação histórica entre si.",
                "Apresentam as genealogias como substitutas da revelação divina."
            ],

            resposta: 1,

            explicacao: "As genealogias conectam Adão, os patriarcas, as tribos e as famílias de Israel, reforçando a continuidade da história do povo dentro do propósito de Deus (1 Crônicas 1–9)."
        },

        {
            pergunta: "Qual é a principal ênfase da aliança davídica em 1 Crônicas 17?",

            alternativas: [
                "A promessa de que Davi construiria pessoalmente o templo.",
                "A promessa de uma descendência, de uma casa estabelecida e de um reino cujo trono seria confirmado para sempre.",
                "A promessa de que Israel jamais enfrentaria qualquer conflito militar.",
                "A promessa de que todos os descendentes de Davi seriam moralmente perfeitos."
            ],

            resposta: 1,

            explicacao: "Deus prometeu estabelecer a casa de Davi e firmar o trono de sua descendência. Essa promessa tornou-se fundamental para a esperança messiânica posterior (1 Crônicas 17:11-14; Lucas 1:32-33)."
        },

        {
            pergunta: "Qual interpretação melhor explica a diferença entre a primeira e a segunda tentativa de transportar a arca da aliança?",

            alternativas: [
                "A segunda tentativa foi bem-sucedida porque Davi utilizou mais soldados.",
                "A segunda tentativa observou as orientações divinas, especialmente a participação dos levitas e o transporte adequado da arca.",
                "A primeira tentativa fracassou porque a arca havia perdido seu caráter sagrado.",
                "A segunda tentativa dispensou completamente a participação dos sacerdotes."
            ],

            resposta: 1,

            explicacao: "Depois de reconhecer o erro, Davi determinou que os levitas se santificassem e transportassem a arca conforme a ordem do Senhor, utilizando os meios apropriados (1 Crônicas 15:11-15)."
        },

        {
            pergunta: "Qual princípio teológico é apresentado pela organização dos levitas e dos músicos realizada por Davi?",

            alternativas: [
                "O culto deveria ser improvisado e sem qualquer organização.",
                "O serviço religioso exige organização, dedicação e diferentes responsabilidades exercidas em favor da comunidade de adoração.",
                "A música deveria substituir a leitura da Lei e os sacrifícios.",
                "Somente o rei poderia exercer qualquer função no culto."
            ],

            resposta: 1,

            explicacao: "Davi organizou os levitas e os músicos em grupos e funções específicas, demonstrando a importância da ordem e da dedicação no serviço religioso (1 Crônicas 23–26)."
        },

        {
            pergunta: "Qual é a importância da declaração de Davi de que tudo vem de Deus na oração de 1 Crônicas 29?",

            alternativas: [
                "Ensina que as ofertas humanas não possuem qualquer valor.",
                "Apresenta a mordomia como reconhecimento de que os bens e recursos pertencem originalmente a Deus.",
                "Afirma que a riqueza é uma garantia de salvação.",
                "Estabelece que somente os reis podem administrar os recursos do povo."
            ],

            resposta: 1,

            explicacao: "Davi reconhece que tudo vem de Deus e que as ofertas são uma devolução daquilo que o próprio Senhor concedeu. O texto fundamenta uma compreensão de dependência e mordomia (1 Crônicas 29:10-16)."
        },

        {
            pergunta: "Como 1 Crônicas apresenta a relação entre a escolha divina de Salomão e sua responsabilidade pessoal?",

            alternativas: [
                "A escolha divina elimina qualquer necessidade de obediência por parte de Salomão.",
                "A escolha divina e a responsabilidade pessoal aparecem juntas, pois Salomão é chamado a conhecer, servir e obedecer ao Senhor.",
                "A escolha de Salomão foi exclusivamente uma decisão política de Davi.",
                "A responsabilidade espiritual pertencia apenas aos sacerdotes, não ao rei."
            ],

            resposta: 1,

            explicacao: "Embora Salomão tenha sido escolhido para suceder Davi e construir o templo, ele recebeu a exortação de conhecer e servir ao Senhor com coração íntegro (1 Crônicas 28:5-10)."
        },

        {
            pergunta: "Qual é a importância da oração de Davi em 1 Crônicas 17:16-27 depois de receber a promessa divina?",

            alternativas: [
                "Davi exige que Deus cumpra a promessa imediatamente.",
                "Davi responde com humildade, reconhecendo a grandeza de Deus e sua própria indignidade diante da promessa recebida.",
                "Davi declara que a promessa foi conquistada por suas vitórias militares.",
                "Davi pede que a aliança seja transferida para outra família."
            ],

            resposta: 1,

            explicacao: "Davi reconhece que Deus o elevou sem que ele pudesse reivindicar tal honra por mérito próprio. Sua oração expressa gratidão, humildade e confiança na palavra divina (1 Crônicas 17:16-27)."
        },

        {
            pergunta: "Qual é a relação entre o pecado de Davi no recenseamento e a construção do templo no desenvolvimento final de 1 Crônicas?",

            alternativas: [
                "O recenseamento não possui qualquer relação com os acontecimentos posteriores.",
                "Depois do juízo relacionado ao recenseamento, o local da eira de Ornã é associado à construção do altar e ao futuro local do templo.",
                "O recenseamento levou Davi a abandonar definitivamente o projeto do templo.",
                "O local do recenseamento foi escolhido para a construção do palácio de Salomão."
            ],

            resposta: 1,

            explicacao: "Depois do juízo e da interrupção da praga, Davi edificou um altar na eira de Ornã. Posteriormente, identificou aquele local como o lugar da casa do Senhor (1 Crônicas 21:18-30; 22:1)."
        },

        {
            pergunta: "Qual característica distingue a apresentação de Davi em 1 Crônicas quando comparada a alguns relatos de 2 Samuel?",

            alternativas: [
                "1 Crônicas apresenta Davi como um personagem sem qualquer relação com a aliança.",
                "1 Crônicas enfatiza especialmente Davi como organizador do culto, preparador do templo e responsável pela estrutura religiosa do reino.",
                "1 Crônicas elimina completamente a importância de Salomão.",
                "1 Crônicas apresenta Davi como sacerdote no lugar dos descendentes de Levi."
            ],

            resposta: 1,

            explicacao: "O livro dedica atenção especial à organização dos levitas, dos músicos, dos sacerdotes e à preparação dos recursos e orientações para a construção do templo (1 Crônicas 22–29)."
        },

        {
            pergunta: "Qual é a principal mensagem teológica transmitida pelo encerramento de 1 Crônicas?",

            alternativas: [
                "A história de Israel termina com a morte de Davi e a perda definitiva das promessas divinas.",
                "A sucessão de Salomão e os preparativos para o templo apontam para a continuidade do propósito de Deus e da vida religiosa de Israel.",
                "O reino deveria abandonar Jerusalém e retornar ao período dos juízes.",
                "A construção do templo seria realizada sem participação ou orientação divina."
            ],

            resposta: 1,

            explicacao: "O encerramento apresenta Salomão estabelecido como rei, a continuidade da linhagem davídica e a preparação para a construção do templo, mantendo a atenção na fidelidade e no propósito de Deus (1 Crônicas 29:22-30)."
        }

    ];


    /* ======================================================
       05. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "1-cronicas",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "1-cronicas",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "1-cronicas",
        "dificil",
        dificil
    );


    /* ======================================================
       06. REGISTRO DE CONFERÊNCIA
    ====================================================== */

    console.info(
        "BIBLOS: questionários de 1 Crônicas cadastrados.",
        {
            facil: facil.length,
            intermediario: intermediario.length,
            dificil: dificil.length,
            total:
                facil.length +
                intermediario.length +
                dificil.length
        }
    );

})();