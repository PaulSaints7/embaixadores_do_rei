/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   QUESTIONÁRIO: JÓ

   Arquivo: js/quizzes/antigo-testamento/jo.js

   NÍVEIS:
   1. Fácil
   2. Intermediário
   3. Difícil

   Total: 30 questões

   Cada nível contém:
   - 10 perguntas
   - 4 alternativas
   - 1 resposta correta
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
       Conhecimento dos personagens e acontecimentos
       fundamentais do livro.
    ====================================================== */

    const facil = [

        {
            pergunta: "Como Jó é apresentado no início do livro?",
            alternativas: [
                "Como um rei poderoso de Israel",
                "Como um homem íntegro, reto, temente a Deus e que se desviava do mal",
                "Como um sacerdote responsável pelo templo",
                "Como um profeta enviado a Nínive"
            ],
            resposta: 1,
            explicacao: "Jó é apresentado como um homem íntegro e temente a Deus, que se desviava do mal (Jó 1:1)."
        },

        {
            pergunta: "Em qual região Jó vivia?",
            alternativas: [
                "Na terra de Uz",
                "Na terra de Canaã",
                "Na cidade de Jerusalém",
                "Na região de Samaria"
            ],
            resposta: 0,
            explicacao: "O livro identifica Jó como habitante da terra de Uz (Jó 1:1)."
        },

        {
            pergunta: "Quantos filhos e filhas Jó tinha inicialmente?",
            alternativas: [
                "Sete filhos e três filhas",
                "Cinco filhos e cinco filhas",
                "Três filhos e sete filhas",
                "Doze filhos e duas filhas"
            ],
            resposta: 0,
            explicacao: "Jó tinha sete filhos e três filhas (Jó 1:2)."
        },

        {
            pergunta: "Quem aparece diante de Deus questionando a integridade de Jó?",
            alternativas: [
                "Elifaz",
                "Bildade",
                "Satanás",
                "Eliú"
            ],
            resposta: 2,
            explicacao: "Satanás questiona se Jó teme a Deus por interesse, devido às bênçãos que recebeu (Jó 1:6-11)."
        },

        {
            pergunta: "O que acontece com os bens de Jó durante suas provações?",
            alternativas: [
                "São multiplicados por seus amigos",
                "São destruídos ou levados durante as calamidades",
                "São entregues ao rei de Israel",
                "São guardados em Jerusalém"
            ],
            resposta: 1,
            explicacao: "Jó perde seus rebanhos, servos e outros bens em uma sequência de calamidades (Jó 1:13-17)."
        },

        {
            pergunta: "Qual foi a atitude de Jó depois de receber a notícia da morte de seus filhos?",
            alternativas: [
                "Amaldiçoou imediatamente a Deus",
                "Abandonou sua fé",
                "Adorou a Deus, reconhecendo sua soberania",
                "Declarou guerra aos responsáveis"
            ],
            resposta: 2,
            explicacao: "Jó rasgou seu manto, rapou a cabeça, prostrou-se e adorou, reconhecendo que Deus continua soberano (Jó 1:20-22)."
        },

        {
            pergunta: "Qual doença ou aflição física atingiu Jó durante sua provação?",
            alternativas: [
                "Cegueira permanente",
                "Feridas dolorosas por todo o corpo",
                "Paralisia das pernas",
                "Perda completa da audição"
            ],
            resposta: 1,
            explicacao: "Jó foi atingido por feridas malignas desde a planta dos pés até o alto da cabeça (Jó 2:7)."
        },

        {
            pergunta: "O que a esposa de Jó lhe aconselhou a fazer?",
            alternativas: [
                "Abandonar sua família e fugir",
                "Procurar os sacerdotes de Jerusalém",
                "Amaldiçoar a Deus e morrer",
                "Oferecer todos os seus bens aos pobres"
            ],
            resposta: 2,
            explicacao: "A esposa de Jó questionou sua integridade e o aconselhou a amaldiçoar a Deus e morrer (Jó 2:9)."
        },

        {
            pergunta: "Quais são os nomes dos três amigos que inicialmente visitaram Jó?",
            alternativas: [
                "Moisés, Arão e Josué",
                "Elifaz, Bildade e Zofar",
                "Eliú, Samuel e Natã",
                "Abraão, Isaque e Jacó"
            ],
            resposta: 1,
            explicacao: "Os três amigos que vieram consolar Jó eram Elifaz, Bildade e Zofar (Jó 2:11)."
        },

        {
            pergunta: "Como Deus restaurou a situação de Jó no final do livro?",
            alternativas: [
                "Devolveu-lhe apenas os bens materiais",
                "Transformou Jó em rei de Uz",
                "Restaurou sua prosperidade e lhe concedeu novamente filhos e filhas",
                "Levou Jó diretamente para Jerusalém"
            ],
            resposta: 2,
            explicacao: "Deus restaurou a situação de Jó, concedendo-lhe novamente prosperidade, sete filhos e três filhas (Jó 42:10-13)."
        }

    ];


    /* ======================================================
       02. NÍVEL INTERMEDIÁRIO
       Compreensão narrativa, diálogos e desenvolvimento
       dos argumentos apresentados no livro.
    ====================================================== */

    const intermediario = [

        {
            pergunta: "Qual era a principal acusação de Satanás contra Jó no início do livro?",
            alternativas: [
                "Que Jó não conhecia a Lei de Deus",
                "Que Jó temia a Deus apenas porque recebia benefícios dele",
                "Que Jó havia cometido idolatria publicamente",
                "Que Jó desejava tomar o trono de Uz"
            ],
            resposta: 1,
            explicacao: "Satanás argumenta que a fidelidade de Jó depende da proteção e das bênçãos que recebe (Jó 1:9-11)."
        },

        {
            pergunta: "Qual foi a primeira atitude dos três amigos ao encontrarem Jó em seu sofrimento?",
            alternativas: [
                "Começaram imediatamente a acusá-lo",
                "Ofereceram-lhe riquezas para ajudá-lo",
                "Sentaram-se com ele em silêncio durante sete dias e sete noites",
                "Abandonaram-no ao perceberem sua condição"
            ],
            resposta: 2,
            explicacao: "Os amigos permaneceram sentados com Jó em silêncio, pois perceberam que seu sofrimento era muito grande (Jó 2:11-13)."
        },

        {
            pergunta: "O que Jó expressa ao amaldiçoar o dia de seu nascimento?",
            alternativas: [
                "Que Deus não possui poder sobre a criação",
                "Que desejava nunca ter nascido diante da intensidade de seu sofrimento",
                "Que pretendia abandonar definitivamente sua família",
                "Que acreditava ser superior aos demais seres humanos"
            ],
            resposta: 1,
            explicacao: "Em Jó 3, o personagem lamenta profundamente sua existência e deseja que o dia de seu nascimento tivesse sido apagado."
        },

        {
            pergunta: "Qual era a interpretação predominante dos três amigos sobre o sofrimento de Jó?",
            alternativas: [
                "O sofrimento era sempre uma consequência direta e proporcional de pecados pessoais",
                "O sofrimento era uma ilusão sem significado",
                "Deus não tinha conhecimento das dificuldades humanas",
                "Toda pessoa justa deveria permanecer livre de qualquer sofrimento"
            ],
            resposta: 0,
            explicacao: "Os amigos insistem que o sofrimento de Jó deveria estar relacionado a alguma culpa sua, aplicando rigidamente uma lógica de retribuição (Jó 4–25)."
        },

        {
            pergunta: "Qual é a principal característica do discurso de Elifaz?",
            alternativas: [
                "Defende que a sabedoria humana é suficiente para compreender todos os caminhos de Deus",
                "Utiliza argumentos baseados na experiência e na tradição para defender a relação entre pecado e sofrimento",
                "Afirma que Jó deveria abandonar toda esperança em Deus",
                "Defende que os seres humanos não possuem responsabilidade moral"
            ],
            resposta: 1,
            explicacao: "Elifaz recorre à experiência pessoal e a uma visão tradicional da justiça divina para interpretar o sofrimento de Jó (Jó 4–5)."
        },

        {
            pergunta: "Qual é a principal reclamação de Jó contra seus amigos?",
            alternativas: [
                "Eles não lhe ofereceram dinheiro suficiente",
                "Eles não quiseram reconstruir sua casa",
                "Eles não demonstraram a solidariedade e a compreensão que ele esperava",
                "Eles se recusaram a reconhecer sua riqueza"
            ],
            resposta: 2,
            explicacao: "Jó compara seus amigos a um ribeiro que desaparece quando mais se necessita de água, expressando sua decepção com a falta de apoio (Jó 6:14-21)."
        },

        {
            pergunta: "O que Jó declara ao falar sobre seu Redentor?",
            alternativas: [
                "Que seu Redentor vive e que, por fim, se levantará sobre a terra",
                "Que seu Redentor era um dos três amigos",
                "Que seu Redentor era o rei de Uz",
                "Que seu Redentor havia abandonado definitivamente a humanidade"
            ],
            resposta: 0,
            explicacao: "Jó expressa sua esperança ao declarar que seu Redentor vive e se levantará por fim sobre a terra (Jó 19:25-27)."
        },

        {
            pergunta: "Qual personagem aparece posteriormente e apresenta uma perspectiva diferente nos diálogos?",
            alternativas: [
                "Josué",
                "Eliú",
                "Moisés",
                "Samuel"
            ],
            resposta: 1,
            explicacao: "Eliú aparece nos capítulos 32–37, criticando tanto Jó quanto seus três amigos e apresentando seus próprios argumentos."
        },

        {
            pergunta: "Como Deus responde a Jó a partir do capítulo 38?",
            alternativas: [
                "Apresenta uma explicação detalhada de todas as acusações de Satanás",
                "Revela a Jó todos os acontecimentos da reunião celestial",
                "Questiona Jó sobre a criação e a ordem do universo, mostrando os limites de seu conhecimento",
                "Declara que os amigos estavam completamente certos em todos os seus argumentos"
            ],
            resposta: 2,
            explicacao: "Deus responde a Jó por meio de perguntas sobre a criação, a natureza e a ordem do mundo, confrontando os limites da compreensão humana (Jó 38–41)."
        },

        {
            pergunta: "O que Jó faz depois de ouvir a resposta de Deus?",
            alternativas: [
                "Insiste que possui conhecimento superior ao de Deus",
                "Reconhece os limites de sua compreensão e se humilha diante de Deus",
                "Decide abandonar definitivamente sua fé",
                "Condena seus amigos e recusa qualquer restauração"
            ],
            resposta: 1,
            explicacao: "Jó reconhece que falou sobre coisas que não compreendia e responde com humildade diante de Deus (Jó 42:1-6)."
        }

    ];


    /* ======================================================
       03. NÍVEL DIFÍCIL
       Teologia bíblica, sabedoria, justiça divina e
       interpretação dos grandes temas do livro.
    ====================================================== */

    const dificil = [

        {
            pergunta: "Qual questão teológica fundamental é levantada pela acusação de Satanás contra Jó?",
            alternativas: [
                "Se a fidelidade humana a Deus pode existir independentemente de recompensas materiais",
                "Se os seres humanos podem criar o universo",
                "Se os anjos possuem autoridade superior à de Deus",
                "Se a riqueza é necessária para alcançar a salvação"
            ],
            resposta: 0,
            explicacao: "A acusação de Satanás questiona a autenticidade da piedade de Jó, sugerindo que sua fidelidade depende das vantagens recebidas (Jó 1:9-11; 2:4-5)."
        },

        {
            pergunta: "Por que o livro de Jó representa uma crítica à aplicação simplista da teologia da retribuição?",
            alternativas: [
                "Porque afirma que toda ação humana é moralmente indiferente",
                "Porque apresenta um justo que sofre intensamente, contrariando a ideia de que todo sofrimento é consequência direta de pecado pessoal",
                "Porque ensina que os ímpios nunca enfrentam dificuldades",
                "Porque declara que a justiça divina não existe"
            ],
            resposta: 1,
            explicacao: "A narrativa apresenta Jó como íntegro desde o início e demonstra que seu sofrimento não pode ser explicado simplesmente como punição por algum pecado pessoal (Jó 1:1; 1:8; 2:3)."
        },

        {
            pergunta: "Qual é a importância da afirmação de que Jó não pecou nem atribuiu a Deus falta alguma após suas primeiras perdas?",
            alternativas: [
                "Demonstra que Jó desconhecia a existência do sofrimento",
                "Mostra que a primeira reação de Jó foi de fidelidade, mesmo diante de perdas devastadoras",
                "Prova que Jó nunca experimentou questionamentos ou angústias",
                "Indica que Jó considerava as riquezas mais importantes que a fé"
            ],
            resposta: 1,
            explicacao: "O narrador destaca que Jó não pecou nem atribuiu a Deus falta alguma diante das primeiras calamidades, ressaltando sua integridade naquele momento (Jó 1:20-22)."
        },

        {
            pergunta: "O que a resposta divina nos discursos de Jó 38–41 enfatiza principalmente?",
            alternativas: [
                "Que o sofrimento humano pode ser explicado integralmente pela observação da natureza",
                "Que a realidade da criação e sua complexidade ultrapassam a capacidade humana de compreender plenamente a administração divina",
                "Que Deus desconhece os acontecimentos da história humana",
                "Que a sabedoria humana possui a mesma abrangência da sabedoria divina"
            ],
            resposta: 1,
            explicacao: "Deus apresenta a complexidade da criação e questiona a capacidade de Jó de compreender e governar aquilo que está além de seu alcance (Jó 38–41)."
        },

        {
            pergunta: "Como deve ser compreendida a declaração de Jó: 'Eu te conhecia só de ouvir, mas agora os meus olhos te veem'?",
            alternativas: [
                "Como uma declaração de que Jó finalmente compreendeu todos os mistérios de Deus",
                "Como uma expressão de encontro e reconhecimento mais profundo de Deus, acompanhado de humildade",
                "Como uma afirmação de que Jó deixou de acreditar na existência de Deus",
                "Como uma prova de que Jó passou a dominar a sabedoria divina"
            ],
            resposta: 1,
            explicacao: "Jó reconhece a profundidade de seu encontro com Deus e a limitação de sua compreensão anterior (Jó 42:1-6)."
        },

        {
            pergunta: "Qual é a função literária e teológica dos diálogos entre Jó e seus amigos?",
            alternativas: [
                "Apresentar diferentes tentativas humanas de explicar o sofrimento e confrontar a insuficiência de respostas simplistas",
                "Demonstrar que todos os amigos possuem exatamente a mesma argumentação",
                "Provar que Jó nunca questionou sua própria situação",
                "Substituir a narrativa inicial por uma discussão sem relação com a história"
            ],
            resposta: 0,
            explicacao: "Os diálogos apresentam diferentes argumentos sobre sofrimento, justiça e pecado, expondo os limites das explicações humanas diante da experiência de Jó (Jó 4–27)."
        },

        {
            pergunta: "Qual é o significado da repreensão divina aos três amigos no encerramento do livro?",
            alternativas: [
                "Deus declara que os amigos estavam certos e que Jó deveria pedir perdão por ter sofrido",
                "Deus rejeita a representação inadequada que os amigos fizeram dele e destaca que Jó falou corretamente a seu respeito, em contraste com eles",
                "Deus afirma que nenhuma palavra dos amigos foi ouvida",
                "Deus declara que os amigos nunca tiveram qualquer relação com Jó"
            ],
            resposta: 1,
            explicacao: "Em Jó 42:7, Deus declara que os amigos não falaram corretamente a seu respeito, como Jó havia falado, e exige uma oferta mediada por Jó."
        },

        {
            pergunta: "Qual é a importância da oração de Jó pelos seus amigos no final do livro?",
            alternativas: [
                "Mostra que Jó assume a função de rei sobre seus antigos companheiros",
                "Mostra que a restauração de Jó também envolve reconciliação e intercessão por aqueles que o haviam acusado",
                "Demonstra que os amigos nunca foram repreendidos por Deus",
                "Indica que Jó abandonou sua responsabilidade diante de Deus"
            ],
            resposta: 1,
            explicacao: "Deus determina que os amigos procurem Jó para que ele ore por eles, e a restauração acontece enquanto Jó intercede (Jó 42:8-10)."
        },

        {
            pergunta: "Qual interpretação é mais adequada para a restauração material de Jó no final do livro?",
            alternativas: [
                "Ensina que todo cristão fiel receberá necessariamente o dobro de seus bens nesta vida",
                "Demonstra que o sofrimento é sempre seguido imediatamente por prosperidade",
                "Conclui a narrativa de Jó com uma restauração particular, sem estabelecer uma promessa universal de prosperidade material",
                "Prova que a riqueza é o principal sinal da aprovação divina"
            ],
            resposta: 2,
            explicacao: "A restauração pertence ao desfecho específico da narrativa de Jó. O livro não estabelece que toda pessoa fiel receberá necessariamente prosperidade material (Jó 42:10-17)."
        },

        {
            pergunta: "Qual afirmação sintetiza melhor a contribuição do livro de Jó para a teologia bíblica do sofrimento?",
            alternativas: [
                "Todo sofrimento é uma punição proporcional por pecados cometidos",
                "A pessoa justa nunca deve questionar ou lamentar diante de Deus",
                "O sofrimento humano não pode ser reduzido a explicações simplistas, e a sabedoria divina ultrapassa a compreensão humana",
                "A fidelidade a Deus deve depender das recompensas recebidas"
            ],
            resposta: 2,
            explicacao: "O livro confronta explicações simplistas sobre o sofrimento, apresenta a integridade de Jó e conduz o leitor a reconhecer os limites da compreensão humana diante da sabedoria divina (Jó 1:1; 38–42)."
        }

    ];


    /* ======================================================
       04. CADASTRO DOS QUESTIONÁRIOS
    ====================================================== */

    BIBLOS.cadastrarQuestionario("jo", "facil", facil);

    BIBLOS.cadastrarQuestionario("jo", "intermediario", intermediario);

    BIBLOS.cadastrarQuestionario("jo", "dificil", dificil);


    /* ======================================================
       05. VERIFICAÇÃO DE INTEGRIDADE
    ====================================================== */

    console.info("BIBLOS — Questionários de Jó carregados.");

    console.info("Nível fácil:", facil.length, "questões.");

    console.info("Nível intermediário:", intermediario.length, "questões.");

    console.info("Nível difícil:", dificil.length, "questões.");

    console.info(
        "Total:",
        facil.length + intermediario.length + dificil.length,
        "questões."
    );

})();