// Öffentliche Unterrichtsabdeckung prüfen, ohne private Softwarequellen.
// Das ist eine Struktur-/Vollständigkeitsprüfung der Anleitung, kein Nachweis
// einer ausgeführten Qt-, PLC- oder Maschinenfunktion.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const root = path.resolve(__dirname, '../..');
const read = file => fs.readFileSync(path.join(root, 'content', file + '.de.md'), 'utf8');
const basic = read('Elemente');
const trend = read('Trend-1500');
const sequence = read('Fortgeschrittene-Anzeigen');
const common = basic.slice(basic.indexOf('## Gemeinsame Eigenschaften und Prüfungen'));
const sequenceIntro = sequence.split('\n## ')[0];
const observation = section(sequence, 'Aktuelle Daten und letzten Stand unterscheiden');

function section(text, title) {
  const marker = '\n## ' + title + '\n';
  const start = text.indexOf(marker);
  assert.ok(start >= 0, 'Unterrichtsabschnitt fehlt: ' + title);
  const end = text.indexOf('\n## ', start + marker.length);
  return text.slice(start, end < 0 ? text.length : end);
}

// Fachfelder des abgeglichenen öffentlichen 1.54-Vertrags. Gemeinsame Felder
// stehen einmal zentral; neue Fachfelder benötigen hier ebenfalls einen Beleg.
const elements = [
  ['text', 'Text und Wert', 'displayDecimals decimalSeparator showTrailingZeros fontColor fontSize textHorizontal textVertical'],
  ['image', 'Bild', 'source'],
  ['bmkled', 'BMK LED', 'description activeValue activeColor lineColor targetX targetY factor decimalShift offset displayDecimals decimalSeparator showTrailingZeros'],
  ['button', 'Button', 'actionType interactionMode actionValue variableOperation targetMode targetModuleId targetPageId group pulseDuration repeatDelay repeatInterval longPressDuration confirmText messageTags messageSeverity successMessage errorMessage hoverColor pressedColor iconHorizontal iconVertical'],
  ['edit', 'Edit Feld', 'valueType writeBack required inputMode rangeCheckEnabled regularExpression minimumLength maximumLength trimInput caseMode outOfRangeMode validationMessage highlightColor highlightTextColor factor decimalShift offset displayDecimals inputDecimals decimalSeparator roundingMode showTrailingZeros minimum maximum step'],
  ['progress', 'Progress Bar', 'minimum maximum activeColor fillColor borderColor borderWidth radius'],
  ['slider', 'Slider', 'valueType writeBack required minimum maximum step continuousWrite writeIntervalMs'],
  ['checkbox', 'Checkbox', 'valueType writeBack checkedValue uncheckedValue writeUnchecked required'],
  ['radiobutton', 'RadioButton', 'valueType writeBack required group activeColor radioRangeEnabled radioRangeFrom radioRangeTo radioBlinkEnabled radioBlinkHz displaySmoothingMs displaySmoothingEnabled radioIndicatorOpacity radioRangeVisible radioRangeEnabledBinding radioRangeFromBinding radioRangeToBinding'],
  ['shape2d', '2D Fläche', 'fillColor borderColor fontColor fontSize radius borderWidth borderStyle textHorizontal textVertical'],
  ['shape3d', '3D Szene', 'source rotation'],
  ['list', 'Index Liste', 'entries selectionMode indexBase searchEnabled showIndex'],
  ['table', 'Tabelle', 'model columns modelBinding tableFile explorerEnabled historyEnabled favoritesEnabled sortEnabled multiSort filterEnabled columnResize columnReorder columnHide freezeColumns maxVisibleRows inlineEdit showHeader showFooter horizontalScroll verticalScroll firstColumnWeight headerHeight rowHeight'],
  ['structure', 'Struktur als Baum (1.52.1)', 'model modelBinding tableFile structureIndent structureInitialDepth structureLines fontSize fontFamily'],
  ['imagelist', 'ImageList', 'entries borderColor radius'],
  ['textlist', 'TextList', 'entries borderColor fontColor fontSize radius textHorizontal textVertical'],
  ['recipe', 'Rezeptur Ansicht', 'recipeDefinition recipeOptions'],
];

test('all 17 basic types have authored prerequisites, direction, LOCAL steps, outcomes, errors and persistence', () => {
  for (const [kind, title] of elements) {
    const body = section(basic, title);
    assert.match(body, /\*\*Voraussetzung:\*\*/, kind);
    assert.match(body, /\*\*Zweck und Datenrichtung:\*\*/, kind);
    assert.match(body, /\*\*LOCAL nachbauen:\*\*/, kind);
    assert.match(body, /^\d+\. /m, kind + ': konkrete Arbeitsschritte');
    assert.match(body, /\*\*Erwartetes Ergebnis:\*\*/, kind + ': beobachtbares Ergebnis');
    assert.match(body, /Fehler|abgewiesen|ungültig|fehlt|gesperrt/i, kind + ': Fehlerfall');
    assert.match(body, /Grenze|kein|nur|begrenzt/i, kind + ': Grenzen');
    assert.match(body, /Speichern/i, kind + ': speichern');
    assert.match(body, /[Ww]ieder[ -]?öffnen|erneut öffnen/, kind + ': erneut öffnen');
  }
});

test('common controls and every basic type field have a public explanation', () => {
  const fields = ('id type text TextDB_ID x y z width height function trigger triggerMode plcVariable value '
    + 'accessVisibleProfile accessOperateProfile visible enabled visibleBinding enabledBinding '
    + 'fontFamily fontSize fontBold fontItalic borderWidth borderStyle radius '
    + 'fillColor borderColor fontColor highlightColor highlightTextColor '
    + 'textSwitchList textSwitchIndexBinding '
    + 'fillColorSwitchList fillColorSwitchIndexBinding borderColorSwitchList borderColorSwitchIndexBinding '
    + 'fontColorSwitchList fontColorSwitchIndexBinding highlightColorSwitchList highlightColorSwitchIndexBinding '
    + 'highlightTextColorSwitchList highlightTextColorSwitchIndexBinding').split(' ');
  for (const field of fields) assert.ok(common.includes('`' + field + '`'), 'Gemeinsame Erklärung fehlt: ' + field);
  const buttonDetail = read('Button');
  for (const [kind, title, names] of elements) {
    const publicText = section(basic, title) + '\n' + common + (kind === 'button' ? '\n' + buttonDetail : '');
    for (const field of names.split(' ')) assert.ok(publicText.includes(field), kind + ': Fachfeld fehlt: ' + field);
  }
});

test('Trend and both passive sequence types complete the actual twenty-type inventory', () => {
  assert.match(trend, /\*\*Lesen und Schreiben:\*\*/);
  assert.match(trend, /\*\*Vorbereiten:\*\*/);
  assert.match(trend, /^\d+\. /m);
  assert.match(trend, /LOCAL/);
  assert.match(trend, /Gültigkeit und Fehler/);
  assert.match(trend, /Speichern/);
  assert.match(trend, /Wiederöffnen/);
  for (const title of ['Sequence: eine feste Kette anzeigen', 'Sequence Viewer: den Ablauf auswählen']) {
    const body = section(sequence, title);
    assert.match(sequenceIntro, /Voraussetzungen/);
    assert.match(sequenceIntro, /lesen/);
    assert.match(sequenceIntro, /schreiben keine PLC-Ausgänge/);
    assert.match(body, /^\d+\. /m);
    assert.match(body, /LOCAL|Kurskopie|Kurskette/);
    assert.match(body, /muss|darf|bleibt|Erwart/i);
    assert.match(body + observation, /Fehler|fehlen|unbekannt|ungültig/i);
    assert.match(body, /Speichern/);
    assert.match(body, /[Ww]ieder[ -]?öffnen/);
    for (const label of ['Kompaktansicht', 'Schritte im Ausschnitt', 'Gesamtübersicht', 'Aktivem Schritt folgen']) {
      assert.ok(sequence.includes(label), title + ': Eigenschaft fehlt: ' + label);
    }
  }
  const help = JSON.parse(fs.readFileSync(path.join(root, 'training-help.de.json'), 'utf8'));
  const actualTypes = [...elements.map(([kind]) => kind), 'trend', 'sequence', 'sequenceviewer'].sort();
  assert.equal(actualTypes.length, 20);
  assert.deepEqual(Object.keys(help.elements).sort(), actualTypes);
});

test('JSON data exercises remain copyable', () => {
  const examples = [...basic.matchAll(/```json\n([\s\S]*?)\n\s*```/g)];
  assert.ok(examples.length >= 5);
  for (const [, text] of examples) assert.doesNotThrow(() => JSON.parse(text));
});
