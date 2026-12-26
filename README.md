# Flaky Test Radar

> Detect, prioritize, and reduce flaky tests. Clear signal, less noise.

![Flaky Test Radar](https://img.shields.io/badge/focus-stability-orange)
![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

**Flaky Test Radar** helps teams identify which tests are flaky, why they fail intermittently, and which ones are worth fixing first.

Built for QA Leads and engineering teams who want stable pipelines without drowning in noise.

---

## Why this exists

Flaky tests waste time, erode trust in the suite, and slow releases. Most teams either ignore them or spend too much effort on the wrong ones. Flaky Test Radar gives a clear, prioritized signal.

## Key Features

- **Flaky score** per test (based on historical failures)
- **Priority ranking** — which flakes hurt the most
- **Pattern detection** — timing, environment, data-related flakes
- **Trend view** — getting better or worse?
- **Actionable recommendations**
- Simple TypeScript analysis engine
- Works with JUnit, Playwright, Cypress reports

## How it works

1. Feed test results (JSON / XML)
2. Radar calculates a flaky score
3. You see a prioritized list
4. Fix the ones that matter first

## Quick Start

```bash
npm install
npx ts-node src/index.ts examples/sample-results.json
```

## Example Output

```
Flaky Score: 78
Priority: High
Reason: Failed 4/10 times, mostly on CI
Recommendation: Stabilize timing or isolate data
```

## Project Structure

```
src/
  analyzer.ts     # Flaky score calculation
  patterns.ts     # Common flake patterns
examples/
docs/
```

## Roadmap

- [ ] GitHub Actions integration
- [ ] Playwright / Cypress native parsers
- [ ] Slack alerts for new high-priority flakes
- [ ] Historical trend dashboard
- [ ] AI-assisted root cause suggestions

## Who it's for

- QA Leads dealing with unstable suites
- Teams that want to trust their CI again
- Engineering managers who need clear stability signals

---

**Built by Naz Tekinalp** — QA Lead & Project Manager focused on AI-native quality engineering.
