# Verschachtelte Bereiche und wiederholte Elemente bearbeiten

Eine Maske kann aus Bereichen bestehen, die weitere Elemente enthalten.
Ein Repeater erzeugt mehrere Laufzeitansichten aus einer gemeinsamen Vorlage.
Für den Service ist entscheidend: **Welches Element bearbeite ich, und wer
bestimmt seine Position?** Die folgenden Schritte gelten für die PC-Projektierung;
sie führen keine Maschinenaktion aus.

## Den richtigen Bereich auswählen

1. Eine eigene Projektkopie im QML Editor öffnen und **Layout** wählen.
2. In einer vorhandenen verschachtelten Seite den gewünschten Text, die Taste
   oder die Anzeige auswählen. Technische ID und Eigenschaften vergleichen.
3. Beachten, dass Positionen innerhalb des jeweiligen Containers gelten.
   Die Ebene **Z / Ebene** ordnet dessen Kinder; die Ebene des Containers
   bestimmt die Lage des gesamten Bereichs gegenüber anderen Bereichen.
4. Eine kleine Änderung an Text oder Farbe vornehmen. Die übrigen Bereiche
   müssen ihre Bindungen und Darstellung behalten.

## Eine wiederholte Vorlage erkennen

Der Hinweis **Dynamische Vorlage** bedeutet, dass dasselbe QML-Objekt mehrere
Laufzeitinstanzen erzeugt. Die weiteren Instanzen verweisen zur Bearbeitung
auf die erste Vorlageninstanz. Eine Änderung der Vorlage kann daher an
mehreren Stellen sichtbar werden; sie ist keine unabhängige Kopie.

Text, Gestaltung und Bindung bleiben an der Vorlage editierbar. Position und
Größe können vom Repeater-Layout geführt sein und sind dann entsprechend
gesperrt. Eine gesperrte Zahl nicht durch Entfernen ihres Bindings erzwingen.
Die QML-Quelle macht die tatsächliche Zuordnung sichtbar.

## Speichern und die echte Ansicht prüfen

1. **Speichern** wählen und die Seite erneut öffnen.
2. Text, Farben, Bindungen und Containerzuordnung mit dem Entwurf vergleichen.
3. In **Live (Offline)** prüfen, ob alle erwarteten Instanzen erscheinen.
   Ein wechselnder Laufzeitwert ist eine Rückmeldung der jeweiligen Instanz,
   kein zweites unabhängig gespeichertes Vorlagenelement.
4. Wenn eine Änderung unerwartet mehrere Ansichten betrifft, **Rückgängig**
   verwenden und zuerst Vorlage und Laufzeitinstanz unterscheiden.

**Speichern** übernimmt die Seite in das PC-Projekt. Es überträgt sie nicht
auf eine Steuerung. LOCAL-Prüfung, Dateiübertragung und Maschinenprüfung
bleiben getrennte Schritte.
