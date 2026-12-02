# Apps über den AppPool austauschen

AppPool ist eine Bibliothek fertiger Anwendungen: erst ansehen und verstehen,
dann bewusst in ein eigenes Projekt übernehmen. Eine App bringt ihre Quellen,
Beschreibung und vorbereitete Vorgaben mit. Im Projekt werden ihre Seiten,
Rechte und gegebenenfalls Maschinenanschlüsse ausdrücklich eingerichtet.

## Apps finden und ihren Status erkennen

![AppPool mit installierten und weiteren Apps, Versionen und Galerie](images/overview/app-pool-anwender-1510.png)

Links stehen die Apps mit Symbol, Name, Herausgeber und Kurzbeschreibung.
Die Suche findet Namen, Funktionen und Entwickler; Kategorie und
Installationsfilter grenzen die Auswahl weiter ein. Leere Gruppen verschwinden.
Rechts bleibt die vollständige Information zur ausgewählten App sichtbar.

| Gruppe | Bedeutung für das geöffnete Projekt |
| --- | --- |
| Installiert | Der Modulordner ist im Projekt registriert; die Version stammt aus dessen Manifest. |
| Updates verfügbar | Im gewählten lokalen Katalog liegt eine numerisch neuere Version. Projekt- und Katalogversion stehen nebeneinander. |
| Weitere Apps | Der Modulordner ist im Projekt noch nicht registriert. |

**Installiert** ist kein vollständiger Herkunftsnachweis. **Update
ausführen** bleibt bis zur sicheren Übernahme mit Prüfung eigener Änderungen
deaktiviert. Das Öffnen oder Aktualisieren des Katalogs ersetzt keinen
installierten Code. **Aktualisieren** liest den lokalen Ordner erneut, kein Git Pull.

## Bilder, Funktionen und Dokumentation ansehen

Die **Übersicht** zeigt Nutzen, Funktionen, Integrationsvoraussetzungen,
Herausgeber und beide Versionen. **Importprüfung · Dateien** zeigt den
technischen Umfang. **Dokumentation** öffnet die mitgelieferte Anleitung im
rechten Bereich; bei PDF startet der lokale PDF-Reader.

![Game-Portal-Galerie mit vergrößertem Bild und Blättertasten](images/app-pool-galerie-local-1500.png)

Mit den Pfeilen durch die Bilder blättern. Ein Klick vergrößert das Bild;
**An Fenster anpassen** passt es ein. Ausgeschaltet bleibt die volle Auflösung
mit Bildlaufleisten sichtbar. Die Game-Portal-Bilder zeigen LOCAL-Übungen.

## Gemeinsame Bewertungen und Kommentare

![Gemeinsame GitHub-Bewertungen und Formular für den eigenen Beitrag](images/app-pool-bewertungen-local-1500.png)

1. App links wählen, dann **Bewertungen & Kommentare** öffnen oder in der
   Übersicht **Gemeinsame Bewertungen ansehen** anklicken.
2. Mit persönlicher GitHub-Anmeldung laden. **Bewertungen aktualisieren**
   liest neue Beiträge direkt aus dem gemeinsamen privaten AppPool.
3. Ein bis fünf Sterne wählen und optional einen Kommentar schreiben.
   Für einen reinen Kommentar **Nur Kommentar** stehen lassen.
4. **Auf GitHub veröffentlichen** sendet den Beitrag. Erst die Bestätigung
   bedeutet, dass er im gemeinsamen Thema gespeichert wurde.

Berechtigte Nutzer sehen dieselben Beiträge. Die letzte Sternebewertung je
GitHub-Konto zählt einmal im Durchschnitt; reine Kommentare ändern ihn nicht.
Frühere Beiträge bleiben lesbar.

Git und eine eigene GitHub-Anmeldung mit Zugriff auf den gemeinsamen AppPool
müssen verfügbar sein. Zugangsdaten gehören nicht in Apps oder Katalogdateien.
**Bewertungen aktualisieren** liest Beiträge; dafür ist kein Git Pull nötig.

Bei unbekanntem Sendestatus zuerst **Bewertungen aktualisieren** wählen.
Ungesendete Texte bleiben beim App-Wechsel erhalten; Schließen fragt nach dem
Verwerfen. **Beiträge exportieren …** sichert geladene Beiträge ohne Zugangsdaten.
Bei einem Umzug diese Exporte mitnehmen: GitHub-Issues gehören nicht zum Git-Klon.

## Eigentümer verwalten gemeinsame App-Veröffentlichungen

![Eigentümeransicht mit neuer Version, Rücknahme und Wiederherstellung](images/app-pool-eigentuemer-local-1500.png)

Unter **Gemeinsame Veröffentlichung** die App wählen und
**Veröffentlichungsstatus laden**. Auch zurückgenommene Apps sind auswählbar.
Die linke Liste bleibt der lokale Pool. Rechte folgen der bestätigten
GitHub-Identität; ein frei eingegebener Herausgebername erteilt keine Rechte.

| Aktion des Eigentümers | Ergebnis |
| --- | --- |
| Neue Version veröffentlichen … | Größere Version und Änderungen angeben, danach Dateiliste und Umfang der Exportkopie prüfen und bestätigen. Die Originalquellen im Projekt werden nicht umversioniert. |
| Aus gemeinsamem AppPool nehmen … | Benannte App/Version mit Abbrechen als Standard bestätigen. Der Eintrag verschwindet aus dem gemeinsamen Katalog. Installierte Projekte, Bewertungen und Git-Historie bleiben erhalten. |
| Veröffentlichung wiederherstellen … | Die zurückgenommene Veröffentlichung wird wieder sichtbar; vorhandene Projektkopien werden nicht ersetzt. |

**Auftrag übergeben** ist noch keine Veröffentlichung. Den Status erneut laden
oder den letzten Auftrag auf GitHub öffnen. Der Dienst prüft Absender,
Eigentümer, Paket und aktuellen Stand; ein alter Auftrag ersetzt keine neuere
Version. Paketcode wird bei dieser Prüfung nicht ausgeführt.

Rezepturen ist dem Konto des Herausgebers zugeordnet. Game Portal ist eine
geschützte Referenz; Änderungen bleiben gesperrt, solange kein verantwortlicher
Eigentümer zugeordnet ist.
Die lokale Taste **Aus lokalem AppPool entfernen …** ist eine andere Aktion
und zieht keine gemeinsame Veröffentlichung zurück.

Fehlenden Repository-Zugriff mit dem Verantwortlichen klären. Der Dienst
vergibt keine zusätzlichen Repository-Rechte.

## Vom eigenen Projekt in einen Pool

1. Projekt sichern und alle gewünschten QML-/Python-Änderungen speichern.
2. **ConsoleConfigurator → AppPool öffnen** oder im **Interface Editor → AppPool öffnen**.
3. Den eigenen bestehenden Pool öffnen oder **Neuen AppPool anlegen** und einen neuen Ordner wählen.
4. **App aus Projekt veröffentlichen** wählen und zum Beispiel **Rezepturen** auswählen.
5. Beschreibung, Funktionen, Herausgeber, Dokumentation und Bildpfade angeben.
   Bild- und Dokumentpfade gehören relativ zum Modulordner. Sie müssen im
   veröffentlichten Paket enthalten sein. Die ursprünglichen Moduldateien bleiben unverändert.
6. Veröffentlichung prüfen, danach den neuen Eintrag ansehen; bei Bedarf **Gewählte App als ZIP …** exportieren.

Nach der Modulauswahl öffnet sich **App veröffentlichen · Angaben für den
AppPool**. Mindestens **Kurzbeschreibung \*** ausfüllen und anschließend
**App veröffentlichen** wählen. **Abbrechen** übernimmt keine Veröffentlichung.

![Autorenformular nach der Modulauswahl mit ausgefüllter Kurzbeschreibung als Beispiel](images/app-pool-publish-form-local-1527.png)

Veröffentlicht werden Modulquellen, Controller und vorbereitete Vorgaben.
Aktive Kundendatenbanken, Logs, Arbeitswerte und Maschinenbindings bleiben
außerhalb des Austauschs. Rezepturvorgaben werden als **MOCK** ohne aktive
Schreibfreigabe exportiert. Gleiche App-ID oder gleicher Modulordner wird als
Konflikt gemeldet; vorhandene Versionen werden nicht still ersetzt.

## Ohne GitHub: ZIP per E-Mail oder USB austauschen

Der Austausch zwischen zwei Arbeitsplätzen braucht keine GitHub-Anmeldung
und keine Internetverbindung. Der Autor gibt eine App als Datei weiter; der
Empfänger prüft sie und übernimmt sie bewusst in sein Zielprojekt.

**Beim Autor:**

1. Alle gewünschten Moduländerungen speichern.
2. Im Interface Editor **AppPool öffnen …** und einen eigenen lokalen Pool öffnen
   oder anlegen. **App aus Projekt veröffentlichen …** übernimmt das gewählte
   Modul, seine Controller, Bilder und Dokumentation in diesen lokalen Pool.
3. Die App links wählen und **Gewählte App als ZIP …** speichern.
4. Diese ZIP-Datei per E-Mail, USB-Stick oder Dateisystem weitergeben.

**Beim Empfänger:**

1. Das gewünschte Zielprojekt öffnen und im Interface Editor **AppPool öffnen …**.
2. **App aus ZIP öffnen …** anklicken und die erhaltene ZIP-Datei wählen.
   Ein vorheriges Entpacken ist nicht erforderlich.
3. Übersicht, Version, Anforderungen und **Importprüfung · Dateien** prüfen.
   Bis hierhin bleiben die Projektdateien unverändert.
4. **Installieren** übernimmt die geprüften Modul- und Controllerdateien in
   die zugehörigen Projektordner. Anschließend im ConsoleConfigurator Modul,
   Seiten, Arbeitsbereiche und Rechte bewusst einstellen.

![Offline empfangene App im AppPool mit ZIP-Dateiauswahl und geprüfter Importvorschau](images/manager/app-pool-offline-1526.png)

Die ZIP-Datei enthält den Katalog und die dazugehörigen App-Dateien mit
Prüfsummen. Das Öffnen und Importieren startet keinen Paketcode. Ein bereits
vorhandenes Modul wird als Konflikt gemeldet und bleibt erhalten. Aktive
Arbeitsdaten und Maschinenbindungen reisen nicht als App mit; benötigte
Anschlüsse sind im Zielprojekt einzurichten.

Die zusätzliche Erzeugung von `PLC_PY_COM` mit PY-DEF und IN-/OUT-MOD-Dateien
gehört zum [Diskussionsentwurf der PLC–Python-Schnittstelle](#/plc-interface).
Der ZIP-Austausch überträgt bestehende Moduldateien;
eine automatische Prüfung aller benötigten Symbole im Ziel-PLC-Projekt ist
noch nicht enthalten.

Ein fehlendes Standardmodul wie Hintergrundmagazin behält beim Import seinen
festen Navigationsplatz. Eigene zusätzliche Module erhalten einen freien Platz
nach den Standardmodulen. Bereits vorhandene Module bleiben geschützt.

Ein geöffnetes ZIP ist eine schreibgeschützte Paketquelle. Es wird weder
verändert noch als dauerhafter AppPool gespeichert. Die bisherige lokale
Poolauswahl bleibt erhalten. **AppPool öffnen …** öffnet weiterhin einen
normalen Katalogordner auf dem PC, USB-Laufwerk oder einem erreichbaren
Dateisystem. Ein vollständig entpackter App-Export kann über seinen Ordner
mit `catalog.json` geöffnet werden.

## Aus dem Pool ins eigene Projekt

1. Das gewünschte **Zielprojekt** öffnen und im AppPool die App auswählen.
2. Beschreibung und Anforderungen lesen, dann **Import prüfen** beziehungsweise
   **Importprüfung · Dateien** ansehen: Quellen, Zielzuordnung, Hashes,
   Plattformvertrag und erhaltene Einstellungen. Die Prüfung erfolgt auch bei
   der Auswahl automatisch. Prüfsummen ersetzen keine vertrauenswürdige Herkunft.
3. **Installieren** wählen. Vorhandene Zielquellen werden nicht ersetzt.
   Der Import führt den App-Code nicht aus.
4. ConsoleConfigurator neu öffnen. Modul **und Seiten** zum Laden aktivieren.
   Start / Manual / Run und Rechte bewusst setzen und speichern.
5. Fehlende Profilverweise und benötigte Maschinenanschlüsse im Zielprojekt
   zuordnen. Fremde Profilnamen werden nicht automatisch zu lokalen PLC-Freigaben.
6. Erst PC Live testen, dann den geprüften Stand übertragen. Neue Python-
   Controller auf der Station benötigen **Restart Apps**.

**Game Portal** bietet lokale Spiele und braucht keine PLC-Signale oder Mapping.

## Aus dem Projekt oder aus der Bibliothek entfernen

| Ziel | Bedienweg und Wiederherstellung |
| --- | --- |
| App aus dem Projekt nehmen | Im Interface Editor das Modul wählen → **Modul archivieren …**. Nach Bestätigung bleiben Dateien und eigene Einstellungen im Projektarchiv wiederherstellbar. Der Pool bleibt erhalten. |
| Veröffentlichung aus dem lokalen Pool nehmen | App links auswählen → **Aus lokalem AppPool entfernen …** → benannte Veröffentlichung bestätigen. Installierte Projektkopien bleiben erhalten. |
| Lokale Veröffentlichung zurückholen | **Entfernte Apps …** → Archiv wählen → Wiederherstellung bestätigen. Das funktioniert auch nach einem Editorneustart; neue Veröffentlichungen werden nicht überschrieben. |

Nach Projektarchivierung darf die App erneut aus dem Pool importiert werden.
Das Wiederherstellen der alten Projektfassung und der neue Import sind zwei
Alternativen; ein gleichnamiges bereits vorhandenes Modul wird nicht überschrieben.

## Gemeinsamen AppPool verwenden

Die gemeinsame Bibliothek liegt in einem **separaten privaten GitHub-
Repository AppPool** mit Game Portal und veröffentlichten Rezepturen.
Zugriff erhalten berechtigte GitHub-Nutzer. Den Katalog per Git klonen bzw.
aktualisieren und anschließend seinen lokalen Ordner im Editor öffnen.
Für unabhängige Übungen gibt es auch einen kleinen Game-Portal-Beispielpool.

Bewertungen und Kommentare liegen in GitHub Issues, Eigentümeraktionen laufen
über GitHub Actions. Lokales Entfernen und gemeinsame Rücknahme bleiben
getrennte Aktionen.

**Übung:** Eine App in eine eigene Übungskopie importieren, nur für Manual
aktivieren und im Live-Modus testen. Danach das Modul archivieren und erneut
importieren. Das Entfernen und Wiederherstellen einer lokalen Veröffentlichung
nur in einer eigenen Poolkopie ausprobieren.

**Prüffrage:** Warum sind Projektarchiv, lokale Poolentfernung und gemeinsame
gemeinsame Veröffentlichung drei unterschiedliche Vorgänge?
