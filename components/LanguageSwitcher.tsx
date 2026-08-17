"use client";

import { useState, useRef, useEffect } from "react";
import { Locale, LOCALES, LocaleOption } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Globe, ChevronDown, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  isAutoDetected: boolean;
  onSelectLocale: (locale: Locale, isAuto?: boolean) => void;
  onSelectAuto: () => void;
}

export function LanguageSwitcher({
  currentLocale,
  isAutoDetected,
  onSelectLocale,
  onSelectAuto,
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeOption = LOCALES.find((l) => l.code === currentLocale) || LOCALES[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="h-8 px-2.5 rounded-xl border border-[#90caf9]/50 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/80 hover:bg-[#e3f2fd] dark:hover:bg-zinc-800 text-[#0d47a1] dark:text-zinc-200 flex items-center gap-1.5 text-xs font-semibold"
        title="Pilih Bahasa / Select Language"
      >
        <Globe className="w-3.5 h-3.5 text-[#2196f3]" />
        <span className="text-sm leading-none">{activeOption.flag}</span>
        <span className="hidden sm:inline-block font-medium">{activeOption.label}</span>
        {isAutoDetected && (
          <span className="hidden md:inline-flex items-center text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-[#2196f3]/15 text-[#2196f3] dark:text-[#90caf9]">
            Auto
          </span>
        )}
        <ChevronDown className="w-3 h-3 text-[#37474f]/70 dark:text-zinc-400 opacity-60" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-zinc-950 border border-[#90caf9]/60 dark:border-zinc-800 shadow-xl p-1.5 z-50 overflow-hidden"
          >
            {/* Auto Detect Option */}
            <button
              onClick={() => {
                onSelectAuto();
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                isAutoDetected
                  ? "bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#2196f3]"
                  : "text-[#37474f] dark:text-zinc-400 hover:bg-[#f4f9fd] dark:hover:bg-zinc-900/60"
              }`}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#2196f3]" />
                <span>Auto (Browser)</span>
              </div>
              {isAutoDetected && <Check className="w-3.5 h-3.5 text-[#2196f3]" />}
            </button>

            <div className="h-px bg-[#90caf9]/30 dark:bg-zinc-800 my-1" />

            {/* Language Options */}
            <div className="space-y-0.5">
              {LOCALES.map((localeItem: LocaleOption) => {
                const isSelected = currentLocale === localeItem.code && !isAutoDetected;
                return (
                  <button
                    key={localeItem.code}
                    onClick={() => {
                      onSelectLocale(localeItem.code, false);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      isSelected
                        ? "bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#2196f3]"
                        : "text-[#37474f] dark:text-zinc-400 hover:bg-[#f4f9fd] dark:hover:bg-zinc-900/60"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{localeItem.flag}</span>
                      <span>{localeItem.label}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#2196f3]" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
