# SplitButton

A main action and a small dropdown action joined in one pill, e.g. "Publish ▾" or "Export ▾". The label runs the default action, and the square icon half opens more options.

## Variants (from Figma "Split Button", 70 variants)
- **`primary`** (default): two `blue-700` halves separated by a 1px white gap.
- **`secondary`**: a white pill with a `stroke-secondary` outline and a `stroke-primary` divider.
- **Sizes:** `large`, `medium`, `small`, `xsmall` and `tiny`, the same heights as Button. The icon half is always a square.
- **Shape:** pill by default. `rounded: false` gives the square corners.
- **States:** default, label hover, icon hover and disabled. Each half hovers on its own with the system tint: `alpha-dark-200` on primary, as on every filled button, and `alpha-dark-100` on secondary. Figma matches this (updated 26 Nov).

## Props
| Prop | Values | Default |
|---|---|---|
| `children` / `label` | Main action text | — |
| `variant` | `primary` · `secondary` | `primary` |
| `size` | `large` … `tiny` | `large` |
| `rounded` | boolean | `true` |
| `onClick` | Main action | — |
| `icon` | Icon for the second half | `arrow-down-drop` |
| `onIconClick`, `iconLabel` | Dropdown action and its accessible label | —, "More options" |
| `leftIcon` | Optional icon before the label | — |
| `disabled` | Disables both halves | `false` |

## Rules
- Use it only when there's one clear default action plus a few related ones (Publish / Schedule / Save as draft). If all the options are equal, use a plain button with a menu instead.
- One primary split button per view, the same as the one-primary rule.
