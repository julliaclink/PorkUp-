"use client";

import { motion } from "framer-motion";
import { formatCurrency, formatDateFull } from "@/lib/utils";
import { Target, CheckCircle2, Clock, XCircle } from "lucide-react";
import type { Goal } from "@/types";

interface GoalCardProps {
  goal: Goal;
  index?: number;
}

const STATUS_CONFIG = {
  active: { icon: Clock, color: "#D85A30", bg: "#FAECE7", label: "Ativa" },
  completed: { icon: CheckCircle2, color: "#3B6D11", bg: "#EBF5E0", label: "Concluída" },
  cancelled: { icon: XCircle, color: "#5F5E5A", bg: "#F5F5F5", label: "Cancelada" },
};

export function GoalCard({ goal, index = 0 }: GoalCardProps) {
  const percentage = Math.min(
    Math.round((goal.current_value / goal.target_value) * 100),
    100
  );
  const config = STATUS_CONFIG[goal.status];
  const StatusIcon = config.icon;
  const remaining = goal.target_value - goal.current_value;

  return (
    <motion.div
      initial={{ x: -10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: config.bg }}
          >
            <Target className="w-4.5 h-4.5" style={{ color: config.color }} />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-sm">{goal.title}</h3>
            <p className="text-xs text-gray-400">
              Prazo: {formatDateFull(goal.deadline)}
            </p>
          </div>
        </div>
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
          style={{ backgroundColor: config.bg, color: config.color }}
        >
          <StatusIcon className="w-3 h-3" />
          {config.label}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">
            {formatCurrency(goal.current_value)} economizados
          </span>
          <span className="font-bold" style={{ color: config.color }}>
            {percentage}%
          </span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: config.color }}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.05 + 0.2 }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Meta: {formatCurrency(goal.target_value)}</span>
          {goal.status === "active" && remaining > 0 && (
            <span>Faltam {formatCurrency(remaining)}</span>
          )}
          {goal.status === "completed" && (
            <span className="text-[#3B6D11] font-semibold">✓ Concluída!</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
