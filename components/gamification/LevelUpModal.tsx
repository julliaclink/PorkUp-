"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LEVEL_UP_MESSAGES, getLevelByXP } from "@/lib/gamification";
import { Sparkles } from "lucide-react";

interface LevelUpModalProps {
  open: boolean;
  newLevel: string;
  newXP: number;
  onClose: () => void;
}

export function LevelUpModal({ open, newLevel, newXP, onClose }: LevelUpModalProps) {
  const levelInfo = getLevelByXP(newXP);
  const message = LEVEL_UP_MESSAGES[newLevel] || `Parabéns! Você chegou ao nível ${newLevel}!`;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xs mx-auto text-center border-0 shadow-2xl rounded-3xl overflow-hidden p-0">
        <div className="brand-gradient p-8">
          <AnimatePresence>
            {open && (
              <>
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="text-7xl mb-4"
                >
                  {levelInfo.emoji}
                </motion.div>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-white" />
                    <span className="text-white/80 text-sm font-medium uppercase tracking-wider">
                      Subiu de nível!
                    </span>
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-3xl font-black text-white mb-1">{newLevel}</h2>
                  <p className="text-white/90 text-sm">{message}</p>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
        <div className="p-6 bg-white">
          <p className="text-gray-600 text-sm mb-4">
            Continue lançando seus gastos e subindo de nível! 🐷
          </p>
          <Button
            onClick={onClose}
            className="w-full brand-gradient text-white border-0 rounded-xl font-bold"
          >
            Arrasar! 🎉
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
