import React from 'react';
import {
  Home,
  TrendingUp,
  NotebookPen,
  Bluetooth,
  BluetoothSearching,
  MoreHorizontal,
  Flower2,
  Bell,
  BellOff,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  User,
  Stethoscope,
  Lock,
  Settings,
  LogOut,
  ChevronRight,
  ChevronLeft,
  FlaskConical,
  Battery,
  RefreshCw,
  Droplet,
  ClipboardList,
  StickyNote,
  Trash2,
  SoapDispenserDroplet,
  CheckCircle,
  Check,
  Wifi,
  Globe,
} from 'lucide-react-native';
import { colors } from '../theme';

// Single source of truth mapping a short semantic name to its Lucide icon
// component, so the rest of the app never imports lucide-react-native directly
// (keeps icon choices consistent and swappable in one place).
const ICONS = {
  home: Home,
  trends: TrendingUp,
  log: NotebookPen,
  device: Bluetooth,
  deviceSearching: BluetoothSearching,
  more: MoreHorizontal,
  flower: Flower2,
  bell: Bell,
  bellOff: BellOff,
  sparkles: Sparkles,
  warning: AlertTriangle,
  lightbulb: Lightbulb,
  user: User,
  stethoscope: Stethoscope,
  lock: Lock,
  settings: Settings,
  logOut: LogOut,
  chevronRight: ChevronRight,
  chevronLeft: ChevronLeft,
  flask: FlaskConical,
  battery: Battery,
  sync: RefreshCw,
  droplet: Droplet,
  clipboard: ClipboardList,
  note: StickyNote,
  trash: Trash2,
  soap: SoapDispenserDroplet,
  checkCircle: CheckCircle,
  check: Check,
  wifi: Wifi,
  globe: Globe,
} as const;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function Icon({ name, size = 22, color = colors.text, strokeWidth = 2 }: IconProps) {
  const LucideIcon = ICONS[name];
  return <LucideIcon size={size} color={color} strokeWidth={strokeWidth} />;
}
