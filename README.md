# ConsoleLite · Lernwerkstatt

Öffentliche Schulungswebsite für Servicetechniker: bebilderte Bedienfolgen und
kleine interaktive Browser-Lernmodelle. Das Softwareprojekt bleibt separat und
privat. Dieses Repository enthält keine produktiven Editor-, PLC- oder
Maschinensteuerungsquellen.

## Schnellzugriff

| Ziel | Öffnen |
| --- | --- |
| Lernen und ausprobieren | [Lernwerkstatt](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/) |
| Aktuelle Bedienwege | [Zugriff](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/access-1500), [Transfer](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/transfer-1500), [CFG](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/cfg-1500), [AppPool](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/pool-1500) |
| Interface Editor | [Basic · Schritt für Schritt mit aktuellen Editoraufnahmen](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/interface-editor) |
| Manager und Arbeitsplatz | [Kapitel 2 · ConsoleLite Manager](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/manager), [Installation & Update](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/manager-installation), [Aktivierung](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/manager-activation) |
| PLC–Python-Konzept | [Interface Editor, Datenwege und PLC_PY_COM · Diskussionsentwurf](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/plc-interface) |
| Nachschlagen | [Grundelemente](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/elements), [Trend / XY](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/trend-1500), [Begriffe](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/#/reference) |

## Schulungsstand 1.54.0 RC

Die gepflegten Bedienwege und nummerierten Artikel beschreiben **1.54.0 RC**.
Die Elementreferenz behandelt alle **20 angebotenen Typen**: 17 Grundelemente
sowie Trend, Sequence und Sequence Viewer. Die Kontexthilfe des PC-QML-Editors
1.54.0 verknüpft die lokalen Eigenschaftserklärungen mit diesen Artikelzielen.

## Pflege und Veröffentlichung

Die Schulung wird in **main** gepflegt. Neue Softwarestände werden hier
eingearbeitet, ohne dafür dauerhaft eigene Versionsbranches anzulegen.
Die Kapitel nennen den jeweils behandelten Softwarestand; ältere Kursbilder
bleiben ausdrücklich als solche gekennzeichnet.

Die Website bietet Lernfolgen und öffentliche Nachschlageseiten. Im PC-Editor
bleiben die kurzen Eigenschaftserklärungen und das mitgelieferte Handbuch auch
ohne Internet verfügbar; Artikelverweise öffnen die Website. Der öffentliche
Stand wird nach dem Pages-Deployment separat geprüft.

## Lernweg

Die neue **Übersicht** ist der bildbetonte Einstieg: vorhandene interaktive
Konsolenbedienung mit Hintergrundmagazin, Balancing, INFO, Rezepturen und
Vakuum Clamp sowie die Galerien zu Manager und Werkzeugen. Das Kursmenü öffnet die vollständigen
Unterlagen. Der [kurze Videoablauf und die Bildherkunft](docs/Uebersicht-Video.de.md)
erklären die Präsentation und den Unterschied zwischen Bildtour und echter VM.

- **Basic · zwei Tage:** Grundkonzept, Arbeitsplatz im Manager aktivieren,
  Variablen im Interface Editor vorbereiten und Seiten im QML Editor gestalten.
  Die Übungen vertiefen Konsolenbedienung, die BMK-LED-Bildfolge und 17 Grundelemente.
  Bei allen 17 Elementen steht die echte lokale Live-Ansicht vor dem zugehörigen
  Editorbild; die 3D-Szene setzt eine funktionierende Qt3D-Grafikumgebung voraus.
- **Fortgeschrittene · zwei Tage:** sechs bebilderte Lektionen zu Grundtypen,
  Units, Schrittketten, CALL SK, AUTO/HAND, LOCAL-Diagnose und Stationsgrenzen.
  Zum Abschluss Unit-Button projektieren, Sequence und Sequence Viewer zeigen:
  jeweils zuerst die echte Live-Offline-Ansicht, dann der Entwurf.
  23 zusätzliche Aufnahmen, Übungen und ein Abschluss-Prüfblatt.
- **Lernmodelle:** Konsolennavigation mit aufklappbaren Menüs und Meldungen,
  Karte/Zielpunkt/Variablenvergleich sowie ein bewusst
  vereinfachter Unit-Aufruf mit HAND, NC Start, Rückmeldung und Timeout.

Die Unterlagen sind eine **Arbeitsfassung für Software 1.54.0 RC**, keine
HEROS-, PLC- oder Maschinenfreigabe. Ältere Aufnahmen bleiben mit ihrem jeweiligen
Softwarestand beziehungsweise Datum erhalten; die aktuellen Artikel erklären
den gepflegten Bedienweg. Browsermodelle sind keine vollständige Nachbildung
der Editoren. Geplante Funktionen werden nicht als fertig dargestellt.

## Ergänzungen 1.50.0

Das zusätzliche Kapitel **Trend-/XY-Diagramm** erklärt Kanäle, Zonen, Aufnahme,
Ansicht und den optionalen Minutenring anhand einer LOCAL-Übung.

Konsolenverteilung Start / Manual / Run, benannte Zugriffsprofile 0–5 mit KOP, ein lokales Zugriffslabor, geprüfter Projekttransfer, Veröffentlichung und Import im AppPool (Game Portal als separates Beispiel) sowie vollständiger CFG-VM-Katalog und Parameterlisten für Rezepturen. Die Website enthält nur Schulungsinhalte, keinen importierten Produktcode.

## GitHub Pages einmalig aktivieren

Im Repository **Settings → Pages → Build and deployment** wählen:

1. **Source: Deploy from a branch**
2. **Branch: main**, Ordner **/ (root)**
3. **Save**

Die vorgesehene Adresse lautet nach erfolgreicher Bereitstellung:
<https://dasisteinname-de.github.io/Konsole-Lite-Schulung/>.
Ein gespeichertes Repository allein bedeutet noch nicht, dass Pages aktiv ist.
Der Status steht unter Settings → Pages beziehungsweise Actions.

## Aufbau und Pflege

### Nummerierte Artikel und Editor-Kontexthilfe · 1.54.0

`content/catalog.de.json` bestimmt die Reihenfolge. Die Kapitelnummer ergibt
sich aus der Menüposition, beginnend mit 0 für die Übersicht. Beim Einfügen
oder Verschieben eines Kapitels berechnet der Build alle Nummern neu.
Die Markdown-Kursartikel erhalten zusätzlich Abschnittsnummern.
Die Artikel-IDs bleiben davon unabhängig. Bei einer umbenannten Überschrift
deren `source` im Katalog anpassen und die bestehende `id` erhalten. Neue
Überschriften benötigen einen eigenen Eintrag. Der Build prüft fehlende und
doppelte IDs; die bisherigen Überschriftenanker bleiben als direkte Ziele erhalten.
Menü, Inhaltsverzeichnis, Überschriften und Nummernsuche verwenden denselben Stand.

`npm run build:content` erzeugt zusätzlich `training-help.de.json`. Für die
bewusste Übergabe an einen Editor-Checkout verwenden:

```powershell
node tools/build-content.cjs --export-editor=D:/Pfad/Zum/Editor/Tools/Docs
```

Der Export enthält ausschließlich öffentliche Artikelziele mit Nummer und Titel.
Die Editorhilfe liest diese Datei lokal und öffnet erst beim Klick die Website.
Installierte Editoren zeigen die mitgelieferten Nummern. Die stabilen Links
führen bei einer späteren Umnummerierung zum gleichen Artikel.
Ohne Internet bleiben die kurze Eigenschaftserklärung und das mitgelieferte
Handbuch verfügbar. Ein Browserstart bestätigt keine erreichbare Website.
Ein Hilfeexport veröffentlicht die Website nicht; die Bereitstellung erfolgt
getrennt über GitHub Pages.

`npm test` prüft Katalog, Nummern, alte und neue Linkziele, den Hilfeexport sowie
die Nummernsuche. Eine native Editorprüfung und eine Browser-Sichtprüfung kommen
als eigene Nachweise hinzu.

- `index.html`: Seitengerüst und Kursnavigation.
- `styles.css`: zurückhaltende, responsive Darstellung.
- `app.js`: Navigation, Bildvergrößerung und lokale Lernmodelle.
- `console-lab.js` und `console-lab.css`: abgegrenztes Browsermodell der
  Konsolenbedienung; kein importierter Konsolen- oder PLC-Code.
- `overview.js` und `overview.css`: Einstieg mit Werkzeuggalerien und kompakter
  Einbettung desselben Konsolen-Lernmodells.
- `content/*.de.md`: ausgewählte Schulungsinhalte als lesbarer Text.
- `content.js`: daraus erzeugte HTML-Kapitel für die Website.
- `tools/build-content.cjs`: Kapitel aus den öffentlichen Markdown-Dateien neu
  erzeugen; kein Zugriff auf das private Softwareprojekt erforderlich.
- `assets/images/`: echte Editor-Aufnahmen aus einer getrennten Übungskopie.
- `.nojekyll`: statische Auslieferung ohne Jekyll.

Alle Website-Dateien werden direkt ausgeliefert; kein Paketmanager, Backend,
API-Schlüssel oder Laufzeit-Build erforderlich. Pfade sind relativ und passen
zum GitHub-Pages-Unterverzeichnis. Nur zur Pflege der Kapitel wird Node benötigt:
einmal `npm install`, nach Änderungen an `content/*.de.md` dann
`npm run build:content` ausführen und die aktualisierte `content.js` mit speichern.
Der Browser benötigt diese Entwicklungsabhängigkeit nicht. Den Bedienweg gegen
den angegebenen Softwarestand prüfen. `private: true` in `package.json`
verhindert nur eine versehentliche Veröffentlichung als npm-Paket; die Website
und dieses GitHub-Repository bleiben öffentlich.

Der [Schulungsabgleich 1.50.0](docs/Pruefung-Schulung-1500.de.md) nennt bestätigte
Nachweise und die noch offenen Prüfungen vor Veröffentlichung.

## Daten und Sicherheit

Die Website verbindet sich nicht mit einer PLC. Übungswerte bleiben im Browser.
Die optionale Markierung „gelesen“ wird nur lokal gespeichert; kein Konto,
kein Tracking-Skript und keine Übermittlung des Lernfortschritts. GitHub Pages
stellt die Dateien bereit; dessen Hosting-Datenschutzbedingungen gelten separat.

Die Screenshots zeigen sowohl Layout-/Bearbeitungszustände als auch die echte
Live-Offline-Ansicht mit lokalen Kurswerten. Sie stammen aus einer isolierten
Übungskopie, nicht von einer verbundenen Maschine. Beispielvariablen erklären die Zuordnung und sind kein
Anschlussprofil. Für reale Anlagen sind deren Vorgaben und Freigaben maßgeblich.

Radio-LED-Bereiche, projektierte Glättung und vereinfachte Profilauswahl: neue Abschnitte in Elemente, Trend und Projektaufbau.

Eigene Vertiefungen: Button, RadioButton und Rezepturen; Trend ergänzt die praktische Glättungsprüfung.

## PLC–Python-Schnittstelle · gemeinsamer Konzeptstand

`content/PLC-Python-Schnittstelle.de.md` erklärt den bestehenden Importweg und
das am 26.11.2026 besprochene Zielbild mit PY-Symbolen, INPUT-/OUTPUT-MOD,
zentralen Einstiegen und AppPool. Zwei SVG-Infografiken und ein zweiseitiges
A3-PDF gehören dazu. Die neue PLC-Generierung, Übergabesynchronisierung und
Regel der Ausgangsübertragung sind ausdrücklich noch nicht implementiert.
Änderungen am Konzept werden in diesem Kapitel und seinen Grafiken gepflegt.

Manager, Interface Editor und QML Editor stehen in dieser Reihenfolge im
Basic-Kursmenü. Die Interface-Galerie führt direkt zur Editoranleitung. Vier
Qt-Aufnahmen aus einem erfundenen LOCAL-Kursprojekt zeigen 1.52.4; der ältere
Stationsabschnitt wurde zur aktuellen Verbindung-/Transferlektion überarbeitet.

Im PLC–Python-Zielkonzept entfällt die Signal-Richtungswahl: Jede gebundene
PLC-Variable besitzt ein vollständiges Lese- und Rückschreibmapping, auch bei
unverändertem Wert. Die technische Synchronisierung bleibt offen.
