// ============================================================
// UPPGIFT 13: BERÄKNINGAR, KONKATENERING & TYPKONVERTERING (NIVÅ 3)
// Modul: 2 | Moment: 03 | Nivå: 3 (Svårighetsgrad: ⭐⭐⭐ 3/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; som första kodrad.)
// 2. Skapa konstanterna const baseScoreText = "20"; och const bonusScoreText = "5";
//    samt en variabel let concatenatedResult = baseScoreText + bonusScoreText;.
//    (Ledtråd: eftersom båda variablerna är strängar slås "20" och "5" ihop till "205".)
// 3. Skapa en konstant numericSum = Number(baseScoreText) + Number(bonusScoreText);
//    och en konstant summaryText = String(numericSum);.
//    (Ledtråd: Number(...) gör om strängarna till tal innan additionen sker.)
// 4. Skriv ut concatenatedResult, numericSum och summaryText samt deras typer med
//    console.log() och lägg till kommentarer på svenska med // för varje steg.
// ============================================================

/* + som addition vs. konkatenering = När båda sidorna av + är tal (number) utförs addition (10 + 5 -> 15), 
men om minst ena sidan är en sträng (string) slås de ihop till text ("10" + 5 -> "105").


Typkonvertering före beräkning = Att omvandla textsträngar med Number() innan man räknar på dem.


Konvertera tillbaka med String() = Att göra om ett beräknat tal till sträng när det ska ingå i en textsträng eller rapport.

*/

// === STEG 1 (Krav 1–2): STRICT MODE OCH STRÄNGKONKATENERING ===

"strict mode"; // Aktivera strikt läge som betyder att variabler inte går att ändras efter de anropades.

const baseScoreText = "20";

const bonusScoreText = "5";

let concatenatedResult = baseScoreText + bonusScoreText;


// === STEG 2 (Krav 3–4): NUMERISK SUMMA, STRING() OCH UTSKRIFTER ===

const numericSum = Number(baseScoreText) + Number(bonusScoreText);

const summaryText = String(numericSum);

console.log(`concatenatedResult: ${concatenatedResult} | type: ${typeof concatenatedResult}`);
console.log(`numericSum: ${numericSum} | type: ${typeof numericSum}`);
console.log(`summaryText: ${summaryText} | type: ${typeof summaryText}`);