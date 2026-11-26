# AvatarGroup

An overlapping stack of people or companies, such as team members, applicants or partner companies, with a +N chip for the rest.

## Props
| Prop | Values | Default |
|---|---|---|
| `items` | Array of `{ name, src, color, tone, status }` | `[]` |
| `max` | How many avatars to show before the +N chip | `3` |
| `type` | `"person"` (round) · `"company"` (square) | `"person"` |
| `size` | `16` – `144` | `40` |
| `tone` | `"light"` · `"dark"`, used for any item without its own `tone` | `"light"` |
| `color` | Fallback colour for items without one | picked from each name |
| `label` | Accessible label for the group | "N people" / "N companies" |

## Spacing (from Figma)
Each avatar overlaps the one before it, and later avatars sit on top. A white ring (`surface-white`) separates them.

| Size | Overlap | Ring |
|---|---|---|
| 16 | 8px | 1px |
| 20 | 10px | 1px |
| 24 | 12px | 1px |
| 32 | 10px | 2px |
| 40 | 18px | 2px |
| 48 | 24px | 2.5px |
| 56 | 28px | 3px |

## What you provide
The list of people or companies and a `max` that fits the space. The +N chip uses the grey light tone. At 16–20px it shows only "+".

## Rules
- Keep one `type` per group. Don't mix people and companies.
- Three to five visible items is the sweet spot. Beyond that, raise the +N count rather than `max`.
- The white ring assumes a white background. On a coloured surface, pass each item a matching ring with `style`.
