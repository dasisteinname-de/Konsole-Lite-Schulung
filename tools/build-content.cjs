// Rebuild the public chapters from this repository's own Markdown files.
// This tool needs no private software repository and copies no machine sources.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const { readCatalog, numberHeadings, helpMap } = require('./course-catalog.cjs');
const catalog = readCatalog(root);
const chapters = catalog.entries.filter(entry => entry.file);
// Diese Bilder stammen aus einer isolierten Qt-LOCAL-Kopie des aktuellen
// Editors. Die beiden Laufzeitbilder daneben bleiben Anwenderaufnahmen.
const localEditorImages = new Set(['kanaele', 'puffer', 'zonen', 'sollwert'].map(
  name => `trend-vakuum-parameter-detail-${name}-local-1500.png`));
// Neue Anwenderaufnahmen behalten ihren eigenen Stand, auch wenn sie eine
// ältere Grundübung illustrieren. Historische Schrittbilder bleiben datiert.
const suppliedEditorImages = new Set([
  'overview/qml-layout-anwender-1510.png',
  'overview/config-anwender-1510.png',
  'overview/app-pool-anwender-1510.png'
]);
const suppliedManagerImages = new Set([
  'manager/project-folder-choice-1525.png',
  'manager/interface-project-loaded-1525.png'
]);
async function build() {
  const { marked } = await import('marked');
  const data = {};
  const sources = crypto.createHash('sha256');
  sources.update(fs.readFileSync(path.join(root, 'content/catalog.de.json'), 'utf8').replace(/\r\n/g, '\n'));
  for (const entry of chapters) {
    const { id, title, file, imageVersion, imageOrigin = 'LOCAL-Kurskopie', number, group } = entry;
    const md = fs.readFileSync(path.join(root, 'content', file), 'utf8');
    sources.update(md.replace(/\r\n/g, '\n'));
    const numbered = numberHeadings(marked.parse(md, { gfm: true }), entry);
    const headings = numbered.headings;
    let html = numbered.html.replace(/<img src="images\/([^"]+)" alt="([^"]*)">/g, (_, name, alt) => {
      let version = suppliedManagerImages.has(name) ? '1.52.5' : name === 'radio-range-1524.png' ? '1.52.4' : ['structure-tree-1523.png','progress-1523.png','slider-1523.png'].includes(name) ? '1.52.3' : name === 'structure-tree-1521.png' ? '1.52.1' : suppliedEditorImages.has(name) ? '1.51.0' : imageVersion;
      if (name === 'app-pool-publish-form-local-1527.png') version = '1.52.7';
      if (!version) throw new Error(`Bildstand für ${file} fehlt`);
      const digest=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'assets/images',name))).digest('hex').slice(0,12);
      let origin = suppliedManagerImages.has(name) || suppliedEditorImages.has(name) ? 'Anwenderaufnahme' : name === 'app-pool-publish-form-local-1527.png' || localEditorImages.has(name) ? 'LOCAL-Editoraufnahme' : imageOrigin;
      if (name === 'manager/manager-overview-local-1540.png') {
        version = '1.54.0';
        origin = 'LOCAL-Dokumentationsaufnahme · Quellenstand';
      }
      return `<figure><img src="assets/images/${name}?v=${digest}" alt="${alt} · ${origin} ${version}" loading="lazy" tabindex="0"><figcaption>${alt} · ${origin} ${version} · Anklicken zum Vergrößern</figcaption></figure>`;
    });
    data[id] = { title, number, group, html, headings, search: md.replace(/!\[[^\]]*\]\([^)]*\)/g, '') };
  }
  fs.writeFileSync(path.join(root, 'content.js'), `/* Compiled from the selected public course Markdown. */\nwindow.COURSE = ${JSON.stringify(data)};\nwindow.COURSE_NAV = ${JSON.stringify(catalog.entries.map(({id,title,number,group}) => ({id,title,number,group})))};\n`);
  const help = helpMap(catalog, data, sources.digest('hex'));
  const helpJson = JSON.stringify(help, null, 2) + '\n';
  fs.writeFileSync(path.join(root, 'training-help.de.json'), helpJson);
  const exportArgument = process.argv.find(arg => arg.startsWith('--export-editor='));
  if (exportArgument) {
    const destination = path.resolve(exportArgument.slice('--export-editor='.length));
    if (!fs.statSync(destination).isDirectory()) throw new Error('Editor-Hilfeordner fehlt');
    fs.writeFileSync(path.join(destination, 'training-help.de.json'), helpJson);
  }
  // Changed assets get changed URLs, so an open browser cannot silently keep
  // the old router while displaying a new navigation menu after deployment.
  const indexPath = path.join(root, 'index.html');
  let index = fs.readFileSync(indexPath, 'utf8');
  // Menü, Nummern und Lesereihenfolge stammen aus demselben Katalog.
  const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  let previousGroup = '';
  const navigation = catalog.entries.map(entry => {
    const group = entry.group !== previousGroup && entry.id !== 'start'
      ? `<p class="nav-group">${escape(entry.group)}</p>` : '';
    previousGroup = entry.group;
    return `${group}<a href="#/${entry.id}" data-page="${entry.id}"><span class="nav-number">${entry.number}</span>${escape(entry.title)}</a>`;
  }).join('\n      ');
  index = index.replace(/(<nav id="course-nav">)[\s\S]*?(<\/nav>)/, `$1\n      ${navigation}\n    $2`);
  for (const name of ['styles.css', 'console-lab.css', 'overview.css', 'overview.js', 'content.js', 'console-lab.js', 'concept-lab.js', 'course-navigation.js', 'app.js']) {
    const digest = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, name))).digest('hex').slice(0, 12);
    const pattern = new RegExp(`((?:src|href)=")${name.replace(/\./g, '\\.')}\\??[^"\\s]*(")`, 'g');
    index = index.replace(pattern, `$1${name}?v=${digest}$2`);
  }
  fs.writeFileSync(indexPath, index);
  console.log(`Generated ${Object.keys(data).length} chapters.`);
}
build().catch(error => { console.error(error.message); process.exitCode = 1; });
