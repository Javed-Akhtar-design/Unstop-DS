# ConfirmDialog

Figma: `Popup` Type=Confirmation popup (and the nested `.Confirmaton Popup.`). Use for confirmations, destructive actions, success and warnings.

| `tone` | Icon | Icon colour | Circle | Primary button |
|---|---|---|---|---|
| `info` | info (filled) | `blue-700` | `blue-100` | primary |
| `error` | delete (filled) | `red-700` | `red-100` | danger solid |
| `success` | check | `green-700` | `green-100` | success solid |
| `warning` | warning (filled) | `yellow-900` | `yellow-100` | primary |

Desktop 550 wide: padding 30/24, 56px circle with a 36px icon, title 20 Bold, description 14 Medium `text-secondary`, optional `highlight` line (the tone's own 16px icon + 14 Medium in the tone colour), optional `children` (e.g. a text field), Two-CTA dock. The ✕ is a small (32px) square tertiary **Button** on a `dark-blue-50` fill at top-right; hover is the standard `alpha-dark-100` tint. `image` adds a 300px image on top, and the ✕ moves onto the image: there is only ever one ✕, at the popup's top-right corner.

Mobile (`mobile`, or automatically under 480px; `responsive={false}` opts out), shown as a bottom sheet: 375 wide, top radius only, padding 28/20/20, 48px circle with a 30px icon, title 18 SemiBold, description 12, horizontal mobile dock.

```jsx
<ConfirmDialog tone="error" title="Delete this assessment?" description="This can't be undone."
  onClose={close} secondary={{ label: "Cancel" }} primary={{ label: "Delete", onClick: del }} />
```

Nearest-token matches: circle fills `#E5F1FC`→`blue-100`, `#FBEBEA`→`red-100`, `#E3F6E9`→`green-100`, `#FFF6D9`→`yellow-100`; warning icon `#826500`→`yellow-900`. The close is the Figma `Icon button` (Tertiary, 32px, square) with the `cut, cross, close` icon on a `Dark-blue/50` fill, the same in Figma and code.
