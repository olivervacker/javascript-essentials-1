// ============================================================
// UPPGIFT 10: PRIMITIVA DATATYPER, TYPEOF & TEMPLATE LITERALS (NIVÅ 3)
// Modul: 2 | Moment: 02 | Nivå: 3 (Svårighetsgrad: ⭐⭐⭐ 3/5)
// Krav:
// 1. Aktivera strikt läge med "use strict"; högst upp i filen.
//    (Ledtråd: skriv "use strict"; innan alla deklarationer.)
// 2. Skapa fem variabler/konstanter av olika primitiva typer:
//    - const protocolName = "HTTPS"; (String)
//    - const defaultPort = 443; (Number)
//    - const isTlsEnabled = true; (Boolean)
//    - const sessionToken = Symbol("session"); (Symbol)
//    - let pendingRequest; (undefined)
//    (Ledtråd: använd const när värdet inte ändras och let för pendingRequest.)
// 3. Skriv ut en sammanfattande rad för varje variabel med template literal (backticks `...`)
//    som visar variabelns namn, värde och typeof-resultat.
//    (Ledtråd: inuti backticks skriver du ${variabelnamn} och ${typeof variabelnamn}.)
// 4. Lägg till kommentarer på svenska med // som förklarar varje steg.
// ============================================================

// Template literal (`...`) = En textsträng med backticks där du kan stoppa in variabler/uttryck direkt med ${...}

// Unikhet hos Symbol = Två anrop till Symbol("x") skapar två olika unika symboler, även om beskrivningen är densamma.

// Typkontroll vid körning = Att kontrollera värdets typ innan eller under bearbetning med typeof.


// === STEG 1 (Krav 1–2): STRICT MODE OCH PRIMITIVA VARIABLER ===

"use strict";

const protocolName = "HTTP";

const defaultPort = 443;

const isTlsEnabled = true;

const sessionToken = Symbol("session");

let pendingRequest;


// === STEG 2 (Krav 3–4): SAMMANFATTANDE UTSKRIFTER MED TEMPLATE LITERALS ===

console.log('protocolName -> value: ${protocolName} | type: ${typeof protocolName}');
console.log('defaultPort -> value: ${defaultPort} | type: ${typeof defaultPort}');
console.log('isTlsEnabled -> value: $ {isTlsEnabled} | type: ${typeof isTlsEnabled}');
console.log('sessionToken -> value: ${isTlsEnabled} | type: ${typeof isTlsEnabled}');
console.log('pendingRequest -> value: ${String(sessionToken)} | type: ${typeof sessionToken}');
