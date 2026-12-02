# Anhang C · Projektordner wählen und den ersten Editor öffnen

**Die Programme liegen im Programmordner. Module, Masken und eigene Daten liegen
im Projektordner.** Die Wahl eines Projekts verbindet diese beiden Orte für
die Arbeit am PC; sie startet keine Maschinenverbindung.

Das Projektfeld oben im CL7 Manager zeigt den **Arbeitsordner auf diesem PC**.
Es ist nicht die Zieladresse auf der TNC. Ein Editor übernimmt diese lokale
Auswahl; für die Übertragung wird zusätzlich der Maschinenpfad eingerichtet.

[Manager starten](#/manager-installation) · [Arbeitsplatz aktivieren](#/manager-activation)

## Ein vorhandenes Projekt öffnen

1. Im Manager **Projektordner wählen …** anklicken.
2. Den **äußeren Projektordner** wählen, der **Base/CONFIG** und
   **Module** enthält.
3. **Ordner auswählen** bestätigen. Der gewählte vollständige Pfad erscheint
   oben im Manager.

![Projektwahl in einer älteren Kursaufnahme; für 1.54.4 den Ordner mit Base und Module wählen](images/manager/project-folder-choice-1525.png)

```text
MeinProjekt/                    ← diesen Ordner auswählen
├─ Base/
│  └─ CONFIG/
└─ Module/
   └─ MeinModul/
      ├─ PAGES/
      ├─ CTRL/
      └─ INTERFACES/
```

**Ordner im Bild:** Die Aufnahme zeigt einen älteren Kursstand. Für 1.54.4
gilt der native Baum oben; im BR-SH-Testprojekt heißt seine Wurzel
**ConsoleLite**. Die Ordnerwahl wandelt kein älteres Projektformat um.

Nicht den tieferen Ordner **Module**, ein einzelnes Modul oder den Programmordner
**ConsoleLiteEditors** auswählen. Ein vorhandener Nachbar **ConsoleLiteSystem**
ist für sich kein auswählbares Standortprojekt.

## PC-Projekt und Maschinenziel zuordnen

**Der Techniker legt den Projektort fest.** `br_sh/ConsoleLite` ist das Beispiel
des Seebacher Teststands, kein vorgeschriebener Ordnername für andere
Niederlassungen. Entscheidend sind die vollständige Projektstruktur und die
übereinstimmende Zuordnung von Editor, Transfer und laufender Konsole.

| Einstellung | Welcher Ort ist gemeint? |
| --- | --- |
| **Projektordner wählen …** oben im Manager | Lokaler Arbeitsordner, z. B. `D:\ConsoleLite-Projekte\LaserProjekt`. Hier speichern die Editoren. |
| **Projektordner auf der TNC7** in der Projektverwaltung | Geplanter Installationsort des Projekts, relativ zu `PLC:\python3\DMG_APPS\DMG_PLCbase`. Im Seebacher Beispiel: `br_sh/ConsoleLite`. |
| **Maschine · Projektverzeichnis** unter **Projekt / Maschine …** im QML Editor | Vollständige entfernte Zieladresse für Verbindung, Vergleich und Projekttransfer. Sie muss zum installierten Projekt passen. |
| Projektzuordnung der installierten ConsoleLite-Systemteile | Bestimmt, aus welchem Projektordner die Konsole tatsächlich `Base` und `Module` lädt. Sie muss auf dasselbe Maschinenprojekt zeigen. |

1. Im Manager den lokalen Projektordner wählen und den QML Editor öffnen.
2. Unter **Menü → Projekt → ConsoleConfigurator · Module und Seiten … →
   Projekt wählen oder erstellen …** die Projektverwaltung öffnen.
   Die aktuelle Maske heißt in 1.54.4 **ConsoleLite · Projekte**.
3. **Projektordner auf dem Entwicklungs-PC** und **Projektordner auf der TNC7**
   prüfen. Der dort zusätzlich angezeigte **Motorordner auf der TNC7** gehört
   zur Systeminstallation, nicht zum eigenen Modul. **Speichern** übernimmt
   diese Angaben; es kopiert noch keine Dateien auf die Maschine.
4. Im QML Editor unten **Projekt / Maschine …** öffnen, das passende gespeicherte
   DNC-Profil wählen und **Maschine · Projektverzeichnis** prüfen. Für den
   aktuellen Seebacher Teststand lautet der vollständige Pfad
   `PLC:\python3\DMG_APPS\DMG_PLCbase\br_sh\ConsoleLite`.
   Mit **Speichern** die Zuordnung merken, anschließend bewusst **Verbinden**.
5. Kontrollieren, dass die laufende Konsole auf der Station dasselbe Projekt
   verwendet. Erst dann [vergleichen und übertragen](#/transfer-1500).

**Wichtig für 1.54.4:** Das Ändern des PC-Ordners oder des geplanten
Installationsorts aktualisiert nicht automatisch die gesonderte DNC-Zieladresse
oder die Zuordnung des bereits installierten Systems. Eine Eingabe in ein
Pfadfeld verschiebt kein vorhandenes Maschinenprojekt.

**Umbenennung in 1.54.4:** Im Referenzprojekt heißt die bisherige Mappe
`Project` jetzt `ConsoleLite`. Eigene Projekte vollständig samt `Base/DATA`,
Rezepten und eigenen Modulen übernehmen; keine Referenzkopie darüber entpacken.
Vor Git-Updates eigene Änderungen sichern oder committen. Unversionierte
Dateien können im alten Ordner zurückbleiben und müssen bewusst mitgenommen
werden. Bei einer Umbenennung auf der TNC zusätzlich DNC-Ziel und
`ConsoleLiteSystem/Config/runtime.json` abstimmen, anschließend **Restart Apps**.
Die Systemmappe bleibt unter `br_sh/ConsoleLiteSystem`. Transfer löscht keine
alten Ordner auf der Station.

## Systemteil im AppBundle und eigenes Projekt

**Diskussionsstand · noch keine Termin- oder Paketfreigabe, 02.12.2026:**
Die gemeinsame Systemmappe **ConsoleLiteSystem** soll durch die grundlegende
AppBundle-Installation im Wurzelverzeichnis des Basisprozesses bereitgestellt
und aktualisiert werden. Der Servicetechniker überträgt anschließend sein
eigenes Projekt mit `Base` und `Module`; die Systemdateien gehören nicht in
jedes Projektpaket. Projektordner und Systemmappe bleiben getrennt.

Das System benötigt die ausdrückliche Zuordnung zu diesem Projekt. Der
Projektort kann zwischen Niederlassungen unterschiedlich sein; ein fest
vorausgesetzter Ordner `br_sh` wäre dafür ungeeignet. Das Wurzelverzeichnis
des Basisprozesses ist nicht mit dem Unterordner `Base` im Projekt zu verwechseln.

**Heute in 1.54.4:** Der vollständige Seebacher Prüfstand enthält den Motor
noch unter `br_sh/ConsoleLiteSystem` und das Projekt unter `br_sh/ConsoleLite`.
Eine zentrale Base-Installation ist in der aktuellen Lieferung noch nicht
freigegeben. Die konkrete AppBundle-Version und ihr bestätigter Systempfad
werden erst nach Erhalt und Prüfung des offiziellen Pakets ergänzt. Ein
Termin steht noch nicht fest. Den derzeitigen Motor deshalb nicht
allein anhand dieses Zielbilds verschieben.

## Wann die Ordnerfrage erscheint

Steht im Projektfeld **Noch kein Projekt gewählt**, fragt der erste Start eines
Editors zunächst nach einem Projektordner. Nach der Auswahl wird der Editor
mit diesem Projekt geöffnet.

Ein gestarteter Editor übernimmt den gültigen Projektpfad seines Managerfensters.
Eine zweite Auswahl ist dann nicht erforderlich. Bei verschobenem oder fehlendem
Projekt den Pfad korrigieren. Mehrere Managerfenster können verschiedene Projekte
gewählt haben; vor Änderungen den Fenstertitel des Editors prüfen.

## Der Interface Editor zeigt die vorhandenen Module

Im aktivierten Manager **Interface Editor** doppelt anklicken. Der Editor öffnet
ein eigenes Fenster und liest die Module aus dem gewählten Projekt.

![Interface Editor nach dem Öffnen des bestehenden Projekts mit vorhandenen Modulen und Interface-Dateien](images/manager/interface-project-loaded-1525.png)

Links ist die **physische Projektstruktur** sichtbar. Der Fenstertitel nennt den
Projektpfad. Vor einer Änderung diesen Pfad prüfen, dann Modul und Interface-Gruppe
auswählen.

Seit 1.54.4 übernimmt die Baumansicht den konfigurierten Anzeigenamen und zeigt
den physischen Ordner dazu. Der Tooltip nennt den registrierten Modulplatz.
Ein physischer Ordner ohne Navigationseintrag ist als **nicht registriert**
markiert. **Schulungszentrum** gehört zu Platz 05 und **INFO** zu Platz 09;
die früheren Testordner `Bereich05` und `Bereich09` sind andere Bestände.
`Bereich04` bleibt als **Antriebsservice** erhalten. Bereich05–Bereich10 sind
aus dem Referenzprojekt entfernt und können in eigenen Projekten nach Prüfung
ihrer Verweise archiviert oder endgültig gelöscht werden.
Weiter im Kapitel [Interface Editor Schritt für Schritt](#/interface-editor).

## Ohne vorhandenes Projekt beginnen

Ein vollständig leerer eigener Ordner kann als neues Projekt vorbereitet werden:

1. Außerhalb der Programmmappe einen eigenen leeren Projektordner anlegen.
2. Im Manager **Projektordner wählen …** öffnen und diesen leeren Ordner auswählen.
3. Die Frage **Neues ConsoleLite-Projekt** und den angezeigten Zielpfad prüfen.
4. Die Anlage bestätigen. **Abbrechen** lässt den Ordner leer.
5. **Interface Editor** öffnen und über **+ Modul anlegen …** das erste Modul
   erstellen. Anschließend Interface-Gruppe und Variablen vorbereiten.

![Bestätigung vor der Anlage eines neuen Projekts im gewählten leeren Ordner](images/manager/manager-new-project-1526.png)

Es entstehen **Base/CONFIG** und **Module** mit den erforderlichen Konfigurationen.
Das erste eigene Modul erhält seine tatsächlichen Unterordner **PAGES**,
**CTRL** und **INTERFACES**. Eigene Module werden nicht aus einem
fremden Projekt kopiert. Ein nichtleerer Ordner ohne gültige Projektstruktur
wird nicht überschrieben oder stillschweigend umgewandelt.

## DNC erst als eigenen Schritt einrichten

Zum Gestalten, Speichern und lokalen Prüfen ist keine DNC-Verbindung erforderlich.
Der QML Editor zeigt **Hilfe** direkt neben **Menü**. Unter **DNC / RPC erklärt …**
erläutert er gespeicherte Herstellerprofile und die getrennte Aktion **Verbinden**.

![Hilfe steht direkt neben Menü in der Werkzeugleiste des QML Editors](images/manager/qml-help-toolbar-1526.png)

![DNC-Erklärung im QML Editor mit direktem Knopf zum bebilderten PDF-Leitfaden](images/manager/qml-dnc-help-1526.png)

[Bebilderten DNC-Serviceleitfaden als PDF öffnen](assets/docs/ConsoleLite_DNC_Kommunikation_Serviceleitfaden_DE.pdf).
Profilnamen und Adressen im Leitfaden sind Beispiele. Am Arbeitsplatz das
bewusst ausgewählte und freigegebene DNC-Profil verwenden.
Siehe auch [Verbindung und Transfer prüfen](#/advanced-station).
