# TaskFlow Pro

Aplikasi manajemen tugas modern berbasis **Next.js 16**, **React 19**, **Tailwind CSS v4**, **shadcn/ui**, **Lucide Icons**, **Supabase Auth & Database**, serta **Multi-Language (i18n)**.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## Fitur Utama

- **Multi-Language (i18n) & Auto-Detection**:
  - Bahasa Indonesia 🇮🇩, English 🇺🇸, 中文 (Chinese) 🇨🇳, 日本語 (Japanese) 🇯🇵, Español (Spanish) 🇪🇸.
  - Opsi **Auto (Browser)** yang otomatis mendeteksi bahasa sistem pengguna + manual switcher di top bar.
- **CRUD Task & Subtask**: Tambah, edit inline/drawer, tandai selesai, dan kelola checklist subtask.
- **Tampilan Kalender & Bento Widgets**: Visualisasi jadwal tugas bulanan, progress counter harian, filter kategori, dan milestone.
- **Autentikasi & Multi-Role (User / Admin)**: Login & Signup dengan Supabase Auth SSR.
- **Zero-Leakage Privacy (RLS Enforced)**: Data task privat per-pengguna melalui PostgreSQL Row Level Security. Admin hanya mengelola direktori user dan tidak dapat melihat tugas pengguna lain.
- **Tamu / Mode Offline**: Tanpa login, aplikasi otomatis memuat data dummy awal di `localStorage`.
- **Pure Dark Mode**: Dukungan tema gelap murni (`#000000`) dan tema terang Color Hunt palette (`#e3f2fd`, `#90caf9`, `#2196f3`, `#0d47a1`).
- **Mikro-Animasi**: Transisi layout, drawer slide-in, dan dialog menggunakan library `motion`.

---

## Informasi Akun Demo

| Role | Email | Password | Keterangan |
| :--- | :--- | :--- | :--- |
| **Guest / Tamu** | *(Tanpa Login)* | *(Tanpa Login)* | Menggunakan data dummy lokal (`localStorage`). |
| **User (Member)** | `user@example.com` | `password123` | Akses privat ke task pribadi via Supabase. |
| **Admin** | `admin@example.com` | `admin123` | Akses tab **Admin Console** (kelola role user; tanpa akses ke task user lain). |

> *Shortcut: Pada popup Login terdapat tombol "Quick Demo Login" untuk mengisi akun demo dengan 1 klik.*

---

## Setup Supabase Database & Auth Seed

1. Buka dashboard Supabase project Anda -> **SQL Editor**:
   [https://supabase.com/dashboard/project/xxwhvgriftpanhhyhaxz/sql](https://supabase.com/dashboard/project/xxwhvgriftpanhhyhaxz/sql)
2. Buka dan salin seluruh isi file `database_schema.sql` (sudah idempotent / aman dijalankan berulang kali).
3. Tempel di SQL Editor dan klik **Run**.

---

## Panduan Menjalankan Project

```bash
# Install dependency
pnpm install

# Jalankan unit test & verifikasi keamanan
pnpm run test:unit

# Jalankan server development
pnpm run dev

# Build production
pnpm run build
pnpm run start
```

Buka browser di [http://localhost:3000](http://localhost:3000).

---

## Struktur Direktori

```text
├── app/
│   ├── globals.css          # Token warna, Pure Dark Mode, & base style
│   ├── layout.tsx           # Root layout & font Inter
│   └── page.tsx             # State coordinator & view switcher
├── components/
│   ├── ui/                  # Primitif shadcn/ui (Button, Badge, Card, Input, Textarea, Progress)
│   ├── AdminDashboard.tsx   # Panel manajemen user & role
│   ├── AuthModal.tsx        # Dialog login/signup + Quick Demo Login
│   ├── BentoWidgets.tsx     # Widget statistik, kategori, & milestone
│   ├── CalendarView.tsx     # Grid kalender jadwal tugas bulanan
│   ├── CreateTaskModal.tsx  # Dialog tambah tugas
│   ├── Header.tsx           # Search bar, user badge, theme toggle, language switcher
│   ├── LanguageSwitcher.tsx # Dropdown pemilihan bahasa i18n & auto detect
│   ├── Sidebar.tsx          # Navigasi tab utama
│   ├── TaskCard.tsx         # Kartu tugas interaktif
│   └── TaskDrawer.tsx       # Drawer detail tugas & checklist subtasks
├── lib/
│   ├── i18n.ts              # Kamus terjemahan 5 bahasa & helper auto deteksi
│   ├── supabase.ts          # Client Supabase SSR (@supabase/ssr)
│   ├── taskService.ts       # Sinkronisasi Supabase + localStorage fallback
│   └── utils.ts             # Tailwind class merging (cn)
├── tests/
│   ├── security.test.ts     # Verifikasi keamanan RLS & anti-leakage
│   ├── unit.test.ts         # Unit test utility dan i18n
│   └── security.spec.ts     # Playwright E2E security boundary
├── types/
│   └── todo.ts              # Interface Task, Subtask, Category & Color tokens
├── database_schema.sql      # Skema database & akun demo seed (idempotent)
├── LICENSE                  # Lisensi MIT
└── README.md
```

---

## Lisensi

Proyek ini dilisensikan di bawah lisensi [MIT](LICENSE).
