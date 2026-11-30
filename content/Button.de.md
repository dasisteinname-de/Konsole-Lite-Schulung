# Button Schritt für Schritt

**Zuerst festlegen, was die Taste tut. Danach festlegen, wann sie es tut.**
Diese zwei Entscheidungen erklären die meisten Eigenschaften einer Taste.
Die Beispiele stehen fertig auf **Schulungszentrum / Page4** und verwenden
LOCAL-Werte im RAM.

![Die aktuelle Button-Lehrseite mit einmaligem Set, Rechnen und verschiedenen Tastenverhalten](images/buttons-lesson-1524.png)

## 1. Zwei Fragen statt einer langen Eigenschaftsliste

| Frage | Eigenschaft | Beispiel |
| --- | --- | --- |
| Was soll geschehen? | **Aktionsart** | Variable ändern, Seite wechseln oder Python aufrufen |
| Wann und wie oft? | **Tastenverhalten** | Einmal klicken, solange gedrückt, Impuls oder Wiederholung |

Eine Beschriftung wie „+5“ beschreibt die Absicht für den Bediener. Sie erzeugt
noch keine Rechenaktion. Erst **Aktionsart = variable**, **Variablenoperation = add**
und **Aktionswert = 5** stellen diese Wirkung ein.

## 2. Die Aktionsart bewusst wählen

| Aktionsart | Bedeutung | Was zusätzlich nötig ist |
| --- | --- | --- |
| `none` | Keine Aktion vorsehen | Führt auch einen erhaltenen Funktionsnamen nicht aus; die freie Taste bleibt gesperrt, der F-Slot ohne Aktion |
| `variable` | Eine gebundene Variable ändern | Variable, Operation und gegebenenfalls Aktionswert |
| `navigate` | Eine andere Seite oder Modulansicht öffnen | Navigationsziel und Zielart |
| `python` | Eine Seitenfunktion aufrufen | Vorhandene Python-Funktion, Name ohne Klammern |
| `unit` | Auftrag an den angeschlossenen Unit-Executor einreihen | Gespeicherte Unit, erlaubte Aktion, Parameter, Timeout; nur `command` |
| `recipe` | Benannte Seitenfunktion mit eindeutig gewählter Definition aufrufen | `copyRecipeDataset` und der JSON-Aktionswert aus [Rezepturen](#/recipes) |
| `sequence` | Benannte Seitenfunktion für einen ausdrücklichen Kettenweg aufrufen | `openSequenceView` unten öffnet nur eine Beobachtungsseite, startet keine Kette |
| `dialog` | Benannte Seitenfunktion für eine Dialogseite aufrufen | `openServiceDialog` unten |
| `message` | Benannte Seitenfunktion für eine Meldung aufrufen | `showStatus` unten; der Aktionsname allein veröffentlicht keinen Text |
| `acknowledge` | Benannte Seitenfunktion für genau eine Quittierung aufrufen | `acknowledgeLocal` unten; keine allgemeine Maschinenquittierung |
| `reset` | Benannte Seitenfunktion für einen benannten Reset aufrufen | `resetLocal` unten; kein pauschaler Maschinenreset |

Die Auswahl eines Namens richtet noch keinen fehlenden Controller ein.
Für die ersten Übungen genügen **variable**, **navigate** und **python**.
Die anderen Aktionsarten gehören zu einem bereits vorbereiteten Projektablauf.
Der Editor zeigt die zur gewählten Aufgabe passenden Felder.

Für `recipe`, `dialog`, `message`, `acknowledge`, `sequence` und `reset` gibt
es derzeit keinen zusätzlichen eingebauten Dispatcher: Sie benutzen den
Seitenfunktionsweg. Die [Funktionsbeispiele](#/button/button.10-aufrufvertrag-und-vollstandige-funktionsbeispiele)
zeigen die konkreten Aufrufe. Die Aufnahme
oben stammt aus 1.52.4; die Verträge hier sind am Quellstand für 1.54 geprüft.

## 3. Eine Zahl einmal setzen

1. Eine **Button**-Taste auf einer LOCAL-Übungsseite platzieren.
2. **Anzeigetext** auf `Set 100` setzen.
3. **Aktionsart = variable** wählen.
4. Unter **Variable / Signal** über **…** die LOCAL-Integer-Variable `iTaste`
   aus `Schulungszentrum / bedienbeispiele` auswählen.
5. **Variablenoperation = set**, **Aktionswert = 100** einstellen.
   Der Wert ist eine Zahl, kein Text in Anführungszeichen.
6. **Tastenverhalten = command** wählen. Für die direkte Variablenaktion
   bleibt **Python-Funktion** leer.
7. Speichern, Live öffnen und einmal drücken. `iTaste` zeigt 100.
8. Loslassen. Der Wert bleibt 100; es gibt keinen automatischen Rücksetzschritt.

**Die fertige Page4 macht genau diesen Ablauf sichtbar.** Sie enthält außerdem
eine Wertanzeige, sodass die Aktion nicht nur am Tastentext beurteilt wird.

## 4. set, add und subtract unterscheiden

Ausgangswert für die folgende Tabelle: **20**.

| Operation | Aktionswert | Ergebnis eines Klicks | Bedeutung |
| --- | ---: | ---: | --- |
| `set` | 5 | 5 | Den festen Zielwert schreiben |
| `add` | 5 | 25 | Zum aktuell gelesenen Wert addieren |
| `subtract` | 5 | 15 | Betrag des Aktionswerts abziehen |
| `subtract` | −5 | 15 | Auch hier wird der Betrag 5 abgezogen |
| `set` | −777 | −777 | Auch ein negativer Festwert ist eine Zahl |

Bei add/subtract müssen aktueller Eingang und Betrag numerisch sein.
Ein unbekannter Eingang ist keine Null. Bei einer BOOL-Variable ist Rechnen
nicht die passende Operation; dort sind Set und Umschalten die normalen Fälle.

## 5. Das Tastenverhalten verstehen

| Verhalten | Beim Bedienen | Nach Loslassen / Ablauf |
| --- | --- | --- |
| `command` | Ein angenommener Klick übergibt einmal den Aktionswert, standardmäßig `null` | Kein zusätzliches Set |
| `repeat` | Beim Drücken ausführen; nach **Wiederholverzögerung** regelmäßig wiederholen | Loslassen beendet die Wiederholung |
| `toggle` | Direkte Variable: aktuellen BOOL-Wert negieren. Eigene Funktion: erhält `None` und muss den Wechsel selbst bestimmen | Der neue Zustand bleibt, bis ein anderer Schreiber ändert |
| `momentary` | Eine BOOL-Anforderung gilt während des Drückens | Loslassen / Abbruch nimmt die eigene Anforderung zurück |
| `pulse` | Eine BOOL-Anforderung starten | Nach **Impulsdauer** zurücknehmen |
| `longPress` | Erst nach der projektierten Haltezeit einmal ausführen | Ein kurzer Klick führt die Aktion nicht aus |
| `radio` | In der gleichnamigen lokalen Tastengruppe eine Taste markieren | Eine andere angenommene Taste löst diese Markierung ab |

Für eine **normale Zahlenaktion mit Wiederholung**: `variable`, `add`, Betrag 1,
`repeat`. Verzögerung 1500 ms und Intervall 500 ms bedeuten: sofort +1, danach
nach 1,5 s weiter alle 0,5 s +1. Loslassen beendet den Repeat und setzt die Zahl
nicht zurück. Repeat und set sind ebenfalls möglich: derselbe Festwert wird
wiederholt geschrieben.

**Momentary und Pulse** verwenden beim direkten Variablenweg BOOL-Anforderungen.
Sie sind nicht das richtige Verhalten, um eine Zahl 100 einmal zu setzen.
Dafür `command` verwenden. Ein einmaliges Set ist kein Force.

Auf Page4 sind die Zeiten absichtlich anders: Repeat startet nach **600 ms**
und wiederholt alle **150 ms**, der Puls dauert **300 ms**, LongPress **800 ms**.
Die Kommentare neben den Tasten beschreiben die erwartete Wirkung vollständig.

Die allgemeinen Defaults sind Puls **300 ms**, Repeat **500/150 ms** und
LongPress **800 ms**. Alle Zeiten müssen mindestens **25 ms** betragen.
`python`, `command`, leere Funktion, Aktionswert `null` und Operation `set`
sind die Ausgangseinstellungen einer neuen Taste; sie ist damit noch unbelegt.

## 6. Navigation: die Taste wechselt die Ansicht

1. **Aktionsart = navigate** wählen.
2. Zielmodul und Zielseite bzw. die angebotene Zielart einstellen.
3. Die Beschriftung so wählen, dass das Ziel erkennbar ist, z. B. `Zur Diagnose`.
4. Speichern und in Live prüfen: Die gewünschte Seite öffnet sich.

Dafür ist keine zusätzliche Python-Seitenfunktion erforderlich. Eine
Navigationsaktion ändert die Ansicht, keine Prozessvariable. Ein ausgeblendetes
oder nicht freigegebenes Ziel wird dadurch nicht zugänglich.

## 7. Python: eine vorhandene Funktion aufrufen

**Aktionsart = python** wählen und den Methodennamen der vorgesehenen Seitenfunktion
ohne Klammern eintragen. Die Funktion muss in der zur Seite gehörenden Python-Datei
vorhanden und ausführbar sein. Die Taste beschreibt den Aufruf, Python enthält
seine tatsächliche Logik. Das [Grundkonzept](#/concept) zeigt die beiden Dateien.

Eine eingetragene Python-Funktion kann auch einen eigenen Eingabeweg übernehmen.
Beim [einmaligen Setzen einer Zahl](#/button/button.variable.set) bleibt das
Funktionsfeld leer. Für jede Taste den passenden Eingabeweg wählen.

## 8. Radio bei Button ist nicht dieselbe Rückmeldung wie RadioButton

Normale Buttons mit `radio` behalten je ihre Aktion und markieren die zuletzt
angenommene Taste derselben Gruppe. **RadioButton** kann dagegen seine Markierung
aus dem tatsächlich gelesenen Zahlenwert oder Bereich ableiten. Soll ein später
bewegter Slider die Markierung bestimmen, den [RadioButton-Lehrgang](#/radio-button) verwenden.

## 9. Prüfen, bevor man es als fertige Maske zeigt

- Erst Set 100, danach +5, danach −10: die Anzeige muss 95 ergeben.
- Repeat drücken und loslassen: nach Loslassen darf die Zahl nicht weiterlaufen.
- Andere Quelle ändern: die Wertanzeige muss deren tatsächlichen Wert zeigen.
- Speichern, Seite wechseln und erneut öffnen: Variable, Operation und Zeiten vergleichen.
- Bei abgewiesener Aktion die Rückmeldung lesen: Datentyp, Quelle, Funktion und Rechte prüfen.

Farbe, Text, Position, Größe und **Sichtbar ab / Bedienbar ab** bleiben eigene
Projektierungsaufgaben. Die Farbe einer Taste bestätigt noch keinen Maschinenzustand.

## 10. Aufrufvertrag und vollständige Funktionsbeispiele

### Datei, Argumente und Rückgabe

Zur Seite `Module/Bereich07/PAGES/Page1.qml` gehört
`Module/Bereich07/CTRL/page1.py`. Freie Funktionen stehen **außerhalb** der
Controllerklasse und haben diesen Vertrag:

```python
def showStatus(model, value=None, konsole=None):
    """Lesende Kursmeldung; keine Maschinenaktion."""
    return "LOCAL-Kursseite ist erreichbar"
```

Taste `python` oder `message`, Funktion **showStatus** ohne Klammern,
`command`, Aktionswert leer. Der Aufruf erhält das bereits vorhandene Modell,
den Aktionswert und den Konsolenowner. `mainModel_sh` ist kein automatisch
vorhandener Python-Globalname. Die Wörterbücher werden beispielsweise mit
`model.modules["Schulungszentrum"].interfaces["TastenKurs"]` angesprochen.

Eigene öffentliche Methoden einer `LitePageController`-Unterklasse sind
ebenfalls möglich. Ohne Aktionswert kann eine Methode ohne Argument aufgerufen
werden; bei einem Wert benötigt sie einen Wertparameter. Führendes `_` und
geerbte Framework-Methoden sind keine Elementaktionen.

**Fehler ausdrücklich melden:** Ein Rückgabetext wird als Seitenmeldung benutzt.
`None`, `False`, `0` oder leerer Text gelten beim üblichen Seitencontroller
nach einem ausnahmefreien Aufruf weiterhin als angenommen; gegebenenfalls
erscheint „… ausgeführt“. Fachliche Ablehnung mit `raise ValueError("Ursache")`
melden. Liefert eine aufgerufene API nur `False`, muss der Handler diesen Wert
prüfen und die Ausnahme selbst auslösen. Ein Text „Fehler …“ allein ist ebenfalls
keine technische Ablehnung.

### Meldungen mit und ohne ausdrücklich programmierte Meldungsklasse

`showStatus` oben erzeugt über den Seitencontroller eine INFO-Meldung.
Bei **Aktionsart = message** erhält die Abschlussmeldung die projektierte
**Meldungsklasse** (`messageSeverity`); **Protokoll-Tags** (`messageTags`)
werden an ihren Text angehängt. **Erfolgsmeldung** (`successMessage`) ersetzt
bei einem angenommenen Python-Aufruf den Rückgabetext. **Fehlermeldung**
(`errorMessage`) ergänzt bei einer Ausnahme den ursprünglichen Fehler mit
Funktion und Seitenquelle; die Ursache bleibt sichtbar und der Schweregrad
bleibt ERROR. Ein erfolgreicher Aufruf mit Meldungsklasse ERROR wird dadurch
nicht technisch abgelehnt. Eigene Meldungen aus dem Projektcode behalten ihren
eigenen Schweregrad; sie werden nicht von diesen Abschlussfeldern umgeschrieben.

Eine bewusst programmierte Warnung kann das vorhandene Signal verwenden:

```python
def showServiceWarning(model, value=None, konsole=None):
    signal = getattr(konsole, "pageMessageRaised", None)
    if signal is None:
        raise ValueError("Meldungs-API ist in diesem Host nicht verfügbar")
    signal.emit("Kursprüfung: Filter kontrollieren", "WARNING")
    return "Kurswarnung ausgegeben"
```

Diese Funktion erzeugt zusätzlich zur eigenen WARNING die projektierte
Abschlussmeldung. Sie setzt kein Quittierbit und legt keinen selbsttätigen
Störungszustand an. Für die einfache einmalige Meldung genügt `showStatus`
mit `message` und der gewünschten Meldungsklasse.

### Dialogseite und Kettenbeobachtung öffnen

```python
def openServiceDialog(model, value=None, konsole=None):
    """Vorhandene INFO-Page2 als Dialog anfordern."""
    open_dialog = getattr(konsole, "openConsoleDialogPage", None)
    if not callable(open_dialog):
        raise ValueError("Dialog-API ist in dieser Vorschau nicht verfügbar")
    if not open_dialog(9, 2):
        raise ValueError("INFO / Page2 fehlt oder ist nicht geladen")
    return "INFO-Dialog angefordert"


def openSequenceView(model, value=None, konsole=None):
    """Nur die dafür projektierte HGM-Beobachtungsseite öffnen."""
    open_page = getattr(konsole, "openConsolePage", None)
    if not callable(open_page):
        raise ValueError("Seitennavigation ist in diesem Host nicht verfügbar")
    if not open_page(1, 10):
        raise ValueError("Hintergrundmagazin / Page10 fehlt oder ist nicht geladen")
    return "Kettenbeobachtung angefordert; keine Kette gestartet"
```

`dialog` bzw. `sequence`, jeweiliger Funktionsname, `command`. Zuvor im
Projektbaum prüfen: Modulslot 9/Page2 bzw. 1/Page10 muss existieren, geladen
und für diese Anzeige eingerichtet sein. Andere Projekte benötigen ihre
tatsächlichen Modulslots. Der boolesche Rückgabewert bestätigt die angenommene
Seitenanforderung, keinen Maschinenzustand. Dialog schließen:
`konsole.closeConsoleDialog()` sendet das Schließsignal und hat keinen
booleschen Erfolgswert. Ein echter Kettenstart braucht seinen ausdrücklich
projektierten Ausführungsowner und Startvertrag; der Aktionsname `sequence`
oder ein Dateiname als Aktionswert richtet ihn nicht ein.

**PC-LOCAL in 1.54:** `LiteOfflineControl` stellt dieselben ausdrücklichen
Dialogmethoden sowie `openConsolePage`, `pageMessageRaised` und
`recipeController` bereit. Die Vorschau lädt den gemeinsamen
`System/QML/ConsoleDialog.qml`; die Grundseite bleibt erhalten, nimmt während
des modalen Dialogs keine Eingaben an und gibt eigene Halteanforderungen frei.
Schließen entlädt den Dialog und stellt den Eingabefokus der Grundseite wieder
her. Ziel, geladenes Profil, Workspace-Zuordnung und Sichtbarkeitsrechte bleiben
wirksam. Die Beispiele verwenden ausschließlich vorhandene LOCAL-/Anzeigewege;
eine Host-Freigabe erzeugt keinen PLC-Transport.

### LOCAL-Quittierung und LOCAL-Reset nachbauen

Im Interface Editor zuerst die eigene LOCAL-Gruppe **TastenKurs** im Modul
**Schulungszentrum** anlegen: BOOL **bQuittiert = False**, INTEGER **iTaste = 20**.
Den tatsächlichen Modellpfad dort prüfen. Dann in die Python-Seitendatei:

```python
def acknowledgeLocal(model, value=None, konsole=None):
    """Nur Kursquittierung setzen; kein Maschinenfehler wird gelöscht."""
    group = model.modules["Schulungszentrum"].interfaces["TastenKurs"]
    group.bQuittiert.value = True
    return "LOCAL-Kursquittierung gesetzt"


def resetLocal(model, value=None, konsole=None):
    """Die zwei benannten Kurswerte ausdrücklich zurücksetzen."""
    group = model.modules["Schulungszentrum"].interfaces["TastenKurs"]
    group.iTaste.value = 0
    group.bQuittiert.value = False
    return "LOCAL-Kurswerte zurückgesetzt"
```

Tasten `acknowledge`/`reset`, jeweiliger Funktionsname, `command`.
Fehlende Gruppe oder Variable wird als Fehler gemeldet. Für reale Störungen
den zuständigen Maschinenowner verwenden; nicht das angezeigte Fehlerabbild
willkürlich auf false setzen. Für den vollständigen Rezepturhandler
**copyRecipeDataset** und seine Definition-/Datensatzauswahl siehe
[Rezepturen](#/recipes).

### Unit-Auftrag: genaue Auswahldaten

Die Auswahl hat exakt die fünf Felder `module`, `unit_id`, `action`,
`parameters`, `timeout_ms`. `unit_id` ist eine gespeicherte 32-stellige
Hex-ID, kein Gerätename; `parameters` eine Map; Timeout **100–60000 ms**.
`System.INTERFACE.unit_button.selection(unit, "work", {}, 3000)` erzeugt
aus einer tatsächlich geladenen Unit eine geprüfte Auswahl und führt nichts aus.

Im Editor die echte gespeicherte Unit und deren veröffentlichte Aktion wählen.
`unit`, `command`, diese Auswahl als Aktionswert; kein zusätzlicher
Python-Aufruf. `invokeUnit(selection)` liefert bei Annahme
`{"ok": true, "id": ..., "message": ...}`: **eingereiht**, nicht bereits
ausgeführt. Ohne Owner, bei ungültiger Auswahl oder abgeschalteter
Programmierung folgt `{"ok": false, "error": ...}`. Freigaben, Betriebsart
und Rückmeldung prüft der angeschlossene Executor. Siehe
[Units und Aktionen](#/advanced-units).

## 11. Kombinationen und Grenzen gezielt prüfen

| Kombination | Zulässiger bzw. tatsächlicher Ablauf |
| --- | --- |
| Direkte Variable + `command`/`radio`/`longPress` | Typisierten Aktionswert schreiben; Operation beachten |
| Direkte Zahlenvariable + `repeat` | Festwert oder Rechenoperation wiederholen; Loslassen stoppt die Wiederholung ohne Zahlenreset |
| Direkte Variable + `toggle` | Nur BOOL; aktueller gelesener Wert wird negiert |
| Direkte Variable + `momentary`/`pulse` | Nur BOOL sinnvoll: true/false ersetzen den Festwert |
| Funktion + `toggle` | Handler erhält `None`; muss selbst den tatsächlichen Zustand auswerten |
| Funktion + `momentary`/`pulse`/`repeat` | Nur mit Wertparameter und ausdrücklichem true/false-Vertrag verwenden; Repeat ruft mit true wiederholt auf |
| `navigate` + anderes Verhalten | Im aktuellen Ablauf bleibt es ein einzelner Klick; `command` projektieren. Kein Puls/Repeat und keine vorgeschaltete Bestätigung. |
| `unit` + anderes Verhalten | Alles außer `command` wird bei der Validierung abgewiesen |
| Rezeptkopie/Dialog/Meldung/Quittierung/Reset/Kettennavigation | Mit `command` beginnen. Repeat würde denselben Handler erneut aufrufen. |
| `confirmText` + `command`/`toggle`/`radio` | Bestätigung vor dem Einzelaufruf; Abbrechen führt ihn nicht aus |
| `confirmText` + Halten/Puls/Repeat/LongPress | Kein vorgeschalteter Bestätigungsweg in diesen Abläufen; für bestätigte Einzelaufträge `command` wählen |

Bei Seitenwechsel, zerstörtem, unsichtbarem oder gesperrtem Element werden
eigene Timer beendet und angenommene Halteanforderungen an ihren ursprünglichen
Owner zurückgegeben. Das ist kein Nachweis eines physischen Maschinenstopps.

**Abnahmeszenarien:** kurzer/langer LongPress; Toggle nach externer Änderung;
abgewiesener Radio-Aufruf; Puls trotz frühem Loslassen; Halten und Seitenwechsel;
Bestätigung abbrechen; fehlende Funktion; Handler `False` gegenüber `ValueError`;
Datentypfehler; Rechteverlust; Speichern und Wiederöffnen aller Aktionsfelder.
Bei `none` muss auch ein erhaltener Funktionsname ohne Wirkung bleiben.
Eine unbelegte freie Taste ist gesperrt. Bei Fokusverlust und beim synchronen
Öffnen eines modalen Dialogs muss eine zuvor angenommene Halteanforderung genau
einmal an ihren ursprünglichen Owner zurückgegeben werden.

Quellvertrag: `System/QML/LiteDesignButton.qml`, `LitePageFrame.qml`,
`System/CTRL/page_controller.py`, `editor_runtime.py`,
`System/INTERFACE/unit_button.py`. Die Beispiele sind LOCAL-/Anzeigeübungen,
keine Maschinenfreigabe.
