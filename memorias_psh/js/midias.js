/* ==========================================================
   IGREJA BATISTA NO PSH
   MEMÓRIAS E REGISTROS

   CATÁLOGO DE FOTOGRAFIAS E VÍDEOS
   SUPABASE STORAGE
========================================================== */


/* ==========================================================
   01. ENDEREÇO DO ACERVO
========================================================== */

const URL_SUPABASE =
    "https://cwrcuzketihxcourmedj.supabase.co/storage/v1/object/public/midias-psh/";


/* ==========================================================
   02. CATÁLOGO DE MÍDIAS
========================================================== */

const MidiasPSH = [];


/* ==========================================================
   03. FOTOGRAFIAS
   Arquivos: 000.jpg até 022.jpg
========================================================== */

for (let numero = 0; numero <= 22; numero++) {

    const identificacao = String(numero).padStart(3, "0");

    const arquivo = identificacao + ".jpg";

    MidiasPSH.push({

        tipo: "foto",

        arquivo: arquivo,

        titulo: "Fotografia " + identificacao,

        categoria: "Memórias da Igreja",

        url: URL_SUPABASE + arquivo

    });

}


/* ==========================================================
   04. VÍDEOS
   Arquivos: 001.mp4 até 023.mp4
========================================================== */

for (let numero = 1; numero <= 23; numero++) {

    const identificacao = String(numero).padStart(3, "0");

    const arquivo = identificacao + ".mp4";

    MidiasPSH.push({

        tipo: "video",

        arquivo: arquivo,

        titulo: "Vídeo " + identificacao,

        categoria: "Registros em Vídeo",

        url: URL_SUPABASE + arquivo

    });

}


/* ==========================================================
   05. RESUMO DO ACERVO
========================================================== */

console.log("==========================================");

console.log("IGREJA BATISTA NO PSH");

console.log("MEMÓRIAS E REGISTROS");

console.log("------------------------------------------");

console.log(
    "Fotografias:",
    MidiasPSH.filter(midia => midia.tipo === "foto").length
);

console.log(
    "Vídeos:",
    MidiasPSH.filter(midia => midia.tipo === "video").length
);

console.log(
    "Total de arquivos:",
    MidiasPSH.length
);

console.log("==========================================");