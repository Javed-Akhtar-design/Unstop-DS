export type AvatarSize = 16 | 20 | 24 | 32 | 40 | 48 | 56 | 96 | 144;
export type AvatarColor = "dark-blue" | "yellow" | "light-blue" | "green" | "red" | "orange" | "pink" | "purple" | "grey";

export interface AvatarProps {
  /** "person" is round, "company" is square. */
  type?: "person" | "company";
  /** Full name; initials are derived from it. Omit with src for a placeholder. */
  name?: string;
  /** Photo (person) or logo (company) URL. */
  src?: string;
  alt?: string;
  size?: AvatarSize;
  color?: AvatarColor;
  /** light = soft fill + dark text; dark = solid fill + white text. */
  tone?: "light" | "dark";
  shape?: "round" | "square";
  status?: "online" | "away" | "busy";
  ring?: boolean;
  className?: string;
  style?: object;
}

export interface AvatarGroupItem { name?: string; src?: string; alt?: string; color?: AvatarColor; tone?: "light" | "dark"; status?: "online" | "away" | "busy"; key?: string; }

export interface AvatarGroupProps {
  items: AvatarGroupItem[];
  max?: number;
  type?: "person" | "company";
  shape?: "round" | "square";
  size?: AvatarSize;
  tone?: "light" | "dark";
  color?: AvatarColor;
  label?: string;
  className?: string;
}

export interface AvatarWithTextProps extends Omit<AvatarProps, "ring"> {
  name: string;
  subtext?: string;
  /** Initials source when it differs from name; "" forces the placeholder. */
  avatarName?: string;
  ring?: boolean;
  trailing?: unknown;
}

export interface BreadcrumbItem { label: string; href?: string; onClick?: (e: unknown) => void; }
export interface BreadcrumbProps {
  /** Last item is the current page (not a link). */
  items: BreadcrumbItem[];
  size?: 12 | 14;
  showHome?: boolean;
  homeHref?: string;
  homeLabel?: string;
  onHome?: (e: unknown) => void;
  /** Collapse to first + "…" + last (maxItems - 1). */
  maxItems?: number;
  label?: string;
  className?: string;
}

export type IconSet = "stroked" | "filled" | "custom" | "duotone" | "social";
export interface IconProps {
  /** Icon name from the library (see the Icon preview). */
  name: string;
  set?: IconSet;
  size?: number;
  /** Token name (e.g. "icon-blue"), CSS variable, or CSS colour. Ignored by most social icons. */
  color?: string;
  /** Duotone second tone; defaults to grey-100. */
  duoColor?: string;
  /** Accessible label; omit for decorative icons. */
  title?: string;
  className?: string;
  style?: object;
}
/** window.UnstopFigmaDS.iconNames(set?) lists names; iconSets lists the sets. */

export interface LogoProps {
  variant?: "wordmark" | "mark" | "pro";
  /** brand = dark-blue-700; white for dark surfaces. */
  tone?: "brand" | "white";
  /** Pixel height; width follows the logo's aspect ratio. */
  height?: number;
  title?: string;
  className?: string;
  style?: object;
}

export interface ButtonProps {
  children?: unknown;
  variant?: "primary" | "secondary" | "tertiary" | "text" | "black" | "success" | "danger";
  /** Filled success/danger (added; Figma has outline only). */
  solid?: boolean;
  size?: "large" | "large-mobile" | "medium" | "small" | "xsmall" | "tiny";
  /** large buttons switch to large-mobile (14px label) under 480px; false keeps 16px */ responsive?: boolean;
  /** Pill (true, default) or Figma's square variant. */
  rounded?: boolean;
  leftIcon?: string | unknown;
  rightIcon?: string | unknown;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  underline?: boolean;
  href?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
  title?: string;
  /** Timer overlay + "(NN)" after the label; self-running when remaining is omitted. */
  countdown?: { seconds: number; remaining?: number; onDone?: () => void };
  /** Force a visual state for specs/previews. */
  state?: "default" | "hover" | "pressed";
  onClick?: (e: unknown) => void;
  className?: string;
  style?: object;
}

export interface ChipProps {
  children?: unknown;
  label?: string;
  variant?: "choice" | "filter" | "input";
  size?: 24 | 28 | 32 | 40 | 48;
  /** 14 is available for choice chips at 40/48. */
  font?: 12 | 14;
  selected?: boolean;
  /** choice only; don't mix within one group. */
  selectedStyle?: "outline" | "filled";
  disabled?: boolean;
  leftIcon?: string | unknown;
  count?: number;
  removable?: boolean;
  onRemove?: (e: unknown) => void;
  onClick?: (e: unknown) => void;
  /** Force hover look for specs/previews. */
  state?: "hover";
  className?: string;
  style?: object;
}

export type DockAction = { label: string } & Omit<ButtonProps, "children">;
export interface ButtonDockProps {
  /** Under 480px wide, desktop layouts switch to mobile-horizontal (three → mobile-vertical). Default true */
  responsive?: boolean;
  layout?: "two" | "two-between" | "two-right" | "three" | "single" | "mobile-horizontal" | "mobile-vertical";
  primary?: DockAction;
  secondary?: DockAction;
  tertiary?: DockAction;
  sticky?: boolean;
  label?: string;
  className?: string;
  style?: object;
}

export interface SplitButtonProps {
  children?: unknown; label?: string;
  variant?: "primary" | "secondary";
  size?: "large" | "large-mobile" | "medium" | "small" | "xsmall" | "tiny";
  /** large buttons switch to large-mobile (14px label) under 480px; false keeps 16px */ responsive?: boolean;
  rounded?: boolean; disabled?: boolean;
  onClick?: (e: unknown) => void;
  /** Second-half icon (library name). Default "arrow-down-drop". */
  icon?: string; onIconClick?: (e: unknown) => void; iconLabel?: string;
  leftIcon?: string | unknown;
  /** Force a hover look for specs/previews. */
  state?: "label-hover" | "icon-hover";
}
export interface AIButtonProps {
  children?: unknown; label?: string;
  tone?: "light" | "dark";
  size?: 32 | 40 | 48;
  disabled?: boolean;
  /** Highlight sweep; default true (off under reduced motion). */
  shine?: boolean;
  onClick?: (e: unknown) => void;
  state?: "hover";
}
export interface NavHeaderProps {
  /** Switch to the Figma mobile variant under 480px wide (default true) */
  responsive?: boolean;
  title: string; subtitle?: string; titleId?: string;
  /** 14 | 16 | 18 | 20 (default 18 on web and mobile) */
  titleSize?: 14 | 16 | 18 | 20;
  /** 60px tall instead of 70px */
  mobile?: boolean;
  /** Left arrow icon button */
  back?: boolean; onBack?: (e: unknown) => void; backLabel?: string;
  /** Left logo/avatar instead of the back arrow (Figma "Left icon" Type=Logo) */
  logo?: unknown;
  /** Right ✕ icon button */
  close?: boolean; onClose?: (e: unknown) => void; closeLabel?: string;
  /** Extra right-side icon or text buttons (Figma ".H-Right-btns") */
  actions?: unknown;
  /** Bottom 1px stroke-primary divider; default true */
  divider?: boolean;
}
export interface DialogProps {
  /** Switch to the Figma mobile variant under 480px wide (default true) */
  responsive?: boolean;
  children?: unknown;
  /** center = Center Popup, drawer = Sidedrawer, sheet = Mobile Bottom Drawer, mobile-center = Mobile center pop up */
  variant?: "center" | "drawer" | "sheet" | "mobile-center";
  /** center: 550 | 720 | 1150, drawer: 550 | 850 | 1150 */
  size?: 550 | 720 | 850 | 1150;
  open?: boolean; onClose?: (e: unknown) => void;
  /** Backdrop click closes; default true */
  dismissible?: boolean;
  title?: string;
  /** NavHeader props, or false for no header */
  header?: Partial<NavHeaderProps> | false;
  /** ButtonDock props (layout defaults to "two", or "mobile-horizontal" on mobile variants) */
  footer?: Record<string, unknown>;
  /** Image/area above the header (240px desktop, 160px mobile) */
  banner?: unknown; bannerHeight?: number; bannerAlt?: string;
  bodyPadding?: number | string; height?: number | string;
  /** Render the panel in the page flow with no backdrop (docs, previews) */
  inline?: boolean;
}
export interface DialogBodyProps {
  title?: string; description?: unknown; children?: unknown;
  /** Icon name (custom set by default, red-700), a node, or false */
  icon?: string | unknown | false; iconSet?: string; iconColor?: string;
  /** Circle fill token behind the icon, default red-100 */
  iconBg?: string;
  align?: "center" | "left";
  /** heading 20 instead of 32, tighter padding */
  mobile?: boolean;
  titleSize?: 18 | 20 | 24 | 32;
}
export interface ConfirmDialogProps {
  /** Switch to the Figma mobile variant under 480px wide (default true) */
  responsive?: boolean;
  tone?: "info" | "error" | "success" | "warning";
  title: string; description?: unknown;
  /** Coloured line with an info icon under the description */
  highlight?: string;
  /** Image area above (300px desktop / 200px mobile) */
  image?: unknown; imageAlt?: string;
  /** Override the tone icon */
  icon?: string; iconSet?: string;
  /** Button props; primary gets the tone's variant (error → danger solid, success → success solid) */
  primary?: Record<string, unknown>; secondary?: Record<string, unknown>;
  layout?: string;
  mobile?: boolean;
  open?: boolean; onClose?: (e: unknown) => void; dismissible?: boolean; inline?: boolean;
  /** Extra content such as a text field */
  children?: unknown;
}
export interface OtpInputProps {
  length?: number; value?: string; onChange?: (v: string) => void; onComplete?: (code: string) => void;
  state?: "verifying" | "error" | "success"; disabled?: boolean; autoFocus?: boolean; ariaLabel?: string;
}
export interface AuthDialogProps {
  step?: "select" | "login" | "otp";
  open?: boolean; onClose?: (e: unknown) => void; dismissible?: boolean; inline?: boolean;
  title?: string; subtitle?: string;
  /** select */
  roles?: Array<{ id: string; title: string; desc: string; icon: string; iconSet?: string; color: string; glow: string }>;
  onSelectRole?: (role: string) => void;
  /** login */
  role?: "candidate" | "employer"; onRoleChange?: (role: string) => void; roleTabs?: boolean;
  socials?: Array<"google" | "linkedin" | "microsoft">; onSocial?: (provider: string) => void;
  orLabel?: string; fieldLabel?: string; fieldType?: string; placeholder?: string;
  email?: string; onEmailChange?: (v: string) => void;
  continueLabel?: string; onContinue?: (email: string, role: string) => void; loading?: boolean;
  onPasswordLogin?: ((e: unknown) => void) | false; termsHref?: string; privacyHref?: string;
  /** otp */
  channel?: "email" | "phone"; destination?: string; onChangeContact?: ((e: unknown) => void) | false;
  otp?: string; otpLength?: number; onOtpChange?: (v: string) => void; onVerify?: (code: string) => void;
  otpState?: "verifying" | "error" | "success"; errorText?: string;
  /** default 60 */
  resendSeconds?: number; onResend?: () => void;
}
export interface AuthFlowProps {
  startAt?: "select" | "login"; channel?: "email" | "phone";
  open?: boolean; inline?: boolean; onClose?: (e: unknown) => void;
  onRole?: (role: string) => void; onSocial?: (provider: string, role: string) => void;
  onDone?: (r: { role: string; code?: string; provider?: string }) => void; verifyDelay?: number;
}
export interface TabItem { id: string; label: string; icon?: string | unknown; iconSet?: string; rightIcon?: string | unknown; rightIconSet?: string; count?: number | string; disabled?: boolean }
export interface TabsProps {
  items: TabItem[];
  /** underline (default) = Figma Underline; frame = Figma Frame (segmented) */
  variant?: "underline" | "frame";
  /** underline: 40 | 48 | 56 | 70 (default 48); frame: 32 | 40 | 48 (default 40) */
  height?: 32 | 40 | 48 | 56 | 70;
  /** text size, default 14 */
  size?: 12 | 14;
  value?: string; defaultValue?: string; onChange?: (id: string) => void;
  /** frame: stretch tabs to equal widths */
  fullWidth?: boolean;
  /** fade the right edge (scrollable tabs) */
  fade?: boolean;
  ariaLabel?: string; idPrefix?: string; className?: string;
}
interface FieldBase {
  label?: string; required?: boolean; info?: string; labelAddon?: unknown;
  hint?: string; error?: string | boolean;
  /** 48 (default) | 40 | 32 */
  size?: 48 | 40 | 32; textSize?: 12 | 14; rounded?: boolean;
  disabled?: boolean; readOnly?: boolean; placeholder?: string; id?: string; name?: string; autoFocus?: boolean;
  className?: string; style?: object;
}
export interface InputProps extends FieldBase {
  value?: string; defaultValue?: string; onChange?: (v: string, e?: unknown) => void;
  type?: string; leftIcon?: string | unknown; leftIconSet?: string; rightIcon?: string | unknown; rightIconSet?: string;
  verified?: boolean; prefix?: string; suffix?: string; action?: unknown;
  maxLength?: number; showCount?: boolean; autoComplete?: string; inputMode?: string;
  onBlur?: (e: unknown) => void; onFocus?: (e: unknown) => void; onKeyDown?: (e: unknown) => void;
}
export interface TextareaProps extends FieldBase {
  value?: string; defaultValue?: string; onChange?: (v: string, e?: unknown) => void;
  /** Figma Text Editor toolbar */ editor?: boolean;
  minHeight?: number; maxHeight?: number; maxLength?: number; showCount?: boolean; onKeyDown?: (e: unknown) => void;
}
export interface PhoneInputProps extends FieldBase {
  value?: string; defaultValue?: string; onChange?: (v: string, e?: unknown) => void;
  /** ISO code: IN (default), US, GB, AE, SG, AU, CA */ country?: string; onCountryChange?: (c: string) => void;
  verified?: boolean; maxLength?: number; action?: unknown;
}
export interface SelectInputProps extends FieldBase {
  value?: string; defaultValue?: string; onChange?: (v: string, e?: unknown) => void; type?: string;
  options: Array<string | { value: string; label: string }>; option?: string; defaultOption?: string; onOptionChange?: (v: string) => void;
  selectLabel?: string; selectWidth?: number;
}
export interface DateRangeInputProps extends FieldBase {
  value?: [string, string]; defaultValue?: [string, string]; onChange?: (v: [string, string], e?: unknown) => void;
  /** default ["From:", "To:"] */ prefixes?: [string, string];
}
export interface MultiSelectProps extends FieldBase {
  options: Array<string | { value: string; label: string }>;
  value?: string[]; defaultValue?: string[]; onChange?: (v: string[]) => void;
  /** allow adding values not in options */ creatable?: boolean;
}
export interface DropdownItem { value: string; label: string; description?: string; icon?: string | unknown; iconSet?: string; avatar?: string; company?: boolean; tag?: string | { label: string; color?: string }; color?: "red" | "yellow" | "green" | "blue" | "grey"; rightIcon?: string | unknown; /** grey note right after the label (Figma Drop-down-item “Right text”) */ meta?: string; disabled?: boolean; danger?: boolean; onClick?: (it: DropdownItem) => void }
export interface DropdownProps {
  type?: "icon" | "radio" | "checkbox" | "avatar" | "tag" | "plain"; size?: 14 | 12;
  items?: Array<string | DropdownItem>; sections?: Array<{ title?: string; items: Array<string | DropdownItem> }>; dividers?: boolean;
  header?: string | { title: string; onBack?: () => void; backLabel?: string; action?: { label: string; icon?: string; onClick?: () => void } };
  search?: boolean | string; multiple?: boolean; value?: string | string[] | null; defaultValue?: string | string[];
  onChange?: (v: string | string[], item: DropdownItem) => void; onSelect?: (item: DropdownItem) => void; onClose?: () => void;
  width?: number | string; maxHeight?: number; emptyText?: string; checkmark?: boolean; menu?: boolean; autoFocus?: boolean; ariaLabel?: string;
}
export interface SelectProps extends FieldBase {
  options?: Array<string | DropdownItem>; sections?: DropdownProps["sections"]; value?: string | null; defaultValue?: string; onChange?: (v: string) => void;
  search?: boolean | string; type?: DropdownProps["type"]; header?: DropdownProps["header"]; leftIcon?: string; leftIconSet?: string; maxHeight?: number; onOpenChange?: (open: boolean) => void;
}
export interface MenuProps {
  items: DropdownItem[] | Array<Omit<DropdownItem, "value"> & { value?: string }>; sections?: DropdownProps["sections"]; dividers?: boolean;
  trigger?: unknown; align?: "start" | "end"; width?: number; size?: 14 | 12; header?: DropdownProps["header"]; ariaLabel?: string; onOpenChange?: (open: boolean) => void;
}

/* Calendar — Figma "Calendar" (11342:61281) */
export type CalendarRange = [Date | null, Date | null];
export interface CalendarProps {
  mode?: "single" | "range"; months?: 1 | 2;
  value?: Date | CalendarRange | null; defaultValue?: Date | CalendarRange; onChange?: (v: Date | CalendarRange) => void;
  month?: Date; defaultMonth?: Date; onMonthChange?: (m: Date) => void;
  today?: Date; minDate?: Date; maxDate?: Date; disablePast?: boolean;
  /** strikethrough "Not available" days */ isUnavailable?: (d: Date) => boolean;
  showToday?: boolean; compact?: boolean; className?: string; style?: Record<string, unknown>;
}
export interface DatePickerValue { start?: Date | null; end?: Date | null; startTime?: number | null; endTime?: number | null; date?: Date | null; time?: number | null }
export interface DatePickerProps {
  open?: boolean; onClose?: () => void; onApply?: (v: DatePickerValue) => void; inline?: boolean;
  mode?: "range" | "single"; layout?: "stacked" | "side" | "double"; title?: string;
  /** show the time part of Start / End (minutes after midnight). Default true. */ time?: boolean; timeStep?: number;
  quickChips?: false | Array<{ label: string; get: (today: Date) => [Date, Date] }>;
  defaultValue?: { start?: Date; end?: Date; date?: Date; startTime?: number; endTime?: number };
  today?: Date; minDate?: Date; maxDate?: Date; disablePast?: boolean; isUnavailable?: (d: Date) => boolean;
  applyLabel?: string; closeLabel?: string; responsive?: boolean; className?: string;
}
export interface SlotPickerProps {
  open?: boolean; onClose?: () => void; onApply?: (v: { date: Date; slot: string; duration?: string }) => void; inline?: boolean;
  title?: string; slots: (date: Date, duration?: string) => string[];
  durations?: Array<string | { value: string; label: string }>; durationLabel?: string; durationInfo?: string; defaultDuration?: string;
  defaultDate?: Date; defaultSlot?: string; today?: Date; minDate?: Date; maxDate?: Date; disablePast?: boolean; isUnavailable?: (d: Date) => boolean;
  applyLabel?: string; closeLabel?: string; responsive?: boolean; className?: string;
}
/** formatDate(d) → "8 Jun 2026"; formatTime(minutes) → "10:00 AM" */
export declare function formatDate(d: Date): string;
export declare function formatTime(minutes: number): string;
/** formatDuration(90) → "1.5 hrs" */
export declare function formatDuration(minutes: number): string;
