# Etappen-Widget für die Webseite

Zeigt die Rallye auf einer OpenStreetMap-Karte. Besucher können Tage einzeln an- und ausschalten oder
kombinieren und sehen dazu die Kennzahlen (Strecke, Fahrzeit, Ø Tempo, bergauf, höchster Punkt) und das
Höhenprofil. Fährt man mit der Maus oder dem Finger über das Profil, zeigt ein Punkt die Stelle auf der Karte.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | das Widget |
| `leaflet/` | Kartenbibliothek Leaflet 1.9.4 (BSD-Lizenz, liegt bei – kein fremdes CDN) |
| `beispiel.gpx` | Testdaten zum Ausprobieren: `index.html?gpx=beispiel.gpx` |

Alle Dateien müssen zusammen in **einem Ordner auf einem Webspace** liegen (z. B. `…/rallye/`).

Solange noch keine `rallye.gpx` hochgeladen ist (oder sie noch keinen Tag enthält), zeigt das Widget eine graue
Karte (Skandinavien). Steht in `config.json` ein `start`, läuft darüber ein **Countdown** (Tage, Stunden, Minuten,
Sekunden) bis zum Rallyebeginn; ist der Zeitpunkt vorbei, steht dort „Die Rallye ist gestartet – die ersten Daten
folgen in Kürze.“ Ohne `start` erscheint der Hinweis „Sobald die Rallye startet, können wir die ersten Daten zur
Verfügung stellen.“

## Jeden Abend aktualisieren

1. In der App: **Etappen → „Gesamte Rallye als GPX“ → Speichern** (landet in „Downloads“).
2. Die Datei in **`rallye.gpx` umbenennen** und auf dem Webspace die alte `rallye.gpx` überschreiben.
3. Fertig – das Widget lädt die Datei bei jedem Aufruf frisch (kein Zwischenspeicher-Problem).

Jeder Tag der Rallye ist in der Datei ein eigener Track; das Widget erkennt die Tage selbst.

## Einbinden in die Webseite

Im Baukasten **einmalig** ein **HTML-Element** einfügen mit diesem Code:

```html
<div id="etappen-widget"></div>
<script src="https://maverick130491.github.io/rallye/embed.js"></script>
```

`embed.js` legt das Fenster an und passt seine Höhe automatisch an den Inhalt an. Alles Weitere liegt auf
GitHub – Änderungen am Widget brauchen **keinen neuen Einbau-Code**.

## Einstellungen (`config.json`)

```json
{
  "titel": "Viking Sun 27",
  "karte": "60,13,4",
  "start": "2027-06-20T08:00:00+02:00"
}
```

- `titel` – Überschrift (fehlt er, gilt der Rallye-Name aus der GPX-Datei)
- `karte` – Kartenausschnitt vor dem Start: Breite, Länge, Zoom
- `start` – Rallyebeginn für den Countdown: Datum, `T`, Uhrzeit und Zeitzone (`+02:00` = deutsche Sommerzeit,
  `+01:00` = Winterzeit). Fehlt er, gibt es keinen Countdown.
- `gpx` – anderer Dateiname statt `rallye.gpx` (selten nötig)

Zum Testen geht dasselbe auch per Adresse, z. B. `index.html?gpx=beispiel.gpx` (Testdaten).

## Datenschutz – bitte beachten

- **Kartenbilder:** Der Browser der Besucher lädt die Kartenkacheln von den Servern der OpenStreetMap
  Foundation (tile.openstreetmap.org). Dabei wird die IP-Adresse der Besucher übertragen. Das gehört in die
  **Datenschutzerklärung** der Webseite.
- **Inhalt der GPX-Datei:** Die Datei ist öffentlich abrufbar. Sie enthält die genauen Zeiten jedes Punktes und
  alle **Wegpunkte mit Namen und Notizen** – auch wenn das Widget die Wegpunkte nicht anzeigt. Nichts
  Privates in Wegpunkt-Notizen schreiben bzw. Start/Ziel zu Hause bedenken.
- **Höhen** sind GPS-Höhen (bei uns etwa 40 m über NN), daher „Höhenprofil (GPS-Höhe)“.

## Lokal testen

Im Projektordner: `python -m http.server 8765 --directory web-widget`, dann <http://localhost:8765> öffnen.
(Direkt per Doppelklick geht es nicht, weil Browser dann keine Dateien nachladen dürfen.)
