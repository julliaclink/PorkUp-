"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { signIn, signUp } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function AuthForm() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      if (mode === "login") {
        const result = await signIn(formData);
        if (result?.error) toast.error(translateError(result.error));
      } else {
        const result = await signUp(formData);
        if (result?.error) {
          toast.error(translateError(result.error));
        } else {
          toast.success("Conta criada! Verifique seu e-mail para confirmar.");
        }
      }
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAECE7] to-white flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-8"
      >
        <div className="text-7xl mb-3">🐷</div>
        <h1 className="text-4xl font-black text-gray-900">
          Pork<span className="text-[#D85A30]">Up</span>
        </h1>
        <p className="text-gray-500 text-sm mt-1">Faça seu cofrinho crescer</p>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="w-full max-w-sm bg-white rounded-2xl shadow-xl shadow-black/5 p-6"
      >
        {/* Tabs */}
        <div className="flex rounded-xl bg-gray-100 p-1 mb-6">
          {(["login", "signup"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setMode(tab)}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                mode === tab
                  ? "bg-white text-[#D85A30] shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab === "login" ? "Entrar" : "Criar conta"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {mode === "signup" && (
              <motion.div
                key="name"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="space-y-1.5 pb-0.5">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Seu nome"
                    required={mode === "signup"}
                    className="h-11 rounded-xl border-gray-200"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-1.5">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="voce@email.com"
              required
              className="h-11 rounded-xl border-gray-200"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">Senha</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                minLength={6}
                className="h-11 rounded-xl border-gray-200 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isPending}
            className="w-full h-11 rounded-xl brand-gradient border-0 text-white font-semibold text-sm hover:opacity-90 transition-opacity mt-2"
          >
            {isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : mode === "login" ? (
              "Entrar na conta"
            ) : (
              "Criar minha conta grátis"
            )}
          </Button>
        </form>

        {mode === "login" && (
          <p className="text-center text-xs text-gray-400 mt-4">
            Não tem conta?{" "}
            <button
              onClick={() => setMode("signup")}
              className="text-[#D85A30] font-semibold hover:underline"
            >
              Crie agora, é grátis!
            </button>
          </p>
        )}

        {mode === "signup" && (
          <p className="text-center text-xs text-gray-400 mt-4">
            Já tem conta?{" "}
            <button
              onClick={() => setMode("login")}
              className="text-[#D85A30] font-semibold hover:underline"
            >
              Fazer login
            </button>
          </p>
        )}
      </motion.div>

      <p className="text-xs text-gray-400 mt-6 text-center max-w-xs">
        Seus dados ficam seguros e nunca conectamos com seu banco 🔒
      </p>
    </div>
  );
}

function translateError(error: string): string {
  if (error.includes("Invalid login credentials")) return "E-mail ou senha incorretos";
  if (error.includes("Email already registered")) return "Este e-mail já está cadastrado";
  if (error.includes("Password should be at least")) return "A senha deve ter ao menos 6 caracteres";
  if (error.includes("Unable to validate email")) return "E-mail inválido";
  if (error.includes("Email not confirmed")) return "Confirme seu e-mail antes de entrar";
  return error;
}
