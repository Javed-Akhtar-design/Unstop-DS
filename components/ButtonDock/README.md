# ButtonDock

The footer action bar at the bottom of dialogs, drawers, wizards and pages. It holds the primary, secondary and tertiary buttons in a fixed layout, so actions sit in the same place everywhere.

## Layouts (from the Figma "Button Dock" variants)
| `layout` | Figma variant | Buttons | Use it for |
|---|---|---|---|
| `two` (default) | Two CTAs | secondary + primary, equal width, filling the row | Standard desktop dialogs ("Cancel", "Save changes") |
| `two-between` | Two CTAs Space Between | secondary on the left, primary on the right, both at natural width | Back/next style flows |
| `two-right` | Right Aligned Two CTAs | tertiary (or secondary) + primary, grouped on the right | Page modals ("Cancel", "Confirm submit") |
| `three` | Three CTAs | tertiary on the left; secondary + primary on the right (20px apart) | Multi-step wizards ("Back to step 1", "Save draft", "Continue") |
| `single` | Single CTA | one full-width primary | Acknowledge screens ("Ok, got it") |
| `mobile-horizontal` | Mobile – horizontal | secondary + primary, equal width, with 16px padding | Compact mobile sheets |
| `mobile-vertical` | Mobile – Vertical | full-width stack: **secondary on top**, then primary, then tertiary, with 16px padding | Mobile, or any button label over ~12 characters |

## Spec (from Figma and its documentation)
- **Container:** `surface-white` with a 0.5px `stroke-primary` top border.
- **Height:** 80px for every single-row dock, web and mobile. That's 16px top and bottom around the 48px buttons, with side padding of 24px on web and 16px on mobile. `mobile-vertical` grows with its stack (192px for three buttons).
- **Gap:** 8px between buttons. In `three`, there are 20px between the tertiary and the right-hand group.
- **Buttons:** Large (48px) and pill-shaped. The primary has the outermost spot: rightmost on desktop.

## Props
| Prop | Values | Default |
|---|---|---|
| `layout` | see Layouts | `two` |
| `primary`, `secondary`, `tertiary` | `{ label, ...Button props }` (e.g. `leftIcon`, `onClick`, `disabled`, `loading`, or `variant: "danger", solid: true`) | — |
| `sticky` | Pins the dock to the bottom of a scrolling container | `false` |
| `label` | Accessible group label | "Actions" |

## Rules (from the Figma documentation)
- **One primary per dock.** Never pair two primaries.
- **Primary takes the outer edge:** rightmost on desktop. On mobile stacks the order is fixed: secondary on top, then primary (confirmed by Javed, 26 Nov).
- **Switch to `mobile-vertical` when labels run over about 12 characters**, so they don't truncate.
- **Don't change the 8px gap.** Avoid text-type buttons in crowded docks.
- **Destructive confirm:** `two-right` with `primary: { label, variant: "danger", solid: true }` and a tertiary Cancel.


**Mobile:** under 480px wide, `two`, `two-between` and `two-right` switch to `mobile-horizontal`, and `three` switches to `mobile-vertical` (secondary, primary, then the text action). `single` stays full width. Pass `responsive={false}` to keep the desktop layout.
