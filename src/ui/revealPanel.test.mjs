import assert from 'node:assert/strict';
import test from 'node:test';
import { StyleManager } from './applicationShell.js';

function reveal({ phone }) {
  const sheets = [];
  const scrolls = [];
  const panel = { scrollIntoView: (options) => scrolls.push(options) };
  const saved = globalThis.document;
  const savedMatchMedia = globalThis.matchMedia;
  globalThis.document = {
    getElementById: (id) => (id === 'global-context-panel' ? panel : null),
  };
  globalThis.matchMedia = (query) => ({
    matches: phone && query === '(max-width: 720px)',
  });
  try {
    StyleManager.prototype.revealPanel.call(
      { _mobileShell: { setSheet: (sheet) => sheets.push(sheet) } },
      'global-context-panel',
    );
  } finally {
    globalThis.document = saved;
    globalThis.matchMedia = savedMatchMedia;
  }
  return { sheets, scrolls };
}

test('revealing a panel opens its phone sheet and scrolls the panel into view', () => {
  const { sheets, scrolls } = reveal({ phone: true });
  assert.deepEqual(sheets, ['context']);
  assert.deepEqual(scrolls, [{ block: 'nearest' }]);
});

test('revealing a panel above 720px neither opens a sheet nor scrolls the rail', () => {
  assert.deepEqual(reveal({ phone: false }), { sheets: [], scrolls: [] });
});

// God's Eye View Canada keeps every open box open beside the others, so a
// revealed box that another overlaps comes to the front on any screen.
test('revealing a panel brings it to the front, above 720px and on a phone', () => {
  const saved = globalThis.document;
  const savedMatchMedia = globalThis.matchMedia;
  globalThis.document = { getElementById: () => null };
  try {
    for (const phone of [false, true]) {
      const raised = [];
      globalThis.matchMedia = (query) => ({
        matches: phone && query === '(max-width: 720px)',
      });
      StyleManager.prototype.revealPanel.call(
        {
          _mobileShell: { setSheet() {} },
          _panelChrome: { raiseOpenPanel: (id) => raised.push(id) },
        },
        'global-context-panel',
      );
      assert.deepEqual(
        raised,
        ['global-context-panel'],
        phone ? 'phone' : 'desktop',
      );
    }
  } finally {
    globalThis.document = saved;
    globalThis.matchMedia = savedMatchMedia;
  }
});
