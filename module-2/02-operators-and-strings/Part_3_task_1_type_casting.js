// ============================================================
// UPPGIFT 11: EXPLICIT TYPKONVERTERING (NIVÅ 1)
// Modul: 2 | Moment: 03 | Nivå: 1 (Svårighetsgrad: ⭐ 1/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; som första kodrad.)
// 2. Skapa en konstant rawPort = "8080"; (en sträng) och konvertera den till ett tal
//    i en ny konstant numericPort med Number(rawPort).
//    (Ledtråd: kontrollera skillnaden med typeof före och efter konverteringen.)
// 3. Skapa en konstant totalHits = 150; (ett tal) och konvertera den till text
//    i en ny konstant hitsText med String(totalHits) samt skapa en boolesk konstant
//    hasHits med Boolean(totalHits).
//    (Ledtråd: String(...) ger en sträng och Boolean(...) ger true eller false.)
// 4. Skriv ut värdena och deras datatyper med console.log() och lägg till kommentarer
//    på svenska med // för varje steg.
// ============================================================


// Explicita typkonverteringar = Att medvetet omvandla ett värde till en annan typ med funktioner som String(), Number(), Boolean() och BigInt().

// Number("...") = Omvandlar en numerisk textsträng till datatypen number (blir NaN om texten inte är ett giltigt tal).

// Boolean(...) = Omvandlar ett värde till true eller false (0, "", null, undefined, NaN blir false; övriga blir true).


// === STEG 1 (Krav 1–2): STRICT MODE OCH STRÄNG TILL NUMBER ===

"strict mode";

const rawPort = "8080";

const numericPort = Number(rawPort); // Number omvandlar textsträngen till datatypen number.




// === STEG 2 (Krav 3–4): NUMBER TILL STRING OCH BOOLEAN SAMT UTSKRIFTER ===

const totalHits = 150;

const hitsText = String(totalHits); // String omnvandlar number till datatypen string.

const hasHits = Boolean(totalHits); // Boolean omnvandlar number till datatypen boolean.

console.log(`rawPort: ${rawPort} | type: ${typeof rawPort} -> numericPort: ${numericPort} | type: ${typeof numericPort}`);
console.log(`totalHits: ${totalHits} | type: ${typeof totalHits} -> hitsText: ${hitsText} | type: ${typeof hitsText}`);
console.log(`hasHits: ${hasHits} | type: ${typeof hasHits}`);