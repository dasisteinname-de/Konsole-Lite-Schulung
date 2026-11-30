// Stabile Artikel-IDs bleiben von der sichtbaren Kapitelnummer getrennt.
// Bei einer neuen Überschrift den bisherigen Slug als Alias behalten.
const fs = require('node:fs');
const path = require('node:path');

const slug = text => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const plain = html => html.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
function displayTitle(text) {
  // Versionsstände sind Fachinhalt, keine zweite Artikelnummer. Eine nackte
  // dreiteilige Zahl bleibt deshalb erhalten; eine Ordinalfolge wie 1.2.3.
  // hat dagegen einen abschließenden Punkt vor dem eigentlichen Titel.
  if (/^\d+\.\d+\.\d+(?:[-+][a-z0-9.-]+)?(?=\s|:|$)/i.test(plain(text))) return text;
  // Auch die bisherigen BMK-/Navigationsüberschriften tragen eine alte Nummer
  // ohne Punkt. Nur die Anzeige kürzen; slug/alias entstehen weiter unten aus
  // dem vollständigen Originaltitel. 2D/3D und „Tag 1“ passen nicht auf dieses
  // Muster und bleiben ebenso wie datierte Bildbeschriftungen unverändert.
  return text.replace(/^\d+(?:\.\d+)*(?:\s*[.·])?\s+/, '');
}

function readCatalog(root) {
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'content/catalog.de.json'), 'utf8'));
  if (catalog.schema_version !== 1) throw new Error('Unbekannter Schulungskatalog');
  const ids = new Set();
  // Die Menüposition bestimmt die sichtbare Nummer. URLs verwenden stabile IDs.
  for (const [position, entry] of catalog.entries.entries()) {
    if (ids.has(entry.id)) throw new Error(`Doppeltes Kapitel: ${entry.id}`);
    ids.add(entry.id);
    entry.number = String(position);
  }
  return catalog;
}

function numberHeadings(html, entry) {
  const headings = [];
  const used = new Map();
  const seen = new Set();
  const linkedIds = new Set([`chapter.${entry.id}`]);
  const counts = [0, 0, 0];
  const sections = new Map(entry.sections.map(section => [section.source, section]));
  if (sections.size !== entry.sections.length) throw new Error(`Doppelter Überschriftenanker: ${entry.file}`);
  html = html.replace(/<h1>(.*?)<\/h1>/g, (_, text) =>
    `<h1 id="chapter.${entry.id}"><span class="article-number">${entry.number}</span> ${displayTitle(text)}</h1>`);
  html = html.replace(/<h([234])>(.*?)<\/h\1>/g, (all, levelText, text, offset) => {
    const level = Number(levelText);
    const title = plain(text);
    const base = slug(title);
    const occurrence = (used.get(base) || 0) + 1;
    used.set(base, occurrence);
    const alias = base + (occurrence === 1 ? '' : '-' + occurrence);
    const section = sections.get(alias);
    if (!section) throw new Error(`Artikel-ID fehlt: ${entry.file} / ${alias}`);
    const anchor = section.id;
    const aliases = [...new Set([alias, ...(section.aliases || [])])].filter(value => value !== anchor);
    for (const target of [anchor, ...aliases]) {
      if (linkedIds.has(target)) throw new Error(`Doppeltes Linkziel: ${entry.file} / ${target}`);
      linkedIds.add(target);
    }
    seen.add(anchor);
    const depth = level - 2;
    counts[depth]++;
    counts.fill(0, depth + 1);
    if (counts.slice(0, depth).some(count => count === 0)) {
      throw new Error(`Überschriftenebene übersprungen: ${entry.file} / ${alias}`);
    }
    const number = [entry.number, ...counts.slice(0, depth + 1)].join('.');
    const body = html.slice(offset + all.length).split(/<h[234]>/, 1)[0];
    const heading = { text: displayTitle(title), search: plain(text + ' ' + body), anchor, alias, number, level };
    headings.push(heading);
    const oldAnchors = aliases.map(value => `<span id="${value}" class="article-alias" aria-hidden="true"></span>`).join('');
    return `${oldAnchors}<h${level} id="${anchor}"><span class="article-number">${number}</span> ${displayTitle(text)}</h${level}>`;
  });
  if (seen.size !== sections.size) throw new Error(`Nicht mehr vorhandene Überschrift in ${entry.file}`);
  return { html, headings };
}

function helpMap(catalog, data, sourceHash) {
  const topics = {};
  for (const entry of catalog.entries) {
    if (!entry.file) continue;
    const add = (id, title, number, anchor) => {
      if (topics[id]) throw new Error(`Doppeltes Hilfeziel: ${id}`);
      topics[id] = { chapter: entry.id, anchor, number, title };
    };
    add(`chapter.${entry.id}`, entry.title, entry.number, `chapter.${entry.id}`);
    for (const heading of data[entry.id].headings) {
      add(heading.anchor, heading.text, heading.number, heading.anchor);
    }
  }
  const elements = {
    text: 'element.text', button: 'chapter.button', edit: 'element.edit', progress: 'element.progress',
    slider: 'element.slider', checkbox: 'element.checkbox', radiobutton: 'chapter.radio-button',
    shape2d: 'element.shape2d', shape3d: 'element.shape3d', image: 'element.image', structure: 'element.structure',
    table: 'element.table', list: 'element.list', imagelist: 'element.imagelist', textlist: 'element.textlist',
    recipe: 'chapter.recipes', bmkled: 'chapter.bmk', sequence: 'element.sequence',
    sequenceviewer: 'element.sequenceviewer', trend: 'chapter.trend-1500'
  };
  for (const topic of Object.values(elements)) {
    if (!topics[topic]) throw new Error(`Element-Hilfeziel fehlt: ${topic}`);
  }
  return { schema_version: 1, language: 'de', software_version: catalog.software_version,
    base_url: catalog.base_url, source_sha256: sourceHash, elements, topics };
}

module.exports = { readCatalog, numberHeadings, helpMap, slug };
