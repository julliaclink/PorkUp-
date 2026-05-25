"use client";

import { motion } from "framer-motion";
import { getCategoryColor, getCategoryIcon } from "@/lib/categories";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Transaction } from "@/types";
import {
  Utensils, Car, Gamepad2, HeartPulse, Home, Book, TrendingUp, CircleDot,
  ArrowUpRight, ArrowDownRight
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  utensils: Utensils,
  car: Car,
  "gamepad-2": Gamepad2,
  "heart-pulse": HeartPulse,
  home: Home,
  book: Book,
  "trending-up": TrendingUp,
  "circle-dot": CircleDot,
};

interface TransactionItemProps {
  transaction: Transaction;
  index?: number;
}

export function TransactionItem({ transaction, index = 0 }: TransactionItemProps) {
  const color = getCategoryColor(transaction.category);
  const iconName = getCategoryIcon(transaction.category);
  const Icon = ICON_MAP[iconName] || CircleDot;
  const isIncome = transaction.type === "income";

  return (
    <motion.div
      initial={{ x: -10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: `${color}18` }}
      >
        <Icon className="w-5 h-5" style={{ color }} strokeWidth={1.5} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 truncate">
          {transaction.description}
        </p>
        <div className="flex items-center gap-2">
          <span
            className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
            style={{ backgroundColor: `${color}18`, color }}
          >
            {transaction.category}
          </span>
          <span className="text-[10px] text-gray-400">
            {formatDate(transaction.date)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        {isIncome ? (
          <ArrowUpRight className="w-3.5 h-3.5 text-green-500" />
        ) : (
          <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />
        )}
        <span
          className={`text-sm font-bold ${
            isIncome ? "text-[#3B6D11]" : "text-gray-800"
          }`}
        >
          {isIncome ? "+" : "-"}{formatCurrency(transaction.amount)}
        </span>
      </div>
    </motion.div>
  );
}
