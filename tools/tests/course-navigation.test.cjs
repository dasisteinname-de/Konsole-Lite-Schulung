const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { readCatalog, numberHeadings, slug } = require('../course-catalog.cjs');
const { findArticles } = require('../../course-navigation.js');
const root = path.resolve(__dirname, '../..');
const catalog = readCatalog(root);
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'content.js'), 'utf8'), context);
const chapters = context.window.COURSE;
const navigation = context.window.COURSE_NAV;
const help = JSON.parse(fs.readFileSync(path.join(root, 'training-help.de.json'), 'utf8'));

test('every generated heading has a unique number, stable target and old alias', () => {
  const numbers = new Set();
  for (const entry of catalog.entries.filter(entry => entry.file)) {
    const chapter = chapters[entry.id];
    assert.equal(chapter.number, entry.number);
    assert.equal(chapter.headings.length, entry.sections.length);
    assert.equal((chapter.html.match(/<h1\b/g) || []).length, 1);
    for (const heading of chapter.headings) {
      assert.ok(!numbers.has(heading.number), heading.number);
      numbers.add(heading.number);
      assert.ok(chapter.html.includes(`id="${heading.anchor}"`), heading.anchor);
      assert.ok(chapter.html.includes(`id="${heading.alias}"`), heading.alias);
    }
  }
  assert.equal(Object.keys(chapters).length, catalog.entries.filter(entry => entry.file).length);
  assert.equal(navigation.length, catalog.entries.length);
});

test('a renamed and renumbered article keeps its semantic link', () => {
  const entry = { id: 'test', file: 'test.md', number: '9',
    sections: [{ source: 'neuer-titel', id: 'element.text', aliases: ['alter-titel'] }] };
  const result = numberHeadings('<h1>Test</h1><h2>Neuer Titel</h2>', entry);
  assert.equal(result.headings[0].anchor, 'element.text');
  assert.equal(result.headings[0].number, '9.1');
  assert.match(result.html, /id="neuer-titel"/);
  assert.match(result.html, /id="alter-titel"/);
  assert.throws(() => numberHeadings('<h1>Test</h1><h2>Unregistriert</h2>', entry), /Artikel-ID fehlt/);
});

test('menu position assigns numbers and keeps the primary BASIC reading order', () => {
  assert.deepEqual(catalog.entries.slice(0, 7).map(entry => entry.id),
    ['start', 'concept', 'manager', 'interface-editor', 'project', 'plc-interface', 'basic']);
  for (const [position, entry] of catalog.entries.entries()) {
    assert.equal(entry.number, String(position), entry.id);
  }
});

test('old ordinal prefixes disappear only from display and preserve the full-title aliases', () => {
  const cases = [
    ['1 Die Aufgabe erkennen', 'Die Aufgabe erkennen'],
    ['2. Das Element einfügen', 'Das Element einfügen'],
    ['3 · Farben einstellen', 'Farben einstellen'],
    ['4.2 Werte prüfen', 'Werte prüfen'],
    ['4.2.1. Bindung kontrollieren', 'Bindung kontrollieren'],
  ];
  const entry = { id: 'test', file: 'test.md', number: '10', sections: cases.map(([title], index) =>
    ({ source: slug(title), id: 'example.' + index })) };
  const html = '<h1>6 · Unit-Taste und Anzeige</h1>' + cases.map(([title]) => '<h2>' + title + '</h2>').join('')
    + '<figure><figcaption>1 Die Aufgabe erkennen · LOCAL-Kurskopie 1.44</figcaption></figure>';
  const result = numberHeadings(html, entry);
  assert.ok(result.html.includes('<span class="article-number">10</span> Unit-Taste und Anzeige</h1>'));
  for (const [index, [original, display]] of cases.entries()) {
    const heading = result.headings[index];
    assert.equal(heading.text, display);
    assert.equal(heading.alias, slug(original));
    assert.equal(heading.anchor, 'example.' + index);
    assert.ok(result.html.includes(`id="${slug(original)}"`));
    assert.ok(result.html.includes(`<span class="article-number">10.${index + 1}</span> ${display}</h2>`));
    assert.ok(heading.search.includes(original));
  }
  assert.ok(result.html.includes('<figcaption>1 Die Aufgabe erkennen · LOCAL-Kurskopie 1.44</figcaption>'));
});

test('nested ordinal display preserves inline markup while versions and domain labels remain', () => {
  const titles = ['1.54.0 Projektstruktur', '1.50.0: Zugriff', '1.54.0-RC Stand',
    '2D Fläche', '3D Szene', 'Tag 1: Verstehen und aufbauen', 'Tagesplan für Basic', 'Anhang A · Manager'];
  const sections = titles.map((title, index) => ({ source: slug(title), id: 'domain.' + index }));
  sections.push({ source: '1-eingabe', id: 'nested' }, { source: '1-1-wert-prufen', id: 'nested.value' });
  const result = numberHeadings('<h1>1.54.0 Aktueller Stand</h1>'
    + titles.map(title => '<h2>' + title + '</h2>').join('')
    + '<h2>1 Eingabe</h2><h3>1.1 <em>Wert</em> prüfen</h3>',
    { id: 'test', file: 'test.md', number: '12', sections });
  assert.deepEqual(result.headings.slice(0, titles.length).map(heading => heading.text), titles);
  assert.ok(result.html.includes('<span class="article-number">12</span> 1.54.0 Aktueller Stand</h1>'));
  assert.equal(result.headings.at(-1).text, 'Wert prüfen');
  assert.equal(result.headings.at(-1).alias, '1-1-wert-prufen');
  assert.ok(result.html.includes('<span class="article-number">12.9.1</span> <em>Wert</em> prüfen</h3>'));
});

test('numeric article search reaches the exact real heading without matching chapter ten', () => {
  const chapter = chapters.button;
  const heading = chapter.headings.find(item => item.anchor === 'button.variable.set');
  const result = findArticles(navigation, chapters, heading.number);
  assert.equal(result.matches.length, 1);
  assert.equal(result.matches[0].href, '#/button/button.variable.set');
  assert.equal(result.visible.join(','), 'button');
  const firstChapter = findArticles(navigation, chapters, '1');
  assert.ok(firstChapter.visible.includes('concept'));
  assert.ok(!firstChapter.visible.includes('button'));
});

test('word search, subsection search and clearing search retain accessible targets', () => {
  const found = findArticles(navigation, chapters, 'Glättung');
  assert.ok(found.matches.some(item => item.href === '#/radio-button/radio.smoothing'));
  const nested = chapters.elements.headings.find(item => item.level === 3);
  assert.ok(findArticles(navigation, chapters, nested.number).matches.some(item => item.href.endsWith('/' + nested.anchor)));
  assert.equal(findArticles(navigation, chapters, '').visible.length, navigation.length);
  assert.equal(findArticles(navigation, chapters, '9999.1').matches.length, 0);
});

test('every exported editor topic resolves to an actual public heading', () => {
  assert.equal(Object.keys(help.elements).length, 20);
  for (const [topic, entry] of Object.entries(help.topics)) {
    const chapter = chapters[entry.chapter];
    assert.ok(chapter, topic);
    assert.ok(chapter.html.includes(`id="${entry.anchor}"`), topic);
    assert.match(entry.number, /^\d+(?:\.\d+)*$/);
  }
  for (const topic of Object.values(help.elements)) assert.ok(help.topics[topic]);
  assert.ok(help.topics['layout.repeater']);
});

test('generated navigation and existing internal chapter links share one catalog', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.equal((index.match(/class="documentation-meta"/g) || []).length, 1);
  assert.ok(index.includes(`<time datetime="${catalog.documentation_date}">`));
  assert.ok(index.includes(`ConsoleLite ${catalog.software_version}</span>`));
  for (const entry of navigation) {
    assert.ok(index.includes(`data-page="${entry.id}"><span class="nav-number">${entry.number}</span>`));
  }
  for (const chapter of Object.values(chapters)) {
    for (const match of chapter.html.matchAll(/href="#\/([^/"#]+)(?:\/([^"#]+))?"/g)) {
      assert.ok(navigation.some(entry => entry.id === match[1]), match[0]);
      if (match[2]) assert.ok(chapters[match[1]].html.includes(`id="${decodeURIComponent(match[2])}"`), match[0]);
    }
  }
});
