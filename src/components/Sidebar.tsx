"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Wallet,
  ClipboardList,
  TrendingUp,
  Users,
  Sprout,
  Package,
  Bot,
  CalendarDays,
  Satellite,
  Truck,
  Globe,
  Smartphone,
  Wheat,
  LineChart,
  Activity,
  Scale,
  MessageSquareText,
  DollarSign,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type NavSection = {
  title: string;
  items: NavItem[];
  withDivider?: boolean;
};

const sections: NavSection[] = [
  {
    title: "Tier 1 · CFO",
    items: [
      { label: "Dashboard CFO", href: "/dashboard", icon: BarChart3 },
      { label: "Flujo de caja", href: "/flujo-caja", icon: Wallet },
      { label: "Pagos viernes", href: "/pagos-viernes", icon: ClipboardList },
    ],
  },
  {
    title: "Pre-temporada",
    items: [
      { label: "Programa Clientes", href: "/programa-clientes", icon: TrendingUp },
      { label: "Programa Productores", href: "/programa-productores", icon: Users },
      { label: "Programa Semillas", href: "/programa-semillas", icon: Sprout },
      { label: "Plan Material", href: "/plan-material", icon: Package },
      { label: "AI Genera Programas", href: "/ai-programas", icon: Bot },
    ],
  },
  {
    title: "Operativo",
    items: [
      { label: "Planificador AI v3", href: "/planificador", icon: CalendarDays },
      { label: "NDVI + Clima", href: "/ndvi-clima", icon: Satellite },
      { label: "Detalle Embarque", href: "/embarque", icon: Truck },
    ],
  },
  {
    title: "Portales",
    withDivider: true,
    items: [
      { label: "Portal Cliente (EN)", href: "/portal-cliente", icon: Globe },
      { label: "Portal Productor", href: "/portal-productor", icon: Smartphone },
      { label: "App Agrónomo", href: "/app-agronomo", icon: Wheat },
      { label: "Market Intelligence", href: "/market-intel", icon: LineChart },
    ],
  },
  {
    title: "Analytics",
    items: [
      { label: "Dashboard Maestro", href: "/analytics", icon: LayoutDashboard },
      { label: "Comparador Vivo", href: "/comparador-vivo", icon: Activity },
      { label: "Breakeven Productor", href: "/comparador-breakeven", icon: Scale },
      { label: "Chatbot Prospectador", href: "/prospectador", icon: MessageSquareText },
      { label: "Calculadora P&L", href: "/calculadora-pl", icon: DollarSign },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-[var(--color-border-light)] overflow-y-auto">
      <nav className="py-3">
        {sections.map((section) => (
          <div
            key={section.title}
            className={
              section.withDivider
                ? "border-t border-[var(--color-border-light)] mt-3 pt-3"
                : ""
            }
          >
            <div className="px-4 py-2 text-[10.5px] uppercase tracking-wider font-semibold text-[var(--color-text-tertiary)]">
              {section.title}
            </div>
            <ul>
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={[
                        "flex items-center gap-2.5 px-4 py-2 text-[13px] transition-colors",
                        "border-l-[3px]",
                        active
                          ? "bg-[var(--color-bg-info)] border-[var(--color-primary)] text-[var(--color-primary)] font-medium"
                          : "border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-info)] hover:text-[var(--color-primary)]",
                      ].join(" ")}
                    >
                      <Icon size={18} strokeWidth={1.75} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
