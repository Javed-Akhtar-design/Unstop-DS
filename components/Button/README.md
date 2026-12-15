# Button

Unstop's action button: seven types, five sizes and five states, with optional left or right icons from the icon library. It is rounded (pill) by default, which is the shape Unstop normally uses.

## Types
| `variant` | Look | Use it for |
|---|---|---|
| `primary` (default) | `blue-700` fill, white text | The single main action on a screen or section: Register, Apply, Submit, Continue |
| `secondary` | White, `stroke-primary` border, `text-primary` | The alternative next to a primary: Cancel, Back, Save draft |
| `tertiary` | No border, white until hover | Low-emphasis actions in toolbars, cards and table rows |
| `text` | `blue-700` text only | Inline links and "View all"-style actions. Add `underline` inside running text. |
| `black` | `grey-1250` fill, white text | Strong neutral calls to action on marketing pages and dark-themed promos |
| `success` | Outline: `green-800` border, `green-900` text | Positive confirmations: Approve, Accept, Mark complete |
| `danger` | Outline: `red-700` border and text | Destructive or negative actions: Remove, Reject, Leave |
| `success` + `solid` | `green-900` fill, white text (**added, not in Figma**) | When the positive action is the primary one, e.g. Approve in an approval modal |
| `danger` + `solid` | `red-700` fill, white text (**added, not in Figma**) | The confirm button of a destructive dialog, e.g. Delete account |

## States (from Figma)
- **Hover:** a tint over the button's own fill.
  - Filled colour buttons (`primary`, and solid `success` / `danger`): `alpha-dark-200` (black at 10%).
  - Outline, plain and text buttons: `alpha-dark-100` (black at 4%).
  - `black`: `alpha-light-200` (white at 10%), because a dark tint can't show on near-black. Text buttons show it as a light chip behind the label. (Javed, 26 Nov: hover should be subtle and the same everywhere.)
- **Pressed:**
  - Primary: `dark-blue-700`. Black: `alpha-light-300` overlay (white at 18%).
  - Secondary and tertiary: `grey-100`.
  - Success: `green-100`. Danger: `red-100`.
  - Text: `dark-blue-700`.
- **Loading:** a spinner replaces the content, and the button keeps its width and colours.
- **Disabled:**
  - Filled and outline types: `surface-dark-grey` fill with `grey-500` text.
  - Secondary: keeps its white fill and border.
  - Tertiary and text: just `grey-500` text.
- **Focus:** a 2px `stroke-blue` outline.

The solid success and danger buttons follow the primary pattern. Pressed gets darker: `green-900` → `green-1100`, and `red-700` → `red-900`. White text meets 4.5:1 on all of them. `green-800` was skipped as a fill because white text on it is only 3.65:1.

## Sizes (from Figma)
| `size` | Height | Padding (no icon / icon side / other side) | Gap | Text | Icon |
|---|---|---|---|---|---|
| `large` (default) | 48 | 24 / 16 / 20 | 6 | 16 | 24 |
| `medium` | 40 | 20 / 12 / 16 | 6 | 14 | 20 |
| `small` | 32 | 12 / 8 / 12 | 4 | 12 | 18 |
| `xsmall` | 28 | 10 / 6 / 10 | 4 | 12 | 16 |
| `tiny` | 24 | 8 / 4 / 8 | 2 | 10 | 14 |
| `large-mobile` | 48 | 24 / 16 / 20 | 6 | **14** | 24 |

**Large-Mobile** (Figma Size = Large-Mobile, Dec 15): the same 48px button with a 14px label, because 16px looks too big next to the rest of a mobile screen. Every type has it (primary, secondary, tertiary, text, black, success, danger), with every icon, state and shape. In code a `large` button switches to it automatically under 480px; `responsive={false}` keeps 16px, and `size="large-mobile"` forces it. SplitButton follows the same rule. Mobile Button Docks use it in Figma too.

Text is Inter Medium with a line height of 1.3. With `rounded: false`, the corner radius is 12 / 8 / 8 / 4 / 4.

## Props
| Prop | Values | Default |
|---|---|---|
| `children` | Label text | — |
| `variant` | see Types | `primary` |
| `solid` | `true` for filled `success` / `danger` | `false` |
| `size` | `large` · `medium` · `small` · `xsmall` · `tiny` | `large` |
| `rounded` | `false` for Figma's square variant | `true` |
| `leftIcon`, `rightIcon` | An icon name from the library (`"add"`, `"arrow-right"`, `"share"` …) or an element | — |
| `loading`, `disabled` | booleans | `false` |
| `fullWidth` | Stretch to the container (mobile CTAs) | `false` |
| `underline` | Underline the label (`text` only) | `false` |
| `href` | Renders an `<a>` | — |
| `ariaLabel` | Required for icon-only buttons | — |
| `countdown` | `{ seconds, remaining?, onDone? }`. A timer overlay shrinks across the button, and "(NN)" follows the label. Without `remaining` it runs by itself and calls `onDone` at 0. | — |
| `state` | `hover` · `pressed`. Forces the look, for specs and previews only. | — |

## Rules
- **One primary per view.** Pair it with `secondary` or `tertiary`, never with a second primary.
- **Mobile and test-taking:** full-width `large` primary pinned to the bottom of the screen. Use `medium` in dense dashboards, and `small` or `xsmall` in table rows and cards.
- **Icon-only buttons** are square (height × height) and need `ariaLabel`.
- **Confirming a destructive action:** `danger` + `solid` for the confirm, with a `secondary` Cancel next to it.

## Countdown (Figma "Timer" and "Timer BTN")
For timed actions like "Resend OTP (30)", "Next question (03)" or auto-advance:
- `h(Button, { variant: "black", countdown: { seconds: 30, onDone } }, "Resend OTP")`.
- The overlay is `alpha-light-300` on filled buttons and `alpha-dark-200` on secondary, tertiary and outline ones. It shrinks from full to empty.
- The count uses tabular numbers so the width doesn't jump.

## Status button (Figma "Status Buttons")
Figma's Status Buttons is a filled red, square button. Here that's `h(Button, { variant: "danger", solid: true, rounded: false }, "Label")`, with states following the system rules.
