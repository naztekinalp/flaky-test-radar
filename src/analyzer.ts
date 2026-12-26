export interface TestRun {
  name: string;
  passed: boolean;
  durationMs: number;
  environment?: string;
}

export interface FlakyResult {
  name: string;
  flakyScore: number; // 0-100
  priority: 'low' | 'medium' | 'high';
  reason: string;
}

export function analyzeFlaky(runs: TestRun[]): FlakyResult[] {
  const grouped = new Map<string, TestRun[]>();

  for (const run of runs) {
    if (!grouped.has(run.name)) grouped.set(run.name, []);
    grouped.get(run.name)!.push(run);
  }

  const results: FlakyResult[] = [];

  for (const [name, testRuns] of grouped) {
    const failures = testRuns.filter(r => !r.passed).length;
    const total = testRuns.length;
    const failRate = failures / total;

    if (failRate === 0 || failRate === 1) continue; // not flaky

    const flakyScore = Math.round(failRate * 100);
    let priority: FlakyResult['priority'] = 'low';
    if (flakyScore >= 40) priority = 'high';
    else if (flakyScore >= 20) priority = 'medium';

    results.push({
      name,
      flakyScore,
      priority,
      reason: `Failed ${failures}/${total} times`,
    });
  }

  return results.sort((a, b) => b.flakyScore - a.flakyScore);
}
