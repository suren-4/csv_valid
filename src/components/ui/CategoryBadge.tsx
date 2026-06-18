import type { ColumnCategory } from '../../types'

export function getCategoryColumnClass(category: ColumnCategory): string {
  switch (category) {
    case 'order':
      return 'col-order'
    case 'product':
      return 'col-product'
    case 'payment':
      return 'col-payment'
    default:
      return 'col-ignore'
  }
}

export function getCategorySelectClass(category: ColumnCategory): string {
  switch (category) {
    case 'order':
      return 'border-blue-200 bg-blue-50 text-blue-900'
    case 'product':
      return 'border-emerald-200 bg-emerald-50 text-emerald-900'
    case 'payment':
      return 'border-violet-200 bg-violet-50 text-violet-900'
    default:
      return 'border-zinc-200 bg-white text-zinc-600'
  }
}

export const CATEGORY_LEGEND: {
  category: ColumnCategory
  label: string
  color: string
}[] = [
  { category: 'order', label: 'Order', color: 'bg-blue-600' },
  { category: 'product', label: 'Product', color: 'bg-emerald-600' },
  { category: 'payment', label: 'Payment', color: 'bg-violet-600' },
  { category: 'ignore', label: 'Ignore', color: 'bg-zinc-300' },
]
