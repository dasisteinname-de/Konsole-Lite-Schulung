# Schulungsunterlagen für Servicetechniker

**Im [ConsoleLite Manager](#/manager) beginnen:** Arbeitsplatz aktivieren,
Projekt wählen, Variablen im Interface Editor vorbereiten und die Seite im
QML Editor gestalten. Die bebilderten Anhänge erklären
[Installation und Programmupdate](#/manager-installation),
[Aktivierung des Arbeitsplatzes](#/manager-activation) und
[Auswahl oder Anlage eines Projekts](#/manager-project).

Der Kurs führt von einer verständlichen Bedienmaske zu Gerätezuordnungen und
lokal geprüften Schrittketten. QML-, Python- oder JSON-Vorkenntnisse sind nicht
nötig. Maschinenkenntnisse helfen zu entscheiden, welche Rückmeldung ein Ziel
bestätigt und welche Bedingungen vor einer Aktion gelten müssen.

Zwei Teile mit je zwei Tagen; Richtwert fünf Stunden Arbeitszeit pro Tag
zuzüglich Pausen.
Kurze Erklärung, gemeinsames Vormachen, selbst ausführen und gegenseitig
erklären wechseln sich ab. Die Unterlagen begleiten die Übungen, nicht umgekehrt.

## Weitere Werkzeuge im Kurs

Das Kapitel **Trend-/XY-Diagramm** erklärt Kanäle, Zonen, Aufnahme,
Ansicht und den optionalen Minutenring anhand einer LOCAL-Übung.

Weitere Übungen behandeln Arbeitsbereiche, Zugriffsprofile und KOP,
Explorer / CFG, Projekttransfer sowie AppPool-Import und -Veröffentlichung.
Den CFG-Vollkatalog nur als ausdrücklichen VM-Messlauf untersuchen.

## Ablage und Trennung von der Konsole

Der vorgesehene Lernort ist die eigenständige Schulungswebsite aus dem
[öffentlichen Schulungs-Repository](https://github.com/dasisteinname-de/Konsole-Lite-Schulung).
Hier liegen Kurse, Bildfolgen und Browser-Lernmodelle. Die Übungen erfolgen in
eigenen Projektkopien; die Konsole bleibt auf Bedienung und Diagnose konzentriert.
Für die Website und die LOCAL-Übungen ist keine PLC-Verbindung nötig.

## Lernweg über vier Tage

| Teil | Tag | Schwerpunkt | Eigenes Ergebnis |
| --- | --- | --- | --- |
| [Basic](#/basic) | 1 | Manager und Interface kennenlernen, Konsole bedienen, Bild und BMK LED | Vorbereitete Kursdaten und gespeicherte Sensorübersicht |
| Basic | 2 | Grundelemente, Anzeigevariablen und Maskenaufbau | Selbst gestaltete, verständliche Bedienmaske |
| [Fortgeschrittene](#/advanced) | 1 | Definitionen, Zuordnung und Wertrevisionen | Eigene Gerätezuordnung und geprüfte Änderungsübung |
| Fortgeschrittene | 2 | Anwendung zusammensetzen und Fehler eingrenzen | Maske, Hauptkette und dokumentierter LOCAL-Test |

Nach dem Kurs können Teilnehmer eine Anwendung projektieren, ihre gespeicherten
Verknüpfungen erklären und die Schrittkette offline prüfen. Eine Freigabe für
reale Bewegung ist ein gesonderter Schritt, nicht das Ergebnis des Kurses.

Basic behandelt Arbeitsplatz, Variablen, Navigation, Seiten, F1–F8 und die
Grundelemente. Units, CALL, CALL SK und Schrittkettenlogik folgen im
Fortgeschrittenenteil; dort werden auch Sequence und Sequence Viewer verwendet.

## Bildunterlagen für Basic

Die [BMK-LED-Bildfolge](#/bmk) zeigt den Bedienweg vollständig vom
Einfügen bis zum Wiederöffnen. Die [Bildkarten der Grundelemente](#/elements)
enthalten für alle siebzehn Grundelemente Aufnahme, Arbeitsschritte und Kontrolle.
Hintergrundmagazin Seite 1 dient als Maskenbeispiel. Die fortgeschrittenen
Bildlektionen zeigen Grundtypen, Units, Kettenaufbau, CALL SK, Diagnose und
Stationsweg. Live-Aufnahmen zeigen lokale Übungszustände.

## Die Werkzeuge in einem Blick

| Werkzeug | Aufgabe | Was bleibt gespeichert |
| --- | --- | --- |
| ConsoleLite Manager | Arbeitsplatz und Projekt wählen, Werkzeuge öffnen | Projektzuordnung des Arbeitsplatzes |
| Interface Editor | Typisierte Variablen und ihre Anbindung vorbereiten | Interface-Deklarationen und Registrierung |
| QML Editor | Maske mit der Maus gestalten und Aktionen auswählen | Seite und Eigenschaften ihrer Elemente |
| Grundtypen | Wiederverwendbare Geräte und erlaubte Aktionen beschreiben | Grundtypdefinition |
| Units Editor | Konkrete Geräte zuordnen | Unit-Parameter und explizites Mapping |
| Sequence Editor | Schritte, Bedingungen und Unit-Aufrufe gestalten | Bibliothekskette und Hauptkette |

**Grundtyp** beschreibt die wiederverwendbare Schnittstelle und erlaubte Aktionen.
**Unit** bezeichnet ein konkretes Gerät mit Nummer und Zuordnung. Die passende
**Bibliothekskette** beschreibt den Ablauf für diesen Typ. Ein **CALL SK** wählt
die konkrete Unit und eine Aktion in der Hauptkette. Ein Button kann dieselbe
Unit-Aktion projektieren; er enthält nicht noch einmal deren Befehlslogik.

## Kurs vorbereiten

- Pro Teilnehmer eine eigene Projektkopie und einen funktionsfähigen PC-Arbeitsplatz
  bereitstellen. Nur OFFLINE/LOCAL verwenden; keine Maschinenverbindung einrichten.
- Der Dozent prüft vor Kursbeginn QML-Vorschau, Speichern/Wiederöffnen und die
  gelieferten Beispiele CylinderCoded, CylinderBool, ServoAxis sowie UnitActions.
- Für Basic eine eigene Kursseite in der Projektkopie vorbereiten. Die HGM-Seite 1
  als Vorlage verwenden; ihre Originalelemente nicht löschen. Die Übungen
  benötigen kein integriertes Schulungszentrum. Vor dem Kopieren einer
  Übung eigene Arbeit sichern. Geschützte Seiten bleiben unverändert.
  Beispielketten erst im Fortgeschrittenenteil unter eigenem Namen speichern.
- Die [CALL SK Kurzbedienung](#/quickguide) bereitlegen.
  Begriffe und Grenzen stehen unter [Begriffe & Grenzen](#/reference).

## Grenzen der Übungen

Im lokalen Simulator bleibt **Timeout quittieren** am gehaltenen Schritt
und beginnt einen bewussten neuen Versuch. Erledigte Aufrufe werden nicht
wiederholt; **Ablauf zurücksetzen** ist davon getrennt.
Die [Kurzbedienung](#/quickguide) zeigt die Reihenfolge.

Eine Unit-Taste benötigt einen angeschlossenen Ausführungsowner; ohne ihn
bleibt der Start gesperrt. Im Kurs werden Maske und Kette zunächst LOCAL
geprüft. Ein vollständiger Maske-bis-Maschine-Test ist ein eigener Prüfschritt.

Vor einer späteren Maschinenschulung müssen Softwarestand, reale Freigaben,
Schreibbesitz und Wiederanlaufregeln geprüft und diese Unterlagen angepasst werden.
