# Bayou Invitational

**A 16-player golf tournament application that connects player scouting, a live draft, three rounds of pairings and hole-by-hole scoring.**

I built the Bayou Invitational around a question every captain faces on draft night. Who should I pick next, and who could they play with over the weekend?

The answer changes with every pick. Captains can compare players in the War Room, see how each one fits their growing roster and draft two teams of eight. Those rosters carry into pairings, each matchup becomes a scorecard, and completed scorecards determine the tournament standings.

```mermaid
flowchart TD
  A[Player assessments] --> B[Individual skill profiles]
  B --> C[War Room scouting]
  C --> D[Live snake draft]
  D -->|Update available players and team fit| C
  D -->|Completed rosters| E[Three rounds of captain pairings]
  E --> F[12 match scorecards]
  F --> G[Match points and team standings]
  D -.-> H[Draft TV]
  E -.-> I[Pairings TV]
```

## From player ratings to the final standings

### 1. Build a profile for each golfer

I wanted captains to see how two golfers with similar handicaps might contribute differently in a scramble. The grading system combines a handicap or scoring baseline with reported skills. Player cards show an overall rating alongside strengths such as driving, iron play, putting and consistency.

### 2. Scout the field and draft two teams

The **War Room**, now part of **Teams & Scouting**, lets captains compare available players against the team they’ve already drafted. It evaluates potential partners across three rounds. A strong putter, for example, might be a better fit alongside a long hitter than another player with the same strengths.

As captains make picks in a snake draft, the available pool shrinks and the team comparisons update. A separate TV view introduces the captains, reveals each selection and shows who picks next.

### 3. Turn rosters into matchups

For each round, one captain sends out a pair from their roster. The opposing captain chooses a pair to face them, then leads off the next matchup. The captains repeat that sequence until all 16 players have a match. Pairings TV reveals each matchup to the group.

**Four matches per round × three rounds = 12 matches.** Each completed pairing supplies the players and teams for its scorecard.

### 4. Turn scorecards into tournament points

Each pair records its scramble score hole by hole. The application uses the course’s 18 hole pars to apply the pickup rule. A score above double bogey counts as a pickup and is scored as triple bogey.

The scoring system compares the pairs on each hole. Once a match is complete, the winning team earns one point plus one bonus point for every six holes in the winning margin. A tied match earns each team half a point.

| Example scorecard | Match result | Points added to standings |
|---|---|---|
| 7 holes won, 7 lost, 4 tied | Tie | ½ point each |
| 8 holes won, 5 lost, 5 tied | Win by 3 | 1 point to the winner |
| 10 holes won, 4 lost, 4 tied | Win by 6 | 2 points to the winner |

The standings aggregate points across all 12 matches. If the teams finish level, the system compares their scoring records starting with albatrosses, then eagles, birdies and progressively higher scores.

## How I directed AI-assisted development

I defined the tournament rules, translated them into acceptance criteria and used generative AI to implement and revise the code. The JavaScript views shared event data through Supabase. GitHub tracked releases, and Vercel tied deployments to commits.

The most important checks were at the handoffs between modules. Two examples illustrate how I reviewed changes.

- **Optional co-captains changed the draft math.** With two captains and two co-captains already assigned, 12 players remained available. With captains alone, 14 remained. I asked for complete draft simulations in both configurations to verify eligibility, the TV counts and the final eight-player rosters.
- **A roster refresh could spoil a TV reveal.** If a photo loaded slowly, the roster could announce the pick first. The fix held the previous roster, remaining count and draft clock until the reveal finished. A regression test introduced a second refresh during the wait.

The release record documents both draft simulations and **28 display snapshots** checked with a simulated browser document. Database changes were rolled back to preserve saved selections.

[Read the defect report, acceptance criteria and release decisions](delivery.md)

## Run the public examples

With Node.js 20 or later, run the [standalone tests](draft.test.cjs) from the repository root.

```sh
node --test draft.test.cjs
```

The tests use fictional player IDs to demonstrate draft eligibility, roster size and reveal timing. They include a 13-pick scenario with one co-captain as an additional exercise. They cover selected draft rules only. The pairing and scoring examples above describe the original application.

Independent project, 2026 · Case study through version 4.4.7. The application source, player records and deployment details remain private.

## More of my work

Part of [Ethan Maynor's portfolio](https://github.com/emaynor-hub) in AI workflow automation and business process improvement.

[Sales Intelligence](https://github.com/emaynor-hub/sales-intelligence) · [Renovation Estimate to Bid](https://github.com/emaynor-hub/renovation-estimate-to-bid) · [Career & Résumé Studio](https://github.com/emaynor-hub/career-resume-studio)
