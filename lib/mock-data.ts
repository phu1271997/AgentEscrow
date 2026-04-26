import { evaluateSubmission } from "@/lib/evaluator";
import type { DemoState, Submission, Task } from "@/lib/types";

const seedTasksBase: Task[] = [
  {
    id: "task-landing-page",
    clientAddress: "0x8E3f1A6458E4B35357A6cA4871AbD4B86AAa1001",
    title: "Build a responsive landing page for an AI newsletter",
    description:
      "Design and ship a clean landing page for an AI newsletter with a strong hero, signup flow, benefits section, and public deployment.",
    acceptanceCriteria: [
      "Has hero section",
      "Has email signup section",
      "Has benefits section",
      "Is deployed publicly",
      "Source code is available on GitHub",
    ],
    rewardAmount: "0.25 ETH",
    deadline: "2026-05-03",
    status: "OPEN",
    createdAt: "2026-04-25T08:30:00.000Z",
  },
  {
    id: "task-crypto-dashboard",
    clientAddress: "0x93C4f28B3d53e8dA68D9B1880cBa042c9d7F3302",
    title: "Create a simple crypto price dashboard",
    description:
      "Build a responsive dashboard that surfaces BTC and ETH prices, lets users refresh live data, and uses a public API for market info.",
    acceptanceCriteria: [
      "Displays BTC and ETH prices",
      "Has refresh button",
      "Uses a public API",
      "Has responsive UI",
      "Source code is available",
    ],
    rewardAmount: "0.4 ETH",
    deadline: "2026-05-05",
    status: "OPEN",
    createdAt: "2026-04-24T12:45:00.000Z",
  },
  {
    id: "task-intelligent-contracts-article",
    clientAddress: "0xB7AA815d4e95dA0FaBe916AcF7d91BEdBba44003",
    title: "Write a technical article about Intelligent Contracts",
    description:
      "Publish an article introducing Intelligent Contracts, explaining validators, and giving practical use cases for AI-verified on-chain workflows.",
    acceptanceCriteria: [
      "Explains what Intelligent Contracts are",
      "Mentions AI validators",
      "Includes at least 3 use cases",
      "Is published publicly",
      "Includes GenLayer reference links",
    ],
    rewardAmount: "0.2 ETH",
    deadline: "2026-05-07",
    status: "OPEN",
    createdAt: "2026-04-23T16:20:00.000Z",
  },
];

const seedSubmissions: Record<string, Submission> = {
  "task-crypto-dashboard": {
    taskId: "task-crypto-dashboard",
    workerAddress: "0xA0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
    githubUrl: "https://github.com/demo-builder/crypto-price-dashboard",
    demoUrl: "https://crypto-price-dashboard-demo.vercel.app",
    notes:
      "This responsive UI displays BTC and ETH prices, includes a refresh button, uses a public API, and the source code is available on GitHub. The deployed app is public and mobile-friendly.",
    submittedAt: "2026-04-25T18:00:00.000Z",
  },
  "task-intelligent-contracts-article": {
    taskId: "task-intelligent-contracts-article",
    workerAddress: "0xF977814e90dA44bFA03b6295A0616a897441aceC",
    githubUrl: "https://github.com/demo-builder/intelligent-contracts-article",
    demoUrl: "https://mirror.xyz/demo/intelligent-contracts-explainer",
    notes:
      "The article explains what Intelligent Contracts are, mentions AI validators, and discusses use cases like freelancer escrows and DAO bounties. It is published publicly, but I still need to add stronger GenLayer reference links and one more concrete use case.",
    submittedAt: "2026-04-25T20:30:00.000Z",
  },
};

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function getSeededDemoState(): DemoState {
  const evaluations: DemoState["evaluations"] = {
    "task-crypto-dashboard": evaluateSubmission(
      seedTasksBase[1],
      seedSubmissions["task-crypto-dashboard"],
    ),
    "task-intelligent-contracts-article": evaluateSubmission(
      seedTasksBase[2],
      seedSubmissions["task-intelligent-contracts-article"],
    ),
  };

  const tasks = seedTasksBase.map((task) => {
    if (evaluations[task.id]) {
      return {
        ...task,
        status: "EVALUATED" as const,
      };
    }

    if (seedSubmissions[task.id]) {
      return {
        ...task,
        status: "SUBMITTED" as const,
      };
    }

    return task;
  });

  return clone({
    tasks,
    submissions: seedSubmissions,
    evaluations,
    walletAddress: null,
    walletMode: null,
  });
}
