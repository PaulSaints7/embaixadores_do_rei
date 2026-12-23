/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: 1 SAMUEL

   Arquivo: js/quizzes/antigo-testamento/1-samuel.js

   Níveis:
   - Fácil
   - Intermediário
   - Difícil

   Total: 30 questões
   Cadastro imediato para carregamento dinâmico.
========================================================== */

(function () {

    "use strict";

    /* ======================================================
       01. VERIFICAÇÃO DO SISTEMA
    ====================================================== */

    if (
        !window.BIBLOS ||
        typeof window.BIBLOS.cadastrarQuestionario !== "function"
    ) {
        console.error(
            "BIBLOS: sistema de questionários indisponível para 1 Samuel."
        );
        return;
    }

    const BIBLOS = window.BIBLOS;


    /* ======================================================
       02. NÍVEL FÁCIL
    ====================================================== */

    const facil = [

        {
            pergunta: "Quem foi a mãe de Samuel?",
            alternativas: [
                "Ana",
                "Penina",
                "Abigail",
                "Mical"
            ],
            resposta: 0,
            explicacao: "Ana era estéril e orou ao Senhor pedindo um filho. Deus ouviu sua oração e ela deu à luz Samuel (1 Samuel 1:9-20)."
        },

        {
            pergunta: "Qual era o nome do sacerdote que orientou Samuel quando ele ouviu a voz de Deus?",
            alternativas: [
                "Arão",
                "Eli",
                "Fineias",
                "Zadoque"
            ],
            resposta: 1,
            explicacao: "Eli era o sacerdote que orientou Samuel a responder ao Senhor quando ouvisse novamente sua voz (1 Samuel 3:8-9)."
        },

        {
            pergunta: "Qual era o nome dos dois filhos de Eli?",
            alternativas: [
                "Nadabe e Abiú",
                "Caim e Abel",
                "Hofni e Fineias",
                "Gade e Natã"
            ],
            resposta: 2,
            explicacao: "Hofni e Fineias eram filhos de Eli e exerciam o sacerdócio, mas praticavam graves pecados (1 Samuel 2:12-17)."
        },

        {
            pergunta: "Qual povo capturou a arca da aliança durante uma batalha contra Israel?",
            alternativas: [
                "Moabitas",
                "Filisteus",
                "Edomitas",
                "Amalequitas"
            ],
            resposta: 1,
            explicacao: "Os filisteus derrotaram Israel e capturaram a arca de Deus (1 Samuel 4:10-11)."
        },

        {
            pergunta: "Qual foi o nome do primeiro rei de Israel?",
            alternativas: [
                "Davi",
                "Salomão",
                "Saul",
                "Jeroboão"
            ],
            resposta: 2,
            explicacao: "Saul, filho de Quis, da tribo de Benjamim, foi escolhido e ungido como primeiro rei de Israel (1 Samuel 9:1-2; 10:1)."
        },

        {
            pergunta: "Quem ungiu Saul como rei de Israel?",
            alternativas: [
                "Samuel",
                "Eli",
                "Natã",
                "Gade"
            ],
            resposta: 0,
            explicacao: "Samuel ungiu Saul por orientação do Senhor (1 Samuel 10:1)."
        },

        {
            pergunta: "Qual era o nome do pai de Davi?",
            alternativas: [
                "Boaz",
                "Jessé",
                "Obede",
                "Jônatas"
            ],
            resposta: 1,
            explicacao: "Davi era filho de Jessé, um homem de Belém pertencente à tribo de Judá (1 Samuel 16:1,11)."
        },

        {
            pergunta: "Qual gigante filisteu foi derrotado por Davi?",
            alternativas: [
                "Golias",
                "Abimeleque",
                "Sísera",
                "Og"
            ],
            resposta: 0,
            explicacao: "Davi enfrentou Golias, o guerreiro filisteu de Gate, confiando no nome do Senhor (1 Samuel 17:4,45-50)."
        },

        {
            pergunta: "Qual era o nome do filho de Saul que se tornou grande amigo de Davi?",
            alternativas: [
                "Isbosete",
                "Jônatas",
                "Abner",
                "Mefibosete"
            ],
            resposta: 1,
            explicacao: "Jônatas desenvolveu profunda amizade com Davi e estabeleceu com ele uma aliança (1 Samuel 18:1-4)."
        },

        {
            pergunta: "Como termina o livro de 1 Samuel?",
            alternativas: [
                "Com a coroação de Davi em Jerusalém",
                "Com a construção do templo",
                "Com a morte de Saul e de seus filhos na batalha contra os filisteus",
                "Com a divisão do reino de Israel"
            ],
            resposta: 2,
            explicacao: "O livro termina narrando a morte de Saul e de seus filhos na batalha contra os filisteus no monte Gilboa (1 Samuel 31:1-6)."
        }

    ];


    /* ======================================================
       03. NÍVEL INTERMEDIÁRIO
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Por que Ana levou Samuel ao santuário em Siló?",
            alternativas: [
                "Para que ele fosse treinado como guerreiro",
                "Para cumprir o voto que havia feito ao Senhor",
                "Para que se tornasse rei de Israel",
                "Para que fosse adotado por Eli"
            ],
            resposta: 1,
            explicacao: "Ana havia prometido dedicar seu filho ao Senhor caso recebesse a bênção de ter uma criança. Depois do nascimento, cumpriu seu voto (1 Samuel 1:11,24-28)."
        },

        {
            pergunta: "Qual foi a principal falha dos filhos de Eli no exercício do sacerdócio?",
            alternativas: [
                "Recusavam-se a oferecer sacrifícios",
                "Desprezavam as ofertas do Senhor e praticavam condutas perversas",
                "Abandonaram Israel para servir aos filisteus",
                "Proibiram Samuel de servir no santuário"
            ],
            resposta: 1,
            explicacao: "Hofni e Fineias desprezavam as ofertas do Senhor e praticavam abusos, demonstrando desprezo pela santidade do sacerdócio (1 Samuel 2:12-17,22)."
        },

        {
            pergunta: "Qual foi a mensagem central do chamado de Samuel durante a noite?",
            alternativas: [
                "A promessa de que Eli se tornaria rei",
                "O anúncio do julgamento sobre a casa de Eli",
                "A ordem para construir um templo em Jerusalém",
                "A convocação para iniciar uma guerra contra Moabe"
            ],
            resposta: 1,
            explicacao: "Deus revelou a Samuel que julgaria a casa de Eli por causa da iniquidade de seus filhos e da omissão de Eli (1 Samuel 3:11-14)."
        },

        {
            pergunta: "O que aconteceu com a arca da aliança quando foi levada pelos filisteus?",
            alternativas: [
                "Permaneceu no campo de batalha",
                "Foi destruída pelos soldados",
                "Provocou juízos nas cidades filisteias",
                "Foi imediatamente devolvida por Samuel"
            ],
            resposta: 2,
            explicacao: "A presença da arca entre os filisteus foi acompanhada de juízos, incluindo a queda do ídolo Dagom e aflições nas cidades (1 Samuel 5:1-12)."
        },

        {
            pergunta: "Por que o povo de Israel pediu um rei?",
            alternativas: [
                "Porque desejava abandonar toda forma de organização",
                "Porque queria ser como as outras nações e ter um rei que o governasse e liderasse nas guerras",
                "Porque Samuel havia proibido a existência de juízes",
                "Porque os filisteus exigiram que Israel tivesse um rei"
            ],
            resposta: 1,
            explicacao: "Os anciãos pediram um rei para governá-los e liderá-los, desejando ser semelhantes às outras nações (1 Samuel 8:4-5,19-20)."
        },

        {
            pergunta: "Qual foi a advertência de Samuel sobre o comportamento de um rei?",
            alternativas: [
                "O rei não poderia possuir terras",
                "O rei tomaria filhos, filhas, campos, servos e parte da produção do povo",
                "O rei deveria abandonar o exército",
                "O rei seria obrigado a viver fora de Israel"
            ],
            resposta: 1,
            explicacao: "Samuel advertiu que a monarquia poderia impor pesados encargos ao povo, tomando seus filhos, propriedades e recursos (1 Samuel 8:10-18)."
        },

        {
            pergunta: "Por que Saul perdeu o favor divino em relação à sua posição como rei?",
            alternativas: [
                "Porque se recusou a construir Jerusalém",
                "Porque desobedeceu às instruções do Senhor em momentos decisivos",
                "Porque se recusou a lutar contra os filisteus",
                "Porque entregou o trono voluntariamente a Davi"
            ],
            resposta: 1,
            explicacao: "Saul desobedeceu às ordens do Senhor, especialmente nos episódios de 1 Samuel 13 e 15, e foi rejeitado como rei."
        },

        {
            pergunta: "Qual foi a principal razão apresentada por Samuel para a rejeição de Saul após a campanha contra Amaleque?",
            alternativas: [
                "Saul não reuniu soldados suficientes",
                "Saul poupou Agague e o melhor dos animais, contrariando a ordem recebida",
                "Saul perdeu a arca da aliança",
                "Saul se recusou a oferecer qualquer sacrifício"
            ],
            resposta: 1,
            explicacao: "Saul não cumpriu integralmente a ordem divina e tentou justificar sua desobediência. Samuel declarou que obedecer é melhor do que sacrificar (1 Samuel 15:9-23)."
        },

        {
            pergunta: "O que Deus ensinou a Samuel quando ele foi à casa de Jessé para ungir um novo rei?",
            alternativas: [
                "A aparência física é a principal evidência de liderança",
                "O Senhor vê o coração, e não apenas a aparência exterior",
                "O filho mais velho sempre deve receber a unção",
                "A riqueza familiar determina a escolha divina"
            ],
            resposta: 1,
            explicacao: "Deus ensinou que o ser humano vê o exterior, mas o Senhor vê o coração (1 Samuel 16:6-7)."
        },

        {
            pergunta: "Por que Davi recusou utilizar a armadura de Saul no confronto com Golias?",
            alternativas: [
                "Porque desprezava o exército de Israel",
                "Porque não estava acostumado com aquele equipamento e preferiu utilizar seus instrumentos habituais",
                "Porque não pretendia enfrentar Golias",
                "Porque Saul havia proibido o uso de armas"
            ],
            resposta: 1,
            explicacao: "Davi experimentou a armadura, mas não conseguiu utilizá-la por não estar acostumado. Preferiu sua funda e suas pedras (1 Samuel 17:38-40)."
        }

    ];


    /* ======================================================
       04. NÍVEL DIFÍCIL
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual é a importância teológica do cântico de Ana em 1 Samuel 2:1-10?",
            alternativas: [
                "Apresenta apenas uma celebração pessoal pelo nascimento de Samuel",
                "Expressa a soberania de Deus, que humilha os orgulhosos e exalta os humildes",
                "Ensina que a riqueza é sinal absoluto de aprovação divina",
                "Anuncia a construção do primeiro templo de Israel"
            ],
            resposta: 1,
            explicacao: "O cântico apresenta Deus como soberano sobre a vida, a morte, a riqueza, a pobreza e a condição humana. Também antecipa a linguagem da realeza e do ungido do Senhor (1 Samuel 2:1-10)."
        },

        {
            pergunta: "Qual relação existe entre a corrupção dos filhos de Eli e o julgamento anunciado contra sua casa?",
            alternativas: [
                "A posição sacerdotal garantia imunidade contra o julgamento",
                "O julgamento estava relacionado à corrupção dos filhos e à omissão de Eli diante de suas práticas",
                "O julgamento ocorreu exclusivamente porque Samuel foi chamado",
                "A condenação foi motivada pela ausência de um rei"
            ],
            resposta: 1,
            explicacao: "O texto denuncia a perversidade dos filhos de Eli e também sua falha em repreendê-los adequadamente, apresentando responsabilidade espiritual e moral no exercício da liderança (1 Samuel 2:22-25; 3:13)."
        },

        {
            pergunta: "O episódio da captura da arca pelos filisteus ensina principalmente que:",
            alternativas: [
                "A presença da arca garantia vitória militar independentemente da conduta do povo",
                "Deus estava limitado ao território de Israel",
                "A presença de Deus não pode ser manipulada como instrumento de segurança ou poder humano",
                "Os filisteus possuíam maior autoridade espiritual que Israel"
            ],
            resposta: 2,
            explicacao: "Israel tentou utilizar a arca como garantia de vitória, mas foi derrotado. A narrativa demonstra que a presença divina não pode ser manipulada como objeto de proteção automática (1 Samuel 4:3-11)."
        },

        {
            pergunta: "Como devemos compreender a afirmação de Samuel de que obedecer é melhor do que sacrificar?",
            alternativas: [
                "Os sacrifícios estabelecidos na Lei eram sempre pecaminosos",
                "A prática religiosa exterior não substitui a obediência à palavra de Deus",
                "A oração deveria substituir todos os mandamentos",
                "Os sacerdotes possuíam autoridade superior à palavra divina"
            ],
            resposta: 1,
            explicacao: "Samuel denuncia a tentativa de Saul de justificar sua desobediência por meio de uma prática religiosa. O culto não legitima a rebeldia contra Deus (1 Samuel 15:22-23)."
        },

        {
            pergunta: "Qual tensão teológica aparece no pedido de Israel por um rei em 1 Samuel 8?",
            alternativas: [
                "A monarquia era absolutamente proibida em toda a legislação de Israel",
                "O povo desejava uma estrutura monárquica semelhante à das outras nações, demonstrando rejeição ao governo de Deus como seu rei",
                "O povo queria eliminar todas as tribos de Israel",
                "A monarquia era exigida pelos sacerdotes filisteus"
            ],
            resposta: 1,
            explicacao: "Deus declara a Samuel que o povo o havia rejeitado como rei. O problema não era simplesmente a existência de um monarca, mas a motivação e a forma como o povo buscava essa instituição (1 Samuel 8:4-9)."
        },

        {
            pergunta: "Qual princípio é apresentado em 1 Samuel 16:7 na escolha de Davi?",
            alternativas: [
                "A linhagem familiar é o único critério divino",
                "A aparência física determina a aprovação de Deus",
                "Deus avalia o coração, diferentemente do julgamento humano baseado na aparência",
                "A experiência militar é indispensável para receber o chamado divino"
            ],
            resposta: 2,
            explicacao: "O Senhor rejeitou a avaliação baseada na aparência e revelou que considera o coração. A escolha de Davi demonstra a liberdade e a soberania divinas (1 Samuel 16:6-13)."
        },

        {
            pergunta: "Qual é a principal diferença entre a confiança de Davi e a perspectiva de Golias no confronto narrado em 1 Samuel 17?",
            alternativas: [
                "Davi confiava exclusivamente em sua força física, enquanto Golias confiava em seus soldados",
                "Davi interpretava o conflito à luz da honra do Senhor, enquanto Golias confiava em sua superioridade militar",
                "Davi pretendia negociar com os filisteus, enquanto Golias desejava a paz",
                "Davi desconhecia o perigo, enquanto Golias compreendia a aliança de Israel"
            ],
            resposta: 1,
            explicacao: "Davi declara que o confronto pertence ao Senhor e que a vitória demonstraria que Deus não depende de armas ou força humana (1 Samuel 17:45-47)."
        },

        {
            pergunta: "Como a amizade entre Davi e Jônatas é apresentada em relação à sucessão real?",
            alternativas: [
                "Jônatas procura eliminar Davi para garantir o trono",
                "Jônatas reconhece a futura posição de Davi e estabelece com ele uma aliança de lealdade",
                "Jônatas abandona sua família e se torna sacerdote",
                "Jônatas exige que Davi renuncie à sua unção"
            ],
            resposta: 1,
            explicacao: "Jônatas reconhece a importância de Davi e estabelece com ele uma aliança, mesmo diante das tensões provocadas pela sucessão real (1 Samuel 18:1-4; 20:12-17,42; 23:16-18)."
        },

        {
            pergunta: "Qual é o significado narrativo do fato de Davi poupar a vida de Saul em mais de uma ocasião?",
            alternativas: [
                "Davi considerava Saul incapaz de governar",
                "Davi demonstrava respeito pela posição de Saul como ungido do Senhor e recusava tomar o trono pela violência",
                "Davi havia abandonado qualquer esperança de se tornar rei",
                "Davi acreditava que Saul jamais poderia ser julgado por Deus"
            ],
            resposta: 1,
            explicacao: "Davi se recusa a matar Saul, reconhecendo sua condição de ungido do Senhor e deixando o julgamento nas mãos de Deus (1 Samuel 24:4-7; 26:9-11)."
        },

        {
            pergunta: "Qual é a importância do relato da morte de Saul para a transição entre 1 e 2 Samuel?",
            alternativas: [
                "Encerra definitivamente a história da monarquia em Israel",
                "Prepara a narrativa para a ascensão de Davi ao trono, embora sua consolidação como rei ainda seja narrada em 2 Samuel",
                "Demonstra que Davi já governava todas as tribos antes da morte de Saul",
                "Marca o início do reinado de Salomão"
            ],
            resposta: 1,
            explicacao: "A morte de Saul encerra seu reinado e prepara a transição para Davi. Em 2 Samuel, Davi será inicialmente reconhecido como rei de Judá e depois sobre todo Israel (1 Samuel 31:1-6; 2 Samuel 2:1-4; 5:1-5)."
        }

    ];


    /* ======================================================
       05. CADASTRO IMEDIATO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario("1-samuel", "facil", facil);

    BIBLOS.cadastrarQuestionario("1-samuel", "intermediario", intermediario);

    BIBLOS.cadastrarQuestionario("1-samuel", "dificil", dificil);


    console.log("BIBLOS: questionários de 1 Samuel carregados com sucesso.");

})();