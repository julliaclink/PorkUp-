"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createGoal } from "@/lib/actions/goals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { format, addMonths } from "date-fns";

export function NewGoalForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const defaultDeadline = format(addMonths(new Date(), 3), "yyyy-MM-dd");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await createGoal(formData);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Meta criada! Agora é correr atrás! 🐷");
      setIsOpen(false);
    });
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full h-12 rounded-xl brand-gradient border-0 text-white font-bold"
      >
        <Plus className="w-4 h-4 mr-1" />
        Nova meta
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end"
            onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="w-full max-w-md mx-auto bg-white rounded-t-3xl p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-black text-gray-900">Nova meta</h2>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label>Nome da meta</Label>
                  <Input
                    name="title"
                    placeholder="Ex: Reserva de emergência"
                    required
                    className="h-11 rounded-xl border-gray-200"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>Valor alvo (R$)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">R$</span>
                    <Input
                      name="target_value"
                      type="number"
                      min="1"
                      step="0.01"
                      placeholder="0,00"
                      required
                      className="h-11 pl-9 rounded-xl border-gray-200"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>Prazo</Label>
                  <Input
                    name="deadline"
                    type="date"
                    defaultValue={defaultDeadline}
                    required
                    className="h-11 rounded-xl border-gray-200"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full h-11 rounded-xl brand-gradient border-0 text-white font-bold mt-2"
                >
                  {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Criar meta"}
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
