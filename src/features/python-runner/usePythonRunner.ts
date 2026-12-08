import { useCallback, useEffect, useRef, useState } from "react";
import type { RunResult, WorkerRequest, WorkerResponse } from "./types";

const EXECUTION_TIMEOUT_MS = 5000;

export function usePythonRunner() {
  const workerRef = useRef<Worker | null>(null);
  const pendingResolveRef = useRef<((result: RunResult) => void) | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);

  const spawnWorker = useCallback(() => {
    workerRef.current?.terminate();

    const worker = new Worker(
      new URL("./worker/pyodide.worker.ts", import.meta.url),
      {
        type: "module",
      },
    );

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const msg = event.data;

      if (msg.type === "READY") {
        setIsReady(true);
        setInitError(null);
      } else if (msg.type === "INIT_ERROR") {
        setIsReady(false);
        setInitError(msg.error);
      } else if (msg.type === "RESULT") {
        if (timeoutRef.current !== null) {
          window.clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        setIsRunning(false);
        pendingResolveRef.current?.(msg.result);
        pendingResolveRef.current = null;
      }
    };

    workerRef.current = worker;
  }, []);

  useEffect(() => {
    spawnWorker();
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      workerRef.current?.terminate();
    };
  }, [spawnWorker]);

  const runPython = useCallback(
    (code: string, testCode?: string): Promise<RunResult> => {
      return new Promise((resolve) => {
        if (!workerRef.current || !isReady) {
          resolve({
            passed: false,
            stdout: "",
            stderr: "",
            error: "Python engine is still initializing...",
          });
          return;
        }

        setIsRunning(true);
        pendingResolveRef.current = resolve;

        const id = crypto.randomUUID();
        const request: WorkerRequest = { type: "RUN_CODE", id, code, testCode };
        workerRef.current.postMessage(request);

        // Kill & respawn worker if user writes an infinite loop
        timeoutRef.current = window.setTimeout(() => {
          setIsRunning(false);
          setIsReady(false);
          pendingResolveRef.current = null;

          resolve({
            passed: false,
            stdout: "",
            stderr: "",
            error:
              "Execution timed out after 5 seconds (possible infinite loop). Restarting Python...",
          });

          spawnWorker();
        }, EXECUTION_TIMEOUT_MS);
      });
    },
    [isReady, spawnWorker],
  );

  return { isReady, isRunning, initError, runPython };
}
