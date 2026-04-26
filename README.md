# AgentEscrow: On-chain AI Work Verification

AgentEscrow is a GenLayer-powered escrow dApp that verifies whether submitted digital work satisfies a client’s natural language task brief.

## Short Description

AgentEscrow demonstrates how GenLayer Intelligent Contracts can evaluate subjective digital deliverables like landing pages, dashboards, articles, and AI-agent outputs. A client creates a task, a worker submits proof of work, and the system returns a transparent verdict with reasoning.

## Problem

Digital work marketplaces, AI-agent workflows, DAO bounties, and grant programs often need human review. Traditional smart contracts can transfer funds, but they cannot judge whether a landing page, article, dashboard, or software deliverable actually meets human-written requirements.

## Solution

AgentEscrow uses GenLayer Intelligent Contracts to evaluate submitted evidence and return a transparent verdict:

- `APPROVED`
- `NEEDS_REVISION`
- `REJECTED`

For this MVP, the frontend works entirely in local demo mode so it is easy to run, record, and deploy. The repo also includes a GenLayer-style Python Intelligent Contract file with clear TODO notes for Bradbury testnet deployment.

## Why GenLayer

GenLayer enables smart contracts to reason over natural language, evaluate real-world evidence, and make transparent decisions using AI validators.

That makes it a strong fit for:

- freelance work verification
- AI-agent task review
- DAO bounty approval
- milestone-based grants
- content and software deliverable checks

## Features

- Create task with acceptance criteria
- Submit work evidence
- Evaluate submission
- Verdict: `APPROVED` / `NEEDS_REVISION` / `REJECTED`
- Score from `0` to `100`
- Reasoning summary
- Criteria checklist
- Recent evaluations feed
- Demo wallet / browser wallet connect
- Demo mode for local development
- GenLayer Intelligent Contract included in `contracts/`

## Architecture

```text
Frontend (Next.js)
  -> Client creates task
  -> Worker submits repo URL, demo URL, and notes
  -> User clicks "Evaluate with GenLayer"

Evaluation Layer
  -> Demo mode: deterministic local TypeScript evaluator
  -> Production path: GenLayer Intelligent Contract + AI validator reasoning

Output
  -> Verdict
  -> Score
  -> Reasoning summary
  -> Criteria checklist
  -> Evidence links
```

## Tech Stack

- Next.js 15
- TypeScript
- React
- Tailwind CSS
- Ethers.js
- GenLayer-style Python Intelligent Contract

## Project Structure

```text
app/                  Next.js App Router pages
components/           Reusable UI components and local app state provider
contracts/            AgentEscrow GenLayer-style Intelligent Contract
lib/                  types, seed data, evaluation logic, utilities
public/               static assets
.env.example
README.md
tailwind.config.ts
```

## Main User Flow

1. A client creates a task with a title, description, acceptance criteria, reward, and deadline.
2. A worker opens the task and submits:
   - GitHub repository URL
   - live demo URL
   - notes / explanation
3. The user clicks `Evaluate with GenLayer`.
4. The app returns:
   - verdict
   - score
   - reasoning summary
   - passed criteria
   - failed criteria
   - evidence links

## Demo Mode

This MVP is designed to work even if GenLayer testnet deployment credentials are not available.

Demo mode uses a deterministic local evaluator in TypeScript. The UI clearly labels this behavior so the product is honest about what is mocked and what is production-facing.

In production, the same evaluation flow should be handled by the GenLayer Intelligent Contract in `contracts/AgentEscrow.py`.

## Mock Evaluation Logic

The local evaluator checks:

- GitHub URL exists and looks valid
- demo URL exists and looks valid
- notes are not empty
- acceptance criteria are mentioned or addressed
- overall submission completeness

Verdict thresholds:

- `APPROVED` if score is `>= 80`
- `NEEDS_REVISION` if score is `50 - 79`
- `REJECTED` if score is `< 50`

## Seed Demo Tasks

The frontend ships with three example tasks:

1. Build a responsive landing page for an AI newsletter
2. Create a simple crypto price dashboard
3. Write a technical article about Intelligent Contracts

These make it easy to demo the product immediately after install.

## GenLayer Contract

See:

- `contracts/AgentEscrow.py`
- `contracts/README.md`

The contract includes:

- task storage
- submission storage
- evaluation storage
- `create_task(title, description, acceptance_criteria, reward_amount, deadline)`
- `submit_work(task_id, github_url, demo_url, notes)`
- `evaluate_submission(task_id)`
- `get_task(task_id)`
- `get_submission(task_id)`
- `get_evaluation(task_id)`
- `list_tasks()`

The file also includes clear TODO markers for:

- Bradbury testnet deployment
- validator web access
- LLM-based evaluation
- escrow settlement logic

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional verification commands:

```bash
npm run test
npm run lint
npm run build
```

## Demo Flow

1. Open the app.
2. Connect a browser wallet or use demo wallet fallback.
3. Review the seeded tasks on the dashboard.
4. Open a task or create a new one.
5. Submit a GitHub URL, live demo URL, and notes.
6. Click `Evaluate with GenLayer`.
7. Show the verdict card, score, checklist, and reasoning summary.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo into Vercel.
3. Let Vercel detect the project as a Next.js app.
4. No required environment variables are needed for demo mode.
5. Deploy and use the resulting URL as your live demo link.

## Submission Links

- GitHub repo:
- Live demo:
- Demo video:
- Screenshots:
- GenLayer contract proof:

## Future Improvements

- Real Bradbury testnet deployment
- Real escrow payment flow
- Live URL fetching with validator access
- Dispute mode
- Re-evaluation with extra evidence
- DAO bounty integration
- AI-agent marketplace integration

## Notes

This project is optimized for hackathon and builder-contribution demos:

- easy to run locally
- understandable in under 2 minutes
- clear explanation of why GenLayer matters
- polished enough for screenshots and short demo videos
