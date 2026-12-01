# Tabs

Figma: **Tab** set (`11233:25934`, page *Tabs ✅*), Property 1 = **Underline** (via `Menu Tab-1`) or **Frame** (via `.Tabs-Frame`). The dot-named item sets (`.Tab menu items-1❌`, `.Tab-item`) are internals; their options are props here.

```jsx
<Tabs items={[{ id: "all", label: "All", count: 24 }, { id: "live", label: "Live", count: 8 }]} value={tab} onChange={setTab} />
<Tabs variant="frame" fullWidth items={[{ id: "c", label: "I'm a Candidate" }, { id: "e", label: "I'm an Employer" }]} />
```

`items`: `{ id, label, icon?, rightIcon?, count?, disabled? }`. Controlled (`value` + `onChange`) or uncontrolled (`defaultValue`). Arrow keys move between tabs, skipping disabled ones. Renders `role="tablist"` / `role="tab"`; pass `idPrefix` to link panels (`{idPrefix}-panel-{id}`).

| | Underline (default) | Frame |
|---|---|---|
| Use for | Page or section navigation | Switching views or options in a small space: filters, toggles, the login role switch |
| `height` | 40 · **48** · 56 · 70 | 32 · **40** · 48 |
| `size` (text) | **14** · 12 | **14** · 12 |
| Container | Bottom 1px `stroke-primary` | `grey-50` fill, 0.5px `alpha-dark-100` border, r10, padding 2 (4 at 48) |
| Default | `text-secondary` Medium, count `grey-500` | `text-primary` Medium |
| Hover | Pill r8 `alpha-dark-100`, text `text-primary` | `alpha-dark-100` |
| Pressed | `alpha-dark-200` | `alpha-dark-200` |
| Selected | `text-primary` SemiBold + 3px `blue-700` bar (top radius 4) | White pill r8, shadow `0 2px 12px alpha-dark-100` |
| Disabled | `grey-500` | `grey-500` |

Icons are 18px at 14px text and 16px at 12px. `fullWidth` stretches Frame tabs equally. `fade` adds the Figma "Side fade" to the right edge when the tabs scroll.

Notes: the Underline divider `#DADCE0` maps to `stroke-primary` (nearest). Figma's hover `#F6F8FA` and pressed `#EBEDF1` follow the system hover rule instead (`alpha-dark-100` / `alpha-dark-200`).
