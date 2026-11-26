import {
  Bike,
  BookOpen,
  Bot,
  Brain,
  ChartNoAxesCombined,
  ChefHat,
  Circle,
  Contact,
  CookingPot,
  Database,
  MessageCircleQuestion,
  Monitor,
  Plug,
  ShoppingBag,
  ShoppingCart,
  Truck,
  Utensils,
  Users,
  Wallet,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  monitor: Monitor,
  wallet: Wallet,
  warehouse: Warehouse,
  "chef-hat": ChefHat,
  "shopping-cart": ShoppingCart,
  brain: Brain,
  truck: Truck,
  utensils: Utensils,
  "cooking-pot": CookingPot,
  users: Users,
  "chart-no-axes-combined": ChartNoAxesCombined,
  bot: Bot,
  "book-open": BookOpen,
  "shopping-bag": ShoppingBag,
  bike: Bike,
  "message-circle-question": MessageCircleQuestion,
  contact: Contact,
  database: Database,
  plug: Plug,
};

export function ModuleIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? Circle;
  return <Icon className={className} aria-hidden="true" />;
}
