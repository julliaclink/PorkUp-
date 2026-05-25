import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { LEVELS, getLevelByXP, getXPProgress, getXPToNextLevel, XP_EVENT_LABELS, formatXP } from "@/lib/gamification";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, Zap, Trophy, Star, Calendar, Target } from "lucide-react";
import type { UserChallenge, XPEvent, UserGamification } from "@/types";

export default async function ProgressoPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth");

  const [gamificationResult, challengesResult, xpEventsResult] = await Promise.all([
    supabase
      .from("user_gamification")
      .select("*")
      .eq("user_id", user.id)
      .single(),
    supabase
      .from("user_challenges")
      .select("*, challenge:challenges(*)")
      .eq("user_id", user.id)
      .order("joined_at", { ascending: false }),
    supabase
      .from("xp_events")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const gamification = gamificationResult.data as UserGamification | null;
  const challenges = (challengesResult.data || []) as UserChallenge[];
  const xpEvents = (xpEventsResult.data || []) as XPEvent[];

  if (!gamification) redirect("/auth");

  const currentLevel = getLevelByXP(gamification.xp_total);
  const progress = getXPProgress(gamification.xp_total);
  const toNextLevel = getXPToNextLevel(gamification.xp_total);

  const BADGES = [
    {
      id: "first_transaction",
      name: "Primeiro passo",
      description: "Registrou o primeiro lançamento",
      emoji: "🐣",
      unlocked: gamification.xp_total >= 15,
    },
    {
      id: "streak_3",
      name: "Consistência",
      description: "3 dias seguidos",
      emoji: "🔥",
      unlocked: gamification.longest_streak >= 3,
    },
    {
      id: "streak_7",
      name: "Semana perfeita",
      description: "7 dias seguidos",
      emoji: "⚡",
      unlocked: gamification.longest_streak >= 7,
    },
    {
      id: "streak_30",
      name: "Maratonista",
      description: "30 dias seguidos",
      emoji: "🏃",
      unlocked: gamification.longest_streak >= 30,
    },
    {
      id: "level_aprendiz",
      name: "Aprendiz",
      description: "Chegou ao nível Aprendiz",
      emoji: "📚",
      unlocked: gamification.xp_total >= 300,
    },
    {
      id: "level_consciente",
      name: "Consciente",
      description: "Chegou ao nível Consciente",
      emoji: "🧠",
      unlocked: gamification.xp_total >= 1000,
    },
    {
      id: "level_estrategista",
      name: "Estrategista",
      description: "Chegou ao nível Estrategista",
      emoji: "♟️",
      unlocked: gamification.xp_total >= 3000,
    },
    {
      id: "level_mestre",
      name: "Mestre",
      description: "Alcançou o nível máximo!",
      emoji: "🏆",
      unlocked: gamification.xp_total >= 8000,
    },
  ];

  return (
    <div className="pt-4 space-y-4">
      <div>
        <h1 className="text-xl font-black text-gray-900">Meu Progresso</h1>
        <p className="text-sm text-gray-500">Veja sua jornada financeira</p>
      </div>

      {/* Level Card */}
      <div className="brand-gradient rounded-2xl p-5 text-white shadow-lg shadow-[#D85A30]/20">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">{currentLevel.emoji}</span>
          <div>
            <p className="text-white/70 text-xs uppercase tracking-wider">Nível atual</p>
            <h2 className="text-2xl font-black">{currentLevel.name}</h2>
            <p className="text-white/80 text-sm">{formatXP(gamification.xp_total)}</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="h-3 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-white/70">
            <span>{progress}% do nível</span>
            {toNextLevel > 0 && <span>faltam {toNextLevel} XP</span>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-white/10 rounded-xl p-3 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-300" />
            <div>
              <p className="text-xs text-white/60">Streak atual</p>
              <p className="font-bold">{gamification.current_streak} dias</p>
            </div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-300" />
            <div>
              <p className="text-xs text-white/60">Recorde</p>
              <p className="font-bold">{gamification.longest_streak} dias</p>
            </div>
          </div>
        </div>
      </div>

      {/* Level Path */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 text-sm mb-3">Trilha de níveis</h3>
        <div className="space-y-2">
          {LEVELS.map((level, i) => {
            const isCurrentLevel = level.name === currentLevel.name;
            const isUnlocked = gamification.xp_total >= level.minXP;
            return (
              <div
                key={level.name}
                className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${
                  isCurrentLevel
                    ? "bg-[#FAECE7] border border-[#D85A30]/20"
                    : isUnlocked
                    ? "bg-gray-50"
                    : "opacity-40"
                }`}
              >
                <span className="text-xl">{level.emoji}</span>
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${isCurrentLevel ? "text-[#D85A30]" : "text-gray-700"}`}>
                    {level.name}
                  </p>
                  <p className="text-xs text-gray-400">{level.minXP.toLocaleString("pt-BR")} XP</p>
                </div>
                {isCurrentLevel && (
                  <span className="text-xs bg-[#D85A30] text-white px-2 py-0.5 rounded-full font-semibold">
                    Atual
                  </span>
                )}
                {isUnlocked && !isCurrentLevel && (
                  <span className="text-[#3B6D11] text-sm">✓</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 text-sm mb-3">Conquistas</h3>
        <div className="grid grid-cols-4 gap-3">
          {BADGES.map((badge) => (
            <div
              key={badge.id}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl text-center transition-all ${
                badge.unlocked ? "bg-[#FAECE7]" : "bg-gray-50 opacity-40 grayscale"
              }`}
            >
              <span className="text-2xl">{badge.emoji}</span>
              <span className="text-[9px] font-semibold text-gray-600 leading-tight">
                {badge.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Active Challenges */}
      {challenges.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm mb-3">Desafios</h3>
          <div className="space-y-3">
            {challenges.map((uc) => {
              if (!uc.challenge) return null;
              const pct = Math.round((uc.progress / uc.challenge.duration_days) * 100);
              return (
                <div key={`${uc.user_id}-${uc.challenge_id}`} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-[#D85A30]" />
                      <span className="text-sm font-semibold text-gray-800">
                        {uc.challenge.title}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      uc.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : uc.status === "failed"
                        ? "bg-red-100 text-red-600"
                        : "bg-[#FAECE7] text-[#D85A30]"
                    }`}>
                      {uc.status === "completed" ? "Concluído" : uc.status === "failed" ? "Falhou" : "Ativo"}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full brand-gradient"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400">
                    {uc.progress} de {uc.challenge.duration_days} dias · +{uc.challenge.xp_reward} XP
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* XP History */}
      {xpEvents.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm mb-3">Histórico de XP</h3>
          <div className="space-y-2">
            {xpEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-3 py-1">
                <div className="w-7 h-7 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-700">
                    {XP_EVENT_LABELS[event.event_type as keyof typeof XP_EVENT_LABELS] || event.event_type}
                  </p>
                </div>
                <span className="text-xs font-bold text-amber-500">+{event.xp_amount}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
