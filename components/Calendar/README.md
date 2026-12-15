# Calendar, DatePicker, SlotPicker

Figma: **Calendar** (`11342:61281`, page *Calendar ✅*), built from `.Calendar_View`, the day cell `.multiDates`, `.Date Range Input` and **Time dropdown**. The Calendar set has a usage description in Figma.

| Figma type | Code |
|---|---|
| Single-calendar-1 (550) | `DatePicker` `layout="stacked"` (default) |
| Single-Calendar-2 (720, time panel on the right) | `DatePicker` `layout="side"` |
| Double-Calendar (720) | `DatePicker` `layout="double"` |
| With-Slots (720) | `SlotPicker` |
| Mobile (bottom sheet) | any of the above under 480px |
| Only-Calendar-overlay | `Calendar` on its own |
| Time-Selection-overlay | the time list inside DatePicker (a `Dropdown`, plain rows) |

## Calendar (inline)
- **Header (40px, padding 24 left / 8 right):** "Jun 2026" 14px SemiBold with a 32px ▾ button, then **Today** (28px, 12px SemiBold) and ‹ › — 32px buttons, radius 6, 16px `icon-secondary` icons (4px apart in the two-month view). The ▾ switches dates → years → months. The year and month grids highlight the current one in `blue-700`.
- **Body:** padding 24 (16 on mobile); weekdays Mon first, 12px Medium `text-secondary`, 16px above the first row; rows 8px apart.
- **Day cell:** 32px tall, radius 8, 14px SemiBold `text-primary`.
  - Hover `alpha-dark-100`, pressed `grey-200`.
  - **Disabled** (other months, before `minDate` / `disablePast`, after `maxDate`): `grey-500`, Medium.
  - **Not available** (`isUnavailable(date)`): `grey-500`, strikethrough.
  - **Today:** 1.5px `blue-400` ring.
  - **Single pick:** `blue-700`, all corners rounded. **Range:** ends `blue-700` (Active Left / Right), days between `blue-100` with no gaps (Active Middle). While picking the end, hovering previews the range.
- `mode` = `single` | `range`, `months` = 1 | 2.
- **Keyboard:** arrows move by day / week, PageUp / PageDown by month, Home / End to the start / end of the week, Enter picks.

## DatePicker (popup)
- **Header:** Nav-Header, title 18px ("Select Date Range" / "Select Date"), one ✕.
- **Quick chips** (range only): "Next Week" and "This Weekend", Chip 40 / 14px. The chip matching the current range shows as selected. `quickChips={false}` hides them, or pass your own `[{ label, get(today) → [start, end] }]`.
- **Start / End** (Figma `.Date Range Input`): a `grey-50` panel (radius 12) with a 12px filled dot for Start and a hollow one for End, joined by a 1px dashed blue line. Each row is 40px: label column, then a white card (radius 8) with the date part and, after a divider, the time part (28px, 12px Medium, 16px icons).
  - Desktop (stacked and double): panel padding 8/8/8/20, label column 156px, date part white.
  - Mobile: panel padding 6/6/6/12, label column 72px, date part `grey-50`.
  - Side panel: padding 16/20/16/16, label column 84px, date over time in one card (32px rows, date part `grey-50`). The panel header shows the total length (timer icon, e.g. "5 days 8 hrs").
  - The **date** part is grey because it is set from the calendar, not typed.
  - The **time** part opens the Time dropdown: every 30 min (`timeStep`), 292px tall, scrolled to the chosen time (or 9:00 AM). It opens upwards when there's no room below.
  - **End time** (Figma Time dropdown Type=Cal.-hours): when Start and End are on the same day, the list only shows times after the start, each followed by how long after it is, in grey brackets: “9:30 AM (30 mins)”, “10:00 AM (1 hr)”. Changing the start to after the end clears the end time.
- **Footer:** Close + **Apply** (no icon). Apply stays disabled until the dates (and times, when `time` is on) are picked. Stacked uses equal-width buttons; side and double put the buttons on the right.
- **Formats:** dates "8 Jun 2026" (`formatDate`), times "10:00 AM" (`formatTime`, minutes after midnight).

## SlotPicker
One date on the left; on the right "Available Slots (n)" with the date, an optional **Interview Duration** Select (32px), and the slots as **Chips** (48px, 14px), with the chosen slot **Selected-Outline** (blue border, light blue fill). `slots(date, duration)` returns the labels. Days with no slots show as Not available. Footer: Close + Apply.

## Mobile
Under 480px DatePicker and SlotPicker become the **bottom sheet** (Figma Type=Mobile): one month, 16px padding, Start/End under the calendar, slots under the calendar, and the mobile dock (Close | Apply). Day cells stay 32px tall, as agreed. `responsive={false}` keeps the desktop layout.

```jsx
<DatePicker open={open} onClose={close} disablePast
  onApply={({ start, end, startTime, endTime }) => save(start, end, startTime, endTime)} />
<DatePicker layout="double" time={false} onClose={close} onApply={save} />
<SlotPicker durations={["30 min", "60 min"]} slots={(d) => api.slots(d)} onClose={close} onApply={({ date, slot }) => book(date, slot)} />
<Calendar mode="range" months={2} value={range} onChange={setRange} />
```

### Figma clean-up done with this build (Dec 15)
- Quick chips swapped from the old `.Chip ❌` to **Chips** (40px, 14px). Every header swapped from `.Header` to **Nav-Header** (60px on Mobile).
- With-Slots: the slots are **Chips** 48px / 14px (the chosen one Selected-Outline), the duration picker is **Input**, the title is "Select Interview Slot" and the quick chips are hidden.
- **Time dropdown** now works like Drop-down (Dec 15, follow-up: the 12px variants got real slots, slot properties are named per variant, and Cal.-hours rows show the duration again through Drop-down-item's new **Right text**): Size 14px / 12px, Header and Search toggles, a Slot of Drop-down-item rows, the same shadow and radius, and a usage description.
- Colours bound to variables: strokes → `Stroke/Primary`; fills #F6F6F6 → `Grey/50`, #0073E6 → `Blue/700`, black text → `Text/Primary`. Day-cell Hover → `Overlay-Alpha/Dark/100`.
- Range rows in `.Calendar_View` were rebuilt from loose wrapper frames into plain day cells, so the range comes only from the cell states.
- All dummy data is real: June/July 2026 grids, range 8–13 Jun, today 7 Jun, "8 Jun 2026" / "10:00 AM" formats, CTA "Apply".
