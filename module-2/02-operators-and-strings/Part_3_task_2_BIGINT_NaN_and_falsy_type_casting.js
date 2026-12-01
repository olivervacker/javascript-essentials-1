// ============================================================
// UPPGIFT 12: BIGINT, NAN OCH FALSY-KONVERTERING (NIVÅ 2)
// Modul: 2 | Moment: 03 | Nivå: 2 (Svårighetsgrad: ⭐⭐ 2/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; som första kodrad.)
// 2. Skapa en konstant largeIdText = "9007199254740993"; och konvertera den till BigInt
//    i en ny konstant largeIdBigInt med BigInt(largeIdText).
//    (Ledtråd: skicka in strängen till funktionen BigInt(...).)
// 3. Skapa en konstant invalidInput = "not-a-number"; och konvertera den med Number(invalidInput)
//    till parsedNumber, samt skapa en konstant emptyText = ""; och konvertera den med
//    Boolean(emptyText) till isEmptyTruthy.
//    (Ledtråd: Number("not-a-number") ger NaN och Boolean("") ger false.)
// 4. Skriv ut värdena och deras datatyper med console.log() och lägg till kommentarer
//    på svenska med // för varje steg.
// ============================================================


//  BigInt(...) = Omvandlar ett heltal eller en siffersträng till datatypen bigint (t.ex. BigInt("9007199254740993")).

// Ogiltig Number()-omvandling (NaN) = Om du försöker göra Number("abc") blir resultatet NaN (typeof är fortfarande "number").

// Falsy-värden med Boolean() = Värden som 0, "", null, undefined och NaN blir false när de konverteras med Boolean().



// === STEG 1 (Krav 1–2): STRICT MODE OCH BIGINT-KONVERTERING ===

"strict mode";

const largeIdText = "9007199254740993";

const largeIdBigint = BigInt(largeIdText);


// === STEG 2 (Krav 3–4): NAN, BOOLEAN-KONVERTERING OCH UTSKRIFTER ===

const invalidInput = "Not a number";

const parsedNumber = Number(invalidInput);

const emptyText = "";

const isEmptytruthy = Boolean(emptyText);

console.log(`largeIdBigint: ${largeIdBigint} | type: ${typeof largeIdBigint}`);
console.log(`parsedNumber: ${parsedNumber} | type: ${typeof parsedNumber}`);
console.log(`isEmptytruthy: ${isEmptytruthy} | type: ${typeof isEmptytruthy}`);




