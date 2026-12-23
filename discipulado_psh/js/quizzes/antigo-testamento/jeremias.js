/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: JEREMIAS

   Arquivo: js/quizzes/antigo-testamento/jeremias.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   Total: 30 questões

   OBJETIVOS:
   - Conhecer o chamado e o ministério de Jeremias.
   - Compreender o contexto histórico de Judá.
   - Estudar as advertências contra idolatria e injustiça.
   - Conhecer os acontecimentos relacionados à queda de Jerusalém.
   - Compreender a promessa da Nova Aliança.
   - Reconhecer a esperança de restauração anunciada pelo profeta.

========================================================== */


/* ==========================================================
   01. NÍVEL FÁCIL
========================================================== */

const facil = [

    {
        pergunta: "De qual cidade era Jeremias?",
        alternativas: [
            "Belém",
            "Anatote",
            "Jericó",
            "Hebrom"
        ],
        resposta: 1,
        explicacao: "Jeremias era natural de Anatote, na terra de Benjamim, e pertencia a uma família sacerdotal (Jeremias 1:1)."
    },

    {
        pergunta: "Quem chamou Jeremias para ser profeta?",
        alternativas: [
            "O rei Josias",
            "O sacerdote Hilquias",
            "O Senhor Deus",
            "O profeta Isaías"
        ],
        resposta: 2,
        explicacao: "O Senhor chamou Jeremias antes mesmo de seu nascimento, separando-o para ser profeta às nações (Jeremias 1:4-5)."
    },

    {
        pergunta: "Durante o governo de qual rei de Judá Jeremias recebeu seu chamado profético?",
        alternativas: [
            "Josias",
            "Davi",
            "Salomão",
            "Ezequias"
        ],
        resposta: 0,
        explicacao: "Jeremias recebeu seu chamado no décimo terceiro ano do reinado de Josias (Jeremias 1:2)."
    },

    {
        pergunta: "Qual foi a resposta inicial de Jeremias quando Deus o chamou?",
        alternativas: [
            "Declarou que já era um profeta experiente",
            "Disse que não sabia falar, pois era muito jovem",
            "Pediu imediatamente um palácio",
            "Recusou-se a ouvir a voz de Deus"
        ],
        resposta: 1,
        explicacao: "Jeremias respondeu que não sabia falar e que era ainda muito jovem, mas Deus prometeu estar com ele (Jeremias 1:6-8)."
    },

    {
        pergunta: "Qual objeto Deus mostrou a Jeremias em uma visão para representar que estava atento à sua palavra?",
        alternativas: [
            "Uma espada",
            "Uma vara de amendoeira",
            "Uma coroa de ouro",
            "Uma lâmpada"
        ],
        resposta: 1,
        explicacao: "Jeremias viu uma vara de amendoeira. O Senhor explicou que estava atento para cumprir sua palavra (Jeremias 1:11-12)."
    },

    {
        pergunta: "Qual cidade foi o principal alvo das advertências de Jeremias?",
        alternativas: [
            "Nínive",
            "Damasco",
            "Jerusalém",
            "Tiro"
        ],
        resposta: 2,
        explicacao: "Jeremias anunciou repetidamente o juízo de Deus sobre Jerusalém e o reino de Judá por causa de seus pecados."
    },

    {
        pergunta: "Qual império foi utilizado por Deus como instrumento de juízo contra Judá?",
        alternativas: [
            "Império Persa",
            "Império Babilônico",
            "Império Romano",
            "Império Grego"
        ],
        resposta: 1,
        explicacao: "Os babilônios, sob Nabucodonosor, conquistaram Jerusalém e levaram parte de sua população para o exílio (Jeremias 25:8-11)."
    },

    {
        pergunta: "Qual rei de Judá queimou o rolo que continha as palavras proféticas de Jeremias?",
        alternativas: [
            "Josias",
            "Zedequias",
            "Jeoaquim",
            "Ezequias"
        ],
        resposta: 2,
        explicacao: "O rei Jeoaquim cortou e queimou o rolo que Baruque havia escrito com as palavras ditadas por Jeremias (Jeremias 36:20-26)."
    },

    {
        pergunta: "Quem era Baruque?",
        alternativas: [
            "Um general babilônico",
            "O escriba que registrava as palavras de Jeremias",
            "O rei de Judá",
            "Um sacerdote do templo de Jerusalém"
        ],
        resposta: 1,
        explicacao: "Baruque era escriba e colaborador de Jeremias, responsável por registrar suas palavras em um rolo (Jeremias 36:4)."
    },

    {
        pergunta: "Qual promessa importante aparece em Jeremias 31:31?",
        alternativas: [
            "A reconstrução da torre de Babel",
            "O estabelecimento de uma Nova Aliança",
            "A conquista do Egito por Judá",
            "A restauração do reino de Salomão"
        ],
        resposta: 1,
        explicacao: "Deus anuncia que estabelecerá uma Nova Aliança com a casa de Israel e com a casa de Judá (Jeremias 31:31)."
    }

];


/* ==========================================================
   02. NÍVEL INTERMEDIÁRIO
========================================================== */

const intermediario = [

    {
        pergunta: "Qual era uma das principais denúncias de Jeremias contra o povo de Judá?",
        alternativas: [
            "A ausência de comércio com as nações estrangeiras",
            "A idolatria, a injustiça e o abandono da aliança com Deus",
            "A falta de expansão territorial",
            "A ausência de um exército suficientemente numeroso"
        ],
        resposta: 1,
        explicacao: "Jeremias denunciou a infidelidade religiosa, a injustiça social e a violação da aliança estabelecida entre Deus e seu povo (Jeremias 2:11-13; 7:5-11)."
    },

    {
        pergunta: "O que Jeremias denunciou no chamado sermão do templo, em Jeremias 7?",
        alternativas: [
            "A construção de novos altares em Samaria",
            "A confiança supersticiosa no templo enquanto o povo persistia na injustiça e na idolatria",
            "A necessidade de abandonar toda forma de culto público",
            "A proibição de oferecer sacrifícios em Jerusalém"
        ],
        resposta: 1,
        explicacao: "Jeremias advertiu que a presença do templo não protegeria o povo enquanto continuasse praticando injustiça, opressão e idolatria (Jeremias 7:4-11)."
    },

    {
        pergunta: "Qual imagem Jeremias utiliza em Jeremias 18 para ensinar sobre a soberania de Deus?",
        alternativas: [
            "Um pastor procurando uma ovelha",
            "Um oleiro trabalhando o barro",
            "Um agricultor colhendo trigo",
            "Um ferreiro fabricando uma espada"
        ],
        resposta: 1,
        explicacao: "Na casa do oleiro, Jeremias observa como o artesão trabalha o barro, imagem utilizada para ensinar sobre a autoridade de Deus sobre as nações (Jeremias 18:1-10)."
    },

    {
        pergunta: "O que Jeremias fez para ilustrar a submissão de Judá ao domínio babilônico?",
        alternativas: [
            "Construiu um altar de pedras",
            "Utilizou um jugo de madeira sobre o próprio pescoço",
            "Vestiu roupas de sacerdote",
            "Quebrou uma espada diante do templo"
        ],
        resposta: 1,
        explicacao: "Jeremias utilizou um jugo de madeira como sinal profético de que as nações deveriam submeter-se ao domínio de Nabucodonosor (Jeremias 27:1-8)."
    },

    {
        pergunta: "Qual profeta se opôs publicamente à mensagem de Jeremias, anunciando que o jugo da Babilônia seria quebrado rapidamente?",
        alternativas: [
            "Habacuque",
            "Hanania",
            "Malaquias",
            "Sofonias"
        ],
        resposta: 1,
        explicacao: "Hanania anunciou falsamente que Deus quebraria o jugo babilônico em pouco tempo, contrariando a mensagem de Jeremias (Jeremias 28:1-4)."
    },

    {
        pergunta: "Qual orientação Jeremias transmitiu aos judeus exilados na Babilônia?",
        alternativas: [
            "Organizar imediatamente uma revolta contra Nabucodonosor",
            "Construir casas, plantar, constituir famílias e buscar a paz da cidade onde estavam",
            "Abandonar completamente sua identidade religiosa",
            "Retornar secretamente a Jerusalém"
        ],
        resposta: 1,
        explicacao: "Jeremias orientou os exilados a construírem suas vidas na Babilônia e a buscarem a paz da cidade, pois o exílio duraria determinado período (Jeremias 29:4-7)."
    },

    {
        pergunta: "Qual rei governava Judá durante a queda de Jerusalém?",
        alternativas: [
            "Josias",
            "Zedequias",
            "Jeoaquim",
            "Manassés"
        ],
        resposta: 1,
        explicacao: "Zedequias era rei quando Jerusalém foi conquistada pelos babilônios, após um período de cerco (Jeremias 39:1-7)."
    },

    {
        pergunta: "O que aconteceu com Jeremias depois da conquista de Jerusalém pelos babilônios?",
        alternativas: [
            "Foi executado imediatamente",
            "Recebeu liberdade dos oficiais babilônicos e permaneceu sob a proteção de Gedalias por algum tempo",
            "Foi coroado rei de Judá",
            "Foi levado diretamente para Roma"
        ],
        resposta: 1,
        explicacao: "Os babilônios libertaram Jeremias e permitiram que ele permanecesse na terra, sob a administração de Gedalias (Jeremias 39:11-14; 40:5-6)."
    },

    {
        pergunta: "Qual é o significado da promessa da Nova Aliança em Jeremias 31:33?",
        alternativas: [
            "A substituição da adoração a Deus pela sabedoria humana",
            "A lei de Deus seria escrita no coração do seu povo, estabelecendo uma relação renovada com Ele",
            "A eliminação de toda responsabilidade moral",
            "A restauração exclusiva das instituições políticas de Judá"
        ],
        resposta: 1,
        explicacao: "Deus promete colocar sua lei no interior do povo e escrevê-la em seu coração, renovando a relação de aliança (Jeremias 31:33)."
    },

    {
        pergunta: "Qual acontecimento é narrado em Jeremias 32?",
        alternativas: [
            "A compra de um campo por Jeremias como sinal de esperança na futura restauração",
            "A construção da arca da aliança",
            "A coroação de Davi em Hebrom",
            "A travessia do mar Vermelho"
        ],
        resposta: 0,
        explicacao: "Mesmo durante o cerco de Jerusalém, Jeremias comprou um campo em Anatote, simbolizando a esperança de que casas, campos e vinhas voltariam a ser adquiridos na terra (Jeremias 32:6-15)."
    }

];


/* ==========================================================
   03. NÍVEL DIFÍCIL
========================================================== */

const dificil = [

    {
        pergunta: "Qual é a importância teológica da promessa da Nova Aliança em Jeremias 31:31-34?",
        alternativas: [
            "Ela anuncia apenas uma mudança na administração política de Judá",
            "Ela anuncia uma renovação da relação de aliança, marcada pela interiorização da lei, pelo conhecimento de Deus e pelo perdão dos pecados",
            "Ela elimina toda continuidade entre a revelação anterior e a posterior",
            "Ela estabelece que o povo não precisará mais de qualquer relação com Deus"
        ],
        resposta: 1,
        explicacao: "A Nova Aliança envolve a lei escrita no coração, o conhecimento de Deus e o perdão da iniquidade, constituindo uma promessa central na teologia bíblica (Jeremias 31:31-34)."
    },

    {
        pergunta: "Como o Novo Testamento relaciona a promessa da Nova Aliança de Jeremias 31 à pessoa e à obra de Jesus Cristo?",
        alternativas: [
            "Apenas como uma referência histórica à reconstrução de Jerusalém",
            "Jesus identifica o cálice da Ceia com a Nova Aliança em seu sangue",
            "Jesus afirma que a promessa não possui relevância para seus discípulos",
            "A promessa é relacionada exclusivamente ao reinado de Davi"
        ],
        resposta: 1,
        explicacao: "Jesus relaciona o cálice à Nova Aliança em seu sangue (Lucas 22:20), e Hebreus 8:6-13 desenvolve a relação entre a obra de Cristo e a promessa de Jeremias."
    },

    {
        pergunta: "Qual é a importância da imagem do oleiro em Jeremias 18:1-10 para a compreensão da soberania divina?",
        alternativas: [
            "Ela ensina que as decisões humanas não possuem qualquer significado",
            "Ela apresenta a autoridade de Deus sobre as nações e destaca que a resposta humana está relacionada às advertências e promessas divinas",
            "Ela afirma que Deus nunca modifica seu tratamento em relação às nações",
            "Ela ensina que somente Israel está sujeito ao juízo divino"
        ],
        resposta: 1,
        explicacao: "A imagem do oleiro demonstra a autoridade de Deus e, nos versículos 7-10, relaciona o anúncio de juízo ou bênção à resposta das nações."
    },

    {
        pergunta: "Qual é o sentido teológico da denúncia contra a confiança no templo em Jeremias 7?",
        alternativas: [
            "A presença física do templo garantia proteção independentemente da conduta do povo",
            "O culto externo não substitui a fidelidade à aliança, a justiça e a obediência a Deus",
            "Todo culto realizado em Jerusalém era considerado ilegítimo",
            "A justiça social era irrelevante para a vida religiosa"
        ],
        resposta: 1,
        explicacao: "Jeremias denuncia a falsa segurança religiosa baseada na existência do templo, enquanto o povo pratica injustiça e idolatria (Jeremias 7:4-11)."
    },

    {
        pergunta: "Qual é a importância histórica e teológica da correspondência de Jeremias com os exilados em Jeremias 29?",
        alternativas: [
            "Ela apresenta uma orientação para viver fielmente durante o exílio, rejeitando falsas expectativas de retorno imediato",
            "Ela ordena que os judeus abandonem sua identidade religiosa",
            "Ela anuncia que a Babilônia seria destruída no mesmo ano",
            "Ela proíbe qualquer oração em favor da cidade estrangeira"
        ],
        resposta: 0,
        explicacao: "Jeremias orienta os exilados a viverem, trabalharem e buscarem a paz da cidade, anunciando que o retorno aconteceria depois dos setenta anos (Jeremias 29:4-14)."
    },

    {
        pergunta: "Como deve ser compreendida a referência aos setenta anos de exílio em Jeremias 25:11-12 e 29:10?",
        alternativas: [
            "Como um número sem qualquer relação com o contexto histórico",
            "Como um período profético associado ao domínio babilônico e à futura restauração, cuja aplicação cronológica é discutida pelos estudiosos",
            "Como uma indicação de que todos os judeus morreriam exatamente aos setenta anos",
            "Como uma referência à duração do reinado de Davi"
        ],
        resposta: 1,
        explicacao: "Os setenta anos estão associados ao período de domínio babilônico e à promessa de restauração. A identificação exata de seu início e término envolve questões históricas e interpretativas."
    },

    {
        pergunta: "Qual é a relação entre Jeremias 23:5-6 e a esperança messiânica presente na tradição bíblica?",
        alternativas: [
            "O texto anuncia um descendente de Davi que exercerá justiça e retidão",
            "O texto anuncia a restauração do sacerdócio egípcio",
            "O texto promete que Judá nunca mais enfrentará qualquer conflito",
            "O texto descreve a coroação de Nabucodonosor"
        ],
        resposta: 0,
        explicacao: "Jeremias anuncia um Renovo justo da linhagem de Davi, que reinará com sabedoria e exercerá justiça (Jeremias 23:5-6)."
    },

    {
        pergunta: "Qual é a importância de Jeremias 31:15 na interpretação bíblica da dor e do sofrimento?",
        alternativas: [
            "O texto afirma que o sofrimento das mães deve ser ignorado",
            "A imagem de Raquel chorando expressa poeticamente a dor do exílio e é retomada em Mateus 2:17-18",
            "O texto descreve exclusivamente o sofrimento de Jeremias",
            "A passagem ensina que o exílio não provocou perdas humanas"
        ],
        resposta: 1,
        explicacao: "A imagem de Raquel chorando representa o lamento pela perda dos filhos e pelo sofrimento do povo. Mateus aplica essa passagem ao sofrimento relacionado à matança das crianças em Belém (Mateus 2:17-18)."
    },

    {
        pergunta: "Qual cuidado deve ser observado ao interpretar Jeremias 30–33, frequentemente chamados de Livro da Consolação?",
        alternativas: [
            "Ignorar as referências à restauração futura",
            "Reconhecer que as promessas de restauração envolvem Israel e Judá, renovação da aliança e esperança futura, respeitando seu contexto histórico e literário",
            "Interpretar todas as promessas exclusivamente como acontecimentos do reinado de Josias",
            "Considerar que os capítulos não possuem relação com o restante do livro"
        ],
        resposta: 1,
        explicacao: "Jeremias 30–33 reúne promessas de restauração, renovação da aliança e esperança para o povo após o juízo, mantendo relação com o contexto do exílio."
    },

    {
        pergunta: "Qual síntese representa melhor a mensagem teológica do livro de Jeremias?",
        alternativas: [
            "A segurança religiosa e política é suficiente para garantir a proteção de Judá",
            "Deus julga a infidelidade e a injustiça, mas também promete restauração, perdão e renovação da aliança",
            "O exílio demonstra que Deus abandonou definitivamente seu povo",
            "A mensagem profética limita-se à condenação das nações estrangeiras"
        ],
        resposta: 1,
        explicacao: "Jeremias anuncia o juízo contra a infidelidade de Judá, mas também proclama a misericórdia divina, a restauração e a esperança da Nova Aliança (Jeremias 31:31-34; 32:36-41)."
    }

];


/* ==========================================================
   04. CADASTRO DOS QUESTIONÁRIOS
========================================================== */

BIBLOS.cadastrarQuestionario("jeremias", "facil", facil);

BIBLOS.cadastrarQuestionario("jeremias", "intermediario", intermediario);

BIBLOS.cadastrarQuestionario("jeremias", "dificil", dificil);


/* ==========================================================
   FIM DO QUESTIONÁRIO — JEREMIAS
========================================================== */