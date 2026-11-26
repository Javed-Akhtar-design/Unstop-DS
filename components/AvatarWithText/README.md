# AvatarWithText

An avatar beside a name and an optional line of subtext, such as an email, role, location or company size, for people and companies.

## Props
| Prop | Values | Default |
|---|---|---|
| `name` | Primary line (semibold, `text-primary`) | — |
| `subtext` | Secondary line (medium, `text-secondary`). Hidden at 16 and 20px. | — |
| `type` | `"person"` · `"company"` | `"person"` |
| `src`, `color`, `tone`, `shape`, `status`, `alt` | Passed through to **Avatar** | — |
| `size` | Avatar size: `16` – `144` | `40` |
| `ring` | Blue ring on the avatar | on for people with a name or photo at 20px and above. Off for companies and placeholders. |
| `avatarName` | Name to build initials from, if it differs from `name`. Pass `""` to force the placeholder. | `name` |
| `trailing` | Optional element pushed to the right edge, such as a button or tag | — |

## Type scale (from Figma)
| Avatar | Gap | Name | Subtext |
|---|---|---|---|
| 16 | 6px | 10px | — |
| 20 | 6px | 12px | — |
| 24 | 8px | 12px | 10px |
| 32 | 12px | 14px | 12px |
| 40 | 12px | 16px | 12px |
| 48 | 12px | 18px | 14px |

The 56, 96 and 144 rows (18/14, 24/16, 28/18) are not in Figma. They extend the scale.

## What you provide
The name and an optional subtext. Long text truncates with an ellipsis, so give the row a width.
