// Rebuild the public chapters from this repository's own Markdown files.
// This tool needs no private software repository and copies no machine sources.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const { readCatalog, numberHeadings, helpMap } = require('./course-catalog.cjs');
const catalog = readCatalog(root);
const chapters = catalog.entries.filter(entry => entry.file);
async function build() {
  const { marked } = await import('marked');
  const data = {};
  const sources = crypto.createHash('sha256');
  sources.update(fs.readFileSync(path.join(root, 'content/catalog.de.json'), 'utf8').replace(/\r\n/g, '\n'));
  for (const entry of chapters) {
    const { id, title, file, number, group } = entry;
    const md = fs.readFileSync(path.join(root, 'content', file), 'utf8');
    sources.update(md.replace(/\r\n/g, '\n'));
    const numbered = numberHeadings(marked.parse(md, { gfm: true }), entry);
    const headings = numbered.headings;
    const html = numbered.html.replace(/<img src="images\/([^"]+)" alt="([^"]*)">/g, (_, name, alt) => {
      const digest=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'assets/images',name))).digest('hex').slice(0,12);
      return `<figure><img src="assets/images/${name}?v=${digest}" alt="${alt}" loading="lazy" tabindex="0"><figcaption>${alt}</figcaption></figure>`;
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
  const date = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(catalog.documentation_date));
  const status = `<span>Stand <time datetime="${catalog.documentation_date}">${date}</time></span><span>ConsoleLite ${escape(catalog.software_version)}</span>`;
  index = index.replace(/(<p class="documentation-meta">)[\s\S]*?(<\/p>)/, '$1' + status + '$2');
  let previousGroup = '';
  const navigation = catalog.entries.map(entry => {
    const group = entry.group !== previousGroup && entry.id !== 'start'
      ? `<p class="nav-group">${escape(entry.group)}</p>` : '';
    previousGroup = entry.group;
    return `${group}<a href="#/${entry.id}" data-page="${entry.id}"><span class="nav-number">${entry.number}</span>${escape(entry.title)}</a>`;
  }).join('\n      ');
  index = index.replace(/(<nav id="course-nav">)[\s\S]*?(<\/nav>)/, `$1\n      ${navigation}\n    $2`);
  for (const name of ['styles.css', 'console-lab.css', 'overview.css', 'navigation-discussion.css', 'overview.js', 'content.js', 'console-lab.js', 'concept-lab.js', 'course-navigation.js', 'navigation-discussion.js', 'app.js']) {
    const digest = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, name))).digest('hex').slice(0, 12);
    const pattern = new RegExp(`((?:src|href)=")${name.replace(/\./g, '\\.')}\\??[^"\\s]*(")`, 'g');
    index = index.replace(pattern, `$1${name}?v=${digest}$2`);
  }
  fs.writeFileSync(indexPath, index);
  console.log(`Generated ${Object.keys(data).length} chapters.`);
}
build().catch(error => { console.error(error.message); process.exitCode = 1; });
