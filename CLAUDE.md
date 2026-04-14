# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite HMR)
npm run build     # Production build → dist/
npm run preview   # Preview production build locally
npm run lint      # ESLint check
```

No test suite is configured.

## Architecture

This is a single-page React 19 + Vite app with Tailwind CSS. All state is persisted to `localStorage` — there is no backend or external API.

**Data flow:**
- `useHabits` (`src/hooks/useHabits.js`) is the single source of truth. It loads/saves the habits array to `localStorage` under the key `"habit-tracker-habits"` and exposes `addHabit`, `deleteHabit`, and `toggleToday`.
- `App.jsx` owns modal visibility state and wires `useHabits` to all child components.

**Habit data shape:**
```js
{
  id: string,          // crypto.randomUUID()
  name: string,
  color: string,       // one of: blue | green | purple | red | orange | pink
  emoji: string,
  createdAt: string,   // "YYYY-MM-DD" local date
  completions: string[] // array of "YYYY-MM-DD" local date strings
}
```

**Streak logic** (`src/utils/streaks.js`):
- `calculateStreak(completions)` counts consecutive days ending today. If today is not completed, it counts backwards from yesterday. Always use `getLocalDateString()` (not `toISOString()`) to avoid UTC/local timezone bugs.

**Components:**
- `Dashboard` — derives stats (total habits, done today, best streak) from the habits array; purely presentational.
- `HabitCard` — displays a single habit with streak, toggle button, and two-step delete confirmation.
- `AddHabitModal` — form for name, emoji (from a fixed preset list), and color; calls `onAdd` then `onClose`.
- `GarminWatch` — decorative live clock showing CET/CEST time, updates every second via `setInterval`.

## Styling conventions

- Tailwind utility classes for layout/spacing; inline `style` props for precise visual effects (gradients, shadows, custom colors not in the Tailwind palette).
- Color theming for habits flows through a `COLOR_MAP` object in `HabitCard.jsx` — adding a new color requires entries in both `COLOR_MAP` (HabitCard) and the `COLORS` array (AddHabitModal).

## Git / GitHub

- Remote: `https://github.com/ocumeuscode/first-app-with-claude-code`
- Branch: `main`

**Commit and push policy (required):** After every meaningful change — completed feature, bug fix, refactor, or config update — stage the relevant files, write a clear descriptive commit message, and push to `origin/main`. Do not accumulate multiple changes across a session without committing. The goal is that the repo always reflects the latest working state so any version can be restored.
