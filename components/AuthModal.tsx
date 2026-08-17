"use client";

import { useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, LogIn, UserPlus, Lock, Mail, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Translations } from "@/lib/i18n";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  t: Translations;
}

export function AuthModal({ isOpen, onClose, onSuccess, t }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const setPreset = (presetEmail: string, presetPass: string) => {
    setEmail(presetEmail);
    setPassword(presetPass);
    setIsSignUp(false);
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    if (!isSupabaseConfigured || !supabase) {
      setTimeout(() => {
        setLoading(false);
        onSuccess();
        onClose();
      }, 400);
      return;
    }

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName, role: "user" },
          },
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
      onSuccess();
      onClose();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg("Authentication error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0d47a1]/20 dark:bg-black/80 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          className="bg-white dark:bg-zinc-950 rounded-2xl p-6 w-full max-w-sm shadow-xl border border-[#90caf9]/50 dark:border-zinc-800 relative z-10"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#0d47a1] dark:bg-[#2196f3] text-white flex items-center justify-center">
                {isSignUp ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              </div>
              <h3 className="text-base font-bold text-[#0d47a1] dark:text-[#f0f7ff]">
                {isSignUp ? t.createAccount : t.welcomeBack}
              </h3>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-[#37474f] dark:text-zinc-400 h-7 w-7">
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Quick preset buttons */}
          {!isSignUp && (
            <div className="mb-4 p-2.5 rounded-xl bg-[#e3f2fd]/60 dark:bg-zinc-900 border border-[#90caf9]/40 dark:border-zinc-800 space-y-1.5">
              <p className="text-[10px] font-bold text-[#0d47a1] dark:text-zinc-400 uppercase tracking-wider">
                {t.quickDemoLogin}
              </p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPreset("user@example.com", "password123")}
                  className="flex-1 text-[11px] h-7 dark:bg-zinc-950"
                >
                  {t.demoUser}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPreset("admin@example.com", "admin123")}
                  className="flex-1 text-[11px] h-7 dark:bg-zinc-950"
                >
                  {t.demoAdmin}
                </Button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="mb-4 p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {isSignUp && (
              <div>
                <label className="block text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-1">
                  {t.fullName}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#37474f]/60 dark:text-zinc-500 w-3.5 h-3.5" />
                  <Input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Carter"
                    className="pl-9"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-1">
                {t.email}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#37474f]/60 dark:text-zinc-500 w-3.5 h-3.5" />
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="pl-9"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-1">
                {t.password}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#37474f]/60 dark:text-zinc-500 w-3.5 h-3.5" />
                <Input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-9"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full font-bold mt-2"
            >
              {loading ? t.processing : isSignUp ? t.signup : t.login}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg("");
              }}
              className="text-xs font-medium text-[#2196f3] hover:underline cursor-pointer"
            >
              {isSignUp ? t.haveAccount : t.noAccount}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
