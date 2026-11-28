# 6 · Unit-Taste, Sequence und Sequence Viewer

Jetzt kommen die Ablaufanzeigen in die Maske. Sie gehören ans Ende von
Fortgeschrittene: Erst verstehst und prüfst du den Ablauf, dann projektierst
du seine Darstellung. Basic bleibt bei Konsolenbedienung und 17 Grundelementen.

**Die zwei eigenen Bibliothekselemente heißen Sequence und Sequence Viewer.**
Beide lesen gespeicherte Definitionen und verfügbare Laufzeitbeobachtungen.
Sie schreiben keine PLC-Ausgänge und geben keine Start-, Stop-, Reset- oder
Quittieranforderung aus. Eine gespeicherte Datei beschreibt den Ablauf; erst
ein passender frischer Laufzeitstand zeigt, was dieser Ablauf gerade tut.
Die Unit-Taste ist dagegen ein normales Button-Element mit einer gesonderten
Aktionszuordnung. Den Unterschied vertieft [Button Schritt für Schritt](#/button).

**Voraussetzungen:** Eine eigene editierbare LOCAL-Projektkopie und mindestens
eine gültige, gespeicherte Kette aus dem [Kettenlehrgang](#/advanced-chain).
Für den Vergleich zwei unterschiedliche Namen verwenden, etwa **KursA** und
**KursB**. Für Zustandsbeobachtung muss der verantwortliche LOCAL-Simulator
seinen passenden Zustand bereitstellen. Das Anzeigen der Kette stellt diesen
Simulator nicht her. Rechte auf Modul, Seite und Element gelten zusätzlich;
die [gemeinsamen Elementeinstellungen](#/elements) erklären Geometrie, TextDB,
Sichtbarkeit und Bedienrechte.

## Unit-Aktion: zuerst die Live-Ansicht

![17a. Live-Offline: Eine Unit-Taste in der vollständigen Konsole mit Navigation und acht festen F-Tasten](images/advanced-17-unit-button-live.png)

Diese Taste ist ein normales Button-Element mit einer gespeicherten
Unit-Aktionsauswahl. Die festen F1–F8 am rechten Rand sind andere Elemente;
deren vollständige Aktionsprojektierung wird hier nicht als fertig dargestellt.

### Danach im Editor zuordnen

![17b. Entwurf: Rechts sind ActionType Unit sowie Gerät, Aktion und Überwachung direkt in den Eigenschaften sichtbar](images/advanced-17-unit-button-entwurf.png)

1. In deiner freien Kursseite einen **Button** aus der Bibliothek einsetzen.
2. Auswählen, verständlich beschriften und unter den Aktionseigenschaften
   **Aktionsart = unit** wählen. Das ältere Bild nennt denselben Modus
   **ActionType Unit**.
3. In der eingeblendeten Auswahl Unit, Aktion und Überwachung festlegen.
   Zusätzliche deklarierte Parameter erscheinen nur bei Bedarf.
4. **Zuordnung übernehmen (kein Start)** wählen, speichern und wieder öffnen.
5. Gespeicherte Unit und Aktion erneut kontrollieren; kein QML- oder Python-
   Skript in ein Freitextfeld eintragen.

**Erwartung:** Die Konfiguration bleibt erhalten. Ohne angeschlossenen
Ausführungsowner meldet die Taste beim Betätigen eine Sperre, keinen
angeblichen Erfolg. Diese Übung prüft die Projektierung, nicht die native
Maschinenausführung. Die Kette wurde im Sequence Editor separat LOCAL geprüft.

## Sequence: eine feste Kette anzeigen

![18a. Live-Offline: Die fest gewählte Kurskette wird mit Schritten und Bedingungen dargestellt; fehlende Live-Daten bleiben ausdrücklich unbekannt](images/advanced-18-sequence-live.png)

Sequence passt, wenn diese Seite einen fest zugeordneten Ablauf zeigen soll.
Auf dem Bild fehlen angeschlossene Live-Daten. Deshalb sind UNKNOWN und der
Hinweis auf die fehlende Verbindung richtig, nicht ein scheinbar aktiver
grüner Schritt. Das Öffnen der Anzeige startet die Kette nicht.

**LOCAL-Beispiel vorbereiten:** Die bereits entworfene Kette unter einem
eigenen Namen speichern, beispielsweise
`Base/SEQUENCE/KursA.sequence.json`. Eine zweite eigene Kette kann unter
`Module/Schulungszentrum/SEQUENCE/KursB.sequence.json` liegen. Diese Ordner
gehören zur Kurskopie; bei einem anderen Modul dessen tatsächlichen Namen
verwenden. Jede Datei zunächst im PC Sequence Editor öffnen und Struktur
und Namen prüfen. Für die erste Anzeigeprüfung beide Ketten gestoppt lassen.

### So entsteht diese Ansicht

![18b. Entwurf: Sequence auswählen und rechts die feste sequenceFile der eigenen Kurskette einstellen](images/advanced-18-sequence-entwurf.png)

1. **Sequence** aus der Bibliothek einsetzen und die Fläche passend groß ziehen.
2. Unter **Beobachtete Kette → Sequence-Datei (sequenceFile)** den tatsächlichen
   projektbezogenen Dateipfad der eigenen gespeicherten Kette einstellen. Die
   Kursaufnahme verwendet KursUnits; bei dir den tatsächlich gespeicherten
   Dateinamen benutzen, nicht den Bildtext abschreiben.
3. **Sequence-Thema / Ordner (sequenceFolder)** zunächst leer lassen. Unter
   **Weitere: Sequence-Ansicht** die **Kompaktansicht** ausschalten, um die
   ausführliche Ansicht zu prüfen. **Schritte im Ausschnitt = 5**,
   **Gesamtübersicht** an und **Aktivem Schritt folgen** an einstellen.
4. Speichern, Live-Vorschau öffnen und Namen sowie Schrittstruktur vergleichen.
5. Ohne Live-Backend ausdrücklich den Hinweis auf fehlende Daten zeigen.

Die F1–F8 **innerhalb** der Ablaufdarstellung sind deren Ansichtsbedienung.
Sie sind von den festen Konsolentasten ganz rechts zu unterscheiden. Ansicht
wechseln oder den aktiven Schritt verfolgen ist kein Start-/Stop-Befehl.

**Erwartetes Ergebnis:** Name und Schritte von KursA erscheinen. Ohne
passenden frischen Snapshot bleibt der Laufzustand unbekannt. Eine andere
Kette im Sequence Editor zu öffnen ändert die fest eingetragene Datei dieses
Elements nicht. Nach Speichern und Wiederöffnen müssen dieselbe Datei und
die projektierten Ansichtsanfänge erhalten sein. Ein Dateipfad außerhalb
der nativen Kettenordner ist kein lesbares Viewerziel; ein vorhandener
Dateiname allein beweist noch keine gültige Kettendefinition.

### Eigenschaften und lokale Ansichtsänderungen auseinanderhalten

| Feld im QML Editor | Bedeutung |
| --- | --- |
| **Sequence-Datei** | Nur beim Element **Sequence**: feste `.sequence.json`-Quelle. Projektbezogene Pfade machen eine Kurskopie nachvollziehbar; die Datei muss im eigenen nativen Kettenbereich liegen. |
| **Sequence-Thema / Ordner** | Optionaler Katalogbereich. Zulässig sind `Base/SEQUENCE` und `Module/<Name>/SEQUENCE` mit Unterordnern. Beim **Sequence Viewer** bedeutet leer: gemeinsame und moduleigene Ketten dieses Projekts anbieten. Beim festen **Sequence** bleibt ohne Thema die feste Datei maßgeblich. |
| **Kompaktansicht** | An: schmale Übersicht, ein angeklickter Schritt öffnet Details. Aus: ausführliche Ansicht mit eigenem F-Ansichtsmenü. |
| **Schritte im Ausschnitt** | `0` passt sich der Höhe an; feste Werte sind `5`, `10`, `15` oder `20`. In fixierter Detaildiagnose werden drei Schritte gezeigt. |
| **Gesamtübersicht** | Anfangsvorgabe für die Miniatur der ganzen Kette, auch mit parallelen Zweigen. |
| **Aktivem Schritt folgen** | Anfangsvorgabe: dem beobachteten aktiven Schritt folgen oder eine Diagnoseauswahl festhalten. |

Die Laufzeit kann ihre **Ansichtseinstellungen** je Kettendatei lokal speichern.
Sie ändern weder die Kettendefinition noch die Seitenprojektierung. Deshalb
kann eine bereits benutzte Kette mit der zuletzt gewählten Dichte oder Ecke
öffnen. **Ansicht Reset** stellt die projektierten Anfangswerte wieder her.
Die Seite mit **Speichern** zu sichern ist ein anderer Vorgang.

### Das eigene F-Menü und die Details bedienen

In der ausführlichen Ablaufansicht kann ihr eigenes Menü mit der Maus oder
bei fokussierter Ansicht mit F1–F8 bedient werden. Die Konsolentasten ganz
rechts bleiben davon getrennt.

| Ansichtsbedienung | Wirkung |
| --- | --- |
| **F1 Zurück** | Aus einer geöffneten Übersicht, einem CALL-Detail oder einem Detailfenster zurückgehen. |
| **F2 Fixieren / Folgen** | Den ausgewählten Schritt festhalten oder wieder dem aktiven Schritt folgen. Fixieren friert nicht die eingehenden Werte ein. |
| **F3 Ansicht** | Zwischen kompakter, normaler und ausführlicher Diagnosedichte wechseln. |
| **F4 Transitionen** | Aktive/ausgewählte, alle oder ausgeblendete Übergangsinformationen wählen. |
| **F5 Aktionen** | Aktionsdetails schließen, aktiv/ausgewählt oder vollständig anzeigen. Die Aktion wird dabei nur gelesen. |
| **F6 Übersicht** | Miniatur durch die vier Ecken schalten oder ausblenden. Ein Schritt in der Miniatur kann zur Diagnose gewählt werden. |
| **F7 Schrittanzahl** | Automatisch, 5, 10, 15 oder 20 als Ausschnitt wählen; die fixierte Detaildiagnose bleibt auf drei Schritte konzentriert. |
| **F8 Ansicht Reset** | Ansichtsänderungen auf die Anfangsvorgaben zurücksetzen, keinen Ablauf zurücksetzen. |

Einen Schritt anklicken, um ihn zu fixieren. Zeitwerte, Transitionen,
Interlock und Aktionen gehören zu diesem Schritt. Ein angeklickter Kontakt
oder Vergleich öffnet die erklärende Bedingungsansicht mit Quelle, Istwert
und erwarteter Bedingung, soweit diese Beobachtung vorhanden ist. Eine
CALL-Karte öffnet den ausgewählten Aufruf; **Zurück** schließt ihn wieder.
Vorgezeichnete Nachfolger zeigen mögliche Pfade, keine Vorhersage des
nächsten erfüllten Übergangs.

Wird **Startbedingungen** angeboten, öffnet der Eintrag die Diagnose der
bestätigten Voraussetzungen und ihrer Ursachen. **ERFÜLLT**, **FEHLT**,
**NICHT PROJEKTIERT** und **UNBEKANNT** sind verschiedene Aussagen. Das Öffnen
dieser Auskunft ist selbst dann kein Start, wenn der Text „Start freigegeben“
lautet. Bei fehlenden Laufzeitdaten bleibt die Diagnose unbekannt.

### Optional mehrere Ketten in einer Übersicht vergleichen

Das feste Element **Sequence** kann zusätzlich einen ausdrücklich
projektierten **Sequence-Thema / Ordner** besitzen. Dann bietet seine Ansicht
**Ketten wählen** an. Im eigenen Ordner bis zu zehn Ketten markieren und
**Übersicht anzeigen** wählen. Jede Spalte gehört zu ihrer benannten Kette;
deren Zustand kann unabhängig unbekannt, gestoppt, aktiv oder gestört sein.
Eine Spalte anklicken, um diese Kette näher anzusehen. Auswahl und Übersicht
starten keinen der Abläufe.

Für die erste Übung genügt `Base/SEQUENCE` mit zwei eigenen Ketten. Nach dem
Vergleich wieder zur festen Datei zurückkehren und beim Wiederöffnen prüfen,
welche Datei und welcher Themenordner tatsächlich in der Seite gespeichert
sind. Diese Themenübersicht ist von der Modul-/Kettenauswahl des folgenden
eigenen **Sequence Viewer**-Elements zu unterscheiden.

## Sequence Viewer: den Ablauf auswählen

![19a. Live-Offline: Der Viewer bietet Modul- und Kettenauswahl über der Beobachtungsfläche](images/advanced-19-viewer-auswahl.png)

Beim Viewer wählt der Bediener den Ablauf aus einem lesenden Katalog. Zuerst
**Modul wählen**, dann **Kette wählen**. Wenn mehrere Aufrufinstanzen relevant
sind, muss auch die konkrete Instanz eindeutig ausgewählt werden. Eine
gemeinsame Definition bedeutet nicht einen gemeinsamen Zustand aller Aufrufe.

![19b. Nach der Auswahl erscheint die konkrete Kurskette; ohne frische Laufzeitdaten wird weiterhin kein aktiver Anlagenzustand behauptet](images/advanced-19-viewer-live.png)

### Den Katalog projektieren

![19c. Entwurf: Sequence Viewer verwenden und sequenceFolder auf den gewünschten lesenden Katalogbereich setzen](images/advanced-19-viewer-entwurf.png)

1. Das eigene Element **Sequence Viewer · Modul / Kette** einsetzen.
2. Unter **Beobachtetes Modul / Thema → Sequence-Thema / Ordner
   (sequenceFolder)** zunächst leer lassen. So werden die gemeinsamen
   Ketten unter `Base/SEQUENCE` und die moduleigenen Ketten unter
   `Module/<Name>/SEQUENCE` angeboten. Für eine gezielte Ansicht einen
   tatsächlich vorhandenen nativen Ordner eintragen, etwa
   `Module/Schulungszentrum/SEQUENCE`. Ein freier Name wie LOCAL_EXAMPLES
   allein ist kein gültiger Projektbereich.
3. Speichern und Live-Vorschau öffnen. Der Viewer beginnt ohne willkürlich
   vorausgewählte laufende Kette.
4. Modul und Kurskette auswählen. Titel und Struktur mit dem Sequence Editor
   vergleichen. Mit **Neu lesen** den Katalog bewusst aktualisieren.
5. Auswahl wechseln und prüfen, dass kein Zustand der vorherigen Auswahl als
   angeblich aktueller Zustand der neuen Kette stehen bleibt.

Die Auswahl beobachtet nur. Sie installiert keine Laufzeit, startet keine
Kette und erzeugt keine PLC-Verbindung.

### Den leeren und den eingeschränkten Katalog nachvollziehen

Mit den beiden oben gespeicherten Kursketten lässt sich die Auswahl ohne
Maschine wiederholbar prüfen:

1. **Sequence-Thema / Ordner** leer speichern und **Live (Offline)** öffnen.
2. Erst **Modul wählen…**, dann **Kette wählen…** bedienen. Die gemeinsame
   Kette KursA liegt unter **Allgemein**, KursB unter **Schulungszentrum**.
   Beide Namen und die jeweilige Definition müssen unterscheidbar sein.
3. KursA wählen, dann das Modul wechseln. Alte Schritt-/CALL-Details müssen
   verschwinden; eine Kette des neuen Moduls erst ausdrücklich auswählen.
4. **Neu lesen** betätigen. Auch danach wird keine erste Kette still gestartet
   oder als bereits ausgewählt übernommen.
5. In den Editor zurückkehren, den Bereich auf
   `Module/Schulungszentrum/SEQUENCE` begrenzen, speichern und wieder öffnen.
   Jetzt darf die gemeinsame KursA nicht angeboten werden; KursB bleibt
   erreichbar. Die Begrenzung wird nicht durch Neu lesen aufgehoben.
6. Wieder leer einstellen und speichern. Das gesamte native Projekt wird
   erneut angeboten. Die vorausgewählte Live-Kette ist keine neu gespeicherte
   feste `sequenceFile` dieses Viewer-Elements.

Der Katalog liest gültige `.sequence.json`-Dateien, einschließlich nativer
Unterordner. Er liest keine beliebigen Dokumentordner und verfolgt keine
verknüpften Verzeichnisbäume. Bei der Meldung **Katalog begrenzt** einen
kleineren Themenordner wählen: Die gemeinsame Grenze liegt bei 200 Dateien,
2000 untersuchten Einträgen und sechs Unterordnerebenen. Eine nicht
angebotene ungültige Datei zuerst im PC Sequence Editor öffnen und dort
prüfen; **Neu lesen** repariert ihren Inhalt nicht.

### Bei Bibliotheksketten die konkrete Instanz wählen

Bei einer typgebundenen Bibliothekskette unter `Base/SEQUENCE/Allgemein` kann
zusätzlich **Instanz / Aufruf** erscheinen. Hier wird ein gespeicherter
CALL in einer Hauptkette gewählt, etwa eine bestimmte Unit in einem
bestimmten Schritt. Zwei Aufrufe derselben Vorlage besitzen getrennte
Laufzustände. Ohne ausdrückliche Instanzauswahl bleibt die Beobachtung leer.

Zuerst den eigenen CALL aus dem [CALL-SK-Lehrgang](#/advanced-call) in einer
Hauptkette speichern. Danach die passende Bibliothekskette und mit
**Instanzen** den gewünschten Aufruf suchen. Name der Hauptkette,
Schrittnummer und Unit vergleichen. Eine Zuordnung ohne passenden LOCAL-Lauf
meldet **CALL projektiert · noch keine passende LOCAL-Laufbeobachtung**.
Erst ein passender beobachteter Kindzustand derselben Typ-/Kettenversion
zeigt den Lauf. Eine andere Version oder ein anderer Aufruf darf dessen
Zustand nicht übernehmen. Beim Modulwechsel werden auch Instanz und Details
verworfen.

## Aktuelle Daten und letzten Stand unterscheiden

Ein Viewer kann die gespeicherte Struktur auch ohne laufende Beobachtung
zeigen. Das bestätigt keine erfüllten Bedingungen. Ein Snapshot muss zur
gewählten Kette und gegebenenfalls zum gewählten Aufruf passen. Ohne neue
Beobachtung wird er nach mehr als drei Sekunden als veraltet behandelt;
der letzte Stand kann ausdrücklich zur Diagnose sichtbar bleiben.

**LOCAL-Prüfung:** Eine eigene einfache Kette im verantwortlichen PC
Sequence Editor lokal laufen lassen und im Viewer beobachten. Name, aktiven
Schritt und eine veränderte LOCAL-Bedingung vergleichen. Danach den erzeugenden
Simulator schließen. Die Beobachtung muss nach Ablauf der Frischezeit
**LIVE-DATEN FEHLEN / UNKNOWN** melden. Ein zuletzt grüner Schritt darf nicht
weiterhin als bestätigter aktueller Anlagenzustand gelten. Den Viewer wieder
zu öffnen ist kein Wiederanlauf.

| Beobachtung | Ursache und nächster Schritt |
| --- | --- |
| Keine Kette angeboten | Tatsächlichen nativen Ordner, gespeicherte gültige Dateien und Leserechte prüfen; danach **Neu lesen**. |
| Kurskette außerhalb des gewählten Themas | Gewollte Bereichsbegrenzung. Einen passenden Ordner oder bewusst leer projektieren; keinen fremden Pfad raten. |
| Struktur da, Laufzustand unbekannt | Keine passende frische Laufzeitbeobachtung. Datei, Kettenidentität, ausführenden LOCAL-Simulator und Alter getrennt prüfen. |
| Nach Modulwechsel fehlen alte Details | Erwartet: Daten der früheren Auswahl dürfen nicht der neuen Kette zugerechnet werden. Neue Kette ausdrücklich wählen. |
| Instanzliste leer | Noch kein passender gespeicherter CALL dieser Typ-/Kettenversion oder falsche Bibliothekskette; Hauptkette und Version prüfen. |
| Ansicht springt zurück zum aktiven Schritt | **Folgen** ist an. Für die Diagnose **Fixieren** wählen; neue Messwerte werden weiterhin gelesen. |
| Kleine Schrittzahl trotz Einstellung 20 | In fixierter Detaildiagnose sind drei Schritte vorgesehen. **Folgen** oder eine andere Ansichtsart wählen. |
| Alte Ecke/Dichte nach Wiederöffnen | Lokale Ansichtseinstellungen können die Anfangsvorgabe ergänzen. **Ansicht Reset** setzt die Ansicht zurück. |
| F8 setzt die Kette nicht zurück | Erwartet: **Ansicht Reset** betrifft nur die Darstellung. Eine wirkliche Reset-Aktion ist ein anderer Bedienweg. |
| Unerwartete Farben bei Themewechsel | Text, Rahmen, Miniatur, Bedingungs- und CALL-Details zusammen im hellen und dunklen Theme prüfen. Die Farbe ersetzt keine Zustandsbeschriftung. |

## Welches Element passt?

| Bedarf | Element |
| --- | --- |
| Diese Seite gehört zu genau einer gespeicherten Kette | Sequence mit fester Datei |
| Bediener soll Modul und Kette selbst auswählen | Sequence Viewer mit Katalog |
| Bediener soll eine erlaubte Geräteaktion anfordern | Unit-Button mit getrennt geprüftem Ausführungsowner |

## Abschlusskontrolle

- [ ] Erst das Live-Zielbild erklären, dann die gespeicherten Eigenschaften zeigen.
- [ ] Unit und Aktion über die Auswahl wiederfinden, ohne Skriptwissen.
- [ ] Feste Datei und wählbaren Katalog auseinanderhalten.
- [ ] Keine Verbindung als UNKNOWN zeigen, nicht als „alles bereit“.
- [ ] Anzeigenavigation von einer tatsächlich wirksamen Bedienhandlung unterscheiden.
- [ ] Feste Datei, leerer Gesamtkatalog und ausdrücklich begrenztes Thema nach
  Speichern/Wiederöffnen erneut vergleichen.
- [ ] Kompaktansicht, Schrittzahl, Gesamtübersicht und Folgen als gespeicherte
  Anfangsvorgaben wiederfinden; lokale Ansichtseinstellungen getrennt erklären.
- [ ] F2 bis F8, Schritt-/Bedingungs-/CALL-Details und Zurück ohne Startwirkung
  bedienen; bei Bedarf die Themenübersicht mit zwei Ketten vergleichen.
- [ ] Bei einer typgebundenen Kette die richtige gespeicherte CALL-Instanz
  wählen und einen fehlenden oder veralteten LOCAL-Lauf ehrlich erkennen.

Diese Liste beschreibt die auszuführenden Abnahmeschritte. Sie behauptet
keinen abgeschlossenen Maschinentest. Die ursprünglichen, datierten Bilder
bleiben Anschauungsmaterial ihres jeweiligen Stands; die nativen Ordner- und
Frischeregeln oben beschreiben die aktuelle Projektierung.

[Zum Abschlussauftrag und Prüfblatt →](#/advanced/abschlussaufgabe)
