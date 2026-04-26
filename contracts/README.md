# AgentEscrow Contract Notes

`AgentEscrow.py` is a GenLayer-style Intelligent Contract placeholder for the MVP.

It includes:

- task storage
- submission storage
- evaluation storage
- `create_task(...)`
- `submit_work(...)`
- `evaluate_submission(...)`
- getters for tasks, submissions, evaluations
- `list_tasks()`

## Why it is local-first

The frontend is designed to work even when Bradbury testnet credentials are unavailable. For that reason:

- the Next.js app uses a deterministic local evaluator for the demo flow
- the contract file documents the real GenLayer integration path
- TODO markers indicate where validator consensus and web-aware reasoning should be plugged in

## Bradbury deployment TODOs

Before deploying to GenLayer Bradbury testnet:

1. Replace the plain Python class with the exact GenLayer Intelligent Contract base/decorator pattern.
2. Bind storage to GenLayer state primitives instead of in-memory dictionaries.
3. Replace `client_address` and `worker_address` placeholders with the actual caller context.
4. Replace `fetch_url_content` with validator web access utilities.
5. Route `analyze_submission` through validator consensus and LLM-backed reasoning.
6. Add real escrow accounting and payout logic once task approval is finalized.

## Suggested evaluation flow on GenLayer

1. Client creates a task with natural-language acceptance criteria.
2. Worker submits a GitHub repo URL, live demo URL, and supporting notes.
3. Validators fetch public evidence.
4. Validators reason over whether the submission satisfies the brief.
5. Contract stores:
   - verdict
   - score
   - reasoning
   - passed criteria
   - failed criteria
   - timestamp
6. Escrow can be released or held for revision based on the result.
