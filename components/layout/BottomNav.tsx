"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, List, Plus, TrendingUp, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Início" },
  { href: "/lancamentos", icon: List, label: "Lançamentos" },
  { href: "/novo", icon: Plus, label: "Novo", isPrimary: true },
  { href: "/progresso", icon: TrendingUp, label: "Progresso" },
  { href: "/metas", icon: Target, label: "Metas" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 shadow-lg">
      <div className="max-w-md mx-auto flex items-center justify-around px-2 py-2">
        {navItems.map(({ href, icon: Icon, label, isPrimary }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 min-w-[56px] py-1 rounded-xl transition-all",
                isPrimary
                  ? "relative -top-4"
                  : isActive
                  ? "text-[#D85A30]"
                  : "text-gray-400 hover:text-gray-600"
              )}
            >
              {isPrimary ? (
                <span className="w-14 h-14 rounded-full brand-gradient flex items-center justify-center shadow-lg shadow-[#D85A30]/30">
                  <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                </span>
              ) : (
                <>
                  <Icon
                    className={cn(
                      "w-5 h-5",
                      isActive ? "text-[#D85A30]" : "text-gray-400"
                    )}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span
                    className={cn(
                      "text-[10px] font-medium",
                      isActive ? "text-[#D85A30]" : "text-gray-400"
                    )}
                  >
                    {label}
                  </span>
                </>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
