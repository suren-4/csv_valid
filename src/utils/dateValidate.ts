import { DATE_FORMATS } from '../config/dateFormats'

export function validateDate(value: string): { valid: boolean; reason?: string } {
  if (!value || !value.trim()) {
    return { valid: true }
  }

  const trimmed = value.trim()
  const matches = DATE_FORMATS.some((format) => format.test(trimmed))

  if (!matches) {
    return {
      valid: false,
      reason: `Date "${trimmed}" does not match any accepted format`,
    }
  }

  return { valid: true }
}
