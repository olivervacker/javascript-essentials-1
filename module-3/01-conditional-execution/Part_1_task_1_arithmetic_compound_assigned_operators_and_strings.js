// ============================================================
// UPPGIFT 17: ARITMETIK, SAMMANSATTA OPERATORER & STRÄNGAR (NIVÅ 1)
// Modul: 3 | Moment: 01 | Nivå: 1 (Svårighetsgrad: ⭐ 1/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; som första kodrad.)
// 2. Skapa konstanterna const baseValue = 12; och const stepSize = 5;
//    samt en variabel let totalCount = baseValue + stepSize;.
//    (Ledtråd: använd const när värdet inte ändras och let för totalCount.)
// 3. Uppdatera totalCount med += 3 (krav 3) och beräkna remainder = totalCount % 4;
//    samt powerResult = stepSize ** 2;.
//    (Ledtråd: % ger resten vid division och ** upphöjer ett tal till en exponent.)
// 4. Skriv ut totalCount, remainder och powerResult i ett tydligt meddelande med
//    console.log() och lägg till kommentarer på svenska med // för varje steg.
// ============================================================

/* 
Aritmetiska operatorer (arithmetic operators):
+ (addition) 
- (subtraktion) 
* (multiplikation)
/ (division) 
% (rest/modulo)
** (exponent)

Sammansatta tilldelningar (compound assignment operators) = Till exempel +=, -=, *= och /=, 
som uppdaterar en variabel med sig själv och ett nytt värde.

Strängkonkatenering = Att slå ihop textsträngar med + eller template literals (`...`).


*/



// === STEG 1 (Krav 1–2): STRICT MODE OCH GRUNDVÄRDEN ===

"use strict";

const baseValue =12;

const stepSize = 5;

let totalCount = baseValue + stepSize;


// === STEG 2 (Krav 3–4): BERÄKNINGAR OCH UTSKRIFT ===

totalCount +=3;


// # Beräknar divisionens rest vid delning med 4 samt stepSize i kvadrat

const remainder = totalCount % 4;

const powerResult = stepSize ** 2;

console.log(`Total count: ${totalCount} | Remainder (% 4): ${remainder} | Power (5 ** 2): ${powerResult}`);



