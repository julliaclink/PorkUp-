import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { TransactionListClient } from "@/components/transactions/TransactionListClient";
import { getCurrentMonthRange } from "@/lib/utils";
import type { Transaction } from "@/types";

export default async function LancamentosPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth");

  const { start, end } = getCurrentMonthRange();

  const { data } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .gte("date", start)
    .lte("date", end)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  const transactions = (data || []) as Transaction[];

  return (
    <div className="pt-4 space-y-4">
      <div>
        <h1 className="text-xl font-black text-gray-900">Lançamentos</h1>
        <p className="text-sm text-gray-500">Mês atual</p>
      </div>
      <TransactionListClient transactions={transactions} />
    </div>
  );
}
