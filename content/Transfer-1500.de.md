# Änderungen mit Speichern + Transfer auf die TNC übertragen

Ziel dieser Übung ist eine nachvollziehbare sichtbare Änderung an einer
freigegebenen Teststation. Die Schulungswebsite selbst verbindet sich mit
keiner Maschine. Die Übertragung und erneutes Verbinden wurden auf einem
Teststand für 1.49.10 bestätigt; die jeweiligen Rechte getrennt prüfen.
Die Ergänzung zum automatischen Wiederanlauf beschreibt den geprüften
Dateiempfänger von **1.54.0**. Dafür eine native Projektkopie mit `Base` und
`Module` sowie den dazu passenden Systemstand verwenden. Die ältere Bestätigung
ersetzt keine Abnahme dieses neuen Stands auf der eigenen Station.

## Vorbereiten und vergleichen

1. Den richtigen **Projektordner**, DNC-Profil und Maschinenpfad wählen.
   Ein Klick auf die DNC-Auswahl liest die Profilliste neu. Währenddessen zeigen
   Meldung und Fortschrittsbalken die laufende Abfrage; anschließend öffnet sich
   die Liste. Seit 1.52.4 entfällt die separate Lesetaste.
2. Änderungen in den geöffneten Seiten vorbereiten. **Speichern / Strg+S**
   speichert weiterhin nur die aktive Seite; **Speichern + Transfer** prüft und
   speichert alle geänderten offenen Seiten vor der Übertragung.
3. **Verbinden**. PC Live bleibt offline und ist kein Verbindungstest.
4. **Smart Compare** öffnen. Dateistände und Quellen ansehen.

„Unbekannt“ bedeutet fehlende Information, keine bewiesene Inhaltsabweichung.
„VERALTET“ bedeutet, dass eine aktuelle Stationsbestätigung fehlt.
Smart Compare ist weder Installation noch PLC-Befehl.

## Das konkrete Paket übernehmen

1. Auf der verbundenen autorisierten Teststation **Speichern + Transfer** klicken.
   Zuerst werden Eigenschaften, QML und Python aller geänderten offenen Seiten
   geprüft. Ist eine Seite ungültig, wird keine dieser Seiten gespeichert und
   kein Transfer gestartet; die Meldung nennt Seite und Ursache.
2. Nach erfolgreichem Speichern folgt automatisch der Dateivergleich und die
   Übertragung abweichender gespeicherter Projektdateien. **Abbrechen** ist bis
   zur Paketübernahme möglich; bereits gespeicherte Seiten bleiben gespeichert.
   Der aktive Empfänger prüft
   Eingangszuordnung, Hashes, Originaldateien, Zielpfade, QML und Stationsrechte.
3. Den Ergebnisdialog lesen. Vorige Dateien bleiben unter
   `Base/DATA/editor-transfer/versions/<id>/previous` erhalten (native Struktur
   ab 1.54.0; ältere datierte Projektstände verwendeten `DATA/editor-transfer`).
4. Eine reine QML-Änderung der aktiven Seite wird nach bestätigter Installation
   automatisch neu geladen.
5. Bei Python-/System-/Startänderungen den angezeigten **Restart Apps** ausführen:
   **Start / Home → Hauptmenü → DMG MORI Service → Restart Apps** nach Anmeldung.
   Ein QML-Reload startet Python nicht neu.
6. Änderung auf dem Stationsbildschirm prüfen. Danach **Trennen → Verbinden**
   als eigenen Wiederanlauf testen.

Bei unbekanntem Ausgang zuerst **Transferstatus prüfen**. Einen ungeklärten
Vorgang nicht durch blindes Wiederholen überdecken.

## Fehler verständlich eingrenzen

Auf der TNC **INFO → Parameter → Transferdiagnose** öffnen.
„Stationsempfänger gestartet“ mit steigendem Empfangszähler beweist den lokalen
Qt-Dienst. Der DNC-Dateizugriff vom PC ist ein zusätzlicher Prüfpunkt.
Mit **Diagnose-ZIP erstellen** Startzustand, Build und Transferbelege sichern.
Das CFG-Protokoll ist ein anderes Archiv und ersetzt diese Diagnose nicht.

Die Stationsregel schützt Transferannahme und Änderungen der Zugriffsdatei.
Ein neues Paket kann seine eigene noch nicht aktive Regel nicht zur Freigabe
seines Commits benutzen. Kontakte und notwendige Mindeststufen zuerst an der
Station projektieren; frei veränderter Python-/QML-Code bleibt eine
vertrauensgebundene Engineering-Aufgabe.

## Kurze Videodemonstration

1. Python- und Systemstand vorab aktualisieren und Restart Apps ausführen.
2. Eine gut erkennbare Beschriftung der eigenen Übungsseite ändern und speichern.
3. Smart Compare und die gespeicherten Dateistände zeigen.
4. Noch eine Beschriftung ändern, **Speichern + Transfer** klicken und die
   neue Beschriftung auf der TNC zeigen.
5. Status und gegebenenfalls Trennen / Wiederverbinden zeigen.

Die Aufnahme zeigt eine HMI-Änderung. Sie behauptet keine neue PLC-/Safety-Freigabe.

## Automatischer Wiederanlauf nach Python-Abbruch · 1.54.0

**Ziel:** Nach einem abgebrochenen Python-Start soll der Dateiempfänger wieder
`READY` werden, ohne den Transferordner von Hand umzubenennen. Vorhandene
Pakete, Antworten und Versionssicherungen bleiben erhalten. Diese Funktion
läuft im **Python/System der Station**; ein Update der PC-EXE allein ersetzt
keinen älteren Stationsempfänger.

Die Datei `.session.lock` bleibt auch nach einem gesunden Ende liegen. Ihre
Existenz bedeutet nicht, dass noch ein Prozess läuft. Beim Neustart erwirbt
der Empfänger zuerst die exklusive Betriebssystemsperre. Ein zweiter aktiver
Empfänger wird weiterhin zurückgewiesen.

Fehlt `owner.json` nach einer unterbrochenen Erstinitialisierung, wird nur der
eindeutig auftragslose Anfangszustand automatisch fortgesetzt: die reguläre
Sperrdatei und höchstens 32 eigene atomare Schreibreste mit je maximal 64 KiB.
Die Reste bleiben unverändert und werden nicht als Aufträge eingelesen. Ein
gültiger vorhandener Eingang behält seine Stationskennung und gespeicherten
Daten. Bei eindeutigem Besitz wird eine beschädigte `hello.json` bis 64 KiB
vor der Erneuerung bytegenau unter
`Base/DATA/editor-transfer/recovery/hello-invalid-<ID>.json` gesichert;
höchstens 32 solche Statussicherungen werden automatisch angelegt.

**Auf einer isolierten Testkopie prüfen:**

1. Den zur Softwarelieferung passenden Systemstand 1.54.0 und die native
   Projektzuordnung kontrollieren. Den vorhandenen Prüfstand vollständig sichern.
2. Den mitgelieferten Wiederanlauftest mit dem Stations-Python ausführen. Er
   verwendet eine neue private Projektkopie, beendet ausschließlich seinen
   eigenen Kindprozess und verändert keine vorhandenen Transferdaten.
   Im entpackten Stationspaket lautet der Aufruf
   `python3 -B Pruefe-Wiederanlauf-1.54.0.py`; den zur Station gehörenden
   Interpreter mit installiertem Qt verwenden.
3. Erwartet: Ein lebender Besitzer wird abgewiesen. Nach dem Abbruch startet
   der neue Empfänger mit `READY` und
   `recovery.reason = ORPHAN_SESSION_LOCK`.
4. Ein weiterer gesunder Neustart erhält Stationskennung und gespeicherte
   Prüfbytes, veröffentlicht aber eine neue `boot_id`. Im Diagnosebericht
   zeigen `recovery.recovered`, `reason` und die Aufbewahrungszähler den
   tatsächlichen Wiederanlauf.
5. Danach den normalen Hoststart auf der eigenen Teststation gesondert prüfen.
   Bei ungeklärtem Ausgang **Transferstatus prüfen** und die Dateistände
   vergleichen. Der erfolgreiche Dateiempfängertest ist keine HEROS-, Jh-
   oder PLC-Funktionsabnahme.

Alte Aufträge werden **nicht automatisch wiederholt**. Unterbrochene Zustände
`PREPARED`, `APPLYING` und `INSTALLED` werden als `UNKNOWN` kenntlich gemacht.
Erst den Ausgang klären und einen neuen Auftrag ausdrücklich bestätigen.

Fremde oder beschädigte Besitzmarken, Verknüpfungen, beliebige unmarkierte
Nutzdaten und ein noch aktiver Besitzer werden nicht automatisch übernommen.
Die Daten bleiben unverändert; den Diagnosehinweis prüfen. Eine echte
Besitzmarke weder von Hand erzeugen noch löschen, um die Prüfung zu umgehen.
