# QML Editor · Module, Seiten und Funktionstasten

Öffne im ConsoleLite Manager den **QML Editor** für dieselbe Kurskopie wie im
[Interface Editor](#/interface-editor). Hier gestaltest du die Bedienoberfläche
des Projekts. Beginne mit einer eigenen Seite im passenden Modulbereich und
lerne danach die festen Funktionstasten kennen. Für die Gestaltung einzelner
Anzeigen und Eingaben führt die [Elementreferenz](#/elements) durch die Übungen.

Im Manager den Projektordner mit `Base/CONFIG` und `Module` wählen.
Gemeinsame Einstellungen liegen in `Base/CONFIG`, gemeinsame Daten in
`Base/DATA`. Im [Projektbaum](#/concept) kannst du die Modulordner aufklappen.
Zum Beispiel gehören diese beiden Dateien zur selben Seite in Kursmodul.

- `Module/Kursmodul/PAGES/Page1.qml` enthält die Maske.
- `Module/Kursmodul/CTRL/page1.py` enthält den Python-Controller.

Die Schnittstellen des Moduls liegen in `Module/<Modul>/INTERFACES`.
Ein älteres Projektformat für die native Struktur ausdrücklich in eine neue
Kopie migrieren; die Ordnerwahl allein verändert sein Format nicht.

Für Start / Manual / Run und Rechte siehe [Konsolen & Zugriffsrechte](#/access-1500).
Den lokalen Projektordner und die getrennte TNC-Zieladresse erklärt
[Projekt wählen und beginnen](#/manager-project/installation.paths).

## Modul und Seite unterscheiden

Ein **Modul** ist ein Bereich der Konsole, eine **Seite** dessen einzelne Ansicht.
Ein **Anzeigename** ist der lesbare Text in der Navigation. Ein **technischer Name**
identifiziert die gespeicherte Seite; eine Änderung des Anzeigenamens benennt
nicht automatisch Dateien, Signalpfade oder Schnittstellen um.

Die Konsole besitzt feste Basismodule und ausdrücklich registrierte zusätzliche Module mit eigener stabiler Identität. Für die Kursübung im Interface Editor über **+ Modul anlegen …** das eigene
Modul **Kursmodul** erstellen. Es erhält einen eigenen registrierten Platz;
Modulnummer und Verzeichnis bleiben danach stabil.

## Module und Seiten zentral konfigurieren

![Module und Seiten mit Pfaden unter Module und Verteilung auf Start, Manual und Run](images/navigation-09-konfigurator-1540-local.png)

1. **Menü → Projekt → ConsoleConfigurator · Module und Seiten …** öffnen.
2. Im Reiter **Module / Seiten · Start / Manual / Run** den vorhandenen
   Modulbereich oder seine Seite markieren.
3. Die Zelle **Anzeigename** doppelt anklicken und beispielsweise **Serviceanzeigen** eintragen.
   Das ändert den lesbaren Navigationstext, keine Verzeichnisse oder Signalpfade.
4. Die Seite mit den Checkboxen **Start, Manual, Run** auf die Konsolen verteilen.
   **Beim Start laden** wählt den Seitencontroller für den nächsten Modellstart.
   In 1.54.4 ist diese Auswahl noch kein Filter für die übertragenen Dateien;
   siehe [Laden und Transfer](#/transfer-1500/transfer.load-selection).
5. **Konfiguration speichern · neu laden** wählen und den Namen im PC Live prüfen.

Namen, Verteilung, Rechte und dynamische Bedingungen liegen im selben
Konfigurator. Ein zusätzliches
Projektmodul wird im **Interface Editor → + Modul anlegen …** angelegt.
Das Ändern eines Anzeigenamens erzeugt kein weiteres Modul.

## Eine neue Kursseite anlegen

1. Im QML Editor **Menü → Projekt → Neue Seite …** öffnen.
2. Einen freigegebenen Modulbereich wählen, das zuvor selbst angelegte **Kursmodul** in
   der Kurskopie. Geschützte Bereiche nicht zum Ausprobieren verwenden.
3. Als technischen Namen beispielsweise **KursNavigation** eingeben.
   Mit einem Buchstaben beginnen; danach Buchstaben, Ziffern oder Unterstrich
   verwenden. Keine Leerzeichen oder Umlaute in diesem technischen Beispielnamen.
4. Als Anzeigenamen **Kurs · Navigation** eintragen.
5. Die neu angelegte Seite im Projekt-/Seitenbereich auswählen und öffnen.
6. Nach einer ersten kleinen Änderung **Speichern**, die Seite wechseln
   und wieder öffnen. Den gewählten Namen kontrollieren.

**Ergebnis:** Eine eigene gespeicherte Kursseite ist vorhanden. Sie ersetzt
keine Originalseite. Für das Beispiel legt der Editor die Maske
`Module/Kursmodul/PAGES/User_KursNavigation.qml` und ihren Controller
`Module/Kursmodul/CTRL/user_kursnavigation.py` an. Die Registrierung liegt
in `Base/CONFIG/editor-pages.json`. In der Seitenliste
**Kurs · Navigation** wählen, zur vorigen Seite wechseln und zurückkehren.
Beim Übertragen auf einen anderen PC gehören Seite, zugehörige Dateien und
Projektkonfiguration zusammen.

## Anzeigenamen bearbeiten

1. Den **ConsoleConfigurator · Module / Seiten** öffnen.
2. Die Zelle **Anzeigename** der Modulzeile oder Seite doppelt anklicken und den Namen ändern.
3. Speichern und den Text in der Vorschau prüfen. Technische Kennungen bleiben stabil.

**Konsolentexte …** bietet ergänzend die TextDB-IDs für mehrsprachige Namen.
Eine explizite Namensvorgabe im Konfigurator ist der angezeigte Navigationstext.

**Partnerkontrolle:** Zeige auf Modulname, Seitenname und technische Seitenkennung.
Erkläre, welcher Text den Menschen hilft und welche Kennung eine Verknüpfung trägt.

## Bestehende Seiten bearbeiten

Eine vorhandene editierbare Seite im Projekt-/Seitenbereich wählen. Zuerst Titel,
Inhalt und Zugehörigkeit prüfen. Danach eine kleine nachvollziehbare Änderung
vornehmen und Speichern/Wiederöffnen kontrollieren. Gesperrte Seiten sind keine
Aufforderung, den Schutz zu umgehen; für die Übung eine eigene Seite verwenden.

Die eigentliche Gestaltung mit Bild, Text und Anzeigeelementen folgt erst im
nächsten Abschnitt von Basic. An dieser Stelle genügt es, die richtige Seite
eindeutig zu öffnen und eine Änderung wiederzufinden.

## F1 bis F8 auswählen und beschriften

![F1-bis-F8-Auswahl auf Module/Kursmodul/PAGES/Page1.qml](images/navigation-07-fkeys-1540-local.png)

1. Links den Reiter **F1–F8** öffnen.
2. Die gewünschte Taste doppelklicken.
3. Rechts unter **Beschriftung** das Feld **Anzeigetext** wählen.
4. Für die Übung **Übungsinformation** eingeben.
5. **Speichern** und die Beschriftung nach dem Wiederöffnen kontrollieren.

![F1-Beschriftung als Übungsinformation im Feld Anzeigetext](images/navigation-08-fkey-text-1540-local.png)

**Text und Funktion sind verschieden:** F1–F8 verwenden dieselben
Aktions- und Bindungseigenschaften wie normale Buttons. Für eine Funktion
**Aktionsart = python** und den Methodennamen ohne Klammern wählen;
für einen Seitenwechsel **navigate** mit Zielmodul und Zielseite verwenden.
Eine reine Beschriftung erzeugt keine Aktion. Vorhandene vom System belegte
Tasten und ihre Hinweise beachten.

F1 bis F8 bleiben feste Host-Tasten. Sie werden nicht wie ein zusätzliches
Button-Element auf die Seite gezogen oder gelöscht. Bestehende Funktionen im
Kurs nur nach Anweisung des Dozenten verwenden, keine Maschinenaktion testen.

## Module und Seiten ausblenden oder sperren

![Getrennte Hidden- und Enabled-Variablen für ein Modul mit nativer Seitenstruktur](images/navigation-10-bindings-1540-local.png)

1. Im **ConsoleConfigurator → Module / Seiten** die Modulzeile oder einzelne Seite markieren.
2. In der **6. Spalte BOOL Hidden** über **…** einen globalen BOOL-Pfad
   aus dem Interface wählen. `true` versteckt den Eintrag, `false` zeigt ihn.
3. In der **9. Spalte BOOL Enabled** über **…** einen BOOL-Pfad wählen.
   `true` erlaubt Bedienung, `false` lässt den Bereich sichtbar und gesperrt.
4. Leere Bindungen bedeuten sichtbar und bedienbar. Unbekannte gebundene
   Hidden-Werte verbergen, unbekannte Enabled-Werte sperren.
5. Speichern und mit den vorbereiteten LOCAL-Werten in PC Live testen.
   Modulbedingungen gelten zusätzlich zu Seitenbedingungen und Zugriffsprofilen.
6. Wird die aktuelle Seite verborgen, erscheint MAIN. Wird sie nur gesperrt,
   bleibt ihre Anzeige geladen; neue Eingaben und F-Tastenaktionen sind gesperrt.

**Bestand: BOOL sichtbar** zeigt eine zusätzlich vorhandene positive
Sichtbarkeitsbindung an. Ihre Bedeutung bleibt erhalten. Eine feste Ausblendung
kann im selben Dialog aufgehoben werden.
Ausblenden und HMI-Sperren ersetzen keine Maschinenfreigabe.

## Mehrere Elemente entfernen

Mit Strg-Klick mehrere Elemente auf der Layoutfläche markieren und **Löschen**
wählen. Eine Bestätigung nennt die gesamte Auswahl. Abbrechen erhält alle
Elemente; nach Bestätigung bleiben nicht gewählte Elemente erhalten.
Einmal **Rückgängig / Strg+Z** stellt die gesamte gelöschte Auswahl wieder her.
Dateien ändern sich erst beim Speichern.

## Interface oder Projektmodul entfernen

Im **Interface Editor** das zusätzliche Interface oder die Modulzeile im
physischen Baum auswählen. Für Module stehen **Modul archivieren …** mit
Wiederherstellung und **Modul endgültig löschen …** getrennt zur Verfügung.
Auch ein eigenes Modul ohne Interface kann archiviert oder gelöscht werden.
**Interface löschen …** entfernt eine zusätzliche Gruppe und ihren Startverweis.

Der Bestätigungsdialog nennt Projekt, Namen und Dateiumfang; Standard ist
Abbrechen. Verwendete Verweise zuerst auflösen, offene Entwürfe speichern oder
bewusst verwerfen. Feste Basismodule und primäre Modellquellen sind geschützt. Die ausdrücklich
benannten alten Testordner Bereich05–Bereich10 können seit 1.54.4 ebenfalls
archiviert, wiederhergestellt oder endgültig gelöscht werden. Bereich04,
Schulungszentrum und INFO bleiben geschützt. Historische Berichte liegen
im Quellrepository unter `Documentation/History`, außerhalb des Maschinenbaums.
Endgültiges Löschen erstellt kein neues wiederherstellbares Modularchiv.
Die Änderung am PC beendet kein bereits laufendes Maschinenmodell.

## Von der Projektstruktur zur Seitengestaltung

Bevor du die 17 Grundelemente einsetzt, kannst du Modul, Seite, Anzeigenamen und
feste Funktionstasten finden. Im Layout hat das Seitenraster einen festen
Abstand von 10 Pixeln. **Raster** blendet die Hilfslinien ein, mit **Einrasten**
richten sich Elemente beim Ziehen daran aus. Die beiden Optionen lassen sich
getrennt schalten.

Für das Platzieren eines Elements siehe [Koordinaten und Raster](#/elements/common.geometry).
Jetzt folgen [Grundelemente](#/elements) und die
[BMK-LED-Bildfolge](#/bmk). **Sequence** und **Sequence Viewer** bleiben dem
Fortgeschrittenenteil vorbehalten: Erst den Ablauf bauen und verstehen, danach
seine Visualisierung in eine Maske einbinden.

## Python-Modell statt QML-Kontextname

`mainModel_sh` ist ein QML-Kontextname, kein automatisch verfügbarer Python-Global.
Im Python-Seitencontroller lautet der Modellzugang `self._model`; eine freie
Seitenfunktion erhält `model` als Argument. In Python `True` und `False`
schreiben. Den restlichen Pfad über den Interface Editor prüfen.

Auf der Station sind `modules` und `interfaces` Python-Wörterbücher. Beispiel:
`self._model.modules["VakuumClamp"].interfaces["interface"].bStop.value` (nur der Wertpfad, keine Schreibanweisung).
QML erlaubt für diese Maps Punkte; Python verlangt die eckigen Klammern.
`AttributeError: 'dict' object has no attribute ...` weist auf diese Schreibweise
hin, `KeyError` auf einen fehlenden registrierten Modul- oder Gruppennamen.
PC Live unterstützt denselben Klammerzugriff und lädt beim Neuaufbau nach dem
Speichern den gespeicherten Seitencontroller neu.

Im Dialog **Variable auswählen** den dritten **Python-Wertpfad** kopieren.
Seitenklasse `self._model` oder freie Funktion `model` bewusst auswählen.
**Variable → Python** in der Quelltextleiste öffnet die Auswahl und fügt den
Ausdruck am Cursor ein. Kopieren ändert keine Elementbindung.

Die Quelltextleiste übernimmt den Blockeinfüger aus dem Sequence Editor.
**Seiten-Python** bietet if/else, if/elif, match/case (Python 3.10+), for,
while, try/except, Rückgabe, Meldung, Variablen, Qt-Timer und Hilfsmethoden.
**Sequence CALL · ctx** enthält die CALL-Vorlagen mit IN&, OUT, Timeout und
yield; diese benötigen weiterhin den Executor-Kontext `ctx`.
QML verwendet seine eigenen JavaScript-Vorlagen. Ein Block ist eine Undo-
Aktion, Einfügen führt nichts aus. **Merken / Strg+F2** setzt lokale
Lesezeichen, F2 / Umschalt+F2 springt zwischen ihnen. Marken gehören zur
PC-Ansicht einer Datei und sind keine Maschinen-Breakpoints.

`NameError: mainModel_sh is not defined` wird durch den Start auf einer TNC
nicht behoben. Erst den Python-Zugriff korrigieren, PC Live testen und nach
Übernahme der Python-Datei Restart Apps ausführen. Ein gesetzter LOCAL-Merker
ist eine Anforderung; die tatsächliche Reaktion bestätigt der zuständige Owner.


## Lehrseiten und CFG-Test

Im Modul 05 stehen die drei Sandkastenseiten sowie Page4 Buttons,
Page5 RadioButton, Page6 Checkbox, Page7 Slider, Page8 ProgressBar und
Page9 Strukturbaum zur Verfügung. Die Seiten sind im Navigationskatalog
auswählbar; der selbst vergebene Modulname bleibt.

Vor dem CFG-Test im Kursprofil die Freigaben für **CFG-Sichtbarkeit** und
**CFG-Lesen** prüfen. Ein ausdrücklich dafür vorbereitetes Testprofil kann
diese beiden Lesefreigaben auf Stufe 0 setzen. Listenbearbeitung, Dateiwurzeln
und sonstige Schreibrechte bleiben davon getrennt. Nach Änderungen an Python
oder Systemdateien Restart Apps ausführen und den geladenen Stand prüfen.

## DNC-Profil als einziger Verbindungsname

In **Projekt / Maschine** die ComboBox **DNC-Profil** öffnen.
Die lokale Profilliste wird dabei aktualisiert. Profil wählen und speichern: Die
Auswahl bleibt im Projekt auch nach Neustart erhalten. **Verbinden** ist eine
eigene bewusste Aktion.

Im QML-Editor liegt die Dokumentation unter **Menü → Hilfe**: lokales PDF-Handbuch und **DNC / RPC erklärt …**. RPC = Remote Procedure Call.
