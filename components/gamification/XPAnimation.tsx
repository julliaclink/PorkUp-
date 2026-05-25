"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

interface XPAnimationProps {
  show: boolean;
  amount: number;
  onComplete?: () => void;
}

export function XPAnimation({ show, amount, onComplete }: XPAnimationProps) {
  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          initial={{ y: 0, opacity: 1, scale: 0.8 }}
          animate={{ y: -80, opacity: 0, scale: 1.2 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="fixed bottom-32 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="flex items-center gap-1 bg-amber-400 text-white px-4 py-2 rounded-full shadow-lg font-bold text-sm xp-glow">
            <Zap className="w-4 h-4" />
            +{amount} XP!
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
