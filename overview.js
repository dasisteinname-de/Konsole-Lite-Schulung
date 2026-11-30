'use strict';

// Einstieg für die Präsentation: erst sehen und ausprobieren, dann nachlesen.
// Das Browsermodell verwendet nur Kursbilder und lokale Navigationszustände.
window.createWorkshopOverview = function ({ main, escape }) {
  const picture = (file, caption, origin = 'Kurskopie') => ({ file: `assets/images/${file}`, caption, origin });
  const editors = [
    { id: 'console', title: 'Console · Übersicht', tag: 'Bedienen', number: '01' },
    { id: 'manager', title: 'ConsoleLite Manager', tag: 'Projekt und Werkzeuge öffnen', number: '02',
      icon: 'assets/favicon.svg',
      heading: 'Ein Projekt. Alle Werkzeuge an einem Ort.',
      text: 'Das eigene Projekt wählen und den passenden Editor öffnen. Der Manager verbindet den Einstieg in QML, Interface, Grundtypen, Units und Sequence.',
      route: 'manager', link: 'Den Manager kennenlernen',
      images: [
        picture('manager/manager-overview-local-1540.png', 'ConsoleLite Manager 1.54.0 · eigener LOCAL-Aufbau vor der Aktivierung und Projektwahl.', 'LOCAL-Dokumentationsaufnahme · Quellenstand 1.54.0'),
        picture('manager/manager-active-1526.png', 'ConsoleLite Manager 1.52.6 · aktivierter Beispielarbeitsplatz mit Werkzeugauswahl.', 'LOCAL-Dokumentationsaufnahme 1.52.6'),
        picture('manager/manager-activation-1526.png', 'Arbeitsplatzaktivierung 1.52.6 · Antrag speichern und erhaltene Lizenz importieren.', 'LOCAL-Dokumentationsaufnahme 1.52.6')
      ] },
    { id: 'qml', title: 'QML Editor', tag: 'Masken gestalten', number: '03',
      heading: 'Aus Elementen wird eine Bedienseite',
      text: 'Elemente platzieren, beschriften und mit Variablen verbinden. Entwurf und Live-Vorschau helfen beim Gestalten; 20 Elementtypen stehen für die Bedienoberfläche zur Verfügung.',
      route: 'project', link: 'Mit dem QML Editor beginnen',
      images: [
        picture('overview/qml-layout-anwender-1510.png', 'QML Editor 1.51.0 · Layout und Eigenschaften am Hintergrundmagazin.', 'Anwenderaufnahme 1.51.0'),
        picture('overview/qml-live-hgm-anwender-1510.png', 'QML Editor 1.51.0 · Hintergrundmagazin in der lokalen Live-Ansicht.', 'Anwenderaufnahme 1.51.0'),
        picture('overview/qml-sequence-viewer-anwender-1510.png', 'QML Editor 1.51.0 · Sequence Viewer in der lokalen Konsolenansicht.', 'Anwenderaufnahme 1.51.0')
      ] },
    { id: 'interface', title: 'Interface Editor', tag: 'Variablen verbinden', number: '04',
      heading: 'Die Verbindung zur Maschine',
      text: 'PLC-Symbole auswählen, Datentypen prüfen und als Interface bereitstellen. Dieselbe Variable lässt sich anschließend mit Anzeigen, Eingabefeldern und Slidern verbinden.',
      route: 'interface-editor', link: 'Interface Editor Schritt für Schritt',
      images: [picture('interface-editor-1524-local.png', 'Interface Editor 1.52.4 · Modul, Gruppe, Variable und sichtbare Quelle.', 'LOCAL-Kurskopie 1.52.4'), picture('interface-import-signale-1524-local.png', 'DEF-Import 1.52.4 · Typ, Herkunft und Hinweis je Signal.', 'LOCAL-Kurskopie 1.52.4')] },
    { id: 'config', title: 'ConsoleConfigurator', tag: 'Konsolen einrichten', number: '05',
      heading: 'Die passende Konsole für jede Aufgabe',
      text: 'Module und Seiten laden, ihre Sichtbarkeit und Bedienbarkeit festlegen und BOOL-Bedingungen zuordnen. Start, Manual und Run bestimmen, in welchem Arbeitsbereich die Inhalte erscheinen.',
      route: 'access-1500', link: 'Konsolen konfigurieren',
      images: [picture('overview/config-anwender-1510.png', 'ConsoleConfigurator 1.51.0 · Namen, TextDB, Sichtbarkeit, Bedienbarkeit und Arbeitsbereiche in einer Tabelle.', 'Anwenderaufnahme 1.51.0')] },
    { id: 'access', title: 'Zugriffsprofile', tag: 'Zugriff nachvollziehbar machen', number: '06',
      heading: 'Sichtbar, lesbar, bedienbar',
      text: 'Benannte Profile legen fest, wer Inhalte sehen und bedienen darf. Die Zuordnung lässt sich an der Seite oder am einzelnen Element nachvollziehen.',
      route: 'access-1500', link: 'Zugriffsprofile verstehen',
      images: [picture('overview/access-profile.png', 'Zugriffsprofile im ConsoleConfigurator · getrennte Kurskopie.'), picture('overview/config-ressourcen.png', 'Profile werden den betreffenden Ressourcen ausdrücklich zugeordnet.')] },
    { id: 'types', title: 'Grundtypen Editor', tag: 'Bausteine beschreiben', number: '07',
      heading: 'Ein Gerät einmal verständlich beschreiben',
      text: 'Signalrollen, Werte und Aktionen zu einem wiederverwendbaren Grundtyp zusammenfassen. Ein Zylinder ist ein anschauliches erstes Beispiel.',
      route: 'advanced-units', link: 'Grundtyp und Unit kennenlernen',
      images: [picture('advanced-01-rollen.png', 'Grundtypen Editor · Rollen eines Beispielzylinders.'), picture('advanced-02-befehlswerte.png', 'Befehlswerte und Rückmeldungen benennen.'), picture('advanced-03-aktionen.png', 'Aktionen des Bausteins beschreiben.')] },
    { id: 'units', title: 'Units Editor', tag: 'Konkrete Geräte zuordnen', number: '08',
      heading: 'Vom Grundtyp zum konkreten Gerät',
      text: 'Einen veröffentlichten Typ wählen und seine Rollen mit den tatsächlichen Interface-Variablen verbinden. So wird aus dem allgemeinen Baustein eine bestimmte Unit im Projekt.',
      route: 'advanced-units', link: 'Gerätezuordnung ansehen',
      images: [picture('advanced-04-unit-zuordnung.png', 'Units Editor · konkrete Gerätezuordnung im Kursprojekt.'), picture('advanced-17-unit-button-entwurf.png', 'Die zugeordnete Unit anschließend auf der Bedienseite verwenden.')] },
    { id: 'sequence', title: 'Sequence Editor', tag: 'Abläufe sichtbar aufbauen', number: '09',
      heading: 'Schritt für Schritt zum Ablauf',
      text: 'Schritte, Bedingungen und Übergänge im Zusammenhang sehen. Ein Ablauf lässt sich aufbauen und mit der lokalen Simulation nachvollziehen.',
      route: 'advanced-chain', link: 'Eine Schrittkette aufbauen',
      images: [picture('advanced-05-hauptkette.png', 'Sequence Editor · die Hauptkette im Überblick.'), picture('advanced-06-uebergang.png', 'Die Bedingung eines Übergangs untersuchen.'), picture('advanced-10-auto-lauf.png', 'Den Ablauf in der lokalen Kurskopie beobachten.')] },
    { id: 'call', title: 'CALL Editor', tag: 'Funktionen anbinden', number: '10',
      heading: 'Funktionen mit klarer Schnittstelle',
      text: 'Funktionsaufrufe mit benannten Ein- und Ausgängen in einen Ablauf einbinden. Die Schnittstelle zeigt, welche Werte hineingehen und welches Ergebnis zurückkommt.',
      route: 'advanced-call', link: 'CALL SK kennenlernen',
      images: [picture('advanced-07-call-auswahl.png', 'Einen CALL im Sequence Editor auswählen.'), picture('advanced-08-call-interface.png', 'Ein- und Ausgänge des Aufrufs zuordnen.')] },
    { id: 'stations', title: 'Niederlassungen Editor', tag: 'Projekte und Stationen ordnen', number: '11',
      heading: 'Am richtigen Projekt arbeiten',
      text: 'Niederlassungen und ihre Projekte übersichtlich verwalten. Projektpfad und zugehörige Station bleiben erkennbar, bevor eine Verbindung oder ein Transfer beginnt.',
      route: 'advanced-station', link: 'Projekt und Stationsweg ansehen',
      images: [picture('overview/stationen-liste.png', 'Niederlassungen und Projektquellen in der lokalen Kurskopie.'), picture('advanced-16-verbindungswahl.png', 'Zum ausgewählten Projekt die passende Verbindung wählen.')] },
    { id: 'pool', title: 'AppPool', tag: 'Anwendungen weitergeben', number: '12',
      heading: 'Vorhandenes entdecken und wiederverwenden',
      text: 'Anwendungen mit Beschreibung und Bildern ansehen und in ein Projekt übernehmen. Eigene Bausteine lassen sich als nachvollziehbares Paket weitergeben.',
      route: 'pool-1500', link: 'Den AppPool kennenlernen',
      images: [picture('overview/app-pool-anwender-1510.png', 'AppPool 1.51.0 · Installierte und weitere Apps mit Beschreibung, Galerie und gemeinsamer Veröffentlichung.', 'Anwenderaufnahme 1.51.0')] }
  ];
  let selected = 'console';
  let slide = 0;
  let stopConsole = () => {};

  main.innerHTML = `
    <section class="workshop-overview" aria-label="ConsoleLite und ihre Werkzeuge">
      <h1 class="overview-title">ConsoleLite und ihre Werkzeuge</h1>
      <div class="overview-layout">
        <section class="overview-presentation" aria-label="Ausgewähltes Werkzeug"><div id="overview-stage" class="overview-stage"></div><div id="overview-caption" class="overview-caption"></div></section>
        <nav class="overview-editors" aria-label="Konsole und Editoren"><div class="overview-list-heading">ENTDECKEN & GESTALTEN <span>${editors.length} Einblicke</span></div>${editors.map(editor => `<button type="button" data-editor="${editor.id}" aria-pressed="${editor.id === selected}"><img class="overview-editor-icon" src="${editor.icon || `assets/editor-icons/${editor.id}.svg`}" alt="" aria-hidden="true"><span><strong>${escape(editor.title)}</strong><small>${escape(editor.tag)}</small></span><span class="overview-editor-arrow" aria-hidden="true">↗</span></button>`).join('')}<a class="overview-all-lessons" href="#/concept">Grundkonzept: Workspace → Modul → Seite → Element</a><a class="overview-all-lessons" href="#/overview">Alle Unterlagen & Vorbereitung →</a></nav>
      </div>
    </section>`;
  const stage = main.querySelector('#overview-stage');
  const caption = main.querySelector('#overview-caption');

  function drawConsole() {
    stopConsole();
    stopConsole = window.createConsoleNavigationLab({
      main: stage,
      escape,
      compact: true,
      onModuleChange(module, isMain) {
        const isVacuum = module.id === 12 && !isMain;
        caption.innerHTML = `<div><span class="overview-caption-kicker">BEDIENUNG KENNENLERNEN</span><h2>${isVacuum ? 'Heute: eine Vakuumkurve sichtbar machen.' : 'Eine Konsole. Viele Aufgaben.'}</h2><p>${isVacuum ? 'Variable verbinden, Trend anzeigen und einen Slider ergänzen. Diese Seite ist unser Ausgangspunkt für die praktische Übung.' : 'Module und Seiten oben selbst durchblättern. Vom Hintergrundmagazin bis zum Vakuumdiagramm: Bedienbilder, Informationen und Werkzeuge teilen sich einen vertrauten Rahmen.'}</p></div><a href="#/${isVacuum ? 'trend-1500' : 'navigation-lab'}">${isVacuum ? 'Zur Trend-Übung' : 'Konsolenbedienung ausprobieren'} <span aria-hidden="true">→</span></a>`;
      }
    });
  }

  function drawEditor() {
    const editor = editors.find(item => item.id === selected);
    main.querySelectorAll('[data-editor]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.editor === selected)));
    if (selected === 'console') {
      drawConsole();
      return;
    }
    stopConsole();
    stopConsole = () => {};
    const image = editor.images[slide];
    const slideDisabled = editor.images.length === 1 ? ' disabled' : '';
    stage.innerHTML = `<div class="overview-gallery"><div class="overview-gallery-bar"><span>${escape(editor.title)}</span><span class="overview-gallery-origin">${escape(image.origin)}</span><button type="button" data-enlarge class="overview-gallery-enlarge">Großansicht ↗</button></div><button type="button" class="overview-gallery-picture" data-enlarge aria-label="${escape(editor.title)} vergrößern"><img src="${image.file}" alt="${escape(image.caption)}"></button><div class="overview-gallery-navigation"><button type="button" data-slide="-1" aria-label="Vorheriges Bild"${slideDisabled}>←</button><p>${escape(image.caption)}</p><span>${slide + 1} / ${editor.images.length}</span><button type="button" data-slide="1" aria-label="Nächstes Bild"${slideDisabled}>→</button></div></div>`;
    caption.innerHTML = `<div><span class="overview-caption-kicker">${escape(editor.tag)}</span><h2>${escape(editor.heading)}</h2><p>${escape(editor.text)}</p></div><a href="#/${editor.route}">${escape(editor.link)} <span aria-hidden="true">→</span></a>`;
  }

  function click(event) {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.editor) {
      selected = button.dataset.editor;
      slide = 0;
      drawEditor();
    } else if (button.dataset.slide) {
      const editor = editors.find(item => item.id === selected);
      slide = (slide + Number(button.dataset.slide) + editor.images.length) % editor.images.length;
      drawEditor();
      stage.querySelector(`[data-slide="${button.dataset.slide}"]`).focus({ preventScroll: true });
    } else if (button.hasAttribute('data-enlarge')) {
      const image = editors.find(item => item.id === selected).images[slide];
      document.querySelector('#image-large').src = image.file;
      document.querySelector('#image-large').alt = `${image.caption} · ${image.origin}`;
      document.querySelector('#image-caption').textContent = `${image.caption} · ${image.origin}`;
      document.querySelector('#image-dialog').showModal();
    }
  }
  main.addEventListener('click', click);
  drawEditor();
  return () => {
    main.removeEventListener('click', click);
    stopConsole();
  };
};
