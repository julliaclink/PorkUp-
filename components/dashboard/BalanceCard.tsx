"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface BalanceCardProps {
  balance: number;
  totalIncome: number;
  totalExpense: number;
}

export function BalanceCard({ balance, totalIncome, totalExpense }: BalanceCardProps) {
  const currentMonth = format(new Date(), "MMMM 'de' yyyy", { locale: ptBR });
  const isPositive = balance >= 0;

  return (
    <motion.div
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="brand-gradient rounded-2xl p-5 text-white shadow-lg shadow-[#D85A30]/20 mt-4"
    >
      <div className="flex items-center gap-2 mb-1">
        <Wallet className="w-4 h-4 text-white/70" />
        <p className="text-white/70 text-xs capitalize">{currentMonth}</p>
      </div>

      <div className="mb-4">
        <p className="text-white/70 text-xs mb-0.5">Saldo do mês</p>
        <motion.p
          key={balance}
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="text-3xl font-black text-white"
        >
          {formatCurrency(balance)}
        </motion.p>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 bg-white/10 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-5 h-5 bg-green-400/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-3 h-3 text-green-300" />
            </div>
            <span className="text-white/70 text-xs">Entradas</span>
          </div>
          <p className="text-white font-bold text-base">{formatCurrency(totalIncome)}</p>
        </div>

        <div className="flex-1 bg-white/10 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-5 h-5 bg-red-400/20 rounded-full flex items-center justify-center">
              <TrendingDown className="w-3 h-3 text-red-300" />
            </div>
            <span className="text-white/70 text-xs">Saídas</span>
          </div>
          <p className="text-white font-bold text-base">{formatCurrency(totalExpense)}</p>
        </div>
      </div>
    </motion.div>
  );
}
