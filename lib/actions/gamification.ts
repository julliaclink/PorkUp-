"use server";

import { createClient } from "@/lib/supabase/server";
import {
  XP_REWARDS,
  getLevelByXP,
  checkStreakUpdate,
  getStreakBonus,
  didLevelUp,
} from "@/lib/gamification";
import type { XPEventType, UserGamification } from "@/types";

export async function awardXP(
  userId: string,
  eventType: XPEventType
): Promise<{ newXP: number; leveledUp: boolean; newLevel: string }> {
  const supabase = await createClient();
  const xpAmount = XP_REWARDS[eventType];

  const { data: gamification } = await supabase
    .from("user_gamification")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (!gamification) {
    return { newXP: xpAmount, leveledUp: false, newLevel: "Iniciante" };
  }

  const oldXP = gamification.xp_total;
  const newXP = oldXP + xpAmount;
  const newLevel = getLevelByXP(newXP);
  const leveledUp = didLevelUp(oldXP, newXP);

  await supabase
    .from("user_gamification")
    .update({ xp_total: newXP, level: newLevel.name })
    .eq("user_id", userId);

  await supabase.from("xp_events").insert({
    user_id: userId,
    event_type: eventType,
    xp_amount: xpAmount,
  });

  return { newXP, leveledUp, newLevel: newLevel.name };
}

export async function performDailyCheckin(userId: string): Promise<{
  isNewDay: boolean;
  isStreakBroken: boolean;
  newStreak: number;
  xpGained: number;
  leveledUp: boolean;
  newLevel: string;
  streakBonus: boolean;
}> {
  const supabase = await createClient();

  const { data: gamification } = await supabase
    .from("user_gamification")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (!gamification) {
    return {
      isNewDay: false,
      isStreakBroken: false,
      newStreak: 0,
      xpGained: 0,
      leveledUp: false,
      newLevel: "Iniciante",
      streakBonus: false,
    };
  }

  const { isNewDay, isStreakBroken, newStreak } = checkStreakUpdate(
    gamification as UserGamification
  );

  if (!isNewDay) {
    return {
      isNewDay: false,
      isStreakBroken: false,
      newStreak: gamification.current_streak,
      xpGained: 0,
      leveledUp: false,
      newLevel: gamification.level,
      streakBonus: false,
    };
  }

  const today = new Date().toISOString().split("T")[0];
  const longestStreak = Math.max(newStreak, gamification.longest_streak);

  await supabase
    .from("user_gamification")
    .update({
      current_streak: newStreak,
      longest_streak: longestStreak,
      last_checkin_date: today,
    })
    .eq("user_id", userId);

  const { leveledUp, newLevel } = await awardXP(userId, "daily_checkin");

  let streakBonus = false;
  const bonusEvent = getStreakBonus(newStreak);
  if (bonusEvent) {
    await awardXP(userId, bonusEvent);
    streakBonus = true;
  }

  return {
    isNewDay: true,
    isStreakBroken,
    newStreak,
    xpGained: XP_REWARDS.daily_checkin,
    leveledUp,
    newLevel,
    streakBonus,
  };
}
