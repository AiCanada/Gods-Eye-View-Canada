import {
  PANEL_OVERLAP_CASCADE_PX,
  PANEL_OVERLAP_VIEWPORT_INSET,
  allocateOverlappingPanelHeights,
  allocatePanelStackHeights,
  resolveOverlapCascadeOrder,
} from '../panelStackLayout.js';
import {
  capturePanelScroll,
  isAttributionObstacle,
  readPanelStackingRank,
  resolveHudRailLayout,
  restorePanelScroll,
  preferredFirst,
  visibleObstacles,
} from './panelRailGeometry.js';

import { settleSideAccordion } from './panelAccordion.js';

const settledContextHeights = new WeakMap();

/**
 * Where the left rail's top will settle, not where it is mid-transition:
 * nothing re-runs this pass when the `top` animation ends (ResizeObserver
 * ignores moves). Returns NaN when there is no left rail.
 */
function settledLeftRailTop(leftStack, viewportHeight, getComputedStyle) {
  const top = leftStack?.getBoundingClientRect().top;
  if (!Number.isFinite(top)) return NaN;
  const transition = leftStack
    .getAnimations?.()
    .find((animation) => animation.transitionProperty === 'top');
  if (!transition) return top;
  const keyframes = transition.effect?.getKeyframes?.() || [];
  const targetTop = parseFloat(keyframes.at(-1)?.top);
  const currentTop = parseFloat(getComputedStyle(leftStack).top);
  // The rect and the computed `top` move together; keep any offset between them.
  if (Number.isFinite(targetTop) && Number.isFinite(currentTop))
    return top + targetTop - currentTop;
  const targetPct = parseFloat(leftStack.dataset?.safeTopPct);
  return Number.isFinite(targetPct) ? (targetPct * viewportHeight) / 100 : top;
}

/**
 * An element's CSS `top` in pixels where it will settle: the end of a running
 * `top` transition, else its computed value. NaN when it cannot be read.
 */
function settledCssTop(element, getComputedStyle) {
  if (!element) return NaN;
  const transition = element
    .getAnimations?.()
    .find((animation) => animation.transitionProperty === 'top');
  const target = parseFloat(transition?.effect?.getKeyframes?.().at(-1)?.top);
  if (Number.isFinite(target)) return target;
  return parseFloat(getComputedStyle(element).top);
}

/**
 * Measure and place the right panel rail for one synchronous layout pass.
 * The caller owns scheduling, obstacle selection, disclosure preferences and
 * persistence. Auto-collapse is presentation only and reports through callbacks.
 * @param {object} options Live DOM and caller policy.
 * @param {HTMLElement} options.stack Rail element.
 * @param {Iterable<HTMLElement>} options.obstacles Caller-selected obstacle nodes.
 * @param {Window} options.windowRef Viewport and style reader.
 * @param {{visible: boolean, variant: string}} options.hud Current HUD presentation.
 * @param {string} options.preferredPanelId Most recently opened panel.
 * @param {Function} options.onCollapse Present a panel's collapse:
 *   `(panel, {collapsed, auto})`.
 * @param {Function} options.onRetry Request another pass after automatic collapse.
 * @param {Function} [options.getComputedStyle] Optional DOM style reader override.
 * @param {HTMLElement} options.leftStack Rail supplying the shared top baseline.
 * @param {HTMLElement} options.displayPanel Panel whose allocation owns its scroll.
 * @param {Function} options.readDisplayScrollTop Read the caller's scroll restoration value.
 * @param {Document} [options.documentRef] Document supplying current keyboard focus.
 */
export function layoutRightPanelRail({
  stack,
  obstacles,
  windowRef,
  hud,
  preferredPanelId,
  onCollapse,
  onRetry,
  leftStack,
  displayPanel,
  readDisplayScrollTop,
  documentRef = stack?.ownerDocument,
  getComputedStyle = (element) => windowRef.getComputedStyle(element),
}) {
  if (!stack) return;

  // A floating (lifted-out) panel is not laid out by the rail. Neither is one
  // that other CSS hides, such as an event view. Exclusive presentation hides
  // collapsed panels itself; those stay in the rail so they can be restored.
  const hiddenByRail = (panel) =>
    stack.classList.contains('layout-exclusive') &&
    panel.classList.contains('collapsed');
  const panels = [...stack.children].filter(
    (panel) =>
      panel.matches('[data-panel-id]:not(.panel-floating)') &&
      !panel.hidden &&
      (hiddenByRail(panel) || getComputedStyle(panel).display !== 'none'),
  );
  if (!hud.visible || hud.variant !== 'tactical') {
    for (const panel of panels.filter((item) =>
      item.classList.contains('layout-auto-collapsed'),
    )) {
      onCollapse(panel, { collapsed: false, auto: null });
    }
  }
  // Cyber's side tabs behave as Tactical's (owner ruling, 2026-10-06): no
  // one-box accordion. A box an older version collapsed for it opens again.
  for (const panel of panels) {
    if (!panel.classList.contains('cyber-accordion-collapsed')) continue;
    panel.classList.remove('cyber-accordion-collapsed');
    onCollapse(panel, { collapsed: false, auto: null });
  }
  const isMobile = windowRef.matchMedia('(max-width: 720px)').matches;
  // Upstream's one-panel-per-side accordion (#1499) is not applied either: it
  // only gives back what an earlier version folded.
  settleSideAccordion({
    panels,
    enabled: false,
    preferredPanelId,
    documentRef,
    onCollapse,
  });
  // The collapsed tabs stay in reach while a box is open, on every HUD layout
  // (owner ruling 2026-09-27), so a second and third box can open beside it;
  // phones present the rail as tab sheets (mobileShell.js) that choose what
  // shows. Collapsed siblings are never hidden.
  const exclusive = false;
  stack.classList.toggle('layout-exclusive', exclusive);
  for (const panel of panels) {
    if (exclusive && panel.classList.contains('collapsed'))
      panel.setAttribute('aria-hidden', 'true');
    else panel.removeAttribute('aria-hidden');
  }

  if (isMobile) {
    // Only on a change: a class write lays the rail out again
    // (see leftPanelRail.js).
    stack.classList.toggle('layout-focus', false);
    stack.classList.toggle('layout-overlap', false);
    stack.style.removeProperty('--right-stack-safe-top');
    stack.style.removeProperty('--right-stack-max-height');
    for (const panel of panels) {
      panel.style.removeProperty('--right-panel-allocated-height');
      panel.style.removeProperty('--panel-overlap-top');
    }
    stack.dataset.layoutMode = 'mobile';
    return;
  }

  const viewportHeight = Math.max(1, windowRef.innerHeight);
  const safeGap = Math.max(8, viewportHeight * 0.012);
  const stackRect = stack.getBoundingClientRect();
  const leftStackTop = settledLeftRailTop(
    leftStack,
    viewportHeight,
    getComputedStyle,
  );
  // Align with the left rail's buttons, which hold still while its stack moves:
  // the rail's own settled `top` inside the stack, so every left layout is
  // followed (a layout may pin the rail to the stack's top whatever the
  // offset says). The stack's offset is the fallback when there is no rail.
  const leftRailInset = settledCssTop(
    leftStack?.querySelector?.('.gev-panel-rail') ?? null,
    getComputedStyle,
  );
  // A rail that sits lower in its stack has only made room above itself for
  // the open panel's own icon, which stays at the stack's top: the column's
  // top has not moved, so that inset is not followed.
  const leftRailOffset = Number.isFinite(leftRailInset)
    ? Math.min(0, leftRailInset)
    : parseFloat(leftStack?.style.getPropertyValue('--panel-rail-offset')) || 0;
  const alignedTop = Number.isFinite(leftStackTop)
    ? leftStackTop + leftRailOffset
    : viewportHeight * 0.26;
  const obstacleRects = [];
  const attributionRects = [];
  for (const { element: obstacle, rect } of visibleObstacles(
    obstacles,
    stack,
    getComputedStyle,
  )) {
    obstacleRects.push(rect);
    if (isAttributionObstacle(obstacle)) attributionRects.push(rect);
  }

  // Auto-collapsed headers contribute the same need even when exclusive
  // presentation hides them. Manually collapsed launchers keep their policy.
  const measuredPanels = panels.filter(
    (panel) =>
      !exclusive ||
      !panel.classList.contains('collapsed') ||
      panel.classList.contains('layout-auto-collapsed'),
  );
  const visiblePanels = panels.filter(
    (panel) => !exclusive || !panel.classList.contains('collapsed'),
  );
  const displayScrollTop = readDisplayScrollTop();
  // The same care Display has always had, for every box on the rail: with
  // its allocated height gone a box stops overflowing, so the browser puts
  // its scroller back to the top and no later measurement undoes that
  // (owner ruling, 2026-09-28 — a box being read must not jump).
  const scrollMarks = capturePanelScroll(visiblePanels);
  // Measuring lifts each opted-in scroller's max-height, which clamps its
  // scroll offset; remember the offsets to put back afterwards.
  const scrollers = [
    ...(stack.querySelectorAll?.('[data-rail-scroller]') || []),
  ]
    .map((node) => [node, node.scrollTop || 0])
    .filter(([, top]) => top > 0);
  const naturalHeights = new Map();
  // Remove live height allocations through a synchronous CSS override. Keeping
  // the stored properties intact avoids REMOVE/SET churn on unchanged panels.
  // Do not toggle layout classes here: the class observer schedules new passes.
  stack.setAttribute('data-rail-measuring', '');
  try {
    for (const panel of measuredPanels) {
      const collapsed = panel.classList.contains('collapsed');
      const context = panel.id === 'global-context-panel' && !collapsed;
      const moving =
        context && panel.getAttribute('data-context-moving') === 'true';
      const settled = moving ? settledContextHeights.get(panel) : undefined;
      const height =
        settled ??
        Math.max(
          panel.getBoundingClientRect().height,
          panel.scrollHeight || 0,
          collapsed ? 42 : 0,
        );
      if (context && !moving) settledContextHeights.set(panel, height);
      naturalHeights.set(panel, height);
    }
  } finally {
    stack.removeAttribute('data-rail-measuring');
    for (const [node, top] of scrollers)
      if (node.scrollTop !== top) node.scrollTop = top;
  }
  const gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
  const naturalHeight =
    measuredPanels.reduce(
      (total, panel) => total + naturalHeights.get(panel),
      0,
    ) +
    gap * Math.max(0, measuredPanels.length - 1);
  // An open Context panel takes the column's full height: up to just under
  // the HUD readouts at the top of the screen, down to the usual bottom.
  const contextOpen = panels.some(
    (panel) =>
      panel.id === 'global-context-panel' &&
      !panel.classList.contains('collapsed'),
  );
  // Every panel starts level with the left rail, open or not, so the two
  // rails line up in every HUD layout (Minimal has no top-right readout to
  // push this column down). Context is the only panel that stretches to the bottom.
  // One panel alone in this column (its rail hidden while it is open): its
  // lane includes the rail's gutter it moves over.
  const soleOpen = Boolean(stack.querySelector?.('.ui-rail--sole-open'));
  const gutter = soleOpen
    ? parseFloat(
        getComputedStyle(stack).getPropertyValue('--panel-rail-clearance'),
      ) || 48
    : 0;
  const rtl = documentRef?.documentElement?.dir === 'rtl';
  const reserve = Number(stack.dataset.cornerReserve) || 0;
  const layoutFrom = (baseTop) =>
    resolveHudRailLayout({
      viewportHeight,
      panelHeight: naturalHeight,
      laneLeft: stackRect.left - (rtl ? gutter : 0),
      laneRight: stackRect.right + (rtl ? 0 : gutter),
      obstacles: obstacleRects,
      baseTop,
      baseBottom: viewportHeight * 0.96,
      gap: safeGap,
      align: 'start',
    });
  // A lone panel lines up with the left column's top while nothing is
  // docked and what it shows fits there; it rises to the top-right row when
  // something is docked or its content needs the room. Leaving the raised
  // top takes a margin of spare room, so content that changes as it scrolls
  // does not make it jump.
  let layout = layoutFrom(alignedTop);
  if (soleOpen && layout) {
    const raised = stack.dataset.soleTop === 'raised';
    const margin = raised ? Math.max(24, viewportHeight * 0.03) : 0;
    const fitsAligned =
      reserve === 0 && naturalHeight + margin <= layout.maxHeight;
    if (!fitsAligned) layout = layoutFrom(0);
    stack.dataset.soleTop = fitsAligned ? 'aligned' : 'raised';
  } else delete stack.dataset.soleTop;
  if (!layout) return;
  // The docked view and the mini player sit under Context in this column
  // (ContextView.vue): the room they need comes off its bottom.
  const safeTop = layout.safeTop;
  const safeBottom = layout.safeBottom - reserve;
  const availableHeight = Math.max(0, layout.maxHeight - reserve);
  const stabilityBand = Math.max(48, viewportHeight * 0.06);
  const wasFocused = stack.classList.contains('layout-focus');
  const shouldFocus =
    contextOpen ||
    (wasFocused
      ? naturalHeight >= availableHeight - stabilityBand
      : naturalHeight > availableHeight);
  const layoutTop = shouldFocus ? safeTop : layout.top;
  const collapsedHeight = visiblePanels.reduce(
    (total, panel) =>
      panel.classList.contains('collapsed')
        ? total + naturalHeights.get(panel)
        : total,
    0,
  );
  const expandedPanelsInDomOrder = visiblePanels.filter(
    (panel) => !panel.classList.contains('collapsed'),
  );
  const focusedExpandedPanel = expandedPanelsInDomOrder.find((panel) =>
    panel.contains(documentRef.activeElement),
  );
  const preferredExpandedPanel =
    expandedPanelsInDomOrder.find((panel) => panel.id === preferredPanelId) ||
    focusedExpandedPanel;
  // Match the left lane: allocation order follows the latest explicit
  // disclosure, not DOM order. A focused panel is the fallback owner so
  // temporary presentation collapse never strands keyboard focus.
  const expandedPanels = preferredFirst(
    expandedPanelsInDomOrder,
    preferredExpandedPanel,
  );
  const expandedAvailableHeight = Math.max(
    0,
    safeBottom -
      layoutTop -
      collapsedHeight -
      gap * Math.max(0, visiblePanels.length - 1),
  );
  const expandedHeights = allocatePanelStackHeights({
    naturalHeights: expandedPanels.map((panel) => naturalHeights.get(panel)),
    availableHeight: expandedAvailableHeight,
  });
  const contextIndex = expandedPanels.findIndex(
    ({ id }) => id === 'global-context-panel',
  );
  if (contextIndex >= 0) {
    const used = expandedHeights.reduce((total, height) => total + height, 0);
    expandedHeights[contextIndex] += Math.max(
      0,
      expandedAvailableHeight - used,
    );
  }

  // Owner ruling, 2026-09-28, matching the left lane: an open box floats over
  // the tactical HUD instead of sharing a corridor squeezed between HUD
  // furniture, and open boxes may cover one another. The map attribution
  // still bounds the lane, and so does the top-right row (STORIES, the active
  // style, the clock and readouts): the folded tabs lead this column, and
  // lifted over that row they covered its buttons and readouts (owner,
  // 2026-12-11: the right side's tabs overlap). The column rises to just
  // under the row, and the open boxes float over the HUD below it, down to
  // the bottom inset. Radio never floats — it stays in the flow under the
  // Scenes tab where the owner put it (ruling of 2026-09-27) — and neither
  // does a box with no painted rectangle, which is what keeps Cockpit's
  // hidden rail out of this mode.
  const topRowRects = obstacleRects.filter(
    (rect) => rect.bottom <= viewportHeight * 0.5,
  );
  const overlapLayout = resolveHudRailLayout({
    viewportHeight,
    panelHeight: naturalHeight,
    laneLeft: stackRect.left,
    laneRight: stackRect.right,
    obstacles: [...topRowRects, ...attributionRects],
    baseTop: viewportHeight * PANEL_OVERLAP_VIEWPORT_INSET,
    baseBottom: viewportHeight * (1 - PANEL_OVERLAP_VIEWPORT_INSET),
    gap: safeGap,
    align: 'start',
  });
  const floatingPanels = expandedPanels.filter(
    (panel) =>
      panel.id !== 'radio-panel' && panel.getBoundingClientRect().height > 0,
  );
  // Slots follow the stacking order, never the order the boxes were opened:
  // the box in front has to start lowest or it swallows the strip every box
  // behind it is clicked by.
  const cascadePanels = resolveOverlapCascadeOrder(
    floatingPanels.map((panel) => readPanelStackingRank(panel)),
  ).map((index) => floatingPanels[index]);
  const overlapping = Boolean(overlapLayout) && floatingPanels.length > 0;
  const railTop = overlapping ? overlapLayout.safeTop : layoutTop;
  const railBottom = overlapping ? overlapLayout.safeBottom : safeBottom;
  // The collapsed tabs and Radio keep the flow column above the floats, so
  // every tab stays visible and clickable (owner ruling, 2026-09-27). A box
  // the stylesheet hides outright takes up no column, so it must not reserve
  // any either: Radio is display:none while collapsed, which is its normal
  // state, and the 42px placeholder every other tab needs was costing the
  // floats a row of working area for a box that is not on screen.
  const flowPanels = visiblePanels.filter(
    (panel) =>
      !floatingPanels.includes(panel) &&
      getComputedStyle(panel).display !== 'none',
  );
  const flowHeight =
    flowPanels.reduce(
      (total, panel) =>
        total +
        Math.max(
          panel.getBoundingClientRect().height,
          panel.classList.contains('collapsed') ? 42 : 0,
        ),
      0,
    ) +
    gap * Math.max(0, flowPanels.length - 1);
  const overlapOrigin = flowPanels.length ? flowHeight + gap : 0;
  const overlapPlacements = allocateOverlappingPanelHeights({
    naturalHeights: cascadePanels.map((panel) => naturalHeights.get(panel)),
    availableHeight: Math.max(0, railBottom - railTop - overlapOrigin),
    cascadeStep: PANEL_OVERLAP_CASCADE_PX,
  });
  // Open Context fills the lane (upstream), as far as the cascade lets it:
  // the box in front of it must keep its strip.
  const overlapContext = cascadePanels.findIndex(
    ({ id }) => id === 'global-context-panel',
  );
  if (overlapContext >= 0) {
    const placement = overlapPlacements[overlapContext];
    const lane = Math.max(0, railBottom - railTop - overlapOrigin);
    const step =
      cascadePanels.length > 1
        ? (overlapPlacements.at(-1).offset - overlapPlacements[0].offset) /
          (cascadePanels.length - 1)
        : 0;
    placement.height = Math.max(
      placement.height,
      lane - step * (cascadePanels.length - 1),
    );
  }
  // Every open box stays open (owner ruling, 2026-09-27), as on the left:
  // boxes opened together share the corridor, the newest first, and each
  // scrolls inside its share. Nothing is collapsed to make room for a
  // sibling; `layout-auto-collapsed` survives only to release panels a
  // previous version collapsed.
  // Write-if-changed. This pass runs on the 500 ms stats cadence, and an
  // unconditional REMOVE-then-SET of an unchanged allocation is two style
  // mutations per tick on `#pp-toggles` (the one panel the measure-strip
  // above deliberately skips) — churn that reads as a genuine panel move to
  // the world-overlay host's occluder observer and defeats parked-idle
  // render savings. Only a real allocation change may touch the attribute.
  const writeIfChanged = (panel, name, value) => {
    if (panel.style.getPropertyValue(name) !== value)
      panel.style.setProperty(name, value);
  };
  const allocatedPanels = overlapping ? floatingPanels : expandedPanels;
  if (overlapping) {
    cascadePanels.forEach((panel, index) => {
      const { offset, height } = overlapPlacements[index];
      writeIfChanged(
        panel,
        '--panel-overlap-top',
        `${(overlapOrigin + offset).toFixed(1)}px`,
      );
      writeIfChanged(
        panel,
        '--right-panel-allocated-height',
        `${height.toFixed(1)}px`,
      );
    });
  } else {
    expandedPanels.forEach((panel, index) => {
      writeIfChanged(
        panel,
        '--right-panel-allocated-height',
        `${expandedHeights[index].toFixed(1)}px`,
      );
    });
  }
  for (const panel of panels) {
    if (!allocatedPanels.includes(panel))
      panel.style.removeProperty('--right-panel-allocated-height');
    if (!overlapping || !floatingPanels.includes(panel))
      panel.style.removeProperty('--panel-overlap-top');
  }

  stack.style.setProperty('--right-stack-safe-top', `${railTop.toFixed(1)}px`);
  stack.style.setProperty(
    '--right-stack-max-height',
    `${Math.max(0, railBottom - railTop).toFixed(1)}px`,
  );
  stack.classList.toggle('layout-overlap', overlapping);
  stack.classList.toggle('layout-focus', !overlapping && shouldFocus);
  stack.dataset.layoutMode = overlapping
    ? 'overlap'
    : shouldFocus
      ? 'focus'
      : 'normal';
  stack.dataset.safeTop = railTop.toFixed(1);
  stack.dataset.safeBottom = railBottom.toFixed(1);
  // Where the column could end with no room kept under it: the dock and the
  // mini player stand on this line (ContextView.vue), so where they sit
  // never depends on how tall the panel above them is.
  stack.dataset.columnBottom = layout.safeBottom.toFixed(1);
  stack.dataset.availableHeight = availableHeight.toFixed(1);
  stack.dataset.requiredHeight = naturalHeight.toFixed(1);
  stack.dataset.expandedCount = String(expandedPanels.length);

  if (displayPanel && expandedPanels.includes(displayPanel)) {
    const scroller = displayPanel;
    const maxScrollTop = Math.max(
      0,
      scroller.scrollHeight - scroller.clientHeight,
    );
    scroller.scrollTop = Math.min(displayScrollTop, maxScrollTop);
  }
  // Every other box goes back where it was, now the heights are written.
  restorePanelScroll(scrollMarks);
}
