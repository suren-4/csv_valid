const DELIMITERS = [',', ';', '\t'] as const

function countFields(line: string, delimiter: string): number {
  let inQuotes = false
  let count = 1

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === delimiter && !inQuotes) {
      count++
    }
  }

  return count
}

export function detectDelimiter(text: string): string {
  const sample = text.slice(0, 2048)
  const lines = sample.split(/\r?\n/).filter((line) => line.trim().length > 0)
  if (lines.length === 0) return ','

  let bestDelimiter = ','
  let bestScore = 0

  for (const delimiter of DELIMITERS) {
    const counts = lines.slice(0, Math.min(5, lines.length)).map((line) =>
      countFields(line, delimiter),
    )
    const maxCount = Math.max(...counts)
    const minCount = Math.min(...counts)
    const consistent = maxCount === minCount && maxCount > 1
    const score = consistent ? maxCount * 10 : maxCount

    if (score > bestScore) {
      bestScore = score
      bestDelimiter = delimiter
    }
  }

  return bestDelimiter
}

export function delimiterLabel(delimiter: string): string {
  if (delimiter === '\t') return 'Tab'
  if (delimiter === ';') return 'Semicolon (;)'
  return 'Comma (,)'
}
