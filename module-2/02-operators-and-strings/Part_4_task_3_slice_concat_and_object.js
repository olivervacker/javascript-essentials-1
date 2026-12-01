// ============================================================
// UPPGIFT 16: SLICE, CONCAT OCH OBJEKT (NIVÅ 3)
// Modul: 2 | Moment: 04 | Nivå: 3 (Svårighetsgrad: ⭐⭐⭐ 3/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; som första kodrad.)
// 2. Skapa ett objekt policyInfo med egenskaperna name: "FirewallBase", version: 2
//    och en array baseRules med ["ALLOW_HTTPS", "DENY_TELNET", "LOG_ALL"].
//    (Ledtråd: använd { ... } för objektet och [ ... ] för arrayen.)
// 3. Skapa en ny array topTwoRules med baseRules.slice(0, 2) och en ny array
//    allRules med baseRules.concat(["BLOCK_TOR"]).
//    (Ledtråd: både slice() och concat() returnerar nya arrayer.)
// 4. Skriv ut policyInfo.name, policyInfo.version, topTwoRules och allRules med
//    console.log() och lägg till kommentarer på svenska med // för varje steg.
// ============================================================

/*

slice(start, end) = Returnerar en ny array med en kopia av en del av originalarrayen
(från start upp till, men inte inklusive, end) utan att ändra originalet.

concat(annanArray) = Slår ihop två (eller fler) arrayer till en ny array utan att ändra originalarrayerna.

Icke-muterande vs. muterande = slice och concat skapar nya arrayer, 
medan push/pop/unshift/reverse ändrar befintlig array.

*/


// === STEG 1 (Krav 1–2): STRICT MODE, OBJEKT OCH BASREGLER ===

"use strict";

policyinfo = {

    name:"FirewallBase",
    version: 2

};

const baseRules = ["ALLOW_HTTPS", "DENY_TELNET", "LOG_ALL"]

// === STEG 2 (Krav 3–4): SLICE, CONCAT OCH UTSKRIFTER ===

const topTwoRules = baseRules.slice(0, 2);

const AllRules = baseRules.concat(topTwoRules);

console.log(`Policy: ${policyInfo.name} | Version: ${policyInfo.version}`);
console.log(" Top Two Rules:", topTwoRules);
console.log("All Rules", AllRules);