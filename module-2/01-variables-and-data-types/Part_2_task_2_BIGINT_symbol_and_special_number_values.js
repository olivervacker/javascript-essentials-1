// ============================================================
// UPPGIFT 9: BIGINT, SYMBOL OCH SPECIELLA TALVÄRDEN (NIVÅ 2)
// Modul: 2 | Moment: 02 | Nivå: 2 (Svårighetsgrad: ⭐⭐ 2/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; som första kodrad.)
// 2. Skapa en BigInt-konstant largeCounter med ett heltal som slutar på n (t.ex. 12345678901234567890n)
//    och en Symbol-konstant eventId med Symbol("login_event").
//    (Ledtråd: BigInt skrivs med n sist; Symbol anropas med Symbol("...").)
// 3. Skapa en variabel invalidCalc med värdet NaN och en konstant maxLimit med värdet Infinity.
//    (Ledtråd: NaN och Infinity skrivs utan citattecken.)
// 4. Skriv ut värde och typeof för largeCounter, eventId, invalidCalc och maxLimit med console.log(),
//    och lägg till kommentarer på svenska med //.
// ============================================================


// Bigint = en primitiv datatyp för mycket stora helttal, skriven med 'n' på slutet.

// Symbol = en primitiv datatyp som skapar ett unikt värde.

// NaN = Not a number, vilket kan uppstå när man försöker göra matematiska operationer på värden som inte är nummer.

// Infinity = oändligt värde.



// === STEG 1 (Krav 1–2): STRICT MODE, BIGINT OCH SYMBOL ===

"use strict"; // Använd strict mode för att hindra felaktiga kodstrukturer.


// === STEG 2 (Krav 3–4): NAN, INFINITY OCH TYPEOF-UTSKRIFTER ===

const largeCounter = 12345678901234567890n; // Använd BigInt för att hantera stora heltal.

const eventId = Symbol("eventId"); // Unik symbol för händelseidentifiering.

let invalidCalc = NaN; // Numeriskt värde som representerar oändlighet.

const maxLimit = Infinity; // Numeriskt värde som representerar oändlighet.

console-log("largeCounter:", largeCounter, typeof largeCounter); // Skriv ut värde och typeof för largeCounter.
console-log("eventId:", eventId, typeof eventId); // Skriv ut värde och typeof för eventId.
console-log("invalidCalc:", invalidCalc, typeof invalidCalc); // Skriv ut värde och typeof för invalidCalc.
console.log("maxLimit:", maxLimit, typeof maxLimit); // Skriv ut värde och typeof för maxLimit.