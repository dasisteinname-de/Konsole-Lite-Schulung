'use strict';
// Bewusst kleine, gepflegte Strukturauswahl. Keine Datei-Inhalte, kein Zugriff
// auf ein Dateisystem oder eine Steuerung. Namen entsprechen dem Beispielprojekt.
window.createConceptLab = function ({ main, escape }) {
  const host = main.querySelector('#concept-lab');
  if (!host) return () => {};
  const modules = [
    {
      directory: 'Hintergrundmagazin', name: 'Magazin',
      folders: [
        { name: 'INTERFACES', description: 'Schnittstellen', files: ['interface.py'] },
        { name: 'DOCS', description: 'Moduldokumentation', files: ['index.json'] },
        { name: 'SEQUENCE', description: 'Schrittketten', files: ['Ax51.sequence.json'] },
        { name: 'UNITS', description: 'Gerätezuordnungen', files: ['b0d6f005e02a557bb8d83f962018ae28.unit.json'] }
      ]
    },
    { directory: 'Clamping', name: 'Spannen', folders: [] },
    {
      directory: 'Schulungszentrum', name: 'Schulung',
      folders: [{ name: 'INTERFACES', description: 'Schnittstellen', files: ['bedienbeispiele.py', 'radioindikator.py'] }]
    }
  ];
  const pageNumbers = [1, 2, 3];
  let moduleIndex = 0;
  let pageIndex = 0;

  function pagePaths(module, number) {
    const directory = `Module/${module.directory}`;
    return {
      QML: `${directory}/PAGES/Page${number}.qml`,
      PY: `${directory}/CTRL/page${number}.py`
    };
  }

  function pageFolder(module, directory, label, kind) {
    const files = pageNumbers.map(number => {
      const path = pagePaths(module, number)[kind];
      const name = path.slice(path.lastIndexOf('/') + 1);
      return `<li data-concept-path="${escape(path)}"><span class="concept-file-kind">${kind}</span><span>${escape(name)}</span></li>`;
    }).join('');
    return `<details><summary>${directory}/ <small>${label}</small></summary><ul>${files}</ul></details>`;
  }

  const moduleFolders = modules.map(module => `
    <details><summary>${escape(module.directory)}/</summary><div class="concept-tree-children">
      ${pageFolder(module, 'PAGES', 'QML-Seiten', 'QML')}
      ${pageFolder(module, 'CTRL', 'Python-Controller', 'PY')}
      ${module.folders.map(folder => `<details><summary>${escape(folder.name)}/ <small>${escape(folder.description)}</small></summary><ul>${folder.files.map(file => `<li>${escape(file)}</li>`).join('')}</ul></details>`).join('')}
    </div></details>`).join('');
  host.innerHTML = `
    <section class="concept-workspace" aria-label="Interaktives Schema der Konsole">
      <div class="concept-level"><b>1 · WORKSPACE</b><span>Arbeitsbereich der Maschinenoberfläche</span></div>
      <div class="concept-console">
        <div class="concept-console-title">2 · CONSOLELITE <span>derselbe Rahmen für alle Module</span></div>
        <div class="concept-navigation">
          <div><label for="concept-module">Modulnavigation</label><div class="concept-nav-controls"><button data-concept-step="module:-1" aria-label="Vorheriges Modul">‹</button><select id="concept-module">${modules.map((m, i) => `<option value="${i}">${escape(m.name)}</option>`).join('')}</select><button data-concept-step="module:1" aria-label="Nächstes Modul">›</button></div></div>
          <span class="concept-status">Meldungen · Status · Zoom</span>
          <div><label for="concept-page">Seiten im aktiven Modul</label><div class="concept-nav-controls"><button data-concept-step="page:-1" aria-label="Vorherige Seite">‹</button><select id="concept-page">${pageNumbers.map((number, index) => `<option value="${index}">Seite ${number}</option>`).join('')}</select><button data-concept-step="page:1" aria-label="Nächste Seite">›</button></div></div>
        </div>
        <div class="concept-content">
          <div class="concept-deck"><div class="concept-sheet"><header><b id="concept-active-module"></b><span>3 · aktives Modul</span></header><div class="concept-page"><div class="concept-page-heading"><b id="concept-active-page"></b><span>4 · aktive Seite</span></div><div class="concept-elements"><div><small>TEXT / ANZEIGE</small><strong id="concept-example-value">Wert</strong><span>Information erklären</span></div><div><small>LED / BUTTON</small><strong><i class="concept-led"></i> Zustand</strong><span>Anzeigen oder bedienen</span></div><div><small>TREND / SLIDER</small><svg viewBox="0 0 180 42" aria-label="Schematische Verlaufslinie"><path d="M2 34L30 30L55 12L80 20L110 7L135 17L178 10" fill="none" stroke="currentColor" stroke-width="3"/></svg><span>Wert und Verlauf verstehen</span></div></div><p>Die Seite wird mit frei platzierten Elementen gestaltet.</p></div></div><div class="concept-back-label">Weitere Module liegen im Hintergrund.</div></div>
          <div class="concept-function-keys" aria-label="Feste Positionen der Funktionstasten">${[1,2,3,4,5,6,7,8].map(n=>`<span>F${n}</span>`).join('')}</div>
        </div>
      </div>
    </section>
    <div class="concept-pair" aria-live="polite"><div><span>Maske / Darstellung</span><code id="concept-qml-path"></code></div><b>↔</b><div><span>Seitenlogik / Aktionen</span><code id="concept-python-path"></code></div></div>
    <section class="concept-file-tree" aria-label="Interaktiver Projektbaum">
      <header class="concept-tree-toolbar"><div><h2>So liegt das Projekt auf der Maschine</h2><p>Ordner aufklappen. Dateinamen bleiben reine Beschriftungen.</p></div><button id="concept-tree-reset">Startansicht</button><button id="concept-tree-fullscreen">Vollbild</button></header>
      <div class="concept-tree-columns"><div class="concept-tree-project">
        <details open data-concept-default><summary><b>Projektordner/</b></summary>
          <div class="concept-tree-children">
            <details><summary>Base/ <small>Gemeinsame Projektdateien</small></summary>
              <div class="concept-tree-children">
                <details><summary>CONFIG/ <small>Struktur und Einstellungen</small></summary><ul><li>modules.json</li><li>project-profile.json</li><li>access.json</li></ul></details>
                <details><summary>DATA/ <small>Projektdaten</small></summary><p>Projektbezogene Laufzeitdaten.</p></details>
                <details><summary>DOCS/ <small>Projektdokumentation</small></summary><ul><li>KonsoleLite-Handbuch.de.pdf</li></ul></details>
                <details><summary>SEQUENCE/ <small>Gemeinsame Schrittketten</small></summary><ul><li>LOCAL_EXAMPLES/</li></ul></details>
                <details><summary>UNITS/ <small>Bausteine und Typen</small></summary><ul><li>TYPES/</li><li>README.de.md</li></ul></details>
              </div>
            </details>
            <details open data-concept-default><summary>Module/ <small>Ein Ordner pro Modul</small></summary><div class="concept-tree-children">${moduleFolders}</div></details>
          </div>
        </details>
      </div>
      <aside class="concept-tree-explanation">
        <span class="concept-kicker">EINE SEITE · ZWEI AUFGABEN</span>
        <h3>QML beschreibt die Maske.</h3>
        <p>In <code>PAGES/</code> stehen die Elemente der Seite mit Texten, Positionen, Größen und Bindungen.</p>
        <h3>Python beschreibt die Aktion.</h3>
        <p>In <code>CTRL/</code> stehen die Seitencontroller mit eigener Logik. Reine Anzeigeseiten brauchen nicht immer einen eigenen Controller.</p>
        <div class="concept-active-pair">Die hervorgehobenen Dateien gehören zur gewählten Seite im selben Modulordner.</div>
        <p>Die Seitennummer ordnet <code>Page1.qml</code> und <code>page1.py</code> einander zu. Projekteinstellungen wie <code>modules.json</code> liegen in <code>Base/CONFIG/</code>.</p>
      </aside></div>
      <div class="concept-system"><details><summary><b>KonsoleLiteSystem/</b><span>separater Systemblock</span></summary><ul><li>QML/ · gemeinsame Elemente und Konsolenrahmen</li><li>CTRL/ · gemeinsame Laufzeitdienste</li><li>EDITOR/ · gemeinsame Prüfungen und Speicherung</li></ul><p>Liegt neben dem Projektordner. In Python als <code>System</code> eingebunden; eigene Masken gehören in das Projekt.</p></details></div>
      <p class="concept-tree-note">Auszug der echten Verzeichnisstruktur. Diese Lernansicht zeigt Namen und Zuordnungen, keine Dateiinhalte und keine Live-Verbindung. Im Vollbild beendet Esc die Präsentationsansicht.</p>
    </section>`;
  const moduleChoice = host.querySelector('#concept-module');
  const pageChoice = host.querySelector('#concept-page');
  const tree = host.querySelector('.concept-file-tree');
  const fullscreen = host.querySelector('#concept-tree-fullscreen');
  function draw() {
    const module = modules[moduleIndex];
    const pageNumber = pageNumbers[pageIndex];
    moduleChoice.value = String(moduleIndex);
    pageChoice.value = String(pageIndex);
    host.querySelector('#concept-active-module').textContent = module.name;
    host.querySelector('#concept-active-page').textContent = `Seite ${pageNumber}`;
    host.querySelector('#concept-example-value').textContent = `${module.name} · ${pageNumber}`;
    const { QML, PY } = pagePaths(module, pageNumber);
    host.querySelector('#concept-qml-path').textContent = QML;
    host.querySelector('#concept-python-path').textContent = PY;
    for (const row of tree.querySelectorAll('[data-concept-path]')) {
      const active = [QML, PY].includes(row.dataset.conceptPath);
      row.classList.toggle('is-active', active);
      if (!active) continue;
      // Auch nach manuellem Einklappen den ganzen Pfad zur neuen Auswahl zeigen.
      for (let folder = row.closest('details'); folder; folder = folder.parentElement.closest('details')) {
        folder.open = true;
      }
    }
  }
  function resetTree() {
    tree.querySelectorAll('details').forEach(folder => { folder.open = folder.hasAttribute('data-concept-default'); });
    draw();
  }
  moduleChoice.addEventListener('change', () => { moduleIndex = Number(moduleChoice.value); pageIndex = 0; draw(); });
  pageChoice.addEventListener('change', () => { pageIndex = Number(pageChoice.value); draw(); });
  host.querySelectorAll('[data-concept-step]').forEach(button => button.addEventListener('click', () => {
    const [kind, step] = button.dataset.conceptStep.split(':');
    if (kind === 'module') { moduleIndex = (moduleIndex + Number(step) + modules.length) % modules.length; pageIndex = 0; }
    else pageIndex = (pageIndex + Number(step) + pageNumbers.length) % pageNumbers.length;
    draw();
  }));
  host.querySelector('#concept-tree-reset').addEventListener('click', resetTree);
  fullscreen.hidden = !tree.requestFullscreen;
  fullscreen.addEventListener('click', async () => {
    try { if (document.fullscreenElement === tree) await document.exitFullscreen(); else await tree.requestFullscreen(); }
    catch { host.querySelector('.concept-tree-note').textContent = 'Vollbild ist im Browser nicht verfügbar. Der Baum bleibt hier bedienbar; alternativ F11 verwenden.'; }
  });
  const fullscreenChanged = () => { fullscreen.textContent = document.fullscreenElement === tree ? 'Vollbild beenden' : 'Vollbild'; };
  document.addEventListener('fullscreenchange', fullscreenChanged);
  resetTree();
  return () => { document.removeEventListener('fullscreenchange', fullscreenChanged); if (document.fullscreenElement === tree) document.exitFullscreen().catch(() => {}); };
};
