# Contract: mouse wheel scrolls the creative horizontal pages

Goal: on a computer, the vertical mouse wheel moves the creative Projects rail ("i do create", `/projects`) sideways, with no need to drag. The Resume sheet uses the same behaviour.

## Inputs
- Native `wheel` events (`deltaX`, `deltaY`, `deltaMode`) anywhere on the page while the Projects or Resume page is mounted.

## Outputs
- A hook `useHorizontalWheel(ref)` in `src/themes/creative/hooks/useHorizontalWheel.ts`, used by `pages/Projects.tsx` (the `.rail`) and `pages/Resume.tsx` (replacing its inline `onWheel`).
- It attaches ONE native, non-passive `wheel` listener on `window` while the page is mounted (removed on unmount), so the wheel works wherever the cursor is on the page, not only over the rail.
- When `|deltaY| > |deltaX|`: `el.scrollLeft += delta` (wheel down = move right), then `preventDefault()`.
- `deltaMode` is normalised: pixels as-is, lines × 16, pages × `el.clientWidth`.
- At either end (no room left in that direction), the event is NOT consumed, so any vertical page scroll still works.
- Horizontal trackpad swipes (`|deltaX| ≥ |deltaY|`) are left to the browser.
- Ignored (not consumed) while a modal is open (any `[aria-modal="true"]`; `ProjectModal` carries `role="dialog" aria-modal="true"`), or when Ctrl/⌘ is held (pinch-zoom).
- Dragging keeps working exactly as today.
- The Projects hint reads "drag or scroll to explore →".

## Errors
No ref yet → the listener does nothing.

## Perf budget
One listener per page; no rAF loop and no smooth-scroll animation (setting scrollLeft directly avoids the rAF stall seen in the browser pane).

## Out of scope
Recruiter pages (`useStrip` already handles the wheel), scroll-snap, arrow keys.

## Done-check
1. `npx tsc -b` passes.
2. `/projects` (creative): one wheel notch (`deltaY: 100`, dispatched on a page element that is NOT the rail, e.g. the page title) moves the rail right by 100px; `deltaY: -100` moves it back; `deltaMode: 1, deltaY: 3` moves it 48px.
3. At the rail's right end, a further notch is not `defaultPrevented`.
4. With the project modal open, a notch over the modal doesn't move the rail.
5. `/resume` (creative): a notch still moves the sheet sideways.
6. Mouse drag on the rail still scrolls it, and a click (no drag) still opens the modal.
