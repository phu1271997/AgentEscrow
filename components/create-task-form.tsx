'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { ArrowLeft, CircleCheckBig, Sparkles } from "lucide-react";
import { useAgentEscrow } from "@/components/app-state-provider";
import { Badge } from "@/components/badge";
import { SiteHeader } from "@/components/site-header";
import { splitAcceptanceCriteria } from "@/lib/utils";

const defaultDeadline = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  .toISOString()
  .split("T")[0];

export function CreateTaskForm() {
  const router = useRouter();
  const { createTask } = useAgentEscrow();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    acceptanceCriteria: "",
    rewardAmount: "0.25 ETH",
    deadline: defaultDeadline,
  });

  const criteriaPreview = splitAcceptanceCriteria(form.acceptanceCriteria);

  function updateField(field: keyof typeof form, value: string) {
    setForm((previousForm) => ({ ...previousForm, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const acceptanceCriteria = splitAcceptanceCriteria(form.acceptanceCriteria);

    if (!acceptanceCriteria.length) {
      setError("Add at least one acceptance criterion so GenLayer has something to evaluate.");
      return;
    }

    const nextTask = createTask({
      title: form.title.trim(),
      description: form.description.trim(),
      acceptanceCriteria,
      rewardAmount: form.rewardAmount.trim(),
      deadline: form.deadline,
    });

    startTransition(() => {
      router.push(`/tasks/${nextTask.id}`);
    });
  }

  return (
    <main className="min-h-screen px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SiteHeader />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="glass-panel overflow-hidden rounded-[2rem]">
            <div className="border-b border-white/8 px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <Link
                    href="/"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--text-muted)] transition hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to dashboard
                  </Link>
                  <p className="section-label">Create Task</p>
                  <h1 className="font-heading mt-3 text-3xl font-semibold text-white">
                    Launch a brief that AI validators can actually judge
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-muted)] sm:text-base">
                    Define the title, brief, and acceptance criteria in plain English. The MVP stores
                    tasks locally for demo mode, then mirrors the same fields in the GenLayer
                    contract file for future Bradbury deployment.
                  </p>
                </div>
                <Badge tone="accent">Demo Mode Ready</Badge>
              </div>
            </div>

            <form className="grid gap-5 px-6 py-6 sm:px-8" onSubmit={handleSubmit}>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-white">Task title</span>
                <input
                  required
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--mint)] focus:bg-white/7"
                  placeholder="Build a polished AI product landing page"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-semibold text-white">Task description</span>
                <textarea
                  required
                  rows={5}
                  value={form.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--mint)] focus:bg-white/7"
                  placeholder="Describe the deliverable, audience, and any context the worker or agent should know."
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-semibold text-white">Acceptance criteria</span>
                <textarea
                  required
                  rows={6}
                  value={form.acceptanceCriteria}
                  onChange={(event) => updateField("acceptanceCriteria", event.target.value)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--mint)] focus:bg-white/7"
                  placeholder={"One criterion per line\nHas responsive layout\nIncludes public demo\nSource code is on GitHub"}
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-white">Reward amount</span>
                  <input
                    required
                    value={form.rewardAmount}
                    onChange={(event) => updateField("rewardAmount", event.target.value)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--mint)] focus:bg-white/7"
                    placeholder="0.25 ETH"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-white">Deadline</span>
                  <input
                    required
                    type="date"
                    value={form.deadline}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(event) => updateField("deadline", event.target.value)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--mint)] focus:bg-white/7"
                  />
                </label>
              </div>

              {error ? (
                <p className="rounded-2xl border border-[rgba(255,109,132,0.24)] bg-[rgba(255,109,132,0.1)] px-4 py-3 text-sm text-[#ffd4db]">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#63f2d5,#42c5ff)] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
              >
                Create Task
              </button>
            </form>
          </section>

          <aside className="grid gap-6">
            <section className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
              <p className="section-label">Criteria Preview</p>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-white">
                How the evaluator will read this brief
              </h2>
              <div className="mt-5 space-y-3">
                {criteriaPreview.length ? (
                  criteriaPreview.map((criterion) => (
                    <div
                      key={criterion}
                      className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
                    >
                      <CircleCheckBig className="mt-0.5 h-4 w-4 text-[var(--mint)]" />
                      <span className="text-sm text-slate-100">{criterion}</span>
                    </div>
                  ))
                ) : (
                  <p className="rounded-2xl border border-dashed border-white/10 px-4 py-6 text-sm text-[var(--text-muted)]">
                    Add criteria on the left and they will appear here as the evaluation checklist.
                  </p>
                )}
              </div>
            </section>

            <section className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[rgba(99,242,213,0.14)] p-3">
                  <Sparkles className="h-5 w-5 text-[var(--mint)]" />
                </div>
                <div>
                  <p className="section-label">Builder Tip</p>
                  <h2 className="font-heading text-xl font-semibold text-white">
                    Write criteria like a reviewer would
                  </h2>
                </div>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--text-muted)]">
                <li>Use clear, verifiable deliverables such as sections, APIs, links, and publication status.</li>
                <li>Break complex tasks into simple checklist items so the verdict explanation feels transparent.</li>
                <li>Mention what “done” looks like in plain language. That’s where GenLayer shines.</li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
