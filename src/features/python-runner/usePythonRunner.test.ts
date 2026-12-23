import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import type { RunResult, WorkerResponse } from "./types";
import { usePythonRunner } from "./usePythonRunner";

class MockWorker {
  static instances: MockWorker[] = [];
  onmessage: ((event: MessageEvent<WorkerResponse>) => void) | null = null;
  postMessage = vi.fn();
  terminate = vi.fn();

  constructor() {
    MockWorker.instances.push(this);
  }

  emit(data: WorkerResponse) {
    this.onmessage?.({ data } as MessageEvent<WorkerResponse>);
  }
}

describe("usePythonRunner", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    MockWorker.instances = [];
    vi.stubGlobal("Worker", MockWorker);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("terminates and respawns the worker if execution times out", async () => {
    const { result } = renderHook(() => usePythonRunner());

    expect(MockWorker.instances).toHaveLength(1);
    const firstWorker = MockWorker.instances[0];

    // Simulate Pyodide finishing initialization
    act(() => {
      firstWorker.emit({ type: "READY" });
    });
    expect(result.current.isReady).toBe(true);

    // Trigger an infinite loop (worker never sends a RESULT back)
    let runPromise!: Promise<RunResult>;
    act(() => {
      runPromise = result.current.runPython("while True: pass");
    });
    expect(result.current.isRunning).toBe(true);

    // Fast-forward 5 seconds to trigger the timeout guard
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    const runResult = await runPromise;

    expect(runResult.passed).toBe(false);
    expect(runResult.error).toMatch(/timed out after 5 seconds/i);
    expect(firstWorker.terminate).toHaveBeenCalledTimes(1);
    expect(MockWorker.instances).toHaveLength(2); // Fresh worker spawned
    expect(result.current.isRunning).toBe(false);
    expect(result.current.isReady).toBe(false);
  });
});