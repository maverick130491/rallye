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
Karte (Skandinavien) mit dem Hinweis „Sobald die Rallye startet, können wir die ersten Daten zur Verfügung stellen.“

## Jeden Abend aktualisieren

1. In der App: **Etappen → „Gesamte Rallye als GPX“ → Speichern** (landet in „Downloads“).
2. Die Datei in **`rallye.gpx` umbenennen** und auf dem Webspace die alte `rallye.gpx` überschreiben.
3. Fertig – das Widget lädt die Datei bei jedem Aufruf frisch (kein Zwischenspeicher-Problem).

Jeder Tag der Rallye ist in der Datei ein eigener Track; das Widget erkennt die Tage selbst.

## Einbinden in die Webseite

Im Baukasten ein **HTML-Element** einfügen und diesen Code hineinkopieren. Das kleine Skript passt die
Höhe des Fensters automatisch an den Inhalt an (vor dem Start klein, mit Karte und Profil groß):

```html
<iframe id="etappen-widget" src="https://maverick130491.github.io/rallye/?titel=Viking%20Sun%2027"
        style="width:100%; height:490px; border:0; border-radius:12px; background:#000"
        title="Rallye-Etappen"></iframe>
<script>
  window.addEventListener("message", function (e) {
    if (e.origin === "https://maverick130491.github.io" && e.data && e.data.type === "etappen-height") {
      document.getElementById("etappen-widget").style.height = e.data.height + "px";
    }
  });
</script>
```

Lässt der Baukasten kein Skript zu, bleibt die Höhe aus `height:` fest (vor dem Start ca. 490px, mit Daten ca. 900–1100px).

Einstellungen über die Adresse:
- `index.html?titel=Viking%20Sun%2027` – eigener Titel statt des Rallye-Namens aus der Datei
- `index.html?gpx=andere-datei.gpx` – anderer Dateiname
- `index.html?karte=60,13,4` – Kartenausschnitt vor dem Start (Breite, Länge, Zoom)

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
