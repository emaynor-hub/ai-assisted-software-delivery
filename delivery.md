# Directing and reviewing AI-assisted changes

## How I specified the change

I started with a stable version and asked for a narrow change. When different screens showed inconsistent behavior, I specified what each user needed to see and requested a complete draft under each supported configuration.

The following brief reconstructs those requirements for a reader who wants to try the exercise.

> Allow the owner to assign or clear one co-captain per team before the first pick. Show assigned leaders in the introduction and roster. Exclude them from picks. Return cleared co-captains to the available pool. Keep the existing layout and snake draft order. Explain how you will verify both the captain view and the TV display without changing saved selections.

## What I would check in a proposed change

| Action | Expected result | Failure this catches |
|---|---|---|
| Clear a co-captain before the draft | The player returns to the pool once and the intro loses one card | Stale selection |
| Try to pick an assigned leader | Selection is rejected even if a stale screen offers it | UI-only eligibility check |
| Attempt to change leaders after pick one | Leadership stays locked | Mid-draft roster drift |
| Complete the last pick | Eight players per team and no active clock | Fixed pick limit |
| Delay a photo and trigger another refresh | Previous roster, count and clock remain visible | Premature disclosure |
| Open TV during an active draft | Show the current state immediately | Replayed announcement |

## Why release discipline mattered

Earlier versions of the main app and display could get out of sync. I requested a deployment history and a way to return to a known version. GitHub tracked source changes and Vercel associated deployments with commits. The maintenance instructions required a version update, dated notes, checks of the changed flow and deployment verification before claiming success.

| Release | Decision |
|---|---|
| 3.2.0 | Bring the draft and TV views into the same repository and derive counts from active players. |
| 3.2.1 | Document both complete draft simulations and the display checks. |
| 4.4.6 | Delay roster changes until the pick reveal ends. |
| 4.4.7 | Prepare pairing photos before replacing the view and discard outdated renders. |

A frontend rollback restores code. It cannot restore player selections stored in the database. That distinction drove the use of rollback-only database tests and synthetic fixtures for isolated checks.

## Evidence boundaries

The private project contained ten automated test files at review. The historical TV checks ran rendering functions with a simulated document. Full browser testing of every pick, current uptime and event-day usage are outside the available evidence. The tests here illustrate selected rules independently of the original system.

## Defect report • Early pick disclosure

**Reproduction.** Start with the previous board displayed. Submit a pick, delay the photo and let another refresh arrive. A premature roster change can give away the selection before the announcement.

**Acceptance rule.** The roster, remaining count and team on the clock stay together. Publish all three after the reveal finishes. Initial page load must show the current board immediately.

| Requirement | Public exercise | Historical application evidence |
|---|---|---|
| Assigned leaders cannot be drafted | Reject each leader and repeat pick | 3.2.1 draft simulations |
| Both rosters reach eight | 12, 13 and 14 picks | 12 and 14 picks documented |
| No early disclosure | Delay promises and check event order | 4.4.6 display regression |

## Example instruction for an AI coding assistant

Reconstructed from the delivery constraints, with private details removed.

> Preserve draft selections and the current layout. Reproduce the race before editing. Separate the incoming state from the displayed state. Check delayed photos, concurrent refreshes, initial load and missing data. Use isolated fixtures or transactions that roll back. Return the changed files, test evidence and any untested paths. Record the release against its commit and verify deployment separately.

The [public tests](draft.test.cjs) simulate the event sequence. They do not exercise a browser or the private application.
