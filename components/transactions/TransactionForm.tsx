"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { createTransaction } from "@/lib/actions/transactions";
import { categorizeByKeyword, ALL_CATEGORY_NAMES, getCategoryColor } from "@/lib/categories";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LevelUpModal } from "@/components/gamification/LevelUpModal";
import { XPAnimation } from "@/components/gamification/XPAnimation";
import { Loader2, TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export function TransactionForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [type, setType] = useState<"expense" | "income">("expense");
  const [description, setDescription] = useState("");
  const [suggestedCategory, setSuggestedCategory] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showXP, setShowXP] = useState(false);
  const [xpAmount, setXPAmount] = useState(0);
  const [leveledUp, setLeveledUp] = useState(false);
  const [newLevel, setNewLevel] = useState("");
  const [newXP, setNewXP] = useState(0);

  const today = format(new Date(), "yyyy-MM-dd");

  useEffect(() => {
    if (description.length >= 3) {
      const cat = categorizeByKeyword(description);
      setSuggestedCategory(cat);
      if (!selectedCategory) setSelectedCategory(cat);
    }
  }, [description, selectedCategory]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (selectedCategory) formData.set("category", selectedCategory);

    startTransition(async () => {
      const result = await createTransaction(formData);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      setXPAmount(result.xpGained || 15);
      setShowXP(true);
      if (result.leveledUp) {
        setNewLevel(result.newLevel || "");
        setNewXP(result.newXP || 0);
        setLeveledUp(true);
      }
      toast.success("Lançamento registrado! 🐷");
      form.reset();
      setDescription("");
      setSelectedCategory("");
      setSuggestedCategory("");
      setTimeout(() => router.push("/dashboard"), 1200);
    });
  }

  const categoryNames = type === "income"
    ? ["Receita", ...ALL_CATEGORY_NAMES.filter((c) => c !== "Receita")]
    : ALL_CATEGORY_NAMES.filter((c) => c !== "Receita");

  return (
    <>
      <XPAnimation
        show={showXP}
        amount={xpAmount}
        onComplete={() => setShowXP(false)}
      />
      <LevelUpModal
        open={leveledUp}
        newLevel={newLevel}
        newXP={newXP}
        onClose={() => {
          setLeveledUp(false);
          router.push("/dashboard");
        }}
      />

      <div className="pt-4 pb-6">
        <h1 className="text-xl font-black text-gray-900 mb-1">Novo lançamento</h1>
        <p className="text-sm text-gray-500">Registre um gasto ou receita</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Type Toggle */}
        <div className="flex rounded-2xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => {
              setType("expense");
              setSelectedCategory("");
              setSuggestedCategory("");
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              type === "expense"
                ? "bg-white text-[#D85A30] shadow-sm"
                : "text-gray-400"
            }`}
          >
            <TrendingDown className="w-4 h-4" />
            Gasto
          </button>
          <button
            type="button"
            onClick={() => {
              setType("income");
              setSelectedCategory("Receita");
              setSuggestedCategory("Receita");
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              type === "income"
                ? "bg-white text-[#3B6D11] shadow-sm"
                : "text-gray-400"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            Receita
          </button>
        </div>

        <input type="hidden" name="type" value={type} />

        {/* Amount */}
        <div className="space-y-1.5">
          <Label htmlFor="amount">Valor (R$)</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">
              R$
            </span>
            <Input
              id="amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0,00"
              required
              className="h-12 pl-9 rounded-xl border-gray-200 text-base font-semibold"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <Label htmlFor="description">Descrição</Label>
          <div className="relative">
            <Input
              id="description"
              name="description"
              type="text"
              placeholder="Ex: iFood - Pizza, Uber, Salário..."
              required
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setSelectedCategory("");
              }}
              className="h-12 rounded-xl border-gray-200"
            />
            {suggestedCategory && description.length >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D85A30]" />
                <span className="text-[10px] text-[#D85A30] font-semibold">
                  {suggestedCategory}
                </span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label>Categoria</Label>
          <div className="flex flex-wrap gap-2">
            {categoryNames.map((cat) => {
              const color = getCategoryColor(cat);
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    isSelected
                      ? "text-white border-transparent"
                      : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                  style={
                    isSelected
                      ? { backgroundColor: color, borderColor: color }
                      : {}
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Date */}
        <div className="space-y-1.5">
          <Label htmlFor="date">Data</Label>
          <Input
            id="date"
            name="date"
            type="date"
            defaultValue={today}
            required
            className="h-12 rounded-xl border-gray-200"
          />
        </div>

        <Button
          type="submit"
          disabled={isPending || !selectedCategory}
          className="w-full h-12 rounded-xl brand-gradient border-0 text-white font-bold text-sm hover:opacity-90 transition-opacity"
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            `Registrar ${type === "income" ? "receita" : "gasto"} +15 XP`
          )}
        </Button>
      </form>
    </>
  );
}
