// Where the collapsible panels live: AI Risk & Truth Assessment, Ultra and the
// fork's other tabs on the left stack; Data Layers (first), Tools, Context,
// Sea Temperature and Scenes on the right rail. Upstream retired the CCTV,
// Street Level and Radio panels into Context (#1967): their tools, viewer and
// fold live there now. The LLM box is a stack member with the shared collapse
// button, not a free-standing box with its own show/hide.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readApplicationHtml } from '../testSupport/applicationHtml.mjs';

// The page as the browser shows it once the views are mounted (Vue views
// since the eleventh upstream merge).
const html = await readApplicationHtml();
const between = (start, end) => {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  assert.ok(from >= 0 && to > from, start + ' .. ' + end);
  return html.slice(from, to);
};
// Upstream's rail panels carry the kit's ui-panel class first.
const panelOrder = (section) => [...section.matchAll(/<(?:div|section) id="([a-z-]+-panel|pp-toggles)" class="(?:ui-panel )?panel-collapsible/g)].map((match) => match[1]);

test('left stack: AI Risk & Truth Assessment, Ultra, Social Media Analysis, Outbreak, AI World Training Sim, AI Distillation, Global Abundance Map; right rail: Data Layers first, then Tools, Context, Sea Temperature, Scenes', () => {
  const left = between('<div id="left-panel-stack"', '<aside id="right-context-rail"');
  assert.deepEqual(panelOrder(left), ['ask-panel', 'ultra-panel', 'social-panel', 'outbreak-panel', 'ai-world-panel', 'distill-panel', 'abundance-panel']);
  // The scene runtime chip follows the rail's own closing tag.
  const right = between('<aside id="right-context-rail"', '<div id="scene-runtime"');
  // Tools (upstream's Utilities) sits under Data Layers. Upstream's Station
  // and Live are sections inside Context (not rail members: the rail takes its
  // direct children only).
  assert.deepEqual(panelOrder(right), ['data-panel', 'utilities-panel', 'global-context-panel', 'station-panel', 'live-panel', 'sst-panel', 'scene-panel']);
  const context = between('id="global-context-panel"', 'id="sst-panel"');
  assert.ok(context.includes('id="station-panel"') && context.includes('id="live-panel"'), 'Station and Live sit inside Context');
  // The retired panels are gone from both rails.
  for (const id of ['cctv-panel', 'street-level-panel', 'weather-panel', 'news-panel', 'recent-imagery-panel']) {
    assert.ok(!html.includes(`id="${id}"`), id);
  }
  // Radio is the fold under Context's station list, never a rail panel.
  assert.match(html, /<details id="radio-panel" class="radio-fold/);
});

test('the LLM box collapses like the others and is titled AI Risk & Truth Assessment', () => {
  const ask = between('<div id="ask-panel"', '<div id="ultra-panel"');
  assert.match(ask, /class="panel-collapsible" data-panel-id="ask-panel"/);
  // The full name on the tab too (two lines), not a short form. Marked for
  // the fork locales (data-i18n-local*): Quebec French, English elsewhere.
  assert.match(ask, /<span class="panel-title" data-collapsed-title="AI RISK &amp; TRUTH ASSESSMENT"[^>]*>AI RISK &amp; TRUTH ASSESSMENT<\/span>/);
  assert.match(ask, /<button type="button" class="[^"]*\bpanel-collapse-btn"[^>]*data-collapse-target="ask-panel"/);
  assert.ok(!html.includes('id="ask-toggle"'), 'no private show/hide button');
});

test('the stack CSS orders the left members LLM, Ultra, Social Media Analysis, Outbreak, AI World Training Sim, AI Distillation, Global Abundance Map and knows the right members', () => {
  const scenes = readFileSync(new URL('../ui/styles/scenes.css', import.meta.url), 'utf8');
  assert.match(scenes, /#left-panel-stack > #ask-panel \{\s*order: 1;/);
  assert.match(scenes, /#left-panel-stack > #ultra-panel \{\s*order: 2;/);
  assert.match(scenes, /#left-panel-stack > #social-panel \{\s*order: 3;/);
  assert.match(scenes, /#left-panel-stack > #outbreak-panel \{\s*order: 4;/);
  assert.match(scenes, /#left-panel-stack > #ai-world-panel \{\s*order: 5;/);
  assert.match(scenes, /#left-panel-stack > #distill-panel \{\s*order: 6;/);
  assert.match(scenes, /#left-panel-stack > #abundance-panel \{\s*order: 7;/);
  assert.doesNotMatch(scenes, /#cctv-panel/);
  const layers = readFileSync(new URL('../ui/styles/layers.css', import.meta.url), 'utf8');
  assert.match(layers, /#right-context-rail > #data-panel \{\s*order: -1;/);
  assert.match(layers, /#right-context-rail > #utilities-panel \{\s*order: -1;/);
  // No rail rules for the retired panels.
  assert.doesNotMatch(layers, /#right-context-rail > #radio-panel/);
  assert.doesNotMatch(layers, /#right-context-rail > #cctv-panel/);
  for (const id of ['data-panel', 'sst-panel', 'scene-panel']) assert.ok(layers.includes('#right-context-rail > #' + id + ':not(.collapsed)'), id + ' allocated on the rail');
  assert.equal(layers.includes('#right-context-rail > #social-panel'), false);
});
