# Avatar

Shows one person or one company as initials, a photo or logo, or a placeholder. People are round and companies are square.

## When to use
- **`type="person"`** (default): candidates, users, recruiters, mentors. Round by default.
- **`type="company"`**: companies, colleges, organisers. Square by default, with corner radius scaled to size (4px at 16–24, 6px at 32, 8px at 40–48, 11.2px at 56, 19.2px at 96, 28px at 144).
- Use `shape` only to override that default, for example a square photo in a gallery.

## Props
| Prop | Values | Default |
|---|---|---|
| `type` | `"person"` · `"company"` | `"person"` |
| `name` | Full name. Initials come from the first and last word: 2 letters at 32px and above, 1 letter at 24px and below. | — |
| `src` | Photo URL (person, `object-fit: cover`) or logo URL (company, `contain` on white with 12% padding) | — |
| `size` | `16` `20` `24` `32` `40` `48` `56` `96` `144` | `40` |
| `color` | each maps to a palette scale (`light-blue` → `blue-*`): `dark-blue` `yellow` `light-blue` `green` `red` `orange` `pink` `purple` `grey` | picked from `name`, so the same name always gets the same colour |
| `tone` | `"light"` (soft fill, dark text) · `"dark"` (solid fill, white text) | `"light"` |
| `shape` | `"round"` · `"square"` | from `type` |
| `status` | `"online"` · `"away"` · `"busy"` (24px and above) | — |
| `ring` | Blue selection ring (`blue-700` with a white gap) | `false` |
| `alt` | Accessible label. Required for logos. | `name` |

With no `name` and no `src`, the avatar is a **placeholder**: a person glyph, or a building glyph for companies, on `grey-100` with an `icon-tertiary` glyph (light tone) or `grey-1100` with an `icon-white` glyph (dark tone).

## What you provide
The name, a photo or logo URL if there is one, and a size that matches the row height. Logos should be square-ish PNG or SVG files with transparent backgrounds.

## Rules
- Use the light tone in dense lists and tables. Use the dark tone for single, prominent avatars such as profile headers and a nav-bar avatar.
- In the dark tone, green, orange and pink fills with white initials are below 4.5:1 contrast (2.4, 2.2 and 3.8:1), and yellow light-tone initials are 4.0:1. These match Figma's colours. For green, orange and pink at small sizes, prefer the light tone.
- Never stretch a logo to fill the square. The 12% padding keeps marks from touching the edge.
