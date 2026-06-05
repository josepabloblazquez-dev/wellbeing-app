import { CATEGORY_RESULTS, LOW_STATEMENTS, BENCHMARK_LABEL, type ReviewD } from '../data'

function toCsv(rows: (string | number)[][]): string {
  return rows.map((r) => r.map((c) => {
    const s = String(c)
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }).join(',')).join('\n')
}

// Aggregate-only export. No individual responses are ever included.
export function buildAggregateCsv(review: ReviewD): string {
  const rows: (string | number)[][] = [
    ['Level', 'Wellbeing area', 'Statement', 'Average', 'Previous', 'Trend', 'Benchmark', 'Low', 'High', 'Range'],
  ]
  CATEGORY_RESULTS.forEach((c) => {
    rows.push(['Area', c.title, '', c.avg, c.prev, c.delta, c.bench, c.low, c.high, c.range])
  })
  LOW_STATEMENTS.forEach((s) => {
    rows.push(['Statement', s.set, s.text, s.score, '', '', '', '', '', ''])
  })
  const header = [
    '# Aggregate wellbeing report',
    `# Review: ${review.name}`,
    `# Responses: ${review.completed} of ${review.invited}`,
    `# Benchmark: ${BENCHMARK_LABEL}`,
    '# Aggregate data only - no individual responses',
    '',
  ].join('\n')
  return header + '\n' + toCsv(rows)
}

export function downloadCsv(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
