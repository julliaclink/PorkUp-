"use server";

import { createClient } from "@/lib/supabase/server";
import { awardXP } from "@/lib/actions/gamification";
import { revalidatePath } from "next/cache";

export async function createGoal(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autenticado" };

  const title = formData.get("title") as string;
  const target_value = parseFloat(formData.get("target_value") as string);
  const deadline = formData.get("deadline") as string;

  const { error } = await supabase.from("goals").insert({
    user_id: user.id,
    title,
    target_value,
    current_value: 0,
    deadline,
    status: "active",
  });

  if (error) return { error: error.message };

  revalidatePath("/metas");
  return { success: true };
}

export async function updateGoalProgress(goalId: string, amount: number) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autenticado" };

  const { data: goal } = await supabase
    .from("goals")
    .select("*")
    .eq("id", goalId)
    .eq("user_id", user.id)
    .single();

  if (!goal) return { error: "Meta não encontrada" };

  const newValue = Math.min(goal.current_value + amount, goal.target_value);
  const wasAt25 = (goal.current_value / goal.target_value) < 0.25;
  const isNowAt25 = (newValue / goal.target_value) >= 0.25;
  const isCompleted = newValue >= goal.target_value;

  const updates: Record<string, unknown> = { current_value: newValue };
  if (isCompleted) updates.status = "completed";

  await supabase
    .from("goals")
    .update(updates)
    .eq("id", goalId);

  if (wasAt25 && isNowAt25) {
    await awardXP(user.id, "goal_progress_25");
  }
  if (isCompleted) {
    await awardXP(user.id, "goal_completed");
  }

  revalidatePath("/metas");
  return { success: true, completed: isCompleted };
}

export async function deleteGoal(goalId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autenticado" };

  await supabase
    .from("goals")
    .update({ status: "cancelled" })
    .eq("id", goalId)
    .eq("user_id", user.id);

  revalidatePath("/metas");
  return { success: true };
}
