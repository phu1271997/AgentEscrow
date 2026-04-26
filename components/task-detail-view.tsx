'use client'

import Link from "next/link";
import { startTransition, useEffect, useState } from "react";
import {
  ArrowLeft,
  CircleAlert,
  CircleCheckBig,
  ExternalLink,
  FileText,
  FolderGit2,
  Link2,
  Sparkles,
} from "lucide-react";
import { useAgentEscrow } from "@/components/app-state-provider";
import { Badge } from "@/components/badge";
import { EvaluationPanel } from "@/components/evaluation-panel";
import { SiteHeader } from "@/components/site-header";
import { formatAddress, formatDate, formatRelativeDate } from "@/lib/utils";

function statusTone(status: "OPEN" | "SUBMITTED" | "EVALUATED") {
  if (status === "OPEN") {
    return "open";
  }

  if (status === "SUBMITTED") {
    return "submitted";
  }

  return "evaluated";
}

export function TaskDetailView({ taskId }: { taskId: string }) {
  const { tasks, submissions, evaluations, submitWork, evaluateTask } = useAgentEscrow();
  const task = tasks.find((currentTask) => currentTask.id === taskId);
  const submission = submissions[taskId];
  const evaluation = evaluations[taskId];

  const [message, setMessage] = useState<string | null>(null);
  const [form, setForm] = useState({
    githubUrl: submission?.githubUrl ?? "",
    demoUrl: submission?.demoUrl ?? "",
    notes: submission?.notes ?? "",
  });

  useEffect(() => {
    setForm({
      githubUrl: submission?.githubUrl ?? "",
      demoUrl: submission?.demoUrl ?? "",
      notes: submission?.notes ?? "",
    });
  }, [submission]);

  if (!task) {
    return (
      <main className="min-h-screen px-4 pb-10 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SiteHeader />
          <section className="glass-panel rounded-[2rem] px-6 py-10 text-center sm:px-8">
            <p className="section-label">Task Missing</p>
            <h1 className="font-heading mt-3 text-3xl font-semibold text-white">
              This task could not be found
            </h1>
            <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
              It may have been created in another browser session. Head back to the dashboard to
              pick a seeded demo task or create a fresh one.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#63f2d5,#42c5ff)] px-5 py-3 text-sm font-semibold text-slate-950"
            >
              Return to dashboard
            </Link>
          </section>
        </div>
      </main>
    );
  }

  function updateField(field: keyof typeof form, value: string) {
    setForm((previousForm) => ({ ...previousForm, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    submitWork({
      taskId,
      githubUrl: form.githubUrl.trim(),
      demoUrl: form.demoUrl.trim(),
      notes: form.notes.trim(),
    });

    setMessage("Submission saved. You can evaluate it now.");
  }

  function handleEvaluate() {
    startTransition(() => {
      const result = evaluateTask(taskId);
      setMessage(result ? `Evaluation complete: ${result.verdict}` : "Add a submission before evaluating.");
    });
  }

  return (
    <main className="min-h-screen px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SiteHeader />

        <div className="grid gap-6 lg:grid-cols-[1.04fr_0.96fr]">
          <section className="glass-panel overflow-hidden rounded-[2rem]">
            <div className="border-b border-white/8 px-6 py-5 sm:px-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] transition hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to dashboard
              </Link>
              <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <Badge tone={statusTone(task.status)}>{task.status}</Badge>
                  <h1 className="font-heading mt-4 text-3xl font-semibold text-white">
                    {task.title}
                  </h1>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--text-muted)]">
                    {task.description}
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 px-5 py-4 text-sm">
                  <p className="text-[var(--text-muted)]">Reward</p>
                  <p className="mt-1 font-semibold text-white">{task.rewardAmount}</p>
                  <p className="mt-3 text-[var(--text-muted)]">Deadline</p>
                  <p className="mt-1 text-slate-100">
                    {formatDate(task.deadline)} · {formatRelativeDate(task.deadline)}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 px-6 py-6 sm:px-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="surface-panel rounded-[1.6rem] p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Client address
                  </p>
                  <p className="mt-2 font-mono text-sm text-slate-100">
                    {formatAddress(task.clientAddress)}
                  </p>
                </div>
                <div className="surface-panel rounded-[1.6rem] p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Current status
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-100">{task.status}</p>
                </div>
              </div>

              <div className="surface-panel rounded-[1.6rem] p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-[rgba(99,242,213,0.12)] p-3">
                    <CircleCheckBig className="h-5 w-5 text-[var(--mint)]" />
                  </div>
                  <div>
                    <p className="section-label">Acceptance Criteria</p>
                    <h2 className="font-heading text-xl font-semibold text-white">
                      What the worker must satisfy
                    </h2>
                  </div>
                </div>
                <div className="mt-5 space-y-3">
                  {task.acceptanceCriteria.map((criterion) => (
                    <div
                      key={criterion}
                      className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-slate-100"
                    >
                      {criterion}
                    </div>
                  ))}
                </div>
              </div>

              {submission ? (
                <div className="surface-panel rounded-[1.6rem] p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-[rgba(66,197,255,0.12)] p-3">
                      <FileText className="h-5 w-5 text-[var(--cyan)]" />
                    </div>
                    <div>
                      <p className="section-label">Current Submission</p>
                      <h2 className="font-heading text-xl font-semibold text-white">
                        Evidence saved for evaluation
                      </h2>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3">
                    <a
                      href={submission.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-slate-100 transition hover:border-[var(--mint)]"
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <FolderGit2 className="h-4 w-4 shrink-0" />
                        {submission.githubUrl}
                      </span>
                      <ExternalLink className="h-4 w-4 shrink-0" />
                    </a>
                    <a
                      href={submission.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-slate-100 transition hover:border-[var(--mint)]"
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <Link2 className="h-4 w-4 shrink-0" />
                        {submission.demoUrl}
                      </span>
                      <ExternalLink className="h-4 w-4 shrink-0" />
                    </a>
                    <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-4 text-sm leading-6 text-[var(--text-muted)]">
                      {submission.notes}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </section>

          <aside className="grid gap-6">
            <section className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[rgba(99,242,213,0.14)] p-3">
                  <Sparkles className="h-5 w-5 text-[var(--mint)]" />
                </div>
                <div>
                  <p className="section-label">Worker Submission</p>
                  <h2 className="font-heading text-2xl font-semibold text-white">
                    Submit proof of work
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                Add a GitHub repository, a live demo, and notes explaining how the deliverable
                satisfies the brief. You can update and re-submit before running the evaluator.
              </p>

              <form className="mt-5 grid gap-4" onSubmit={handleSubmit}>
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-white">GitHub URL</span>
                  <input
                    required
                    value={form.githubUrl}
                    onChange={(event) => updateField("githubUrl", event.target.value)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--mint)]"
                    placeholder="https://github.com/yourname/project"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-white">Live demo URL</span>
                  <input
                    required
                    value={form.demoUrl}
                    onChange={(event) => updateField("demoUrl", event.target.value)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--mint)]"
                    placeholder="https://your-project.vercel.app"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-white">Notes or explanation</span>
                  <textarea
                    required
                    rows={6}
                    value={form.notes}
                    onChange={(event) => updateField("notes", event.target.value)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--mint)]"
                    placeholder="Explain how the submission addresses each criterion, what is deployed, and anything reviewers should know."
                  />
                </label>

                {message ? (
                  <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                    {message}
                  </p>
                ) : null}

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[var(--mint)]"
                  >
                    Save Submission
                  </button>
                  <button
                    type="button"
                    onClick={handleEvaluate}
                    className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#63f2d5,#42c5ff)] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    Evaluate with GenLayer
                  </button>
                </div>
              </form>
            </section>

            <section className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[rgba(255,191,109,0.14)] p-3">
                  <CircleAlert className="h-5 w-5 text-[var(--amber)]" />
                </div>
                <div>
                  <p className="section-label">MVP Note</p>
                  <h2 className="font-heading text-xl font-semibold text-white">
                    Local evaluator for demo recordings
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                The UI runs fully in mock mode so you can demo it locally without chain credentials.
                The `contracts/AgentEscrow.py` file mirrors the same data model and shows exactly
                where GenLayer web access and validator consensus would plug in.
              </p>
            </section>
          </aside>
        </div>

        {evaluation ? (
          <div className="mt-6">
            <EvaluationPanel evaluation={evaluation} />
          </div>
        ) : null}
      </div>
    </main>
  );
}
