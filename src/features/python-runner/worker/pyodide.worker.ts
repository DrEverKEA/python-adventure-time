import type { WorkerRequest, WorkerResponse } from "../types";

const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.mjs";

// Minimal type for the Pyodide runtime loaded from CDN
interface PyProxyDict {
  destroy: () => void;
}

interface PyodideInstance {
  setStdout: (options: { batched: (text: string) => void }) => void;
  setStderr: (options: { batched: (text: string) => void }) => void;
  globals: {
    get: (name: string) => () => PyProxyDict;
  };
  runPythonAsync: (
    code: string,
    options?: { globals?: PyProxyDict },
  ) => Promise<unknown>;
}

// Typed wrapper around Web Worker's global scope (avoids DOM Window postMessage mismatch)
const workerScope = self as unknown as {
  postMessage: (message: WorkerResponse) => void;
  addEventListener: (
    type: "message",
    listener: (event: MessageEvent<WorkerRequest>) => void,
  ) => void;
};

let pyodide: PyodideInstance | null = null;

async function initPyodide() {
  try {
    const module = (await import(/* @vite-ignore */ PYODIDE_CDN)) as {
      loadPyodide: () => Promise<PyodideInstance>;
    };
    pyodide = await module.loadPyodide();
    workerScope.postMessage({ type: "READY" });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load Python runtime";
    workerScope.postMessage({ type: "INIT_ERROR", error: message });
  }
}

function formatPythonError(raw: string): string {
  const lines = raw.trim().split("\n");
  const userFrameIndex = lines.findIndex((line) =>
    line.includes('File "<exec>"'),
  );

  if (userFrameIndex === -1) {
    return raw.trim();
  }

  return [
    "Traceback (most recent call last):",
    ...lines.slice(userFrameIndex),
  ].join("\n");
}

workerScope.addEventListener("message", async (event) => {
  const { type, id, code, testCode } = event.data;
  if (type !== "RUN_CODE") return;

  if (!pyodide) {
    workerScope.postMessage({
      type: "RESULT",
      id,
      result: {
        passed: false,
        stdout: "",
        stderr: "",
        error: "Python runtime is still loading. Please try again in a moment.",
      },
    });
    return;
  }

  const stdoutLines: string[] = [];
  const stderrLines: string[] = [];

  pyodide.setStdout({ batched: (text) => stdoutLines.push(text) });
  pyodide.setStderr({ batched: (text) => stderrLines.push(text) });

  // Fresh Python dict so variables never leak between runs
  const createDict = pyodide.globals.get("dict");
  const namespace = createDict();

  try {
    await pyodide.runPythonAsync(code, { globals: namespace });

    if (testCode) {
      await pyodide.runPythonAsync(testCode, { globals: namespace });
    }

    workerScope.postMessage({
      type: "RESULT",
      id,
      result: {
        passed: true,
        stdout: stdoutLines.join("\n"),
        stderr: stderrLines.join("\n"),
        error: null,
      },
    });
  } catch (err) {
    const rawMessage = err instanceof Error ? err.message : String(err);
    workerScope.postMessage({
      type: "RESULT",
      id,
      result: {
        passed: false,
        stdout: stdoutLines.join("\n"),
        stderr: stderrLines.join("\n"),
        error: formatPythonError(rawMessage),
      },
    });
  } finally {
    namespace.destroy();
  }
});

void initPyodide();
