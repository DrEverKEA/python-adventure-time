export interface RunResult {
  passed: boolean;
  stdout: string;
  stderr: string;
  error: string | null;
}

export type WorkerRequest = {
  type: "RUN_CODE";
  id: string;
  code: string;
  testCode?: string;
};

export type WorkerResponse =
  | { type: "READY" }
  | { type: "INIT_ERROR"; error: string }
  | { type: "RESULT"; id: string; result: RunResult };
