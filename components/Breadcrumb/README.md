# Breadcrumb

Shows where the current page sits in the hierarchy. It starts with a home icon, earlier levels are grey links, and the current page is in semibold.

## When to use
Use it at the top of nested pages, such as Competitions › Hackathons › an event › a round, or in dashboard sections and settings sub-pages. Don't use it on top-level pages or in single-step flows like the test-taking screens.

## Props
| Prop | Values | Default |
|---|---|---|
| `items` | `[{ label, href, onClick }]`. The last item is the current page and is not a link. | `[]` |
| `size` | `12` · `14` (text size; the home icon is 16 / 18px) | `12` |
| `showHome` | Show the home icon first | `true` |
| `homeHref`, `onHome`, `homeLabel` | Where home goes and its accessible label | `"/"`, —, `"Home"` |
| `maxItems` | Collapse long trails to first item, "…", and the last `maxItems − 1` items | off |
| `label` | `aria-label` of the nav | `"Breadcrumb"` |

## Anatomy (from Figma)
- Each crumb is a 24px-tall chip with 4px horizontal padding and 4px radius, spaced 4px apart.
- **Links:** Inter Medium, `text-secondary`.
- **Current page:** Inter SemiBold, `text-primary`.
- **Hover:** `alpha-dark-100` fill (black at 4%) with `text-primary` text. **Pressed:** `grey-100` (nearest token to Figma's #EBEDF1).
- **Separator:** a thin slanted slash in `stroke-primary`, 14px tall at 12px text and 16px tall at 14px text.
- **Home icon:** `icon-secondary`.
- **Focus:** a 2px `stroke-blue` outline.

## What you provide
The trail labels and links. Keep each label short (1–3 words) and match the page titles. Use 12px in dense dashboards and 14px on public pages.
