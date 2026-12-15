---
name: unstop-ds
description: Unstop's design system (colours, buttons, split/AI buttons, button dock, chips, avatars, breadcrumb, 746 icons, logo). Use when asked to "use unstop-ds" for Unstop mockups, or when the message contains "unstop-figma-mode" to design in Figma with approved library components only.
---

# Unstop design system (unstop-ds)

Unstop's product design system, synced from the Figma file **💊 Unstop Design System**. It has two modes:

| Trigger | Mode | Output |
|---|---|---|
| "use unstop-ds" or any Unstop mockup request that names this skill | **Mockup mode** | An HTML mockup built with the coded components in this folder |
| The phrase **`unstop-figma-mode`** anywhere in the message | **Figma mode** | A design built directly in Figma, using only approved library components |

Always read `README.md` first. It holds the colour tokens, the system-wide rules and the source notes. Per-component guidance is in `components/<Name>/README.md`, and props are in `components/index.d.ts`.

---

## System-wide rules (both modes)

1. **Always use tokens, never raw hex.** When a design shows a colour, use the token whose hex value matches. If none matches exactly, use the nearest token and say so. The applied hex wins over any label (e.g. #00458A is `blue-900`, whatever a label says).
2. **Hover is a tint, never a new colour:**
   - `alpha-dark-100` (black 4%) on white, light and outline surfaces: secondary, tertiary and text buttons, chips, breadcrumb items, rows.
   - `alpha-dark-200` (black 10%) on filled colour buttons: primary, solid success and danger.
   - `alpha-light-200` (white 10%) on near-black fills: the black button, filled chips. Pressed is `alpha-light-300`.
3. **Semantic tokens first:**
   - Text: `text-primary`, `text-secondary`, `text-white`.
   - Stroke: `stroke-primary` (default border), `stroke-secondary`, `stroke-blue` (focus and selected).
   - Surface: `surface-white`, `surface-grey`, `surface-dark-grey`, `surface-light-blue`.
   - Icon: `icon-primary`, `icon-secondary`, `icon-tertiary`, `icon-blue`, `icon-white`.
4. **Shapes:**
   - Buttons are pills by default.
   - People avatars are round. Company and college avatars are square.
   - Choice and filter chips are pills. Input chips have 8px corners.
5. **One primary button per view.** On mobile and test-taking screens, use a full-width large primary button pinned to the bottom.
6. **Typography:** Inter. Use 500 for UI and 600 for emphasis or names. The type scale isn't in the system yet, so use the sizes each component defines, and keep headings modest (24, 20, 18 or 16px, weight 600).

---

## Mockup mode

1. **Start from the template.** Copy `templates/mockup.html`. For a single standalone file, inline `tokens.css`, `components/bundle.css` and `components/bundle.js` into it instead of linking them. React 18.3.1 loads from jsDelivr.
2. **Find the components.** They are on `window.UnstopFigmaDS`:
   - `Button` (incl. `countdown`), `ButtonDock`, `SplitButton`, `AIButton`, `Chip`, `Icon`, `Logo`
   - `Dialog`, `ConfirmDialog`, `NavHeader`, `DialogBody`
   - `Tabs` (`variant` underline | frame)
   - `Input`, `Textarea`, `PhoneInput`, `SelectInput`, `DateRangeInput`, `MultiSelect`: every form field. Never hand-build an input.
   - `Select` (pick one in a form), `Dropdown` (the menu panel: icon, radio, checkbox, avatar, tag lists, with header and search) and `Menu` (⋮ actions). Never hand-build a dropdown.
   - `DatePicker` (date range or one date, with Start/End times; layouts `stacked`, `side`, `double`), `SlotPicker` (a date and one of its time slots, e.g. interview scheduling) and `Calendar` (the month grid alone). Never hand-build a calendar or time list. Dates read “8 Jun 2026”, times “10:00 AM”.

**Mobile:** every component works at 320–375px. Under 480px, `Dialog` (center → mobile-center, drawer → sheet), `ConfirmDialog`, `ButtonDock` (→ mobile-horizontal, three → mobile-vertical) and `NavHeader` (60px) switch to their Figma mobile variants automatically (`responsive={false}` opts out). In Figma mode, phone screens use the mobile variants directly: Popup › Mobile Bottom Drawer / Mobile center pop up, Confirmation › Platform = Mobile, Button Dock › Mobile horizontal / Mobile vertical, Nav-Header › 60px.
   - `AuthFlow`, `AuthDialog`, `OtpInput`: **whenever a screen needs the user to log in or verify their email or phone first, use `AuthFlow`** (or `AuthDialog` for a single step). Never design a new login or OTP popup.
   - `Avatar`, `AvatarGroup`, `AvatarWithText`
   - `Breadcrumb`
3. **Build only with these components and tokens.** If something isn't in the system, build it from tokens and existing pieces. Tell the user it's not a system component.
4. **Icons:** use `h(Icon, { name, set })`. The sets are `stroked` (default), `filled`, `custom`, `duotone` and `social`. List the names with `UnstopFigmaDS.iconNames(set)`. Never draw icons by hand. If no icon fits, use the closest and say so.
5. **Logo:** `h(Logo, { variant: "wordmark" | "mark" | "pro", tone: "brand" | "white" })`.
6. **Check before handing over.** Render the page and look at it for clipping, overlap and contrast. To browse every component, open `previews/index.html`.

---

## Figma mode (`unstop-figma-mode`)

Design only with the published library **💊 Unstop Design System**:
- File key `WFVo6VB03dpxhaYHcc3Dkc`
- Library key `lk-f123e7e3ad3c64a417b7006aa03665439254340f7a1bcddca6f78fda8afa0a2a6b3e8f90d9dadd455abbeb906595fc7edadf24f51aaf15e81b44a4997aa92f11`

### Hard rules
1. **Only approved, published library components, as linked instances.** Never detach. Never rebuild a component by hand that exists in the library.
2. **Never use a component whose name starts with "."**, or any component inside a section or frame whose name starts with "." (e.g. `.Chip ❌`, `.Left Icon`). A dot-named part nested inside an approved component is fine; leave it alone.
3. **Chips come only from the "New Chips and Selector" section.**
4. **Every fill, stroke and text colour is bound to a library variable** (e.g. `Blue/700`, `color/Text/Primary`, `Overlay-Alpha/Dark/100`). Never use raw hex.
5. **Set variant properties** (Type, Size, State, Rounded…) instead of overriding visuals. Buttons use `Rounded=Yes` unless asked otherwise.
6. **If a needed component doesn't exist in the library, stop.** List what's missing and ask before building anything custom. If the user approves a custom piece, build it from library variables and mark it clearly as not a library component.
7. **Use auto-layout** for every screen and section.

### Approved component sets (import by key)
| Component | Set key | Main properties |
|---|---|---|
| Buttons | `12a883303373581656f6b75d686b60ea9e1dbee4` | Type = Primary · Secondary · Tertiary · Text · Primary-Black · Success · Danger. Icon = No Icon · Left Icon · Right Icon. State. Size = Large · Large-Mobile · Medium · Small · Extra Small · Tiny. On mobile screens use Large-Mobile (48px, 14px label) instead of Large. Rounded. Text. |
| Button Dock | `3856a0267c8019f45e96d0303b5260ee532948a5` | Type = Two CTAs · Two CTAs Space Between · Right Aligned Two CTAs · Three CTAs · Single CTA · Mobile -horizontal-Buttons · Mobile -Vertical-Buttons. Use it for every dialog, drawer or wizard footer. |
| Split Button | `fdac6c583f2af7dc807847c5f4a6ae7f9b06c611` | Type = Primary · Secondary. State. Size. Rounded. |
| AI Button | `1335e08e1f32550b1996135c16a9601f944e454b` | Property 1 = Light · Dark. Property 2 = 32 · 40 · 48. Property 3 = Default · Hover · Disabled. Only for AI-powered actions. |
| Status Buttons | `4f572c99307debb0c95124356837c0ca5a47c9b2` | State. A filled red square button for destructive or status actions. |
| Timer BTN | `a86273dceb7f5956e987b8cbd65eb70278b93647` | Property 1 = 1 · 2 · 3. A countdown button (e.g. Resend OTP). |
| Popup | `9ca6cc285a1271e24f6c68e411cbebb798719ecc` | Type = Custom · Center Popup · Sidedrawer · Mobile Bottom Drawer · Confirmation popup · Mobile center pop up · Login. Nested size, header/footer and confirmation-type props live on the instance; set them, never detach. |
| Pop up | `00e4ed8fde529bb0a4e7cee0692ccb7b9e916b3b` | Custom popup. Top bar, Image, Image close (default off), Input, Warning note, Checkbox. Property 1 = Web · Mobile. Body is exposed. |
| Body | `6e6df121ec762b3ee8900829128a5182ddec0508` | Popup heading block. Head Icon. Close. Align = Center · Left. Type = Web · Mobile. |
| Nav-Header | `f86838b22092c9dfa074bd675d47b16c8cee0f47` | Height = 70 · 60. Title 18px SemiBold by default (web and mobile). Type = Both Icons · Left Icon · Right Icon · No Icon. Divider. |
| Left icon | `79f3fc559da0ca10d060e9b3409b2d8654337ed6` | Type = Icon · Logo. Size = 40 · 32. |
| Icon button | `b067afca847bef533339c10e861c95fe40e53e71` | The back and close icons in Nav-Header. Comes in through Nav-Header and Left icon; swap the icon, don't rebuild. |
| Popup → Type=Login | `9ca6cc285a1271e24f6c68e411cbebb798719ecc` | For any login or verification step, insert the `Popup` set with Type = Login and switch the nested `.Login` step (Selection · Login · OTP Verify). Don't detach or rebuild it. |
| Tab | `81845571258a760b972925b2ddff3e7a35260121` | Property 1 = Underline (page/section navigation) · Frame (segmented switch). Set the nested Menu Tab-1 / .Tabs-Frame count, height and text size on the instance; hide extra items rather than detaching. |
| Input | `15c1cec55caf3eebe2fe5bf08a5aca2b209c3b18` | Type = Text Field · Text Editor · Multi-selection · Date range · Select + Text · Phone. Show Label, Show Hint, Hint. Set the nested label (Asterisk, Info off by default) and field (Height 48/40/32, State, icons) on the instance. Password = right icon `visibility`/`visibility_off`; verified = right icon `verified`; character count goes in the hint. |
| Multi-selection | `0228c0db46007fd416ad7f4235cf4ae74cd2cbd7` | Size 48/40/32, State, Text size (use 14px). Usually used through Input Type = Multi-selection. |
| Drop-down | `d061e85fddc084c2d2ca9926cf3e5431c3482b4e` | Header, Search, Size 14/12, Slot. The list is nested `.Drop-down-type` (Type: Radio · Checkbox · Avatar · Tag · Icon). To add options, duplicate a row in the Slot or insert Drop-down-item into it. Never detach. |
| Drop-down-item | `29adf27f02dde0782982e376f136ea891cea502c` | One option row, only inside a Drop-down Slot. State: Default · Hover · Selected · Disabled; Description, Tag, Left/Right icon, Right text (grey note right after the title, off by default). |
| Calendar | `ee98d3c98d8f693648980d3d67862c2ad57e8ae8` | Type: Single-calendar-1 (range, fields below) · Single-Calendar-2 (time panel right) · Double-Calendar · With-Slots (slots are Chips 48px / 14px, chosen one Selected-Outline) · Mobile (bottom sheet) · Only-Calendar-overlay · Time-Selection-overlay. Chips / Duration toggles. Use for any date, date-range or slot picking. Dates “8 Jun 2026”, times “10:00 AM”, CTA “Apply”. |
| Time dropdown | `7d48a6d5d7ddb667e5e3fd915320bd618061f2e5` | The list under a time field. Type Default (Start time, plain) · Cal.-hours (End time: Drop-down-item “Right text” after the time, “9:30 AM (30 mins)”), Size 14/12, Header, Search, Slot (chosen time = Selected). |
| Chips (choice) | `d645e2f3c5ddcb7f5b7ece2908eddbd9559fd54d` | Size = 28–48px. Font = 12 · 14px. State, incl. Selected-Outline and Selected-Filled. Left/Right Icon. Count. |
| Filter-Chip | `16a9770f1d0fb50a52f6bb05ebef99451cc5d416` | Size = 28 · 32px. State. Label. Count. |
| input-Chip | `fe13ee58ffc6108516d26d9f572dbbb85912492d` | Size = 24 · 28 · 32px. State. Label. Count. |
| Individual Avatar | `3077e6990f69f64272e2f7f1cea50bdfb79077c0` | Color. Theme. Size. Rounded = Yes (person) or No (company). |
| Individual Placeholder Avatar | `017954199f6f78f3cde1eb510e39c5fb53b835a2` | Theme. Size. Rounded. |
| Image Avatar | `dffa01d896b084f2b90fca24a7bec2e22fcf7232` | Image. Size. Rounded. |
| Grouped Avatar | `395bda61e40a89f9526eafac1d56947d0d041788` | Type. Size. |
| Avatar with name | `685bf6ad103dd81b53e66a2f4d48126ab3ab6916` | Name. Subtext. Type. Avatar Size. |
| Breadcrumb Default | `d0939e23dc2ae0cda60c9a10279af19b8d08cdb1` | No. of Menu. Size. |

**Popups, drawers and dialogs in Figma:** always insert a `Popup` (or `Pop up`) instance and set its Type and nested properties. Its header is `Nav-Header` and its footer is always a `Button Dock` instance whose buttons come from `Buttons`. Never draw a footer or header by hand, and never place loose buttons at the bottom of a popup. Close (✕) buttons are always an `Icon button` with the `cut, cross, close` icon. **Only one ✕ per popup, always at its top-right corner.** With the top bar on, the ✕ is the Nav-Header's and `Image close` stays off. With the top bar off and an image on, turn `Image close` on. With neither, turn on the nested Body's `Close`. Confirmation popups already show one. Fields are always `Input`, never `.Input`. In code, the same rule applies: `Dialog` and `ConfirmDialog` with `NavHeader` and the `footer` (ButtonDock) prop. The backdrop is `alpha-dark-800` (60%).

- **Icons:** grey icon components from the Icons page. Recolour them only by binding to `color/Icon/*` variables. Don't use the "Blue" icon copies.
- **Other components:** for anything not listed, run `search_design_system` scoped to the library key. Check the result's location against rule 2 before using it. If you're unsure whether it's approved, ask.

### Workflow
1. Create a Figma session. Load the `figma-use` skill, plus `figma-generate-design` for screens.
2. Confirm the target file. Use the one the user gives, or create a new file if they ask. Check that the Unstop library is enabled there (`get_libraries`).
3. Plan the screen. List the library components each part uses and any gaps (rule 6).
4. Build in auto-layout with imported instances. Set variant and text properties, and bind colours to variables.
5. Screenshot the result and check it: no detached instances, no unbound colours, no dot-named components, nothing clipped. Fix anything wrong before handing over.
6. Report what was used, and any gaps or custom pieces.
