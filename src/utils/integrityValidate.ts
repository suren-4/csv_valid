import { REQUIRED_FIELDS } from '../config/columnPatterns'
import { PAYMENT_MODES } from '../config/paymentModes'
import { findColumnByPattern } from './columnMapper'
import { parsePositiveInteger, parsePositiveNumber } from './numberNormalize'
import type { ColumnCategory, RowError } from '../types'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SKU_REGEX = /^[a-zA-Z0-9]+$/

export interface IntegrityContext {
  row: Record<string, string>
  rowNumber: number
  mappings: Record<string, ColumnCategory>
  seenOrderIds: Set<string>
}

export function validateIntegrity(ctx: IntegrityContext): RowError[] {
  const errors: RowError[] = []
  const { row, rowNumber, mappings, seenOrderIds } = ctx

  for (const field of REQUIRED_FIELDS) {
    const column = findColumnByPattern(mappings, field)
    if (!column) continue

    const value = (row[column] ?? '').trim()
    if (!value) {
      errors.push({
        rowNumber,
        column,
        reason: `Required field "${field}" is blank`,
        tag: 'integrity_error',
      })
    }
  }

  const amountCol = findColumnByPattern(mappings, 'amount')
  if (amountCol) {
    const value = (row[amountCol] ?? '').trim()
    if (value && parsePositiveNumber(value) === null) {
      errors.push({
        rowNumber,
        column: amountCol,
        reason: 'Amount must be numeric and positive',
        tag: 'integrity_error',
      })
    }
  }

  const unitPriceCol = findColumnByPattern(mappings, 'unit_price')
  if (unitPriceCol) {
    const value = (row[unitPriceCol] ?? '').trim()
    if (value && parsePositiveNumber(value) === null) {
      errors.push({
        rowNumber,
        column: unitPriceCol,
        reason: 'Unit price must be numeric and positive',
        tag: 'integrity_error',
      })
    }
  }

  const quantityCol = findColumnByPattern(mappings, 'quantity')
  if (quantityCol) {
    const value = (row[quantityCol] ?? '').trim()
    if (value && parsePositiveInteger(value) === null) {
      errors.push({
        rowNumber,
        column: quantityCol,
        reason: 'Quantity must be a positive integer',
        tag: 'integrity_error',
      })
    }
  }

  const paymentModeCol = findColumnByPattern(mappings, 'payment_mode')
  if (paymentModeCol) {
    const value = (row[paymentModeCol] ?? '').trim().toLowerCase()
    if (value && !PAYMENT_MODES.includes(value as (typeof PAYMENT_MODES)[number])) {
      errors.push({
        rowNumber,
        column: paymentModeCol,
        reason: `Payment mode must be one of: ${PAYMENT_MODES.join(', ')}`,
        tag: 'integrity_error',
      })
    }
  }

  const orderIdCol = findColumnByPattern(mappings, 'order_id')
  if (orderIdCol) {
    const value = (row[orderIdCol] ?? '').trim()
    if (value) {
      if (seenOrderIds.has(value)) {
        errors.push({
          rowNumber,
          column: orderIdCol,
          reason: `Duplicate order_id "${value}"`,
          tag: 'integrity_error',
        })
      } else {
        seenOrderIds.add(value)
      }
    }
  }

  const emailCol = findColumnByPattern(mappings, 'email')
  if (emailCol) {
    const value = (row[emailCol] ?? '').trim()
    if (value && !EMAIL_REGEX.test(value)) {
      errors.push({
        rowNumber,
        column: emailCol,
        reason: 'Invalid email format',
        tag: 'integrity_error',
      })
    }
  }

  const skuCol = findColumnByPattern(mappings, 'sku')
  if (skuCol) {
    const value = (row[skuCol] ?? '').trim()
    if (value && !SKU_REGEX.test(value)) {
      errors.push({
        rowNumber,
        column: skuCol,
        reason: 'SKU must be alphanumeric only',
        tag: 'integrity_error',
      })
    }
  }

  return errors
}
