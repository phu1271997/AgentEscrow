import { describe, expect, it } from "vitest";
import { evaluateSubmission } from "./evaluator";
import type { Submission, Task } from "./types";

const baseTask: Task = {
  id: "task-demo",
  clientAddress: "0x1111111111111111111111111111111111111111",
  title: "Create a simple crypto price dashboard",
  description: "Show market data in a clean dashboard.",
  acceptanceCriteria: [
    "Displays BTC and ETH prices",
    "Has refresh button",
    "Uses a public API",
    "Has responsive UI",
    "Source code is available",
  ],
  rewardAmount: "0.3 ETH",
  deadline: "2026-05-04",
  status: "OPEN",
  createdAt: "2026-04-26T00:00:00.000Z",
};

describe("evaluateSubmission", () => {
  it("approves a complete submission", () => {
    const submission: Submission = {
      taskId: baseTask.id,
      workerAddress: "0x2222222222222222222222222222222222222222",
      githubUrl: "https://github.com/example/crypto-dashboard",
      demoUrl: "https://crypto-dashboard.vercel.app",
      notes:
        "This responsive UI displays BTC and ETH prices, includes a refresh button, uses a public API, and the source code is available on GitHub.",
      submittedAt: "2026-04-26T00:00:00.000Z",
    };

    const result = evaluateSubmission(baseTask, submission);

    expect(result.verdict).toBe("APPROVED");
    expect(result.score).toBeGreaterThanOrEqual(80);
  });

  it("rejects an incomplete submission", () => {
    const submission: Submission = {
      taskId: baseTask.id,
      workerAddress: "0x3333333333333333333333333333333333333333",
      githubUrl: "not-a-github-link",
      demoUrl: "",
      notes: "Still working on it.",
      submittedAt: "2026-04-26T00:00:00.000Z",
    };

    const result = evaluateSubmission(baseTask, submission);

    expect(result.verdict).toBe("REJECTED");
    expect(result.score).toBeLessThan(50);
  });
});
