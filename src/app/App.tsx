import { useState } from "react";
import { Sparkles, Terminal } from "lucide-react";
import { SectionMap } from "@/features/adventure-map";
import { useProgressStore } from "@/features/progress";

export function App() {
  const xp = useProgressStore((state) => state.xp);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold tracking-tight">
              Python Adventure Time
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-sm font-bold text-amber-400">
            <Sparkles className="h-4 w-4" />
            <span>{xp} XP</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {activeLessonId ? (
          <div className="mx-auto max-w-xl px-4 py-12 text-center">
            <p className="text-sm text-indigo-400">
              Lesson Player coming in Step 9!
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Selected: {activeLessonId}
            </h2>
            <button
              type="button"
              onClick={() => setActiveLessonId(null)}
              className="mt-6 rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
            >
              ← Back to Map
            </button>
          </div>
        ) : (
          <SectionMap onSelectLesson={setActiveLessonId} />
        )}
      </main>
    </div>
  );
}
