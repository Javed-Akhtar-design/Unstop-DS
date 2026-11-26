# Logo

The Unstop logo in three forms, in brand blue (`dark-blue-700`, #1C4980) or white. The letters are see-through cut-outs, so the background shows through them.

## Variants
| `variant` | Shape | Default height | Use it for |
|---|---|---|---|
| `wordmark` (default) | "un" disc + "stop", 60 × 24 | 24px | Nav bars, headers, footers, emails, login and sign-up screens |
| `mark` | "un" disc only, 24 × 24 | 24px | App icon spots, favicons, collapsed sidebars, avatars for Unstop itself, tight mobile headers |
| `pro` | Wordmark + "pro" badge, 373 × 115 | 32px | Unstop Pro surfaces only: Pro landing pages, upgrade prompts, Pro-only headers |

## Props
| Prop | Values | Default |
|---|---|---|
| `variant` | `wordmark` · `mark` · `pro` | `wordmark` |
| `tone` | `brand` (dark-blue-700) · `white` | `brand` |
| `height` | Pixel height. The width follows the logo's proportions. | 24, or 32 for `pro` |
| `title` | Accessible label | "Unstop" / "Unstop Pro" |

## Rules
- **Two colours only:** brand blue on white or light surfaces (`surface-white`, `surface-grey`, `dark-blue-50`/`100`), and white on `dark-blue-700` or darker, photos, or other dark fills. Don't recolour it to accent hues, and don't put the brand version on mid-tone backgrounds.
- **Minimum size:** 16px tall for the mark, 20px for the wordmark, 24px for pro, so the cut-out letters stay legible.
- **Clear space:** keep at least half the logo's height free on every side. Don't add outlines, shadows or a background shape behind it, because the disc already does that job.
- Use `<Logo>` in mockups. For files to hand to others, download the SVGs from **Assets › Logos**.
