export function normalizeNumber(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return trimmed

  const europeanPattern = /^\d{1,3}(\.\d{3})*(,\d+)?$/
  if (europeanPattern.test(trimmed)) {
    return trimmed.replace(/\./g, '').replace(',', '.')
  }

  return trimmed.replace(/,/g, '')
}

export function parsePositiveNumber(value: string): number | null {
  const normalized = normalizeNumber(value)
  if (!normalized) return null

  const num = parseFloat(normalized)
  if (Number.isNaN(num) || num <= 0) return null

  return num
}

export function parsePositiveInteger(value: string): number | null {
  const normalized = normalizeNumber(value)
  if (!normalized) return null

  const num = Number(normalized)
  if (!Number.isInteger(num) || num <= 0) return null

  return num
}
