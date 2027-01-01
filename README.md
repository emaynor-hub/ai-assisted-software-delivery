# Bayou Invitational • AI-assisted software delivery

A co-captain was already on a team, yet the draft board still offered that player as a pick. Fixing the list alone would have left the TV audience watching a draft with the wrong number of turns.

I directed AI-assisted development of a golf tournament application for 16 players. My role was to define the rules, report defects, decide which changes belonged in a release and specify how to check the result. I used generative AI to implement and revise code. Two changes show how I applied software delivery practices to that work.

## One rule, three screens

The owner needed to choose whether each team had a co-captain. I asked for assigned leaders to appear in the introduction and on their teams, while keeping them out of the available pool. I also asked to preserve the existing draft flow.

| Starting lineup | Introduction cards | Available picks | Final teams |
|---|---:|---:|---|
| Captain and co-captain on each team | 4 | 12 | 8 each |
| Captain only on each team | 2 | 14 | 8 each |

The application used JavaScript views backed by shared Supabase event data. An admin decision affected both the captain making a pick and the audience watching it.

```mermaid
flowchart LR
  A[Admin selects leaders] --> B[Shared event state]
  B --> C[Eligible player pool]
  C --> D[Captain submits pick]
  D --> B
  B --> E[TV introduction and pick reveal]
  E --> F[Updated TV roster and clock]
```

I requested complete smoke tests for both configurations. The 3.2.1 release record documents two completed drafts with eight players per team. Database transactions were rolled back to preserve existing selections. The TV checks used a simulated browser document to exercise rendering functions against **28 snapshots** — one starting state per draft plus 26 picks.

## When a correct update spoiled the reveal

[Read the defect report and acceptance criteria](delivery.md)

A roster refresh could give away a pick while the TV was still loading the player's photo. Even a change to the remaining count or the team on the clock could signal the result early.

The fix kept the previous board visible until the reveal finished. A regression test simulated a slow photo and a second refresh during the wait. It also checked that opening the display mid-draft showed the current board without replaying the last pick.

[Review the acceptance scenarios and release decisions](delivery.md) · [Inspect the standalone test example](draft.test.cjs)

## Try the rules locally

Run `node --test draft.test.cjs` with Node.js 20 or later. The example uses fictional player IDs and requires no packages, accounts or network access. I included a mixed-leadership example to illustrate a further boundary case. The historical smoke tests covered the two configurations in the table.

## Scope and evidence

Independent project, 2026. This case study draws on project requests, release notes and regression tests through version 4.4.7. The application also covered player assessments, pairings and scoring. The public example is a simplified reconstruction for review. The original application, participant records and deployment details remain private.

## More of my work

Part of [Ethan Maynor's portfolio](https://github.com/emaynor-hub) in AI workflow automation and business process improvement.

[Sales Intelligence](https://github.com/emaynor-hub/sales-intelligence) · [Renovation Estimate to Bid](https://github.com/emaynor-hub/renovation-estimate-to-bid) · [Career & Résumé Studio](https://github.com/emaynor-hub/career-resume-studio)
