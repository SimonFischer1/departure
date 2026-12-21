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

/* 1. FLÜGE – Für neue Flüge reicht: nummer, datum (Abflugtag, Ortszeit).
   Den Rest lädt die Website. Jeder Anschlussflug ist eine eigene Zeile, z. B.:
   {nummer:"KL 1130", datum:"2027-03-20"},
   Nur falls das Laden nicht klappt, ab/an/von/nach wie unten selbst eintragen. */
fluege:[
 {nummer:"KL 1762",datum:"2026-12-20",airline:"KLM",ab:"2026-12-20T10:50+01:00",an:"2026-12-20T11:50+01:00",
  von:{code:"BRE",ort:"Bremen"},nach:{code:"AMS",ort:"Amsterdam"}},
 {nummer:"KL 1129",datum:"2026-12-20",airline:"KLM",ab:"2026-12-20T16:01+01:00",an:"2026-12-20T16:46+00:00",
  abPlan:"2026-12-20T15:55+01:00",anPlan:"2026-12-20T16:40+00:00",
  von:{code:"AMS",ort:"Amsterdam"},nach:{code:"ORK",ort:"Cork",zone:"Europe/Dublin"}},
 // März: hier die Rückflüge eintragen
],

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
    status: "Reise nach Foynes – die Reise beginnt."
  },
  {
    datum:  "2026-12-20",
    zeit:   "11:50",
    kurz:   "Amsterdam",
    icon:   "punkt",
    titel:  "Umstieg in Amsterdam",
    text:   "Ankunft mit KL 1762 um 11:50. Weiterflug KL 1129 startete um 16:01 (geplant 15:55).",
    ort:    "Amsterdam Schiphol (AMS)",
    badge:  "Umstieg"
  },
  {
    datum:  "2026-12-20",
    zeit:   "16:01",
    kurz:   "Cork",
    icon:   "flug",
    titel:  "Flug Amsterdam–Cork",
    text:   "KLM Cityhopper KL 1129 · Abflug 16:01, Ankunft 16:46 (Ortszeiten).",
    ort:    "Amsterdam Schiphol (AMS) → Cork Airport (ORK)",
    badge:  "Weiterflug"
  },
  {
    datum:  "2026-12-20",
    zeit:   "16:46",
    kurz:   "Foynes",
    icon:   "punkt",
    titel:  "Ankunft in Cork",
    text:   "Gelandet mit KL 1129. Die Weiterfahrt nach Foynes erfolgt mit dem Taxi.",
    ort:    "Cork International Airport (ORK)",
    badge:  "Taxi weiter"
  },
  {
    datum:  "2026-12-21",
    kurz:   "An Bord",
    icon:   "schiff",
    titel:  "Taxi nach Foynes & an Bord",
    text:   "Danach geht es mit dem Taxi nach Foynes und an Bord der Patricia Essberger.",
    ort:    "Foynes, Irland",
    badge:  "Boarding",
    status: "An Bord der Patricia Essberger – auf dem Weg durch die Seezeit."
  },
  {
    datum:  "2027-03-20",
    kurz:   "Heimflug",
    icon:   "flug",
    titel:  "Rückflug nach Hause",
    text:   "Voraussichtlich um den 20. März. Flugdaten folgen.",
    ort:    "Nach Hause",
    badge:  "ca. 20.03."
  }
],

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  3. TEXTE AUF DER SEITE                                          ║
   ╚══════════════════════════════════════════════════════════════════╝ */
schiff:        "Patricia Essberger",
seitenTitel:   "Departure — Simon",
titel:         "Auf See bis März",
untertitel:    "An Bord der Patricia Essberger. Rückflug um den 17. März.",
zaehlerText:   "Tage bis zum Rückflug",
zaehlerTextEin:"Tag bis zum Rückflug",
vorStart:      "Die Reise nach Foynes beginnt bald.",
angekommen:    "Wieder zu Hause.",

/* Statussprüche unter dem Zähler. */
signal:[
  {ab:0.75, text:"Die ersten Wochen an Bord liegen noch vor dir."},
  {ab:0.45, text:"Die ersten Wochen an Bord sind geschafft."},
  {ab:0.2,  text:"Die letzten Wochen auf See beginnen."},
  {ab:0,    text:"Fast geschafft – bald geht es nach Hause."}
],

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  4. BLINKEN                                                      ║
   ╚══════════════════════════════════════════════════════════════════╝ */
blinkLangsam: 2.8,                   // Sekunden pro Blinken, wenn weit entfernt
blinkSchnell: 0.34,
bild:         ""

};
