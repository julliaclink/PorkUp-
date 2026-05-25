"use client";

import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { getLevelByXP, getXPProgress, getXPToNextLevel, formatXP } from "@/lib/gamification";
import { Flame, Zap } from "lucide-react";

interface XPBarProps {
  xp: number;
  streak: number;
  compact?: boolean;
}

export function XPBar({ xp, streak, compact = false }: XPBarProps) {
  const level = getLevelByXP(xp);
  const progress = getXPProgress(xp);
  const toNextLevel = getXPToNextLevel(xp);

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <span className="text-sm">{level.emoji}</span>
          <span className="text-xs font-semibold text-gray-700">{level.name}</span>
        </div>
        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: "#F59E0B" }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
        <span className="text-xs text-[#D85A30] font-bold">{xp} XP</span>
        {streak > 0 && (
          <div className="flex items-center gap-0.5 bg-orange-50 px-1.5 py-0.5 rounded-full">
            <Flame className="w-3 h-3 text-orange-500" />
            <span className="text-[10px] font-bold text-orange-600">{streak}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{level.emoji}</span>
          <div>
            <p className="font-bold text-gray-900 text-sm">{level.name}</p>
            <p className="text-xs text-gray-500">{formatXP(xp)}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {streak > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1 bg-gradient-to-r from-orange-400 to-orange-500 text-white px-2.5 py-1 rounded-full"
            >
              <Flame className="w-3.5 h-3.5" />
              <span className="text-xs font-bold">{streak} dias</span>
            </motion.div>
          )}
          <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full">
            <Zap className="w-3.5 h-3.5" />
            <span className="text-xs font-bold">{xp} XP</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-gray-400">{progress}% do nível</span>
          {toNextLevel > 0 && (
            <span className="text-[10px] text-gray-400">
              faltam {toNextLevel} XP
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
