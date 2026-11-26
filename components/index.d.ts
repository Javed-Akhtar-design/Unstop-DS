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
  size?: "large" | "medium" | "small" | "xsmall" | "tiny";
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
  size?: "large" | "medium" | "small" | "xsmall" | "tiny";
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
