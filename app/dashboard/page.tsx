import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { BalanceCard } from "@/components/dashboard/BalanceCard";
import { XPBar } from "@/components/gamification/XPBar";
import { ChallengeCard } from "@/components/dashboard/ChallengeCard";
import { TransactionItem } from "@/components/transactions/TransactionItem";
import { getCurrentMonthRange } from "@/lib/utils";
import { performDailyCheckin } from "@/lib/actions/gamification";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import type { Transaction, UserChallenge } from "@/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth");

  const { start, end } = getCurrentMonthRange();

  const [transactionsResult, gamificationResult, challengeResult] = await Promise.all([
    supabase
      .from("transactions")
      .select("*")
      .eq("user_id", user.id)
      .gte("date", start)
      .lte("date", end)
      .order("date", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("user_gamification")
      .select("*")
      .eq("user_id", user.id)
      .single(),
    supabase
      .from("user_challenges")
      .select("*, challenge:challenges(*)")
      .eq("user_id", user.id)
      .eq("status", "active")
      .single(),
  ]);

  const transactions = (transactionsResult.data || []) as Transaction[];
  const gamification = gamificationResult.data;
  const activeChallenge = challengeResult.data as UserChallenge | null;

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;
  const recentTransactions = transactions.slice(0, 5);

  await performDailyCheckin(user.id);

  return (
    <div className="space-y-4">
      {/* Balance */}
      <BalanceCard
        balance={balance}
        totalIncome={totalIncome}
        totalExpense={totalExpense}
      />

      {/* XP Bar */}
      {gamification && (
        <XPBar
          xp={gamification.xp_total}
          streak={gamification.current_streak}
        />
      )}

      {/* Weekly Challenge */}
      <ChallengeCard challenge={activeChallenge} />

      {/* Recent Transactions */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <h2 className="font-bold text-gray-800 text-sm">Últimas transações</h2>
          <Link
            href="/lancamentos"
            className="flex items-center gap-0.5 text-[#D85A30] text-xs font-semibold"
          >
            Ver todas <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="px-4 pb-2">
          {recentTransactions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-4xl mb-2">🐷</p>
              <p className="text-sm text-gray-500">Nenhum lançamento ainda</p>
              <p className="text-xs text-gray-400 mt-1">
                Comece registrando seu primeiro gasto!
              </p>
            </div>
          ) : (
            recentTransactions.map((t, i) => (
              <TransactionItem key={t.id} transaction={t} index={i} />
            ))
          )}
        </div>

        {recentTransactions.length === 0 && (
          <div className="px-4 pb-4">
            <Link
              href="/novo"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl brand-gradient text-white text-sm font-semibold"
            >
              <Plus className="w-4 h-4" />
              Lançar primeiro gasto
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
