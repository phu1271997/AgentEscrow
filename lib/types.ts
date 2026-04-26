export type Verdict = "APPROVED" | "NEEDS_REVISION" | "REJECTED";
export type TaskStatus = "OPEN" | "SUBMITTED" | "EVALUATED";
export type WalletMode = "browser" | "demo" | null;

export type Task = {
  id: string;
  clientAddress: string;
  title: string;
  description: string;
  acceptanceCriteria: string[];
  rewardAmount: string;
  deadline: string;
  status: TaskStatus;
  createdAt: string;
};

export type Submission = {
  taskId: string;
  workerAddress: string;
  githubUrl: string;
  demoUrl: string;
  notes: string;
  submittedAt: string;
};

export type CriteriaChecklistItem = {
  criterion: string;
  passed: boolean;
  detail: string;
};

export type Evaluation = {
  taskId: string;
  verdict: Verdict;
  score: number;
  reasoning: string;
  passedCriteria: string[];
  failedCriteria: string[];
  criteriaChecklist: CriteriaChecklistItem[];
  evaluatedAt: string;
  evidenceLinks: string[];
};

export type DemoState = {
  tasks: Task[];
  submissions: Record<string, Submission>;
  evaluations: Record<string, Evaluation>;
  walletAddress: string | null;
  walletMode: WalletMode;
};

export type CreateTaskInput = {
  title: string;
  description: string;
  acceptanceCriteria: string[];
  rewardAmount: string;
  deadline: string;
};

export type SubmitWorkInput = {
  taskId: string;
  githubUrl: string;
  demoUrl: string;
  notes: string;
};
