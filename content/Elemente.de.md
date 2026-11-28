# Grundelemente mit Bildern aufbauen

Beginne beim Ergebnis: Die **Live-Ansicht** zeigt die vollständige Konsole mit
Navigation und F1 bis F8, ohne Editorleisten. Darunter folgt dieselbe Übungsseite
in der **Entwurfsansicht** mit den Eigenschaften zum Nachbauen. Die Werte sind
lokale Kursdaten, keine PLC-Rückmeldungen. Zum Vergrößern das Bild öffnen.
Änderungen immer in der eigenen Kurskopie speichern und nach dem Wiederöffnen
kontrollieren. Dieses Kapitel erklärt die **17 Grundelemente**. Zusammen mit
[Trend / XY](#/trend-1500) und [Sequence sowie Sequence Viewer](#/advanced-visualizers)
sind damit alle **20 Typen der Elementbibliothek** beschrieben. Eine Unit-Taste
ist ein konfigurierter Button; die festen F1–F8 sind eigene Host-Positionen.

**Arbeitsstand der Texte: 1.54.0.** Die Bildunterschriften behalten den tatsächlich
aufgenommenen älteren Softwarestand. Ein Bild belegt die damalige Ansicht;
die Schritte und Grenzen unten beschreiben den aktuellen Quellvertrag. Eine
bestandene praktische Übung wird erst im gesonderten Prüfprotokoll bestätigt.

**Gemeinsamer Bedienweg:** Element links doppelklicken, auf der Fläche
positionieren, am Griff vergrößern und rechts seine Eigenschaften einstellen.
Zusätzliche Eigenschaftengruppen bei Bedarf aufklappen. Eine vorhandene Variable
wird über ihre Auswahl zugeordnet, nicht durch eine neue QML-Programmzeile.
Die Schreibbeispiele unten verwenden ausdrücklich **LOCAL-Werte im RAM**.
Sie benötigen keine PLC-Verbindung und verändern keine Maschinenadresse.

**Vorbereitung für die Wertbeispiele:** Eine eigene editierbare Kursseite und
die registrierte Interfacegruppe **Schulungszentrum / bedienbeispiele** verwenden.
Die Lehrseiten Page4–Page8 enthalten diese Werte bereits. Fehlt die Gruppe,
zuerst im [Interface-Lehrgang](#/interface-editor) gleichnamige LOCAL-Signale
vorbereiten und im Variablenkatalog ihren Typ und Speicherort prüfen. Einen
fehlenden Pfad nicht durch eine vermutete Maschinenadresse ersetzen.

| LOCAL-Signal | Typ / Anfangswert | Verwendung |
| --- | --- | --- |
| `iTaste` | Integer / 0 | Einmal setzen und rechnen |
| `iAuswahl` | Integer / 0 | Auswahl, Bild- und Textindex |
| `iOptionA`, `iOptionB` | Integer / 200 bzw. 0 | Checkbox-Zahlenpaare |
| `iSchieber` | Integer / 35 | Regler, Balken und Zweitschreiber |
| `rAnteil` | REAL / 0,25 | Dezimaleingabe und Zahlenanzeige |
| `bTaste`, `bOption` | BOOL / false | Tastenanforderung und Auswahl |

Bei **Variable / Signal → …** immer den Eintrag auswählen; der Editor übernimmt
den vollständigen Pfad. Für eine Zahl einen numerischen Typ, für eine Freigabe
BOOL verwenden. Zahlen wie `100`, BOOL `true` und der Text `"100"` sind verschiedene
Werte. Ein zweites Bedienelement an derselben LOCAL-Quelle dient als unabhängiger
Geber. Die [Button-Anleitung](#/button) erklärt dafür `variable / set`.

Für alle folgenden Elemente gelten die [gemeinsamen Eigenschaften und Prüfungen](#/elements/gemeinsame-eigenschaften-und-prufungen).
Die jeweilige Typbeschreibung ergänzt sämtliche dort nicht behandelten Fachfelder.

## Text und Wert

### Live Ansicht

![Text und Wert in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-text.png)

### Entwurfsansicht

![Text Element im Editor mit Beschriftung, Geometrie und Schriftgröße](images/design-element-text.png)

**Voraussetzung:** Eine eigene Kursseite und die lesbare LOCAL-REAL-Quelle `rAnteil`; für den Rücklesetest ein zweiter Eingabegeber an derselben Quelle.

**Zweck und Datenrichtung:** Eine Überschrift erklärt die Maske; ein gebundener
Text ergänzt den tatsächlich gelesenen Wert. Das Anzeigen formatiert Zahlen,
schreibt sie aber nicht zurück. Eine ausdrücklich eingetragene Python-Funktion
kann den Text zusätzlich anklickbar machen; für diese Anzeigeübung bleiben
**Python-Funktion** und **Automatischer Trigger** leer.

**Erwartetes Ergebnis:** Die Beschriftung bleibt erhalten, und eine Änderung von `rAnteil` erscheint als passend formatierte Zahl, ohne den Quellwert zu runden oder zurückzuschreiben.

**LOCAL nachbauen:**

1. **Text / Wert** einfügen. **Anzeigetext** auf `Beladestation 1` setzen.
   Breite 320, Höhe 70 und Schriftgröße 24 wählen; einen zweizeiligen Text testen.
2. Zunächst **Variable / Signal** leer lassen: Es erscheint nur die Beschriftung.
3. Dann `rAnteil` zuordnen und den Text in `Anteil` ändern. Mit dem Anfangswert
   0,25 erscheint die Beschriftung mit dem gelesenen Zahlenwert.
4. Unter **Weitere: Umrechnung und Zahlenanzeige** **Nachkommastellen** 3,
   **Nachlaufende Nullen** true und **Dezimaltrennzeichen** `,` (Komma) wählen:
   erwartet wird `0,250`. Die Variable bleibt 0,25.
5. Über ein zweites LOCAL-Eingabefeld 0,5 setzen: Die Anzeige folgt auf `0,500`.
   **Horizontale Ausrichtung** left/center/right und **Vertikale Ausrichtung**
   top/center/bottom vergleichen; anschließend Schrift, Farbe und TextDB prüfen.

**Weitere Fachfelder:** `displayDecimals` steuert die sichtbaren Stellen,
`decimalSeparator` das Zeichen und `showTrailingZeros` das Auffüllen. Nur echte
Zahlen werden formatiert; eine gelesene Zeichenkennung `00123` bleibt Text.
Textschaltliste und Text-/Schriftfarbumschaltung sind in den gemeinsamen Regeln
erklärt; sie ändern weder die Quelle noch deren Zahlenwert.

**Fehler und Grenze:** Ohne passenden Lesepfad entsteht keine Rückmeldung.
Eine Beschriftung `35` ist kein gemessener Wert. Bei Abschneiden zuerst Größe,
Umbruch, Schrift und Ausrichtung prüfen. Eine Ersatz-/Startanzeige bei fehlender
Quelle darf nicht als frischer Maschinenwert ausgelegt werden.

**Speichern und Wiederöffnen:** Beschriftung, TextDB-ID, Datenpfad, Schrifteinstellungen,
Ausrichtung und Zahlenformat vergleichen; die Aktualisierung durch den zweiten
LOCAL-Geber erneut auslösen.

## Bild

### Live Ansicht

![Bild in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-image.png)

### Entwurfsansicht

![Bild Element auf der Layoutfläche und seine Quelle in den Eigenschaften](images/design-element-image.png)

**Voraussetzung:** Eine eigene Kursseite und eine vorhandene projektlokale Bilddatei; das mitgelieferte `System/Icons/sensor.svg` genügt.

**Zweck und Datenrichtung:** Ein Übersichtsbild zeigt den räumlichen Zusammenhang.
`source` wählt die Bilddatei. Das Bild liest diese Datei und schreibt keinen
Prozesswert. Ein möglicher Python-Klickweg ist eine zusätzliche bewusste Aktion;
**Python-Funktion** und **Trigger** bleiben im Beispiel leer.

**Erwartetes Ergebnis:** Das gewählte Sensorbild ist auch nach dem erneuten Öffnen aus der Projektkopie sichtbar; die Datei bleibt unabhängig von der Elementgröße dieselbe.

**LOCAL nachbauen:**

1. **Bild** einfügen und markieren. **Menü → Bearbeiten → Bild / Icon auswählen …**
   öffnen und das mitgelieferte `System/Icons/sensor.svg` wählen.
2. Unter **Bildquelle → Bild / QML-Quelle** den übernommenen `source`-Pfad lesen.
   Breite 180 und Höhe 100 einstellen. Das Seitenverhältnis bleibt erhalten;
   freie Ränder sind bei einer anders proportionierten Fläche normal.
3. Die Datei gegen ein zweites vorhandenes Projektbild austauschen. Eine Kopie
   des eigenen Bilds unter `Module/<Modul>/PAGES/assets/` ablegen und diesen
   Projektpfad wählen, wenn die Übung ein eigenes Bild benötigt.
4. Speichern, Seite schließen und neu öffnen. Anschließend die Kurskopie an
   ihrem vorgesehenen Ablageort öffnen: dieselbe Datei muss erreichbar bleiben.

**Weitere Fachfelder:** Neben `source` gelten Position, Größe, Ebene, Sichtbarkeit,
Rechte und die optionalen gemeinsamen Funktions-/Triggerfelder. Das normale
Bildelement besitzt keine gesonderte Einstellung zum Verzerren oder Zuschneiden.
Ein Wechsel von Bildern nach einem Index gehört zu **ImageList**.

**Fehler und Grenze:** Bei leerer Fläche Pfad, Dateiexistenz und Groß-/Kleinschreibung
prüfen. PNG/JPG/SVG unter Base, Module oder System verwenden; ein nur auf dem
Desktop vorhandenes Bild fehlt auf einem anderen Arbeitsplatz. Das HGM-Bild
aus älteren Aufnahmen muss aus der jeweiligen Projektlieferung gewählt werden,
nicht über einen geratenen alten Installationspfad. Ein Bild ist keine Liveposition.

**Speichern und Wiederöffnen:** `source`, Geometrie, Ebene und Sichtfreigabe
vergleichen. Die [BMK-Bildfolge](#/bmk) ergänzt anschließend Sensorpunkte.

## BMK LED

### Live Ansicht

![BMK LED in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-bmkled.png)

### Entwurfsansicht

![BMK Karte mit Beschreibung und zugehörigem Zielkreis im Editor](images/design-element-bmkled.png)

**Voraussetzung:** Die LOCAL-Quellen `bOption`, `iAuswahl` und `rAnteil` sowie ein unabhängiger Geber; für den räumlichen Bezug ein vorhandenes Bild.

**Zweck und Datenrichtung:** Die BMK bezeichnet das Gerät eindeutig. Die
**Beschreibung** erklärt es; ein unabhängig positionierter Signalpunkt verbindet
es mit der Zeichnung. Der Punkt liest die zugeordnete Quelle. Bei BOOL entsteht
eine LED; eine Zahl ohne Aktivwert erscheint als rechteckiges Wertfeld. Mit
**Aktivwert** wird auch eine Zahlenquelle auf einen Zustand verglichen.

**Erwartetes Ergebnis:** BOOL bzw. exakter Aktivwert steuern die LED; ohne Aktivwert erscheint die Zahlenquelle als Wertpunkt. Die Verbindung bleibt am gesondert gesetzten Zielpunkt.

**LOCAL nachbauen:**

1. **BMK LED** einfügen; unter **Beschriftung** BMK `KURS-BG1` und Beschreibung
   `Übung: Auswahl bestätigt` eintragen. Eine TextDB-ID übersetzt hier die
   Beschreibung; das technische BMK bleibt unverändert.
2. Unter **Signal und LED → Variable / Signal** `bOption` wählen. Die Checkbox
   auf Page6 oder ein zweiter LOCAL-Geber schaltet false/true. Der Signalpunkt
   muss dem gelesenen BOOL folgen; das Verschieben der Karte schaltet nichts.
3. Den Kreis zum Sensorbild ziehen. **Zielpunkt X/Y** bestimmen seine Lage;
   die **Linienfarbe** kann unabhängig von **LED-Aktivfarbe**, **Flächenfarbe**,
   **Rahmenfarbe** und **Textfarbe** eingestellt werden.
4. Für einen Zahlenvergleich `iAuswahl` wählen und **Aktivwert** 100 setzen.
   Einmal 100, dann 73 vorgeben: Nur bei 100 ist die LED aktiv.
5. **Aktivwert** wieder leeren und `rAnteil` wählen. Jetzt erscheint der
   numerische Wertpunkt. Faktor, Komma verschieben und Offset verändern nur
   die angezeigte Zahl: Anzeige = Rohwert × Faktor × 10^Verschiebung + Offset.
   Nachkommastellen, Dezimaltrennzeichen und nachlaufende Nullen kontrollieren.

**Weitere Fachfelder:** `description`, `activeValue`, `activeColor`, `lineColor`,
`targetX`, `targetY`, `factor`, `decimalShift`, `offset`, `displayDecimals`,
`decimalSeparator` und `showTrailingZeros` ergänzen die gemeinsamen Layout-/Schriftfelder.
Die Darstellung der BMK-Karte verwendet eine technische BMK-Zeile und eine
kleinere Beschreibung; nicht jede Schrifteinstellung hat dort dieselbe Wirkung
wie bei einem freien Text. Die BMK-Zeile ist aktuell fest in Consolas/Fett
gestaltet; die Beschreibung verwendet eine kleinere Größe. Der angebotene
Eckenradius wird an dieser Karte derzeit nicht ausgewertet; deren Rundung
ist fest. Diese Felder deshalb nicht als frei wirksame Kartengestaltung lehren.

**Fehler und Grenze:** Eine numerische Quelle ohne Aktivwert ist absichtlich
keine LED. Bei falschem Leuchten Quelle, Typ und Vergleichswert getrennt
prüfen. Ein dunkler Punkt allein unterscheidet keinen Leitungsbruch von einem
gelesenen false; dafür die Datenqualität bzw. Verbindung gesondert prüfen.

**Speichern und Wiederöffnen:** Karte und Zielpunkt getrennt bewegen; nach
erneutem Öffnen müssen beide Positionen, Linie, Beschreibung, Bindung und
Vergleichswert erhalten sein. Die vollständige [BMK-Bildfolge](#/bmk) führt
diesen Bedienweg mit Einzelaufnahmen vor.

## Button

### Live Ansicht

![Button in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-button.png)

### Entwurfsansicht

![Button mit Navigation als Aktion und editierbarer Beschriftung](images/design-element-button.png)

**Voraussetzung:** Eine erreichbare lokale Navigationsseite sowie die freigegebene LOCAL-Integer-Quelle `iTaste` und eine separate Wertanzeige.

**Zweck und Datenrichtung:** Ein Button löst die ausdrücklich projektierte
Aktion aus. **Aktionsart** bestimmt die Wirkung, **Tastenverhalten** den
Auslösezeitpunkt. Beschriftung, Tastendruckfarbe und eine angenommene Aktion
bestätigen noch keinen Maschinenzustand.

**Erwartetes Ergebnis:** Die Navigation öffnet die Hauptansicht; der zweite Button setzt `iTaste` einmal auf 100. Die getrennte Wertanzeige bestätigt die gelesene Zahl.

**LOCAL nachbauen:**

1. **Button** einfügen und **Anzeigetext** `Zur Hauptansicht` setzen.
   **Aktionsart** `navigate`, **Navigationsmodus** `main` wählen.
2. Speichern, **Live (Offline)** öffnen und klicken: Die Ansicht wechselt,
   ohne eine Prozessvariable zu schreiben.
3. Einen zweiten Button `Set 100` mit **Aktionsart** `variable`,
   **Variable / Signal** `iTaste`, **Variablenoperation** `set`,
   **Aktionswert** Zahl `100` und **Tastenverhalten** `command` anlegen.
   **Python-Funktion** für diesen direkten Weg leer lassen.
4. Daneben **Text / Wert** an `iTaste` binden. Ein Klick zeigt 100;
   Loslassen schreibt keinen zweiten Wert und setzt nicht auf 0 zurück.

**Fachfelder und vertiefte Fälle:** Die vollständige [Button-Anleitung](#/button)
behandelt `none`, `variable`, `navigate`, `python`, `unit`, `recipe`, `sequence`,
`dialog`, `message`, `acknowledge`, `reset`, die Werteoperationen set/add/subtract
und command/toggle/momentary/pulse/repeat/radio/longPress. Dort stehen auch
Zielmodul/-seite, Aktionswert, Gruppe, Impuls-/Wiederhol-/Langdruckzeiten,
Bestätigung, Erfolg-/Fehlertexte, Protokoll-Tags und Meldungsklasse. Ein ausgewählter
Aktionsname ersetzt keinen fehlenden Funktions- oder Controllerweg.

| Projektierungsaufgabe | Technische Felder zum Nachschlagen |
| --- | --- |
| Wirkung und Auslösung | `actionType`, `interactionMode`, `function` |
| Variable setzen oder rechnen | `plcVariable`, `variableOperation`, `actionValue` |
| Navigation | `targetMode`, `targetModuleId`, `targetPageId` |
| Gruppe und Zeiten | `group`, `pulseDuration`, `repeatDelay`, `repeatInterval`, `longPressDuration`, `confirmText` |
| Rückmeldung und Protokoll | `successMessage`, `errorMessage`, `messageTags`, `messageSeverity` |

**Gestaltung:** Icon/Bildquelle, horizontale/vertikale Iconposition, Schrift,
Textausrichtung, Rahmenstil/-breite, Radius und Flächen-/Rahmen-/Textfarben
getrennt einstellen. `hoverColor` und `pressedColor` können `auto` bleiben
oder eine konkrete Farbe erhalten. Text- und Farbschaltlisten ersetzen keine
Ausführungsfreigabe.

**Fehler und Speichern:** Bei ausbleibender Wirkung zuerst Aktionsart,
Funktionsname bzw. Ziel, Typ, Rechte und Meldungsjournal prüfen. Kein zweites
Schreibverfahren vorsorglich ergänzen. Nach Wiederöffnen Bindung, Aktion,
Operation, Wert und Zeiten kontrollieren und Navigation sowie Set wiederholen.

## Edit Feld

### Live Ansicht

![Edit Feld in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-edit.png)

### Entwurfsansicht

![Edit Feld mit Übungswert und Eigenschaften für die Eingabe](images/design-element-edit.png)

**Voraussetzung:** Eine beschreibbare LOCAL-REAL-Quelle `rAnteil`, eine zweite Wertanzeige und eine editierbare eigene Seite. Für die Skalierungsübung zusätzlich `iSchieber`.

**Zweck und Datenrichtung:** Das Edit-Feld zeigt einen Eingang und prüft eine
bestätigte Eingabe. Erst der eingerichtete Weg übernimmt den geprüften Wert:
entweder eine ausdrücklich benannte Seitenfunktion oder ein gebundenes Ziel
mit **Eingabe zurückschreiben**. Ohne diesen Vertrag entsteht kein Speicherziel.

**Erwartetes Ergebnis:** 0,55 wird übernommen; die anschließend ungültige Eingabe 1,01 lässt bei reject die Quelle auf 0,55. Warnfarbe und tatsächliche Quelle bleiben unterscheidbar.

**LOCAL nachbauen:**

1. **Edit-Feld** einfügen. Unter **Variable und Eingabe** `rAnteil` zuordnen,
   **Werttyp** `number`, **Eingabe zurückschreiben** true und **Python-Funktion**
   leer einstellen. Eine zweite Wertanzeige an dieselbe Quelle binden.
2. Unter **Weitere: Eingabeformat** **Eingabemodus** `decimal`,
   **Dezimaltrennzeichen** `,` (Komma), **Eingabegenauigkeit** 2 und **Pflichtwert** true setzen.
3. **Weitere: Wertebereich und Prüfung → Wertebereich prüfen** bewusst
   einschalten; **Minimum** 0, **Maximum** 1, **Bereichsreaktion** `reject` wählen.
   Neue Felder können zunächst ohne Bereichsprüfung beginnen; gespeicherte
   Grenzzahlen allein aktivieren sie nicht.
4. In Live `0,55` eingeben und bestätigen: Beide Anzeigen lesen 0,55.
   Danach `1,01`, `0,551`, leeren Text und `abc` versuchen: Die Eingabe wird
   erklärt abgewiesen, die Quelle bleibt 0,55.
5. Bereichsreaktion `clamp` testen: `1,2` wird auf 1 begrenzt. Mit `highlight`
   wird der außerhalb liegende, ansonsten gültige Wert angenommen und markiert.
   Für einen verbindlichen Grenzwert `reject` verwenden; die Warnfarbe ist keine Sperre.

**Sämtliche Prüf- und Formatfelder:**

| Felder | Bedeutung und gezielter Gegenversuch |
| --- | --- |
| `valueType`, `inputMode` | Text oder Zahl; any/text/integer/decimal/regex. `integer` weist 3,5 ab. BOOL-Schalten gehört zur Checkbox. |
| `required`, `minimumLength`, `maximumLength` | Leere bzw. zu kurze/lange Eingaben ablehnen; maximal 20000 Zeichen. |
| `trimInput`, `caseMode` | Äußere Leerzeichen entfernen; unchanged/upper/lower anwenden, bevor geprüft wird. |
| `regularExpression` | Ganzes normalisiertes Eingabefeld muss passen, z. B. `[A-Z]{2}[0-9]{3}`. `AB123` gilt, `ab123` erst mit upper; `AB12` nicht. |
| `rangeCheckEnabled`, `minimum`, `maximum`, `outOfRangeMode` | Anzeigegrenzen ausdrücklich ein-/ausschalten; reject/clamp/highlight sind unterschiedliche Verträge. Typ-/Formatprüfung bleibt bei ausgeschalteter Bereichsprüfung wirksam. |
| `inputDecimals`, `decimalSeparator` | Akzeptierte Eingabestellen und Komma/Punkt; auto akzeptiert beide üblichen Schreibweisen. NaN/Infinity sind keine endlichen Zahlen. |
| `factor`, `decimalShift`, `offset` | Anzeige = Rohwert × Faktor × 10^Verschiebung + Offset. Eingaben werden vor Übergabe zurückgerechnet; Faktor 0 ist ungültig. |
| `displayDecimals`, `roundingMode`, `showTrailingZeros` | Nur Ausgabe: Stellenzahl, halfUp/floor/ceiling und Nullen. Weniger sichtbare Stellen kürzen nicht automatisch den gespeicherten Rohwert. |
| `validationMessage`, `highlightColor`, `highlightTextColor` | Verständliche Fehlermeldung und Warnhervorhebung; deren Farbschaltlisten sind optional. |

Die angebotene **Schrittweite** (`step`) macht aus dem Textfeld keinen
Spinnregler: Im aktuellen Textfeld wird sie nicht für einen Auf-/Ab-Schritt
verwendet. Zulässige Eingaben bestimmen die oben genannten Prüfregeln.

**Zweite Übung:** An `iSchieber` Faktor 2 und Offset 10 vorgeben. Rohwert 35
wird als 80 angezeigt; Eingabe 80 ergibt wieder Rohwert 35. Die Anzeigegrenzen
gelten vor der Rückrechnung. Ein gebundenes Integer-Ziel akzeptiert keine
beliebigen gebrochenen Rohwerte; Eingabeprüfung und Zieltyp müssen zusammenpassen.

**Startwert und Fehler:** `value` ist ein Projektierungs-/Startwert. Bei einer
LOCAL-Eingabe kann die Anzeige damit beginnen, ohne die gemeinsame Quelle beim
Öffnen zu überschreiben. Die zweite Wertanzeige zeigt, was tatsächlich in der
Quelle steht. Nach einer bewussten Übernahme folgt das Feld wieder der Quelle.
Bei gesperrter Eingabe Meldungsjournal, fehlendes Ziel, Schreiboption,
Funktionsweg und Rechte prüfen; ein Eingabetext allein ist keine Bestätigung.

**Speichern und Wiederöffnen:** Ziel, Typ, Rückschreiben, Prüf-Schalter, sämtliche
Grenzen und Formate vergleichen. Gültige Eingabe, abgewiesene Eingabe und
Änderung durch den unabhängigen LOCAL-Geber erneut prüfen. Die lokalen RAM-Werte
sind keine zugesagte Datensatzablage über einen Anwendungsneustart.

## Progress Bar

### Live Ansicht

![Progress Bar in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-progress.png)

### Entwurfsansicht

![Fortschrittsanzeige mit Beispielwert und Zahlenbereich](images/design-element-progress.png)

**Voraussetzung:** Die numerische LOCAL-Quelle `iSchieber` und ein eigener Geber an derselben Quelle; am Balken selbst wird nicht geschrieben.

**Zweck und Datenrichtung:** Der Balken ordnet einen numerischen Eingang zwischen
Minimum und Maximum ein. Er zeigt nur an; Ziehen oder Klicken schreibt keinen
Sollwert. Eine volle Anzeige bedeutet nur, dass der angezeigte Wert am oberen
Skalenende liegt; sie ist keine Ablauf- oder Freigabebestätigung.

**Erwartetes Ergebnis:** Die Geberwerte 0, 50 und 100 ergeben einen leeren, halben und vollen Balken; ein Klick auf den Balken verändert die Quelle nicht.

**LOCAL nachbauen:**

1. **Progress-Bar** einfügen. Unter **Messwert und Skala** Minimum 0 und
   Maximum 100 einstellen. Ohne Bindung kann **Startwert** 65 eine statische
   Gestaltungsvorschau liefern.
2. Für die Funktionsprüfung `iSchieber` zuordnen. Daneben einen **Text / Wert**
   und einen LOCAL-Slider an genau dieselbe Quelle binden.
3. Mit dem Geber 0, 50 und 100 einstellen. Erwartet werden leerer, halber und
   voller Balken; die separate Zahl muss jeweils dazu passen. Die Balkenfläche
   selbst nicht als Bediengeber verwenden.
4. Unter **Balken und Hintergrund** **Balkenfarbe** `HDH_GREEN`,
   **Balken-Hintergrund** `HDH_PANEL`, Rahmenfarbe, Rahmenbreite und Eckenradius
   unabhängig ändern. Eine Höhe 50 muss einen 50 Pixel hohen Bereich gestalten,
   nicht nur eine stilabhängige dünne Linie.

**Fachfelder:** `minimum`, `maximum`, `activeColor`, `fillColor`, `borderColor`,
`borderWidth` und `radius` sind die Balkeneinstellungen. Die Skala ist keine
Umrechnung des Rohwerts. Für eine Zahl oder Einheit daneben ein eigenes
Textelement verwenden.

**Fehler und Grenze:** Maximum muss größer als Minimum sein. Fehlender oder
nichtnumerischer Eingang ist kein gültiger Füllstand. Werte außerhalb der Skala
können am Skalenende erscheinen; die Zahl daneben prüfen, statt aus einem
vollen Balken auf genau 100 zu schließen. Die generischen Funktions-/Triggerfelder
erteilen diesem Anzeigeelement keinen normalen Schreibweg.

**Speichern und Wiederöffnen:** Quelle, Skala, volle Elementhöhe, Farben,
Rahmen und Radius vergleichen; anschließend die drei Geberwerte erneut prüfen.
Die fertige LOCAL-Lehrseite ist **Schulungszentrum / Page8 ProgressBar**.

## Slider

### Live Ansicht

![Slider in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-slider.png)

### Entwurfsansicht

![Slider mit lokalem Übungswert und einstellbarer Skala](images/design-element-slider.png)

**Voraussetzung:** Die LOCAL-Integer-Quelle `iSchieber`, optional REAL `rAnteil`, sowie eine getrennte Eingabe oder Wertanzeige für den Rücklesetest.

**Zweck und Datenrichtung:** Ein Slider liest den aktuellen Wert und kann eine
bewusste Änderung übergeben. Das Verschieben des gesamten Elements im Layout
ändert nur die Geometrie. Erst das Bedienen des Reglers in Live benutzt den
eingerichteten Eingabeweg.

**Erwartetes Ergebnis:** Der LOCAL-Wert folgt der Reglerbewegung; eine Änderung durch das unabhängige Edit-Feld wird umgekehrt am Regler sichtbar.

**LOCAL nachbauen:**

1. **Slider** einfügen. Unter **Variable und Bedienung** `iSchieber` zuordnen,
   **Werttyp** number, **Eingabe zurückschreiben** true und **Python-Funktion**
   leer wählen. Unter **Wertebereich** Minimum 0, Maximum 100 und Schrittweite 1 setzen.
2. Daneben einen **Text / Wert** und ein Edit-Feld an `iSchieber` binden.
   In Live den Regler auf 73 bewegen: LOCAL übernimmt während der Bewegung;
   beide anderen Elemente müssen 73 lesen. Loslassen setzt nicht auf 0 zurück.
3. Über das Edit-Feld 20 eingeben: Auch der Slider muss auf die neue Quelle
   reagieren. Damit wird Rücklesen statt bloßer Mausposition geprüft.
4. Einen zweiten Slider an `rAnteil` mit Minimum 0, Maximum 1 und Schrittweite
   0,01 anlegen. Die REAL-Quelle erlaubt Nachkommastellen; ein Integer-Ziel
   akzeptiert nicht deshalb Brüche, weil am Slider eine kleine Schrittweite steht.

**Übergabeverhalten vollständig:**

| Weg / Felder | Erwartetes Verhalten |
| --- | --- |
| Direkte LOCAL-Quelle | Reagiert unmittelbar auf Bewegungen; **Während Ziehen schreiben** ändert diesen LOCAL-Vertrag nicht. |
| Seitenfunktion oder vorbereiteter PLC-Weg; `continuousWrite` false | Normalerweise den Endwert beim Loslassen übergeben. Tastatur-/Einzelbewegungen ohne gehaltene Maus können unmittelbar übergeben werden. |
| `continuousWrite` true | Bereits während des Ziehens nur den jüngsten Wert je Intervall übergeben; alte Mauswerte werden nicht aufgestaut. Loslassen übergibt den letzten noch offenen Wert. |
| `writeIntervalMs` | Ganze 50–2000 ms, Standard 100 ms. Ein kürzeres Intervall ist keine garantierte PLC-Reaktionszeit. |
| `value`, `valueType`, `required`, `minimum`, `maximum`, `step` | Startdarstellung, Zahlentyp und Reglerskala; mit dem Typ des tatsächlichen Ziels abstimmen. Die Skala bleibt auch ohne Edit-Bereichsprüfung gültig. |

Bei Ausblenden, Sperre, Fokusverlust der Anwendung oder Seitenabbau werden
noch nicht gesendete Werte verworfen. Nach einem Schreibfehler werden weitere
offene Werte nicht einfach weitergesendet. Schon angenommene Werte werden
dadurch nicht rückgängig gemacht und keine physikalische Bewegung gestoppt.

**Fehler und Grenze:** Ohne Quelle/Rückschreiben oder ausdrücklich eingerichtete
Funktion wird nichts übernommen; das Meldungsjournal erklärt die Sperre.
Ein zurückspringender Regler kann eine abgewiesene Änderung oder einen anderen
Schreiber zeigen. Kein fehlendes Feedback durch dauerndes Nachschreiben ersetzen.
Die PLC-/Funktionsvariante benötigt einen eigenen geprüften Empfänger; die
LOCAL-Übung beweist deren Geschwindigkeit oder Freigabe nicht.

**Speichern und Wiederöffnen:** Quelle, Rückschreiben, Funktion, Skala,
Schrittweite und Intervall vergleichen. Sowohl Reglerbedienung als auch die
Änderung durch den zweiten Geber wiederholen. **Page7 Slider** enthält
Integer-/REAL-Beispiele mit unabhängigen Gebern.

## Checkbox

### Live Ansicht

![Checkbox in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-checkbox.png)

### Entwurfsansicht

![Checkbox mit verständlicher Beschriftung in der Layoutfläche](images/design-element-checkbox.png)

**Voraussetzung:** LOCAL-BOOL `bOption` und für die Zahlenvarianten LOCAL-Integer `iOptionA`/`iOptionB`; eine separate Rückmeldung macht angenommene Änderungen sichtbar.

**Zweck und Datenrichtung:** Das Häkchen beschreibt, ob der gelesene Eingang
zum projektierten **Wert bei true** passt. Beim Klick kann genau dieser Wert
oder ein gesonderter Abwahlwert übergeben werden. Die Markierung wird danach
wieder aus der tatsächlichen Quelle abgeleitet.

**Erwartetes Ergebnis:** BOOL bzw. die Zahlen 100/200 werden je Bedienung einmal übernommen; bei ausgeschaltetem Abwahlschreiben bleibt 500 als tatsächlicher Eingang bestehen.

**LOCAL nachbauen:**

1. **Checkbox** einfügen, `Übungsfreigabe` beschriften und unter **Variable und
   Schalten** `bOption` wählen. **Werttyp** boolean, **Wert bei true** `true`,
   **Wert bei false** `false`, **Wert bei false schreiben** true und
   **Eingabe zurückschreiben** true einstellen; **Python-Funktion** leer lassen.
2. In Live zweimal klicken: Die gebundene Wertanzeige muss true und false
   zeigen. Danach die Quelle über einen zweiten Geber ändern; das Häkchen folgt.
3. Für die Zahlenvariante `iOptionA`, Werttyp number, true-Wert 100 und
   false-Wert 200 wählen. Ein Klick schreibt 100, der nächste 200.
4. An `iOptionB` nur true-Wert 500 verwenden und **Wert bei false schreiben**
   ausschalten. Anwahl schreibt 500; Abwahl lässt die Quelle 500. Weil dieser
   Eingang weiterhin zum true-Wert passt, erscheint das Häkchen erneut.
5. Für eine reine Anzeige **Eingabe zurückschreiben** ausschalten und keine
   Python-Funktion zuordnen. Ein Klick soll keine Quelle verändern.

**Fachfelder:** `checkedValue`, `uncheckedValue` und `writeUnchecked` sind
getrennt. `valueType` entscheidet über die Zahlendarstellung; bei numerischen
Werten steht links der gelesene Wert und rechts die eigene Beschriftung.
`value` bleibt Startdarstellung, `required` ein allgemeines Wertvertragsfeld.
Text, TextDB, Schrift und Text-/Farbumschaltung ändern nicht die Zuordnung.

**Fehler und Grenze:** Ein beliebiger Eingang wie 73 passt nicht automatisch
zu 100 oder 200. Fehlt die numerische Quelle, zeigt das Wertfeld keinen
erfundenen Zahlenwert. Ein nicht gehaltenes Häkchen kann korrektes Rücklesen
nach einer abgewiesenen oder unterdrückten Schreibaktion sein. Zwei konfigurierte
Werte erzeugen keinen Force und keine zyklische Schreibschleife.

**Speichern und Wiederöffnen:** Quelle, Typ, true-/false-Werte, Abwahlschalter,
Rückschreiben und Beschriftung vergleichen; BOOL-, Zahlenpaar- und
Nur-Anwahl-Fall wiederholen. **Page6 Checkbox** enthält diese drei Varianten.

## RadioButton

### Live Ansicht

![RadioButton in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-radiobutton.png)

### Entwurfsansicht

![RadioButton mit eigener Beschriftung und Gruppenzuordnung](images/design-element-radiobutton.png)

**Voraussetzung:** LOCAL-Integer `iAuswahl` und ein unabhängiger Geber; zusätzliche gebundene Bereichsgrenzen müssen als passende LOCAL-Zahlen/BOOL vorhanden sein.

**Zweck und Datenrichtung:** Ein Klick setzt einen Auswahlwert einmal. Die LED
zeigt anschließend, ob der tatsächlich gelesene Eingang dem Auswahlwert oder
dem ausdrücklich projektierten Aktivbereich entspricht. Eine externe Änderung
darf die Markierung jederzeit ändern; Loslassen schreibt nichts nach.

**Erwartetes Ergebnis:** Exakte Klickwerte und spätere Fremdänderungen bestimmen die LED. Bei inklusiven Zonen gehören 32 und 33 zu verschiedenen benachbarten Integer-Bereichen.

**LOCAL nachbauen:**

1. Drei **RadioButton** mit verschiedenen technischen IDs, derselben **Gruppe**
   `Kursauswahl` und derselben Quelle `iAuswahl` einsetzen. Unter **Variable und
   Auswahlgruppe** **Auswahlwert (einmaliges Set)** 100, 200 und 300 vorgeben;
   **Eingabe zurückschreiben** einschalten, **Python-Funktion** leer lassen.
2. **Aktiv nach Wertebereich** zunächst aus lassen. 100 und 200 anklicken;
   die Zahl und genau die passende LED prüfen. Mit einem anderen Geber 73
   setzen: Keine dieser drei LED bestätigt dann ihren exakten Wert.
3. Unter **LED und Aktivbereich** Bereiche aktivieren und Integer-Zonen
   0–32, 33–65, 66–100 projektieren. **Beide Grenzen gehören zum Bereich.**
   32 gehört zur ersten, 33 zur zweiten Zone. Ein gemeinsam genutzter Grenzwert
   würde zu einer beabsichtigten oder unbeabsichtigten Überlappung führen.
4. LED-Aktivfarbe und LED-Deckkraft unabhängig vom Text wählen. Den Bereichstext
   mit **Bereich anzeigen** ausblenden: Die Aktivbedingung bleibt wirksam.
5. **Blinken und Glättung** einzeln testen. 1 Hz ist ein kompletter Ein-/Aus-Zyklus
   pro Sekunde. Glättung verzögert das Erlöschen, nicht das erste Aktivwerden.

**Fachfelder vollständig:**

| Felder | Wirkung |
| --- | --- |
| `group`, `value`, `valueType`, `writeBack`, `required` | Gemeinsame lokale Auswahlgruppe, einmaliger Klickwert und Eingabevertrag. Ohne Variable kann die Gruppe eine lokale Einzelauswahl bilden. Bei gebundener Quelle entscheidet der Istwert. |
| `radioRangeEnabled`, `radioRangeFrom`, `radioRangeTo` | Exakter Wert oder ein inklusiver Aktivbereich pro Element; der Klickwert bleibt davon unabhängig. Obergrenze kleiner als Untergrenze ist ungültig. |
| `radioRangeEnabledBinding` | Zusätzlicher BOOL: true Bereich, false exakter Wert. Die Hauptoption muss an sein. Fehlender gebundener Wert bestätigt keinen Zustand. |
| `radioRangeFromBinding`, `radioRangeToBinding` | Optionale numerische Grenzsignale ersetzen jeweils den Festwert. Ein gesetzter, aber unlesbarer Pfad fällt nicht still auf den Festwert zurück. |
| `radioRangeVisible`, `radioIndicatorOpacity`, `activeColor` | Bereichsbeschriftung, LED-Deckkraft 0–1 und LED-Farbe; keine Änderung des Eingangswerts. |
| `radioBlinkEnabled`, `radioBlinkHz` | Blinkanzeige, 0,1–5 Hz. Keine zusätzlichen Schreibaktionen. |
| `displaySmoothingEnabled`, `displaySmoothingMs` | Bewusst aktivierte Ausschaltverzögerung, 100–5000 ms, Standard 500 ms. Auch bei fehlendem Eingang kann die vorherige Aktivanzeige noch nachlaufen. |

**Fehler und Grenze:** Überlappende inklusive Bereiche oder Glättungsnachlauf
können zwei LED gleichzeitig zeigen. Die Farbe ist keine Bestätigung für den
letzten Schreibauftrag. Eine nur lesende Variante hat **Rückschreiben** aus
und keine Python-Funktion. Normale Buttons mit Tastenverhalten `radio`
markieren dagegen die angenommene Taste ihrer Gruppe; diese beiden Konzepte
stehen im [RadioButton-Lehrgang](#/radio-button) und [Button-Lehrgang](#/button).

**Speichern und Wiederöffnen:** Gruppennamen, Klickwerte, Quelle, feste/gebundene
Grenzen, Freigabesignal, Farben, Bereichstext, Blinken und Glättung vergleichen.
Die Grenzwerte sowie eine externe Änderung erneut ausprobieren; **Page5**
enthält eine schaltbare LOCAL-Bereichsübung.

## 2D Fläche

### Live Ansicht

![2D Fläche in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-shape2d.png)

### Entwurfsansicht

![2D Fläche als ruhiger Bereich mit anpassbarer Füllung und Rahmen](images/design-element-shape2d.png)

**Voraussetzung:** Eine eigene editierbare Seite; die Gestaltungsübung benötigt weder Variable noch Seitenfunktion.

**Zweck und Datenrichtung:** Eine Fläche bündelt Informationen optisch. Sie
ist dadurch noch kein Container und übernimmt keine Freigabelogik. Eine
ausdrücklich benannte Python-Funktion kann eine Klickfläche ergänzen; im
Gestaltungsbeispiel bleiben Funktion und Trigger leer.

**Erwartetes Ergebnis:** Der gestaltete Hintergrund liegt unter dem Text; die darüberliegende Taste bleibt bedienbar. Die Gestaltung erzeugt keinen Prozesswert.

**LOCAL nachbauen:**

1. **2D-Fläche** mit Breite 400 und Höhe 180 einfügen. **Anzeigetext**
   `Lokale Diagnose` setzen, **Flächenfarbe** HDH_PANEL und **Rahmenfarbe** HDH_INFO wählen.
2. Eckenradius 0 und 20 vergleichen. Unter **Weitere: Farben und Rahmen**
   Rahmenbreite 2 sowie solid/dash/dot/double nacheinander ansehen.
3. Die Fläche auf Ebene −1 legen und ein Textelement darüber platzieren.
   Die Beschriftung muss sichtbar und ein darüberliegender Button bedienbar bleiben.
4. Schrift, Textfarbe und horizontale/vertikale Ausrichtung ändern. Für einen
   leeren Hintergrund darf der Anzeigetext leer bleiben; eine technische ID bleibt nötig.

**Fachfelder:** Füllung, Rahmen, Text, Radius, Rahmenbreite/-stil, Schrift und
Ausrichtung sind unabhängig. `textSwitchList` sowie Füll-, Rahmen- und
Schriftfarbschaltlisten können eine dynamische Darstellung ergänzen. Eine Quelle
oder Farbliste erzeugt dabei keine Aktion. Eine echte verschachtelte Gruppe
wird im [Layout-Kapitel](#/layout-1540) behandelt.

**Fehler und Speichern:** Wenn die Fläche andere Elemente verdeckt, Ebene
und Containerzugehörigkeit prüfen. Große Radien werden durch die halbe
Elementgröße begrenzt. Nach Wiederöffnen Geometrie, Ebene, Text, Kontur und
Schaltlisten vergleichen; die benachbarte Taste nochmals bedienen.

## 3D Szene

### Live Ansicht

![3D Szene in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-shape3d.png)

### Entwurfsansicht

![3D Szene als eigenes Layoutobjekt mit Größe und Darstellungseigenschaften](images/design-element-shape3d.png)

**Voraussetzung:** Die mitgelieferte Standardszene und Qt3D/Scene3D-Unterstützung auf dem Schulungs-PC; für die optionale Winkelbindung die LOCAL-Zahl `iSchieber`.

**Zweck und Datenrichtung:** Die Szene lädt eine projektierte QML-Darstellung.
Die mitgelieferte Standardszene ist ein drehbarer Lehrwürfel. Eine Visualisierung
liest keine physikalische Position, solange keine passende Quelle angebunden ist.
Eine eigene QML-Szene ist ausführbarer Projektcode und muss mit ihrer Quelle
prüfbar bleiben.

**Erwartetes Ergebnis:** Die geladene Standardszene zeigt den veränderten Winkel; ein nicht ladbarer Renderer wird als fehlende Szene erkennbar, statt als Liveposition ausgegeben.

**LOCAL nachbauen:**

1. **3D-Szene** einfügen, etwa 400 × 260 Pixel vorsehen und **Bild / QML-Quelle**
   zunächst leer lassen: Die Standarddatei `System/QML/ConsoleDesignScene3D.qml` wird verwendet.
2. Unter **3D-Quelle** **Drehwinkel** von 25 auf 60 ändern. In Live muss der
   Würfel entsprechend gedreht erscheinen. Der reine Layoutplatzhalter ist
   noch kein Nachweis einer geladenen 3D-Szene.
3. Optional `iSchieber` als numerisches **Variable / Signal** wählen. Die
   Standard-Szene stellt ihre Eigenschaft `angle` dann nach diesem Wert dar;
   ein Festwinkel ist in diesem Fall nicht mehr die führende Quelle.
4. Für eine eigene Szene `source` auf eine vorhandene projektlokale QML-Datei
   setzen. Die Winkelübergabe funktioniert nur, wenn deren Wurzel die
   Eigenschaft `angle` anbietet; andere Schnittstellen benötigen bewusstes QML.

**Fachfelder:** `source` und `rotation` ergänzen Geometrie und gemeinsame
Bindungs-/Freigabefelder. Die Standarddarstellung benötigt Scene3D/Qt3D und
einen geeigneten Renderer. Ein eigenes vereinfachtes 2D-Lehrmodell kann ohne
Qt3D funktionieren; daraus folgt keine Zusage für beliebige 3D-Dateien.

**Fehler und Grenze:** `3D-Szene nicht verfügbar` bedeutet zuerst Quelle,
QML-Importfehler und Grafikunterstützung prüfen. Ein fehlendes Plugin nicht
mit erfundenen Livewerten verdecken. Die Szene ist weder Kollisionsprüfung
noch ein freigegebener digitaler Zwilling. Für einen statischen Übersichtsplan
genügt das Bildelement.

**Speichern und Wiederöffnen:** Quelle, Drehwinkel, gegebenenfalls Winkelbindung
und Darstellungsgröße kontrollieren; dieselbe Grafikprüfung auch auf dem
vorgesehenen Zielgerät durchführen. LOCAL beweist keine gemessene Maschinenlage.

## Index Liste

### Live Ansicht

![Index Liste in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-list.png)

### Entwurfsansicht

![Index Liste mit auswählbaren Einträgen als Layoutobjekt](images/design-element-list.png)

**Voraussetzung:** Eine eigene Kursseite und die unten vollständig angegebene statische Eintragsliste. Eine Funktionsübernahme erst mit ausdrücklich vorhandenem, überprüfbarem Seitenempfänger ergänzen.

**Zweck und Datenrichtung:** Die Liste bietet benannte Einträge zur Auswahl an.
Ihre Markierung gehört zur lokalen Listenansicht. Beim Aktivieren wird der
Eintragswert an den projektierten Funktionsweg weitergegeben; die Liste selbst
schreibt kein Modell. Sie liest ihre Markierung nicht wie ein RadioButton aus
`plcVariable` zurück. Für eine bestätigte Zustandsanzeige deshalb RadioButton
oder TextList verwenden.

**Erwartetes Ergebnis:** single markiert einen Eintragswert, multi eine Werteliste; Suche und Nummerierungsbasis ändern die technischen Eintragswerte nicht.

**LOCAL nachbauen:**

1. **Index-Liste** einfügen und unter **Einträge und Auswahl → Listeneinträge**
   die folgende JSON-Liste vollständig eintragen. Die Zahlen sind technische
   Indizes; `value` ist der Wert für die Aktivierung.

   ```json
   [{"index":0,"text":"Grundstellung","value":100},
    {"index":1,"text":"Arbeitsstellung","value":200},
    {"index":2,"text":"Nicht freigegeben","value":300,"enabled":false}]
   ```

2. **Listenauswahl** `single`, **Listensuche** true und **Index anzeigen** true
   setzen. In Live Grundstellung, dann Arbeitsstellung wählen: Eine Zeile ist
   markiert, die gesperrte Zeile bleibt unbedienbar.
3. `Arbeits` suchen. Nur passende sichtbare Texte erscheinen. Suche leeren
   und **Indexbasis** 1 testen: Die Nummern werden 1/2/3; die technischen
   Indizes 0/1/2 und Aktivierungswerte 100/200/300 ändern sich nicht.
4. **Listenauswahl** `multi` wählen und die ersten beiden Zeilen markieren:
   Die Aktivierung liefert jetzt eine Liste der gewählten Werte statt einer
   einzelnen Zahl. Erneuter Klick nimmt den jeweiligen Wert aus dieser Auswahl.

**Eintragsfelder und Vertrag:** Die **Listeneinträge** (`entries`) enthalten je Eintrag einen eindeutigen
32-Bit-Integer `index`; höchstens 1000 Einträge sind möglich. `text` ist der
Ersatztext, `TextDB_ID` seine Übersetzung. `value` darf vom Index abweichen und
entspricht ohne Angabe dem Index. `visible:false` blendet den Eintrag aus,
`enabled:false` lässt ihn sichtbar und sperrt ihn. `icon` ist ein optionaler
projektlokaler Bildpfad; Bildpfad und Darstellung am Ziel kontrollieren.
`selectionMode`, `indexBase`, `searchEnabled` und `showIndex` gelten für die ganze Liste.

**Eine Aktion bewusst ergänzen:** Erst wenn die lokale Auswahl als solche
verstanden ist, eine vorhandene **Python-Funktion** eintragen. Sie erhält
bei single einen Eintragswert, bei multi eine Werteliste. Der
[Python-Abschnitt des Button-Lehrgangs](#/button) erklärt Anlegen, Quellprüfung
und Funktionsaufruf. Für einen reinen Aufruftest darf die Funktion eine
lesbare Meldung zum empfangenen Wert zurückgeben; eine Quittierung dieser
Meldung ist noch kein Datenbank- oder PLC-Schreiben. Die generische
**Variable / Signal** ist hier kein automatischer Rückschreibvertrag.

**Fehler und Speichern:** Doppelte oder nichtganzzahlige Indizes werden
abgewiesen. Leere Filterergebnisse sind nicht automatisch eine leere Quelle.
Bei fehlendem Funktionsweg kann die lokale Markierung wechseln, ohne dass
eine Aktion gespeichert wurde; das Meldungsjournal lesen. Nach Wiederöffnen
Einträge, Werte, Übersetzungen, Auswahlmodus, Suche und Indexbasis vergleichen.
Die im Live-Viewer angeklickte Auswahl ist kein gespeicherter Rezepturdatensatz.

## Tabelle

### Live Ansicht

![Tabelle in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-table.png)

### Entwurfsansicht

![Tabellen Element mit Spalten und vorbereitetem lokalen Datenmodell](images/design-element-table.png)

**Voraussetzung:** Eine eigene Kursseite; das unten angegebene JSON-Modell benötigt weder Datei noch PLC. Für Dateiübungen eine eigene vorhandene Kursdatei verwenden.

**Zweck und Datenrichtung:** Eine Tabelle stellt Zeilen aus einem statischen
Modell, einer gebundenen Zeilenliste oder einer Datei dar. Sortieren, Filtern,
Spaltenwahl und Zeilenmarkierung verändern zuerst die Ansicht. Dateibearbeitung
und eine Aktion beim Aktivieren einer Zeile benötigen einen eigenen Controllerweg.

**Erwartetes Ergebnis:** Drei Objektzeilen stehen unter Sensor/Zustand; der Filter Arbeitsstellung zeigt nur BG2. Sortieren und Spaltenwahl ändern den Quellinhalt nicht.

**LOCAL nachbauen:** Die Spalten werden im Beispiel über eindeutige Objektzeilen zugeordnet.

1. **Tabelle** einfügen. Unter **Tabellenquelle** **Tabellendatei** und
   **Datenmodell** leer lassen. **Tabellenspalten** `Sensor,Zustand` eintragen.
2. **Statische Daten → JSON bearbeiten …** öffnen und folgendes Modell übernehmen:

   ```json
   [{"Sensor":"BG1","Zustand":"Grundstellung"},
    {"Sensor":"BG2","Zustand":"Arbeitsstellung"},
    {"Sensor":"BG3","Zustand":"Unbekannt"}]
   ```

3. **Speichern**, **Live (Offline)** öffnen. Es müssen drei Zeilen mit den
   beiden passenden Spalten erscheinen. Die Namen sind zugleich die Schlüssel
   der Objektzeilen; `Sensor` und `sensor` sind verschiedene Zuordnungen.
4. Auf **Sensor** klicken: aufsteigende/absteigende Sortierung prüfen.
   Im Filter `Arbeitsstellung` eingeben: Nur BG2 bleibt sichtbar. Filter leeren.
5. Über **Spalten** Zustand ausblenden und wieder einblenden. Mit ‹/› die
   Reihenfolge wechseln, an der Spaltengrenze die Breite ziehen. Diese
   Laufzeitansicht nicht mit einer Änderung der Ursprungsdatei verwechseln.

**Quellen und Editorwege:**

| Einstellung / Weg | Vertrag |
| --- | --- |
| `model` / Statische Daten | Gespeicherter JSON-Inhalt. Für benannte Spalten Objektzeilen wie oben verwenden. Eine zufällige Liste aus Skalaren ist kein Zeilenmodell. |
| `modelBinding` / Datenmodell | Eine vorhandene Liste mit Zeilen lesen. Die Pfadauswahl erzeugt keine Daten. `columns` kann passende Schlüssel vorgeben; ohne Vorgabe werden Spalten aus der ersten Zeile abgeleitet. |
| `tableFile` / Tabellendatei | Datei liefert ihre eigenen Spalten und Zeilen; TAB, CSV, TSV oder XLSX werden gelesen. Bei aktiver Datei stehen deren Daten vor dem Modell. XLSX-Formeln/Makros werden hier nicht als Maschinenprogramm ausgeführt. |
| `explorerEnabled` | false bindet an die Vorgabe, true zeigt **Explorer** für eine andere Ansichtsdatei. Diese Auswahl ändert nicht den gespeicherten festen Quellpfad. **Historie** und **Favoriten** (`historyEnabled`, `favoritesEnabled`) betreffen diesen Explorer. |
| **Tabelle bearbeiten …** | Statische JSON-Objekt- und Arrayzeilen als Dialogentwurf bearbeiten; ihre Zeilenform bleibt erhalten. Bei dateigebundener Tabelle nur Ansicht; vorhandene Dateibindung bleibt erhalten. Bei einer ausdrücklich als LiteDataTable aufgebauten QML-Tabelle können zusätzlich QML-Zellbindungen bearbeitet werden. |

Der Zellendialog für eine solche QML-Tabelle unterscheidet **Text**, **TextDB**,
**Variable**, **Zahl / Boolean** und **QML-Ausdruck**; Spaltentitel, Sprachschlüssel,
Breite, Ausrichtung, Monospace, Fett und Semantik gehören zur Spaltendefinition.
**Übernehmen** ändert zunächst den Seitenentwurf, **Abbrechen** verwirft den
Dialogentwurf, erst **Speichern** übernimmt die Seite. Diese QML-Zelllogik und
ein statisches kompaktes JSON-Modell sind verschiedene Quellenverträge.
Das Objektzeilen-Beispiel oben kann über **JSON bearbeiten …** oder
**Menü → Bearbeiten → Tabelle bearbeiten …** gepflegt werden. Der Tabellendialog
zeigt die tatsächlichen Zellwerte, beispielsweise `BG1` und `Grundstellung`.
Objektzeilen bleiben Objekte, Arrayzeilen bleiben Arrays. Auch nicht angezeigte
Objektfelder, Unicode, BOOL/Zahlen und fehlende Felder bleiben ihren Zeilen
zugeordnet, wenn eine Zeile verschoben wird.

**Dialogübung:** Tabelle markieren und den Dialog öffnen. Auf `BG1`
doppelklicken, Zelltyp **Text** wählen und `BG1 geprüft` eintragen. Den
Zellendialog übernehmen, die Zeile nach unten verschieben und den
Tabellendialog übernehmen. Erst **Speichern** übernimmt die Seite. Nach erneutem
Öffnen müssen Wert und Zeilenreihenfolge erhalten sein. Den gleichen Weg
nochmals öffnen und **Abbrechen** wählen: Die vorherige Seite bleibt unverändert.

Bei kompakten JSON-Tabellen sind Spaltentitel zugleich die Schlüssel der
Objektzeilen. Eine ausdrückliche eindeutige Umbenennung ordnet die Werte dem
neuen Schlüssel zu; eine Kollision mit einem nicht angezeigten Feld wird
abgewiesen. Freie QML-Ausdrücke oder Variablenbindungen sind keine JSON-Zellwerte:
Sie benötigen den ausdrücklich aufgebauten QML-Tabellenweg. Eine entsprechende
Eingabe im statischen JSON-Weg wird abgewiesen, ohne den vorherigen Seitenentwurf
zu ersetzen.

**Alle Ansichtsoptionen:**

| Felder | Prüffall / Grenze |
| --- | --- |
| `sortEnabled`, `multiSort` | Spaltenkopf sortiert; mehrere Schlüssel behalten bei Mehrfachsortierung ihre sichtbare Prioritätsnummer. Ohne Sortieren bleibt die Quellreihenfolge. |
| `filterEnabled` | Textfilter über sichtbare Spalten. Ein ausgeblendeter Wert ist nicht automatisch weiter durchsuchbar. |
| `columnResize`, `columnReorder`, `columnHide` | Ziehgriff, ‹/›-Reihenfolge und Spaltenmenü bewusst freigeben oder sperren. |
| `showHeader`, `showFooter`, `headerHeight`, `rowHeight` | Kopf/Fuß, Kopf- und Zeilenhöhe. Ohne Kopf stehen dort auch dessen Sortier-/Breitenbedienungen nicht zur Verfügung. |
| `horizontalScroll`, `verticalScroll` | Horizontale Breite oder vollständige Einpassung; vertikale Bedienung bei langen Tabellen. Scrollen nicht abschalten, wenn dadurch notwendige Inhalte unerreichbar werden. |
| `firstColumnWeight` | Beim Einpassen ohne horizontales Scrollen der ersten sichtbaren Spalte mehr Breitenanteil geben, z. B. 1,5. |
| `freezeColumns` / Fixierte Spalten | Die ersten N **sichtbaren** Spalten bleiben beim horizontalen Scrollen mit Kopf und Zellinhalt stehen. Ausblenden und Umordnen ändern, welche Spalten links stehen. Die wirksame Anzahl wird bei zu breiten Spalten begrenzt und erklärt: Mindestens 90 Pixel für nicht fixierte Spalten und mindestens eine solche Spalte bleiben frei. Ohne horizontales Scrollen ist keine Fixierung nötig. |
| `maxVisibleRows` / Sichtbare Zeilen | Positive Werte begrenzen den Zeilenausschnitt auf höchstens N × `rowHeight`; weniger Platz im Element kann ihn weiter verkleinern. 0 verwendet die verfügbare Höhe. Die gespeicherte Elementhöhe und sämtliche Modellzeilen bleiben erhalten. Weitere Zeilen mit vertikalem Scrollen erreichen. |
| `inlineEdit` / Direktbearbeitung | Eingabezellen werden nur mit einem ausdrücklich verbundenen `cellEdited`-Übernahmehandler freigegeben. Ohne ihn bleibt die freie Tabelle lesend und erklärt die Sperre sichtbar; die gespeicherte Option und Quelle bleiben erhalten. Ein eigener Controller muss Entwürfe prüfen und übernehmen. Die Option erteilt keine Datei- oder PLC-Schreibrechte. |

**Ausschnitt und Fixierung prüfen:** Die Tabelle des LOCAL-Beispiels auf etwa
420 × 320 Pixel setzen. **Fixierte Spalten** auf 1, **Sichtbare Zeilen** auf 2
und **Zeilenhöhe** auf 40 setzen; horizontales und vertikales Scrollen zulassen.
Speichern und **Live (Offline)** öffnen. Es stehen höchstens zwei vollständige
Zeilen im 80-Pixel-Zeilenausschnitt. Die rechte Spalte am Kopfgriff verbreitern,
bis horizontales Scrollen nötig wird. Den horizontalen Balken verschieben:
Sensor bleibt mit Kopf und Zellen stehen, Zustand verschiebt sich. Mit dem
Mausrad oder vertikalem Ziehen über den Zeilen bis BG3 scrollen; das geht auch
über der fixierten Sensorspalte. Die drei Quellzeilen bleiben unverändert.
Wird die fixierte Spalte so breit, dass nur etwa 30 Pixel für den Rest blieben,
begrenzt die Tabelle stattdessen die Fixierung und zeigt den Grund an.

**Direktbearbeitung prüfen:** Bei einer freien Kurstabelle **Direktbearbeitung**
einschalten. Ohne eigenen Übernahmehandler müssen lesende Zellen und der
Hinweis auf den fehlenden Handler erscheinen; es darf keine scheinbar
gespeicherte Zelländerung entstehen. Für statische Inhalte den oben beschriebenen
Dialog **Tabelle bearbeiten …** verwenden. Eine eigene QML-Einbettung mit
`onCellEdited` oder der freigegebene INFO-Dateieditor besitzt einen anderen
Übernahmeweg: Erst dessen erfolgreiche Prüfung und Speicherung bestätigt eine
Änderung. Ein empfangenes Signal allein ist noch keine gespeicherte Datei.

**Fehler und Grenze:** Leere Zellen trotz vorhandener Zeilen zuerst auf
Spaltenschlüssel/Zeilenform prüfen. Eine Datei nicht durch ein leeres Modell
ersetzen. Fehlende Datei, ungeeignetes Datenmodell und nicht vorhandene Rechte
bleiben unterschiedliche Ursachen. Ein Doppelklick auf eine Zeile übergibt bei
eingerichtetem Funktionsweg die Zeile; `inlineEdit` und ein eigener Speicherkontext
sind davon getrennt. Die vollständige Datei-Expertbearbeitung im INFO-Portal
ist keine automatisch erteilte Berechtigung eines beliebigen Viewers.

**Speichern und Wiederöffnen:** Quellenart und Pfad, Modellinhalt, Spaltenschlüssel
und sämtliche projektierten Ansichtsoptionen prüfen. Die drei Zeilen sowie
Sortieren/Filtern wieder testen. Temporäre Sortierung, Filter und per Maus
veränderte Breiten sind kein Ersatz für ausdrücklich gespeicherte Eigenschaften.

## Struktur als Baum (1.52.1)

![Lehrseite Strukturbaum mit Hauptknoten, Ebenen und Listen](images/structure-tree-1523.png)

**Voraussetzung:** Eine eigene Kursseite und das unten angegebene JSON-Objekt. Ein gebundener Objektpfad ist nur dann sinnvoll, wenn dieses Objekt tatsächlich im Controller existiert.

**Zweck und Datenrichtung:** Struktur zeigt ein vollständiges Objekt mit Eltern und Kindern,
Verbindungslinien und Einzügen. Listen erhalten Indexknoten, rechts steht der Wert. Containerzähler sind entfallen. **Name: Wert** schaltet zwischen kompakter Schlüssel/Wert-Schreibweise und Spalten um. Zweige lassen sich durch Klick
auf die Zeile oder **+ / −** öffnen und schließen. Tiefe Bäume können auch
horizontal verschoben werden. Die Ansicht liest; sie schreibt nichts zurück.

1. **Struktur** einfügen und ausreichend Platz vorsehen.
2. Eine der drei Quellen festlegen: **Statische Daten → JSON bearbeiten …**,
   **Datenmodell → …** für ein vorhandenes Objekt/eine Liste oder
   **Tabellendatei → …** für eine vorhandene JSON- bzw. Tabellendatei.
3. Für ein Datenmodell beispielsweise `controller.parameterTree` auf der
   Lehrseite Page9 verwenden. Die Auswahl zeigt tatsächliche Containerdeklarationen;
   einzelne BOOL-/Integer-Signale passen hier nicht. Der Pfad erzeugt keine Daten.
4. Einrückung, anfangs geöffnete Ebenen und Verbindungslinien einstellen,
   speichern und in der Vorschau die Eltern-/Kindzuordnung prüfen.

Eine Datei hat Vorrang, danach gilt das gebundene Modell, zuletzt der statische
JSON-Inhalt. Nicht mehr gewünschte Quellen beim Wechsel leeren. Dateien im
Projekt werden relativ referenziert; ein absoluter Pfad muss auch am Ziel
vorhanden und lesbar sein. **Neu lesen** liest eine Datei erneut ein.
JSON muss ein Objekt oder eine Liste sein; ungültige Eingaben bleiben im
Dialog zur Korrektur offen. Es werden keine Daten durch Programmcode ausgeführt.

**Kontrolle:** **05 Schulungszentrum → Page9 Struktur: Baumansicht** zeigt
verschachtelte Spracheinstellungen und Achsenlisten. Aufklappen verändert nur
die Darstellung. Ganze Zweige bleiben als zusammengehörige Struktur erkennbar.
Eine begrenzte Tiefe oder Zeilenzahl wird ausdrücklich gemeldet.

**Erwartetes Ergebnis:** Sensor und Achsen bleiben als Eltern-/Kindstruktur lesbar; die geänderte Position 50 erscheint am richtigen Pfad. Aufklappen schreibt keinen Wert.

**LOCAL nachbauen:** Unter **Statische Daten → JSON
bearbeiten …** diesen Inhalt übernehmen; Datei und Datenmodell dafür leer lassen:

```json
{"Sensor":{"Grundstellung":true,"Arbeitsstellung":false},
 "Achsen":[{"Name":"X","Position":35},{"Name":"Y","Position":73}]}
```

Speichern und in Live zuerst Sensor, dann Achsen und deren erste Position
aufklappen. `Sensor.Grundstellung` und `Achsen[0].Position` sind unterschiedliche
Pfade; ein Klick auf den Zweig setzt keinen ihrer Werte. Den statischen Wert
35 auf 50 ändern, speichern und neu öffnen: Unter demselben Elternknoten muss
50 stehen. Als Gegenversuch eine Zahl oder einen Text statt des Wurzelobjekts
eingeben: Ein skalarer Wert passt nicht zum Baumvertrag; das ist keine leere
gültige Struktur.

**Fachfelder vollständig:** `model` enthält das statische Objekt/die Liste,
`modelBinding` bindet ein vorhandenes ganzes Objekt, `tableFile` eine Datei.
**Einrückung je Ebene** (`structureIndent`) erlaubt 12–80 Pixel;
**Anfangs aufgeklappte Ebenen** (`structureInitialDepth`) 0–32;
**Verbindungslinien** (`structureLines`) schaltet die Hierarchiezeichnung.
Schriftgröße und Schriftfamilie beeinflussen die Lesbarkeit. Die JSON-Prüfung
begrenzt die Quelle auf 100000 Werte und 64 Ebenen; die Anzeige kann zusätzlich
einen begrenzten Ausschnitt melden. Der Viewer zeigt
auch leere Container und null-Werte als Datenzustände; die Darstellung ist
keine Wertbearbeitung.

**Fehler und Grenzen:** Bei unerwarteter Quelle zuerst den Vorrang Datei →
gebundenes Modell → statische Daten prüfen. Beim Wechsel die bisherige Quelle
bewusst entfernen, statt eine zweite daneben einzutragen. Ein falscher Pfad
erzeugt kein Objekt; fehlende oder begrenzte Daten nicht als vollständige
Maschinenstruktur auslegen. **Neu lesen** für eine Datei ist etwas anderes
als das Aufklappen bereits gelesener Knoten. Die ergänzende CFG-Auswahl auf
Page9 führt nur nach einer bewussten Leseaktion ein natives Get aus;
die eigene statische Übung benötigt das nicht.

**Speichern und Wiederöffnen:** Quellenart/-pfad, JSON-Inhalt, Schrift,
Einrückung, Anfangstiefe und Linien vergleichen. Danach dieselben Eltern-/Kindpfade
öffnen. Ein temporär aufgeklappter Zweig ersetzt nicht die gespeicherte Anfangstiefe.

## ImageList

### Live Ansicht

![ImageList in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-imagelist.png)

### Entwurfsansicht

![ImageList als eigenes Element mit einer vorbereiteten Bildzuordnung](images/design-element-imagelist.png)

**Voraussetzung:** Die vorhandenen Dateien `System/Icons/sensor.svg` und `System/Icons/start.svg`, die LOCAL-Integer-Quelle `iAuswahl` und ein eigener Indexgeber.

**Zweck und Datenrichtung:** ImageList liest einen ganzzahligen Index und
wählt genau den zugeordneten Bildpfad. Es ist keine Liste zum Anklicken mehrerer
Bilder. Ohne ausdrücklich ergänzte Python-Funktion bleibt die Bildansicht passiv.

**Erwartetes Ergebnis:** Index 0 und 1 zeigen Sensor- bzw. Startsymbol; bei Index 73 ist kein passender Eintrag vorhanden. Es wird kein früheres Bild als bestätigter neuer Zustand ausgegeben.

**LOCAL nachbauen:**

1. **ImageList** einfügen. Unter **Bilder und Index → Listeneinträge** die
   folgenden vorhandenen Systembilder zuordnen:

   ```json
   [{"index":0,"source":"System/Icons/sensor.svg"},
    {"index":1,"source":"System/Icons/start.svg"}]
   ```

2. **Variable / Signal** `iAuswahl` wählen. Mit zwei LOCAL-Buttons einmal
   0 und 1 setzen. Erwartet werden abwechselnd Sensor- und Startsymbol.
3. Mit dem zweiten Geber 73 einstellen: Es gibt keinen passenden Eintrag;
   die Ansicht darf nicht weiter als bestätigtes Bild für 0 oder 1 interpretiert werden.
4. Eine vorhandene Bilddatei durch eine eigene projektlokale PNG/JPG/SVG-Datei
   ersetzen. Rahmenfarbe und Eckenradius getrennt prüfen; die Bilddarstellung
   bewahrt ihr Seitenverhältnis.

**Fachfelder und Fehler:** `entries` benötigt mindestens einen und höchstens
1000 Einträge mit eindeutigen 32-Bit-Integer-Indizes und gültigem `source` unter
Base/Module/System. `value` ist ein ganzzahliger Startindex. Eine globale
Bildquelle am Element ersetzt nicht das `source` im einzelnen Eintrag.
Unbekannter Index und fehlende Datei sind verschiedene Fehler. Ein leerer
Bereich kann beides bedeuten; Index und Datei getrennt prüfen. `borderColor`
mit optionaler Farbschaltliste und `radius` gestalten den Rahmen.

**Speichern und Wiederöffnen:** Eintragsindizes, sämtliche Bildpfade,
Indexquelle, Rahmen und Größe vergleichen. 0/1/73 erneut setzen und die Bilder
auch aus der gespeicherten Projektkopie öffnen. Es wird kein Index zurückgeschrieben.

## TextList

### Live Ansicht

![TextList in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-textlist.png)

### Entwurfsansicht

![TextList mit vorbereiteten Positionsmeldungen und Anzeigeeigenschaften](images/design-element-textlist.png)

**Voraussetzung:** Die LOCAL-Integer-Quelle `iAuswahl`, ein eigener Indexgeber und die unten vollständig angegebene Textzuordnung.

**Zweck und Datenrichtung:** TextList bildet einen gelesenen Ganzzahlindex auf
einen Text ab. Das Umschalten des Texts schreibt den Index nicht zurück.
Ein optionaler Python-Klickweg muss ausdrücklich eingerichtet werden; für
die Zustandsanzeige bleibt er leer.

**Erwartetes Ergebnis:** 0/1/2 zeigen die definierten Texte; 73 zeigt den verständlichen Fallback statt einer erfundenen Grund- oder Arbeitsstellung.

**LOCAL nachbauen:**

1. **TextList** einfügen. Unter **Texte und Index → Listeneinträge** eintragen:

   ```json
   [{"index":0,"text":"Position unbekannt"},
    {"index":1,"text":"Grundstellung"},
    {"index":2,"text":"Arbeitsstellung"}]
   ```

2. Als **Anzeigetext** `Kein passender Positionsindex` und als
   **Variable / Signal** `iAuswahl` setzen.
3. Über LOCAL-Buttons 0, 1 und 2 schreiben. Die drei zugeordneten Texte müssen
   erscheinen. Danach 73 vorgeben: Der Anzeigetext dient als verständlicher
   Fallback, statt weiter eine bestätigte Position zu melden.
4. Für einen Eintrag optional `TextDB_ID` ergänzen. Mit vorhandener Übersetzung
   diese, ohne Übersetzung den lesbaren `text` prüfen. Schrift, Textfarbe,
   Ausrichtung, Rahmenfarbe und Radius so wählen, dass der längste Text passt.

**Fachfelder:** `entries` enthält mindestens einen und höchstens 1000 Einträge;
Indizes müssen eindeutige 32-Bit-Ganzzahlen sein. `value` ist der Startindex.
Die Auswahl richtet sich nach `index`, nicht nach dem Eintragstext oder einer
zufälligen Reihenfolge. Andere Eintragsfelder aus dem gemeinsamen Listenformat
wie `enabled` sind hier keine separate Zeilenbedienung. Text-/Rahmenfarbschaltlisten
und gegebenenfalls eine Textschaltliste gehören zur Darstellung; sie ersetzen
keine vollständige Zustandszuordnung.

**Fehler und Speichern:** 1,5 ist kein gültiger Startindex; doppelte Indizes
werden abgewiesen. Bei unerwartetem Text Eingang, Index und Übersetzung
getrennt lesen. Nach Wiederöffnen Einträge, Sprachschlüssel, Fallback,
Indexquelle und Darstellung vergleichen; 0/1/2/73 nochmals testen.

## Rezeptur Ansicht

### Live Ansicht

![Rezeptur Ansicht in der echten lokalen Live-Ansicht mit Konsolennavigation und F1 bis F8](images/live-element-recipe.png)

### Entwurfsansicht

![Rezeptur Element als große eingebettete Ansicht im Layout](images/design-element-recipe.png)

**Voraussetzung:** Eine eigene LOCAL-Rezepturdefinition mit zwei gespeicherten Datensätzen und verfügbarer Projektablage; Anlegen wird im verlinkten Rezeptur-Lehrgang erklärt.

**Zweck und Datenrichtung:** Die eingebettete Rezepturansicht verwendet eine
vorhandene Definition und deren Datensätze. Eine Definition beschreibt Felder
und Bindungen; ein Datensatz enthält gespeicherte Werte. Die Arbeitskopie und
die gelesenen Maschinenwerte sind weitere getrennte Stände. Das Einfügen des
Elements erzeugt weder eine Definition noch einen Datensatz.

**Erwartetes Ergebnis:** Die eingebettete Ansicht bietet die eigene Definition und beide gespeicherten Datensätze an; die lesende Konfiguration führt keine Maschinenübernahme aus.

**LOCAL nachbauen:**

1. Zuerst im Modul **Rezepturen** eine eigene LOCAL-Definition mit einem
   einfachen Zahlenfeld und zwei Datensätzen vorbereiten. Der vollständige
   [Rezeptur-Lehrgang](#/recipes) führt Anlegen, Defaults, Grenzen, Speichern
   und Datensatzwechsel einzeln vor.
2. **Rezeptur** auf der Kursseite einfügen und mindestens **480 × 320 Pixel**
   vorsehen. **Rezeptur-ID** auf die technische ID dieser Definition setzen.
   Eine leere ID bietet die vorhandenen Komponenten zur Auswahl an.
3. Unter **Weitere: Rezepturbedienung → Rezeptur-Bedienung** für eine
   lesende erste Ansicht `{"readOnly":true,"write":false,"delete":false}` einstellen.
   In Live die beiden Datensätze auswählen und deren Werte vergleichen.
4. Die Anordnung der Ansicht ändern, speichern und wieder öffnen. Dieselbe
   Definition und ihre Datensätze müssen erreichbar bleiben. Eine leere
   Datenbank darf nicht mit einem erfundenen Maschinenrezept gefüllt erscheinen.

**Fachfelder und Optionen:** `recipeDefinition` ist die technische Zuordnung,
`recipeOptions` ein JSON-Objekt aus benannten true/false-Optionen. Folgende
Optionen werden angeboten und im [Rezeptur-Lehrgang](#/recipes) ihrem
Bedienweg zugeordnet:

| Gruppe | Optionsschlüssel |
| --- | --- |
| Datensätze pflegen | `new`, `save`, `saveAs`, `rename`, `delete`, `reload`, `history`, `import`, `export` |
| Lesen, Vergleichen, Übernehmen | `read`, `compare`, `write`, `confirmWrite`, `changesOnly` |
| Ansicht begrenzen | `readOnly`, `showDefinition`, `showRecipeNumber`, `showRecord`, `showNumber`, `showTarget`, `showStatus`, `showFilter`, `showUnit`, `showMachine`, `showDescription`, `sortByName`, `help` |

Optionen begrenzen die Oberfläche; tatsächliche Rechte, Zielprüfung und
Feldschutz bleiben zusätzlich wirksam. `readOnly:false` allein schafft keine
Schreibberechtigung. Unbekannte Optionsnamen oder Werte, die nicht true/false
sind, werden abgewiesen.

**Fehler und Grenze:** Speichern einer Arbeitskopie ist keine Maschinenübernahme.
**Vergleichen**, **Aus Maschine** und **In Maschine** sind getrennte Schritte
mit eigenem Aktualitäts-/Prüfvertrag. `Clamping` ist der besondere Name der
älteren festen Spannstellenansicht; eine neue Rezeptur-ID erfindet keinen
neuen Clamping-Typ. Definition fehlt, Datensatz fehlt und Bearbeitung gesperrt
sind verschiedene Ursachen. Die genauen gültigen und abgewiesenen LOCAL-Fälle
sowie CSV-, Historien- und Löschbestätigung stehen im vertieften Lehrgang.

**Speichern und Wiederöffnen:** ID, Fläche und Optionen des eingebetteten
Elements prüfen; getrennt davon kontrollieren, welche Datensätze tatsächlich
gespeichert wurden. Für die Wiederholung die richtige Definition, den richtigen
Datensatz und die noch ungespeicherte Arbeitskopie ausdrücklich benennen.

## Aus den Elementen eine Maske zusammenstellen

Die HGM-Seite 1 ist das gemeinsame Zielbild: ein Übersichtsbild, lesbare
Beschriftungen, zugeordnete BMK-Karten und eine klar getrennte Informationsfläche.
Die übrigen Elemente ergänzen einen kleinen lokalen Servicebereich dort, wo sie
eine echte Aufgabe haben. Nicht jedes Bibliothekselement muss in dieselbe Seite.

Abschlussprüfung: Kann ein Kollege Quelle, Bedeutung, Beschriftung und
Bearbeitungspunkt jedes eingebauten Elements erkennen? Nach dem Wiederöffnen
müssen Layout und Zuordnungen erhalten bleiben. Nicht angebundene Anzeigen
bleiben ausdrücklich nicht angebunden; kein PLC-Test wird vorgetäuscht.

Zurück zur [Basic-Unterlage](#/basic).


## Elemente bequem platzieren und gemeinsam gestalten (1.52.0)

Ein Element aus der Bibliothek auf die Layoutfläche ziehen. Unter der Maus
erscheint seine Vorschau; die linke obere Ecke folgt dem Zeiger. Loslassen
platziert es am Raster. Abbrechen oder außerhalb loslassen fügt nichts ein.
Doppelklick bleibt möglich. Größe anschließend an den Griffen ändern.

Markierte Elemente mit den **Pfeiltasten** zur nächsten Rasterlinie in der
gewählten Richtung bewegen, danach in Rastersprüngen (normal 10 Pixel).
**Alt + Pfeil** bewegt um einen Pixel ohne Einrasten. Ist beispielsweise x=23,
führt Rechts zu 30, Links zu 20. Eine Gruppe behält ihre relativen Abstände.
Ohne Auswahl scrollen die Pfeile weiterhin die Seite; im Textfeld bewegen sie
den Textcursor.

Mehrere gleiche Elementtypen mit Strg-Klick markieren. Gemeinsame
Ausrichtung, Schrift und Farben unter **Eigenschaften** wirken auf alle. Die
Auswahl bleibt bestehen; ein **Rückgängig** nimmt die Gruppenänderung zurück.
Kopien behalten eine eigene technische Identität und bleiben nach Speichern
und erneutem Öffnen neben ihrem Original erhalten.

## Vertiefung für komplexe Elemente

[Button Schritt für Schritt](#/button) · [RadioButton Schritt für Schritt](#/radio-button) · [Trend / XY](#/trend-1500) · [Rezepturen Schritt für Schritt](#/recipes)

## RadioButton: einen festen Wert einmal schreiben

Drei RadioButton-Elemente an dieselbe Integer-Variable binden und denselben
**Gruppennamen** vergeben. Unter **Auswahlwert (einmaliges Set)** nacheinander
100, 200 und 300 eintragen und **Rückschreiben** aktivieren. Jeder Klick schreibt
genau einmal. Loslassen, spätere PLC-Änderungen und die Markierung selbst
schreiben nichts. Die Markierung folgt dem gelesenen Wert; ist er z. B. 73,
ist keiner dieser drei Einträge ausgewählt. Dies ist keine PLC-Quittierung.

Normale Buttons können unter **Tastenverhalten = radio** denselben Gruppennamen
erhalten. Jeder behält seine Aktion, etwa **variable / set / 100**. Ein
angenommener Klick markiert ihn und hebt die Markierung der anderen auf; diese
bleiben anklickbar. Andere Gruppen sind unabhängig. Für Plus/Minus stattdessen
**add/subtract** und einen Zahlenwert verwenden; **repeat** wiederholt diesen
Aktionswert und endet beim Loslassen.


## Neue Lehrseiten direkt in der Console

Unter **05 Schulungszentrum** bleiben die drei bisherigen Sandkastenseiten
erhalten. **Page4 Buttons**, **Page5 RadioButton**, **Page6 Checkbox**,
**Page7 Slider** und **Page8 ProgressBar** ergänzen bedienbare LOCAL-Beispiele.
**Page9 Struktur: Baumansicht** ergänzt ein verschachteltes LOCAL-Objekt.
Ab 1.52.1 verwendet auch die echte Console-Navigation diesen vollständigen
Lehrkatalog. Die eigene Modulbezeichnung und Start-/Manual-/Run-Einstellungen
bleiben erhalten; erneutes Aktivieren bereits aktiver Seiten ist nicht nötig.
Neben jedem Element steht die erwartete Reaktion. Im QML Editor zeigt derselbe
Baustein seine Eigenschaften; die QML-Quelle enthält unmittelbar am Element
die Erklärung des Ziels, des Werts und des Tastenverhaltens.

Bei Checkbox können **Wert bei true**, **Wert bei false** und **Wert bei false
schreiben** konfiguriert werden. Beispielsweise 100/200 mit aktiviertem
Abwahlschreiben oder nur 500 mit deaktivierter Abwahl. Ohne Abwahlschreiben
bleibt der aktuelle Wert erhalten. Passt er weiterhin zum true-Wert, bleibt
auch die Markierung gesetzt. Links steht der gelesene Zahlenwert, rechts
die eigene Beschriftung. Externe Änderungen aktualisieren die Anzeige.
Auch zwei konfigurierte Werte aktivieren keinen dauernden Force.

Die Lehrwerte von Page4–Page8 liegen im zusätzlichen Interface **Schulungszentrum /
bedienbeispiele** als LOCAL-Werte im RAM. Keine PLC-Adresse und keine
automatische Schreibaktion beim Öffnen. Seiten, Interfacequelle und
Startregister gehören gemeinsam zur Lieferung; nach Installation Restart Apps.
Page9 definiert sein reines LOCAL-Beispiel direkt als `controller.parameterTree`
in der QML-Quelle; auch dort wird keine PLC-Adresse beschrieben.


![RadioButton-Lehrseite mit drei Auswahlwerten und zweitem LOCAL-Schreiber](images/lehrseite-radio-1520.png)

![Checkbox-Lehrseite mit gelesenen Zahlen und optionalem Abwahlschreiben](images/lehrseite-checkbox-1520.png)


## Zwei gemeinsame Zugriffsbedingungen

Für alle Elemente und F1–F8 gelten nur **Sichtbar ab** (Element und Wert sehen)
und **Bedienbar ab** (bedienen, schreiben, ausführen). Es gibt keine eigenen
zusätzlichen Lesbar-/Schreibbar-Felder. Die Modul-/Seitenrechte gelten zusätzlich.


## Anzeigeverbesserungen in 1.52.3

**ProgressBar:** Die konfigurierte Elementhöhe ist auf PC und Maschine dieselbe
Balkenhöhe. Unter **Balken und Hintergrund** lassen sich Balkenfarbe, Hintergrund,
Rahmen und Rundung wählen. Beispiele: HDH_GREEN, white oder #285ac4.

![ProgressBar als voller Balken mit unabhängigem LOCAL-Geber](images/progress-1523.png)

**Textwerte:** Anzeige-Nachkommastellen auf 2, 4 oder 5 setzen. Optional Nullen
auffüllen und Komma/Punkt wählen. Binäre Rechenreste wie 0.9400000000000001
werden nur für die Anzeige formatiert; die Variable wird nicht zurückgeschrieben.

![Slider mit kurzer REAL-Anzeige und unabhängigem Integer-Wert](images/slider-1523.png)

**Page9 / CFG:** CFG-Zweig lesen für `\CFG\CfgDisplayLanguage`; Einzelwert lesen
für `\CFG\CfgDisplayLanguage\plcErrorLanguage`. Ein tieferer vorhandener Pfad
kann eingegeben werden. Der bestehende ParameterBrowser prüft die Leserechte.
Öffnen, Aufklappen und Umschalten führen keinen Get aus. Offline meldet die
Ansicht fehlende native CFG-Livewerte. **LOCAL-Beispiel** führt zum RAM-Objekt zurück.

## Radio-LED und Bereiche · 1.52.4

Auf **Schulungszentrum / Page5** bleiben 100, 200 und 300 als einmalige Set-Werte
erhalten. **Bereiche aktivieren** schaltet von exaktem Vergleich auf die drei
benachbarten Bereiche. Die beiden Eingabefelder ändern LOCAL-Integer-Grenzen.
Bereich links, LED in der Mitte, Bedeutung rechts; die Bereichsbeschriftung kann
bei der Projektierung ausgeblendet werden. LED-Farbe, Deckkraft und Blinken
werden unabhängig vom Text und vom Klickwert eingestellt.

![LOCAL-Übung: Bereiche aus Variablen und drei verschiedenfarbige Radio-LED](images/radio-range-1524.png)

Die optionale BOOL-Freigabe bedeutet **true = Bereich**, **false = exakter Wert**.
Ohne Signal reicht die Hauptoption. Bei fehlenden gebundenen Daten wird keine
Aktivität bestätigt. Ein Klick schreibt einmal; der PLC bzw. ein Slider darf
danach jederzeit ändern. Ein Bereich je RadioButton genügt; beide Grenzen
sind einschließlich. Nicht überlappende Integer-Nachbarbereiche deshalb
beispielsweise als 0–32, 33–65 und 66–100 projektieren.

**Glättung aktivieren** ist standardmäßig aus. **Glättungszeit [ms]**, z. B.
500 oder 1200, verzögert beim LED das Ausschalten. Aktivierung bleibt sofort.
Die Anzeige erzwingt keinen Wert und schreibt nicht per Timer in die Variable.

## Gemeinsame Eigenschaften und Prüfungen

Die Eigenschaftengruppen werden nach der Aufgabe des ausgewählten Elements
gezeigt. Zusätzliche Felder liegen unter **Weitere: …**. Nicht jede nachfolgende
Funktion gehört zu jedem Typ; eine Progress-Bar benötigt beispielsweise keinen
Eingabeweg und eine Bildquelle keine Schriftgröße. Ein vorhandenes Feld zu
speichern beweist noch nicht seine Wirkung im verwendeten Laufzeitelement.

### Identität, Beschriftung, Lage und Gestaltung

| UI / technische Schlüssel | Projektierung und Prüfung |
| --- | --- |
| Technische ID / `id`, Elementtyp / `type` | Pro Seite eine eindeutige ID; Buchstabe am Anfang, danach Buchstaben/Ziffern/Unterstrich. Die Kopierfunktion vergibt eine eigene Identität. Der Typ bestimmt die wirksamen Eigenschaften. |
| Anzeigetext / `text`, TextDB / `TextDB_ID` | Lesbaren Ersatztext und bei Bedarf stabilen Sprachschlüssel angeben. Die TextDB-ID ist keine Variable. Bei BMK übersetzt sie die Beschreibung, nicht das Kennzeichen. |
| `description`, `descriptionTextDB_ID`, `tooltip`, `tooltipTextDB_ID` | Erklärung und Kurzhilfe bei dafür vorgesehenen Tasten-/QML-Quellen; Ersatztext und Schlüssel getrennt pflegen. Nicht voraussetzen, dass jedes freie Element eine Tooltip-Fläche besitzt. |
| X/Y, Breite/Höhe / `x`, `y`, `width`, `height` | Zahlen in der 1320 × 700 Arbeitsfläche; in verschachtelten Bereichen im jeweiligen Elternkoordinatensystem. Zoom ändert den Blick, nicht diese gespeicherten Werte. |
| Z / Ebene / `z` | Größere Ebene liegt innerhalb desselben Containers vorn; bei Gleichstand die spätere QML-Instanz. Ein Hintergrund kann −1 erhalten. Container bilden eine gemeinsame Ebene gegenüber anderen Bereichen. |
| Schrift / `fontFamily`, `fontSize`, `fontBold`, `fontItalic` | Schrift verfügbar halten, Größe 6–200 Pixel, Fett/Kursiv nur bei Bedarf. Die tatsächlich verwendete BMK-/Spezialdarstellung gesondert ansehen. |
| Textausrichtung / `textHorizontal`, `textVertical` | left/center/right und top/center/bottom. Längsten Ersatztext und Übersetzung mit derselben Elementgröße testen. |
| Farbe / `fillColor`, `borderColor`, `fontColor`, `activeColor`, `lineColor` | Flächen, Konturen, Texte, Aktivsignale und BMK-Verbindung getrennt gestalten. Semantische HDH-Farben folgen dem Theme; konkrete Farben bleiben konkrete Vorgaben. |
| Kontur / `borderWidth`, `borderStyle`, `radius` | Breite 0–20 Pixel; solid/dash/dot/double bei passenden Rahmen. Radius 0 ist eckig, große Radien werden auf die halbe Elementgröße begrenzt. |
| Markierung / `highlightColor`, `highlightTextColor` | Warn-/Auswahlfläche und deren Text; bei Edit insbesondere die bewusst gewählte highlight-Bereichsreaktion. Lesbarkeit beider zusammen prüfen. |
| Button-Bild / `source`, `icon`, `iconHorizontal`, `iconVertical` | Vorhandenes Bild/Icon wählen; Ausrichtung left/center/right bzw. top/center/bottom. Beim normalen Bildelement gilt nur dessen eigene Quelle. |

**Gestaltungsübung:** Ein Textelement mit langem Text und eine 2D-Fläche anlegen.
Farbe `HDH_TEXT` bzw. `HDH_PANEL` wählen, Schrift vergrößern und Radius ändern.
Helles/dunkles Theme prüfen; danach speichern und neu öffnen. Konkrete Farben
wie `#285ac4` oder `#80ffffff` unterscheiden sich von semantischen Tokens.
Ungültige Farbnamen oder beschädigte Hexwerte dürfen nicht unbemerkt in die
Seite übernommen werden.

**Mehrfachauswahl:** Strg-Klick markiert mehrere Elemente. Gemeinsame
Schrift-/Farbänderungen bei gleichen Typen prüfen, einmal rückgängig machen
und wiederholen. Kopie und Original müssen eigene IDs behalten. Vor **Löschen**
die benannten Ziele prüfen; Abbrechen/Escape lässt sie unverändert. Die
[Layout-Anleitung](#/layout-1540) erklärt zusätzlich gebundene Größen und
wiederholte Vorlagen; deren gesperrte Geometrie nicht durch Entfernen eines
Bindings umgehen.

### Datenquelle, Startwert, Lesen und Bedienen

| Felder | Vertrag |
| --- | --- |
| Variable / Signal / `plcVariable` | Vorhandenen skalaren Wert über **…** wählen. Der technische Feldname bedeutet nicht, dass die Quelle PLC sein muss: Speicherort LOCAL/PLC und Typ im Katalog prüfen. |
| Startwert / `value` | Gestaltung bzw. definierte Anfangsanzeige ohne frische Rückmeldung; kein allgemeiner Auftrag, beim Öffnen in die Quelle zu schreiben. Die besondere LOCAL-Edit-Anzeige ist im Edit-Abschnitt erklärt. |
| Werttyp / `valueType`, Pflichtwert / `required` | Typ und Annahmevertrag für die betreffenden Eingabeelemente. Eine Zeichenfolge `"100"` ist keine Integer-Zahl 100; BOOL und Zahl getrennt behandeln. |
| Eingabe zurückschreiben / `writeBack` | Nur zusammen mit vorhandenem Ziel, geeignetem Typ und aktueller Freigabe verwenden. Eine ausdrücklich benannte Funktion bleibt der gewählte Funktionsweg. Die Option allein erzeugt keinen Empfänger. |
| Datenmodell / `modelBinding`, Statische Daten / `model`, Tabellendatei / `tableFile` | Ganze Objekte/Listen und Dateien für Tabelle/Struktur; keine skalare Variable als vollständigen Baum ausgeben. Die jeweilige Typbeschreibung nennt den Quellenvorrang. |
| Sichtbar ab / `accessVisibleProfile` | Mindestprofil zum Sehen und Lesen des Elements. Unbekannte Profile sperren; Modul-/Seiten-/Elternrechte gelten zusätzlich. |
| Bedienbar ab / `accessOperateProfile` | Mindestprofil für Bedienung, Schreiben und Ausführen. Ein sichtbares Element kann trotzdem unbedienbar sein. |
| Sichtbarkeit / `visible`, `visibleBinding` | Feste Sichtbarkeit und optionaler BOOL-Pfad als zusätzliche Sichtbedingung. Für eine ausgeblendete Anzeige ist kein Messwert sichtbar. |
| Bedienfreigabe / `enabled`, `enabledBinding` | Feste Freigabe und optionaler BOOL-Pfad als zusätzliche Bedienbedingung. Das sichtbare Element kann gesperrt bleiben; diese UI-Sperre ist keine zertifizierte Maschinen-Sicherheitsfunktion. |

**Gültig und ungültig prüfen:** Zwei Anzeigen und einen LOCAL-Geber an dieselbe
Quelle binden. Nur durch bewusste Bedienung ändern, dann denselben Wert in
beiden Anzeigen lesen. Einen falschen/fehlenden Zielpfad nur in der eigenen
Kurskopie ausprobieren: Fehlende Quelle ist keine erfolgreiche Nullmessung.
Eine rein grafische Farbe oder ein projektierter Startwert kann fehlende
Rückmeldung nicht bestätigen. Bei Sperre die Ursache im Meldungsjournal lesen.
Ein Profilwechsel prüft die aktuell geltenden Rechte; die Sichtbarkeit der
Eltern kann das Kind zusätzlich verbergen.

### Text- und Farbschaltlisten vollständig verwenden

**Menü → Bearbeiten → Farb-/Textschaltlisten …** verwaltet benannte gemeinsame
Listen. Jede besitzt einen Anzeigenamen und eine stabile ID. Umbenennen des
Anzeigenamens ändert nicht die Zuordnung der Elemente. **Neu …** und
**Duplizieren …** erzeugen eine eigene Liste; **Liste speichern** übernimmt den
Listeninhalt gesondert vom Seitenspeichern. Eine geteilte Liste kann mehrere
Seiten beeinflussen; vor einer Änderung deren Verwendungen prüfen.

| Elementfelder | Wirkung |
| --- | --- |
| `textSwitchList`, `textSwitchIndexBinding` | Benannte Textliste und ganzzahliges Indexsignal; ohne Indexpfad bleiben Text/TextDB des Elements maßgeblich. |
| `fillColorSwitchList`, `fillColorSwitchIndexBinding` | Flächenfarbe aus eigener Farbliste. |
| `borderColorSwitchList`, `borderColorSwitchIndexBinding` | Rahmenfarbe aus eigener Farbliste. |
| `fontColorSwitchList`, `fontColorSwitchIndexBinding` | Schriftfarbe aus eigener Farbliste; bewusst von einer Textlisten-Schriftfarbe unterscheiden. |
| `highlightColorSwitchList`, `highlightColorSwitchIndexBinding` | Markierungsfläche aus eigener Farbliste. |
| `highlightTextColorSwitchList`, `highlightTextColorSwitchIndexBinding` | Text auf der Markierungsfläche aus eigener Farbliste. |

**LOCAL nachbauen:** Eine eigene Textliste `Kursstatus` mit Index 0 `Unbekannt`
und 1 `Bereit` anlegen, lesbare Ersatztexte und Schriftfarben wählen und
speichern. Am Textelement diese Liste und `iAuswahl` als Textlisten-Index
zuordnen. Mit einem LOCAL-Button 0 und 1 setzen: Die passenden Texte erscheinen.
Danach 73 setzen: Für den nicht vorhandenen Eintrag muss der verständliche
Fallbacktext des Elements greifen; es darf kein bestätigtes Bereit bleiben.

Bei Farblisten heißen die beiden Farben **Farbe 1/2**, bei Textlisten
**Schriftfarbe 1/2**. **Blinken** schaltet zwischen beiden; **Zeit 1/2 [ms]**
bestimmt die jeweilige Phase (je 25–60000 ms, Standard 500 ms). Zwei Phasen
von je 500 ms ergeben einen kompletten Zyklus pro Sekunde. Ohne Blinken gilt
die erste Farbe. Textzeilen besitzen zusätzlich Standardtext und TextDB-ID.
Jeder Index darf pro Liste nur einmal vorkommen; höchstens 1000 Zeilen pro
Liste und 200 Listen je Art werden angenommen. Löschen und Zeilenentfernung
bewusst bestätigen, Abbrechen kontrollieren; gemeinsam benutzte Listen nicht
unbemerkt aus anderen Seiten entfernen.

**Fehler und Persistenz:** Nicht gelesener Index, unbekannter Eintrag und
fehlende Liste sind verschiedene Ursachen für den statischen Fallback. Die
Schaltliste ist eine Darstellung, keine Schaltanforderung. Nach Speichern
und Wiederöffnen Listen-ID, Einträge, Blinkzeiten und sämtliche zugeordneten
Indexpfade vergleichen; anschließend Theme und Sprache wechseln.

### Python, Ereignisse und automatische Trigger einordnen

**Python-Funktion** (`function`) ist ein Methoden-/Funktionsname ohne Klammern.
Die Seitenquelle muss die passende ausführbare Funktion enthalten. Eine
controllergebundene Methode verwendet ihr Modell über `self._model`; eine
freie Seitenfunktion erhält `model` als Argument. `mainModel_sh` ist der
QML-Kontextname, kein automatisch vorhandener globaler Python-Name. Der
[Button-Lehrgang](#/button) zeigt den vollständigen Eingabe-/Speicherweg und
die eigentlichen Aktionsarten. Ein erzeugter Platzhalter ist noch keine
implementierte Maschinenfunktion.

Für anklickbare Texte, Flächen, Bilder, 3D-, Bild- und Textlisten ist eine
benannte Funktion eine zusätzliche bewusste Interaktion. Indexlisten übergeben
den gewählten Wert bzw. die Werteliste, Tabellen die aktivierte Zeile,
Eingabeelemente ihren geprüften Wert. Nicht allein vom vorhandenen generischen
Funktionsfeld auf einen passenden Klickhandler jedes Anzeigeelements schließen.

**Tatsächliche QML-Bindung** (`qmlBinding`) und **Tatsächliche QML-Aktion**
(`qmlAction`) beschreiben vorhandene Ausdrücke und vollständige Signalhandler
einer bearbeiteten QML-Quelle. Doppelklick öffnet den mehrzeiligen Editor.
Eigenschaftsbindung und Ereignis sind verschiedene Quellbereiche; eine Zahl
darf eine vorhandene Bindung nicht still ersetzen. Änderungen müssen nach dem
Speichern sowohl im Quelltext als auch in Live erkennbar bleiben.

**Automatischer Trigger** (`trigger`) benennt einen beobachteten Signalpfad;
`triggerMode` beschreibt `change`, `rising` oder `falling`. Dafür ist eine
Funktion erforderlich. `change` beobachtet Änderungen von BOOL, Zahl oder Text;
`rising` und `falling` erwarten BOOL oder endliche Zahlen. Null gilt als false,
eine andere Zahl als true. Text wie `"false"` ist kein BOOL-Ersatz für Flanken.

Die aktive sichtbare Seite prüft ihre Elemente einschließlich verschachtelter
Elemente und projektierter F1–F8 ungefähr alle **300 ms**. Der erste gültige
Wert setzt nur den Vergleichswert. Ein gehaltenes HIGH erzeugt keine neue
Flanke. Fehlende Quelle, neue Bindung/Funktion, verborgene Seite und Verlust
der Lese-/Bedienfreigabe dürfen keine nachgeholte Aktion erzeugen. Nach der
Rückkehr setzt der nächste gültige Wert wieder nur die Ausgangsbasis.

Ein Statusereignis ruft die Funktion einmal mit dem gelesenen Wert auf. Es
startet weder einen Impuls-/Repeat-Timer noch eine manuelle Halteanforderung;
das projektierte Tastenverhalten beschreibt die separate Bedienung. Der
Fokuswechsel des Fensters gibt manuelle Halteanforderungen frei, stoppt aber
nicht die Statusbeobachtung einer weiterhin sichtbaren und freigegebenen Seite.
Entwurfsansicht, Unsichtbarkeit und fehlende Rechte sperren den automatischen
Aufruf. Die Funktion muss den aktuellen fachlichen Zustand selbst prüfen.

**Grenze:** Kurze Pulse können zwischen zwei Prüfungen liegen. Der Trigger ist
kein verlustfreier PLC-Ereigniskanal und kein sicherheitsgerichteter Stopp.
Bei der Abnahme zwei getrennte Flanken, gehaltenen Pegel, fehlende Quelle,
Sicht-/Rechteentzug und erneutes Öffnen prüfen. Ein manuell funktionierender
Button beweist diesen automatischen Weg nicht.

### Gemeinsame Abschlusskontrolle

Für jedes der 20 Elemente dieselbe kleine Folge protokollieren: richtige
Quelle/Datei, verständlicher Normalzustand, ungültige oder fehlende Daten,
erlaubte oder gesperrte Bedienung und unabhängige Rückmeldung. Danach
**Speichern**, Seite schließen, erneut öffnen und denselben Fall wiederholen.
Bei handgeschriebener Quelle zusätzlich deren Bindungen und Logik vergleichen.

Projektierte Eigenschaften und Texte sollen dabei erhalten bleiben. Flüchtige
RAM-Werte, temporäre Viewer-Auswahlen und ein noch nicht gespeicherter
Dialogentwurf sind dagegen keine zugesagte dauerhafte Datenablage. PC-Projekt
speichern, Listen/Datensätze speichern, Dateien übertragen und einen
Maschinenzustand bestätigen sind vier getrennte Vorgänge. Der Prüfbericht
benennt, welcher dieser Wege tatsächlich ausgeführt wurde.
