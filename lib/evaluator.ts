import type { CriteriaChecklistItem, Evaluation, Submission, Task, Verdict } from "@/lib/types";

const STOP_WORDS = new Set([
  "and",
  "the",
  "with",
  "for",
  "that",
  "this",
  "from",
  "into",
  "your",
  "have",
  "has",
  "use",
  "uses",
  "using",
  "what",
  "about",
  "must",
  "should",
]);

function normalize(input: string) {
  return input
    .toLowerCase()
    .replace(/https?:\/\/[^\s]+/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractKeywords(input: string) {
  return normalize(input)
    .split(" ")
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

function isValidHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function isGitHubRepoUrl(value: string) {
  if (!isValidHttpUrl(value)) {
    return false;
  }

  const url = new URL(value);
  const pathParts = url.pathname.split("/").filter(Boolean);
  return url.hostname === "github.com" && pathParts.length >= 2;
}

function assessCriterion(criterion: string, evidenceText: string): CriteriaChecklistItem {
  const keywords = extractKeywords(criterion);
  const matches = keywords.filter((keyword) => evidenceText.includes(keyword));
  const minimumMatches = Math.max(1, Math.min(2, keywords.length));
  const passed = keywords.length === 0 ? true : matches.length >= minimumMatches;

  return {
    criterion,
    passed,
    detail: passed
      ? `Matched signal keywords: ${matches.slice(0, 4).join(", ")}.`
      : "Missing enough signal words from this criterion in the submitted notes or URLs.",
  };
}

function createReasoningSummary(
  verdict: Verdict,
  score: number,
  passedCriteria: string[],
  failedCriteria: string[],
) {
  const lead =
    verdict === "APPROVED"
      ? "The submission looks complete enough to approve in demo mode."
      : verdict === "NEEDS_REVISION"
        ? "The submission is promising but still missing a few important proof points."
        : "The submission is too incomplete to approve yet.";

  const strengths = passedCriteria.length
    ? `Passed criteria: ${passedCriteria.slice(0, 3).join("; ")}.`
    : "No acceptance criteria were clearly satisfied.";
  const blockers = failedCriteria.length
    ? `Needs attention: ${failedCriteria.slice(0, 3).join("; ")}.`
    : "No major blockers were detected.";

  return `${lead} Score ${score}/100. ${strengths} ${blockers}`;
}

export function evaluateSubmission(task: Task, submission: Submission): Evaluation {
  const githubValid = isGitHubRepoUrl(submission.githubUrl);
  const demoValid =
    isValidHttpUrl(submission.demoUrl) && !submission.demoUrl.includes("github.com");
  const notesPresent = submission.notes.trim().length >= 24;

  const evidenceText = normalize(
    [
      task.title,
      task.description,
      submission.notes,
      submission.githubUrl,
      submission.demoUrl,
    ].join(" "),
  );

  const criteriaChecklist = task.acceptanceCriteria.map((criterion) =>
    assessCriterion(criterion, evidenceText),
  );
  const passedCriteria = criteriaChecklist.filter((item) => item.passed).map((item) => item.criterion);
  const failedCriteria = criteriaChecklist.filter((item) => !item.passed).map((item) => item.criterion);
  const criteriaCoverage = task.acceptanceCriteria.length
    ? passedCriteria.length / task.acceptanceCriteria.length
    : 1;

  const githubScore = githubValid ? 20 : 0;
  const demoScore = demoValid ? 20 : 0;
  const notesScore = notesPresent ? 15 : 0;
  const criteriaScore = Math.round(criteriaCoverage * 35);

  let completenessScore = 0;
  if (githubValid && demoValid && notesPresent && criteriaCoverage >= 0.6) {
    completenessScore = 10;
  } else if ((githubValid || demoValid) && notesPresent) {
    completenessScore = 6;
  } else if (githubValid || demoValid || notesPresent) {
    completenessScore = 3;
  }

  const score = Math.min(100, githubScore + demoScore + notesScore + criteriaScore + completenessScore);
  const verdict: Verdict = score >= 80 ? "APPROVED" : score >= 50 ? "NEEDS_REVISION" : "REJECTED";

  return {
    taskId: task.id,
    verdict,
    score,
    reasoning: createReasoningSummary(verdict, score, passedCriteria, failedCriteria),
    passedCriteria,
    failedCriteria,
    criteriaChecklist,
    evaluatedAt: new Date().toISOString(),
    evidenceLinks: [submission.githubUrl, submission.demoUrl].filter(Boolean),
  };
}
