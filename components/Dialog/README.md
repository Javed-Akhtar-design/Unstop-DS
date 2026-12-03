# Dialog, NavHeader, DialogBody

Figma: **Side Drawer & Popup** page — `Popup` (2001:8445), `Nav-Header` (10922:82362), `Body` (10898:79171), `Pop up` (10922:82513), `Left icon` (11969:88168). The dot-named sets (`.Sidedrawer`, `.Popup(Center)`, `.Header`, `.Footer`, `.H-Right-btns`, `.Label`, `.Pop-up-Heading`) are internals; their properties are exposed here as props instead of separate components.

## Dialog (Figma `Popup`)

| Figma Type | `variant` | Sizes | Shape |
|---|---|---|---|
| Center Popup | `center` | 550 · 720 · 1150 | radius 16, shadow `0 4px 12px rgba(0,0,0,.08)` |
| Sidedrawer | `drawer` | 550 · 850 · 1150 | full height, right edge, square |
| Mobile Bottom Drawer | `sheet` | 375 (full width) | radius 16 16 0 0, bottom |
| Mobile center pop up | `mobile-center` | 343 | radius 16 |
| Custom | any + `banner` | — | image area (240 desktop) under the top bar, or at the very top with `header={false}` |

Structure (same order as Figma's Pop up): `NavHeader` (`header` props, or `false`) → optional `banner` → scrolling body (padding 24 center, 20 drawer, 16 mobile; gap 10) → `ButtonDock` (`footer` props). Center popups and drawers default to `two-between` (secondary left, primary right); a popup with a `banner` defaults to `two`; mobile variants default to `mobile-horizontal`.

**One ✕, always top right.** With a header, the ✕ is the header's. With `header={false}`, passing `onClose` puts a single small Icon button ✕ at the panel's top-right corner: white and round over a `banner`, square on `dark-blue-50` otherwise. The banner never gets its own ✕ while a header is showing. **On phones (under 480px)** `center` becomes `mobile-center` and `drawer` becomes `sheet`, the Figma mobile variants; `responsive={false}` opts out. Esc and backdrop click call `onClose` (set `dismissible={false}` to stop the backdrop click). Backdrop is `alpha-dark-800` (60% black). Pass `inline` to render the panel without the overlay.

```jsx
<Dialog variant="drawer" size={550} header={{ title: "Filters", subtitle: "12 selected", back: true }}
  onClose={close} footer={{ layout: "two-between", secondary: { label: "Clear all" }, primary: { label: "Apply" } }}>
  …fields…
</Dialog>
```

## Built only from system components

Every dialog is assembled from components already in the library. Don't hand-build these parts:
- **Header** = `NavHeader`. Its back, close and extra icons are tertiary icon-only `Button`s (Figma `Icon button`).
- **Footer** = `ButtonDock`, always. Pass the `footer` prop. Never put loose buttons at the bottom of a dialog. Desktop uses `two`, drawers and filters `two-between`, mobile `mobile-horizontal` (or `mobile-vertical`).
- **Icons** = `Icon`. **Buttons** inside the body = `Button`, `SplitButton` or `AIButton`.
- **Fields** = the Input component once it's built. Until then, a token-styled placeholder.

This mirrors the Figma file: all eight popup variants (Center, Sidedrawer, Mobile Bottom Drawer, Confirmation, Mobile center, Custom, and Pop up web and mobile) use a `Button Dock` instance, and its buttons are from the `Buttons` set.

## NavHeader (Figma `Nav-Header`)

70px desktop, 60px mobile. Types map to props: Both Icons = `back` + `close`, Left Icon = `back`, Right Icon = `close`, No Icon = neither. Left/right icons are 40px tertiary icon Buttons (`arrow-left`, `cut-cross-close`). Title SemiBold `text-primary`, **18px by default on web and mobile** (14/16/20 via `titleSize`). Subtitle is always 12px Medium `text-secondary`, 4px under the title. Padding: 12 (desktop) or 10 (mobile) beside an icon button; with no icon, 24 left and 20 right on desktop, 16 on mobile. `actions` adds extra icon or text buttons before the ✕. Divider is a 1px `stroke-primary` line (`divider={false}` removes it). `logo` replaces the back arrow (Figma `Left icon` Type=Logo).

## DialogBody (Figma `Body` + `.Pop-up-Heading`)

Head icon (37px web / 32px mobile, `red-700` by default) inside a tinted circle (64px web / 56px mobile, `red-100` by default, `iconBg` to change), 16px below the top, heading Bold 140% at 32 web / 20 mobile, description Medium `text-secondary` 14 / 12. `align` center or left. Use inside a Dialog with `bodyPadding={0}`.

## Notes
- The **Input** component isn't in the library yet; previews use a token-styled placeholder field.
- Banner fill `#7AB5F9` → `blue-400` (nearest).
