# Änderungen mit Speichern + Transfer auf die TNC übertragen

**Eine sichtbare Änderung an einer freigegebenen Teststation übertragen und
kontrollieren.** Projekt mit `Base` und `Module`, Stations-System und Rechte
müssen zusammenpassen. Die Schulungswebsite selbst stellt keine Verbindung her.

## Erstinstallation und Projektupdate unterscheiden

**Speichern + Transfer aktualisiert Projektdateien.** Dafür muss auf der
Station bereits ein passender ConsoleLite-Systemteil mit laufendem
Dateiempfänger installiert sein. Die Schaltfläche installiert weder
`ConsoleLiteSystem` noch den vollständigen Startbaum auf einer leeren Maschine.

Für eine neue Teststation wird heute der vollständige, passende BR-SH-Stand
über den vorgesehenen Installations-/Dateiübertragungsweg eingerichtet und mit
**Restart Apps** gestartet. Das gesonderte Ein-Datei-Update von 1.54.1 auf
1.54.2 ersetzt keine vollständige Erstinstallation. Eine spätere Bereitstellung
der gemeinsamen Systemteile durch das grundlegende AppBundle wird besprochen;
Termin und offizielles Paket stehen noch nicht fest; danach bleibt dem Techniker die Übertragung seines eigenen
Projekts. Siehe [Systemteil im AppBundle und eigenes Projekt](#/manager-project/installation.system).

Vor der Übertragung den [lokalen Projektordner, das TNC-Ziel und die
System-Projektzuordnung](#/manager-project/installation.paths) prüfen. Das obere
Projektfeld des Managers wählt nur den PC-Arbeitsordner; es bestimmt nicht
automatisch den entfernten Ordner auf der Maschine.

## Laden-Auswahl beim Entwickeln und Übertragen

**Aktueller Stand 1.54.4:** Neue Module und neue Benutzerseiten beginnen mit
abgewähltem **Beim Start laden** im ConsoleConfigurator. Die Auswahl bestimmt
den nächsten Start der Seiten. Der Transfer berücksichtigt sie jedoch noch
nicht als Dateifilter: Auch gespeicherte Quellen abgewählter Module oder Seiten
können übertragen werden. Abwählen entfernt keine bereits installierten Dateien.

**Vereinbarter nächster Schritt · noch offen:** Unfertige Module und Seiten
auf dem PC entwickeln und prüfen; erst nach bewusster Laden-Auswahl samt
benötigten Abhängigkeiten an die Maschine übertragen. Das Ausschließen von
Dateien aus einer neuen Lieferung und das Entfernen alter Dateien auf einer
Station bleiben getrennte Vorgänge. Solange dieser Filter fehlt, bedeutet
eine ausgeschaltete Laden-Checkbox nicht „wird nicht übertragen“.

## Vorbereiten und vergleichen

1. Den richtigen **Projektordner**, DNC-Profil und Maschinenpfad wählen.
   Ein Klick auf die DNC-Auswahl liest die Profilliste neu. Währenddessen zeigen
   Meldung und Fortschrittsbalken die laufende Abfrage; anschließend öffnet sich
   die Liste.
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
   `Base/DATA/editor-transfer/versions/<id>/previous` erhalten.
4. Eine reine QML-Änderung der aktiven Seite wird nach bestätigter Installation
   automatisch neu geladen.
5. Bei Python-/Startänderungen oder einem separat installierten Systemupdate
   den angezeigten **Restart Apps** ausführen:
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

Transferrechte und Rechte für Zugriffsänderungen vorher auf der Station
projektieren. Ein Paket kann sich diese Rechte nicht selbst erteilen.
Python-/QML-Änderungen brauchen eine verantwortliche Engineering-Prüfung.

## Kurze Videodemonstration

1. Python- und Systemstand vorab aktualisieren und Restart Apps ausführen.
2. Eine gut erkennbare Beschriftung der eigenen Übungsseite ändern und speichern.
3. Smart Compare und die gespeicherten Dateistände zeigen.
4. Noch eine Beschriftung ändern, **Speichern + Transfer** klicken und die
   neue Beschriftung auf der TNC zeigen.
5. Status und gegebenenfalls Trennen / Wiederverbinden zeigen.

Die Aufnahme zeigt eine HMI-Änderung. Sie behauptet keine neue PLC-/Safety-Freigabe.

## Automatischer Wiederanlauf nach Python-Abbruch

**Ziel:** Nach einem abgebrochenen Python-Start soll der Dateiempfänger wieder
`READY` werden, ohne den Transferordner von Hand umzubenennen. Vorhandene
Pakete, Antworten und Versionssicherungen bleiben erhalten. Diese Funktion
läuft im **Python/System der Station**; ein Update der PC-EXE allein ersetzt
keinen älteren Stationsempfänger.

`.session.lock` bleibt auch nach einem gesunden Ende liegen. Entscheidend ist
die exklusive Betriebssystemsperre, nicht die vorhandene Datei. Ein zweiter
aktiver Empfänger wird zurückgewiesen.

| Zustand | Verhalten |
| --- | --- |
| `owner.json` fehlt; nur reguläre Sperrdatei und bekannte Initialisierungsreste vorhanden | Höchstens 32 eigene atomare Schreibreste mit je maximal 64 KiB zulassen und unverändert erhalten; keine Aufträge daraus lesen. |
| Gültiger vorhandener Eingang | Stationskennung, Pakete, Antworten und Versionssicherungen erhalten. |
| Beschädigte `hello.json` bei eindeutigem Besitz | Bis 64 KiB vor Erneuerung bytegenau unter `Base/DATA/editor-transfer/recovery/hello-invalid-<ID>.json` sichern; höchstens 32 Statussicherungen anlegen. |
| Fremde/beschädigte Besitzmarke, Verknüpfung, beliebige unmarkierte Nutzdaten oder aktiver Besitzer | Automatische Übernahme verweigern; vorhandene Daten erhalten und Diagnose prüfen. |

Überschrittene Größen- oder Sicherungsgrenzen werden gemeldet; vorhandene
Dateien bleiben erhalten. Besitzmarken nicht von Hand erzeugen oder löschen,
um eine Prüfung zu umgehen.

**Auf einer isolierten Testkopie prüfen:**

1. Den zur Softwarelieferung passenden Systemstand und die native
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
