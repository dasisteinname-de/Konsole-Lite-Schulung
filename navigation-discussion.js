'use strict';
// Drei Bedienentwürfe mit denselben Daten. Keine Masken- oder Maschinenlogik.
(function (root) {
  const modules = [
    { id: 1, name: 'Hintergrundmagazin', pages: ['Übersicht', 'Elektrische Bewegungen', 'Pneumatische Bewegungen', 'Positionen & Teach', 'Achspositionen', 'Safety Monitor', 'Parameter & Datensicherung', 'Ablaufmonitor', 'Meldungen & Antriebe', 'Reserve'] },
    { id: 2, name: 'Clamping', pages: ['Übersicht', 'Spannstellen', 'Parameter'] },
    { id: 3, name: 'Balancing', pages: ['Übersicht', 'Auswuchten', 'Parameter'] },
    { id: 4, name: 'Antriebsservice', pages: ['Übersicht & Erkennung', 'Parameter', 'PAWL'] },
    { id: 5, name: 'Schulungszentrum', pages: ['Übersicht', 'Bedienelemente', 'Beispiele'] },
    { id: 9, name: 'INFO', pages: ['Dokumente', 'Protokolle', 'Log-Dateien', 'Tabellen', 'Parameter'] },
    { id: 11, name: 'Rezepturen', pages: ['Rezepturwerte', 'Definitionen', 'Diagnose'] },
    { id: 12, name: 'Vakuum Clamp', pages: ['Vakuum Clamp'] }
  ];
  const variants = [
    { id: 'current', name: 'A · Eine Zeile', description: 'Vergleich mit der Anordnung 1.54.6: Modulwahl, Seitenwahl, Meldungen und Lupe in einer Zeile.' },
    { id: 'rows', name: 'B · Zwei Zeilen', description: 'Oben MAIN, Module, eine große Meldung und Lupe. Direkt darunter sieben gleich breite Seitentasten. Beide Zeilen sind gleich hoch.' },
    { id: 'side', name: 'C · Seiten links', description: 'Die gleiche kompakte Kopfzeile. Seitennamen stehen links untereinander; längere Namen erhalten dort zwei Zeilen.' }
  ];
  const slots = 7;

  function pageGroup(count, start) {
    const last = Math.max(0, Math.ceil(count / slots) - 1) * slots;
    const first = Math.max(0, Math.min(last, Math.floor(start / slots) * slots));
    return { first, last, pages: Array.from({ length: slots }, (_, i) => first + i < count ? first + i : null) };
  }

  function createNavigationDiscussion({ main, escape }) {
    const mount = main.querySelector('[data-navigation-discussion]');
    if (!mount) return () => {};
    const listeners = new AbortController();
    let variant = 'rows', moduleIndex = 0, selectedPage = 0, first = 0, isMain = false, menu = '', zoom = 100;
    const remembered = new Map();
    const history = [
      { time: '10:24:06', text: 'Navigationsprobe bereit' },
      { time: '10:24:05', text: 'Seite Übersicht ausgewählt' },
      { time: '10:24:04', text: 'Modul Hintergrundmagazin ausgewählt' },
      { time: '10:24:03', text: 'Sehhilfe auf 100 % eingestellt' },
      { time: '10:24:02', text: 'Meldungsliste geschlossen' },
      { time: '10:24:01', text: 'MAIN geöffnet' }
    ];
    mount.classList.add('navigation-prototype');
    mount.innerHTML = `
      <div class="nd-controls">
        <div class="nd-variants" role="group" aria-label="Navigationsvarianten vergleichen">${variants.map(v => `<button type="button" data-action="variant" data-variant="${v.id}">${v.name}</button>`).join('')}</div>
        <button type="button" data-action="fullscreen">Groß anzeigen</button>
      </div>
      <p class="nd-description" data-description></p>
      <div class="nd-scroll" tabindex="0" aria-label="Navigationsmodell; auf schmalen Geräten seitlich verschieben">
        <section class="nd-model" aria-label="Klickbare ConsoleLite-Navigation" data-model></section>
      </div>
      <p class="nd-caption" data-caption role="status" aria-live="polite"></p>
      <dialog class="nd-dialog" aria-labelledby="nd-message-title">
        <header><h2 id="nd-message-title">Meldungen · Navigationsprobe</h2><button type="button" data-action="close-history">Schließen ×</button></header>
        <ol data-history></ol>
      </dialog>`;
    const q = selector => mount.querySelector(selector);
    const button = (action, text, label, extras = '') => `<button type="button" class="nd-button" data-action="${action}" data-focus="${action}" aria-label="${escape(label)}" ${extras}>${text}</button>`;
    const number = value => String(value).padStart(2, '0');
    function record(text) {
      history.unshift({ time: new Date().toLocaleTimeString('de-DE', { hour12: false }), text });
      history.splice(40);
    }
    function group() { return pageGroup(modules[moduleIndex].pages.length, first); }
    function showSelectedGroup() { first = Math.floor(selectedPage / slots) * slots; }
    function picker(kind) {
      const current = modules[moduleIndex];
      const isModule = kind === 'module';
      const name = isModule ? `${number(current.id)}  ${current.name}` : `${selectedPage + 1} / ${current.pages.length}  ${current.pages[selectedPage]}`;
      const entries = isModule ? modules.map((m, i) => ({ index: i, text: `${number(m.id)}  ${m.name}`, active: i === moduleIndex }))
        : current.pages.map((text, index) => ({ index, text: `${index + 1}  ${text}`, active: index === selectedPage }));
      return `<div class="nd-picker">
        ${button('previous-' + kind, '‹', isModule ? 'Vorheriges Modul' : 'Vorherige Seite')}
        <div class="nd-menu-anchor">
          ${button('menu-' + kind, escape(name), isModule ? 'Modulliste öffnen' : 'Seitenliste öffnen', `title="${escape(name)}" aria-expanded="${menu === kind}" aria-controls="nd-menu-${kind}" ${!isMain ? 'data-selected="true"' : ''}`)}
          <div class="nd-dropdown" id="nd-menu-${kind}" ${menu === kind ? '' : 'hidden'}>${entries.map(entry => `<button type="button" data-action="select-${kind}" data-index="${entry.index}" ${entry.active && !isMain ? 'aria-current="true"' : ''}>${escape(entry.text)}</button>`).join('')}</div>
        </div>
        ${button('next-' + kind, '›', isModule ? 'Nächstes Modul' : 'Nächste Seite')}
      </div>`;
    }
    function pageTabs() {
      const current = modules[moduleIndex], visible = group();
      return `<nav class="nd-page-tabs" aria-label="Seiten von ${escape(current.name)}">
        ${button('previous-group', variant === 'side' ? '⌃' : '‹', 'Vorherige sieben Seitentitel', visible.first === 0 ? 'disabled' : '')}
        ${visible.pages.map(index => index === null
          ? '<button type="button" class="nd-button nd-unused" disabled aria-label="Keine weitere Seite">—</button>'
          : `<button type="button" class="nd-button nd-page-tab" data-action="select-page" data-index="${index}" data-focus="page-${index}" aria-current="${index === selectedPage && !isMain ? 'page' : 'false'}" title="${escape(current.pages[index])}"><span class="nd-page-number">${index + 1}</span><span class="nd-page-title">${escape(current.pages[index])}</span></button>`).join('')}
        ${button('next-group', variant === 'side' ? '⌄' : '›', 'Nächste sieben Seitentitel', visible.first === visible.last ? 'disabled' : '')}
      </nav>`;
    }
    function draw(focus = '') {
      const current = modules[moduleIndex];
      mount.dataset.variant = variant;
      for (const control of mount.querySelectorAll('[data-variant]')) control.setAttribute('aria-pressed', String(control.dataset.variant === variant));
      q('[data-description]').textContent = variants.find(v => v.id === variant).description;
      const messages = (variant === 'current' ? history.slice(0, 3) : history.slice(0, 1))
        .map(row => `<span>${escape(row.time)} · ${escape(row.text)}</span>`).join('');
      q('[data-model]').innerHTML = `
        <header class="nd-header">
          ${button('main', 'MAIN', 'MAIN öffnen', isMain ? 'data-selected="true"' : '')}
          ${picker('module')}
          ${variant === 'current' ? picker('page') : ''}
          <button type="button" class="nd-message" data-action="history" data-focus="history" aria-haspopup="dialog" title="Vollständige Meldungsliste öffnen">${messages}</button>
          <div class="nd-menu-anchor nd-zoom">
            ${button('menu-zoom', '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="14" cy="14" r="10"></circle><path d="M22 22L33 33"></path></svg><span>' + zoom + ' %</span>', 'Sehhilfe auswählen', `aria-expanded="${menu === 'zoom'}" aria-controls="nd-menu-zoom"`)}
            <div class="nd-dropdown nd-dropdown-right" id="nd-menu-zoom" ${menu === 'zoom' ? '' : 'hidden'}>${[100, 150, 200].map(value => `<button type="button" data-action="zoom" data-value="${value}" ${zoom === value ? 'aria-current="true"' : ''}>${value} %</button>`).join('')}</div>
          </div>
        </header>
        ${variant === 'rows' ? pageTabs() : ''}
        <div class="nd-content">
          ${variant === 'side' ? pageTabs() : ''}
          <div class="nd-neutral" style="--nd-zoom:${zoom / 100}"><span>${isMain ? 'MAIN' : escape(current.name)}</span><strong>${isMain ? 'Modul auswählen' : escape(current.pages[selectedPage])}</strong><small>Nur die Auswahl · keine Maskeninhalte</small></div>
        </div>`;
      const visible = group();
      q('[data-caption]').textContent = variant === 'current'
        ? `Auswahl: ${current.name} · ${isMain ? 'MAIN' : `Seite ${selectedPage + 1} von ${current.pages.length}`}. Variante wechseln: Die Auswahl bleibt erhalten.`
        : `Seitentasten ${visible.first + 1}–${Math.min(visible.first + slots, current.pages.length)} von ${current.pages.length}. Pfeile blättern die Titel; erst eine Seitentaste ändert die Auswahl.`;
      if (focus) q(`[data-focus="${focus}"]`)?.focus({ preventScroll: true });
    }
    function selectModule(index) {
      remembered.set(moduleIndex, selectedPage);
      moduleIndex = (index + modules.length) % modules.length;
      selectedPage = remembered.get(moduleIndex) || 0;
      isMain = false; menu = ''; showSelectedGroup();
      record(`Modul ${modules[moduleIndex].name} ausgewählt`);
    }
    function selectPage(index) {
      selectedPage = Math.max(0, Math.min(modules[moduleIndex].pages.length - 1, index));
      isMain = false; menu = ''; showSelectedGroup();
      record(`Seite ${modules[moduleIndex].pages[selectedPage]} ausgewählt`);
    }
    mount.addEventListener('click', async event => {
      const target = event.target.closest('[data-action]');
      if (!target || target.disabled) return;
      const action = target.dataset.action;
      let focus = target.dataset.focus || '';
      if (action === 'fullscreen') {
        if (document.fullscreenElement === mount) await document.exitFullscreen();
        else if (mount.requestFullscreen) await mount.requestFullscreen();
        return;
      }
      if (action === 'history') {
        menu = '';
        draw('history');
        q('[data-history]').innerHTML = history.map(row => `<li><time>${escape(row.time)}</time><span>[INFO] ${escape(row.text)}</span></li>`).join('');
        q('dialog').showModal();
        return;
      }
      if (action === 'close-history') { q('dialog').close(); return; }
      if (action === 'variant') { variant = target.dataset.variant; menu = ''; showSelectedGroup(); }
      else if (action === 'main') { isMain = true; menu = ''; record('MAIN geöffnet'); }
      else if (action === 'select-module') { selectModule(Number(target.dataset.index)); focus = 'menu-module'; }
      else if (action === 'previous-module') selectModule(moduleIndex - 1);
      else if (action === 'next-module') selectModule(moduleIndex + 1);
      else if (action === 'select-page') { selectPage(Number(target.dataset.index)); focus = variant === 'current' ? 'menu-page' : `page-${selectedPage}`; }
      else if (action === 'previous-page') selectPage((selectedPage + modules[moduleIndex].pages.length - 1) % modules[moduleIndex].pages.length);
      else if (action === 'next-page') selectPage((selectedPage + 1) % modules[moduleIndex].pages.length);
      else if (action === 'previous-group') first = group().first - slots;
      else if (action === 'next-group') first = group().first + slots;
      else if (action.startsWith('menu-')) { const name = action.slice(5); menu = menu === name ? '' : name; }
      else if (action === 'zoom') { zoom = Number(target.dataset.value); menu = ''; record(`Sehhilfe auf ${zoom} % eingestellt`); focus = 'menu-zoom'; }
      draw(focus);
    }, { signal: listeners.signal });
    mount.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu) { const focus = 'menu-' + menu; menu = ''; draw(focus); return; }
      const tab = event.target.closest('.nd-page-tab');
      if (!tab || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const last = modules[moduleIndex].pages.length - 1;
      const index = event.key === 'Home' ? 0 : event.key === 'End' ? last
        : Number(tab.dataset.index) + (['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1);
      selectPage(index); draw(`page-${selectedPage}`);
    }, { signal: listeners.signal });
    document.addEventListener('click', event => {
      if (menu && !event.target.closest('.nd-menu-anchor')) { menu = ''; draw(); }
    }, { signal: listeners.signal });
    q('dialog').addEventListener('close', () => q('[data-focus="history"]')?.focus(), { signal: listeners.signal });
    document.addEventListener('fullscreenchange', () => {
      q('[data-action="fullscreen"]').textContent = document.fullscreenElement === mount ? 'Großansicht schließen' : 'Groß anzeigen';
    }, { signal: listeners.signal });
    draw();
    return () => { listeners.abort(); if (q('dialog').open) q('dialog').close(); };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { pageGroup };
  else root.createNavigationDiscussion = createNavigationDiscussion;
})(typeof window === 'undefined' ? globalThis : window);
