"""
AgentEscrow GenLayer-style Intelligent Contract

This file is intentionally deployment-friendly but local-first:
- The frontend runs in mock mode without chain credentials.
- This contract models the same task, submission, and evaluation flow.
- TODO notes mark where Bradbury testnet integration and GenLayer-specific
  validator/web access hooks should be connected.
"""

from __future__ import annotations

from dataclasses import dataclass, asdict
from datetime import datetime, timezone
from typing import Dict, List, Optional
from urllib.parse import urlparse
from urllib.request import urlopen


@dataclass
class Task:
    id: int
    client_address: str
    title: str
    description: str
    acceptance_criteria: List[str]
    reward_amount: str
    deadline: str
    status: str


@dataclass
class Submission:
    task_id: int
    worker_address: str
    github_url: str
    demo_url: str
    notes: str
    submitted_timestamp: str


@dataclass
class Evaluation:
    verdict: str
    score: int
    reasoning: str
    passed_criteria: List[str]
    failed_criteria: List[str]
    evaluated_timestamp: str


class AgentEscrow:
    """
    GenLayer-style contract skeleton for Bradbury deployment.

    TODO for Bradbury:
    - Replace this plain Python class with the exact GenLayer Intelligent Contract base class.
    - Add chain storage primitives and transaction decorators.
    - Swap msg_sender placeholders with the GenLayer caller/context primitive.
    - Replace local HTTP fetching with validator-controlled web access.
    - Route analyze_submission through validator consensus / LLM reasoning calls.
    """

    def __init__(self) -> None:
        self.tasks: Dict[int, Task] = {}
        self.submissions: Dict[int, Submission] = {}
        self.evaluations: Dict[int, Evaluation] = {}
        self.next_task_id = 1

    def create_task(
        self,
        title: str,
        description: str,
        acceptance_criteria: List[str],
        reward_amount: str,
        deadline: str,
        client_address: str = "TODO_msg_sender",
    ) -> Task:
        task = Task(
            id=self.next_task_id,
            client_address=client_address,
            title=title,
            description=description,
            acceptance_criteria=acceptance_criteria,
            reward_amount=reward_amount,
            deadline=deadline,
            status="OPEN",
        )
        self.tasks[task.id] = task
        self.next_task_id += 1
        return task

    def submit_work(
        self,
        task_id: int,
        github_url: str,
        demo_url: str,
        notes: str,
        worker_address: str = "TODO_msg_sender",
    ) -> Submission:
        if task_id not in self.tasks:
            raise ValueError("Task not found")

        submission = Submission(
            task_id=task_id,
            worker_address=worker_address,
            github_url=github_url,
            demo_url=demo_url,
            notes=notes,
            submitted_timestamp=self._now(),
        )
        self.submissions[task_id] = submission
        self.tasks[task_id].status = "SUBMITTED"
        if task_id in self.evaluations:
            del self.evaluations[task_id]
        return submission

    def evaluate_submission(self, task_id: int) -> Evaluation:
        if task_id not in self.tasks:
            raise ValueError("Task not found")
        if task_id not in self.submissions:
            raise ValueError("Submission not found")

        task = self.tasks[task_id]
        submission = self.submissions[task_id]
        fetched_content = {
            "github": self.fetch_url_content(submission.github_url),
            "demo": self.fetch_url_content(submission.demo_url),
        }

        evaluation = self.analyze_submission(task, submission, fetched_content)
        self.evaluations[task_id] = evaluation
        self.tasks[task_id].status = "EVALUATED"
        return evaluation

    def get_task(self, task_id: int) -> Optional[Task]:
        return self.tasks.get(task_id)

    def get_submission(self, task_id: int) -> Optional[Submission]:
        return self.submissions.get(task_id)

    def get_evaluation(self, task_id: int) -> Optional[Evaluation]:
        return self.evaluations.get(task_id)

    def list_tasks(self) -> List[Task]:
        return list(self.tasks.values())

    def fetch_url_content(self, url: str) -> str:
        """
        Fetch a small text slice from a URL.

        TODO for Bradbury:
        - Replace this with GenLayer validator web access utilities.
        - Validators should inspect GitHub pages, deployed demos, or published articles
          under a deterministic policy instead of relying on local runtime HTTP access.
        """

        if not self._is_http_url(url):
            return ""

        try:
            with urlopen(url, timeout=5) as response:  # nosec - demo-only placeholder
                return response.read(2000).decode("utf-8", errors="ignore")
        except Exception:
            return ""

    def analyze_submission(
        self,
        task: Task,
        submission: Submission,
        fetched_content: Dict[str, str],
    ) -> Evaluation:
        """
        Deterministic placeholder for GenLayer AI reasoning.

        TODO for Bradbury:
        - Replace this heuristic block with an LLM/web-aware validator call.
        - Validators should reason over:
            * whether the GitHub repo looks real and relevant
            * whether the live demo or article is publicly available
            * whether the notes match the requested deliverable
            * whether each acceptance criterion is addressed
        - The final verdict should come from validator consensus, not a single node.
        """

        github_valid = self._is_github_repo(submission.github_url)
        demo_valid = self._is_http_url(submission.demo_url)
        notes_present = len(submission.notes.strip()) >= 24

        evidence_text = " ".join(
            [
                task.title,
                task.description,
                submission.notes,
                fetched_content.get("github", ""),
                fetched_content.get("demo", ""),
            ]
        ).lower()

        passed_criteria: List[str] = []
        failed_criteria: List[str] = []

        for criterion in task.acceptance_criteria:
            if self._criterion_matches(criterion, evidence_text):
                passed_criteria.append(criterion)
            else:
                failed_criteria.append(criterion)

        score = 0
        score += 20 if github_valid else 0
        score += 20 if demo_valid else 0
        score += 15 if notes_present else 0
        if task.acceptance_criteria:
            score += round((len(passed_criteria) / len(task.acceptance_criteria)) * 35)

        completeness_ready = github_valid and demo_valid and notes_present and (
            len(passed_criteria) >= max(1, round(len(task.acceptance_criteria) * 0.6))
        )
        if completeness_ready:
            score += 10
        elif github_valid or demo_valid or notes_present:
            score += 5

        if score >= 80:
            verdict = "APPROVED"
        elif score >= 50:
            verdict = "NEEDS_REVISION"
        else:
            verdict = "REJECTED"

        reasoning = (
            f"The submission scored {score}/100. "
            f"GitHub URL valid: {github_valid}. Demo URL valid: {demo_valid}. "
            f"Acceptance criteria passed: {len(passed_criteria)}/{len(task.acceptance_criteria)}. "
            "In production, GenLayer validators would replace this heuristic summary with natural-language reasoning."
        )

        return Evaluation(
            verdict=verdict,
            score=score,
            reasoning=reasoning,
            passed_criteria=passed_criteria,
            failed_criteria=failed_criteria,
            evaluated_timestamp=self._now(),
        )

    def _criterion_matches(self, criterion: str, evidence_text: str) -> bool:
        keywords = [
            token
            for token in criterion.lower().replace("-", " ").split()
            if len(token) > 2 and token not in {"and", "the", "with", "for", "has", "use"}
        ]
        if not keywords:
            return True

        matches = sum(1 for token in keywords if token in evidence_text)
        return matches >= max(1, min(2, len(keywords)))

    def _is_http_url(self, url: str) -> bool:
        parsed = urlparse(url)
        return parsed.scheme in {"http", "https"} and bool(parsed.netloc)

    def _is_github_repo(self, url: str) -> bool:
        parsed = urlparse(url)
        path_parts = [part for part in parsed.path.split("/") if part]
        return parsed.netloc.lower() == "github.com" and len(path_parts) >= 2

    def _now(self) -> str:
        return datetime.now(timezone.utc).isoformat()


if __name__ == "__main__":
    contract = AgentEscrow()
    task = contract.create_task(
        title="Build a responsive landing page for an AI newsletter",
        description="A worker should deliver a public site with source code and clear sections.",
        acceptance_criteria=[
            "Has hero section",
            "Has email signup section",
            "Has benefits section",
            "Is deployed publicly",
            "Source code is available on GitHub",
        ],
        reward_amount="0.25 ETH",
        deadline="2026-05-02",
    )
    submission = contract.submit_work(
        task_id=task.id,
        github_url="https://github.com/example/ai-newsletter-landing",
        demo_url="https://example-ai-newsletter.vercel.app",
        notes="The homepage includes a hero, signup block, benefits section, and is deployed publicly.",
    )
    evaluation = contract.evaluate_submission(task.id)
    print(asdict(task))
    print(asdict(submission))
    print(asdict(evaluation))
