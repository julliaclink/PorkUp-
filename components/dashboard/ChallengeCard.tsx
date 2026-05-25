"use client";

import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Trophy, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { UserChallenge } from "@/types";

interface ChallengeCardProps {
  challenge: UserChallenge | null;
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
  if (!challenge?.challenge) {
    return (
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FAECE7] rounded-xl flex items-center justify-center">
            <Trophy className="w-5 h-5 text-[#D85A30]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-700">Missão da semana</p>
            <p className="text-xs text-gray-400">Nenhum desafio ativo</p>
          </div>
          <Link href="/progresso">
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </Link>
        </div>
      </div>
    );
  }

  const { challenge: c, progress } = challenge;
  const percentage = Math.round((progress / c.duration_days) * 100);

  return (
    <motion.div
      initial={{ scale: 0.97, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 bg-[#FAECE7] rounded-xl flex items-center justify-center flex-shrink-0">
          <Trophy className="w-5 h-5 text-[#D85A30]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#D85A30] font-semibold uppercase tracking-wider">
              Missão da semana
            </p>
            <span className="text-xs text-amber-500 font-bold">+{c.xp_reward} XP</span>
          </div>
          <p className="text-sm font-bold text-gray-800 mt-0.5">{c.title}</p>
          <p className="text-xs text-gray-400 mt-0.5">{c.description}</p>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">
            {progress} de {c.duration_days} dias
          </span>
          <span className="font-semibold text-[#D85A30]">{percentage}%</span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full brand-gradient"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
