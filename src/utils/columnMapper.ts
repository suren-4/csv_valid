import { COLUMN_PATTERNS } from '../config/columnPatterns'
import type { ColumnCategory } from '../types'

function normalizeHeader(header: string): string {
  return header.trim().toLowerCase().replace(/\s+/g, '_')
}

function matchesPattern(header: string, pattern: string): boolean {
  const normalized = normalizeHeader(header)
  const normalizedPattern = pattern.toLowerCase()

  if (normalized === normalizedPattern) return true
  if (normalized.includes(normalizedPattern)) return true
  if (normalizedPattern === 'phone' && normalized.includes('phone')) return true
  if (normalizedPattern === 'email' && normalized.includes('email')) return true

  return false
}

export function autoMapColumns(headers: string[]): Record<string, ColumnCategory> {
  const mappings: Record<string, ColumnCategory> = {}

  for (const header of headers) {
    let assigned: ColumnCategory = 'ignore'

    for (const [category, patterns] of Object.entries(COLUMN_PATTERNS) as [
      Exclude<ColumnCategory, 'ignore'>,
      string[],
    ][]) {
      if (patterns.some((pattern) => matchesPattern(header, pattern))) {
        assigned = category
        break
      }
    }

    mappings[header] = assigned
  }

  return mappings
}

export function findColumnByPattern(
  mappings: Record<string, ColumnCategory>,
  pattern: string,
  category?: ColumnCategory,
): string | undefined {
  return Object.entries(mappings).find(([header, cat]) => {
    if (category && cat !== category) return false
    return matchesPattern(header, pattern)
  })?.[0]
}

export function getColumnsByCategory(
  mappings: Record<string, ColumnCategory>,
  category: ColumnCategory,
): string[] {
  return Object.entries(mappings)
    .filter(([, cat]) => cat === category)
    .map(([header]) => header)
}

export function isDateColumn(header: string): boolean {
  const normalized = normalizeHeader(header)
  return normalized.includes('date')
}
