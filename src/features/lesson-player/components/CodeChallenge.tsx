import { useRef, useState } from "react";
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror";
import { MobileKeyBar } from "./MobileKeyBar";
import { InlineCodeText } from "@/shared/ui/InlineCodeText";
import { python } from "@codemirror/lang-python";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { CodeExercise } from "@/curriculum/schema";
import { usePythonRunner, type RunResult } from "@/features/python-runner";

interface CodeChallengeProps {
  exercise: CodeExercise;
  onComplete: () => void;
}

export function CodeChallenge({ exercise, onComplete }: CodeChallengeProps) {
  const [code, setCode] = useState(exercise.starterCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [hintIndex, setHintIndex] = useState(-1);
  const [showSolution, setShowSolution] = useState(false);

  const editorRef = useRef<ReactCodeMirrorRef>(null);

  function handleInsertText(text: string) {
    const view = editorRef.current?.view;
    if (view) {
      const { from, to } = view.state.selection.main;
      view.dispatch({
        changes: { from, to, insert: text },
        selection: { anchor: from + text.length },
      });
      view.focus();
      return;
    }
    setCode((prev) => prev + text);
  }

  const { isReady, isRunning, initError, runPython } = usePythonRunner();

  async function handleRun() {
    const runResult = await runPython(code, exercise.testCode);
    setResult(runResult);
  }

  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-xl font-bold text-white">
        <InlineCodeText text={exercise.prompt} />
      </h2>

      {/* CodeMirror Python Editor + Mobile Key Bar */}
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <CodeMirror
          ref={editorRef}
          value={code}
          height="200px"
          theme="dark"
          extensions={[python()]}
          onChange={(val) => setCode(val)}
        />
        <MobileKeyBar onInsert={handleInsertText} />
      </div>

      {/* Hints */}
      {hintIndex >= 0 && exercise.hints[hintIndex] && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-sm text-amber-200">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>
            <InlineCodeText text={exercise.hints[hintIndex]} />
          </p>
        </div>
      )}

      {/* Solution Panel */}
      {showSolution && (
        <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-3.5 text-sm">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Reference Solution
            </span>
            <button
              type="button"
              onClick={() => {
                setCode(exercise.solutionCode);
                setResult(null);
              }}
              className="rounded-lg bg-sky-600/30 px-2.5 py-1 text-xs font-semibold text-sky-200 hover:bg-sky-600/50"
            >
              Load into Editor
            </button>
          </div>
          <pre className="overflow-x-auto rounded-lg bg-slate-950/70 p-3 font-mono text-xs text-slate-200">
            {exercise.solutionCode}
          </pre>
        </div>
      )}

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCode(exercise.starterCode);
              setResult(null);
            }}
            className="flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>

          {exercise.hints.length > 0 &&
            hintIndex < exercise.hints.length - 1 && (
              <button
                type="button"
                onClick={() => setHintIndex((i) => i + 1)}
                className="flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-semibold text-amber-300 hover:bg-slate-700"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                Hint
              </button>
            )}
          <button
            type="button"
            onClick={() => setShowSolution((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-slate-700"
          >
            {showSolution ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Hide Solution
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Show Solution
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={!isReady || isRunning}
            onClick={() => void handleRun()}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {!isReady || isRunning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {!isReady ? "Loading Python..." : "Running..."}
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                Run & Test
              </>
            )}
          </button>

          {result?.passed && (
            <button
              type="button"
              onClick={onComplete}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
            >
              Continue →
            </button>
          )}
        </div>
      </div>

      {/* Pyodide Init Error */}
      {initError && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
          {initError}
        </div>
      )}

      {/* Execution Output */}
      {result && (
        <div
          className={`rounded-xl border p-4 text-sm ${
            result.passed
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-rose-500/40 bg-rose-500/10 text-rose-200"
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {result.passed ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                All tests passed!
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-rose-400" />
                Tests failed
              </>
            )}
          </div>

          {result.stdout && (
            <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950/60 p-3 font-mono text-xs text-slate-200">
              {result.stdout}
            </pre>
          )}

          {result.error && (
            <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950/60 p-3 font-mono text-xs text-rose-300">
              {result.error}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
