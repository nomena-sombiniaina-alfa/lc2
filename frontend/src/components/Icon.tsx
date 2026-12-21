
import {
  Asterisk,
  Globe,
  LogOut,
  Users,
  Search,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Send,
  Info,
  X,
  Lock,
  Moon,
  Sun,
  Monitor,
  type LucideIcon,
  Terminal,
  Trash,
  MonitorX,
} from "lucide-react"

const icons = {
  logo: Asterisk,
  globe: Globe,
  logout: LogOut,
  users: Users,
  search: Search,
  chevron: ChevronDown,
  right: ArrowRight,
  back: ArrowLeft,
  message: MessageCircle,
  send: Send,
  info: Info,
  close: X,
  lock: Lock,
  moon: Moon,
  sun: Sun,
  machine: Monitor,
  terminal: Terminal,
  trash: Trash,
  "monitor-x": MonitorX
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof icons

export default function Icon({
  name,
  size = 20,
  color
}: {
  name: IconName
  size?: number,
  color?: string
}) {
  const Component = icons?.[name]

  return <Component size={size} className="shrink-0" color={color} aria-hidden="true" />
}
