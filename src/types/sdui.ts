// ===== Component Types =====
export type ComponentType =
  | 'banner'
  | 'header'
  | 'text'
  | 'card'
  | 'button'
  | 'spacer'
  | 'grid'
  | 'image'
  | 'divider'
  | 'badge_row';

// ===== Per-component props =====
export interface BannerProps {
  title: string;
  subtitle?: string;
  gradient: string[];
}

export interface HeaderProps {
  title: string;
  subtitle?: string;
}

export interface TextProps {
  content: string;
  size?: number;
  color?: string;
  weight?: string;
  align?: 'left' | 'center' | 'right';
  uppercase?: boolean;
  letterSpacing?: number;
}

export interface CardProps {
  title: string;
  subtitle?: string;
  icon?: string;
  iconColor?: string;
}

export interface ButtonProps {
  label: string;
  action: 'refresh' | 'navigate' | 'alert' | 'link';
  screen?: string;
  url?: string;
  message?: string;
  gradient?: string[];
  variant?: 'solid' | 'outline' | 'ghost';
}

export interface SpacerProps {
  height: number;
}

export interface GridItem {
  icon: string;
  label: string;
  value: string;
  color: string;
}

export interface GridProps {
  columns: number;
  gap?: number;
  items: GridItem[];
}

export interface ImageProps {
  uri: string;
  height?: number;
  borderRadius?: number;
}

export interface DividerProps {
  color?: string;
  marginVertical?: number;
}

export interface BadgeRowProps {
  items: { label: string; color: string; bg: string }[];
}

// ===== Union =====
export type AnyComponentProps =
  | BannerProps
  | HeaderProps
  | TextProps
  | CardProps
  | ButtonProps
  | SpacerProps
  | GridProps
  | ImageProps
  | DividerProps
  | BadgeRowProps;

export interface SDUIComponent {
  id: string;
  type: ComponentType;
  props: AnyComponentProps;
}

export interface SDUIScreen {
  id: string;
  screen_key: string;
  title: string | null;
  components: SDUIComponent[];
  version: number;
  updated_at: string;
}
