# Trend-/XY-Diagramm: Werte aufzeichnen und untersuchen

Ein einzelner Zahlenwert zeigt den Zustand jetzt. Ein **Trend-/XY-Diagramm**
macht zusätzlich den Verlauf sichtbar: Wie verändert sich ein Wert? Wann
durchläuft er einen farbigen Bereich? Welche Probe liegt am Cursor?
Dieses Kapitel zeigt das Element an einer selbst projektierten
Vakuum-Spannstelle. Die Feldnamen und Grenzen sind am Arbeitsstand für 1.54.0
abgeglichen; die datierten Bilder aus 1.50.0 bleiben unverändert. Zum Nachbauen
eine eigene LOCAL-Kurskopie verwenden.

**Lesen und Schreiben:** Der Trend liest Zahlen, optionale Gültigkeitssignale
und Aufnahmebefehle. Er schreibt keinen Sollwert in die PLC und wendet keine
Maschinengrenze an. **Start, Pause und Stop** steuern seinen Recorder. Nur das
ausdrücklich eingeschaltete **Dateiprotokoll** schreibt zusätzlich Dateien auf
dem PC beziehungsweise Zielgerät. Ein grüner Bereich ist keine Freigabe.

**Vorbereiten:** Eine editierbare Seite, eine numerische LOCAL-Variable und
ein unabhängiger Geber für diese Variable müssen vorhanden sein. Für die
folgenden Beispiele kann der Geber ein projektiertes Edit-Feld oder ein
Slider sein; dessen Eingabeübernahme zuerst prüfen. Die Quelle bleibt über
die Variablenauswahl nachvollziehbar. Eine Beschriftung wie „Vakuum“ ist noch
keine Messquelle. Die gemeinsamen Regeln zu [Geometrie, TextDB, Sichtbarkeit
und Bedienrechten](#/elements) gelten auch für dieses Element.

## Das Ergebnis zuerst: Vakuum-Spannstelle

![Vakuum-Spannstelle mit türkisfarbigem Istwert, farbigen Zonen, Sollwertlinie und aktivem Cursor](images/trend-vakuum-anwender-1500.png)

Diese unveränderte Aufnahme hat ein Anwender aus seinem aktuellen Projekt
bereitgestellt. Sie zeigt einen **Zeittrend**: waagerecht Sekunden, senkrecht
den dargestellten Vakuumwert von **−1000 bis 0 mBar**. In dieser Beispielskala
bedeutet ein stärker negativer Wert einen größeren Unterdruck.

### So liest du die Aufnahme

| Bildbereich | Was du darin erkennst |
| --- | --- |
| Türkise Kurve | Der dargestellte Istwert fällt ungefähr bis −900 mBar und steigt anschließend wieder in Richtung 0. Kleine Schwankungen bleiben im Verlauf erkennbar. |
| Farbige Flächen | Die projektierten Bereiche heißen hier **OK**, **Warnung** und **Fehler**. Sie geben dem Verlauf einen sichtbaren Bezug. |
| Weiße Punktlinie | Der **Sollwert** liegt im Beispiel bei −800 mBar. Die Kurve lässt sich unmittelbar damit vergleichen. |
| Weiße senkrechte Linie | Der eingeschaltete **Cursor** steht bei 62,20 s; darunter wird für diese Probe **−2,00 mBar** angezeigt. |
| Legende rechts oben | **Istwert** benennt den Kanal und zeigt seinen angezeigten Wert. |
| Zwei Bedienzeilen | Oben werden Aufnahme und Aufnahmestatus bedient; darunter Live/Halten, Maßstab, Verschieben, Cursor und Vollbild. |

**Drei Dinge zum Ausprobieren:** Mit **Halten** einen auffälligen Abschnitt
festhalten, ihn mit **+ / −** vergrößern und mit dem **Cursor** einzelne
erfasste Proben untersuchen. Eine gestartete Aufnahme läuft bei Halten weiter.
**Pause** unterbricht dagegen die Erfassung. Die Aufnahme zeigt die Bedienung
und Darstellung; aus der Kurvenform allein lässt sich keine Fehlerursache an
einer realen Spannstelle ableiten.

## Einen Trend im QML Editor vorbereiten

Die Eigenschaften besitzen jetzt **sechs statt neun Abschnitte**. Legende,
Messcursor, Datenpuffer und Dateiprotokoll stehen gemeinsam unter
**Anzeige, Puffer und Protokoll**. Kanäle, Aufnahmebefehle, Achsen, Zonen und
Grenzlinien bleiben eigene Aufgaben. Das geöffnete Formular erhält die Höhe
seiner Felder; lange Eigenschaften werden in der äußeren Tabelle gescrollt.
Ein Abschnittswechsel übernimmt oder speichert keine Eingaben.

1. Den richtigen Projektordner und eine editierbare Übungsseite öffnen.
2. Eine numerische LOCAL-Übungsvariable im Interface Editor vorbereiten und
   speichern. Für diese Übung stellt sie einen **Vakuumwert in mBar**
   von −1000 bis 0 dar, passend zur Aufnahme. Das ist eine Übungsskala,
   keine Vorgabe für einen realen Sensor.
3. In der Elementbibliothek **Trend-/XY-Diagramm** einfügen, platzieren und
   genügend Raum für Kurve, Legende und Bedienleiste lassen.
4. Rechts **Trend-/XY-Eigenschaften → Kanäle → + Hinzufügen** öffnen. Den
   Kanal beispielsweise **Istwert** nennen, seine Farbe wählen und
   unter **Variable / Grenzlinie** über **…** die vorbereitete Zahl auswählen.
5. **Gültigkeit BOOL (optional)** zunächst leer lassen. Ohne Qualitätsquelle
   bleibt ein numerischer Wert **ungeprüft**. Eine projektierte Qualitätsquelle
   muss bekannt und wahr sein; sonst entsteht eine Datenlücke.
6. Unter **Achsen und Zeitfenster** die Darstellung **Trend**, **Einheit Y**
   `mBar`, **Minimum Y** −1000, **Maximum Y** 0 und **Zeitfenster [s], bis 72000**
   auf 60 einstellen. **Y automatisch** für die feste Übungsskala ausschalten.
   Die X-Achse kommt aus der internen Uhr; eine X-Variable ist nicht nötig.
7. Unter **Anzeige, Puffer und Protokoll** mit **Erfassung [ms]** 100, **Zeichentakt [ms]** 250
   und **RAM-Ring [MiB]** 8 beginnen. Das sind lokale Ausgangswerte, keine
   zugesicherte PLC-Abtastrate.
8. Unter **Aufnahme · Start / Pause / Stop → Aufnahmebeginn** bewusst
   **Auf Start warten (manuell / BOOL)** wählen. Die drei BOOL-Bindungen leer
   lassen. **Dateiprotokoll aktiv** bleibt für den ersten Versuch aus.
9. **Speichern / Strg+S**, Seite wieder öffnen und Kanal, Quelle und Skalen
   vergleichen. Speichern übernimmt auch die offenen Trend-Felder.
   **Trend-Eigenschaften übernehmen** übernimmt nur in den Seitenentwurf.
10. **PC Live** öffnen und **Start** drücken. Den LOCAL-Wert verändern und
    prüfen, ob Legende und Kurve dieselbe Quelle zeigen.

### Kanal und Messquelle auswählen

![Aktuelle Kanal-Eigenschaften: Name, Messquelle, optionale Qualität und X-Variable sowie Farbe und Linienbild](images/trend-vakuum-parameter-detail-kanaele-local-1500.png)

Diese und die folgenden Eigenschaftenausschnitte stammen aus dem aktuellen
Editor in einer isolierten LOCAL-Übungskopie. Die vorbereitete Quelle kann in
deinem Projekt anders heißen; wähle deine eigene numerische Übungsvariable.
Im Zeittrend bleibt **Variable X (XY)** unbenutzt. Alle Felder des Kanals sind
ohne zusätzliche innere Vertikalrolle sichtbar.

### Anzeige und Aufzeichnung an einem Ort

![Gemeinsamer Abschnitt für Legende, Messcursor, Abtastung, RAM und optionales Dateiprotokoll](images/trend-vakuum-parameter-detail-puffer-local-1500.png)

**Legende** und **Messcursor verfügbar** steuern die Anzeige. **RAM-Ring [MiB]**
begrenzt den flüchtigen Speicher; **Protokolldauer [h]** begrenzt dagegen die
optionale Dateiablage. Das sind unterschiedliche Einstellungen. Für den ersten
Versuch **Dateiprotokoll aktiv** ausgeschaltet lassen.

## Alle Kanaleinstellungen bewusst wählen

Im Abschnitt **Kanäle** wählt die obere Liste den gerade bearbeiteten Kanal.
Mit **+ Hinzufügen** entsteht ein weiterer Kanal; die vorhandenen Kanäle
bleiben erhalten. Pro Diagramm sind bis zu 32 Kanäle möglich. Jeder Kanal
besitzt seine eigene Y-Quelle und im XY-Modus seine eigene X-Quelle.

| Feld | Wirkung und passende Prüfung |
| --- | --- |
| **Name** | Lesbare Bezeichnung in Liste und Legende. Bei mehreren Sensoren eindeutige Namen verwenden. |
| **Variable / Grenzlinie** | Numerische Y-Quelle über **…** wählen. Text und BOOL sind keine Zahlenquelle; unbekannte oder nicht endliche Werte ergeben keine gültige Probe. |
| **Gültigkeit BOOL (optional)** | Leer bedeutet: eine gültige Zahl ist ungeprüft. Bei gesetzter Bindung muss der gelesene Wert genau true sein; false oder unbekannt liefert keine bestätigte Probe. |
| **Variable X (XY)** | Nur bei **Darstellung = XY** wirksam. Ein zweites numerisches Signal ist erforderlich; ein fehlendes X wird nicht durch die Uhr oder den Wert 0 ersetzt. Im Trend bleibt eine vorhandene XY-Bindung für einen späteren Moduswechsel gespeichert. |
| **Farbe #RRGGBB** | Beispielsweise `#55d6be`. Das aktive Farbfeld kann auch über die vorhandene Palette geändert werden. Farbe ersetzt weder Quelle noch Qualität. |
| **Sichtbar** | Kurve und zugehörige Legende ein-/ausblenden. Der konfigurierte Kanal bleibt Teil der Aufnahme; zum Entfernen bewusst die Kanaldefinition entfernen. |
| **Linienart** | `solid` verbindet gültige Proben, `dash` zeichnet gestrichelt, `dots` zeigt Messpunkte. Datenlücken bleiben Lücken. In einer stark verdichteten Langzeitansicht kann die Darstellung zur Min/Max-Hüllkurve werden. |
| **Linienbreite** | 0,5 bis 8. Bei zwei überlagerten Kurven unterschiedliche Farben und lesbare Breiten prüfen. |
| **Messpunkte** | Einzelne erfasste Punkte zusätzlich sichtbar machen. Sie sind keine errechneten Zwischenwerte. |

**LOCAL-Versuch mit zwei Kanälen:** Zwei Zahlenquellen vorbereiten, etwa
`rVakuum` und `rVergleich`. Den zweiten Kanal hinzufügen, anders färben und
beide Quellen auf −800 und −600 setzen. Nach **Start** müssen zwei Verläufe
und zwei passende Legendeneinträge erscheinen. **Sichtbar** für den zweiten
Kanal ausschalten, speichern und wieder öffnen: Seine Konfiguration bleibt
vorhanden, seine Kurve ist ausgeblendet. Wieder einschalten und prüfen.

**− Entfernen** verlangt eine Bestätigung für den benannten Eintrag. Abbrechen
erhält ihn. Bestätigen entfernt nur diesen Kanal aus diesem Diagramm, nicht
die Interface-Variable oder den Sensor. Entsprechend werden Zonen und
Grenzlinien einzeln aus ihrer Liste entfernt. Nach Übernahme ist das
Seiten-**Rückgängig** der Weg zurück; vor dem Speichern den Entwurf prüfen.

## Farbige Zonen und eine Sollwertlinie

Unter **Zonen und Grenzwerte** über **+ Hinzufügen** drei feste Übungszonen
anlegen. Die Signalbindungen ihrer Grenzen bleiben leer.

| Name | Untergrenze | Obergrenze | Farbe |
| --- | ---: | ---: | --- |
| Fehler · Beispiel | −500 | 0 | Rot |
| Warnung · Beispiel | −600 | −500 | Gelb |
| OK · Beispiel | −1000 | −600 | Grün |

![Zonenformular mit Obergrenze über Untergrenze sowie Farbe und Deckkraft](images/trend-vakuum-parameter-detail-zonen-local-1500.png)

Die räumliche Reihenfolge hilft beim Nachbauen: **Obergrenze** steht im Formular
über **Untergrenze**. Eine ausdrücklich gewählte Signalbindung liefert die
jeweilige Grenze dynamisch; für die feste Übung bleiben diese Bindungen leer.

Unter **Grenzlinien · nur Anzeige** eine Linie **Sollwert** mit **Wert**
−800 hinzufügen. Name, Farbe und **Deckkraft 0…1** der Zonen so wählen, dass
die Kurve lesbar bleibt. Speichern und die Darstellung erneut prüfen.

![Sollwertlinie mit festem Beispielwert −800 mBar, optionaler Signalbindung und punktierter Linienart](images/trend-vakuum-parameter-detail-sollwert-local-1500.png)

Diese Grenzen färben die Anzeige. Sie lösen weder beim Hochlauf noch bei
fallendem Wert einen Maschinenstopp aus. Die Laufzeit kennzeichnet das als
**Maschinengrenze NICHT ANGEWENDET**. Eine reale Warn-/Stopplogik gehört in
die dafür zuständige PLC-/NC-Ebene und wird hier nicht projektiert.

Jede Zone besitzt **Name**, **Untergrenze**, **Obergrenze**, deren optionale
Signalbindungen, **Farbe #RRGGBB** und **Deckkraft 0…1**. Die Untergrenze muss
kleiner als die Obergrenze sein. Eine Grenzlinie besitzt **Name**, **Wert**,
optionale **Variable / Grenzlinie**, **Farbe #RRGGBB**, **Linienart** und
**Linienbreite**. Auch für Zonen und Linien gilt jeweils die Grenze von
32 Einträgen; Linienarten und -breiten entsprechen den Kanaleinstellungen.

Eine gesetzte Grenzbindung hat Vorrang vor dem Festwert. Ist sie nicht
numerisch lesbar, wird diese Zone beziehungsweise Linie ausgelassen und die
Ursache unten benannt. Es gibt keinen stillen Rückfall auf den Festwert.
Andere gültige Zonen bleiben sichtbar. **Prüfung:** Erst die feste Linie bei
−800 anzeigen, dann eine eigene numerische LOCAL-Quelle zuordnen und diese
auf −700 ändern. Nur die Linie muss folgen; der Messwert darf unverändert
bleiben. Danach einen unbekannten Grenzpfad in einer eigenen Testkopie prüfen:
Der Fehler muss erkennbar sein, statt eine scheinbar gültige Grenze zu zeigen.

## Aufnahme und Ansicht unterscheiden

| Bedienung | Beobachtbares Ergebnis |
| --- | --- |
| **Start** | Beginnt eine Sitzung oder setzt eine pausierte Aufnahme fort. |
| **Pause** | Unterbricht die Erfassung; die Fortsetzung hinterlässt eine Lücke. |
| **Stop** | Beendet die Aufnahme, auch aus Pause; ein aktives Dateiprotokoll sichert den Restpuffer. |
| **Live / Halten** | Ändert nur die Ansicht. Bei Halten läuft eine gestartete Aufnahme weiter. |
| **+ / − / 100% / ◀ / ▶** | Vergrößert, setzt zurück oder verschiebt den Zeitausschnitt. |
| **Cursor / Vollbild** | Untersucht erfasste Proben oder vergrößert die Ansicht desselben Diagramms. |

Die Seite muss einmal geöffnet werden, damit ihr Recorder registriert ist.
Danach laufen Aufnahme und Befehlsbeobachtung auch beim Seiten-/Modulwechsel
weiter. Wiederöffnen erzeugt keinen zweiten Recorder. Der RAM-Verlauf bleibt
flüchtig und ist auf höchstens 20 Stunden begrenzt.

**Übung:** LOCAL-Werte 0 → −250 → −500 → −600 → −800 → −900 → −600 → −250 → 0
jeweils einige Sekunden halten. Während **Halten** den Wert weiter ändern,
danach **Live** wählen und die weiter erfasste Historie prüfen. **Pause**,
einige Sekunden warten, **Start**: Die Lücke muss sichtbar bleiben.
Eine nicht lesbare Quelle ergibt **KEINE DATEN**, keinen erfundenen Nullwert.
**Stop** löscht den vorhandenen RAM-Verlauf nicht. Ein anschließender Start
ist daher nicht dasselbe wie eine neue, leere Historie. Der RAM-Inhalt bleibt
bis zum Verdrängen alter Proben, einer entsprechend neuen Konfiguration oder
dem Beenden der Laufzeit flüchtig erhalten.

**Start / Pause / Stop anzeigen** blendet bei Bedarf nur die Aufnahmetasten
aus. Die projektierten BOOL-Befehle bleiben wirksam, der Aufnahmestatus bleibt
unten sichtbar. Die Option ist keine Sperre für den Recorder. Sie erst
ausschalten, wenn der andere Bedienweg verstanden und geprüft ist.

Eine Änderung der Quellen, des Aufnahmemodus oder der Speicher-/Protokoll-
konfiguration kann eine laufende Sitzung beenden und die Historie neu
beginnen. Deshalb vor solchen Änderungen bewusst **Stop** wählen und ein
benötigtes Dateiprotokoll prüfen. Reine Stil- oder Grenzwertänderungen sind
von einer neuen Datenquelle zu unterscheiden.

## Einen Ausschnitt mit dem Cursor untersuchen

![Vergrößerter Zeittrend mit Cursorprobe bei 44,03 s und −736 mBar; die Legende zeigt −848 mBar](images/trend-vakuum-cursor-anwender-1500.png)

Im zweiten Anwenderbild ist der Zeitbereich **33,8 bis 56,3 Sekunden**
sichtbar. Die Kurve lässt sich dadurch genauer untersuchen als im großen
Überblick. Besonders wichtig sind die beiden unterschiedlichen Zahlen:

| Anzeige | Bedeutung im Bild |
| --- | --- |
| Legende oben rechts: **−848,00 mBar** | Der dort angezeigte Kanalwert. |
| Cursor unten: **44,03 s · −736,00 mBar** | Die ausgewählte historische Probe an der weißen senkrechten Linie. |

Die Zahlen müssen nicht übereinstimmen: Der Cursor untersucht einen bestimmten
Zeitpunkt im Verlauf. **100%** setzt den Maßstab zurück; mit **◀ / ▶** lässt
sich der sichtbare Ausschnitt verschieben. **Vollbild** vergrößert die Ansicht
desselben Diagramms. Die zweite Aufnahme zeigt ebenfalls einen **Zeittrend**,
keine XY-Darstellung.

**Selbst ausprobieren:** Einen bereits erfassten RAM-Verlauf mit **Halten** in
Ruhe betrachten, mit **+** vergrößern und **Cursor** einschalten. Zwei
unterschiedliche erfasste Zeitpunkte auswählen und die Probe unten ablesen.
Danach **100%** und **Live** wählen. Bei laufender Aufnahme wird während
Halten weiter erfasst; mit Pause wäre die Erfassung unterbrochen.

## XY und optionale Aufnahmebefehle

**XY** verwendet unter **Kanäle → Variable X (XY)** ein zweites numerisches
Signal je Kanal. Unter **Achsen und Zeitfenster** dann X-Grenzen und Einheit X
einstellen. XY benötigt keine Uhrvariable. Der Cursor zeigt eine tatsächlich
erfasste Probe samt Zeitpunkt; er erfindet keine Zwischenwerte.

Ein mögliches **zusätzliches LOCAL-Beispiel** ist **Sollwert / Istwert · Vakuum**:
X erhält die vorbereitete numerische Sollwertvariable, Y den Istwert. Beide
Achsen können für diese Übung −1000 bis 0 mBar zeigen. Ein Punkt beschreibt
dann die beiden Werte derselben erfassten Probe, nicht den Zeitverlauf.
Bei konstantem Sollwert liegen die Punkte senkrecht übereinander. Für eine
sichtbare Abhängigkeit beide LOCAL-Werte bewusst verändern. Die Aufnahme oben
bleibt ein Zeittrend und ist kein XY-Beleg.

Optionale **Start / Fortsetzen · BOOL**, **Pause · BOOL (optional)** und
**Stop · BOOL** sind Lesebindungen für den Recorder. Ein beobachteter Übergang
`False → True` löst den Befehl aus. Dauerhaftes HIGH wiederholt ihn nicht;
anfängliches HIGH und eine unbekannte Quelle starten nicht selbsttätig.
Bei gleichzeitigen Flanken gilt **Stop vor Pause vor Start**. Der unabhängige
Aufnahmebeginn **Beim ersten Öffnen starten** bleibt eine eigene Auswahl.
Für den ersten Versuch genügen die eingebauten Aufnahmetasten.

## Optional: Dateiprotokoll als Minutenring

Erst nach dem RAM-Versuch unter **Anzeige, Puffer und Protokoll** das Feld
**Dateiprotokoll aktiv** einschalten.
Einen eigenen Übungsordner auf dem Zielgerät wählen; die aktuelle relative
Vorgabe `Base/DATA/Trend` bezieht sich auf den gewählten Projektordner.
**Protokollname** und **Protokolldauer [h]** prüfen; Standard sind 20 Stunden.
Dateiaufbewahrung und RAM-Zeitfenster sind unabhängig.

Es entstehen CSV-Minutenblöcke und Sitzungsmetadaten, kein einzelnes Groß-CSV.
Nach **Stop** bei aktivem Protokoll erst **Restpuffer wird gesichert…**, dann
**Aufnahme gestoppt** und den angezeigten Ordner prüfen. Leere ungültige
Zahlenfelder dürfen nicht als 0 ausgewertet werden. Bei einem Datei-/Platzfehler
die sichtbare Diagnose prüfen; keine lückenlose Aufzeichnung behaupten.
Ein mehrtägiger Lauf auf dem Zielgerät ist durch diese kurze Übung nicht belegt.

Der **Protokollname** darf höchstens 80 Zeichen aus Buchstaben, Ziffern,
Leerzeichen, Punkt, Bindestrich oder Unterstrich enthalten; er ist ein Name,
kein weiterer Pfad. **Protokolldauer [h]** kann von 1 bis 87600 Stunden
eingestellt werden. Eine lange Vorgabe garantiert weder freien Speicher
noch die Zuverlässigkeit des Zielmediums. Alte Minutenblöcke werden nach der
projektierten Aufbewahrung rotiert.

Bei einem fehlgeschlagenen Schreibblock kann **Start** zunächst dessen
erneutes Sichern anfordern. Die Rückmeldung abwarten; erst nach erfolgreicher
Wiederherstellung erneut **Start** für die Fortsetzung drücken. Eine weiterhin
gemeldete Schreibstörung bleibt eine Störung. Sie wird nicht durch eine
sichtbare Kurve oder einen neuen Tastendruck zu einer vollständigen Datei.

**Abschlussprüfung:** Bleiben Quellen und Eigenschaften nach Speichern und
Wiederöffnen erhalten? Kann ein Kollege Halten, Pause und Stop unterscheiden?
Erklärt er, warum eine rote Zone keine Maschinenfreigabe und kein Stoppsignal ist?

Für die Übernahme gespeicherter Seiten gilt das vorhandene Kapitel
[Vom Editor auf die TNC](#/transfer-1500).

## Achsen, Takte und Speicher passend einstellen

| Einstellung | Zulässiger Bereich und Bedeutung |
| --- | --- |
| **Darstellung** | **Trend** verwendet die interne Zeit; **XY** verwendet das X-Signal jedes Kanals. |
| **Einheit X / Einheit Y** | Lesbare Achsenbeschriftung bis 40 Zeichen; keine automatische Einheitenumrechnung. Im Trend ist X die Zeit. |
| **Minimum X (XY) / Maximum X (XY)** | Endliche Zahlen, Minimum kleiner als Maximum. Im Trend sind die Felder inaktiv und das Zeitfenster bestimmt X. |
| **Minimum Y / Maximum Y** | Endliche Zahlen, Minimum kleiner als Maximum. Für vergleichbare Aufnahmen zunächst feste Grenzen verwenden. |
| **Y automatisch** | Passt Y an gültige sichtbare Kurvenproben mit Rand an. Ohne gültige Proben bleiben die projektierten Y-Grenzen maßgeblich. |
| **Zeitfenster [s], bis 72000** | 1 bis 72000 s; Standard 60 s. Begrenzt die flüchtige Historie, im Trend auch den anfänglichen sichtbaren Ausschnitt. |
| **Erfassung [ms]** | Ganze 50 bis 60000 ms; Standard 100 ms. Bestimmt den gewünschten Recordertakt, keine zugesicherte PLC- oder Sensorabtastrate. |
| **Zeichentakt [ms]** | Ganze 100 bis 5000 ms; Standard 250 ms. Die Anzeige kann langsamer aktualisieren als erfasst wird. |
| **RAM-Ring [MiB]** | Ganze 1 bis 64 MiB; Standard 8 MiB. Ein begrenzter Ring ersetzt ältere Historie und kann Proben verdichten. Ein langes Zeitfenster garantiert nicht jede Rohprobe im RAM. |
| **Legende / Messcursor verfügbar** | Lesbare Kanalauskunft beziehungsweise Cursorbedienung anbieten. Beide sind Darstellung, kein Startsignal. |

**LOCAL-Kontrolle:** Mit einer Quelle nacheinander −900 und −100 darstellen.
Bei fester Y-Skala bleibt die Achse gleich. **Y automatisch** einschalten und
erneut erfassen: Der sichtbare Bereich passt sich den vorhandenen gültigen
Werten an. Danach wieder ausschalten, speichern und prüfen, dass die festen
Grenzen erhalten blieben. Im Status stehen RAM-Bedarf und tatsächliches
Ringintervall. Bei stark verdichteter Historie zum Vergleichen eine kleinere
Zeitspanne beziehungsweise einen ausreichenden RAM-Ring projektieren.

## Gültigkeit und Fehler am konkreten Beispiel prüfen

Die Qualitätsangabe beschreibt die erfasste Probe und bleibt von deren Farbe
getrennt. Beim Dateiprotokoll gelten folgende Codes:

| Code | Bedeutung |
| --- | --- |
| 0 | Keine gültige Probe, etwa fehlende Zahl oder nicht bestätigte Qualitätsbindung |
| 1 | Numerische Probe ohne projektierte Qualitätsbestätigung, also ungeprüft |
| 2 | Numerische Probe mit bekannter, wahrer BOOL-Qualitätsbestätigung |
| 3 | Letzte echte Probe innerhalb der ausdrücklich eingeschalteten Glättungszeit gehalten |

Für einen wiederholbaren Versuch zusätzlich `bMessungGueltig` als LOCAL-BOOL
vorbereiten und über **Gültigkeit BOOL (optional)** zuordnen. Zunächst true
setzen, **Start** wählen und −800 erfassen. Danach false setzen: Ohne Glättung
muss eine Lücke entstehen. true und −700 stellen wieder eine echte Probe her.
Ein nicht lesbares oder falsch typisiertes Gültigkeitssignal bestätigt keine
Probe. Die spätere Glättungsübung prüft denselben Ausfall mit bewusstem Nachlauf.

| Beobachtung | Ursache eingrenzen und nächster Schritt |
| --- | --- |
| **Keine Kanäle projektiert** | Unter **Kanäle** einen Kanal anlegen; Name allein genügt nicht, eine numerische Quelle wählen. |
| **KEINE DATEN**, leere Kurve | Y-Quelle, bei XY zusätzlich X, Datentyp, Rechte und Qualitätsbindung prüfen. Ausfall ist nicht der Wert 0. |
| Feste Zone sichtbar, Kurve fehlt | Das ist möglich: Zonen lesen nicht den Messkanal. Die Messquelle getrennt prüfen. |
| Zone oder Linie fehlt | Ihre eigene Grenzbindung und die Reihenfolge Minimum/Maximum prüfen; die benannte Diagnose lesen. |
| Legende und Cursor zeigen Verschiedenes | Legende folgt der letzten aufgenommenen Probe; Cursor zeigt den ausgewählten historischen Zeitpunkt. Pause/Stop und Alter beachten. |
| **Halten** zeigt keine neuen Punkte | Die Ansicht ist fixiert; mit **Live** zurückkehren. Für eine echte Unterbrechung wäre **Pause** zuständig. |
| Ein dauerndes true startet nur einmal | Erwartete Flankenauswertung. Erst ein beobachtetes false und danach true ist ein neuer Befehl. |
| Speichern weist eine Eingabe ab | Zahlenbereich, Minimum/Maximum, `#RRGGBB`, Linienart, Name und Bindung prüfen. Den letzten gespeicherten Stand nicht als neue Eingabe ausgeben. |
| Protokollfehler oder voller Minutenpuffer | Angezeigten Zielordner, Schreibmöglichkeit, Speicher und Datei-Worker prüfen; die Aufzeichnung ist nicht als lückenlos bestätigt. |

**Absichtlicher Fehlversuch in der Kurskopie:** Minimum Y und Maximum Y gleich
setzen oder eine Kanalfarbe wie `#GG0000` eingeben und **Speichern** versuchen.
Die Eingabe muss mit einer verständlichen Validierung abgewiesen werden.
Danach gültige Grenzen und `#55d6be` wiederherstellen, speichern und erneut
öffnen. Der ungültige Entwurf darf nicht als bestätigte neue Konfiguration
gelehrt werden. Dasselbe Prinzip gilt für Takte außerhalb ihrer angegebenen
Grenzen.

**Abnahme nach Wiederöffnen:** Kanalzahl, Namen, Quellen, Qualität, XY-Zuordnung,
Sichtbarkeit, Farbe, Linienbild, Achsen, Aufnahmebeginn, BOOL-Bindungen, Takte,
RAM, Glättung sowie Protokollordner/-name/-dauer vergleichen. Ein erneuter
Programmstart erhält die Projektierung, nicht den flüchtigen RAM-Verlauf.
Die Übungen zeigen die erwarteten Prüfschritte; ein protokollierter LOCAL-Lauf
und die Prüfung des tatsächlichen Zielgeräts bleiben getrennte Nachweise.


## Lesbare QML-Konfiguration (1.52.0)

Die literale `trendConfig` wird beim Speichern als eingerücktes JSON-Objekt
ausgegeben: eine Schlüssel-Wert-Zuordnung pro Zeile, verschachtelte Objekte
und Arrays mit eigenen Zeilen und passenden Klammern. Erneutes Speichern
ändert die Werte nicht. Berechnete QML-Ausdrücke werden nicht umgedeutet.

## Kurze Sensoraussetzer bewusst überbrücken · 1.52.4

**Glättung aktivieren** ist eine zusätzliche Projektierungsoption, Standard aus.
**Glättungszeit [ms]** ist von 100 bis 5000 ms einstellbar, Standard 500 ms.
Bei aktivierter Option wird der letzte echte Wert bei fehlendem Eingang noch
für diese Zeit aufgenommen. Linie, Cursor und CSV bleiben dabei durchgehend;
Qualitätscode **3** und „Glättung“ kennzeichnen gehaltene Werte. Neue echte Werte
werden sofort übernommen. Nach Ablauf gilt „keine Daten“, niemals ein erfundener
Nullwert. Ohne vorangegangene Probe und nach Pause wird nichts gehalten.

Der Servicetechniker entscheidet bei der Maskenerstellung: langsamer Sensor mit
kurzen Aussetzern, z. B. 1200 ms; zeitkritischer Istwert ohne zusätzliches Halten,
Häkchen aus. Dies ist eine Ausfallverzögerung, kein Mittelwert und kein Force.

## Glättung bewusst prüfen

1. Im Trend **Anzeige, Puffer und Protokoll** öffnen.
2. **Glättung aktivieren** zunächst aus lassen: Ein nicht lesbarer Eingang bzw.
   ein false-Qualitätssignal erzeugt eine echte Datenlücke.
3. Option einschalten und **Glättungszeit [ms] = 1200** setzen.
4. Mit der vorbereiteten LOCAL-Qualitätsquelle einen kurzen Ausfall simulieren.
   Das letzte echte Messergebnis wird innerhalb der Frist weiter aufgenommen.
5. Mit dem Cursor über diese Proben fahren: Wert vorhanden, Kennzeichnung **Glättung**.
6. Den Ausfall länger als die Frist bestehen lassen: Danach **keine Daten**, kein
   Nullwert. Nach Wiederkehr gilt der echte neue Eingang sofort.
7. Falls Dateiprotokoll aktiv ist: Gehaltene Zeilen tragen Qualität **3**, ungültige **0**.

Eine Pause ist kein Sensoraussetzer. Sie stoppt die Aufnahme und verwirft den
Nachlauf. Die Option ersetzt auch keine erkannte Quellqualität: Der Leser oder
die Gültigkeitsbindung muss die fehlenden/ungültigen Daten tatsächlich melden.
