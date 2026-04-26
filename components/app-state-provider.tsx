'use client'

import { BrowserProvider, type Eip1193Provider, Wallet } from "ethers";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { evaluateSubmission } from "@/lib/evaluator";
import { getSeededDemoState } from "@/lib/mock-data";
import type {
  CreateTaskInput,
  DemoState,
  Evaluation,
  Submission,
  SubmitWorkInput,
  Task,
  WalletMode,
} from "@/lib/types";
import { slugify } from "@/lib/utils";

const STORAGE_KEY = "agentescrow-demo-state-v1";

type AppStateContextValue = DemoState & {
  hydrated: boolean;
  connectWallet: () => Promise<void>;
  createTask: (input: CreateTaskInput) => Task;
  submitWork: (input: SubmitWorkInput) => Submission;
  evaluateTask: (taskId: string) => Evaluation | null;
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

function omitEvaluation(
  evaluations: DemoState["evaluations"],
  taskId: string,
): DemoState["evaluations"] {
  const nextEvaluations = { ...evaluations };
  delete nextEvaluations[taskId];
  return nextEvaluations;
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(() => getSeededDemoState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setState(JSON.parse(stored) as DemoState);
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(getSeededDemoState()));
      }
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  async function connectWallet() {
    const currentWindow = window as Window & {
      ethereum?: Eip1193Provider;
    };

    let address = state.walletAddress;
    let mode: WalletMode = state.walletMode;

    if (currentWindow.ethereum) {
      const provider = new BrowserProvider(currentWindow.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      address = await signer.getAddress();
      mode = "browser";
    } else {
      address = address && mode === "demo" ? address : Wallet.createRandom().address;
      mode = "demo";
    }

    setState((previousState) => ({
      ...previousState,
      walletAddress: address,
      walletMode: mode,
    }));
  }

  function createTask(input: CreateTaskInput) {
    const nextTask: Task = {
      id: `${slugify(input.title)}-${Date.now()}`,
      clientAddress:
        state.walletAddress ?? "0x1111111111111111111111111111111111111111",
      title: input.title,
      description: input.description,
      acceptanceCriteria: input.acceptanceCriteria,
      rewardAmount: input.rewardAmount,
      deadline: input.deadline,
      status: "OPEN",
      createdAt: new Date().toISOString(),
    };

    setState((previousState) => ({
      ...previousState,
      tasks: [nextTask, ...previousState.tasks],
    }));

    return nextTask;
  }

  function submitWork(input: SubmitWorkInput) {
    const nextSubmission: Submission = {
      taskId: input.taskId,
      workerAddress:
        state.walletAddress ?? "0x2222222222222222222222222222222222222222",
      githubUrl: input.githubUrl,
      demoUrl: input.demoUrl,
      notes: input.notes,
      submittedAt: new Date().toISOString(),
    };

    setState((previousState) => ({
      ...previousState,
      submissions: {
        ...previousState.submissions,
        [input.taskId]: nextSubmission,
      },
      evaluations: omitEvaluation(previousState.evaluations, input.taskId),
      tasks: previousState.tasks.map((task) =>
        task.id === input.taskId ? { ...task, status: "SUBMITTED" } : task,
      ),
    }));

    return nextSubmission;
  }

  function evaluateTask(taskId: string) {
    const task = state.tasks.find((currentTask) => currentTask.id === taskId);
    const submission = state.submissions[taskId];

    if (!task || !submission) {
      return null;
    }

    const nextEvaluation = evaluateSubmission(task, submission);

    setState((previousState) => ({
      ...previousState,
      evaluations: {
        ...previousState.evaluations,
        [taskId]: nextEvaluation,
      },
      tasks: previousState.tasks.map((currentTask) =>
        currentTask.id === taskId ? { ...currentTask, status: "EVALUATED" } : currentTask,
      ),
    }));

    return nextEvaluation;
  }

  return (
    <AppStateContext.Provider
      value={{
        ...state,
        hydrated,
        connectWallet,
        createTask,
        submitWork,
        evaluateTask,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAgentEscrow() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAgentEscrow must be used inside AppStateProvider");
  }

  return context;
}
