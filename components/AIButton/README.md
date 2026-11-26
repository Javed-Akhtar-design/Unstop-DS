# AIButton

The entry point for AI-powered actions, e.g. "Source Talents", "Generate with AI" or "Summarise". It's a pill with the purple→pink brand gradient, the AI sparkle icon (`user-star-ai-gen`) and a soft shine that sweeps across it.

## Tones (from Figma "AI Button", 18 variants)
- **`light`** (default): white with a 6% gradient tint, `text-primary` label and a gradient-filled icon. Use it inline, next to other buttons or in toolbars.
- **`dark`**: the full gradient (`purple-700` → `pink-700`, 135°) with white label and icon. Use it for hero and feature callouts, at most one per view.
- **Hover:** the system tint. Light gets `alpha-dark-100` plus Figma's 0.5px gradient hairline. Dark gets `alpha-dark-200`.
- **Disabled:** `grey-50` fill, gradient hairline, `grey-500` text and an icon at 40% opacity.
- **Shine (Figma "Highlight"):** a blurred white streak sweeps across about every 3 seconds. It pauses on hover and disabled, and turns off when the user prefers reduced motion. Turn it off with `shine: false`.

## Sizes
| `size` | Height | Side padding |
|---|---|---|
| 32 | 32 | 8 |
| 40 (default) | 40 | 12 |
| 48 | 48 | 16 |

The icon is 18px, the gap 4px and the label Inter Medium 12px at every size.

## Props
`children` / `label`, `tone` (`light` · `dark`), `size` (32 · 40 · 48), `disabled`, `shine` (default `true`), `onClick`.

## Rules
- Only for actions that actually use AI. Keep the gradient as the AI signal, and don't reuse it for other buttons.
- Use no more than one `dark` AI button per screen.
