<img src="docs/icon.png" width="96" align="right" alt="Icon">

# 🌙 Ambient Overlay Card für Home Assistant

🇬🇧 **English?** → [README in English](README.en.md)

**Stimmung für dein Dashboard.** Die Karte legt kleine Animationen über das ganze Dashboard: echtes Wetter, Mond und Sterne, eine Dampflok mit deiner Familie als Waggons, einen Labrador, eine Eule, Geburtstags-Ballons und vieles mehr. Alles läuft über CSS, schont den Akku und pausiert, wenn das Dashboard im Hintergrund ist.

Ein Klick öffnet es direkt in deinem Home Assistant: [![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=misterm2310&repository=ambient-overlay-card&category=plugin)

> ✅ **Offiziell in HACS** (seit 27.11.2026): einfach in HACS nach **Ambient Overlay Card** suchen, kein eigenes Repository mehr nötig. 🎉

![Vorschau – Nacht mit Eule, Mond, Sternen und Dampflok, Tag mit Vogelhäuschen, Sonne, Bienen und Labrador](docs/screenshot.png)

<details><summary>🎂 Geburtstags-Modus ansehen</summary>

![Geburtstags-Modus mit Wimpelkette, Lichterkette, Ballons und Konfetti](docs/screenshot-geburtstag.png)

</details>

<details><summary>🧺 Editor „Alles in einer Karte“ ansehen</summary>

<img src="docs/screenshot-liste.png" width="420" alt="Editor mit Effekt-Liste, grünen und grauen Punkten und „Wann anzeigen?“">
<img src="docs/screenshot-gruppen.png" width="420" alt="„Wann anzeigen?“ mit ODER-Gruppe">

</details>

---

## ✨ Was kann das Ding?

- 🌦️ **Echtes Wetter** von deiner `weather.*`-Entity: Regen, Schnee, Blitz, Nebel, Sonne – plus 🌙 Mond mit echter Mondphase, echter Regenstärke, schrägem Regen bei Wind, Regen-Vorbote und ⚡ Blitzortung.
- 🚂 **Dampflok** mit deiner Familie auf Flachwagen (nur wer zuhause ist), Gästen und Schlusswagen – im Wechsel mit einem 🚄 silbernen Schnellzug.
- 🐕 **Tiere:** Labrador, 🦉 Eule & Vogelhäuschen, 🕷️ Spinne.
- 🍂 **Jahreszeiten** von selbst: Blüten, Bienen, Laub, winzige Eiszapfen.
- 🎉 **Feiertage** von selbst: Halloween, Martini, Adventskranz, Nikolaus, Weihnachtsmann, Silvester, Valentinstag, Ostern – plus 🎂 Geburtstag und 🌠 Nachthimmel.
- 🧺 **Alles in einer Karte** mit „🕒 Wann anzeigen?“ zum Antippen statt YAML.
- 🔋 **Akku-schonend** über CSS, pausiert im Hintergrund, Hell & Dunkel von selbst.

**9 Effekte zum Auswählen** plus die Wetter-Automatik mit 10 weiteren (Regen, Schnee, Hagel, Blitz, Nebel, Sturm, Wolken, Sterne, Sonne, Mond). Entweder alles in **einer Karte** als Liste – oder wie früher pro Effekt eine Karte, z. B. Wetter-Automatik **und** Dampflok **und** Eule auf derselben Seite.

<details><summary>📋 Alle Funktionen im Detail</summary>

| Funktion | So klappt's |
|---|---|
| 🌦️ **Wetter-Automatik** | Die Karte schaut auf deine `weather.*`-Entity und zeigt selbst das Passende: Regen, Schnee, Hagel, Blitz, Nebel, Sturm, Wolken, Sterne oder Sonne. Bei „Schneeregen“ laufen Schnee **und** Regen gleichzeitig, bei „Gewitter mit Regen“ Blitz **und** Regen. |
| 🌙 **Mond mit echter Mondphase** | Erscheint oben rechts, sobald die Sonne weg ist – auch zusammen mit Regen oder Schnee. Die Phase wird aus dem Datum berechnet, ganz ohne Sensor. 🌕 Beim Supermond (Vollmond ganz nah an der Erde) wird er etwas größer, bei einer 🔴 Mondfinsternis rötlich (total: kupferrot). Tagsüber sitzt dort bei „sonnig“ die ☀️ Sonne. Abschalten: `moon: false` bzw. `sun: false` oder im Editor bei den Wetter-Einstellungen. |
| 🚂 **Dampflok** | Fährt unten durchs Bild: blaue Lok mit Tender, Dampf und „TUUT“, dahinter EIN oranger Personenwagen, alles andere fährt auf Flachwagen. Vier Flachwagen mit Alltags-Ladung – per Schalter auf 🎅 Weihnachten oder 🍽️ Abendessen umstellbar. Ganz selten wird der Dampf zum Herz. Nachts (Sonne untergegangen) fährt er mit 🔦 Licht: Lichtkegel vor der Lok, warm leuchtendes Führerhaus und Personenwagen, hellere Schlusslichter. |
| 🛤️ **Gleis** | Ein durchgehendes Gleis quer über den ganzen Bildschirm, auf dem Dampflok und Schnellzug fahren. |
| ✨ **Heller Rand** | Alle dunklen Teile vom Zug (Räder, Rahmen, Dächer, Schornstein, Kupplungen), das Gleis und der Bahnübergang haben einen feinen hellen Rand. So sieht man alles auch auf dunklem Hintergrund. |
| 🚦 **Bahnübergang** | Mitten im Bild am Gleis, vor dem Zug (wie als Autofahrer an der Schranke): Ampel, Andreaskreuz, grüner Kasten und rot-weiße Schranken. Ist alles frei, leuchtet unten Grün. Kommt ein Zug, springt die Ampel auf Rot und die Schranken senken sich, nach dem letzten Wagen gehen sie wieder hoch. Nachts leuchten zwei Laternen oben an den Ampelmasten und beleuchten Straße, Schranken und Gleis. Die Dampflok ruft 2 Sekunden vorher zweimal „TUUT“. Abschaltbar mit `crossing: off`. |
| 🚄 **Schnellzug** | Doppelt so schnell wie die Dampflok. Langer silberner Schnellzug (so hoch wie der Personenwagen) mit spitzen Nasen, rotem Streifen bis in die Nasenspitze und „ICM“ vorne und hinten (unten nur leichte Rad-Ansätze), der einfach nur mit Licht fährt: leuchtende Fenster, vorne Scheinwerfer, hinten rote Schlusslichter, nachts mit Lichtkegel. Keine Ladung. Mit `train_style` (im Editor „Welcher Zug?“): `mix` = abwechselnd mit der Dampflok (Standard), `steam` = nur Dampflok, `ice` = nur Schnellzug. Den Schriftzug in der Mitte kannst du mit `ice_text` (Editor: „Schriftzug am Schnellzug“) selbst wählen. Auch an Mülltagen wird abgewechselt, die Müll-Wagen fahren mit der Dampflok. Insgesamt kommt nicht öfter ein Zug als bei „Anzahl“ eingestellt. |
| 🗑️ **Müll-Waggon** | Wähle deinen Abfall-Kalender (`garbage_entity`): Am Tag vor der Abholung ab 12 Uhr bis zum Abholtag 12 Uhr fährt als vorletzter Wagen (vor dem Schlusswagen mit den Lampen) ein Waggon mit der passenden Tonne mit – Rolltonnen mit Deckel und Rad wie auf dem Abfallkalender: Gelber Sack/Gelbe Tonne/Wertstoff = schwarze Tonne mit gelbem Deckel, Grüne Tonne = grüner Deckel, Papier = blauer Deckel, Bio = brauner Deckel, Glas = ganz grün, sonst schwarze Restmüll-Tonne. Zwei Abholungen am selben Tag (z. B. Gelber Sack + Bio)? Dann fährt für jede Müllart ein eigener Waggon mit. Geht auch mit einem an/aus-Schalter oder einem Sensor, der die Tage zählt (1 = morgen). |
| 👥 **Familie im Zug** | Jede angehakte Person, die gerade **zuhause** ist, bekommt einen eigenen Waggon mit Profilbild. Dazu 🎟️ Gäste-Waggons aus einem Sensor (z. B. „Oma, Opa“) und ein 🚦 blinkender Schlusswagen. |
| 🐕 **Goldener Labrador** | Läuft mit echter Beinbewegung, wedelt, schnüffelt kurz und hinterlässt Pfotenabdrücke. Regnet es laut Wetter-Entity, schüttelt er sich. |
| 🦉🐦 **Eule & Vogelhäuschen** | Oben links: tagsüber das Vogelhäuschen mit Besuch, nachts die Eule, die blinzelt und den Kopf dreht. Umgeschaltet wird über `sun.sun`. |
| 🌠 **Nachthimmel** | Sternschnuppen, Wunschstern und ein seltener Komet – jedes Teil einzeln an- und abwählbar. |
| 🎂 **Geburtstags-Modus** | Luftballons, Konfetti, Wimpelkette mit eigenem Text (Höhe einstellbar) und Lichterkette – jedes Teil einzeln an- und abwählbar. |
| 🍂 **Jahreszeiten** | Wechselt von selbst: 🌸 Frühling = Blüten in Rosa, Weiß und Flieder · 🐝 Sommer = Bienen · 🍂 Herbst = Laub, das ab und zu durchs Bild weht · 🧊 Winter = winzige Eiszapfen ganz oben (mit Tropfen) und kleine Funkelsterne wie bei klarer Nacht. Welche Jahreszeit ist, sagt der Sensor der HA-Integration „Season“ – ohne Sensor bleibt der Effekt leer. Jede Jahreszeit einzeln abschaltbar. |
| 🎉 **Feiertage** | Jeder Feiertag nur an seinen Tagen, jeder einzeln abschaltbar: 🎃 Halloween (29.–31.10. oder per Schalter: Kürbisse, Gespenst, Hexe, Spinnweben, Fledermäuse – jedes Teil einzeln) · 🏮 Martini (10.–11.11.: Laternenumzug unten, hinter dem Zug) · 🕯️ Adventskranz (nur am 1., 2., 3. und 4. Advent-Sonntag selbst, ganz ohne Sensor: dichter Kranz aus Tannengrün mit Zapfen, goldenen und roten Kugeln, Zimtstangen und großer roter Schleife ganz rechts in der Ecke, so groß wie Eule, Mond und Sonne, es brennen 1, 2, 3 oder 4 glänzende rote Kerzen mit sanftem Flackern, und die Kerzen brennen von Advent zu Advent sichtbar runter; am Montag danach ist er wieder weg. An Heiligabend, am 1. und am 2. Weihnachtstag (24.–26.12.) steht er noch einmal da, mit allen 4 Kerzen. Fällt der 2. Advent auf Nikolaus, rückt der rechte Stiefel neben den Kranz) · 👢 Nikolaus (nur am 6.12.: gefüllte Stiefel in den unteren Ecken) · 🎅 Weihnachtsmann (nur solange dein Weihnachts-Schalter an ist: roter Schlitten mit Geschenke-Stapel und 4 Rentieren hintereinander, vorne Rudi mit leuchtend roter Nase, ab und zu fällt ein Geschenk heraus; jeder Durchflug auf einer anderen Höhe im oberen Drittel, abwechselnd von rechts und von links) · 🎆 Silvester (31.12.–1.1.: Feuerwerk in der oberen Hälfte) · 💕 Valentinstag (13.–14.2.: aufsteigende Herzen) · 🐰 Ostern (Palmsonntag bis Ostermontag, rechnet die Karte selbst aus: Gras mit Eiern und hoppelnder Osterhase, hinter dem Zug). 📏 Die Symbole unten (Kranz, Stiefel, Kürbisse, Eier, Hase) gibt es in klein, mittel oder groß; 📐 der Adventskranz kann in jede freie Ecke. |
| 🎄 **Weihnachts-Look** | Solange dein Weihnachts-Schalter (`santa_sensor`) an ist: Weihnachtsmann-Schlitten bei den Feiertagen, festlich beladene Dampflok mit Countdown-Waggon (Tage bis Heiligabend mit Lichterkette), Eule mit Nikolausmütze, Vogelhäuschen mit Schnee und blinkender Lichterkette (der Vogel trägt eine Mini-Mütze). Kein festes Datum. |
| 👻 **Halloween-Look** | Am 31. Oktober ganz von selbst (oder per Schalter): Zug mit Kürbissen, Hexenkessel, Sarg und Süßigkeiten, Labrador mit Teufelshörnchen, Eule mit Hexenhut, Vogelhäuschen mit Kürbis und Spinnwebe (der Vogel trägt einen Mini-Hexenhut) und ein oranger Mond (in seiner echten Mondphase). |
| 🕷️ **Spinne** | Spinne im Netz (verliert kurz den Halt und tut dann so, als wäre nichts gewesen). |
| ☃️ **Wachsende Schneedecke** | Schneit es eine Weile, bleibt unten langsam eine kleine Schneeschicht liegen. Abschalten: `snow_accumulation: false` oder im Editor bei den Wetter-Einstellungen. |
| 🌫️ **Morgentau** | Früh morgens (die Sonne ist gerade aufgegangen und steht noch tief) und bei mindestens 85 % Luftfeuchtigkeit laut Wetter-Sensor beschlägt unten ein Streifen wie eine Fensterscheibe: oben feiner Nebel, unten dicke Tropfen und ein paar Laufspuren. Steht still, kostet also kaum Leistung. Bei Frost gibt's Eis, bei Regen ist eh alles nass. Abschalten: `dew: false`. |
| 🫧 **Spritzer am Boden** | Bei Regen spritzen ganz unten, wo die Tropfen auf den Boden kommen, kleine Ringe auf (Niesel = wenige, Starkregen = mehr und schnellere). Abschalten: `rain_puddles: false`. |
| 🥶 **Frost-Ränder** | Ist es draußen unter 0 °C, vereisen die Ränder vom Bildschirm wie eine gefrorene Scheibe: am Rand dichter weißer Eis-Zucker, nach innen lockerer, große Eiskristalle in den Ecken, die Mitte bleibt frei – je kälter, desto tiefer (höchstens 15 % ins Bild, also schmaler als der Morgentau-Beschlag). Steht still, kostet also kaum Leistung. Läuft in der Wetter-Automatik bei jedem Wetter mit. |
| 🪟 **Feste Reihenfolge** | Wie beim Blick durchs Fenster, von hinten nach vorne: Himmel (Sonne, Mond, Sterne, Wolken, Laternen, Stiefel, Ostern) · am Boden (Zug, Hund, Eule & Vogelhäuschen, Bienen, Spinne, Weihnachtsmann, Geburtstag) · in der Luft vor dem Zug (Schnee, Regen, Hagel, Laub, Blüten, Nebel, Blitz, Herzen, Feuerwerk) · auf der Scheibe (Morgentau, Frost-Ränder, Eiszapfen). Egal, welcher Effekt zuerst startet. |
| 🌧️ **Echte Regenstärke** | Nieselregen = wenige kurze, zarte Fäden. Starkregen = viele lange, schnelle Striche. Woher die Karte das weiß: eigener Regen-Sensor (mm/h), sonst die Regenmenge vom Wetter-Sensor bzw. seiner stündlichen Vorhersage, sonst „Starkregen“ vom Wetterdienst. |
| 🌬️ **Echter Wind** | Regen, Schnee und Hagel fallen schräg – je stärker der Wind laut Wetter-Sensor, desto schräger (ab ca. 10 km/h). Die Windrichtung entscheidet, ob nach links oder rechts. |
| ☔ **Eigener Regen-Sensor** | Optional, z. B. der Regenmelder im Garten (an/aus) oder die Regenrate deiner Wetterstation (mm/h). Er hat Vorrang: nass = Regen, trocken = kein Regen. Kein Sensor oder nicht verfügbar? Dann entscheidet einfach der Wetter-Sensor – einrichten musst du nichts. |
| 💧 **Regen-Vorbote** | Kommt laut stündlicher Vorhersage in den nächsten etwa 30 Minuten Regen, rinnen schon mal ein paar zarte Tropfen am linken und rechten Rand herunter. Braucht einen Wetter-Sensor mit stündlicher Vorhersage (z. B. Met.no, DWD). |
| ⚡ **Gewitter in der Nähe** | Optional mit der Integration „Blitzortung“: Sensor „Lightning distance“ wählen. Dann blitzt es nur, wenn in den letzten 15 Minuten ein Blitz näher als 15 km (einstellbar) war – egal was der Wetterdienst sagt. Ohne Sensor oder bei „nicht verfügbar“ entscheidet der Wetter-Sensor. |
| ⓘ **Sensor fehlt?** | Fehlt ein gewählter Sensor oder ist er „nicht verfügbar“, steht im Editor direkt darunter ein oranger ⓘ-Hinweis, was die Karte jetzt macht. In der Liste gibt's einen roten Punkt. |
| 🌫️ **Sanft statt hart** | Wechselt das Wetter von selbst, blendet der alte Effekt weich aus. |
| 🧺 **Alles in einer Karte** | Alle Effekte in einer einzigen Karte, jeder mit eigenem **„🕒 Wann anzeigen?“** – zum Antippen statt YAML: nur nachts, Zeitraum im Jahr, Uhrzeit, Schalter, Person zuhause, Wetter … plus ODER-/UND-Gruppen. Grüne und graue Punkte zeigen, was gerade läuft und warum etwas wartet. |
| 🇬🇧 **Deutsch oder Englisch** | Steht Home Assistant auf Deutsch, ist der Editor deutsch. Bei jeder anderen Sprache spricht er Englisch – Schalter, ⓘ-Hilfen, Hinweise, „Was ist neu“ und Credits. |
| 👁️ **Editor mit Live-Vorschau** | Effekte als Kacheln zum Antippen, aufklappbare Bereiche, Schiebeschalter und Suchfelder wie in Home Assistant. Oben eine Vorschau mit Knopf „▶ Jetzt vorbeifliegen lassen“ – so musst du nicht minutenlang auf Hexe, Zug oder Hund warten. |
| 🌗 **Hell & Dunkel** | Die Karte erkennt das Theme selbst, auch wenn es nur auf einer einzelnen Dashboard-Seite gesetzt ist. |
| 🔋 **Akku-schonend** | Fast alles läuft über CSS (Grafikkarte). Ist der Tab im Hintergrund, pausieren die Animationen. |
| 🎯 **Immer obendrauf** | Die Effekte liegen in einer eigenen Ebene über allem – auch über anderen Karten mit eigenen Animationen. |

</details>

---

## 📦 Installation

1. **HACS** öffnen (ab Home Assistant 2026.11: **Einstellungen → Marketplace**) und nach **Ambient Overlay Card** suchen. Oder oben einfach auf „In HACS öffnen“ tippen.
2. **Herunterladen**.
3. Dashboard neu laden (`Strg` + `F5`).
4. Dashboard → **Bearbeiten → Karte hinzufügen → Ambient Overlay Card**. 🎉

```yaml
type: custom:ambient-overlay-card
effects:
  - event: weather_auto
    weather_entity: weather.home
  - event: owl_birdhouse
```

> 💡 Sieht nach einem Update alles aus wie vorher? Das ist fast immer der Browser-Zwischenspeicher. In der App einmal nach unten ziehen oder im Browser `Strg` + `Shift` + `R`.

<details><summary>Plan B: Taucht die Ambient Overlay Card bei dir noch nicht auf? (als benutzerdefiniertes Repository)</summary>

In HACS oben rechts **⋮ → Benutzerdefinierte Repositories** öffnen, `https://github.com/misterm2310/ambient-overlay-card` eintragen, Typ **Dashboard** (früher „Lovelace“), **Hinzufügen**. Danach weiter mit Schritt 1.
</details>

> 🧪 **Beta-Versionen testen:** Neue offizielle Versionen kommen immer **sonntags**. In HACS (ab Home Assistant 2026.11: Marketplace) bei der Karte die Option **„Beta-Versionen anzeigen“** einschalten. Dann bietet HACS dir auch Vorabversionen an (z. B. `1.0.10-beta.1`). Wer sie nicht einschaltet, bekommt nur fertige Versionen.

<details><summary>Ohne HACS (von Hand)</summary>

1. `ambient-overlay-card.js` aus dem aktuellen [Release](https://github.com/misterm2310/ambient-overlay-card/releases) herunterladen.
2. Nach `/config/www/ambient-overlay-card.js` kopieren.
3. **Einstellungen → Dashboards → ⋮ → Ressourcen → Ressource hinzufügen**: URL `/local/ambient-overlay-card.js`, Typ **JavaScript-Modul**.
4. Dashboard neu laden.
</details>

<details><summary>🔄 Umstieg von der alten „Weather & Event Overlay Card“</summary>

Die Karte hieß früher **Weather & Event Overlay Card** (`weather-event-overlay-card`). Drei Dinge anpassen:

1. **Ressource:** Alte URL (`/local/weather-event-overlay-card.js`) entfernen, neue hinzufügen (`/local/ambient-overlay-card.js`). Bei HACS das alte Repository entfernen und das neue hinzufügen.
2. **Karten:** `type: custom:weather-event-overlay-card` ändern in `type: custom:ambient-overlay-card`.
3. **Neu laden:** `Strg` + `Shift` + `R`.

Alle anderen Optionen (`event`, `count_preset`, `person_entities` …) bleiben gleich.

**Zusammengelegte Effekte** – die alten `event`-Werte gehen nicht mehr:

| Alt | Neu |
|---|---|
| `owl`, `birdhouse` | `owl_birdhouse` (wechselt selbst nach Sonnenstand) |
| `shooting_stars`, `wishstar`, `comet` | `night_sky` (Teile einzeln abwählbar) |
| `balloons`, `lights` | `birthday` (Teile einzeln abwählbar) |
| `rain`, `snow`, `hail`, `lightning`, `fog`, `storm`, `clouds` | `weather_auto` – laufen nur noch über die Wetter-Automatik |
| `gnome_door` | ersatzlos entfernt |
</details>

---

## 👆 So wird's eingerichtet

<details><summary>Editor Schritt für Schritt: Vorschau, Effekt, Aussehen, Einstellungen – <i>aufklappen</i></summary>

Karte hinzufügen → **Ambient Overlay Card** → im Editor. Eine neue Karte startet mit **einem** Effekt. Willst du mehrere, tipp unten auf **„🔀 In Liste umwandeln“** (siehe „Alles in einer Karte“ gleich darunter).

1. **▶ Vorschau:** Oben siehst du den Effekt live. Kommt eine Figur nur selten vorbei (Hexe, Zug, Hund, Weihnachtsmann …), schick sie mit **„▶ Jetzt vorbeifliegen lassen“** sofort los.
2. **✨ Effekt:** Kachel antippen – danach klappt die Auswahl von selbst zu. Antippen der Zeile öffnet sie wieder. Die reinen Wetter-Effekte stehen bewusst nicht einzeln da, die macht die **🌦️ Wetter**-Automatik.
3. **🧩 Was soll gezeigt werden?** (bei Geburtstag, Nachthimmel, Jahreszeiten und Feiertage): jedes Teil mit eigenem Schiebeschalter. Beim Geburtstag steht hier auch der Text für die Wimpelkette und ein Zahlenfeld für die Höhe des Schriftzugs (in Pixeln). Bei den Feiertagen kommen darunter die Teile von Halloween. Ist heute kein Feiertag, zeigt die Vorschau den nächsten.
4. **🎨 Aussehen:** Anzahl (Wenig/Mittel/Viel), Deckkraft (Zart/Dezent/Kräftig). Die Farbe stellt sich immer automatisch passend zu Hell/Dunkel ein.
5. **⚙️ Einstellungen** – je nach Effekt:
   * **🌦️ Wetter:** deine `weather.*`-Entity (ohne sie zeigt der Bereich rot „Wetter fehlt!“). Dazu Schiebeschalter für Frost-Ränder, Regenstärke, Wind, 🫧 Spritzer am Boden, 🌫️ Morgentau, ☃️ Schneedecke und Regen-Vorbote.
   * **🐕 Labrador:** optional die Wetter-Entity fürs Schütteln bei Regen.
   * **🚂 Dampflok:** „Welcher Zug?“ (abwechselnd, nur Dampflok, nur Schnellzug), Weihnachts-, Abendessen- und Halloween-Schalter, Personen zum Antippen, Gäste-Sensor oder fester Gäste-Text und der 🗑️ Müll-Kalender. Sind mehrere Schalter an, gilt: Weihnachten vor Abendessen vor Halloween.
   * **🍂 Jahreszeiten:** der Jahreszeiten-Sensor (Integration „Season“, meldet `spring`/`summer`/`autumn`/`winter`). Ohne ihn zeigt der Bereich rot „Sensor fehlt!“ und der Effekt bleibt leer.
   * **🎉 Feiertage:** der Weihnachts-Schalter (ohne ihn kommt der Weihnachtsmann nicht) und der Halloween-Schalter (Halloween auch außerhalb vom 29.–31.10.).
   * **🎃 Halloween-Schalter** gibt's außerdem bei Dampflok, Labrador, Eule & Vogelhäuschen und der Wetter-Automatik (für den Mond). Ohne Schalter kommt der Halloween-Look nur am 31. Oktober. Gefunden werden `input_boolean.`, `binary_sensor.` und `switch.`.
6. **🕒 Wann anzeigen?** Wann der Effekt zu sehen ist (leer = immer) – Bausteine siehe unten.
7. **💙 Über die Karte:** Version, Links und Spenden-Knopf.

Neben vielen Einstellungen steht ein kleines **ⓘ** – antippen, dann kommt eine kurze Erklärung. Rechts in jeder Zeile siehst du eine Zusammenfassung, auch wenn der Bereich zugeklappt ist.

Gut zu wissen:
* Bei **Hund, Dampflok, Vogelhäuschen und Komet** heißt „Anzahl“ nicht *wie viele*, sondern *wie oft* etwas vorbeikommt.
* Bei **Jahreszeiten und Feiertagen** kommt es aufs Teil an: Laub, Laternenumzug, Osterhase, Weihnachtsmann, Hexe und Gespenst = *wie oft*; Blüten, Bienen, Funkelsterne im Winter, Kürbisse, Fledermäuse, Raketen, Herzen, Eier und Sterne = *wie viele*.
* Bei **Wolken und Geburtstag** ist „Anzahl“ eine ganz normale Menge.
* Die **Spinne** gibt es nur einmal, da gibt's keinen Anzahl-Regler.
* **Farbe:** gibt es seit 1.0.21 nicht mehr zum Einstellen. Nachthimmel, Spinnennetz und Wetter-Effekte passen sich automatisch an Hell/Dunkel an, alle anderen Effekte haben feste Farben. Steht in deinem YAML noch `color:` oder `color_mode:`, ist das kein Problem: die Karte ignoriert es, und beim nächsten Speichern im Editor verschwindet es von selbst.

</details>

<details><summary><b>🧺 Alles in einer Karte (Liste) mit „Wann anzeigen?“</b></summary>

Statt für jeden Effekt eine eigene Karte mit Sichtbarkeits-Regeln anzulegen, packst du **alle Effekte in eine einzige Karte**. Bei einer Einzel-Karte unten auf **„🔀 In Liste umwandeln“** tippen – dein Effekt bleibt mit allen Einstellungen drin.

* **✨ Meine Effekte:** jede Zeile ist ein Effekt mit **grünem Punkt** (läuft gerade) oder **grauem Punkt** samt Grund („wartet – Sonne ist noch oben“). Mit dem Schalter machst du ihn aus, ohne ihn zu löschen. Antippen klappt ihn auf: dort stecken dieselben Bereiche wie bei der Einzel-Karte, dazu kopieren und entfernen (mit Sicherheitsfrage). **Reihenfolge ändern:** am Anfasser **⠿** vorne in der Zeile ziehen (Finger oder Maus, am Rand scrollt die Liste mit). Am PC geht auch: ⠿ anklicken, dann Pfeiltasten ↑ ↓.
* **🕒 Wann anzeigen?** – pro Effekt. Leer = immer. Fertige Bausteine zum Antippen: *Nur nachts, Nur tagsüber, Zeitraum im Jahr (z. B. 17.10.–2.11., jedes Jahr), Uhrzeit von–bis (auch nur an bestimmten Wochentagen), Schalter ist an, Person ist zuhause, Wetter ist …* und *Eigene Bedingung* für jede beliebige Entität.
* **Gruppen:** Mehrere Bedingungen untereinander müssen **alle** stimmen. Für „eins davon reicht“ gibt es die blaue **ODER**-Gruppe, die grüne **UND**-Gruppe für „alles davon“. Gruppen lassen sich ineinander stecken; Antippen von ODER/UND schaltet um.
* **🔒 Gilt für alle Effekte:** Bedingungen, die für die ganze Karte gelten – z. B. „nur wenn der Fernseher an ist“. Stimmt hier etwas nicht, ist gar nichts zu sehen.
* **Vorschau:** zeigt alles, was gerade läuft („5 von 11 laufen gerade“) – oder nur den Effekt, den du aufgeklappt hast, auch wenn der gerade wartet.
* **Zustand wählen:** Bei „Eigene Bedingung“ und „Wetter ist …“ kommt das Auswahlfeld von Home Assistant mit allen Zuständen des Geräts (mehrere = eins davon reicht). Lädt HA es nicht, gibt es die Zustände als Knöpfe zum Antippen.
* Fehlt eine Entität (umbenannt, gelöscht), pausiert nur dieser Effekt und zeigt rot **„⚠️ … nicht gefunden“**. Der Rest läuft weiter.

Die Bedingungen haben dasselbe Format wie die Sichtbarkeit in Home Assistant (`state`, `numeric_state`, `time`, `screen`, `user`, `and`, `or`) – du kannst also deine alten Sichtbarkeits-Regeln 1:1 reinkopieren. Neu dazu kommt `period` für einen Zeitraum im Jahr.

```yaml
type: custom:ambient-overlay-card
conditions:                      # 🔒 gilt für alle Effekte
  - condition: state
    entity: input_boolean.deko_effekte
    state: "on"
effects:
  - event: weather_auto
    weather_entity: weather.home
  - event: holidays
    conditions:                  # 🕒 Wann anzeigen?
      - condition: state         # nur nachts
        entity: sun.sun
        state: below_horizon
  - event: train
    person_entities: person.anna, person.ben
    conditions:
      - condition: or            # eins davon reicht
        conditions:
          - condition: state
            entity: sun.sun
            state: above_horizon
          - condition: time
            after: "12:00:00"
            before: "20:00:00"
  - event: dog
    enabled: false               # vorübergehend aus
```

**Und meine alten Karten?** Laufen genau wie vorher weiter – nichts musst du ändern. Auch die Einzel-Karte hat jetzt „🕒 Wann anzeigen?“.

</details>

<details><summary><b>🚃 Reihenfolge der Waggons</b></summary>

Von vorn nach hinten: **Lok** → die **vier festen Waggons** → die **Personen** (in der Reihenfolge, wie du sie angehakt hast) → die **Gäste** (wie die Namen im Sensor stehen) → ganz hinten der **Schlusswagen** mit den blinkenden Lampen.

</details>

<details><summary><b>🌦️ Was die Wetter-Automatik zeigt</b></summary>

| Wetter in Home Assistant | Effekt |
|---|---|
| `rainy`, `pouring` | 🌧️ Regen |
| `snowy` | ❄️ Schnee (mit wachsender Schneedecke) |
| `snowy-rainy` | ❄️ Schnee **+** 🌧️ Regen |
| `hail` | 🧊 Hagel |
| `lightning` | ⚡ Blitz |
| `lightning-rainy` | ⚡ Blitz **+** 🌧️ Regen |
| `fog` | 🌫️ Nebel |
| `windy`, `windy-variant` | 💨 Sturm |
| `cloudy`, `partlycloudy` | 🌤️ Wolken-Drift |
| `clear-night` | ✨ Sternenhimmel |
| `sunny` | ☀️ Sonne (nur tagsüber) |
| alles andere | aus |

**Dazu immer:** Ist die Sonne untergegangen (`sun.sun` = `below_horizon`), kommt der 🌙 Mond dazu – egal welches Wetter. Die Sonne verschwindet dann, auch wenn die Wetter-Entity noch „sunny“ meldet (beide sitzen am selben Platz).

**Und bei Frost:** Unter 0 °C vereisen die 🥶 Bildschirmränder – egal welches Wetter. Je kälter, desto breiter das Eis (4 Stufen: bis -3 °C, bis -6 °C, bis -10 °C, darunter volle Stärke). Die Temperatur kommt aus dem Wetter-Sensor oder aus einem eigenen `temperature_entity` (z. B. deiner Wetterstation). Abschalten: `frost_edges: false` oder im Editor unter ⚙️ Einstellungen.

Anzahl und Deckkraft gelten bei der Automatik für **alle** Wetter-Effekte gemeinsam. Tiere und Deko laufen nicht über die Automatik – nimm sie einfach als weiteren Effekt in die Liste.

</details>

---

## 🧩 Die Effekte

| `event` | Was passiert |
|---|---|
| `off` | Kein Effekt (Standard) |
| `weather_auto` | 🌦️ Automatisch nach echtem Wetter (siehe oben) |
| `night_sky` | 🌠 Sternschnuppen, Wunschstern und Komet |
| `owl_birdhouse` | 🦉🐦 Tags Vogelhäuschen, nachts Eule |
| `birthday` | 🎂 Ballons, Konfetti, Wimpelkette mit Text, Lichterkette |
| `seasons` | 🍂 Jahreszeiten: Blüten, Bienen, Laub, Eiszapfen – wechselt von selbst |
| `holidays` | 🎉 Feiertage: Halloween, Martini, Adventskranz, Nikolaus, Weihnachtsmann, Silvester, Valentinstag, Ostern |
| `train` | 🚂 Dampflok mit Waggons, Familie, Gästen und Schlusswagen |
| `dog` | 🐕 Goldener Labrador (optional Schütteln bei Regen) |
| `spider` | 🕷️ Spinne im Netz mit roten Augen |

> **⚠️ Umstieg ab Version 1.0.19:** `leaves`, `bee`, `halloween` und `santa` gibt es nicht mehr als eigene Effekte. Steht so ein Effekt noch in deiner Karte, bleibt er leer. Laub und Bienen stecken jetzt in **🍂 Jahreszeiten** (`seasons`), Halloween und Weihnachtsmann in **🎉 Feiertage** (`holidays`). Im Editor einfach die neue Kachel antippen – deine Halloween-Teile (`halloween_bats` usw.) und dein Weihnachts-Schalter (`santa_sensor`) gelten weiter.

<details><summary>📋 YAML-Beispiele</summary>

**Dampflok mit Familie, Gästen und Festtags-Schaltern**
```yaml
type: custom:ambient-overlay-card
event: train
count_preset: medium
opacity_preset: high
santa_sensor: input_boolean.weihnachtszeit
dinner_sensor: input_boolean.schalter_abendessen
person_entities: person.anna, person.ben
custom_wagon_entity: input_text.gaeste
```

**Dampflok mit festen Gäste-Waggons (ohne Sensor)**
```yaml
type: custom:ambient-overlay-card
event: train
custom_wagon_text: Oma, Opa
```

**Labrador, der sich bei Regen schüttelt**
```yaml
type: custom:ambient-overlay-card
event: dog
opacity_preset: high
weather_entity: weather.home
```

**Eule & Vogelhäuschen** (`count_preset` = wie oft ein Vogel vorbeifliegt)
```yaml
type: custom:ambient-overlay-card
event: owl_birdhouse
opacity_preset: high
santa_sensor: input_boolean.weihnachtszeit   # optional: 🎄 Weihnachts-Look
```

**Geburtstag mit eigenem Text**
```yaml
type: custom:ambient-overlay-card
event: birthday
birthday_text: "Happy Birthday, Max!"
birthday_text_top: 120   # Schriftzug etwas weiter unten
opacity_preset: high
```

**Feiertage – mit Weihnachts-Schalter, Halloween ohne Fledermäuse, ohne Valentinstag**
```yaml
type: custom:ambient-overlay-card
event: holidays
opacity_preset: high
santa_sensor: input_boolean.weihnachtszeit
halloween_bats: false
holiday_valentin: false
```

**Jahreszeiten mit dem Season-Sensor, aber ohne Sommer-Bienen**
```yaml
type: custom:ambient-overlay-card
event: seasons
season_entity: sensor.season
season_summer: false
```

**Halloween-Zug schon ab Mitte Oktober (per Schalter)**
```yaml
type: custom:ambient-overlay-card
event: train
halloween_sensor: input_boolean.halloween
```

**Nachthimmel – nur der Komet**
```yaml
type: custom:ambient-overlay-card
event: night_sky
count_preset: low
opacity_preset: high
night_shooting_stars: false
night_wishstar: false
night_comet: true
```

**Spinne**
```yaml
type: custom:ambient-overlay-card
event: spider
```

**Herbstlaub mit eigenen Farben** (nur per YAML)
```yaml
type: custom:ambient-overlay-card
event: seasons
leaf_colors:
  - "#c9a227"
  - "#a83232"
  - "#d9812c"
```
</details>

---

## 🎛️ Karten-Optionen

<details><summary>Alles geht im Editor – das hier ist für YAML-Fans – <i>aufklappen</i></summary>

| Option | Standard | Was macht das? |
|---|---|---|
| `event` | `off` | Welcher Effekt läuft (siehe Tabelle oben) |
| `count_preset` | `medium` | `low`, `medium` oder `high` – wie viele bzw. wie oft |
| `opacity_preset` | `medium` | `low`, `medium` oder `high` – wie kräftig. Bei `high` wird jeder Effekt spürbar kräftiger |
| `weather_entity` | – | `weather.*`-Entity für die Automatik, beim Hund fürs Schütteln |
| `frost_edges` | `true` | Wetter-Automatik: 🥶 Frost-Ränder unter 0 °C an/aus |
| `temperature_entity` | – | Wetter-Automatik: eigener Temperatur-Sensor für den Frost (°C oder °F). Leer = Temperatur aus `weather_entity` |
| `rain_intensity` | `true` | Wetter-Automatik: 🌧️ echte Regenstärke (Niesel/Regen/Starkregen) an/aus |
| `wind_effects` | `true` | Wetter-Automatik: 🌬️ Regen, Schnee und Hagel fallen je nach Wind schräg |
| `rain_entity` | – | Wetter-Automatik: ☔ eigener Regen-Sensor (`binary_sensor`/`input_boolean` an/aus oder `sensor` in mm/h). Fehlt er oder ist er nicht verfügbar, entscheidet `weather_entity` |
| `rain_hint` | `true` | Wetter-Automatik: 💧 Regen-Vorbote (braucht stündliche Vorhersage) |
| `rain_puddles` | `true` | Wetter-Automatik: 🫧 Spritzer am Boden bei Regen |
| `dew` | `true` | Wetter-Automatik: 🌫️ Morgentau (morgens, ab 85 % Luftfeuchtigkeit) |
| `moon` | `true` | Wetter-Automatik: 🌙 Mond nachts oben rechts an/aus |
| `sun` | `true` | Wetter-Automatik: ☀️ Sonne tagsüber bei „sonnig“ an/aus (Morgentau, Frost usw. laufen weiter) |
| `snow_accumulation` | `true` | ☃️ Schneedecke unten beim Schneien an/aus (Wetter-Automatik und Effekt `snow`) |
| `lightning_entity` | – | Wetter-Automatik: ⚡ Sensor „Lightning distance“ der Integration Blitzortung. Gesetzt = Blitz nur bei nahem Gewitter. Nicht verfügbar = `weather_entity` entscheidet |
| `lightning_km` | `15` | Wie nah ein Blitz sein muss (km) |
| `birthday_text` | `Happy Birthday!` | Text auf der Wimpelkette (wird gegen Schadcode abgesichert) |
| `birthday_text_top` | `26` | Höhe des Schriftzugs: Abstand vom oberen Rand in Pixeln (0–600). Die Wimpelkette bleibt oben |
| `birthday_balloons` / `birthday_confetti` / `birthday_banner` / `birthday_lights` | `true` | Teile des Geburtstags-Modus einzeln an/aus |
| `night_shooting_stars` / `night_wishstar` / `night_comet` | `true` | Teile des Nachthimmels einzeln an/aus |
| `season_entity` | – | Jahreszeiten: Sensor der Integration „Season“ (`spring`/`summer`/`autumn`/`winter`). Pflicht – ohne Sensor bleibt der Effekt leer |
| `season_spring` / `season_summer` / `season_autumn` / `season_winter` | `true` | Jahreszeiten einzeln an/aus |
| `holiday_halloween` / `holiday_martini` / `holiday_advent` / `holiday_nikolaus` / `holiday_christmas` / `holiday_silvester` / `holiday_valentin` / `holiday_easter` | `true` | Feiertage einzeln an/aus |
| `holiday_size` | `medium` | 📏 Größe der Feiertags-Symbole unten (Adventskranz, Nikolaus-Stiefel, Kürbisse, Ostereier, Osterhase): `small` (klein), `medium` (wie bisher), `large` (groß). Im Editor unter 🎨 Aussehen |
| `holiday_corner` | `bottom_right` | 📐 Ecke für den Adventskranz: `bottom_right` (wie bisher), `bottom_left`, `top_left`, `top_right`. Die Nikolaus-Stiefel bleiben immer unten links und rechts (steht der Kranz unten, rückt der Stiefel auf seiner Seite daneben). `top_right` geht nur ohne Wetter-Automatik oder wenn dort Sonne und Mond beide aus sind, `top_left` nur ohne Eule & Vogelhaus, sonst gilt unten rechts. Im Editor unter 🎨 Aussehen |
| `santa_sensor` | – | Schalter (`input_boolean`/`binary_sensor`/`switch`): an = Weihnachts-Ladung im Zug, bei den Feiertagen fliegt der Weihnachtsmann, bei Eule & Vogelhäuschen der Weihnachts-Look |
| `dinner_sensor` | – | Schalter: an = Abendessen-Ladung im Zug (Weihnachten hat Vorrang) |
| `crossing` | `on` | Zug: 🚦 Bahnübergang mitten im Bild (`off` = aus) |
| `train_countdown` | `on` | Zug: 🎄 Countdown-Waggon bis Heiligabend (kleines Schild nur mit der Zahl der Tage, rot-blau blinkende Lichterkette rundherum), solange `santa_sensor` an ist (nur in den 60 Tagen davor, am 24.12. goldener Stern, ab 25.12. weg; nur Dampflok; `off` = aus) |
| `ice_text` | – | Zug: eigener Schriftzug mitten auf dem Schnellzug (höchstens 14 Zeichen, „ICM“ steht immer vorne und hinten) |
| `train_style` | `mix` | Zug: `mix` = Dampflok und Schnellzug abwechselnd (auch an Mülltagen), `steam` = nur Dampflok, `ice` = nur Schnellzug |
| `garbage_entity` | – | Zug: 🗑️ Abfall-Kalender (oder an/aus-Schalter, oder Sensor mit Tagen bis zur Abholung) – Müll-Waggon vom Vortag 12 Uhr bis Abholtag 12 Uhr, je Müllart ein Waggon |
| `halloween_pumpkins` / `halloween_ghost` / `halloween_witch` / `halloween_webs` / `halloween_bats` | `true` | Feiertage: Teile von Halloween einzeln an/aus |
| `halloween_sensor` | – | Schalter: an = Halloween-Look bei Zug, Hund, Eule und Mond (sonst nur am 31. Oktober), bei den Feiertagen: Halloween auch außerhalb vom 29.–31.10. |
| `person_entities` | – | `person.`-Entities mit Komma – wer zuhause ist, fährt mit (im Editor zum Antippen) |
| `custom_wagon_entity` | – | Sensor mit Namen und Komma, z. B. `input_text.gaeste` – pro Name ein Waggon. Leer, `unknown` oder `unavailable` = keine Gäste-Waggons. Hat Vorrang vor dem festen Text |
| `custom_wagon_text` | – | fester Text für Gäste-Waggons, z. B. `Oma, Opa` |
| `leaf_colors` | `["#c9a227", "#a83232", "#d9812c"]` | drei Hex-Farben fürs Laub (nur YAML) |
| `leaf_shape` | eingebaute Form | eigene Blattform als SVG-Pfad (nur YAML, wird sicherheitsgeprüft) |
| `conditions` | – | 🕒 Wann anzeigen? Liste von Bedingungen (Format wie die HA-Sichtbarkeit, plus `period` mit `from`/`to` als `"MM-TT"`). In der Liste: oben = gilt für alle, im Effekt = nur für diesen |
| `effects` | – | macht aus der Karte eine Liste: jeder Eintrag hat dieselben Optionen wie oben, dazu `conditions` und `enabled: false` zum Ausschalten |

</details>

---

## ❓ Häufige Fragen

**Kann ich den Halloween-Look am 31. Oktober abschalten?** Im Moment nicht – an dem Tag kommt er automatisch. Die Halloween-Deko mit Kürbissen, Hexe & Co. kommt dagegen nur mit **🎉 Feiertage** – dort kannst du Halloween auch ganz abschalten.

**Woher kommt der Jahreszeiten-Sensor?** Aus der Home-Assistant-Integration **„Season“** (Einstellungen → Geräte & Dienste → Integration hinzufügen → „Season“). Wähle „meteorologisch“ (Jahreszeit wechselt am 1. März, 1. Juni …) oder „astronomisch“ (am 20./21.). Ohne Sensor zeigt der Effekt nichts.

**Kann ich mehrere Effekte gleichzeitig haben?** Ja – am einfachsten mit **„Alles in einer Karte“** (siehe oben). Mehrere Einzel-Karten gehen aber weiterhin.

**Wie blende ich alle Effekte auf einmal aus?** In der Liste über **🔒 Gilt für alle Effekte**, z. B. mit einem `input_boolean`. Die normale **Sichtbarkeit** der Karte in Home Assistant klappt auch.

**🔄 Was ist der blaue Balken „Neue Version ist da“?** Die Karte schaut ab und zu (2 Minuten nach dem Laden, danach höchstens alle 6 Stunden) bei deinem Home Assistant nach, ob dort inzwischen eine neuere Version liegt – z. B. nach einem Update über HACS. Dann erscheint unten ein Balken: **„Neu laden“** antippen, fertig. Ein Neustart von Home Assistant ist nicht nötig. Mit **✕** blendest du ihn für diese Version aus. Die Karte fragt dabei nur deinen eigenen Home Assistant, nicht das Internet.

**Belastet das mein Tablet?** Kaum. Fast alles läuft über CSS, und bei Tabs im Hintergrund pausiert alles. Auf sehr schwachen Geräten bei `count_preset` einfach `low` nehmen.

**Ist das sicher?** Der Geburtstags-Text und eigene Blattformen werden geprüft, bevor sie angezeigt werden. Die Karte schickt nichts ins Internet.

**⏳ Wann kommt die nächste Beta?** Ehrlich gesagt: Ich baue die Integrationen mit Hilfe von Claude (KI). Wie schnell neue Betas kommen, hängt davon ab, wie viel Claude-Kontingent (Tokens) gerade frei ist. Ist es aufgebraucht, muss ich warten, bis es wieder aufgefüllt ist – keine Tokens, keine Betas. 😅 Danke für eure Geduld und euer Verständnis! 🙏

---

## 💙 Gefällt dir die Karte?

Sie ist und bleibt **kostenlos**. Wenn du magst, kannst du mir ganz freiwillig eine kleine Spende per PayPal schicken: [paypal.me/MarcoStrickmann](https://paypal.me/MarcoStrickmann). Den Link gibt es auch im Karten-Editor unter 💙 Über die Karte. Danke! 🙏

⭐ **Gib uns einen Stern!** Oben rechts auf dieser GitHub-Seite auf **☆ Star** tippen (GitHub-Konto nötig). So sehe ich, wie viele die Karte mögen. Den Knopf „⭐ Gefällt dir die Karte? Gib uns einen Stern“ gibt es auch im Karten-Editor unter 💙 Über die Karte. Die Karte zählt dabei nichts und schickt nichts ins Internet.

[![GitHub Sterne](https://img.shields.io/github/stars/misterm2310/ambient-overlay-card?style=flat&logo=github&label=Sterne)](https://github.com/misterm2310/ambient-overlay-card/stargazers) [![PayPal](https://img.shields.io/badge/PayPal-Spenden-0070BA?logo=paypal&logoColor=white)](https://paypal.me/MarcoStrickmann)

---

## 💡 Ideen, Wünsche und Fehler

- **Idee oder Wunsch?** Schreib sie bei den [Diskussionen](https://github.com/misterm2310/ambient-overlay-card/discussions). Dort kann jeder mit 👍 zustimmen und mitreden.
- **Etwas funktioniert nicht?** Mach ein [Issue](https://github.com/misterm2310/ambient-overlay-card/issues) auf. Hilfreich: deine Version, welcher Effekt, welches Gerät, was du getan hast und was passiert ist.

---

Lizenz: [MIT](LICENSE) – frei verwenden, verändern und weitergeben, auch kommerziell. Nur der Lizenztext mit Urheberrechtshinweis muss dabei bleiben.
