"use server";

import { createClient } from "@/lib/supabase/server";
import { categorizeByKeyword } from "@/lib/categories";
import { awardXP } from "@/lib/actions/gamification";
import { revalidatePath } from "next/cache";

export async function createTransaction(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autenticado" };

  const amount = parseFloat(formData.get("amount") as string);
  const type = formData.get("type") as "income" | "expense";
  const description = formData.get("description") as string;
  const date = formData.get("date") as string;
  const categoryOverride = formData.get("category") as string;

  const category = categoryOverride || categorizeByKeyword(description);

  const { error } = await supabase.from("transactions").insert({
    user_id: user.id,
    amount,
    type,
    description,
    category,
    date,
  });

  if (error) return { error: error.message };

  const { newXP, leveledUp, newLevel } = await awardXP(user.id, "launch_transaction");

  revalidatePath("/dashboard");
  revalidatePath("/lancamentos");

  return { success: true, xpGained: 15, newXP, leveledUp, newLevel };
}

export async function deleteTransaction(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autenticado" };

  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/lancamentos");

  return { success: true };
}

export async function getTransactions(options?: {
  month?: string;
  category?: string;
  type?: string;
  limit?: number;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: [] };

  let query = supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  if (options?.month) {
    const [year, month] = options.month.split("-").map(Number);
    const start = new Date(year, month - 1, 1).toISOString().split("T")[0];
    const end = new Date(year, month, 0).toISOString().split("T")[0];
    query = query.gte("date", start).lte("date", end);
  }

  if (options?.category && options.category !== "all") {
    query = query.eq("category", options.category);
  }

  if (options?.type && options.type !== "all") {
    query = query.eq("type", options.type);
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;
  if (error) return { data: [] };
  return { data: data || [] };
}
