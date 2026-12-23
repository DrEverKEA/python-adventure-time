import { useState } from "react";
import { BrowserRouter, Link } from "react-router";
import { Flame, Sparkles, Terminal } from "lucide-react";
import { useProgressStore } from "@/features/progress";
import { ProgressDrawer } from "@/features/progress/components/ProgressDrawer";
import { AppRoutes } from "./router";

export function App() {
  const xp = useProgressStore((state) => state.xp);
  const streak = useProgressStore((state) => state.streak);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Terminal className="h-5 w-5" />
              </div>
              <span className="text-lg font-extrabold tracking-tight">
                Python Adventure Time
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <div
                title="Daily Streak"
                className="flex items-center gap-1 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-sm font-bold text-orange-400"
              >
                <Flame className="h-4 w-4" />
                <span>{streak}</span>
              </div>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-sm font-bold text-amber-400 transition-colors hover:bg-amber-500/20"
              >
                <Sparkles className="h-4 w-4" />
                <span>{xp} XP</span>
              </button>
            </div>
          </div>
        </header>

        <main>
          <AppRoutes />
        </main>

        <ProgressDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}
