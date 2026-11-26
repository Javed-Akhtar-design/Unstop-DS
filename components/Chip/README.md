# Chip

Compact pill for choosing, filtering and showing entered values, in three types that match Figma's **New Chips and Selector** section.

## Types
| `variant` | Figma component | Use it for | Selected look |
|---|---|---|---|
| `choice` (default) | **Chips** | Picking options: interests, degree, skills on onboarding and profile forms; quick replies | `selectedStyle: "outline"` (default): `blue-50` fill, 1.5px `blue-700` border, `blue-700` SemiBold text. `"filled"`: `grey-1300` fill, white SemiBold text. |
| `filter` | **Filter-Chip** | Active filters above lists and search results, usually with a `count` | `blue-50` fill, `blue-700` border, text stays `text-primary` |
| `input` | **input-Chip** | Values the user entered: skills, emails, tags. Usually removable. Corners are 8px, not pill. | Same as filter |

## States (from Figma)
- **Default:** `surface-white` fill, `stroke-primary` border (1px for choice, 0.5px for filter and input), `text-primary` Inter Medium.
- **Hover:** `alpha-dark-100` tint (the system hover rule) plus a `stroke-secondary` border. Selected chips keep their border. Filled selected chips hover with `alpha-light-200`.
- **Disabled:** `grey-500` text and icons, no interaction. Selected and disabled shows the selected look at 60% opacity for outline, 40% for filled.

## Sizes (from Figma)
| Type | Heights | Side padding | Gap | Text |
|---|---|---|---|---|
| choice | 28 · 32 · 40 · 48 | 12 · 12 · 16 · 20 | 4 (6 with 14px text) | 12. Use `font: 14` at 40 and 48 |
| filter | 28 · 32 | 12 | 2 | 12 |
| input | 24 · 28 · 32 | 8 · 12 · 12 | 2 | 10 at 24, otherwise 12 |

Icon size follows the Figma doc: 14px icons with 12px text on 24 and 28px chips, 16px icons on 32, 40 and 48px chips, and 18px icons with 14px text.

## Props
| Prop | Values | Default |
|---|---|---|
| `children` / `label` | Label text (keep it short) | — |
| `variant` | `choice` · `filter` · `input` | `choice` |
| `size` | see Sizes | 32 for choice, 28 for filter and input |
| `font` | `14` for choice at 40 or 48px | 12 |
| `selected` | boolean | `false` |
| `selectedStyle` | `outline` · `filled` (choice only) | `outline` |
| `disabled` | boolean | `false` |
| `leftIcon` | An icon name from the library or an element | — |
| `count` | A number, shown as `(n)` in `grey-500` | — |
| `onRemove` / `removable` | Adds the trailing ✕ (`cut-cross-close`, `icon-secondary`) | — |
| `onClick` | Toggle handler (choice and filter render as `<button aria-pressed>`) | — |

## Rules (from the Figma documentation)
- Keep labels short and scannable. Chips aren't a replacement for buttons, tabs or long content.
- **Don't mix outline and filled selection in one group.** Pick one per choice group.
- Hide count and icons when they don't add meaning.
- Don't use a disabled chip for a removable value. Hover is never a persistent state.
