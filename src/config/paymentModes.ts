export const PAYMENT_MODES = [
  'cash',
  'card',
  'upi',
  'netbanking',
  'wallet',
  'cod',
] as const

export type PaymentMode = (typeof PAYMENT_MODES)[number]
