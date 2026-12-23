# Bayazit Box-Chronik

Alle Schwergewichts-Weltmeister von Muhammad Ali bis heute – https://boxen.kompassapps.de

Alles steckt in `index.html`. Daten im Skript:

- `STAND` – das einzige Datum der App
- `B` – Boxer mit Bilanz (`w,l,d,k`) und WM-Kämpfen (`q`; fünfter Wert `r` = regulärer WBA-Titel, `n` = kein Verbandstitel)
- `BIO`, `MASS`, `WIKI`, `SUCHE`, `ALIAS` – Lebensdaten, Körpermaße, Wikipedia-Artikel, Schreibweisen
- `REG` – Zeiträume der Gürtel (Zeitleiste, Quiz)
- `AKTIV`, `JETZT`, `NEWS`, `TERMINE` – aktive Boxer, Weltmeister, Meldung, nächste Kämpfe

Prüfen vor jedem Hochladen: `node werkzeug/pruef.js` → muss „offen: 0“ melden.
`werkzeug/pruefung.json` merkt sich, welche Boxer schon einzeln gegengeprüft sind.
