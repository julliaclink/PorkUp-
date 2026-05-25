"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TransactionItem } from "@/components/transactions/TransactionItem";
import { ALL_CATEGORY_NAMES } from "@/lib/categories";
import { formatCurrency, getMonthOptions } from "@/lib/utils";
import { Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { Transaction } from "@/types";

interface TransactionListClientProps {
  transactions: Transaction[];
}

export function TransactionListClient({ transactions }: TransactionListClientProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const filtered = transactions.filter((t) => {
    const matchSearch =
      !search || t.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      selectedCategory === "all" || t.category === selectedCategory;
    const matchType = selectedType === "all" || t.type === selectedType;
    return matchSearch && matchCategory && matchType;
  });

  const totalIncome = filtered
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-green-50 rounded-xl p-3">
          <p className="text-xs text-green-600 font-medium">Entradas</p>
          <p className="text-base font-bold text-green-700">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="bg-red-50 rounded-xl p-3">
          <p className="text-xs text-red-500 font-medium">Saídas</p>
          <p className="text-base font-bold text-red-600">{formatCurrency(totalExpense)}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Buscar lançamentos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-10 rounded-xl border-gray-200 text-sm"
        />
      </div>

      {/* Type Filter */}
      <div className="flex gap-2">
        {[
          { value: "all", label: "Todos" },
          { value: "expense", label: "Gastos" },
          { value: "income", label: "Receitas" },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => setSelectedType(opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
              selectedType === opt.value
                ? "bg-[#D85A30] text-white border-[#D85A30]"
                : "bg-white text-gray-500 border-gray-200"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
            selectedCategory === "all"
              ? "bg-gray-800 text-white border-gray-800"
              : "bg-white text-gray-500 border-gray-200"
          }`}
        >
          Todas
        </button>
        {ALL_CATEGORY_NAMES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              selectedCategory === cat
                ? "bg-gray-800 text-white border-gray-800"
                : "bg-white text-gray-500 border-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4 py-2">
        {filtered.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-3xl mb-2">🔍</p>
            <p className="text-sm text-gray-500">Nenhum lançamento encontrado</p>
          </div>
        ) : (
          filtered.map((t, i) => (
            <TransactionItem key={t.id} transaction={t} index={i} />
          ))
        )}
      </div>

      <p className="text-center text-xs text-gray-400">
        {filtered.length} lançamento{filtered.length !== 1 ? "s" : ""}
      </p>
    </div>
  );
}
