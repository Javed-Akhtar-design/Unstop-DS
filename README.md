# Unstop Design System (Figma)

Unstop's product design system, built step by step from the **💊 Unstop Design System** Figma file. It covers public-facing (marketing) pages, the internal app and dashboard, and the mobile test-taking experience. It is separate from the older org-wide "Unstop Design System" artifact, and the values here come straight from Figma variables.

**Status:** Colours, Button (with countdown), ButtonDock, SplitButton, AIButton, Chip, the dialogs (Dialog, ConfirmDialog, NavHeader, DialogBody), login and verification (AuthDialog, AuthFlow, OtpInput), Tabs, form fields (Input, Textarea, PhoneInput, SelectInput, DateRangeInput, MultiSelect, Select), dropdowns (Dropdown, Menu), the calendar (Calendar, DatePicker, SlotPicker), the logo, the icon library, the Avatar family (Avatar, AvatarGroup, AvatarWithText) and Breadcrumb are done. Typography, spacing, radius, shadows, more components and assets will be added in later passes.

## Colours

Source: the Figma **Colors** frame (`node 5399:7584`), read from its variables on 26 Nov 2026. There is one theme, Light.

The palette has four groups. Each brand and accent hue has a 14-step scale (`50 → 1250`). Lower numbers are lighter tints and higher numbers are deeper shades.

| Group | Scales | Role |
|---|---|---|
| **Brand** | `dark-blue-*` (Primary), `yellow-*` (Secondary) | The colours Unstop is recognised by. Dark blue leads. Yellow is the highlight. |
| **Accent** | `purple-*`, `pink-*`, `orange-*`, `red-*`, `green-*`, `blue-*` | Categories, tags, illustrations, charts and status. |
| **Grey** | `grey-00` (white) → `grey-1300` | Surfaces, text, borders. |
| **Alpha** | `alpha-dark-100…1000`, `alpha-light-100…1000` | Black at 4–90% or white at 6–90% for overlays, scrims and hover/pressed washes. |

In Figma, every scale variable is named `--color-brand-color-<scale>-<step>`. Here it is named `<scale>-<step>`, for example `dark-blue-700`, and is used as `var(--dark-blue-700)`.

### Semantic tokens

These are aliases of the scales, taken from the Figma **Tokens** frame (`node 5546:1985`). In mockups, use them instead of raw scale values.

**Text**

| Token | Points to | Use |
|---|---|---|
| `text-primary` | `grey-1100` #383838 | Default text (10.9:1 on white) |
| `text-secondary` | `grey-800` #707070 | Supporting text, captions, metadata (5.0:1 on white) |
| `text-white` | `grey-00` #FFFFFF | Text on solid dark or brand fills |

**Stroke**

| Token | Points to | Use |
|---|---|---|
| `stroke-primary` | `grey-200` #E2E2E2 | Default borders: cards, inputs at rest, dividers, table lines |
| `stroke-secondary` | `grey-500` #AFAFAF | Stronger borders and dividers |
| `stroke-tertiary` | `grey-1100` #383838 | Strong, emphasised strokes |
| `stroke-light-blue` | `blue-400` #73B2F1 | Hover or soft-selected borders |
| `stroke-blue` | `blue-700` #0073E6 | Focus, selected and active-input borders |

**Surface**

| Token | Points to | Use |
|---|---|---|
| `surface-white` | `grey-00` #FFFFFF | Page and card background |
| `surface-grey` | `grey-50` #F6F6F6 | Subtle section backgrounds, app canvas behind white cards |
| `surface-dark-grey` | `grey-100` #EDEDED | Inset panels, pressed states, disabled button fills |
| `surface-more-dark-grey` | `grey-200` #E2E2E2 | Pressed or selected neutral rows, skeleton loaders |
| `surface-disabled` | `grey-50` #F6F6F6 | Disabled inputs and controls |
| `surface-light-blue` | `blue-100` #DEEDFC | Selected or highlighted rows, info banners |

### Icon tokens

These come from the Figma **Tokens** frame (`node 5546:1985`), Icon row. They are aliases of the scales, so use them for icon colour in mockups.

| Token | Points to | Use |
|---|---|---|
| `icon-primary` | `grey-1100` #383838 | Default icons |
| `icon-secondary` | `grey-800` #707070 | Supporting and inactive icons |
| `icon-tertiary` | `grey-500` #AFAFAF | Muted, decorative icons only (2.2:1 on white) |
| `icon-white` | `grey-00` #FFFFFF | Icons on solid dark or brand fills |
| `icon-blue` | `blue-700` #0073E6 | Interactive and selected icons |

### Usage rules

- **The 700 step is each hue's base colour.** `dark-blue-700` #1C4980 is the brand blue. `yellow-700` #FFC700 is the brand yellow.
- **Text on white:** use `text-primary` or `text-secondary`. Coloured text needs these steps or darker: `dark-blue-600`, `purple-700`, `red-700`, `blue-700`, `pink-800`, and `orange-900` / `green-900` / `yellow-1000`. Every token's usage note gives its contrast on white.
- **Never set yellow as text on white.** `yellow-700` is only 1.6:1. Use it as a fill with `text-primary` or `dark-blue-1100` on top.
- **Light tints (50–200) are backgrounds.** Use them for tag fills, selected rows and info banners, with the 800–1000 step of the same hue as text.
- **Light accents are fills, not text.** `green-*`, `orange-*` and `yellow-*` up to 800 fail as text on white. Put `text-primary` on them, not white.
- **Borders:** `stroke-primary` is the default border for cards, inputs and dividers, and `stroke-blue` marks focus and selection. Neither grey stroke reaches 3:1 on white (1.3 and 2.2:1), so an input should never rely on its border alone. Pair it with a label, and switch to `stroke-blue` on focus.
- **Tell states apart by more than hue.** Red and green differ little in lightness, so pair status colours with an icon or label.
- **Alpha:** use `alpha-dark-*` for modal scrims and pressed overlays on light surfaces. Use `alpha-light-*` for hover washes on dark or coloured surfaces.

## Components

Load `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`. The components are then available on `window.UnstopFigmaDS`. The font is **Inter** (500 and 600) from Google Fonts.

| Component | Use it for |
|---|---|
| **Avatar** | One person (round) or one company (square): initials, photo or logo, or a placeholder. 9 sizes, 9 colours, light or dark tone, optional status dot. Each colour uses the palette token that matches Figma's applied colour (see Notes). |
| **AvatarGroup** | Overlapping stacks such as team members, applicants or partner companies, with a +N chip. |
| **AvatarWithText** | An avatar beside a name and a subtext line, for list rows, comment authors, company cards and dropdown options. |
| **Button** | Pill buttons by default: `primary`, `secondary`, `tertiary`, `text`, `black`, `success` and `danger` (outline, or `solid` for filled). 5 sizes (48 → 24), icons from the library, loading and disabled states, and a `countdown` timer. |
| **ButtonDock** | Footer action bar for dialogs, drawers, wizards and pages. 7 layouts from Figma, from `two` (default) to `three`, `single` and `mobile-vertical`, using large pill buttons. |
| **SplitButton** | A main action plus a dropdown half in one pill ("Publish ▾"). `primary` or `secondary`, Button sizes. |
| **AIButton** | Purple→pink gradient pill with the AI sparkle and a shine sweep. `light` or `dark`, sizes 32, 40 and 48. For AI-powered actions only. |
| **Dialog** | Center popup (550/720/1150), side drawer (550/850/1150), mobile bottom sheet and mobile center popup. NavHeader on top, ButtonDock at the bottom, optional banner. Backdrop `alpha-dark-800`, Esc/outside-click close. |
| **ConfirmDialog** | Centered confirmation: `info`, `error`, `success`, `warning` with icon circle, title, description, highlight line, optional image, desktop or mobile. |
| **NavHeader** | 70px (60 mobile) header: back arrow, title + subtitle, extra actions, close. |
| **DialogBody** | Big centered or left heading block with head icon, for custom popups. |
| **AuthFlow** | Drop-in login → OTP popup flow (optionally starting with Candidate/Employer). **Use whenever a user must log in or verify email/phone first.** |
| **AuthDialog** | One step of it: `select`, `login` or `otp`, controlled. |
| **OtpInput** | 6-box one-time-code field with auto-advance, paste, error/success/verifying states. |
| **Tabs** | Underline tabs (40/48/56/70) for page navigation, Frame tabs (32/40/48) for segmented switches. Counts, icons, disabled, keyboard arrows. |
| **Input** | Text field: 48/40/32, icons, password eye, verified, prefix/suffix, counter, error that stays while typing. |
| **Textarea** | Auto-grows 48 → 168 then scrolls; `editor` adds the formatting toolbar. |
| **PhoneInput** | Flag + country code + number. |
| **SelectInput** | Select segment + text (Figma "Select + Text"). |
| **DateRangeInput** | From / To halves with calendar icons (Figma "Date range"). |
| **MultiSelect** | Chips + typing + dropdown, keyboard friendly. |
| **Dropdown** | The Figma Drop-down panel: header, search, Icon / Radio / Checkbox / Avatar / Tag lists, sections. |
| **Select** | Single-pick field that opens a Dropdown (with optional search and sections). |
| **Menu** | Action menu from a ⋮ or any trigger; danger items in red. |
| **DatePicker** | The Calendar popup: date range (or one date) with Start/End times, quick chips, one or two months, time panel below or on the right. Bottom sheet on mobile. |
| **SlotPicker** | Pick a date and one of its time slots (interview scheduling), with an optional duration select. |
| **Calendar** | The month grid on its own: single or range, today ring, disabled and not-available days, year and month pickers, keyboard. |
| **Chip** | Compact pills in three types: `choice` (outline or filled selection), `filter` (with counts) and `input` (removable values, 8px corners). Sizes 24 to 48. |
| **Logo** | The Unstop `wordmark` (default), `mark` ("un" disc) and `pro`, in `tone: "brand"` (dark-blue-700) or `"white"`. SVG files are under **Assets › Logos**. |
| **Icon** | 746 icons from Figma's Icons page in five sets: `stroked` (default), `filled`, `custom`, `duotone` (two tones: `color` + `duoColor`) and `social`. Coloured with tokens, e.g. `h(Icon, { name: "home", color: "icon-blue" })`. Browse them in the Icon preview. |
| **Breadcrumb** | The page trail at the top of nested pages: a home icon, grey links and the current page in semibold, at 12 or 14px. Can collapse long trails with "…". |

**The main rule: people are round and companies are square.** Set `type="company"` for any organisation, college or brand. This applies inside groups and text rows too.

```js
const { Avatar, AvatarGroup, AvatarWithText } = window.UnstopFigmaDS;
h(Avatar, { name: "Sunil Agarwal", size: 40 })                        // round, initials
h(Avatar, { type: "company", src: logoUrl, alt: "Infosys", size: 48 }) // square logo
h(AvatarGroup, { items: people, max: 3, size: 32 })
h(AvatarWithText, { name: "Riya Shah", subtext: "riya@unstop.com", size: 40 })
```

Sizes for mockups: use 16–24 inside dense tables and chips, 32–40 in list rows and navigation, 48–56 in cards, and 96–144 in profile headers.


## Mobile

Under **480px wide**, components switch to their **Figma mobile variants** automatically, and switch back when the screen gets wider. Pass `responsive={false}` to keep the desktop version.

| Desktop | Becomes on mobile | Figma |
|---|---|---|
| `Dialog` center (550/720/1150) | `mobile-center`: 343 wide, 60px header, 16px padding | Popup › Mobile center pop up |
| `Dialog` drawer | `sheet`: bottom drawer, full width, top corners rounded | Popup › Mobile Bottom Drawer |
| `ConfirmDialog` | Mobile: bottom sheet, 48px icon, 18 SemiBold title | Confirmation popup › Platform = Mobile |
| `ButtonDock` two / two-between / two-right | `mobile-horizontal` | Button Dock › Mobile horizontal |
| `ButtonDock` three | `mobile-vertical`: secondary on top, primary below, text action last | Button Dock › Mobile vertical |
| `NavHeader` | 60px | Nav-Header › Height = 60px |

Also:
- Every component is checked at 375px and 320px, and nothing scrolls the page sideways.
- **Login popup:** the social buttons show only the logo under 480px. Its mobile design is still being reviewed.
- **Date range:** From and To stack.
- **Breadcrumb, Tabs and multi-select chips** scroll sideways on one line.
- **Long text** in names, docks and the split button ends in "…".
- **Touch:** small controls get an invisible 44×44 tap area (text buttons, field eye and chevrons, editor tools, chip ✕, links). They look the same.
- **iPhone:** text fields use 16px on iOS, so Safari doesn't zoom when one is tapped.

## Working in Figma

Rules for using the Figma library (💊 Unstop Design System), both when building this system and when designing screens in Figma:

- **Never use a component whose name starts with "."**, or any component inside a section or frame whose name starts with ".". These are internal or deprecated. Examples: `.Chip ❌` and `.Left Icon` on the Chip page. A dot-named part *nested inside* an approved component, such as `.Left Icon` inside Chips, is fine to leave in place, but never place it on its own.
- **Chips:** use only the **New Chips and Selector** section (Chips, Filter-Chip and input-Chip).
- Use published library instances and the file's variables. Don't detach.

## Notes

- **Hover rule (system-wide):** every interactive element hovers with a tint over its own fill, never a different colour.
  - On white, light and outline surfaces (secondary, tertiary and text buttons, breadcrumb items, list rows): `alpha-dark-100` (black at 4%).
  - On filled colour surfaces (primary and solid success / danger buttons): `alpha-dark-200` (black at 10%). Pressed states keep their own colours. **Exception:** on near-black fills (`grey-1250`, the black button), hover is `alpha-light-200` (white at 10%) and pressed is `alpha-light-300`.
- **Token matching rule:** always use a palette token. Find it by matching the hex value actually applied in Figma (#00458A → `blue-900`). If no token matches exactly, use the nearest one and note it.
- **The hex value wins over the shade name.** Some labels in the Figma Tokens frame name the wrong step. For example, #00376E is labelled Blue-900 but is `blue-1000`, and #00458A is labelled Blue-800 but is `blue-900`. Tokens here follow the colour actually applied (confirmed 26 Nov).
- **Stroke/Primary** is #E2E2E2 (`grey-200`), as confirmed on 26 Nov. The Figma variable still reads #DADCE0 and should be updated there.
- Usage notes and rules are written for this system. The Figma Colors frame has no descriptions of its own, so the roles above (base hue at 700, tints as backgrounds) are read from the scales themselves.
- **Avatar source:** the Figma page "Avatar ✅" (`node 1671:370`), synced on 26 Nov 2026. Sizes, radii, font sizes, overlaps and the with-name type scale are taken from its components.
- **Avatar assumptions:**
  - The placeholder person glyph is Figma's own `user` icon, exported as SVG.
  - The company placeholder (building glyph), the `+N` overflow chip, `contain`-fit logos and the 56/96/144 text rows are additions not drawn in Figma.
  - Group ring widths at 20 and 56px are interpolated.
  - Avatar colours use the palette token that matches each colour applied in Figma, or the nearest one where Figma used an off-palette value. Light tone: `<hue>-100` fill. Text is `dark-blue-700`, `yellow-900`, `blue-800`, `green-1000`, `red-900`, `orange-1000`, `pink-1100`, `purple-1000` or `grey-1100`. Dark tone: `<hue>-700` fill (orange uses `orange-600`, grey uses `grey-1100`). Yellow light-tone initials (`yellow-900` on `yellow-100`) are 4.0:1, just under 4.5:1.
- **Breadcrumb source:** the Figma frame "Breadcrumb Default" (`node 2650:14620`).
  - Hover is `alpha-dark-100` (black at 4%, confirmed 26 Nov). Pressed is `grey-100`, the nearest token to the applied #EBEDF1.
  - The home icon is Figma's own `home` icon, exported as SVG.
  - The "…" collapse is an addition.
- **Icon source:** the Figma page "Icons ✅" (`node 233:4277`), exported as SVG by Javed on 26 Nov 2026.
  - Single-colour sets had #383838 replaced with the text colour (`currentColor`). Duotone #EDEDED became the `duoColor` fill.
  - Figma's empty full-size masks and clips were removed, numbers were rounded, and embedded PNGs (Behance, Slack) were downscaled to 192px.
  - The Figma blur layer on `figma-2` was dropped.
  - The Blue icon set was skipped because it is the grey set recoloured; use `color: "icon-blue"`.
  - Country flags (233) are not needed for now. The 7 Colored icons were not exported.
- **Button source:** the Figma "Buttons" set (`node 570:1212`, 855 variants).
  - Every colour matches its token exactly, except the pressed grey (#EBEDF1 → `grey-100`, nearest).
  - All hovers use `alpha-dark-100` (the system-wide hover rule).
  - Solid success and danger are additions.
  - The Tiny icon size (14px) is inferred. The Figma layer reads 24px, which would overflow a 24px button.
  - The Timer animation was not built.
- **ButtonDock source:** the Figma "Button Dock" set (`node 10905:80962`, 7 variants) and its documentation frame.
  - Height is 80px for single-row docks on web and mobile (16px top and bottom). This matches the Figma variants and was confirmed 26 Nov.
  - Mobile stacks put secondary on top, then primary, as in the Figma variant (confirmed 26 Nov).
  - The top border uses `stroke-primary` (#E2E2E2). The doc mentions #DADCE0.
- **Rest of the Button page:**
  - Split Button (`1093:1889`) becomes **SplitButton**. Each half hovers with the system tint: `alpha-dark-200` on primary (filled), `alpha-dark-100` on secondary. The Figma component was updated to match on 26 Nov.
  - AI Button and Highlight (`10819:3156`, `10819:2787`) become **AIButton**. The gradient is `purple-700` → `pink-700`, the light tone is a 6% tint, and the shine runs every 3s. Dark hover uses `alpha-dark-200` instead of Figma's 16% black.
  - Side Drawer & Popup page (`2001:8445` Popup, `10922:82362` Nav-Header, `10898:79171` Body, `10922:82513` Pop up) become **Dialog**, **ConfirmDialog**, **NavHeader** and **DialogBody**. Dot-named internals are props, not components. No backdrop is defined in Figma, so it's `alpha-dark-800` (60%, Javed's call). Confirmation circle fills and the warning icon use nearest tokens (blue/red/green/yellow-100, yellow-900). Inputs are placeholders until the Input component is built.
  - Popup Type=Login (`.Login` `12298:67106`: Selection, Login, OTP Verify) becomes **AuthDialog**, **AuthFlow** and **OtpInput**. Every colour is an exact token. Added icons `mark-email-read`, `microsoft`, `linkedin-square`. In Figma, the Login and Selection ✕ were swapped to Icon button and the email field to Input.
  - Tab (`11233:25934`: Underline, Frame) becomes **Tabs**. The divider uses `stroke-primary` (nearest). Hover and pressed follow the system rule (`alpha-dark-100`/`200`). The login popup's role switch now uses Tabs (Frame) in code and Figma.
  - Popup page re-check (Dec 1): the header subtitle is 12px with a 4px gap, center popups pad 24, center and drawer footers default to space-between, the confirmation circle is 56px with the tone icon on the highlight line, Body's head icon sits in a `red-100` circle, and the Login popup has radius 20 with an `alpha-dark-100` border.
  - Input (`2685:25043`) becomes the **Input** family. In Figma (Dec 2), borders were rebound to `Stroke/Primary`, the editor toolbar to `Grey/50`, and icons sized 20/18/16 by height (left Icon/Primary, right Icon/Secondary). The multi-select got a 14px text size, the label ⓘ is off by default, and "With" became "Type" (Number → Phone, Split Field → Select + Text, Dual Input → Date range). Added the `visibility`, `visibility-off` and `verified` icons. The login popup's email field and the dialog previews now use Input.
  - Drop-down (`12340:22219`, built with slots) becomes **Dropdown**, **Select** and **Menu**. Usage descriptions were added in Figma on Drop-down, .Drop-down-type, Drop-down-item, .Drop-down-header, Drop_down Icon and Right icon. Figma fixes (Dec 3): the Avatar type got its own slot (Slot 9 / 10), 12px Tag rows use 12px items with a 16px checkbox, section labels use Text/Secondary, and search text is 14px in the 14px dropdown.
  - Button: new Size **Large-Mobile** (48px, 14px label) for every type; large buttons use it automatically under 480px.
  - Calendar (`11342:61281`) becomes **Calendar**, **DatePicker** and **SlotPicker**. Figma fixes (Dec 15): Chips and Nav-Header swapped in, slots are Buttons and the duration picker is Input, Time dropdown rebuilt like Drop-down (Size, Header, Search, Slot), colours bound to variables, day-cell hover `alpha-dark-100`, range rows rebuilt from plain cells, real June/July 2026 dummy data, CTA "Apply". See the Calendar README.
  - Timer and Timer BTN (`11283:49548`, `11283:51123`) become Button's `countdown`.
  - Status Buttons (`4403:4548`) is `danger` + `solid` + `rounded: false`. Figma's #B52D00 and #942500 hover/pressed are off-palette, so the system rules apply.
  - Icon (`11504:36835`) is the plain `Icon` component.
- **Chip source:** the "New Chips and Selector" section (`node 10796:11691`) on the Chip ✅ page: Chips (54 variants), Filter-Chip (10) and input-Chip (15), plus the page's own documentation.
  - All colours match tokens exactly. Figma's `color/Text/Tertiary` (#AFAFAF) is `grey-500`, and `Grey/Black` (#121212) is `grey-1300`.
  - The count and ✕ colour on filled selected chips (`grey-300`) is an assumption, because Figma shows no filled chip with those.
- **Logo source:** the Unstop logo SVGs (wordmark, mark and pro) shared by Javed on 26 Nov 2026. Colour #1C4980 = `dark-blue-700`, and a white version is approved.
- **Not synced yet:** a dark theme (none is shown in the frame), typography, spacing, radius and shadows. From the Avatar page, the "Available" (lightning) status badge, the Away-2 status, the photo library (Male/Female 1–4) and Profile completion rings were not synced. The Alpha row in Figma shows a second "1000 / 90%" Dark swatch. It looked like a duplicate, so it was left out.
