'use strict';
// Dieselbe Artikelsuche wird im Browser und im lokalen Prüflauf verwendet.
(function (root) {
  function findArticles(navigation, chapters, query) {
    const term = query.trim().toLocaleLowerCase('de');
    const numeric = /^\d+(?:\.\d+)*\.?$/.test(term);
    const prefix = term.replace(/\.$/, '');
    const matches = [];
    const visible = [];
    const numberMatches = number => number === prefix || number.startsWith(prefix + '.');
    for (const entry of navigation) {
      const chapterMatches = numeric ? numberMatches(entry.number)
        : `${entry.title} ${chapters[entry.id]?.search || ''}`.toLocaleLowerCase('de').includes(term);
      if (term && chapterMatches) matches.push({ label: `${entry.number} ${entry.title}`, href: `#/${entry.id}` });
      let articleMatches = false;
      for (const heading of chapters[entry.id]?.headings || []) {
        const found = numeric ? numberMatches(heading.number)
          : (heading.search || heading.text).toLocaleLowerCase('de').includes(term);
        if (term && found) {
          articleMatches = true;
          matches.push({ label: `${heading.number} ${heading.text}`, href: `#/${entry.id}/${heading.anchor}` });
        }
      }
      if (!term || chapterMatches || articleMatches) visible.push(entry.id);
    }
    return { matches, visible };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { findArticles };
  else root.courseNavigation = { findArticles };
})(typeof window === 'undefined' ? globalThis : window);
