import type { LevelInfo, XPEventType, UserGamification } from "@/types";

export const LEVELS: LevelInfo[] = [
  { name: "Iniciante", minXP: 0, maxXP: 299, color: "#5F5E5A", emoji: "🐣" },
  { name: "Aprendiz", minXP: 300, maxXP: 999, color: "#185FA5", emoji: "📚" },
  { name: "Consciente", minXP: 1000, maxXP: 2999, color: "#BA7517", emoji: "🧠" },
  { name: "Estrategista", minXP: 3000, maxXP: 7999, color: "#993556", emoji: "♟️" },
  { name: "Mestre", minXP: 8000, maxXP: Infinity, color: "#D85A30", emoji: "🏆" },
];

export const XP_REWARDS: Record<XPEventType, number> = {
  daily_checkin: 10,
  launch_transaction: 15,
  csv_import: 100,
  weekly_review: 30,
  goal_progress_25: 20,
  goal_completed: 100,
  challenge_completed: 150,
  streak_7_days: 75,
  streak_30_days: 200,
  onboarding_complete: 50,
};

export const XP_EVENT_LABELS: Record<XPEventType, string> = {
  daily_checkin: "Check-in diário",
  launch_transaction: "Lançamento registrado",
  csv_import: "Importação CSV",
  weekly_review: "Revisão semanal",
  goal_progress_25: "25% da meta atingido",
  goal_completed: "Meta concluída!",
  challenge_completed: "Desafio completado!",
  streak_7_days: "7 dias seguidos!",
  streak_30_days: "30 dias seguidos!",
  onboarding_complete: "Cadastro concluído",
};

export function getLevelByXP(xp: number): LevelInfo {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXP) return LEVELS[i];
  }
  return LEVELS[0];
}

export function getXPProgress(xp: number): number {
  const level = getLevelByXP(xp);
  if (level.maxXP === Infinity) return 100;
  const range = level.maxXP - level.minXP + 1;
  const progress = xp - level.minXP;
  return Math.min(Math.round((progress / range) * 100), 100);
}

export function getNextLevel(xp: number): LevelInfo | null {
  const currentLevel = getLevelByXP(xp);
  const currentIndex = LEVELS.findIndex((l) => l.name === currentLevel.name);
  return currentIndex < LEVELS.length - 1 ? LEVELS[currentIndex + 1] : null;
}

export function getXPToNextLevel(xp: number): number {
  const nextLevel = getNextLevel(xp);
  if (!nextLevel) return 0;
  return nextLevel.minXP - xp;
}

export function didLevelUp(oldXP: number, newXP: number): boolean {
  const oldLevel = getLevelByXP(oldXP);
  const newLevel = getLevelByXP(newXP);
  return oldLevel.name !== newLevel.name;
}

export function checkStreakUpdate(gamification: UserGamification): {
  isNewDay: boolean;
  isStreakBroken: boolean;
  newStreak: number;
} {
  const today = new Date().toISOString().split("T")[0];
  const lastCheckin = gamification.last_checkin_date;

  if (!lastCheckin) {
    return { isNewDay: true, isStreakBroken: false, newStreak: 1 };
  }

  if (lastCheckin === today) {
    return { isNewDay: false, isStreakBroken: false, newStreak: gamification.current_streak };
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  if (lastCheckin === yesterdayStr) {
    return {
      isNewDay: true,
      isStreakBroken: false,
      newStreak: gamification.current_streak + 1,
    };
  }

  return { isNewDay: true, isStreakBroken: true, newStreak: 1 };
}

export function getStreakBonus(newStreak: number): XPEventType | null {
  if (newStreak === 7) return "streak_7_days";
  if (newStreak === 30) return "streak_30_days";
  return null;
}

export const STREAK_MESSAGES_BROKEN = [
  "Não desanime! Cada dia é uma nova chance de começar 🐷",
  "O importante é retomar! Seu cofrinho está esperando você 💪",
  "Recomeços fazem parte da jornada. Vamos juntos! 🌱",
];

export function getRandomStreakBrokenMessage(): string {
  return STREAK_MESSAGES_BROKEN[
    Math.floor(Math.random() * STREAK_MESSAGES_BROKEN.length)
  ];
}

export const LEVEL_UP_MESSAGES: Record<string, string> = {
  Aprendiz: "Você saiu do zero! Agora é Aprendiz! 📚",
  Consciente: "Incrível! Você chegou a Consciente! 🧠",
  Estrategista: "Nível épico! Bem-vindo ao time dos Estrategistas! ♟️",
  Mestre: "LENDÁRIO! Você se tornou um Mestre Financeiro! 🏆",
};

export function formatXP(xp: number): string {
  return `${xp.toLocaleString("pt-BR")} XP`;
}
