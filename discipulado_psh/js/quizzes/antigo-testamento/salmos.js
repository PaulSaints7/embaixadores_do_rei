/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: SALMOS

   Arquivo: js/quizzes/antigo-testamento/salmos.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   Total: 30 questões
========================================================== */

(function () {

    "use strict";

    if (!window.BIBLOS) {
        console.error("BIBLOS: sistema principal não encontrado.");
        return;
    }


    /* ======================================================
       01. NÍVEL FÁCIL
       Conhecimento de autores, temas e passagens.
    ====================================================== */

    const facil = [

        {
            pergunta: "Quantos salmos compõem o livro de Salmos?",
            alternativas: [
                "100",
                "120",
                "150",
                "200"
            ],
            resposta: 2,
            explicacao: "O livro de Salmos possui 150 cânticos e poemas organizados em cinco livros (Salmos 1–150)."
        },

        {
            pergunta: "Qual personagem bíblico é tradicionalmente associado à composição de muitos salmos?",
            alternativas: [
                "Moisés",
                "Davi",
                "Josué",
                "Elias"
            ],
            resposta: 1,
            explicacao: "Davi é associado a numerosos salmos, embora o Saltério também contenha composições atribuídas a outros autores (Salmos 3; 18; 51)."
        },

        {
            pergunta: "Segundo o Salmo 23, quem é o pastor do salmista?",
            alternativas: [
                "O rei de Israel",
                "O sacerdote",
                "O Senhor",
                "O profeta Samuel"
            ],
            resposta: 2,
            explicacao: "O salmista declara: 'O Senhor é o meu pastor; nada me faltará' (Salmos 23:1)."
        },

        {
            pergunta: "Qual salmo começa com a declaração: 'Bem-aventurado o homem que não anda segundo o conselho dos ímpios'?",
            alternativas: [
                "Salmo 1",
                "Salmo 19",
                "Salmo 51",
                "Salmo 100"
            ],
            resposta: 0,
            explicacao: "O Salmo 1 apresenta o contraste entre o caminho dos justos e o caminho dos ímpios (Salmos 1:1-6)."
        },

        {
            pergunta: "Qual salmo contém a oração de arrependimento de Davi após seu pecado relacionado a Bate-Seba?",
            alternativas: [
                "Salmo 8",
                "Salmo 23",
                "Salmo 51",
                "Salmo 121"
            ],
            resposta: 2,
            explicacao: "O Salmo 51 é tradicionalmente associado ao arrependimento de Davi após a confrontação de Natã (Salmos 51; 2 Samuel 12:1-13)."
        },

        {
            pergunta: "Qual é o tema central do Salmo 100?",
            alternativas: [
                "A construção do templo",
                "O convite à adoração e à gratidão ao Senhor",
                "A queda de Jerusalém",
                "A guerra contra os filisteus"
            ],
            resposta: 1,
            explicacao: "O Salmo 100 convida toda a terra a celebrar, servir e adorar ao Senhor com alegria e gratidão (Salmos 100:1-5)."
        },

        {
            pergunta: "Qual salmo declara que os céus proclamam a glória de Deus?",
            alternativas: [
                "Salmo 19",
                "Salmo 42",
                "Salmo 73",
                "Salmo 150"
            ],
            resposta: 0,
            explicacao: "O Salmo 19 apresenta os céus como testemunhas da glória de Deus e também celebra a perfeição de sua Lei (Salmos 19:1-11)."
        },

        {
            pergunta: "Qual instrumento musical é mencionado no Salmo 150?",
            alternativas: [
                "Somente a harpa",
                "Somente a trombeta",
                "Trombeta, saltério, harpa, tamborim, instrumentos de cordas e flautas, entre outros",
                "Nenhum instrumento musical"
            ],
            resposta: 2,
            explicacao: "O Salmo 150 apresenta diversos instrumentos musicais como parte do louvor a Deus (Salmos 150:3-5)."
        },

        {
            pergunta: "Qual salmo afirma: 'Lâmpada para os meus pés é a tua palavra e luz para o meu caminho'?",
            alternativas: [
                "Salmo 27",
                "Salmo 91",
                "Salmo 119",
                "Salmo 139"
            ],
            resposta: 2,
            explicacao: "O Salmo 119 celebra a Palavra de Deus e sua função de orientar a vida do fiel (Salmos 119:105)."
        },

        {
            pergunta: "Qual é o último salmo do Saltério?",
            alternativas: [
                "Salmo 145",
                "Salmo 147",
                "Salmo 149",
                "Salmo 150"
            ],
            resposta: 3,
            explicacao: "O Salmo 150 encerra o Saltério com um grande chamado universal ao louvor de Deus (Salmos 150:1-6)."
        }

    ];


    /* ======================================================
       02. NÍVEL INTERMEDIÁRIO
       Gêneros literários, contexto e compreensão teológica.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual é a principal característica do Salmo 1?",
            alternativas: [
                "Apresentar uma oração de lamentação coletiva",
                "Contrastar o caminho do justo com o caminho do ímpio",
                "Narrar a construção do templo de Salomão",
                "Descrever a coroação de um rei estrangeiro"
            ],
            resposta: 1,
            explicacao: "O Salmo 1 apresenta dois caminhos: o do justo, que medita na Lei do Senhor, e o dos ímpios, cujo caminho perecerá (Salmos 1:1-6)."
        },

        {
            pergunta: "O que caracteriza os salmos de lamentação?",
            alternativas: [
                "A ausência de qualquer referência a Deus",
                "A expressão de sofrimento, angústia, súplica e, frequentemente, confiança no Senhor",
                "A apresentação exclusiva de regras cerimoniais",
                "A descrição de genealogias familiares"
            ],
            resposta: 1,
            explicacao: "Os salmos de lamentação expressam sofrimento diante de Deus, apresentam pedidos de socorro e frequentemente reafirmam a confiança nele (Salmos 13; 22; 42)."
        },

        {
            pergunta: "Qual é a principal mensagem do Salmo 46?",
            alternativas: [
                "A segurança do povo de Deus encontra-se em sua presença, mesmo diante de grandes perturbações",
                "A força militar de Israel é suficiente para garantir sua sobrevivência",
                "Os problemas humanos desaparecem imediatamente quando alguém ora",
                "A natureza possui poder independente do Criador"
            ],
            resposta: 0,
            explicacao: "O Salmo 46 apresenta Deus como refúgio e fortaleza, socorro presente nas tribulações (Salmos 46:1-11)."
        },

        {
            pergunta: "Qual é a relação entre os Salmos 22 e 23?",
            alternativas: [
                "Ambos tratam exclusivamente da construção do templo",
                "O Salmo 22 expressa profundo sofrimento, enquanto o Salmo 23 apresenta confiança no cuidado pastoral do Senhor",
                "O Salmo 23 contradiz a existência do sofrimento apresentado no Salmo 22",
                "Ambos são genealogias da família de Davi"
            ],
            resposta: 1,
            explicacao: "O Salmo 22 apresenta lamento intenso e confiança em Deus, enquanto o Salmo 23 utiliza a imagem do pastor para expressar cuidado e proteção divina."
        },

        {
            pergunta: "Qual é a característica principal dos salmos de ação de graças?",
            alternativas: [
                "A apresentação de gratidão a Deus por sua intervenção e benefícios",
                "A rejeição de qualquer forma de adoração",
                "A descrição exclusiva dos pecados de outras nações",
                "A apresentação de leis civis para Israel"
            ],
            resposta: 0,
            explicacao: "Os salmos de ação de graças celebram a intervenção divina e reconhecem publicamente os benefícios recebidos do Senhor (Salmos 30; 116; 138)."
        },

        {
            pergunta: "O que o Salmo 51 ensina sobre o arrependimento?",
            alternativas: [
                "Que sacrifícios exteriores substituem completamente a transformação interior",
                "Que o arrependimento envolve reconhecimento do pecado, busca de misericórdia e renovação interior",
                "Que o pecado não possui consequências espirituais",
                "Que o perdão depende exclusivamente da posição social do indivíduo"
            ],
            resposta: 1,
            explicacao: "Davi reconhece seu pecado, pede purificação e deseja um coração puro e um espírito renovado (Salmos 51:1-12)."
        },

        {
            pergunta: "Qual é o tema central do Salmo 73?",
            alternativas: [
                "A dificuldade de compreender a prosperidade dos ímpios e a justiça divina",
                "A organização dos sacerdotes levíticos",
                "A viagem de Israel pelo deserto",
                "A construção da arca da aliança"
            ],
            resposta: 0,
            explicacao: "Asafe enfrenta uma crise ao observar a prosperidade dos ímpios, mas sua perspectiva é transformada ao considerar o destino deles e a presença de Deus (Salmos 73:1-28)."
        },

        {
            pergunta: "O que significa a expressão 'subir à casa do Senhor' em muitos salmos de peregrinação?",
            alternativas: [
                "A participação em viagens de comércio",
                "A peregrinação dos fiéis a Jerusalém para adoração",
                "A fuga dos israelitas para o Egito",
                "A coroação de um novo sacerdote"
            ],
            resposta: 1,
            explicacao: "Os cânticos de peregrinação, especialmente os Salmos 120–134, estão associados à subida a Jerusalém para participar da adoração."
        },

        {
            pergunta: "Qual é a principal característica dos salmos reais?",
            alternativas: [
                "Apresentar exclusivamente experiências domésticas",
                "Tratar da figura do rei, de sua autoridade, responsabilidade e relação com Deus",
                "Descrever apenas a criação dos animais",
                "Apresentar instruções para o trabalho agrícola"
            ],
            resposta: 1,
            explicacao: "Os salmos reais tratam da realeza, da responsabilidade do governante e de sua relação com o Senhor (Salmos 2; 72; 110)."
        },

        {
            pergunta: "Qual é a principal característica do Salmo 139?",
            alternativas: [
                "Apresentar Deus como desconhecedor das ações humanas",
                "Celebrar o conhecimento, a presença e o cuidado de Deus sobre a vida humana",
                "Descrever a divisão do reino de Israel",
                "Apresentar uma oração de dedicação do templo"
            ],
            resposta: 1,
            explicacao: "O Salmo 139 celebra o conhecimento completo que Deus possui do ser humano, sua presença em todos os lugares e sua ação criadora (Salmos 139:1-18)."
        }

    ];


    /* ======================================================
       03. NÍVEL DIFÍCIL
       Teologia bíblica, estrutura do Saltério,
       intertextualidade e interpretação.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é o significado da organização do livro de Salmos em cinco livros?",
            alternativas: [
                "Indica que todos os salmos foram escritos por cinco autores",
                "Apresenta uma organização editorial em cinco grandes divisões, cada uma encerrada por uma fórmula de louvor",
                "Demonstra que o Saltério foi escrito em cinco dias",
                "Estabelece cinco categorias obrigatórias de oração"
            ],
            resposta: 1,
            explicacao: "O Saltério está organizado em cinco livros: Salmos 1–41, 42–72, 73–89, 90–106 e 107–150. Cada divisão possui uma conclusão doxológica (Salmos 41:13; 72:18-19; 89:52; 106:48; 150)."
        },

        {
            pergunta: "Qual é a importância teológica da relação entre os Salmos 1 e 2 na abertura do Saltério?",
            alternativas: [
                "Apresentar a sabedoria da Lei e a realeza do ungido como temas fundamentais para a leitura do Saltério",
                "Demonstrar que a oração é desnecessária para a vida espiritual",
                "Separar definitivamente a adoração da obediência",
                "Apresentar dois relatos diferentes da criação"
            ],
            resposta: 0,
            explicacao: "O Salmo 1 destaca a meditação na Lei do Senhor, enquanto o Salmo 2 apresenta a realeza do ungido de Deus. Juntos, introduzem temas importantes para a leitura do Saltério."
        },

        {
            pergunta: "Como o Novo Testamento interpreta o Salmo 110?",
            alternativas: [
                "Como uma descrição exclusiva do sacerdócio de Arão",
                "Como uma passagem relacionada à identidade messiânica e ao sacerdócio de Cristo",
                "Como uma referência à reconstrução das muralhas de Jerusalém",
                "Como uma profecia sobre o reinado de Saul"
            ],
            resposta: 1,
            explicacao: "Jesus e os autores do Novo Testamento utilizam o Salmo 110 para tratar da identidade e autoridade do Messias, relacionando-o também ao sacerdócio segundo a ordem de Melquisedeque (Mateus 22:41-46; Hebreus 5:5-10; 7:17)."
        },

        {
            pergunta: "Qual é a importância do Salmo 22 na interpretação cristã da paixão de Jesus?",
            alternativas: [
                "O salmo descreve exclusivamente a construção do templo de Jerusalém",
                "O Novo Testamento relaciona expressamente suas imagens e palavras aos acontecimentos da crucificação",
                "O salmo apresenta uma proibição da oração durante o sofrimento",
                "O salmo trata apenas da prosperidade do rei Davi"
            ],
            resposta: 1,
            explicacao: "Os Evangelhos relacionam palavras e imagens do Salmo 22 à paixão de Jesus, incluindo seu clamor inicial e a divisão de suas vestes (Mateus 27:35,46; João 19:23-24)."
        },

        {
            pergunta: "O que caracteriza a literatura sapiencial presente em diversos salmos?",
            alternativas: [
                "A reflexão sobre a vida justa, a sabedoria, a instrução divina e o destino humano",
                "A apresentação exclusiva de rituais sacerdotais",
                "A rejeição da Lei de Deus como orientação para a vida",
                "A descrição de batalhas sem qualquer reflexão moral"
            ],
            resposta: 0,
            explicacao: "Os salmos sapienciais refletem sobre a sabedoria, a justiça, a instrução divina e os caminhos da vida humana (Salmos 1; 37; 49; 73; 119)."
        },

        {
            pergunta: "Qual é a contribuição teológica dos salmos de lamento para a compreensão da oração bíblica?",
            alternativas: [
                "Ensinar que a tristeza deve ser escondida diante de Deus",
                "Demonstrar que a oração legítima pode incluir perguntas, protestos, lágrimas e pedidos de socorro",
                "Estabelecer que Deus não deseja ouvir os questionamentos humanos",
                "Ensinar que o lamento é incompatível com a fé"
            ],
            resposta: 1,
            explicacao: "Os salmos de lamento mostram que o sofrimento pode ser levado honestamente à presença de Deus, sem que isso represente necessariamente abandono da fé (Salmos 13; 22; 42; 88)."
        },

        {
            pergunta: "Qual é a importância do Salmo 89 para a teologia da aliança davídica?",
            alternativas: [
                "Celebra a destruição definitiva de todas as promessas feitas a Abraão",
                "Reafirma a promessa divina a Davi, mas também lamenta a aparente derrota de sua dinastia",
                "Ensina que a aliança com Davi não possuía qualquer dimensão histórica",
                "Apresenta a substituição imediata da monarquia pela instituição sacerdotal"
            ],
            resposta: 1,
            explicacao: "O Salmo 89 celebra a aliança estabelecida com Davi e, posteriormente, expressa perplexidade diante da humilhação do rei e da aparente rejeição da dinastia (Salmos 89:3-4,19-37,38-51)."
        },

        {
            pergunta: "Qual é o significado teológico da declaração do Salmo 8 de que o ser humano foi feito um pouco menor que os seres celestiais e coroado de glória e honra?",
            alternativas: [
                "Atribuir ao ser humano independência absoluta em relação ao Criador",
                "Apresentar a dignidade humana e sua responsabilidade dentro da criação de Deus",
                "Ensinar que o ser humano possui a mesma natureza e autoridade de Deus",
                "Negar a responsabilidade humana sobre a criação"
            ],
            resposta: 1,
            explicacao: "O Salmo 8 celebra a dignidade concedida por Deus à humanidade e sua responsabilidade sobre as obras da criação (Salmos 8:4-8). Hebreus 2 também retoma essa passagem em sua reflexão sobre Cristo."
        },

        {
            pergunta: "Como o Salmo 119 apresenta a relação entre a Lei de Deus e a vida espiritual?",
            alternativas: [
                "Como uma obrigação externa sem relação com a comunhão com Deus",
                "Como expressão da instrução divina que orienta, ilumina e sustenta a caminhada do fiel",
                "Como uma instituição ultrapassada e sem valor espiritual",
                "Como um conjunto de regras destinado apenas aos governantes"
            ],
            resposta: 1,
            explicacao: "O Salmo 119 apresenta a Palavra de Deus como fonte de orientação, sabedoria, consolo e perseverança para a vida do fiel (Salmos 119:9-16,97-105)."
        },

        {
            pergunta: "Qual é a função teológica do Salmo 150 no encerramento do Saltério?",
            alternativas: [
                "Encerrar o livro com uma lamentação sobre a queda de Jerusalém",
                "Concluir a coleção com um chamado abrangente ao louvor de Deus, envolvendo tudo o que tem fôlego",
                "Apresentar uma nova aliança entre Israel e as nações",
                "Descrever a coroação de um novo rei em Jerusalém"
            ],
            resposta: 1,
            explicacao: "O Salmo 150 encerra o Saltério com uma convocação universal ao louvor, culminando na declaração de que todo ser que respira deve louvar ao Senhor (Salmos 150:1-6)."
        }

    ];


    /* ======================================================
       04. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario("salmos", "facil", facil);

    BIBLOS.cadastrarQuestionario("salmos", "intermediario", intermediario);

    BIBLOS.cadastrarQuestionario("salmos", "dificil", dificil);


    /* ======================================================
       05. VERIFICAÇÃO DE INTEGRIDADE
    ====================================================== */

    console.info("BIBLOS — Questionários de Salmos carregados.");

    console.info("Nível fácil:", facil.length, "questões.");

    console.info("Nível intermediário:", intermediario.length, "questões.");

    console.info("Nível difícil:", dificil.length, "questões.");

    console.info(
        "Total:",
        facil.length + intermediario.length + dificil.length,
        "questões."
    );

})();