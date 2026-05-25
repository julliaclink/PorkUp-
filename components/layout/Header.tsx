"use client";

import { signOut } from "@/lib/actions/auth";
import { LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { User } from "@/types";

interface HeaderProps {
  user?: User | null;
  title?: string;
  showBackButton?: boolean;
}

export function Header({ user, title, showBackButton }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-md mx-auto flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-2">
          {!showBackButton && (
            <span className="text-2xl">🐷</span>
          )}
          <h1 className="font-bold text-lg text-gray-900">
            {title || (
              <span>
                Pork<span className="text-[#D85A30]">Up</span>
              </span>
            )}
          </h1>
        </div>

        {user && (
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-xs text-gray-500">Olá,</p>
              <p className="text-sm font-semibold text-gray-800 leading-none">
                {user.name?.split(" ")[0]}
              </p>
            </div>
            <form action={signOut}>
              <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-400">
                <LogOut className="w-4 h-4" />
              </Button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
