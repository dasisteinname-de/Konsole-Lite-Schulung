# Rezepturen Schritt für Schritt

**Eine Definition beschreibt die Felder. Ein Datensatz enthält ihre Werte.**
Eine Arbeitskopie ist der gerade bearbeitete Stand. Diese drei Begriffe zuerst
trennen; dann werden die Bedienelemente der Rezepturansicht verständlich.

| Ebene | Beispiel | Aufgabe |
| --- | --- | --- |
| Definition | „Schmierung“ mit BOOLEAN-Freigabe, Menge, Zeit und Einheit | Namen, Datentypen, Defaults, Grenzen und Bindungen festlegen |
| Datensatz | „Produkt A“, „Produkt B“ | Je einen passenden Wertesatz speichern |
| Arbeitskopie | „Produkt A“ mit noch nicht gespeicherter Menge | Änderungen prüfen und bewusst speichern oder verwerfen |
| Maschinenwerte | Aktuell gelesene Werte des gewählten Ziels | Lesen und vergleichen; Übernahme ist eine getrennte Aktion |

## 1. Die beiden Rezepturenseiten finden

Im Modul **Rezepturen** gibt es **Rezepturen definieren** und **Rezeptur-Datensätze**.
Die erste Seite beschreibt die Struktur, die zweite bearbeitet konkrete Sätze.
Für das Nachbauen eine eigene LOCAL-Kurskopie verwenden; Bearbeiten setzt die
für das Projekt vorgesehenen Rechte voraus.

## 2. Eine kleine Definition anlegen

1. **Rezepturen definieren → + Neue Rezeptur** öffnen.
2. **Rezeptur-ID = SchmierungKurs**, **Text = Schmierung · Kurs** angeben.
   Die ID ist eine technische Zuordnung; der Text ist die Beschriftung.
3. Zunächst ein einziges Feld mit **+** anlegen, z. B. eine Menge.
4. **Datentyp**, **Default**, Einheit und passende Grenzen festlegen.
   BOOLEAN ist true/false, eine Ganzzahl bleibt eine Ganzzahl.
5. Nur bei einem vorbereiteten Ziel die Adresse unter **PLC-Variable wählen …**
   oder **CFG-Parameter wählen …** übernehmen. Ein ganzes Struktur- oder Arrayobjekt
   ist kein einzelnes skalares Rezepturfeld.
6. **Struktur speichern** wählen. Die Definition ist nun gespeichert;
   dieser Schritt schreibt keine Werte in die Maschine.

Eine neue Definition kann auch **Aus Parameterliste erstellen** verwenden.
Das übernimmt die Feldstruktur, nicht automatisch aktuelle Maschinenwerte als
neue Defaults. Den Weg erklärt [CFG · Parameterlisten](#/cfg-1500).

### Felder, Grenzen und Zielnummern nachbauen

Diese fünf Felder eignen sich als eigene LOCAL-/MOCK-Übung:

| Parameter-ID | Typ | Default | Grenzen / Zusatz |
| --- | --- | --- | --- |
| `Enabled` | BOOLEAN | true | BOOL-Freigabe der Kursdaten |
| `Menge` | REAL | 0,1 | 0 bis 5; Einheit l |
| `Wartezeit` | TIME | 0,25 | 0 bis 60; Einheit s ausdrücklich eintragen |
| `Versuche` | INTEGER | 2 | 0 bis 20 |
| `Hinweis` | STRING | Standard | Maximale Länge 120 |

Die technische ID beginnt mit einem Buchstaben, danach Buchstaben, Zahlen
oder `_`, höchstens 80 Zeichen. Feld-IDs müssen eindeutig sein; `Number` und
`Name` sind für den Datensatzaustausch reserviert. Pro Definition sind 1–500
Felder vorgesehen. `Clamping` ist als Definitionsname für die bestehende
Spannstellenansicht reserviert. Lesbarer Text, TextDB-ID, Beschreibung,
Gruppe und Einheit gehören zur Anzeige; die technische ID ordnet die Daten zu.

**Typprüfung:** INTEGER ist eine vorzeichenbehaftete 32-Bit-Ganzzahl; BOOL
ist keine Zahl. BOOLEAN nimmt true/false und die entsprechenden 1/0-Eingaben
an. REAL und TIME brauchen endliche Zahlen; Komma wird als Dezimaltrennzeichen
angenommen. Intern bleiben REAL/TIME als normalisierter Dezimaltext erhalten,
beim Maschinenweg werden sie gegebenenfalls numerisch umgesetzt. Eine Einheit
im Anzeigefeld führt keine automatische Sekunden-/Millisekundenumrechnung aus.
NaN, unendliche Werte, verletzte Grenzen und zu lange Texte werden abgewiesen.

Für die Übung können Maschinenadressen leer bleiben: MOCK verwendet den
separaten Simulationsspeicher. Reale Adressen über den vorbereiteten Picker
wählen. Unterstützt sind skalare Modellbindungen und `\CFG\…`-Parameter;
`{index}` ist der einzige Adressplatzhalter. Bei **Zielanzahl = 2**,
**Anzeige ab = 1**, **Index ab = 0** bedeutet sichtbares Ziel 2 den Index 1:
`Index = Ziel − Anzeige ab + Index ab`. Die Zielwahl ändert keinen Datensatz
und schreibt keinen Maschinenwert.

**Struktur später ändern:** Vor dem Speichern werden vorhandene aktive
Datensätze gegen die neue Struktur geprüft. Neue Felder erhalten Defaults;
entfernte Felder bleiben in historischen Ständen erhalten. Unpassende Typen
oder Grenzen verhindern das Speichern. Eine offene Arbeitssitzung der alten
Definitionsrevision wird als veraltet erkannt und muss neu geladen werden.

## 3. Einen Datensatz in der Projektablage speichern

1. **Rezeptur-Datensätze** öffnen und die eigene Definition wählen.
2. **+ Neu** erzeugt einen Satz aus den Defaults.
3. **Name = Standard**, **Nummer = 1** vergeben, Werte in der **Arbeitskopie** bearbeiten.
4. **Speichern** schreibt den Satz in die lokale SQLite-Ablage.
5. **Speichern unter …** erstellt bei Bedarf einen eigenen zweiten Datensatz.
6. Zwischen den beiden Sätzen wechseln und die Werte vergleichen.

**Speichern ist keine Maschinenübernahme.** Das ist eine der wichtigsten
Unterscheidungen dieses Elements. Die Auswahl in der Liste und eine noch
ungespeicherte Arbeitskopie sind ebenfalls getrennte Zustände.

## 4. Was die Schaltflächen bedeuten

| Schaltfläche | Wirkung |
| --- | --- |
| `+ Neu` | Neue Arbeitskopie mit Defaultwerten |
| `Speichern` | Arbeitskopie in der Datensatzablage speichern |
| `Speichern unter …` | Eigenen neuen Datensatz erstellen |
| `Umbenennen` | Den vorhandenen Datensatz umbenennen |
| `Neu laden` | Gespeicherten Stand erneut in die Arbeitskopie laden |
| `Vergleichen` | Maschine lesen, ohne die Arbeitskopie zu ersetzen |
| `↑ Aus Maschine` | Gelesene Maschinenwerte in die Arbeitskopie übernehmen |
| `↓ In Maschine` | Ausdrückliche Übernahme mit aktuellem Vergleich und anschließender Prüfung |
| `Historie` | Frühere gespeicherte Stände anzeigen bzw. als Arbeitskopie laden |
| `Import / Export` | Datensätze über CSV austauschen |
| `Löschen` | Den gewählten Datensatz nach Bestätigung entfernen |
| `?` | Die Bedeutung der Bedienung direkt in der Ansicht lesen |

Wenn ein Wechsel ungespeicherte Arbeit verlieren würde, erscheint eine
Bestätigung. Beim ersten Lernen reichen Anlegen, Bearbeiten, Speichern,
Speichern unter und erneutes Laden vollständig aus.

**Vor `+ Neu` vorhandene Änderungen ausdrücklich speichern.** Im aktuellen
Datensatzformular ruft diese Taste die neue Arbeitssitzung unmittelbar auf;
die sonst vorhandene Verwerfen-Bestätigung ist dort nicht durchgängig
vorgeschaltet. Bei Definitions-/Datensatzwechsel, Neu laden, Aus Maschine
und Historiewahl schützt der entsprechende Wechselweg die schmutzige Kopie.

### Auswahl, Revision und ungültige Eingaben

Die Definitions-ID wählt den Feldvertrag. Die **Datensatznummer** ist eine
positive Nummer innerhalb dieser Definition; die interne Datenbank-ID ist
eine andere Zuordnung. Name (1–120 Zeichen) und Nummer müssen innerhalb
derselben Definition eindeutig sein. „Speichern unter“ braucht einen neuen
Namen und eine neue Nummer. Die gespeicherte **Revision R…** erkennt
zwischenzeitliche Änderungen; ein veralteter Stand überschreibt keinen neuen.

Eine fehlerhafte Feldeingabe darf in der Arbeitskopie sichtbar bleiben, damit
sie korrigiert werden kann. Roter Fehlerzustand bzw. ungültige Werte sperren
Speichern und Übertragen. `editValue()` kann trotzdem true melden, weil die
Eingabe in den Entwurf übernommen wurde; erst `state.valid` bestätigt die
Gültigkeit aller Felder. **Umbenennen** ändert den Namen des gespeicherten
Datensatzes; offene Werteänderungen werden dadurch nicht mitgespeichert.

### Lesen, vergleichen und ausdrücklich übernehmen

1. Definition, Datensatz und Zielnummer prüfen. Die Anzeige benennt
   **SIMULATION** bzw. **MASCHINE**; MOCK-Daten sind keine PLC-Rückmeldung.
2. **Vergleichen** lesen lassen: Die Spalte **Maschine** wird aktualisiert,
   die **Arbeitskopie** bleibt unverändert. Abweichungen werden markiert.
3. **↑ Aus Maschine** ersetzt dagegen die Arbeitskopie durch die gelesenen
   Werte. Dadurch ist noch kein Datensatz gespeichert. Bei Bedarf unter
   neuem Namen speichern, damit der bisherige Sollsatz erhalten bleibt.
4. Vor **↓ In Maschine** Werte, Ziel und Abweichungszahl prüfen. Ohne vorherige
   Maschinenlesung führt der erste Tastendruck zunächst einen Vergleich aus;
   erst den angezeigten Vergleich prüfen und den Schreibauftrag erneut wählen.
5. Die Bestätigung ist an den aktuellen Sitzungstoken gebunden. Änderungen
   an Arbeitskopie, Ziel oder Lesestand verlangen eine neue Bestätigung.
6. Unmittelbar vor dem Schreiben wird die Maschine noch einmal gelesen.
   Weicht sie vom Vergleich ab, lautet die Rückmeldung **neu vergleichen**.
7. Geänderte Felder werden einzeln geschrieben und jeweils zurückgelesen;
   anschließend folgt ein Abschlussvergleich aller Werte.

**Ein Teilfehler ist kein Rollback:** Bereits angenommene Werte werden nicht
automatisch auf den alten Stand zurückgesetzt. Die Sitzung wird als
fehlgeschlagen gesperrt; Ursache und tatsächlichen Maschinenstand prüfen,
erneut lesen/vergleichen und erst dann einen neuen Auftrag vorbereiten.
Ein Erfolgstext bedeutet bestätigte Rezeptwerte, keine bestätigte
mechanische Bewegung. Unsichtbare Felder gehören weiterhin zum Wertesatz.
**Wert schreibgeschützt** verhindert das direkte Editieren dieses Feldes;
es ist keine allgemeine Sperre gegen die Übernahme eines bereits gespeicherten
Feldwerts auf die Maschine.

### Historie, CSV und Löschen

**Historie** enthält bis zu 100 frühere gespeicherte Ereignisse des gewählten
Datensatzes. Eine Historiewahl lädt die damaligen **Werte** in die Arbeitskopie;
sie ändert weder den aktuellen gespeicherten Namen noch automatisch Datenbank
oder Maschine. Danach separat speichern oder einen Übernahmeweg vorbereiten.

**Export** bietet im Formular alle aktiven Datensätze der Definition als Text
an. Erst **Datei speichern** schreibt eine `.csv`-Datei. CSV verwendet Semikolon
und die Spalten `Number;Name;` plus **alle technischen Parameter-IDs**. Beispiel:

```csv
Number;Name;Enabled;Menge;Wartezeit;Versuche;Hinweis
1;Standard;true;0.1;0.25;2;Standard
2;Kurs langsam;true;0.05;1;3;Prüfung
```

Text mit Semikolon muss CSV-gerecht zitiert sein. Import erwartet genau die
passenden, eindeutigen Spalten, vollständige Zeilen und gültige Werte. Alle
Zeilen werden vor der Übernahme geprüft. Gleiche **Nummer und gleicher Name**
erhalten eine neue Revision; kollidiert nur einer davon mit einem anderen
Datensatz, wird der Import abgewiesen. Import schreibt keine Maschine und
lädt nicht automatisch den importierten Satz in eine bereits offene Kopie.
Dateilesen unterstützt UTF-8 mit/ohne BOM und als Rückfall Windows-1252,
höchstens 5 MB; Dateischreiben verwendet UTF-8 mit BOM.

**Löschen** verlangt im Formular eine Bestätigung. Datensatz bzw. Definition
wird in SQLite ausgeblendet; Historie bleibt erhalten. Daraus folgt kein
allgemeiner „Gelöschtes wiederherstellen“-Knopf. Für eine Wiederherstellung
den vorgesehenen Service-/Sicherungsweg verwenden, nicht Dateien blind ersetzen.

## 5. Eine Rezepturansicht in die eigene Maske einbetten

Im QML Editor das Element **Rezeptur** platzieren und genügend Fläche vorsehen
(mindestens 480 × 320 Pixel). **Rezeptur-ID** wählt eine vorhandene technische
Definition; leer bietet die vorhandenen Komponenten an. Das Einfügen der Ansicht
erzeugt weder eine Definition noch einen Datensatz.

Unter **Weitere: Rezepturbedienung → Rezeptur-Bedienung** können sichtbare
Funktionen begrenzt werden. Beispiel für eine lesende Ansicht:

```json
{"delete": false, "readOnly": true}
```

Diese Optionen beschreiben die Bedienoberfläche. Die tatsächlichen Rechte
und die Zielprüfung bleiben zusätzlich wirksam. Die frühere feste
Clamping-Spannstellenmaske und die allgemeine Komponentenrezeptur sind
unterschiedliche Ansichten; eine neue Rezeptur-ID ist kein neuer Clamping-Typ.

### Alle verfügbaren Ansichtsoptionen

Die Aktionsschalter `new`, `save`, `saveAs`, `rename`, `delete`, `read`,
`write`, `reload`, `compare`, `history`, `import`, `export`, `help` sind
standardmäßig **true**. Ebenso die Sichtbarkeitsschalter `showDefinition`,
`showRecipeNumber`, `showRecord`, `showNumber`, `showTarget`, `showStatus`,
`showFilter`, `showUnit`, `showMachine`, `showDescription`.
`confirmWrite` ist **true**; `readOnly`, `changesOnly` und `sortByName`
sind **false**. Jede Option benötigt einen JSON-Boolean, keinen Text `"false"`.

`readOnly` verhindert die schreibende Bedienung dieser Ansicht; Lese-,
Vergleichs-, Reload-/Historie- und Exportwege können weiterhin angeboten
werden. Ausgeblendete Schaltflächen ändern keine Backendrechte. Der
Schreibweg prüft Autorisierung, Transport und Maschinenfreigabe zusätzlich.
In der Editor-Entwurfsansicht ist die Rezepturbedienung deaktiviert.
Mehrere Ansichten derselben Definition besitzen getrennte Arbeitskopien.

## 6. Häufige Fragen

| Frage | Erklärung |
| --- | --- |
| Warum ist die Ansicht leer? | Zuerst prüfen, ob eine passende Definition und Datensätze existieren. Das Element erfindet keine Daten. |
| Warum ändert Speichern die Maschine nicht? | Es speichert den Datensatz. „In Maschine“ ist ein eigener Weg. |
| Warum steht ein anderer Wert in „Maschine“ und „Arbeitskopie“? | Die beiden Spalten machen diesen Unterschied ausdrücklich sichtbar. |
| Warum verlangt die Übernahme einen aktuellen Vergleich? | Zwischenzeitliche Änderungen anderer Schreiber sollen erkannt werden. |
| Warum ist das Bearbeiten gesperrt? | readOnly-Option, Feldschutz, Rechte und Zustand der Definition prüfen. |

Beim Unterricht immer benennen: **Welche Definition? Welcher Datensatz?
Welche Arbeitskopie? Welches Ziel?** Damit bleibt auch ein umfangreicher
Rezeptursatz nachvollziehbar.

## 7. Ein eigenständiger Rezeptur-Button mit aufrufbarer Funktion

Ein **Button mit Aktionsart recipe** und ein **Rezeptur-Ansichtselement** sind
verschiedene Dinge. `recipeDefinition` wählt die Definition einer Ansicht.
Eine freie Taste erhält ihre eindeutige Auswahl hier im **Aktionswert** und
ruft eine vorhandene **Python-Funktion** auf. Der aktuelle Vertrag hat keine
automatische Funktion „Rezept laden“ nur aufgrund des Aktionsnamens.

### Eine gespeicherte Kursrezeptur kopieren

Voraussetzung: Definition **SchmierungKurs** und gespeicherter Satz
**Standard / Nummer 1** aus den Abschnitten oben. **Kurskopie / Nummer 3**
darf noch nicht existieren. Taste mit `recipe`, Funktion **copyRecipeDataset**,
Verhalten **command** und folgendem JSON-Aktionswert projektieren:

```json
{"definition":"SchmierungKurs","sourceNumber":1,"targetNumber":3,"targetName":"Kurskopie"}
```

In die zu dieser QML-Seite gehörende Python-Datei außerhalb der
Controllerklasse einfügen:

```python
def copyRecipeDataset(model, value=None, konsole=None):
    """Einen gespeicherten Satz in SQLite kopieren; keine Maschinenübernahme."""
    if not isinstance(value, dict):
        raise ValueError("Definition und Datensatznummern als JSON-Objekt wählen")
    for key in ("sourceNumber", "targetNumber"):
        if type(value.get(key)) is not int or value[key] < 1:
            raise ValueError(key + ": positive Ganzzahl erforderlich")
    definition = value.get("definition", "")
    service = getattr(konsole, "recipeController", None)
    if service is None:
        raise ValueError("Rezepturdienst ist im Projekt nicht installiert")
    session = service.componentSession(definition)
    if session is None:
        raise ValueError(service.componentError())
    try:
        record = next((row for row in session.state["records"]
                       if row["number"] == value["sourceNumber"]), None)
        if record is None:
            raise ValueError("Quelldatensatz fehlt in " + definition)
        if not session.loadRecord(record["id"]):
            raise ValueError(session.state["message"])
        if not session.saveRecord(value.get("targetName", ""),
                                  value["targetNumber"], True):
            raise ValueError(session.state["message"])
        return "Kurskopie in SQLite gespeichert; Maschine unverändert"
    finally:
        session.dispose()
```

Der Handler verwendet eine **eigene kurze Sitzung**. Er überschreibt nicht die
ungespeicherte Arbeitskopie eines eingebetteten Rezepturfensters. Nach Erfolg
erscheint Nummer 3 in dessen Datensatzkatalog; zum Bearbeiten dort bewusst
auswählen. Die Sitzung wird auch bei Fehlern freigegeben. Ein zweiter Klick
mit demselben Zielnamen/Nummer wird als Kollision abgewiesen. Kein Repeat
verwenden. `False` wird ausdrücklich geprüft und als Ausnahme weitergegeben,
damit die Taste keinen fehlgeschlagenen Speichervorgang als angenommen meldet.

Ein Button für **Maschinenübernahme** darf dieses Kopierbeispiel nicht durch
einen blinden `writeMachine`-Aufruf ersetzen: Er braucht eine dauerhaft
zugeordnete Sitzung, sichtbaren Ziel-/Wertevergleich und den bestätigten
aktuellen Token. Dafür ist zunächst die eingebaute Rezepturansicht vorgesehen.

## 8. API-Vertrag für vorbereitete Seitenfunktionen

Der installierte Konsolenowner stellt `konsole.recipeController` bereit.
Diese API gehört zum projektierten Rezepturbaustein; fehlt er, muss die Taste
sichtbar abbrechen. Nicht für jeden Klick einen neuen Datenbankcontroller oder
einen eigenen Maschinenadapter erzeugen.

| Controller-Aufruf | Rückgabe / Wirkung |
| --- | --- |
| `componentDefinitions()` | Liste der vorhandenen Definitionen; keine Datensatz-/Maschinenänderung |
| `definitionDocument(name)` | `{ok, document}` oder `{ok:false, error}`; Bearbeitungsautorisierung nötig |
| `saveDefinition(jsonText, revision)` | Geprüfte Struktur speichern, `{ok, document}`; Revision 0 nur bei neuer ID |
| `deleteDefinition(name, revision)` | Definition ausblenden; UI muss vorher bestätigen |
| `componentSession(name)` | Neue eigene Sitzung oder `None`; Ursache mit `componentError()` |
| `exportComponentCsv(name, recordId)` | `{ok, text}`; `recordId=0` exportiert alle aktiven Sätze |
| `importComponentCsv(name, text)` | `{ok, message}` oder Fehler; autorisiert und transaktional, keine Maschine |
| `readCsvFile(path)` / `writeCsvFile(path, text)` | Ergebnismap; `.csv` und Autorisierung prüfen, Fehler als `error` |

| Sitzungsaufruf | Rückgabe / Wirkung |
| --- | --- |
| `newRecord()` | bool; Defaults als neue Kopie, noch nicht gespeichert |
| `loadRecord(internalId)` | bool; Satz derselben Definition in diese Kopie laden |
| `editValue(fieldId, value)` | bool für Entwurfsannahme; `state.valid` zusätzlich prüfen |
| `saveRecord(name, number, saveAs)` | bool; SQLite, Revision und Eindeutigkeit prüfen; `saveAs=True` erzeugt neuen Satz |
| `renameRecord(name)` / `deleteRecord()` | bool; gespeicherten Satz umbenennen/ausblenden; vorherige UI-Bestätigung verantwortet der Aufrufer |
| `restoreHistory(historyId)` | bool; historische Werte nur in diese Kopie laden |
| `selectTarget(displayNumber)` | bool; Ziel prüfen, alten Maschinenvergleich verwerfen |
| `readMachine(False)` | bool; lesen und Vergleich aktualisieren, Kopie bleibt |
| `readMachine(True)` | bool; lesen und Kopie ersetzen; nicht automatisch speichern |
| `writeMachine(token)` | bool; aktuellen Vergleich, Token, Freigaben und Rücklesen prüfen |
| `dispose()` | Sitzung und ihre Signalverbindungen freigeben; keine Datensatzlöschung |

Nach booleschen Aufrufen immer auch `session.state` auswerten: `ok`,
`message`, `valid`, `dirty`, `failed`, `stale`, `recordId`, `revision`,
`slot`, `token`, `machineRead`, `changeCount`, `canWrite`.
Eine neue Sitzung beginnt mit Defaults, ohne ausgewählten Datensatz und ohne
Maschinenvergleich. Erfolgreiche Operationen erneuern den Token. Fehler sind
keine Erlaubnis, denselben Maschinenauftrag blind zu wiederholen.

**Realer Schreibvertrag:** Editorautorisierung plus konfigurierte
Maschinenfreigaben. Die mitgelieferte Transportkonfiguration hat
`transport=AUTO`, `allowWrites=false`, `requiredBindings={}`. AUTO wählt
abhängig vom Betriebsmodus MOCK oder TNC; eine reale Übernahme bleibt ohne
ausdrückliche Schreibfreigabe und bestätigte Bedingungen gesperrt. MOCK
verwendet seinen eigenen Simulationsspeicher. `context.`-Bindings sind keine
Maschinen-Schreibziele. Die fachliche Freigabe eines realen Ziels gehört zur
Stationsprojektierung und wird nicht durch einen sichtbaren Button ersetzt.

## 9. Abnahmeszenarien für die eigene Rezepturmaske

1. Definition mit den fünf Typen speichern; Neustart; Struktur und Defaults prüfen.
2. Satz 1 speichern, unter neuer Nummer/Namen kopieren; Quelle bleibt unverändert.
3. Ungültige Zahl eingeben: Fehler sichtbar; Speichern/Übertragen gesperrt;
   Korrektur wieder möglich. Eine alte Revision darf eine neuere nicht ersetzen.
4. Vergleich lesen: Arbeitskopie bleibt; Aus Maschine: Kopie ändert sich,
   Datenbank bleibt bis zum separaten Speichern unverändert.
5. Ziel wechseln: alter Vergleich darf nicht als Bestätigung für das neue Ziel dienen.
6. Token nach Bearbeitung veralten lassen: Übernahme ablehnen, neu vergleichen/bestätigen.
7. Externe Maschinenänderung zwischen Vergleich und Auftrag: Schreibbeginn ablehnen.
8. Schreib-/Rücklesefehler simulieren: Teilfehler benennen, keine Erfolgsanzeige
   oder automatische Wiederholung/behaupteten Rollback erzeugen.
9. Historie laden und CSV exportieren/importieren: nur die ausdrücklich gewählte
   Ablage ändern; keine Maschine. Falsche zweite CSV-Zeile verhindert den Gesamtimport.
10. Eingebettete und kurze Button-Sitzung parallel: getrennte Kopien; neue
    Datensätze erscheinen im Katalog. Fehlender Dienst und Namenskollision
    liefern sichtbare Fehler. Löschen und Verwerfen abbrechen erhält die Daten.

Quellvertrag: Rezepturbaustein `backend/controller.py`, `component_session.py`,
`components.py`, `model.py` und `QML/ComponentRecipeView.qml`;
Ansichtsoptionen zusätzlich `System/EDITOR/editor_extensions.py`.
Speicher-, Bedien- und Transportprüfung sind unterschiedliche Abnahmen.
