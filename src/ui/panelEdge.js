import { ref } from 'vue';

// Panels can slide over their rail to the screen edge, one setting per side:
// the left column moves onto the left rail, the right column onto the right
// rail. Each panel header has the switch (UiPanelEdge); the choice is kept
// for the next visit and shows as a body class the stylesheet reads.
const KEY = 'gev.panelEdge';
function read() {
  try {
    const saved = JSON.parse(globalThis.localStorage?.getItem(KEY) || '{}');
    return { left: saved.left === true, right: saved.right === true };
  } catch {
    return { left: false, right: false };
  }
}

export const panelEdge = ref(read());

/**
 * Whether there is a rail for the panels to slide over. God's Eye View Canada
 * keeps upstream's icon rail off (PANEL_ICON_RAIL in applicationShell.js), and
 * there the switch moved only the boxes no other rule pinned (Visual and
 * Context went 48 px right, out of line with the column, over the boxes
 * beside them): without a rail the switch is not shown and a choice stored
 * earlier moves nothing. The choice itself stays stored.
 */
export const panelEdgeAvailable = ref(true);

function apply() {
  const body = globalThis.document?.body;
  if (!body) return;
  const available = panelEdgeAvailable.value;
  body.classList.toggle('panels-edge-left', available && panelEdge.value.left);
  body.classList.toggle(
    'panels-edge-right',
    available && panelEdge.value.right,
  );
}
apply();

/** Offer the switch, or take it away with every effect it has. */
export function setPanelEdgeAvailable(available) {
  panelEdgeAvailable.value = Boolean(available);
  apply();
}

/** Which side a panel element sits on, from the column it is in. */
export function panelSide(element) {
  return element?.closest?.('#right-context-rail, #cockpit-utility-controls')
    ? 'right'
    : 'left';
}

export function togglePanelEdge(side) {
  panelEdge.value = { ...panelEdge.value, [side]: !panelEdge.value[side] };
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(panelEdge.value));
  } catch {
    // Without storage the choice lasts for this visit.
  }
  apply();
}
