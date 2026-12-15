# Dropdown, Select, Menu

Figma: **Drop-down** (`12340:22219`, page *Dropdown ✅*). It's built with slots: the list inside is `.Drop-down-type` (Type: Radio · Checkbox · Avatar · Tag · Icon, Size 14/12), and each row is **Drop-down-item**. Every component has a description in Figma explaining how to add options. In short:
- **Add options:** select the Slot and duplicate a row (⌘D), or search "Drop-down-item" in Assets and drag it into the Slot. Every type has its own slot.
- **Change the list style:** set the nested `.Drop-down-type` Type.

## Dropdown (the panel)
288 wide, radius 12, 0.5px `stroke-primary` border, shadow `0 8px 24px rgba(0,0,0,.1)`.
- **Header** (`header`): 40px tall, title 12 SemiBold. Optional back arrow (`onBack`) and a right action (`action`: an icon such as + add, or text such as "Clear").
- **Search** (`search`): 40px tall with a divider underneath. It filters by label and description.
- **List:** 6px padding.
- **Rows:** padding 10, radius 8. Height is 40 at 14px and 36 at 12px. Icons are 20 / 16px. The description is 12px `grey-500`.

| `type` | Leading element | Picks |
|---|---|---|
| `icon` (default) | 20px icon | one; selected = `blue-50` + blue ✓ |
| `radio` | radio | one |
| `checkbox` | checkbox | many |
| `avatar` | 24px Avatar (+ description) | one; ✓ when selected |
| `tag` | checkbox + coloured tag (`color`: red · yellow · green · blue · grey) | many |

- **Right text** (`meta`): an optional grey note right after the label, e.g. “9:30 AM (30 mins)”. Figma: Drop-down-item “Right text” (off by default) and “Right text value”.
- **Row states:** hover `alpha-dark-100`, disabled `grey-500`. `danger` makes the row red.
- **Sections:** `sections=[{title, items}]` adds group labels; `dividers` adds lines between groups.
- **Keyboard:** ↑ ↓ Home End to move, Enter to pick, Esc to close.

## Select
A form field (same shell as Input: label, hint, error, 48/40/32) that opens the Dropdown underneath.
- It supports `search`, `sections`, a `type` for the list, and `leftIcon`. The chosen option's icon shows in the field.
- ↓ opens it; picking an option closes it and returns focus to the field.
- Use **MultiSelect** to pick many.

## Menu
An action menu that opens from any trigger. The default trigger is a ⋮ tertiary icon button.

`items=[{label, icon, onClick, danger, disabled}]`, `align` = `end` (default) or `start`. It closes when an item is picked, on Esc, or on a click outside.

```jsx
<Select label="Graduation year" options={["2025","2026","2027"]} />
<Select label="City" search="Search city" sections={[{ title: "Popular", items: ["Delhi","Mumbai"] }]} />
<Menu items={[{ label: "View profile", icon: "user-circle" }, { label: "Remove", icon: "delete", danger: true }]} />
<Dropdown type="checkbox" header={{ title: "Status", action: { label: "Clear" } }} items={statuses} />
```
