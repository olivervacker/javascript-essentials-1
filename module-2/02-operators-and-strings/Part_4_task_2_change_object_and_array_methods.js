// ============================================================
// UPPGIFT 15: ÄNDRA OBJEKT OCH ARRAY-METODER (NIVÅ 2)
// Modul: 2 | Moment: 04 | Nivå: 2 (Svårighetsgrad: ⭐⭐ 2/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; som första kodrad.)
// 2. Skapa ett objekt hostStatus med egenskaperna hostname: "web-01", severity: "low"
//    och uppdatera sedan hostStatus.severity till "high".
//    (Ledtråd: även om objektet är en const kan dess egenskaper ändras med punktnotation.)
// 3. Skapa en array alerts med ["ssh-failed", "port-scan"] och använd:
//    - alerts.push("brute-force") för att lägga till sist,
//    - alerts.unshift("firewall-block") för att lägga till först,
//    - alerts.pop() för att ta bort det sista elementet,
//    - alerts.reverse() för att vända ordningen.
//    (Ledtråd: kör metoderna en i taget i den ordning som står ovan.)
// 4. Skriv ut hostStatus.hostname, hostStatus.severity och den uppdaterade alerts-arrayen
//    med console.log() och lägg till kommentarer på svenska med // för varje steg.
// ============================================================

/*

push() & unshift() = push(värde) lägger till ett element sist i arrayen; unshift(värde) lägger till ett element först.

pop() = Tar bort och returnerar det sista elementet i arrayen.

reverse() = Vänder ordningen på elementen i arrayen på plats.


*/



// === STEG 1 (Krav 1–2): STRICT MODE OCH OBJEKTUPPDATERING ===

// Skapa ett objekt med "hostStatus" och lägg till två egenskaper: hostname och severity.

"strict mode";

const hostStatus = {
    
    hostname: "web-01", 
    severity: "low"

};

hostStatus.severity = "high"; // uppdatera egenskapen severity med punktnotation

// === STEG 2 (Krav 3–4): ARRAY-METODER OCH UTSKRIFTER ===

const alerts = ["ssh-failed,", "port scan"]

alerts.push("brute-force"); // lägg till ett nytt element till arrayen
alerts.unshift("firewall-block"); // lägg till ett nytt element till början av arrayen
alerts.pop(); // ta bort sista elementet i arrayen
alerts.reverse(); // skifta ordningen av elementen i arrayen


console.log(`Host: ${hostStatus.hostname}, Severity: ${hostStatus.severity}`); // skriv ut egenskaperna hos objektet
console.log("Alerts:", alerts); // skriv ut arrayen med alerter