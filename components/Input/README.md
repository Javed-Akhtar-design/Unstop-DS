# Input family

Figma: **Input** set (`2685:25043`, page *Input Field ✅*), property **Type** = Text Field · Text Editor · Multi-selection · Date range · Select + Text · Phone. The dot-named parts (`.Label`, `.Text_Field`, `.Text Area`, `.Split Fields`, `.Number Input`, `.Dual Input`) are internals; their options are props here.

All fields share one shell:
- **Label row:** 14 Medium `text-primary`, with an optional red `*` (`required`) and a 16px ⓘ (`info`, which is shown as a tooltip and is off by default). `labelAddon` puts something on the right of the row, such as "Optional".
- **Gaps:** 10px from label to field, 10px from field to hint, and 6px from field to error.
- **Hint:** 12 Medium `text-secondary`. An `error` replaces the hint and turns red, and the border stays red while typing.
- **Counter:** `maxLength` + `showCount` shows "n/max" at the right of the hint row.

| `size` | Height | Padding | Radius | Icons |
|---|---|---|---|---|
| **48** (default) | 48 | 12 | 12 | 20 |
| 40 | 40 | 10 | 10 | 18 |
| 32 | 32 | 8 | 8 | 16 |

`rounded` makes the field a pill. `textSize={12}` uses 12px text instead of 14px.

| State | Look |
|---|---|
| Default | White, 1px `stroke-primary` |
| Hover | `stroke-secondary` |
| Focus | 1.5px `stroke-blue` (1px border plus a 0.5px inset, so nothing shifts) |
| Error | `red-700` border, kept while focused |
| Disabled | `surface-disabled`; the value stays readable in `text-secondary`, icons `icon-tertiary` |
| Read-only | `surface-grey`, text-primary, no hover |

Placeholder text is `grey-500`.

## Components
- **Input**: `leftIcon` (icon-primary) and `rightIcon` (icon-secondary).
  - `type="password"` puts a show/hide eye on the right (`visibility` / `visibility-off`).
  - `verified` puts the green shield on the right.
  - `prefix` and `suffix` add fixed text, for example "₹" or "years".
  - `action` adds a Button inside the field, for example "Verify".
- **Textarea**: starts at the field height (48), grows a line at a time and stops at `maxHeight` (168), then scrolls. `editor` adds the Figma Text Editor toolbar (B, I, U, lists, attach, link) on a `grey-50` strip.
- **PhoneInput** (Figma *Phone*, previously *Number*): flag and country code (native select, so the keyboard and screen readers work) followed by the number. Digits only, max 10. `verified` is supported.
- **SelectInput** (Figma *Select + Text*, previously *Split Field*): a `grey-50` select segment followed by text, for example "LinkedIn ▾ | profile URL".
- **DateRangeInput** (Figma *Date range*, previously *Dual Input*): two halves with fixed "From:" and "To:" labels and a calendar icon.
- **MultiSelect** (Figma *Multi-selection*): input chips (24px) followed by typing and a dropdown list.
  - Type to filter, ↑ and ↓ to move, Enter to add, Backspace to remove the last chip.
  - `creatable` allows adding new values.
  - In Figma, use Text size = 14px.

```jsx
<Input label="Email Id" required leftIcon="mail" placeholder="name@example.com" error={err} />
<Input label="Password" type="password" />
<Textarea label="Permanent address" maxLength={250} showCount />
<PhoneInput label="Mobile number" required verified />
<MultiSelect label="Preferred cities" options={cities} creatable />
```
