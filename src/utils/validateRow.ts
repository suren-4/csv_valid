import { findColumnByPattern, getColumnsByCategory, isDateColumn } from './columnMapper'
import { validateDate } from './dateValidate'
import { validateIntegrity } from './integrityValidate'
import { validatePhone } from './phoneValidate'
import type { PHONE_RULES } from '../config/phoneRules'
import type { ColumnCategory, CountryCode, ErrorTag, RowError } from '../types'

type PhoneCountry = keyof typeof PHONE_RULES

export interface ValidateRowContext {
  row: Record<string, string>
  rowNumber: number
  mappings: Record<string, ColumnCategory>
  country: CountryCode
  seenOrderIds: Set<string>
}

export function validateRow(ctx: ValidateRowContext): RowError[] {
  const errors: RowError[] = []
  const { row, rowNumber, mappings, country } = ctx

  if (country !== 'Other') {
    const phoneCol =
      findColumnByPattern(mappings, 'phone') ??
      findColumnByPattern(mappings, 'phone_number')

    if (phoneCol) {
      const value = row[phoneCol] ?? ''
      if (value.trim()) {
        const result = validatePhone(value, country as PhoneCountry)
        if (!result.valid) {
          errors.push({
            rowNumber,
            column: phoneCol,
            reason: result.reason ?? 'Invalid phone number',
            tag: 'phone_error',
          })
        }
      }
    }
  }

  const dateColumns = new Set<string>()
  for (const header of Object.keys(mappings)) {
    const category = mappings[header]
    if (category === 'ignore') continue
    if (isDateColumn(header) && (category === 'order' || category === 'payment')) {
      dateColumns.add(header)
    }
  }

  for (const col of getColumnsByCategory(mappings, 'order')) {
    if (isDateColumn(col)) dateColumns.add(col)
  }
  for (const col of getColumnsByCategory(mappings, 'payment')) {
    if (isDateColumn(col)) dateColumns.add(col)
  }

  for (const col of dateColumns) {
    const value = row[col] ?? ''
    if (value.trim()) {
      const result = validateDate(value)
      if (!result.valid) {
        errors.push({
          rowNumber,
          column: col,
          reason: result.reason ?? 'Invalid date format',
          tag: 'date_error',
        })
      }
    }
  }

  errors.push(...validateIntegrity(ctx))

  return errors
}

export function summarizeRowErrors(errors: RowError[]): {
  errorTags: string
  errorReason: string
} {
  const tags = [...new Set(errors.map((e) => e.tag))]
  const tagLabels: Record<ErrorTag, string> = {
    phone_error: 'phone_error',
    date_error: 'date_error',
    integrity_error: 'integrity_error',
  }

  return {
    errorTags: tags.map((t) => tagLabels[t]).join(' | '),
    errorReason: errors.map((e) => `${e.column}: ${e.reason}`).join('; '),
  }
}
