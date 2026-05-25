import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { GoalCard } from "@/components/goals/GoalCard";
import { NewGoalForm } from "@/components/goals/NewGoalForm";
import { formatCurrency } from "@/lib/utils";
import { Target, CheckCircle2 } from "lucide-react";
import type { Goal } from "@/types";

export default async function MetasPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth");

  const { data } = await supabase
    .from("goals")
    .select("*")
    .eq("user_id", user.id)
    .in("status", ["active", "completed"])
    .order("created_at", { ascending: false });

  const goals = (data || []) as Goal[];
  const activeGoals = goals.filter((g) => g.status === "active");
  const completedGoals = goals.filter((g) => g.status === "completed");

  const totalTarget = activeGoals.reduce((s, g) => s + g.target_value, 0);
  const totalSaved = activeGoals.reduce((s, g) => s + g.current_value, 0);

  return (
    <div className="pt-4 space-y-4">
      <div>
        <h1 className="text-xl font-black text-gray-900">Metas</h1>
        <p className="text-sm text-gray-500">Conquiste seus objetivos financeiros</p>
      </div>

      {/* Summary */}
      {activeGoals.length > 0 && (
        <div className="brand-gradient rounded-2xl p-4 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-white/70" />
            <p className="text-white/70 text-xs">{activeGoals.length} meta{activeGoals.length !== 1 ? "s" : ""} ativa{activeGoals.length !== 1 ? "s" : ""}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-white/60 text-xs">Economizados</p>
              <p className="text-white font-bold">{formatCurrency(totalSaved)}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-white/60 text-xs">Objetivo total</p>
              <p className="text-white font-bold">{formatCurrency(totalTarget)}</p>
            </div>
          </div>
        </div>
      )}

      {/* New Goal Button */}
      <NewGoalForm />

      {/* Active Goals */}
      {activeGoals.length > 0 ? (
        <div className="space-y-3">
          <h2 className="font-bold text-gray-700 text-sm">Metas ativas</h2>
          {activeGoals.map((goal, i) => (
            <GoalCard key={goal.id} goal={goal} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-2">🎯</p>
          <p className="text-sm font-semibold text-gray-600">Nenhuma meta ativa</p>
          <p className="text-xs text-gray-400 mt-1">
            Crie sua primeira meta financeira!
          </p>
        </div>
      )}

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#3B6D11]" />
            <h2 className="font-bold text-gray-700 text-sm">Concluídas</h2>
          </div>
          {completedGoals.map((goal, i) => (
            <GoalCard key={goal.id} goal={goal} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
