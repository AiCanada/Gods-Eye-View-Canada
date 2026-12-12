// God's Eye View Canada keeps upstream's icon rail off (PANEL_ICON_RAIL in
// src/ui/applicationShell.js): a panel header's edge switch has no rail to
// slide the panels over. There it moved only the boxes no other rule pinned
// (Visual and Context went 48 px right, out of line with the column). Without
// a rail the switch is not drawn and a choice stored earlier shifts nothing;
// the choice itself stays stored.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { installVueDom } from '../../testSupport/vueDom.mjs';

let mount;
let nextTick;
let edge;
let UiPanelEdge;
let uninstall;
before(async () => {
  uninstall = installVueDom();
  // The owner's stored choice: panels over the right rail.
  localStorage.setItem(
    'gev.panelEdge',
    JSON.stringify({ left: false, right: true }),
  );
  ({ mount } = await import('@vue/test-utils'));
  ({ nextTick } = await import('vue'));
  edge = await import('../panelEdge.js');
  UiPanelEdge = (await import('./UiPanelEdge.vue')).default;
});
after(() => uninstall());

const bodyHas = (name) => document.body.classList.contains(name);

test('a stored edge choice shifts panels only while there is a rail', () => {
  edge.setPanelEdgeAvailable(true);
  assert.equal(bodyHas('panels-edge-right'), true, 'upstream, with its rail');
  edge.setPanelEdgeAvailable(false);
  assert.equal(bodyHas('panels-edge-right'), false);
  assert.equal(bodyHas('panels-edge-left'), false);
  assert.deepEqual(
    JSON.parse(localStorage.getItem('gev.panelEdge')),
    { left: false, right: true },
    'the choice stays stored',
  );
  edge.setPanelEdgeAvailable(true);
  assert.equal(bodyHas('panels-edge-right'), true);
});

test('without a rail a panel header draws no edge switch', async () => {
  edge.setPanelEdgeAvailable(true);
  const wrapper = mount(UiPanelEdge, { attachTo: document.body });
  assert.equal(wrapper.find('.ui-panel-edge').exists(), true);
  edge.setPanelEdgeAvailable(false);
  await nextTick();
  assert.equal(wrapper.find('.ui-panel-edge').exists(), false);
  wrapper.unmount();
});

test("the fork's shell has no icon rail, so it takes the switch away", async () => {
  edge.setPanelEdgeAvailable(true);
  const { PANEL_ICON_RAIL } = await import('../applicationShell.js');
  assert.equal(PANEL_ICON_RAIL, false);
  assert.equal(edge.panelEdgeAvailable.value, false);
  assert.equal(bodyHas('panels-edge-right'), false);
});
