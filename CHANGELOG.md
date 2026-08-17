# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-08-18

### Added
- **Core Todo Management**:
  - Full CRUD tasks with subtasks support.
  - Interactive drawer detail view for live editing.
  - Category tags (Work, Personal, Design, Shopping).
  - Search filter and category selector.
- **Calendar & Bento Dashboard**:
  - Monthly task calendar grid view.
  - Bento statistical widgets (daily progress counter, category breakdown, upcoming milestones).
- **Authentication & Authorization**:
  - Supabase Auth SSR integration (Email & Password).
  - Multi-role architecture (`user` and `admin`).
  - Quick 1-click Demo Login shortcut for User & Admin.
- **Security & Privacy (Zero-Leakage RLS)**:
  - PostgreSQL Row Level Security enforced on `tasks` and `profiles`.
  - Creator-only data isolation (admins cannot view or mutate tasks of other members).
  - Non-recursive `is_admin()` helper function with `SECURITY DEFINER`.
- **Pure Dark Mode & Theming**:
  - Pure Black (`#000000`) dark theme and Color Hunt palette light theme (`#e3f2fd`, `#90caf9`, `#2196f3`, `#0d47a1`).
  - Persistent theme switching saved in `localStorage`.
- **Internationalization (i18n)**:
  - Support for 5 languages: Indonesian (🇮🇩), English (🇺🇸), Chinese (🇨🇳), Japanese (🇯🇵), Spanish (🇪🇸).
  - Automatic browser language detection (`navigator.language`) with manual switcher.
- **Animations & Micro-interactions**:
  - Smooth spring transitions, layout shifts, and modal popups using `motion`.
- **Testing & Verification**:
  - Unit tests verifying i18n dictionaries and class merging utilities.
  - Security suite testing SQL schema, search path safety, and RLS leakage barriers.
  - Playwright E2E configuration and test guards.
- **Documentation & Open Source**:
  - MIT License added.
  - Comprehensive `README.md` with demo credentials and SQL setup guide.
  - Idempotent `database_schema.sql` database initialization script.
