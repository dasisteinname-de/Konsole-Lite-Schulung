const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { readCatalog, numberHeadings } = require('../course-catalog.cjs');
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
  assert.equal(Object.keys(chapters).length, 29);
  assert.equal(navigation.length, catalog.entries.length);
});

test('a renamed and renumbered article keeps its semantic link', () => {
  const entry = { id: 'test', file: 'test.md', number: '9',
    sections: [{ source: 'neuer-titel', id: 'element.text' }] };
  const result = numberHeadings('<h1>Test</h1><h2>Neuer Titel</h2>', entry);
  assert.equal(result.headings[0].anchor, 'element.text');
  assert.equal(result.headings[0].number, '9.1');
  assert.match(result.html, /id="neuer-titel"/);
  assert.throws(() => numberHeadings('<h1>Test</h1><h2>Unregistriert</h2>', entry), /Artikel-ID fehlt/);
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
