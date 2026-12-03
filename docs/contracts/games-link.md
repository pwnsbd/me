# Contract: games link to chautari.dev (both Home pages)

Goal: visitors on either view can reach the game-development site, chautari.dev, from Home. Nothing that exists today moves or changes behaviour.

## Inputs
- `GAMES_SITE` from `src/content` (`src/content/games.ts`): `url`, `label`, `tagline`, `games[]` (`title`, `blurb`, `url`). Never hard-code the URL in a component.

## Outputs
**Creative Home (`PaperSketches`)**
- A fifth doodle link: a hand-drawn **joystick / arcade stick** (or a game being played), in the same pencil style as the journal, rocket, tree and camera doodles (same stroke weight, `#pencil` filter, ink colours from the paper tokens).
- Label **"i do make games"**, styled like the other labels (pencil-blue, dashed underline).
- Click: the same pencil-circle animation the photo doodle uses, then `window.open(GAMES_SITE.url, '_blank', 'noopener,noreferrer')` after the same delay. It is also a real `<a href target="_blank" rel="noopener noreferrer">` so middle-click and keyboard work.
- Placement (user's annotated screenshot, 2026-12-03, desktop): camera moves left/up to the open top-middle area right of the stickman's head; rocket moves left/down under the mat's bottom-right corner; joystick moves up into the lower half of the golden-ratio area, with the spiral sliding up into the space the camera leaves. Journal, tree, stickman and name scribble keep their positions. Phone layout (≤600px) is unchanged. Decorative accents (`PaperAccents`) may shift slightly to make room. No overlap with any doodle or label.
- Hover/idle motion, if any, matches the other doodles' and stops under `prefers-reduced-motion`.

**Creative sidebar (`BindingNav`)**
- A sixth icon, a mini joystick, placed after the camera, using the existing external-link variant (opens `GAMES_SITE.url` in a new tab like the camera → Instagram). `aria-label`/title: "games, chautari.dev".

**Recruiter Home (`src/themes/recruiter/pages/Home.tsx`)**
- A fifth panel, **Games**, between Projects and Contact. The ruler shows five ticks.
- Contents: panel label "Games" (same as other panel labels), a short headline, `GAMES_SITE.tagline`, one row per game (title + blurb, links to the game's URL), and a "Visit chautari.dev →" link. External links open in a new tab.
- Same panel styles as the others (Geist, teal accent #0f766e, dark mode via `prefers-color-scheme`).

## Errors
Static links only; no runtime errors to handle. A missing `games[]` entry just renders fewer rows.

## Perf budget
No new dependencies, no images or fonts. Inline SVG only.

## Out of scope
Projects/Resume/Writing pages, routes, the About-panel headline, chautari.dev itself.

## Done-check
1. `npm run build` passes.
2. Creative Home at 1280×800 and 375×812: five doodles, none overlapping a doodle, label, stickman or the lamp; joystick click draws the circle, then opens chautari.dev in a new tab.
3. Sidebar joystick opens chautari.dev in a new tab; the other five icons are unchanged.
4. Recruiter Home: five panels and five ticks; one wheel notch (deltaY 100, dispatched on a page element) advances exactly one panel, including onto and off the Games panel; panels stack at ≤600px.
5. Lamp keep-out (top-right ~230×175 desktop, ~170 tall at ≤600px) is not covered on either Home.
