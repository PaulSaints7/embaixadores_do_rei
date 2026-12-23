/* ==========================================================
   BIBLOS — DISCIPULADO BÍBLICO
   CATÁLOGO GERAL DAS ESCRITURAS

   Arquivo: js/livros.js

   Cadastro dos 66 livros da Bíblia.
   Organização por testamento e categoria.
========================================================== */


/* ==========================================================
   01. ESTRUTURA PRINCIPAL
========================================================== */

window.BIBLOS = window.BIBLOS || {};


/* ==========================================================
   02. CATEGORIAS DO ANTIGO TESTAMENTO
========================================================== */

const CATEGORIAS_AT = [

    {
        id: "pentateuco",
        nome: "Pentateuco",
        descricao: "Os cinco livros fundamentais da Lei.",
        quantidade: 5
    },

    {
        id: "historicos",
        nome: "Livros Históricos",
        descricao: "A história do povo de Israel.",
        quantidade: 12
    },

    {
        id: "poeticos",
        nome: "Livros Poéticos e Sapienciais",
        descricao: "Poesia, sabedoria, louvor e reflexão.",
        quantidade: 5
    },

    {
        id: "profetas-maiores",
        nome: "Profetas Maiores",
        descricao: "Grandes escritos proféticos do Antigo Testamento.",
        quantidade: 5
    },

    {
        id: "profetas-menores",
        nome: "Profetas Menores",
        descricao: "Os doze livros proféticos.",
        quantidade: 12
    }

];


/* ==========================================================
   03. CATEGORIAS DO NOVO TESTAMENTO
========================================================== */

const CATEGORIAS_NT = [

    {
        id: "evangelhos",
        nome: "Evangelhos",
        descricao: "A vida, o ministério, a morte e a ressurreição de Jesus.",
        quantidade: 4
    },

    {
        id: "historia-igreja",
        nome: "História da Igreja",
        descricao: "O nascimento e a expansão da Igreja cristã.",
        quantidade: 1
    },

    {
        id: "cartas-paulinas",
        nome: "Cartas Paulinas",
        descricao: "As cartas tradicionalmente atribuídas ao apóstolo Paulo.",
        quantidade: 13
    },

    {
        id: "cartas-gerais",
        nome: "Cartas Gerais",
        descricao: "Escritos destinados à instrução e edificação dos cristãos.",
        quantidade: 8
    },

    {
        id: "profecia",
        nome: "Profecia",
        descricao: "A revelação de Jesus Cristo e a consumação da história.",
        quantidade: 1
    }

];


/* ==========================================================
   04. ANTIGO TESTAMENTO
========================================================== */

const ANTIGO_TESTAMENTO = [

    // ------------------------------------------------------
    // PENTATEUCO
    // ------------------------------------------------------

    {
        id: "genesis",
        nome: "Gênesis",
        abreviacao: "Gn",
        categoria: "pentateuco",
        ordem: 1,
        capitulos: 50
    },

    {
        id: "exodo",
        nome: "Êxodo",
        abreviacao: "Êx",
        categoria: "pentateuco",
        ordem: 2,
        capitulos: 40
    },

    {
        id: "levitico",
        nome: "Levítico",
        abreviacao: "Lv",
        categoria: "pentateuco",
        ordem: 3,
        capitulos: 27
    },

    {
        id: "numeros",
        nome: "Números",
        abreviacao: "Nm",
        categoria: "pentateuco",
        ordem: 4,
        capitulos: 36
    },

    {
        id: "deuteronomio",
        nome: "Deuteronômio",
        abreviacao: "Dt",
        categoria: "pentateuco",
        ordem: 5,
        capitulos: 34
    },


    // ------------------------------------------------------
    // LIVROS HISTÓRICOS
    // ------------------------------------------------------

    {
        id: "josue",
        nome: "Josué",
        abreviacao: "Js",
        categoria: "historicos",
        ordem: 6,
        capitulos: 24
    },

    {
        id: "juizes",
        nome: "Juízes",
        abreviacao: "Jz",
        categoria: "historicos",
        ordem: 7,
        capitulos: 21
    },

    {
        id: "rute",
        nome: "Rute",
        abreviacao: "Rt",
        categoria: "historicos",
        ordem: 8,
        capitulos: 4
    },

    {
        id: "1-samuel",
        nome: "1 Samuel",
        abreviacao: "1Sm",
        categoria: "historicos",
        ordem: 9,
        capitulos: 31
    },

    {
        id: "2-samuel",
        nome: "2 Samuel",
        abreviacao: "2Sm",
        categoria: "historicos",
        ordem: 10,
        capitulos: 24
    },

    {
        id: "1-reis",
        nome: "1 Reis",
        abreviacao: "1Rs",
        categoria: "historicos",
        ordem: 11,
        capitulos: 22
    },

    {
        id: "2-reis",
        nome: "2 Reis",
        abreviacao: "2Rs",
        categoria: "historicos",
        ordem: 12,
        capitulos: 25
    },

    {
        id: "1-cronicas",
        nome: "1 Crônicas",
        abreviacao: "1Cr",
        categoria: "historicos",
        ordem: 13,
        capitulos: 29
    },

    {
        id: "2-cronicas",
        nome: "2 Crônicas",
        abreviacao: "2Cr",
        categoria: "historicos",
        ordem: 14,
        capitulos: 36
    },

    {
        id: "esdras",
        nome: "Esdras",
        abreviacao: "Ed",
        categoria: "historicos",
        ordem: 15,
        capitulos: 10
    },

    {
        id: "neemias",
        nome: "Neemias",
        abreviacao: "Ne",
        categoria: "historicos",
        ordem: 16,
        capitulos: 13
    },

    {
        id: "ester",
        nome: "Ester",
        abreviacao: "Et",
        categoria: "historicos",
        ordem: 17,
        capitulos: 10
    },


    // ------------------------------------------------------
    // LIVROS POÉTICOS E SAPIENCIAIS
    // ------------------------------------------------------

    {
        id: "jo",
        nome: "Jó",
        abreviacao: "Jó",
        categoria: "poeticos",
        ordem: 18,
        capitulos: 42
    },

    {
        id: "salmos",
        nome: "Salmos",
        abreviacao: "Sl",
        categoria: "poeticos",
        ordem: 19,
        capitulos: 150
    },

    {
        id: "proverbios",
        nome: "Provérbios",
        abreviacao: "Pv",
        categoria: "poeticos",
        ordem: 20,
        capitulos: 31
    },

    {
        id: "eclesiastes",
        nome: "Eclesiastes",
        abreviacao: "Ec",
        categoria: "poeticos",
        ordem: 21,
        capitulos: 12
    },

    {
        id: "cantico-dos-canticos",
        nome: "Cântico dos Cânticos",
        abreviacao: "Ct",
        categoria: "poeticos",
        ordem: 22,
        capitulos: 8
    },


    // ------------------------------------------------------
    // PROFETAS MAIORES
    // ------------------------------------------------------

    {
        id: "isaias",
        nome: "Isaías",
        abreviacao: "Is",
        categoria: "profetas-maiores",
        ordem: 23,
        capitulos: 66
    },

    {
        id: "jeremias",
        nome: "Jeremias",
        abreviacao: "Jr",
        categoria: "profetas-maiores",
        ordem: 24,
        capitulos: 52
    },

    {
        id: "lamentacoes",
        nome: "Lamentações",
        abreviacao: "Lm",
        categoria: "profetas-maiores",
        ordem: 25,
        capitulos: 5
    },

    {
        id: "ezequiel",
        nome: "Ezequiel",
        abreviacao: "Ez",
        categoria: "profetas-maiores",
        ordem: 26,
        capitulos: 48
    },

    {
        id: "daniel",
        nome: "Daniel",
        abreviacao: "Dn",
        categoria: "profetas-maiores",
        ordem: 27,
        capitulos: 12
    },


    // ------------------------------------------------------
    // PROFETAS MENORES
    // ------------------------------------------------------

    {
        id: "oseias",
        nome: "Oseias",
        abreviacao: "Os",
        categoria: "profetas-menores",
        ordem: 28,
        capitulos: 14
    },

    {
        id: "joel",
        nome: "Joel",
        abreviacao: "Jl",
        categoria: "profetas-menores",
        ordem: 29,
        capitulos: 3
    },

    {
        id: "amos",
        nome: "Amós",
        abreviacao: "Am",
        categoria: "profetas-menores",
        ordem: 30,
        capitulos: 9
    },

    {
        id: "obadias",
        nome: "Obadias",
        abreviacao: "Ob",
        categoria: "profetas-menores",
        ordem: 31,
        capitulos: 1
    },

    {
        id: "jonas",
        nome: "Jonas",
        abreviacao: "Jn",
        categoria: "profetas-menores",
        ordem: 32,
        capitulos: 4
    },

    {
        id: "miqueias",
        nome: "Miqueias",
        abreviacao: "Mq",
        categoria: "profetas-menores",
        ordem: 33,
        capitulos: 7
    },

    {
        id: "naum",
        nome: "Naum",
        abreviacao: "Na",
        categoria: "profetas-menores",
        ordem: 34,
        capitulos: 3
    },

    {
        id: "habacuque",
        nome: "Habacuque",
        abreviacao: "Hc",
        categoria: "profetas-menores",
        ordem: 35,
        capitulos: 3
    },

    {
        id: "sofonias",
        nome: "Sofonias",
        abreviacao: "Sf",
        categoria: "profetas-menores",
        ordem: 36,
        capitulos: 3
    },

    {
        id: "ageu",
        nome: "Ageu",
        abreviacao: "Ag",
        categoria: "profetas-menores",
        ordem: 37,
        capitulos: 2
    },

    {
        id: "zacarias",
        nome: "Zacarias",
        abreviacao: "Zc",
        categoria: "profetas-menores",
        ordem: 38,
        capitulos: 14
    },

    {
        id: "malaquias",
        nome: "Malaquias",
        abreviacao: "Ml",
        categoria: "profetas-menores",
        ordem: 39,
        capitulos: 4
    }

];


/* ==========================================================
   05. NOVO TESTAMENTO
========================================================== */

const NOVO_TESTAMENTO = [

    // ------------------------------------------------------
    // EVANGELHOS
    // ------------------------------------------------------

    {
        id: "mateus",
        nome: "Mateus",
        abreviacao: "Mt",
        categoria: "evangelhos",
        ordem: 1,
        capitulos: 28
    },

    {
        id: "marcos",
        nome: "Marcos",
        abreviacao: "Mc",
        categoria: "evangelhos",
        ordem: 2,
        capitulos: 16
    },

    {
        id: "lucas",
        nome: "Lucas",
        abreviacao: "Lc",
        categoria: "evangelhos",
        ordem: 3,
        capitulos: 24
    },

    {
        id: "joao",
        nome: "João",
        abreviacao: "Jo",
        categoria: "evangelhos",
        ordem: 4,
        capitulos: 21
    },


    // ------------------------------------------------------
    // HISTÓRIA DA IGREJA
    // ------------------------------------------------------

    {
        id: "atos",
        nome: "Atos dos Apóstolos",
        abreviacao: "At",
        categoria: "historia-igreja",
        ordem: 5,
        capitulos: 28
    },


    // ------------------------------------------------------
    // CARTAS PAULINAS
    // ------------------------------------------------------

    {
        id: "romanos",
        nome: "Romanos",
        abreviacao: "Rm",
        categoria: "cartas-paulinas",
        ordem: 6,
        capitulos: 16
    },

    {
        id: "1-corintios",
        nome: "1 Coríntios",
        abreviacao: "1Co",
        categoria: "cartas-paulinas",
        ordem: 7,
        capitulos: 16
    },

    {
        id: "2-corintios",
        nome: "2 Coríntios",
        abreviacao: "2Co",
        categoria: "cartas-paulinas",
        ordem: 8,
        capitulos: 13
    },

    {
        id: "galatas",
        nome: "Gálatas",
        abreviacao: "Gl",
        categoria: "cartas-paulinas",
        ordem: 9,
        capitulos: 6
    },

    {
        id: "efesios",
        nome: "Efésios",
        abreviacao: "Ef",
        categoria: "cartas-paulinas",
        ordem: 10,
        capitulos: 6
    },

    {
        id: "filipenses",
        nome: "Filipenses",
        abreviacao: "Fp",
        categoria: "cartas-paulinas",
        ordem: 11,
        capitulos: 4
    },

    {
        id: "colossenses",
        nome: "Colossenses",
        abreviacao: "Cl",
        categoria: "cartas-paulinas",
        ordem: 12,
        capitulos: 4
    },

    {
        id: "1-tessalonicenses",
        nome: "1 Tessalonicenses",
        abreviacao: "1Ts",
        categoria: "cartas-paulinas",
        ordem: 13,
        capitulos: 5
    },

    {
        id: "2-tessalonicenses",
        nome: "2 Tessalonicenses",
        abreviacao: "2Ts",
        categoria: "cartas-paulinas",
        ordem: 14,
        capitulos: 3
    },

    {
        id: "1-timoteo",
        nome: "1 Timóteo",
        abreviacao: "1Tm",
        categoria: "cartas-paulinas",
        ordem: 15,
        capitulos: 6
    },

    {
        id: "2-timoteo",
        nome: "2 Timóteo",
        abreviacao: "2Tm",
        categoria: "cartas-paulinas",
        ordem: 16,
        capitulos: 4
    },

    {
        id: "tito",
        nome: "Tito",
        abreviacao: "Tt",
        categoria: "cartas-paulinas",
        ordem: 17,
        capitulos: 3
    },

    {
        id: "filemom",
        nome: "Filemom",
        abreviacao: "Fm",
        categoria: "cartas-paulinas",
        ordem: 18,
        capitulos: 1
    },


    // ------------------------------------------------------
    // CARTAS GERAIS
    // ------------------------------------------------------

    {
        id: "hebreus",
        nome: "Hebreus",
        abreviacao: "Hb",
        categoria: "cartas-gerais",
        ordem: 19,
        capitulos: 13
    },

    {
        id: "tiago",
        nome: "Tiago",
        abreviacao: "Tg",
        categoria: "cartas-gerais",
        ordem: 20,
        capitulos: 5
    },

    {
        id: "1-pedro",
        nome: "1 Pedro",
        abreviacao: "1Pe",
        categoria: "cartas-gerais",
        ordem: 21,
        capitulos: 5
    },

    {
        id: "2-pedro",
        nome: "2 Pedro",
        abreviacao: "2Pe",
        categoria: "cartas-gerais",
        ordem: 22,
        capitulos: 3
    },

    {
        id: "1-joao",
        nome: "1 João",
        abreviacao: "1Jo",
        categoria: "cartas-gerais",
        ordem: 23,
        capitulos: 5
    },

    {
        id: "2-joao",
        nome: "2 João",
        abreviacao: "2Jo",
        categoria: "cartas-gerais",
        ordem: 24,
        capitulos: 1
    },

    {
        id: "3-joao",
        nome: "3 João",
        abreviacao: "3Jo",
        categoria: "cartas-gerais",
        ordem: 25,
        capitulos: 1
    },

    {
        id: "judas",
        nome: "Judas",
        abreviacao: "Jd",
        categoria: "cartas-gerais",
        ordem: 26,
        capitulos: 1
    },


    // ------------------------------------------------------
    // PROFECIA
    // ------------------------------------------------------

    {
        id: "apocalipse",
        nome: "Apocalipse",
        abreviacao: "Ap",
        categoria: "profecia",
        ordem: 27,
        capitulos: 22
    }

];


/* ==========================================================
   06. IDENTIFICAÇÃO DOS TESTAMENTOS
========================================================== */

const TODOS_OS_LIVROS = [

    ...ANTIGO_TESTAMENTO.map(livro => ({

        ...livro,

        testamento: "antigo"

    })),

    ...NOVO_TESTAMENTO.map(livro => ({

        ...livro,

        testamento: "novo"

    }))

];


/* ==========================================================
   07. ORGANIZAÇÃO GERAL DO CATÁLOGO
========================================================== */

window.BIBLOS.categorias = {

    antigo: CATEGORIAS_AT,

    novo: CATEGORIAS_NT

};


window.BIBLOS.testamentos = {

    antigo: {

        id: "antigo",

        nome: "Antigo Testamento",

        quantidade: 39,

        livros: ANTIGO_TESTAMENTO

    },

    novo: {

        id: "novo",

        nome: "Novo Testamento",

        quantidade: 27,

        livros: NOVO_TESTAMENTO

    }

};


window.BIBLOS.livros = TODOS_OS_LIVROS;


/* ==========================================================
   08. FUNÇÕES DE CONSULTA
========================================================== */


/* Busca um livro pelo identificador */

window.BIBLOS.buscarLivro = function (id) {

    return TODOS_OS_LIVROS.find(

        livro => livro.id === id

    ) || null;

};


/* Busca livros de um determinado testamento */

window.BIBLOS.buscarTestamento = function (tipo) {

    return window.BIBLOS.testamentos[tipo] || null;

};


/* Busca livros de uma determinada categoria */

window.BIBLOS.buscarCategoria = function (testamento, categoria) {

    return TODOS_OS_LIVROS.filter(livro =>

        livro.testamento === testamento &&
        livro.categoria === categoria

    );

};


/* Busca uma categoria pelo identificador */

window.BIBLOS.buscarDadosCategoria = function (testamento, id) {

    const categorias = window.BIBLOS.categorias[testamento];

    if (!categorias) return null;

    return categorias.find(

        categoria => categoria.id === id

    ) || null;

};


/* Retorna todos os livros de um testamento */

window.BIBLOS.listarLivros = function (testamento) {

    return TODOS_OS_LIVROS.filter(

        livro => livro.testamento === testamento

    );

};


/* ==========================================================
   09. ESTATÍSTICAS GERAIS
========================================================== */

window.BIBLOS.estatisticas = {

    totalLivros: TODOS_OS_LIVROS.length,

    antigoTestamento: ANTIGO_TESTAMENTO.length,

    novoTestamento: NOVO_TESTAMENTO.length,

    totalCategorias: CATEGORIAS_AT.length + CATEGORIAS_NT.length,

    totalCapitulos: TODOS_OS_LIVROS.reduce(

        (total, livro) => total + livro.capitulos,

        0

    )

};


/* ==========================================================
   10. VERIFICAÇÃO DO CATÁLOGO
========================================================== */

console.log("======================================");

console.log("BIBLOS — CATÁLOGO DAS ESCRITURAS");

console.log("Total de livros:", window.BIBLOS.estatisticas.totalLivros);

console.log("Antigo Testamento:", window.BIBLOS.estatisticas.antigoTestamento);

console.log("Novo Testamento:", window.BIBLOS.estatisticas.novoTestamento);

console.log("Categorias:", window.BIBLOS.estatisticas.totalCategorias);

console.log("Total de capítulos:", window.BIBLOS.estatisticas.totalCapitulos);

console.log("Catálogo carregado com sucesso.");

console.log("======================================");
