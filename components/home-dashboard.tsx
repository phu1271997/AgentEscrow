'use client'

import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Bot,
  CircleCheckBig,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  WalletCards,
} from "lucide-react";
import { Badge } from "@/components/badge";
import { SiteHeader } from "@/components/site-header";
import { useAgentEscrow } from "@/components/app-state-provider";
import type { Evaluation, Task } from "@/lib/types";
import { formatDate, formatRelativeDate } from "@/lib/utils";

function statusTone(status: Task["status"]) {
  if (status === "OPEN") {
    return "open";
  }

  if (status === "SUBMITTED") {
    return "submitted";
  }

  return "evaluated";
}

function verdictTone(verdict: Evaluation["verdict"]) {
  if (verdict === "APPROVED") {
    return "approved";
  }

  if (verdict === "NEEDS_REVISION") {
    return "revision";
  }

  return "rejected";
}

export function HomeDashboard() {
  const { tasks, evaluations, walletAddress, walletMode } = useAgentEscrow();

  const openTasks = tasks.filter((task) => task.status === "OPEN");
  const recentEvaluations = Object.values(evaluations)
    .sort(
      (left, right) =>
        new Date(right.evaluatedAt).getTime() - new Date(left.evaluatedAt).getTime(),
    )
    .slice(0, 4);

  const stats = [
    {
      label: "Open tasks",
      value: openTasks.length.toString().padStart(2, "0"),
      detail: "Ready for workers or AI agents",
      icon: BriefcaseBusiness,
    },
    {
      label: "Recent evaluations",
      value: Object.keys(evaluations).length.toString().padStart(2, "0"),
      detail: "Transparent verdict history",
      icon: ShieldCheck,
    },
    {
      label: "Wallet status",
      value: walletAddress ? "ON" : "OFF",
      detail: walletMode === "browser" ? "Browser wallet connected" : "Demo mode fallback enabled",
      icon: WalletCards,
    },
  ];

  return (
    <main className="min-h-screen px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SiteHeader />

        <section className="hero-grid glass-panel relative overflow-hidden rounded-[2.4rem] px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="absolute inset-y-0 right-0 hidden w-[34%] bg-[radial-gradient(circle_at_center,rgba(99,242,213,0.18),transparent_62%)] lg:block" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <Badge tone="accent">GenLayer Intelligent Contract Demo</Badge>
              <h1 className="font-heading mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
                AgentEscrow
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-200">
                On-chain AI work verification for freelancers, AI agents, DAOs, and digital
                bounties.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-muted)] sm:text-base">
                Clients publish a task in natural language, workers submit a GitHub repo, live demo,
                and notes, and a GenLayer-style evaluator returns an approval verdict with reasoning.
                This MVP runs locally in demo mode while preserving a real contract shape for Bradbury.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/create"
                  className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#63f2d5,#42c5ff)] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  Create Task
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#genlayer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/4 px-5 py-3 text-sm font-semibold text-white transition hover:border-[var(--mint)] hover:bg-white/7"
                >
                  Why GenLayer
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="surface-panel rounded-[1.6rem] px-5 py-5 transition hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          {stat.label}
                        </p>
                        <p className="font-heading mt-3 text-4xl font-semibold text-white">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-sm text-slate-300">{stat.detail}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/6 p-3">
                        <Icon className="h-5 w-5 text-[var(--mint)]" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="section-label">Open Tasks</p>
                <h2 className="font-heading mt-3 text-2xl font-semibold text-white">
                  Client briefs waiting for proof of work
                </h2>
              </div>
              <Link
                href="/create"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/4 px-4 py-2 text-sm font-semibold text-white transition hover:border-[var(--mint)]"
              >
                New task
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4">
              {openTasks.map((task) => (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className="surface-panel rounded-[1.6rem] p-5 transition hover:-translate-y-0.5 hover:border-[rgba(99,242,213,0.22)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Badge tone={statusTone(task.status)}>{task.status}</Badge>
                      <h3 className="font-heading mt-4 text-xl font-semibold text-white">
                        {task.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
                        {task.description}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-right text-sm">
                      <p className="text-[var(--text-muted)]">Reward</p>
                      <p className="mt-1 font-semibold text-white">{task.rewardAmount}</p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Acceptance checklist
                      </p>
                      <p className="mt-2 text-sm text-slate-100">
                        {task.acceptanceCriteria.length} criteria
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Deadline
                      </p>
                      <p className="mt-2 text-sm text-slate-100">
                        {formatDate(task.deadline)} · {formatRelativeDate(task.deadline)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <section className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[rgba(99,242,213,0.14)] p-3">
                  <Sparkles className="h-5 w-5 text-[var(--mint)]" />
                </div>
                <div>
                  <p className="section-label">Demo Mode</p>
                  <h2 className="font-heading text-xl font-semibold text-white">
                    Local-first and presentation-friendly
                  </h2>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-[var(--text-muted)]">
                This MVP works without testnet credentials. The UI uses a deterministic local
                evaluator so you can record a clean demo now, while the Python contract file shows
                the real GenLayer integration path for later deployment.
              </p>
            </section>

            <section className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
              <p className="section-label">Recent Evaluations</p>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-white">
                Verdict history
              </h2>
              <div className="mt-5 space-y-4">
                {recentEvaluations.map((evaluation) => {
                  const task = tasks.find((currentTask) => currentTask.id === evaluation.taskId);

                  if (!task) {
                    return null;
                  }

                  return (
                    <Link
                      key={evaluation.taskId}
                      href={`/tasks/${evaluation.taskId}`}
                      className="surface-panel block rounded-[1.4rem] p-4 transition hover:border-[rgba(99,242,213,0.22)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-white">{task.title}</p>
                          <p className="mt-1 text-sm text-[var(--text-muted)]">
                            {formatDate(evaluation.evaluatedAt)}
                          </p>
                        </div>
                        <Badge tone={verdictTone(evaluation.verdict)}>{evaluation.verdict}</Badge>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <p className="text-sm text-slate-200">Score {evaluation.score}/100</p>
                        <span className="inline-flex items-center gap-2 text-sm text-[var(--mint)]">
                          Open
                          <ExternalLink className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>
        </section>

        <section id="genlayer" className="mt-6 grid gap-6 lg:grid-cols-3">
          {[
            {
              icon: Bot,
              title: "Natural-language evaluation",
              copy: "Traditional contracts can release funds, but they cannot inspect a repo, landing page, or article against a written brief.",
            },
            {
              icon: CircleCheckBig,
              title: "Transparent verdicts",
              copy: "AgentEscrow returns a score, checklist, and reasoning summary so clients and workers understand exactly why a result passed or failed.",
            },
            {
              icon: ShieldCheck,
              title: "GenLayer advantage",
              copy: "GenLayer Intelligent Contracts can reason over task requirements and real-world evidence, making subjective digital work programmable.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <section key={item.title} className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 w-fit">
                  <Icon className="h-5 w-5 text-[var(--mint)]" />
                </div>
                <h2 className="font-heading mt-5 text-2xl font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{item.copy}</p>
              </section>
            );
          })}
        </section>
      </div>
    </main>
  );
}
