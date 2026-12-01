// ============================================================
// UPPGIFT 14: OBJEKT OCH GRUNDLÄGGANDE ARRAYER (NIVÅ 1)
// Modul: 2 | Moment: 04 | Nivå: 1 (Svårighetsgrad: ⭐ 1/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; som första kodrad.)
// 2. Skapa ett objekt serverConfig med egenskaperna host: "127.0.0.1", port: 443
//    och active: true.
//    (Ledtråd: använd måsvingar { ... } och separera egenskaper med kommatecken.)
// 3. Skapa en array allowedPorts med värdena [80, 443, 8080] och beräkna antalet portar
//    med allowedPorts.length samt indexet för 443 med allowedPorts.indexOf(443).
//    (Ledtråd: hakparenteser [ ... ] skapar en array.)
// 4. Skriv ut serverConfig.host, serverConfig.port, längden på allowedPorts och indexet
//    för 443 med console.log() och lägg till kommentarer på svenska med // för varje steg.
// ============================================================

/*

Objekt ({ ... }) = En samling nyckel–värde-par (nyckel: värde), t.ex. const server = { host: "localhost", port: 8080 };

Punktnotation (obj.key) = Sättet att läsa eller ändra en egenskap på ett objekt, t.ex. server.port.

Array ([ ... ]) & .length / .indexOf() = En ordnad lista med nollbaserat index (0, 1, 2...), 
där .length ger antalet element och .indexOf(värde) hittar indexet (eller -1 om det saknas).

*/




// === STEG 1 (Krav 1–2): STRICT MODE OCH OBJEKT ===

"use strict";


// Skapar ett objekt med 3 nyckel–värde-par och lägger till dem i serverConfig.

const serverConfig = {
    host: "127.0.0.1",
    port: 443,
    active: true
};


// === STEG 2 (Krav 3–4): ARRAY, LENGTH, INDEXOF OCH UTSKRIFTER ===

// Skapar en array/ordnad lista med värdena 80, 443 och 8080.

const allowedPorts = [80, 443, 8080];

const portCount = allowedPorts.length;

const port443Index = allowedPorts.indexOf(443);

console.log(`Host: ${serverConfig.host} | Port: ${serverConfig.port}`);

console.log(`Allowed ports count: ${portCount} | Port 443 index: ${port443Index}`);