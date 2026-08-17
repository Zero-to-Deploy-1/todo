"use client";

import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Users, UserCheck, ShieldAlert, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Translations } from "@/lib/i18n";

interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: "user" | "admin";
  created_at: string;
}

const DEMO_PROFILES: Profile[] = [
  {
    id: "usr_1",
    email: "alex@example.com",
    full_name: "Alex Doe",
    role: "admin",
    created_at: "2026-08-01T08:00:00Z",
  },
  {
    id: "usr_2",
    email: "sarah.j@company.org",
    full_name: "Sarah Jenkins",
    role: "user",
    created_at: "2026-08-10T11:20:00Z",
  },
  {
    id: "usr_3",
    email: "michael.t@techdev.io",
    full_name: "Michael Torres",
    role: "user",
    created_at: "2026-08-15T14:45:00Z",
  },
];

interface AdminDashboardProps {
  t: Translations;
}

export function AdminDashboard({ t }: AdminDashboardProps) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadProfiles() {
      if (isSupabaseConfigured && supabase) {
        try {
          const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .order("created_at", { ascending: false });

          if (!error && data && data.length > 0) {
            setProfiles(data);
            setLoading(false);
            return;
          }
        } catch (e) {
          console.warn("Supabase profiles query:", e);
        }
      }
      setProfiles(DEMO_PROFILES);
      setLoading(false);
    }
    loadProfiles();
  }, []);

  const toggleRole = async (profile: Profile) => {
    const newRole = profile.role === "admin" ? "user" : "admin";
    setProfiles((prev) =>
      prev.map((p) => (p.id === profile.id ? { ...p, role: newRole } : p))
    );

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from("profiles")
          .update({ role: newRole })
          .eq("id", profile.id);
      } catch (e) {
        console.error("Failed to update role:", e);
      }
    }
  };

  const filtered = profiles.filter(
    (p) =>
      p.email.toLowerCase().includes(search.toLowerCase()) ||
      p.full_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Privacy Notice Banner */}
      <div className="p-4 rounded-2xl bg-[#e3f2fd] dark:bg-zinc-900 border border-[#90caf9]/50 dark:border-zinc-800 flex items-start gap-3">
        <div className="p-2 rounded-xl bg-[#0d47a1] dark:bg-[#2196f3] text-white">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-[#0d47a1] dark:text-[#f0f7ff]">
            {t.zeroLeakageNotice}
          </h4>
          <p className="text-[11px] text-[#37474f] dark:text-zinc-400 mt-0.5 leading-relaxed">
            {t.zeroLeakageDesc}
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#2196f3] flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-[#37474f] dark:text-zinc-400 font-semibold uppercase tracking-wider">
              {t.totalUsers}
            </p>
            <h3 className="text-xl font-black text-[#0d47a1] dark:text-[#f0f7ff]">{profiles.length}</h3>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0d47a1] dark:bg-[#2196f3] text-white flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-[#37474f] dark:text-zinc-400 font-semibold uppercase tracking-wider">
              {t.admins}
            </p>
            <h3 className="text-xl font-black text-[#0d47a1] dark:text-[#f0f7ff]">
              {profiles.filter((p) => p.role === "admin").length}
            </h3>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#2196f3] text-white flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-[#37474f] dark:text-zinc-400 font-semibold uppercase tracking-wider">
              {t.member}
            </p>
            <h3 className="text-xl font-black text-[#0d47a1] dark:text-[#f0f7ff]">
              {profiles.filter((p) => p.role === "user").length}
            </h3>
          </div>
        </Card>
      </div>

      {/* Users Management Table */}
      <Card className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <CardTitle className="text-sm">{t.userDirectory}</CardTitle>
            <p className="text-[11px] text-[#37474f] dark:text-zinc-400 mt-0.5">
              {t.userDirSub}
            </p>
          </div>
          <div className="relative w-full sm:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#37474f]/60 dark:text-zinc-500 w-3 h-3" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="pl-8 h-8 text-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#90caf9]/40 dark:border-zinc-800 text-[#0d47a1] dark:text-zinc-400 uppercase font-bold text-[10px]">
                <th className="pb-2.5 px-2">{t.memberCol}</th>
                <th className="pb-2.5 px-2">{t.roleCol}</th>
                <th className="pb-2.5 px-2">{t.joinedCol}</th>
                <th className="pb-2.5 px-2 text-right">{t.actionCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#90caf9]/20 dark:divide-zinc-800/60">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#f4f9fd] dark:hover:bg-zinc-900/50 transition">
                  <td className="py-2.5 px-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#90caf9] border border-[#90caf9]/50 dark:border-zinc-700 flex items-center justify-center font-bold text-[11px]">
                        {p.full_name ? p.full_name.slice(0, 2).toUpperCase() : "US"}
                      </div>
                      <div>
                        <p className="font-bold text-xs text-[#0d47a1] dark:text-zinc-200">{p.full_name || "Anonymous"}</p>
                        <p className="text-[10px] text-[#37474f] dark:text-zinc-400">{p.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-2">
                    <Badge
                      variant={p.role === "admin" ? "default" : "secondary"}
                      className="capitalize text-[10px] py-0 px-2 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {p.role}
                    </Badge>
                  </td>
                  <td className="py-2.5 px-2 text-[#37474f] dark:text-zinc-400 text-[11px]">
                    {new Date(p.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-2.5 px-2 text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toggleRole(p)}
                      className="text-[11px] h-6 px-2.5 rounded-lg"
                    >
                      {p.role === "admin" ? t.demote : t.promote}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
