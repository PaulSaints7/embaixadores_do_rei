/* ==========================================================
   IGREJA BATISTA NO PSH
   MEMÓRIAS E REGISTROS

   CATÁLOGO COMPLETO DE MÍDIAS
   SUPABASE STORAGE
========================================================== */


/* ==========================================================
   CONFIGURAÇÃO DO SUPABASE
========================================================== */

const URL_SUPABASE =
    "https://cwrcuzketihxcourmedj.supabase.co/storage/v1/object/public/midias-psh/";


/* ==========================================================
   CATÁLOGO DE FOTOGRAFIAS E VÍDEOS
========================================================== */

const MidiasPSH = [];


/* ==========================================================
   01. FOTOGRAFIAS
   Arquivos: 000.jpg até 022.jpg
========================================================== */

for (let numero = 0; numero <= 22; numero++) {

    const arquivo = String(numero).padStart(3, "0") + ".jpg";

    MidiasPSH.push({

        tipo: "foto",

        arquivo: arquivo,

        titulo: `Fotografia ${String(numero).padStart(3, "0")}`,

        categoria: "Memórias da Igreja",

        url: URL_SUPABASE + arquivo

    });

}


/* ==========================================================
   02. VÍDEOS
   Arquivos: 001.mp4 até 023.mp4
========================================================== */

for (let numero = 1; numero <= 23; numero++) {

    const arquivo = String(numero).padStart(3, "0") + ".mp4";

    MidiasPSH.push({

        tipo: "video",

        arquivo: arquivo,

        titulo: `Vídeo ${String(numero).padStart(3, "0")}`,

        categoria: "Registros em Vídeo",

        url: URL_SUPABASE + arquivo

    });

}


/* ==========================================================
   03. INFORMAÇÕES DO ACERVO
========================================================== */

console.log("======================================");
console.log(" IGREJA BATISTA NO PSH");
console.log(" MEMÓRIAS E REGISTROS");
console.log("======================================");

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