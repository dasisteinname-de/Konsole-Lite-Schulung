# ConsoleLite Manager · ein Start für alle Editoren

**Zuerst den Arbeitsplatz aktivieren und das Projekt wählen. Dann im Interface
Editor die Daten vorbereiten und im QML Editor die Maske gestalten.** Der
Manager ist der gemeinsame Einstieg; die Werkzeuge öffnen eigene Fenster.

![ConsoleLite Manager vor der Aktivierung mit gemeinsamer Projektwahl und Werkzeuggruppen](images/manager/manager-overview-local-1540.png)

## Den Manager starten

1. Das erhaltene Windows-Managerpaket vollständig mit **Alle extrahieren …**
   entpacken. Auf dem Arbeitsplatz ist dafür keine eigene Python-Installation nötig.
2. Im entpackten Ordner **ConsoleLiteEditors** die **CL7Manager.exe** starten.
   Die benachbarten Bibliotheken und Unterordner zusammenlassen.
3. Auf einem neuen Arbeitsplatz zeigt der Manager **Nicht aktiviert** und
   **Noch kein Projekt gewählt**. Zuerst die Aktivierung abschließen.

Der gesonderte License Manager ist das Werkzeug des Herausgebers. Zum Arbeiten
mit den Editoren genügt der normale ConsoleLite Manager. Den vollständigen
Installations- und Updateweg findest du unter [Installation & Start](#/manager-installation).

## Den Arbeitsplatz aktivieren

1. Unten links **Aktivierung …** öffnen und **Anforderung speichern …** wählen.
   Die erzeugte Antragsdatei an den zuständigen Herausgeber geben.
2. Die für diesen Arbeitsplatz zurückerhaltene signierte Lizenz speichern.
3. Im Manager **Aktivierung … → Lizenz importieren …** öffnen und diese
   Lizenzdatei wählen. Danach muss **Aktiviert für …** erscheinen.

![Aktivierung mit Antrag speichern und Lizenz importieren](images/manager/manager-activation-1526.png)

**Antrag und Lizenz sind verschiedene Dateien.** Der eigene Antrag aktiviert
die Werkzeuge noch nicht. Bleiben sie gesperrt, zuerst den Import und die
Zuordnung zum richtigen PC beziehungsweise zur richtigen VM prüfen.
Der bebilderte Ablauf steht unter [Lizenz aktivieren](#/manager-activation).

## Das richtige Projekt wählen

Im Manager **Projektordner wählen …** öffnen. Den äußeren Ordner
wählen, der **Base/CONFIG** und **Module** enthält:

```text
MeinProjekt/                    ← diesen Ordner auswählen
├─ Base/
│  └─ CONFIG/
└─ Module/
   └─ Kursmodul/
      ├─ PAGES/
      ├─ CTRL/
      └─ INTERFACES/
```

Der vollständige Pfad erscheint oben im Manager. Nicht den Programmordner,
den tieferen Ordner `Module` oder einen Systemordner auswählen. Ein gestarteter
Editor übernimmt den bereits gültigen Projektpfad dieses Managerfensters.

Dieser Pfad bezeichnet die Arbeit **auf dem PC**. Das Ziel **auf der TNC** und
die Projektzuordnung des installierten Systems werden gesondert geprüft:
[PC-Projekt und Maschinenziel zuordnen](#/manager-project/installation.paths).

Ohne vorhandenes Projekt einen **eigenen leeren Ordner** außerhalb der
Programmmappe wählen. Vor der Anlage die Bestätigung **Neues ConsoleLite-Projekt**
und den Zielpfad prüfen. Anschließend im Interface Editor das erste eigene
Modul anlegen. Ein älteres Projekt mit `KonsoleLite/MODULES` wird durch die
Ordnerwahl nicht umgestellt. Den passenden älteren Programmstand verwenden
oder ausdrücklich in eine neue native Kopie migrieren.
[Anhang C · Projekt wählen](#/manager-project) beschreibt beide Einstiege.

## Die Werkzeuge zuordnen

In der ersten Werkzeuggruppe stehen **Interface Editor** und **QML Editor**.
Nach der Aktivierung öffnet ein Doppelklick oder **Enter** das gewählte Werkzeug.

| Werkzeug | Aufgabe im Kurs |
| --- | --- |
| **Interface Editor** | Module, Interface-Gruppen und typisierte Variablen vorbereiten. |
| **QML Editor** | Seiten und Elemente gestalten und vorhandene Variablen zuordnen. |
| **Grundtypen / Units Editor / Sequence Editor** | Später Logikbausteine und Abläufe bearbeiten. |
| **Diagnostic Center** | Vorhandene Diagnosemöglichkeiten bewusst öffnen. |
| **Schulung öffnen** | Zu diesen Lernfolgen zurückkehren. |

Geöffnete Editoren bleiben eigenständige Fenster. Beim Wechsel das zugehörige
Projekt im Fenstertitel prüfen; mehrere Managerfenster können verschiedene
Projekte gewählt haben.

## Vom Interface zur QML-Seite

1. Im aktivierten Manager zuerst **Interface Editor** öffnen. Das eigene
   Kursmodul und eine Interface-Gruppe auswählen oder anlegen.
2. Eine einfache **LOCAL-Variable** vorbereiten, beispielsweise einen Integer
   mit Startwert `50`. Übernehmen und speichern. Der Interface Editor zeigt
   die Daten und ihre Python-Deklaration gemeinsam.
3. Zum Manager wechseln und **QML Editor** öffnen. Er übernimmt dasselbe
   gewählte Projekt. Eine eigene Seite öffnen und beispielsweise ein
   Textelement einfügen.
4. Die vorbereitete Variable über die Variablenauswahl zuordnen, speichern
   und die Anzeige in der lokalen Live-Vorschau prüfen.

Für diese erste Übung ist keine Maschinenverbindung nötig. Die genaue
Variablenanlage folgt direkt im [Interface-Kapitel](#/interface-editor);
den anschließenden Seitenaufbau erklärt [Projektaufbau und QML Editor](#/project).

## Den Kursstart prüfen

- Der Manager zeigt **Aktiviert für …** und den beabsichtigten Projektpfad.
- Interface Editor und QML Editor arbeiten am selben Kursprojekt.
- Die erste Variable ist bewusst LOCAL; ihre Anzeige wurde lokal geprüft.

Damit sind Arbeitsplatz, Daten und Maskenbearbeitung zugeordnet. Die lokale
Übung ist keine PLC-, HEROS- oder Maschinenfreigabe.
