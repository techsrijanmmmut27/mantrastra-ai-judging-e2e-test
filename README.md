# MANTRASTRA AI Judging — Synthetic E2E Test Challenge

Two independently testable issues:
1. **issue-1 (`src/auth.js`)**: Reject expired tokens (`exp <= nowSec`).
2. **issue-2 (`src/rateLimit.js`)**: Enforce max requests per window (`count >= limit` -> `{ allowed: false, status: 429 }`).
