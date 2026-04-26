import { Check, CircleAlert, ExternalLink, X } from "lucide-react";
import { Badge } from "@/components/badge";
import type { Evaluation } from "@/lib/types";
import { formatDate } from "@/lib/utils";

function verdictTone(verdict: Evaluation["verdict"]) {
  if (verdict === "APPROVED") {
    return "approved";
  }

  if (verdict === "NEEDS_REVISION") {
    return "revision";
  }

  return "rejected";
}

export function EvaluationPanel({ evaluation }: { evaluation: Evaluation }) {
  return (
    <section className="glass-panel rounded-[2rem] px-6 py-6 sm:px-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="section-label">Evaluation Result</p>
          <h2 className="font-heading mt-3 text-2xl font-semibold text-white">
            Verdict, score, and reasoning
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
            Demo mode uses a deterministic local evaluator. In production, this step would be handled
            by a GenLayer Intelligent Contract using web-aware validator consensus.
          </p>
        </div>
        <div className="text-right">
          <Badge tone={verdictTone(evaluation.verdict)}>{evaluation.verdict}</Badge>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Evaluated {formatDate(evaluation.evaluatedAt)}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="surface-panel rounded-[1.6rem] p-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Score
              </p>
              <p className="font-heading mt-2 text-5xl font-semibold text-white">
                {evaluation.score}
              </p>
            </div>
            <p className="text-sm text-[var(--text-muted)]">out of 100</p>
          </div>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/6">
            <div
              className="score-bar h-full rounded-full"
              style={{ width: `${evaluation.score}%` }}
            />
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-200">{evaluation.reasoning}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[rgba(142,255,150,0.18)] bg-[rgba(142,255,150,0.08)] p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#d9ffde]">
                Passed Criteria
              </p>
              <div className="space-y-2 text-sm text-slate-100">
                {evaluation.passedCriteria.length ? (
                  evaluation.passedCriteria.map((criterion) => (
                    <div key={criterion} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-[var(--lime)]" />
                      <span>{criterion}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-[var(--text-muted)]">No criteria fully passed.</p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[rgba(255,109,132,0.16)] bg-[rgba(255,109,132,0.08)] p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffd7df]">
                Failed Criteria
              </p>
              <div className="space-y-2 text-sm text-slate-100">
                {evaluation.failedCriteria.length ? (
                  evaluation.failedCriteria.map((criterion) => (
                    <div key={criterion} className="flex gap-2">
                      <X className="mt-0.5 h-4 w-4 text-[var(--rose)]" />
                      <span>{criterion}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-[var(--text-muted)]">All checklist items were satisfied.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="surface-panel rounded-[1.6rem] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Criteria Checklist
          </p>
          <div className="mt-4 space-y-3">
            {evaluation.criteriaChecklist.map((item) => (
              <div
                key={item.criterion}
                className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3"
              >
                <div className="flex items-start gap-3">
                  {item.passed ? (
                    <Check className="mt-0.5 h-4 w-4 text-[var(--lime)]" />
                  ) : (
                    <CircleAlert className="mt-0.5 h-4 w-4 text-[var(--amber)]" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-white">{item.criterion}</p>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-white/8 bg-white/4 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Evidence Links
            </p>
            <div className="mt-3 space-y-3">
              {evaluation.evidenceLinks.map((link) => (
                <a
                  key={link}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-slate-100 transition hover:border-[var(--mint)] hover:text-white"
                >
                  <span className="truncate">{link}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
