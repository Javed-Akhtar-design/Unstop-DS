# Icon

Renders an icon from Unstop's Figma library: 746 icons in five sets, drawn on a 24px grid. Icons take their colour from the surrounding text, so any colour token works.

## Sets
| `set` | Count | What it is | Colour |
|---|---|---|---|
| `stroked` (default) | 243 | Outline icons, the everyday UI set | one colour (`color`) |
| `filled` | 194 | Solid versions, for selected or active states | one colour |
| `custom` | 158 | Arrows, chevrons, menus, checks, drag handles and other UI glyphs | one colour (3 icons keep their own red, purple and pink) |
| `duotone` | 109 | Two-tone illustrations for empty states, cards, feature tiles and category tiles | `color` for the outline, `duoColor` for the fill |
| `social` | 42 | Brand and social marks (`-2` names are the full-colour badge versions) | keep their own brand colours |

Browse and search all of them in the preview, and click an icon to copy its code.

## Props
| Prop | Values | Default |
|---|---|---|
| `name` | Icon name from the library, e.g. `"home"`, `"bookmark-add"`, `"arrow-right-drop"` | — |
| `set` | `stroked` · `filled` · `custom` · `duotone` · `social` | `stroked`. If the name isn't in that set, it falls back to any set that has it. |
| `size` | Pixel size; 16, 20 and 24 are the common ones | `24` |
| `color` | A token name (`icon-primary`, `icon-blue`, `dark-blue-700`), a CSS variable, or any CSS colour | `icon-primary` |
| `duoColor` | Duotone fill colour, the same format as `color` | `grey-100` (#EDEDED, as in Figma) |
| `title` | Accessible label. Without it, the icon is decorative (`aria-hidden`). | — |

## Usage
```js
h(Icon, { name: "home" })                                        // stroked, icon-primary, 24px
h(Icon, { name: "bookmark", set: "filled", color: "icon-blue" }) // active state
h(Icon, { name: "arrow-right-drop", set: "custom", size: 16 })
h(Icon, { name: "competition-trophy", set: "duotone", color: "icon-blue", duoColor: "blue-100", size: 48 })
h(Icon, { name: "linkedin-2", set: "social", title: "LinkedIn" })
```

## Rules
- **Colour with tokens:** `icon-primary` by default, `icon-secondary` for inactive, `icon-blue` for interactive or selected, and `icon-white` on solid fills. Stroked to filled is the usual inactive-to-active switch, for example in tab bars and bookmarks.
- **Duotone pairs:** keep the fill a light step of the outline's hue: `icon-primary` + `grey-100` (default), `icon-blue` + `blue-100`, `dark-blue-700` + `dark-blue-100`, `purple-700` + `purple-100`. Use duotone at 32px and above, where the second tone reads.
- **Icon-only buttons** need a `title` (or a label on the button). Decorative icons next to text don't.
- **Missing name:** the icon renders as a dashed box, so it's easy to spot in a mockup.
