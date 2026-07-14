"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Boxes,
  FolderTree,
  BadgePlus,
  Ruler,
  ShoppingCart,
  Building2,
  MapPin,
  Truck,
  FileBarChart,
  Settings,
  Users,
  ArrowRightLeft,
} from "lucide-react";

const menu = [
  {
  title: "Units",
  href: "/dashboard/units",
  icon: Ruler,
},
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Inventory",
    href: "/dashboard/inventory",
    icon: Boxes,
  },
  {
    title: "Categories",
    href: "/dashboard/categories",
    icon: FolderTree,
  },
  {
    title: "Brands",
    href: "/dashboard/brands",
    icon: BadgePlus,
  },
  {
    title: "Purchasing",
    href: "/dashboard/purchasing",
    icon: ShoppingCart,
  },
  {
  title: "Issue Materials",
  href: "/dashboard/issues",
  icon: ArrowRightLeft,
},
  {
    title: "Projects",
    href: "/dashboard/projects",
    icon: Building2,
  },
  {
    title: "Locations",
    href: "/dashboard/locations",
    icon: MapPin,
  },
  {
    title: "Suppliers",
    href: "/dashboard/suppliers",
    icon: Truck,
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    title: "Reports",
    href: "/dashboard/reports",
    icon: FileBarChart,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <div className="mb-10">
        <h1 className="text-2xl font-bold">DLI Kaziwa</h1>
        <p className="text-sm text-slate-400">
          Construction ERP
        </p>
      </div>

      <nav className="space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-800 transition-colors"
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}