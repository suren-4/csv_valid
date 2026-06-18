import type { ColumnCategory } from '../types'

export const COLUMN_PATTERNS: Record<Exclude<ColumnCategory, 'ignore'>, string[]> = {
  order: ['order_id', 'order_date', 'customer_id', 'amount', 'phone', 'email'],
  product: ['product_name', 'sku', 'quantity', 'unit_price'],
  payment: ['payment_mode', 'payment_date', 'transaction_id'],
}

export const REQUIRED_FIELDS = [
  'order_id',
  'amount',
  'product_name',
  'payment_mode',
] as const

export const DATE_COLUMN_HINTS = ['date', 'signup_date']
