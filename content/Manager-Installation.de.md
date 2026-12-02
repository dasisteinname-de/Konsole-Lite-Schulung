# Anhang A · ConsoleLite Manager installieren und starten

**Ein Programmordner, ein gewähltes Projekt und alle Editoren an einem Ort.**
Der ConsoleLite Manager öffnet Interface, QML, Grundtypen, Units und Sequence
als eigene Fenster. Die benötigten Python-/Qt-Bibliotheken gehören zum fertigen
Windows-Paket. Auf dem Arbeitsplatz ist dafür keine Python- oder VS-Code-Installation
erforderlich. Dieser Bedienweg gilt für Windows 10/11 x64.

Dies installiert die Werkzeuge auf dem **PC**. Die ConsoleLite-Systemteile auf
der **TNC** sind eine getrennte Installation. Ihre geplante Bereitstellung
durch das grundlegende AppBundle und die Zuordnung des eigenen Projekts stehen
unter [Systemteil und Projekt](#/manager-project/installation.system).

[Arbeitsplatz aktivieren](#/manager-activation) ·
[Projekt wählen und beginnen](#/manager-project)

## Das erhaltene Paket vollständig entpacken

1. Das Windows-Paket vom zuständigen Herausgeber erhalten und speichern.
2. Im Explorer **Alle extrahieren …** wählen. Die fertige Programmmappe an einen
   beschreibbaren Ort auf diesem PC legen.
3. Die entpackte Mappe öffnen und **CL7Manager.exe** starten.
4. Die benachbarten DLLs, Unterordner und Dokumente zusammenlassen. Ein einzelnes
   herauskopiertes EXE ist nicht der vollständige Programmordner.

```text
Eigene Programme/
└─ ConsoleLiteEditors/
   ├─ CL7Manager.exe       ← hier starten
   ├─ Updater/             ← vollständiger Updatehelfer
   ├─ System/
   ├─ Tools/
   └─ weitere Bibliotheken und Programmdateien
```

Der Anwender benötigt den **Manager mit den Editoren**. Der gesonderte License
Manager ist das Ausstellerwerkzeug; er gehört nicht zum normalen Aktivierungsweg
des Empfängers. Ein eventuell erhaltener gemeinsamer Download kann mehrere ZIPs
enthalten. Dann zuerst den äußeren Download und anschließend das darin enthaltene
Manager-Paket vollständig entpacken.

## Den ersten Start erkennen

![ConsoleLite Manager vor der Aktivierung mit noch gesperrten Werkzeugen](images/manager/manager-inactive-1526.png)

Oben stehen das CL7-Zeichen, **ConsoleLite Manager** und die Sprachauswahl.
Darunter zeigt das Projektfeld den gewählten Projektordner. **Noch kein Projekt
gewählt** ist beim ersten Start ein normaler Zustand.

Die erste Werkzeuggruppe enthält **Interface Editor** und **QML Editor**.
Die zweite enthält **Grundtypen**, **Units Editor** und **Sequence Editor**.
**Diagnostic Center** und **Schulung öffnen** stehen unten.

Vor der Aktivierung bleiben die Werkzeuge gesperrt. Die nächsten Schritte sind
im [Aktivierungsablauf](#/manager-activation) mit Bildern beschrieben.

## Nach der Aktivierung

![Aktivierter Manager mit farbigen, verfügbaren Werkzeugen](images/manager/manager-active-1526.png)

Die Statuszeile zeigt **Aktiviert für …**, und die Werkzeuge werden farbig.
Ein Doppelklick oder **Enter** öffnet das gewählte Werkzeug. Ist noch kein
Projekt zugeordnet, folgt zuerst die [bewusste Wahl des Projektordners](#/manager-project).
Bereits geöffnete Editoren bleiben eigenständige Fenster. Das Schließen des
Managers beendet diese Fenster nicht.

## Wenn das Fenster nicht erscheint

- Prüfen, ob die ZIP-Datei vollständig entpackt wurde und die EXE aus dieser
  entpackten Mappe gestartet wird.
- Im Taskbereich nach einem bereits geöffneten Fenster sehen; ein zweiter Start
  kann ein vorhandenes Editorfenster in den Vordergrund holen.
- Im Manager **Installation prüfen …** verwenden und die angezeigte Meldung dem
  Herausgeber geben. Für diesen lokalen Test ist keine Maschinenverbindung nötig.
- Bei **Systemordner enthält keinen vollständigen ConsoleLite-Motor** den
  vollständigen geprüften Programmstand verwenden. Keine einzelnen Python-
  oder Projektdateien als Reparatur austauschen.

## Programmupdate auf diesem Arbeitsplatz

1. Eigene Entwürfe speichern und alle Editoren schließen.
2. Den vom Herausgeber gelieferten **signierten Update-ZIP** speichern.
3. Im Manager **Programm → Signiertes Update installieren …** öffnen und den
   Update-ZIP wählen. Dieses Update wird nicht vorher wie ein normales
   Installationspaket entpackt.
4. Eine Vorbereitungsanzeige erscheint. Der Manager bleibt
   sichtbar, bis das eigenständige Updatefenster seine Bereitschaft bestätigt.
   Dieses Fenster bleibt während des gesamten weiteren Ablaufs geöffnet.
5. Fortschritt und Meldungen im Updatefenster beobachten. Es prüft den alten
   Stand, die Signatur und die vorbereiteten neuen Dateien.
6. Nach der ersten Prüfung Zielordner, Versionswechsel und entfallende Dateien
   kontrollieren. Erst **Update installieren** bestätigt den Wechsel. Bis dahin
   kann die Prüfung abgebrochen werden. Während des bestätigten Dateiwechsels
   bleibt das Fenster geöffnet; es lässt sich nicht versehentlich schließen.
7. Am Ende erscheint **Update vollständig übernommen** im selben Fenster.
   Gewünschte Optionen markieren und **Fertig** wählen:

| Option | Wirkung beim Abschluss |
| --- | --- |
| Manager nach dem Schließen starten | Startet den aktualisierten Manager aus genau diesem Programmordner. |
| Manager-Verknüpfung auf dem Desktop erstellen | Legt einen Link **ConsoleLite Manager** für den aktuellen Benutzer an. |
| Manager im Startmenü unter ConsoleLite eintragen | Legt **ConsoleLite → ConsoleLite Manager** im persönlichen Startmenü an. |

Ohne Auswahl schließt nur das Updatefenster. Ein gleichnamiger Link zu einer
anderen Installation wird nicht still umgestellt. Fehlgeschlagene Abschlussaktionen
stehen im Fenster; sie machen ein bereits installiertes Update nicht
rückgängig. Danach Aktivierungsstatus und Projektpfad im Manager kontrollieren.

### Separaten Updatehelfer verwenden

Falls der eingebaute Updateweg nicht verfügbar ist, das vom Herausgeber
bereitgestellte Paket **ConsoleLiteUpdater** vollständig **außerhalb** des
Programmordners entpacken. `CL7Updater.exe` öffnen, das signierte Update-ZIP
und den zu aktualisierenden `CL7Manager.exe` wählen. Eigene Entwürfe speichern,
Manager und Editoren schließen, Vorschau prüfen und bestätigen. Der Start des
Helfers allein installiert noch nichts.

Mehrere entpackte Programmstände sind unabhängige Installationen. Das
Projektfeld einer alten Kopie zeigt daher nicht zwingend denselben Pfad wie das
der aktuellen Installation. Im Updatefenster den **Programmordner** prüfen und
den späteren Desktop-/Startmenü-Link auf diese eine gewählte Installation richten.

### Wenn Windows den Updatehelfer blockiert

Die **CL7-Produktsignatur im ZIP** prüft das Paket. Eine
**Windows-Programmsignatur der EXE** ist eine andere Prüfung. Eine erfolgreiche Paketprüfung
garantiert deshalb nicht, dass die lokale Windows-Richtlinie den Start erlaubt.

Bei einer Blockade bleibt der Manager geöffnet und zeigt den Startfehler.
Die Meldung aus Windows-Sicherheit bzw. dem CodeIntegrity-Protokoll an den
Herausgeber geben. Benötigt wird eine zur Windows-Richtlinie passende
Programmsignatur oder Freigabe; Schutzfunktionen nicht abschalten.
Den erfolgreichen Programmstart auf diesem PC anschließend prüfen.

Die Lizenz bleibt auf **demselben Computer und im selben Windows-Benutzerprofil**
erhalten. Sie liegt außerhalb des Programmordners. Projektordner und eigene
AppPools bleiben getrennt. Der Helfer behält die vorherige Programmmappe als
Rückkehrstand. Ein Update für eine andere Ausgangslieferung oder lokal veränderte
bekannte Programmdateien wird mit einer Meldung abgewiesen.

Eine neue oder andere VM beziehungsweise ein anderer Computer benötigt eine
eigene Arbeitsplatzlizenz. Die DNC-Komponenten des Herstellers werden getrennt
installiert; die Freigabe der Editoren allein richtet noch keine Maschinenverbindung ein.
