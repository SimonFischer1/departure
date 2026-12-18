/* ════════════════════════════════════════════════════════════════════
   CONFIG – Hier änderst du Reise, Stationen und Texte.
   Zeiten im Reiseverlauf sind Ortszeiten wie auf dem Ticket.

   Übersicht:
     1. FLUG         Flugnummer, Abflug, Ankunft, Verspätung, Status
     2. STATIONEN    Reise-Termine
     3. TEXTE        Überschriften und Sprüche auf der Seite
     4. BLINKEN      Tempo des Signals
   ════════════════════════════════════════════════════════════════════ */
window.REISE={

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  1. FLUG – Die Flugansicht bleibt aus, solange Abflug und        ║
   ║  Ankunft leer sind.                                             ║
   ╚══════════════════════════════════════════════════════════════════╝ */
flug:{
  nummer:   "",                      // ◄ Flugnummer, z. B. "KL 1762"

  /* Format: JJJJ-MM-TTTHH:MM:SS+Zeitzone */
  abflug:   "",                      // ◄ z. B. "2026-12-20T10:50:00+01:00"
  ankunft:  "",                      // ◄ z. B. "2026-12-20T11:50:00+01:00"

  von:{
    code:   "",                      // ◄ Abflug-Kürzel
    ort:    "",                      // ◄ Abflugort
    zone:   "Europe/Berlin"          //   Zeitzone
  },
  nach:{
    code:   "BRE",                   // ◄ Ziel-Kürzel
    ort:    "Bremen",                // ◄ Zielort
    zone:   "Europe/Berlin"          //   Zeitzone
  },
  verspaetung: 0,                    // ◄ Verspätung in Minuten
  phase:    "",                      //   leer = automatisch
  vorlaufStunden: 24                 //   Start der Flugansicht in Stunden vor Abflug
},

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  2. STATIONEN – Das erste und letzte Datum setzen den           ║
   ║  90-Tage-Zeitraum. "zeit" ist optional und wird als Ortszeit    ║
   ║  im Reiseverlauf angezeigt.                                    ║
   ╚══════════════════════════════════════════════════════════════════╝ */
stops:[
  {
    datum:  "2026-12-20",
    zeit:   "10:50",
    kurz:   "Bremen",
    icon:   "flug",
    titel:  "Flug Bremen–Amsterdam",
    text:   "KLM Cityhopper KL 1762 · Abflug 10:50, Ankunft 11:50 (Ortszeiten).",
    ort:    "Bremen Airport (BRE) → Amsterdam Schiphol (AMS)",
    badge:  "Start",
    status: "Reise nach Foynes – die 90 Tage beginnen heute."
  },
  {
    datum:  "2026-12-20",
    zeit:   "11:50",
    kurz:   "Amsterdam",
    icon:   "punkt",
    titel:  "Umstieg in Amsterdam",
    text:   "Ankunft mit KL 1762 um 11:50. Weiterflug KL 1129 startet um 15:55.",
    ort:    "Amsterdam Schiphol (AMS)",
    badge:  "Umstieg"
  },
  {
    datum:  "2026-12-20",
    zeit:   "15:55",
    kurz:   "Cork",
    icon:   "flug",
    titel:  "Flug Amsterdam–Cork",
    text:   "KLM Cityhopper KL 1129 · Abflug 15:55, Ankunft 16:40 (Ortszeiten).",
    ort:    "Amsterdam Schiphol (AMS) → Cork Airport (ORK)",
    badge:  "Weiterflug"
  },
  {
    datum:  "2026-12-20",
    zeit:   "16:40",
    kurz:   "Foynes",
    icon:   "punkt",
    titel:  "Ankunft in Cork",
    text:   "Geplante Landung mit KL 1129. Die Weiterfahrt nach Foynes erfolgt mit dem Taxi.",
    ort:    "Cork International Airport (ORK)",
    badge:  "Taxi weiter"
  },
  {
    datum:  "2026-12-20",
    kurz:   "An Bord",
    icon:   "schiff",
    titel:  "Taxi nach Foynes & an Bord",
    text:   "Danach geht es mit dem Taxi nach Foynes und an Bord der Patricia Essberger. Taxi- und Boardingzeit sind noch nicht angegeben.",
    ort:    "Foynes, Irland",
    badge:  "Boarding geplant",
    status: "An Bord der Patricia Essberger – die 90 Tage laufen."
  },
  {
    datum:  "2027-03-20",
    kurz:   "90 Tage",
    icon:   "flagge",
    titel:  "Ende der 90 Tage",
    text:   "90 Tage nach dem Start am Sonntag, 20.12.2026.",
    ort:    "Patricia Essberger",
    badge:  "90 Tage"
  }
],

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  3. TEXTE AUF DER SEITE                                          ║
   ╚══════════════════════════════════════════════════════════════════╝ */
schiff:        "Patricia Essberger",
seitenTitel:   "Departure — Simon",
titel:         "90 Tage auf See",
untertitel:    "Deine Reise zur Patricia Essberger beginnt am Sonntag, 20. Dezember.",
zaehlerText:   "Tage bis zum Ende der 90 Tage",
zaehlerTextEin:"Tag bis zum Ende der 90 Tage",
vorStart:      "Die Reise nach Foynes beginnt bald.",
angekommen:    "Die 90 Tage sind geschafft.",

/* Statussprüche unter dem Zähler. */
signal:[
  {ab:0.75, text:"Die ersten Wochen an Bord liegen noch vor dir."},
  {ab:0.45, text:"Die ersten Wochen an Bord sind geschafft."},
  {ab:0.2,  text:"Die letzten Wochen der 90 Tage beginnen."},
  {ab:0,    text:"Fast geschafft – die 90 Tage enden bald."}
],

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  4. BLINKEN                                                      ║
   ╚══════════════════════════════════════════════════════════════════╝ */
blinkLangsam: 2.8,                   // Sekunden pro Blinken, wenn weit entfernt
blinkSchnell: 0.34,
bild:         ""

};
