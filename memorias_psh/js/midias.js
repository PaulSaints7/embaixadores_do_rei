/* ==========================================================
   IGREJA BATISTA NO PSH
   MEMÓRIAS E REGISTROS
   Catálogo de fotografias e vídeos — Supabase
========================================================== */


/* ==========================================================
   01. ENDEREÇO DO ACERVO
========================================================== */

const URL_SUPABASE =
    "https://cwrcuzketihxcourmedj.supabase.co/storage/v1/object/public/midias-psh/";


/* ==========================================================
   02. CATÁLOGO GERAL
========================================================== */

const MidiasPSH = [];


/* ==========================================================
   03. ÁLBUM: ACERVO INICIAL
   Fotografias: 000.jpg até 022.jpg
   Vídeos:      001.mp4 até 023.mp4
========================================================== */

// Fotografias do Acervo Inicial

for (let numero = 0; numero <= 22; numero++) {

    const identificacao = String(numero).padStart(3, "0");
    const arquivo = identificacao + ".jpg";

    MidiasPSH.push({

        tipo: "foto",
        album: "acervo-inicial",
        albumTitulo: "Acervo Inicial",
        albumDescricao: "Registros e memórias da Igreja Batista no PSH.",

        arquivo: arquivo,
        titulo: "Fotografia " + identificacao,
        categoria: "Acervo Inicial",

        url: URL_SUPABASE + "acervo-inicial/" + arquivo

    });

}


// Vídeos do Acervo Inicial

for (let numero = 1; numero <= 23; numero++) {

    const identificacao = String(numero).padStart(3, "0");
    const arquivo = identificacao + ".mp4";

    MidiasPSH.push({

        tipo: "video",
        album: "acervo-inicial",
        albumTitulo: "Acervo Inicial",
        albumDescricao: "Registros e memórias da Igreja Batista no PSH.",

        arquivo: arquivo,
        titulo: "Vídeo " + identificacao,
        categoria: "Acervo Inicial",

        url: URL_SUPABASE + "acervo-inicial/" + arquivo

    });

}


/* ==========================================================
   04. ÁLBUM: CANTATA INFANTIL
   Fotografias: 000.jpeg até 055.jpeg
   Vídeos:      001.mp4 até 010.mp4
========================================================== */

// Fotografias da Cantata Infantil

for (let numero = 0; numero <= 55; numero++) {

    const identificacao = String(numero).padStart(3, "0");
    const arquivo = identificacao + ".jpeg";

    MidiasPSH.push({

        tipo: "foto",
        album: "cantata-infantil",
        albumTitulo: "Cantata Infantil",
        albumDescricao: "Momentos especiais da Cantata Infantil da Igreja Batista no PSH.",

        arquivo: arquivo,
        titulo: "Fotografia " + identificacao,
        categoria: "Cantata Infantil",

        url: URL_SUPABASE + "cantata_infantil/" + arquivo

    });

}


// Vídeos da Cantata Infantil

for (let numero = 1; numero <= 10; numero++) {

    const identificacao = String(numero).padStart(3, "0");
    const arquivo = identificacao + ".mp4";

    MidiasPSH.push({

        tipo: "video",
        album: "cantata-infantil",
        albumTitulo: "Cantata Infantil",
        albumDescricao: "Momentos especiais da Cantata Infantil da Igreja Batista no PSH.",

        arquivo: arquivo,
        titulo: "Vídeo " + identificacao,
        categoria: "Cantata Infantil",

        url: URL_SUPABASE + "cantata_infantil/" + arquivo

    });

}


/* ==========================================================
   05. RESUMO DO ACERVO
========================================================== */

console.log("Igreja Batista no PSH — Catálogo carregado!");

console.log(
    "Fotografias:",
    MidiasPSH.filter(midia => midia.tipo === "foto").length
);

console.log(
    "Vídeos:",
    MidiasPSH.filter(midia => midia.tipo === "video").length
);

console.log(
    "Total de mídias:",
    MidiasPSH.length
);