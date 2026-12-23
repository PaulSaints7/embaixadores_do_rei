/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO BÍBLICO — 2 SAMUEL

   Arquivo: js/quizzes/antigo-testamento/2-samuel.js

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
            pergunta: "Quem reinou sobre Judá depois da morte de Saul, conforme o início de 2 Samuel?",

            alternativas: [
                "Isbosete",
                "Davi",
                "Abner",
                "Joabe"
            ],

            resposta: 1,

            explicacao: "Davi foi ungido rei sobre a casa de Judá em Hebrom. Posteriormente, tornou-se rei sobre todo Israel (2 Samuel 2:1-4; 5:1-5)."
        },

        {
            pergunta: "Qual era o nome do filho de Saul que foi constituído rei sobre Israel por Abner?",

            alternativas: [
                "Jônatas",
                "Mefibosete",
                "Isbosete",
                "Malquisua"
            ],

            resposta: 2,

            explicacao: "Isbosete, filho de Saul, foi constituído rei sobre Israel por Abner, enquanto Davi reinava sobre Judá (2 Samuel 2:8-10)."
        },

        {
            pergunta: "Quem matou Abner, comandante do exército de Israel?",

            alternativas: [
                "Abisai",
                "Joabe",
                "Davi",
                "Isbosete"
            ],

            resposta: 1,

            explicacao: "Joabe matou Abner à traição, por vingança pela morte de seu irmão Asael (2 Samuel 3:27)."
        },

        {
            pergunta: "Qual cidade se tornou a capital do reino de Davi depois que ele conquistou a fortaleza dos jebuseus?",

            alternativas: [
                "Belém",
                "Hebrom",
                "Jerusalém",
                "Gibeá"
            ],

            resposta: 2,

            explicacao: "Davi conquistou a fortaleza de Sião, pertencente aos jebuseus, e estabeleceu ali a Cidade de Davi (2 Samuel 5:6-9)."
        },

        {
            pergunta: "O que Davi trouxe para Jerusalém em uma ocasião de grande celebração?",

            alternativas: [
                "As tábuas da Lei",
                "A arca de Deus",
                "O altar de bronze",
                "A tenda de Moisés"
            ],

            resposta: 1,

            explicacao: "Davi organizou a transferência da arca de Deus para Jerusalém, demonstrando a importância da presença divina no centro do reino (2 Samuel 6:12-15)."
        },

        {
            pergunta: "Qual profeta anunciou a Davi a promessa de uma dinastia duradoura?",

            alternativas: [
                "Natã",
                "Gade",
                "Samuel",
                "Elias"
            ],

            resposta: 0,

            explicacao: "O profeta Natã transmitiu a Davi a promessa divina de que sua casa e seu reino seriam estabelecidos para sempre (2 Samuel 7:4-16)."
        },

        {
            pergunta: "Qual era o nome do filho de Jônatas que Davi acolheu à sua mesa?",

            alternativas: [
                "Absalão",
                "Adonias",
                "Mefibosete",
                "Quileabe"
            ],

            resposta: 2,

            explicacao: "Davi demonstrou bondade a Mefibosete, filho de Jônatas, por causa de sua aliança com a casa de Saul (2 Samuel 9:1-13)."
        },

        {
            pergunta: "Com quem Davi cometeu adultério, desencadeando uma grave crise em sua família?",

            alternativas: [
                "Abigail",
                "Bate-Seba",
                "Tamar",
                "Mical"
            ],

            resposta: 1,

            explicacao: "Davi adulterou com Bate-Seba, esposa de Urias, o heteu. O episódio é narrado em 2 Samuel 11:1-5."
        },

        {
            pergunta: "Qual filho de Davi liderou uma revolta contra o próprio pai?",

            alternativas: [
                "Salomão",
                "Amnom",
                "Absalão",
                "Adonias"
            ],

            resposta: 2,

            explicacao: "Absalão conspirou contra Davi e conseguiu reunir muitos israelitas em torno de sua revolta (2 Samuel 15:1-12)."
        },

        {
            pergunta: "Quem matou Absalão durante a batalha contra as tropas de Davi?",

            alternativas: [
                "Abisai",
                "Joabe",
                "Itai",
                "Benaia"
            ],

            resposta: 1,

            explicacao: "Joabe encontrou Absalão preso pelos cabelos em uma árvore e o matou, apesar da ordem de Davi para que fosse poupado (2 Samuel 18:9-15)."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
       Compreensão narrativa, histórica e institucional.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Por que Davi lamentou profundamente a morte de Saul e Jônatas, mesmo tendo enfrentado perseguição por parte de Saul?",

            alternativas: [
                "Porque desejava recuperar o trono que Saul havia perdido.",
                "Porque reconhecia a importância deles na história de Israel e amava profundamente Jônatas.",
                "Porque temia que os filisteus descobrissem sua localização.",
                "Porque Saul havia prometido entregar-lhe todas as cidades de Israel."
            ],

            resposta: 1,

            explicacao: "Davi lamentou a morte de Saul e Jônatas, reconhecendo suas posições e demonstrando seu amor por Jônatas. Seu cântico expressa respeito e profunda tristeza (2 Samuel 1:17-27)."
        },

        {
            pergunta: "Qual foi a principal razão apresentada por Davi para demonstrar bondade a Mefibosete?",

            alternativas: [
                "Mefibosete havia participado de suas campanhas militares.",
                "Mefibosete era o único herdeiro legítimo de todas as terras de Israel.",
                "Davi desejava cumprir sua aliança e demonstrar bondade por amor a Jônatas.",
                "Mefibosete havia ajudado Davi durante sua fuga de Saul."
            ],

            resposta: 2,

            explicacao: "Davi procurou alguém da casa de Saul para demonstrar bondade por amor a Jônatas, cumprindo a relação de aliança entre eles (2 Samuel 9:1-7)."
        },

        {
            pergunta: "Qual foi o erro cometido por Davi na primeira tentativa de transportar a arca de Deus para Jerusalém?",

            alternativas: [
                "Transportou a arca para uma cidade filisteia.",
                "Permitiu que a arca fosse conduzida em um carro de bois, em vez de seguir as determinações estabelecidas para seu transporte.",
                "Entregou a arca aos sacerdotes de Baal.",
                "Escondeu a arca dentro de seu palácio."
            ],

            resposta: 1,

            explicacao: "A arca foi transportada em um carro novo, e Uzá morreu ao tocá-la. Posteriormente, Davi reconheceu que não havia buscado a Deus conforme a ordenança (2 Samuel 6:1-13; 1 Crônicas 15:11-15)."
        },

        {
            pergunta: "Na aliança anunciada por Natã em 2 Samuel 7, qual promessa Deus fez especificamente a Davi?",

            alternativas: [
                "Davi construiria pessoalmente o templo de Jerusalém.",
                "Sua descendência e seu reino seriam estabelecidos, e seu trono permaneceria para sempre.",
                "Israel nunca mais enfrentaria guerras.",
                "Todos os povos vizinhos seriam imediatamente submetidos a Israel."
            ],

            resposta: 1,

            explicacao: "Deus prometeu estabelecer a casa de Davi, levantar um descendente para sucedê-lo e firmar seu reino e trono para sempre (2 Samuel 7:12-16)."
        },

        {
            pergunta: "Qual foi a reação de Davi quando Natã o confrontou por causa de seu pecado com Bate-Seba e da morte de Urias?",

            alternativas: [
                "Negou todas as acusações.",
                "Expulsou Natã de seu palácio.",
                "Reconheceu que havia pecado contra o Senhor.",
                "Transferiu a responsabilidade para Joabe."
            ],

            resposta: 2,

            explicacao: "Davi confessou: 'Pequei contra o Senhor'. Natã anunciou que Deus havia perdoado seu pecado, embora consequências dolorosas ainda viessem (2 Samuel 12:1-14)."
        },

        {
            pergunta: "Qual acontecimento desencadeou a vingança de Absalão contra seu irmão Amnom?",

            alternativas: [
                "Amnom tentou tomar o trono de Davi.",
                "Amnom violentou Tamar, irmã de Absalão.",
                "Amnom assassinou Jônatas.",
                "Amnom tomou as terras de Mefibosete."
            ],

            resposta: 1,

            explicacao: "Amnom violentou Tamar, sua meia-irmã e irmã de Absalão. Absalão passou a odiá-lo e posteriormente organizou sua morte (2 Samuel 13:1-29)."
        },

        {
            pergunta: "Qual estratégia Absalão utilizou para conquistar o apoio de parte do povo antes de sua revolta?",

            alternativas: [
                "Prometeu construir um novo templo.",
                "Apresentou-se junto à porta da cidade, ouvindo as causas do povo e criticando a administração do rei.",
                "Distribuiu terras aos soldados estrangeiros.",
                "Declarou que Davi havia sido escolhido novamente pelos sacerdotes."
            ],

            resposta: 1,

            explicacao: "Absalão conquistava a simpatia do povo aproximando-se daqueles que procuravam o rei para obter justiça, insinuando que não havia quem os ouvisse adequadamente (2 Samuel 15:1-6)."
        },

        {
            pergunta: "Por que Davi decidiu não permitir que a arca da aliança fosse levada com ele durante sua fuga de Jerusalém?",

            alternativas: [
                "Porque havia decidido abandonar definitivamente a adoração ao Senhor.",
                "Porque acreditava que a arca deveria permanecer em Jerusalém e confiava na vontade de Deus quanto ao seu retorno.",
                "Porque os sacerdotes se recusaram a acompanhá-lo.",
                "Porque desejava entregar a arca aos exércitos de Absalão."
            ],

            resposta: 1,

            explicacao: "Davi mandou que Zadoque e os sacerdotes retornassem com a arca, demonstrando que não pretendia utilizá-la como instrumento para garantir sua vitória (2 Samuel 15:24-29)."
        },

        {
            pergunta: "Qual foi a atitude de Davi diante da notícia da morte de Absalão?",

            alternativas: [
                "Comemorou publicamente a vitória de seu exército.",
                "Ordenou a execução de todos os soldados que participaram da batalha.",
                "Manifestou profunda tristeza e lamentou a morte do filho.",
                "Abandonou Jerusalém imediatamente."
            ],

            resposta: 2,

            explicacao: "Davi ficou profundamente abalado e lamentou: 'Meu filho Absalão! Meu filho, meu filho Absalão!' (2 Samuel 18:33)."
        },

        {
            pergunta: "Qual foi o resultado do recenseamento realizado por Davi no final do livro?",

            alternativas: [
                "O fortalecimento imediato das fronteiras de Israel.",
                "Uma praga enviada como juízo divino sobre Israel.",
                "A divisão permanente do reino.",
                "A construção imediata do templo por Salomão."
            ],

            resposta: 1,

            explicacao: "Depois do recenseamento, uma praga atingiu Israel. Davi reconheceu seu pecado, intercedeu pelo povo e edificou um altar na eira de Araúna (2 Samuel 24:10-25)."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
       Teologia bíblica, aliança e interpretação.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a importância teológica da aliança davídica apresentada em 2 Samuel 7 para a compreensão posterior da esperança messiânica?",

            alternativas: [
                "Estabelece que todos os descendentes de Davi seriam reis sem interrupção histórica.",
                "Apresenta a promessa de uma dinastia e de um trono duradouro, que se torna fundamento importante da expectativa de um rei davídico definitivo.",
                "Substitui integralmente a aliança feita com Abraão.",
                "Determina que a salvação seria alcançada exclusivamente pela obediência política à monarquia."
            ],

            resposta: 1,

            explicacao: "A promessa de um reino e trono duradouros estabelece uma base fundamental para a esperança messiânica. Os profetas posteriormente associam essa esperança a um descendente de Davi (2 Samuel 7:12-16; Isaías 9:6-7; Jeremias 23:5-6; Lucas 1:32-33)."
        },

        {
            pergunta: "Ao confrontar Davi com a parábola do homem rico e da cordeirinha, qual princípio profético Natã demonstra?",

            alternativas: [
                "O profeta deve evitar confrontar governantes para preservar a estabilidade política.",
                "A autoridade real está acima da responsabilidade moral diante de Deus.",
                "A palavra de Deus confronta a injustiça e responsabiliza até mesmo o rei por seus atos.",
                "Os pecados cometidos em segredo não possuem consequências públicas."
            ],

            resposta: 2,

            explicacao: "Natã confrontou diretamente o rei com a palavra divina, declarando: 'Tu és esse homem'. O episódio evidencia que a autoridade do rei não o coloca acima do juízo de Deus (2 Samuel 12:1-12)."
        },

        {
            pergunta: "Qual tensão teológica aparece na declaração de Natã a Davi depois da confissão de seu pecado?",

            alternativas: [
                "O perdão divino elimina necessariamente todas as consequências temporais do pecado.",
                "O perdão divino é real, mas não impede que determinadas consequências históricas e familiares do pecado permaneçam.",
                "O perdão somente seria concedido se Davi abandonasse o trono.",
                "A confissão de Davi foi considerada insuficiente por Deus."
            ],

            resposta: 1,

            explicacao: "Natã declarou que o Senhor havia perdoado o pecado de Davi, mas também anunciou consequências graves. O texto distingue o perdão divino da eliminação automática de todas as consequências (2 Samuel 12:13-14)."
        },

        {
            pergunta: "Como a narrativa da violência contra Tamar e da morte de Amnom se relaciona com o anúncio feito por Natã em 2 Samuel 12?",

            alternativas: [
                "Demonstra que todos os filhos de Davi abandonaram a fé de maneira definitiva.",
                "Apresenta acontecimentos familiares que integram o quadro das consequências anunciadas após o pecado de Davi.",
                "Indica que Natã havia previsto nominalmente todos os acontecimentos da família real.",
                "Comprova que Tamar foi responsável pela divisão da família."
            ],

            resposta: 1,

            explicacao: "A violência dentro da família real, a vingança de Absalão e a desintegração das relações familiares fazem parte do cenário de consequências anunciado por Natã, embora o texto não reduza cada personagem à responsabilidade de Davi (2 Samuel 12:10-12; 13:1-29)."
        },

        {
            pergunta: "Qual aspecto da atitude de Davi durante sua fuga de Absalão revela sua compreensão da soberania divina?",

            alternativas: [
                "Davi acreditava que a vitória dependia exclusivamente do apoio militar dos sacerdotes.",
                "Davi confiou na possibilidade de retornar se encontrasse favor diante do Senhor, sem tratar a arca como garantia automática de vitória.",
                "Davi considerava que a promessa davídica tornava impossível qualquer sofrimento pessoal.",
                "Davi acreditava que Absalão havia recebido legitimamente a promessa feita a Salomão."
            ],

            resposta: 1,

            explicacao: "Davi declarou que, se encontrasse favor diante do Senhor, voltaria; caso contrário, aceitaria a vontade divina. Sua decisão de devolver a arca demonstra confiança na soberania de Deus (2 Samuel 15:24-29)."
        },

        {
            pergunta: "O que a narrativa da revolta de Absalão revela sobre os limites da autoridade e da estabilidade da monarquia em Israel?",

            alternativas: [
                "A unção real tornava o monarca imune a crises políticas e familiares.",
                "A monarquia dependia exclusivamente da força militar, sem relação com a fidelidade à aliança.",
                "A autoridade real podia ser profundamente abalada por injustiças, conflitos familiares, manipulação política e infidelidade.",
                "A sucessão dinástica eliminava automaticamente as disputas pelo poder."
            ],

            resposta: 2,

            explicacao: "A revolta de Absalão evidencia a fragilidade da estrutura política quando marcada por conflitos familiares, falhas administrativas e ambição. O reinado de Davi permanece sujeito às consequências da condição humana e ao governo de Deus (2 Samuel 13–19)."
        },

        {
            pergunta: "Na composição de 2 Samuel 22, qual é o significado teológico do cântico de Davi?",

            alternativas: [
                "Apresenta Davi como alguém que conquistou suas vitórias exclusivamente por sua própria capacidade.",
                "Expressa louvor ao Senhor como libertador, refúgio e fonte de força, reconhecendo que a vitória depende de Deus.",
                "Defende que os inimigos de Israel deveriam ser adorados como divindades.",
                "Afirma que a aliança davídica anulou a necessidade de confiar em Deus."
            ],

            resposta: 1,

            explicacao: "O cântico celebra o Senhor como rocha, fortaleza, libertador e salvador de Davi. A vitória é atribuída à ação divina, não à autossuficiência do rei (2 Samuel 22:1-51)."
        },

        {
            pergunta: "Qual relação literária e teológica pode ser observada entre 2 Samuel 22 e o Salmo 18?",

            alternativas: [
                "São textos que apresentam narrativas completamente incompatíveis sobre a vida de Davi.",
                "2 Samuel 22 apresenta uma composição de louvor que corresponde, em grande parte, ao texto do Salmo 18.",
                "O Salmo 18 foi escrito por Salomão para substituir o cântico de Davi.",
                "Ambos tratam exclusivamente da construção do templo de Jerusalém."
            ],

            resposta: 1,

            explicacao: "O cântico registrado em 2 Samuel 22 possui correspondência extensa com o Salmo 18, preservando o testemunho de Davi sobre a libertação e a fidelidade do Senhor (2 Samuel 22:1; Salmo 18:1)."
        },

        {
            pergunta: "No encerramento de 2 Samuel, qual é a importância da construção do altar na eira de Araúna?",

            alternativas: [
                "Marca a substituição definitiva da aliança davídica pela aliança mosaica.",
                "Apresenta o reconhecimento do pecado, a oferta de sacrifícios e a resposta divina que interrompe a praga.",
                "Estabelece Jerusalém como capital política pela primeira vez.",
                "Representa a rejeição definitiva do culto sacrificial em Israel."
            ],

            resposta: 1,

            explicacao: "Davi reconheceu sua culpa, comprou a eira, edificou um altar e ofereceu sacrifícios. O Senhor respondeu à súplica pela terra, e a praga cessou (2 Samuel 24:17-25)."
        },

        {
            pergunta: "Considerando o conjunto do livro, qual interpretação melhor expressa a relação entre a promessa divina a Davi e as falhas pessoais do rei?",

            alternativas: [
                "A promessa divina dependia da perfeição moral de Davi, tornando-se inválida após seu pecado.",
                "As falhas de Davi demonstram que Deus abandonou definitivamente a linhagem davídica.",
                "A promessa divina permanece como fundamento da esperança davídica, embora o reinado de Davi revele limites humanos, responsabilidade moral e necessidade de um governo justo.",
                "A aliança davídica ensina que os reis descendentes de Davi não seriam julgados por seus atos."
            ],

            resposta: 2,

            explicacao: "O livro apresenta simultaneamente a fidelidade de Deus à promessa davídica e a responsabilidade moral do rei. A esperança de um governo justo e duradouro ultrapassa as limitações do próprio Davi e aponta para a expectativa messiânica (2 Samuel 7:12-16; 23:1-5; Jeremias 23:5-6)."
        }

    ];


    /* ======================================================
       05. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario(
        "2-samuel",
        "facil",
        facil
    );

    BIBLOS.cadastrarQuestionario(
        "2-samuel",
        "intermediario",
        intermediario
    );

    BIBLOS.cadastrarQuestionario(
        "2-samuel",
        "dificil",
        dificil
    );


    /* ======================================================
       06. REGISTRO DE CONFERÊNCIA
    ====================================================== */

    console.info(
        "BIBLOS: questionários de 2 Samuel cadastrados.",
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