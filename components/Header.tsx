"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, CheckSquare, LogIn, Sun, Moon } from "lucide-react";
import { Locale, Translations } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenCreate: () => void;
  onOpenAuth: () => void;
  user: { email?: string; full_name?: string } | null;
  darkMode: boolean;
  onToggleTheme: () => void;
  currentLocale: Locale;
  isAutoDetected: boolean;
  onSelectLocale: (locale: Locale, isAuto?: boolean) => void;
  onSelectAuto: () => void;
  t: Translations;
}

export function Header({
  searchQuery,
  onSearchChange,
  onOpenCreate,
  onOpenAuth,
  user,
  darkMode,
  onToggleTheme,
  currentLocale,
  isAutoDetected,
  onSelectLocale,
  onSelectAuto,
  t,
}: HeaderProps) {
  return (
    <header className="fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] bg-[#f4f9fd]/85 dark:bg-black/85 backdrop-blur-md flex justify-between items-center h-16 px-4 md:px-8 z-30 border-b border-[#90caf9]/40 dark:border-zinc-800/80 transition-colors gap-2">
      <div className="flex items-center gap-2 md:hidden">
        <div className="w-8 h-8 rounded-xl bg-[#0d47a1] dark:bg-[#2196f3] flex items-center justify-center text-white">
          <CheckSquare className="w-4 h-4" />
        </div>
        <span className="font-bold text-sm text-[#0d47a1] dark:text-[#f0f7ff] hidden sm:inline">{t.appName}</span>
      </div>

      {/* Search Input */}
      <div className="flex-1 max-w-sm sm:max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#37474f]/70 dark:text-zinc-500 w-3.5 h-3.5" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="pl-9 h-8 text-xs"
        />
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Language Switcher Dropdown with Auto-detect */}
        <LanguageSwitcher
          currentLocale={currentLocale}
          isAutoDetected={isAutoDetected}
          onSelectLocale={onSelectLocale}
          onSelectAuto={onSelectAuto}
        />

        {/* Dark Mode Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleTheme}
          className="h-8 w-8 text-[#0d47a1] dark:text-zinc-300 hover:bg-[#e3f2fd] dark:hover:bg-zinc-900"
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </Button>

        <Button
          size="icon"
          onClick={onOpenCreate}
          className="md:hidden h-8 w-8"
        >
          <Plus className="w-4 h-4" />
        </Button>

        {user ? (
          <div className="w-8 h-8 rounded-xl bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#90caf9] border border-[#90caf9] dark:border-zinc-700 flex items-center justify-center font-bold text-xs">
            {user.full_name ? user.full_name.slice(0, 2).toUpperCase() : "US"}
          </div>
        ) : (
          <Button
            size="sm"
            onClick={onOpenAuth}
            className="text-xs h-8 px-3"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.login}</span>
          </Button>
        )}
      </div>
    </header>
  );
}
