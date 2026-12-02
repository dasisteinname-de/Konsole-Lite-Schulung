# Konsolen und Zugriffsrechte projektieren

**Laden, Anzeigen, Bedienen und Schreiben getrennt festlegen.** Zuerst das
richtige Projekt wählen, dann Module, Seiten und Rechte im Konfigurator prüfen.

![ConsoleConfigurator mit Laden, Anzeigenamen, TextDB, Sichtbarkeit, Bedienbarkeit, BOOL-Bedingung und Arbeitsbereichen](images/overview/config-anwender-1510.png)

Namen, TextDB-Schlüssel, Sichtbarkeit und Bedienbarkeit stehen in der Tabelle.
**Laden** bleibt von **Anzeigen im Arbeitsbereich** getrennt.

## Drei Konsolen, eine Quelle

Im **ConsoleConfigurator → Module / Seiten** gibt es getrennte Spalten
**Start, Manual, Run**. Eine Seite kann in mehreren Konsolen erscheinen.
Eine Modulcheckbox setzt alle darunterliegenden Seiten dieser Konsole;
ein gemischter Zustand ist sichtbar. Die Quelle wird nicht dupliziert.

**Beim Start laden** bleibt eine eigene Auswahl für Seitencontroller.
Gemeinsam benötigte Dienste, insbesondere vorhandene PLC-/Sequence-Owner,
werden durch eine andere Navigation nicht automatisch beendet. Die Run-Spalte
schaltet keine PLC-Betriebsart und erteilt keine Maschinenfreigabe.

1. Gewählten Projektordner prüfen.
2. Modul und gewünschte Seiten zum Laden auswählen.
3. Start / Manual / Run markieren.
4. Rechte festlegen und Konfiguration speichern.
5. PC Live testen; nach Übernahme geänderter Startkonfiguration Restart Apps
   an der Station ausführen.

## Hidden und Enabled je Modul oder Seite

Die ausgewählte Zeile besitzt **BOOL Hidden** und **BOOL Enabled**, jeweils
mit **…** zur Auswahl eines vorhandenen
BOOL-Eingangs. Leere Bindungen schränken nicht ein. Hidden=true verbirgt den
Bereich; Enabled=false zeigt ihn gesperrt. Unbekannte gebundene Eingänge
verbergen beziehungsweise sperren. Modul, Seite und Zugriffsrechte gelten
zusammen.

## Benannte Stufen von 0 bis 5

**0 / leer = ohne zusätzliche Einschränkung.** Neue Elemente sind zunächst
öffentlich. Höhere bestätigte Stufen erfüllen kleinere Mindeststufen.
Die Beispiele heißen **Servicetechniker · 3** und **Experte · 5**.
Mehrere Namen dürfen dieselbe Zahl besitzen.

1. Benötigte Variablen im **Interface Editor** speichern, auch aus einer
   importierten PLC-/DEF-Gruppe. **Zugriffsprofile · KOP** öffnen.
2. **+ Profil**: Namen, Stufe 0–5 und einen lesbaren eindeutigen ID-Vorschlag
   prüfen. Die ID kann beim Anlegen frei gewählt werden, z. B. `access.einrichter`.
3. **KOP bearbeiten → Schließer, Öffner oder Vergleich** und die vorhandene
   Interface-Variable direkt auswählen. Name, Typ und Pfad werden übernommen.
4. Über **UND · Reihe**, **ODER · parallel** und **NICHT** verknüpfen.
   Schließer prüft BOOL=true, Öffner bekanntes BOOL=false. Für Zahlen etwa
   **Betriebsart = 2** wählen. OK übernimmt auch den letzten Vergleichswert.
5. Am Modul, an der Seite und in den Elementeigenschaften auswählen:
   **Sichtbar ab**, **Lesbar ab**, **Bedienbar ab**, **Schreiben / Ausführen ab**.
6. Speichern und die Verwendungen prüfen. Elternrechte gelten zusätzlich.

Die höchste erfüllte Profilbedingung ergibt die aktuelle Stufe. Ein fehlender
Eingang bleibt unbekannt, auch unter NICHT. Unbekannt erteilt keine Rechte.
Die Beispielkontakte sind anfangs `false`; der Ingenieur verbindet sie mit
den tatsächlichen Signalen seiner Anlage. Die HMI erzeugt keine PLC-Freigabe.

Die Tabelle **Verwendete Interface-Eingänge** zeigt Verweise auf vorhandene
Variablen. Sie füllt sich beim Bestätigen des KOP; **+ Variable aus Interface**
wählt einen Eingang vorab. Abbrechen verwirft neue Eingangsverweise.
Auf der Station muss das Interface registriert und nach dem nötigen
Modellneustart angeschlossen sein. Die Auswahl allein bestätigt keine Verbindung.

Wird eine Interface-Quelle beim Start abgewiesen, die Ursache im Journal oder
in `interfaces.json` des Transferdiagnose-ZIP lesen. Quelle und Register gemeinsam
prüfen und übernehmen, dann das Modell neu starten. Eine PLC-Quelle ohne
bestätigte Anbindung bleibt Integrationsentwurf; unbekannte Eingänge erteilen
keine Rechte.

Eine fehlende zugewiesene Profil-ID sperrt den Zugriff. Sie wird nicht als
öffentlich interpretiert. Vor dem Löschen verwendete Profile neu zuordnen;
der Dialog benennt den Umfang und beginnt mit Abbrechen als Standard.

## Profile im PC Live vergleichen

In **TEST / OFFLINE · Zugriffsprofil** öffentlich 0, Service 3 und Experte 5
wählen. Die Auswahl bleibt im RAM der lokalen PC-Vorschau. Sie verändert weder
den Kontaktplan noch den aktuellen Benutzer auf der TNC.

Übung: eine öffentliche Taste, eine erst ab 3 sichtbare Taste, eine bis 5
gesperrte Taste und ein erst ab 5 lesbarer Wert. Zurückschalten und prüfen,
dass neue Schreibaktionen gesperrt und verborgene Daten ausgeblendet werden.

<div class="access-training" data-access-lab></div>

## Explorer und CFG zentral einstellen

Die Beispielwurzel **Stationsdateisystem `/`** zeigt Servicetechniker · 3 auch
die anderen erreichbaren Stationspartitionen. Schreiben bleibt mindestens
Experte · 5 vorbehalten. Auf Windows stattdessen echte Laufwerkswurzeln
konfigurieren; TNC und LOG besitzen ihre eigenen öffentlichen Regeln.

Im Tab **Explorer / CFG** je Dateiwurzel Sichtbarkeit, Lesen und Ändern wählen.
**TNC und LOG bleiben sichtbar**. Ihre tatsächlichen Stationspfade müssen
konfiguriert werden; eine Vorgabe ist keine Erreichbarkeitsbestätigung.
Unterordner erben die Regel. Direkte Pfade, alte Favoriten und Symlinks
umgehen sie nicht. Der öffentliche Einstieg **Dateien** bleibt verfügbar.

Seit **1.54.5** bietet jeder Datei-Explorer oben einen **Dateifilter**:
Alle Dateien (`*.*`), Log-Dateien, Dokumente, PDF, Tabellen, Bilder und
Benutzerdefiniert. Neue LOG-Ansichten beginnen mit Alle Dateien, Tabellen mit
TAB/CSV/TSV/XLSX. `*.*` zeigt auch Dateien ohne Erweiterung. Für eigene Masken
beispielsweise `*.log`, `*.0` oder `pythonprint*` eingeben; mehrere Masken mit
Semikolon trennen und **Anwenden** wählen. Nach dem Schließen des Dialogs bleibt
die Auswahl je Projekt und INFO-Seite erhalten. Ordner bleiben bei jedem
Filter sichtbar; die Zugriffsrechte gelten weiterhin.

Auf dem Teststand liegt LOG unter **`/var/log`**. Diese Adresse ist eine
konfigurierbare Vorgabe. Unter `oem/python` heißen die Journale `pythonprint`
und `pythonprint.0` bis `.8`. Sie sind keine leeren Ordner: Der frühere
Erweiterungsfilter hat diese Dateien ausgeblendet. In **INFO → Log-Dateien →
Explorer** mit `*.*` oder dem Log-Filter anzeigen und schreibgeschützt lesen.
Dass eine Datei im Explorer sichtbar ist, bedeutet keine automatische
Unterstützung ihres Formats und startet keine Anwendung.

CFG-Viewer, CFG-Lesen/Leseprobe und Parameterlisten haben getrennte Rechte.
Listen anzeigen, bearbeiten und als Rezepturvorlage übernehmen sind eigene
Ressourcen. Maßgeblich sind die projektierten Zugriffsprofile; CFG bleibt lesend.
Dateiformat-, Betriebssystem-, PLC- und Safety-Prüfungen
bleiben zusätzlich wirksam; Projektcode ist keine Betriebssystem-Sandbox.

**Prüffrage:** Warum darf eine im PC sichtbare Expertenmaske keine tatsächliche
Expertenfreigabe auf der Maschine beweisen?
