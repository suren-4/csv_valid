/**
 * Generates public/fixtures/large_orders.csv for chunking & scalability tests.
 * Usage: node scripts/generate-large-csv.mjs [rowCount]
 */
import { writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rowCount = parseInt(process.argv[2] ?? '50000', 10)
const outPath = join(__dirname, '../public/fixtures/large_orders.csv')

const PAYMENT_MODES = ['cash', 'card', 'upi', 'netbanking', 'wallet', 'cod']
const PRODUCTS = ['Widget', 'Gadget', 'Tool', 'Part', 'Item', 'Module', 'Kit', 'Pack']

const header =
  'order_id,order_date,customer_id,amount,product_name,sku,quantity,unit_price,payment_mode,payment_date,transaction_id,phone_number,email\n'

function pad(n, len) {
  return String(n).padStart(len, '0')
}

function randomPhone(i) {
  const base = 6000000000 + (i % 3999999999)
  return String(base).slice(0, 10)
}

function formatDate(i) {
  const year = 2023 + (i % 3)
  const month = pad((i % 12) + 1, 2)
  const day = pad((i % 28) + 1, 2)
  if (i % 4 === 0) return `${day}/${month}/${year}`
  if (i % 4 === 1) return `${year}-${month}-${day}`
  if (i % 4 === 2) return `${month}-${day}-${year}`
  return `${year}-${month}-${day}T10:30:00`
}

const lines = [header]
const invalidEvery = Math.floor(rowCount / 100) // ~1% invalid rows

for (let i = 1; i <= rowCount; i++) {
  const orderId = `ORD${pad(i, 8)}`
  const product = PRODUCTS[i % PRODUCTS.length]
  const qty = (i % 5) + 1
  const unitPrice = ((i % 500) + 10) * 1.5
  const amount = (qty * unitPrice).toFixed(2)
  const payment = PAYMENT_MODES[i % PAYMENT_MODES.length]
  const phone = i % invalidEvery === 0 ? '123' : randomPhone(i)
  const email = i % 3 === 0 ? `user${i}@example.com` : ''

  lines.push(
    [
      orderId,
      formatDate(i),
      `CUST${pad(i % 10000, 5)}`,
      amount,
      `${product} ${i}`,
      `SKU${pad(i % 9999, 4)}`,
      qty,
      unitPrice.toFixed(2),
      payment,
      formatDate(i),
      `TXN${pad(i, 10)}`,
      phone,
      email,
    ].join(',') + '\n',
  )

  if (i % 10000 === 0) process.stdout.write(`Generated ${i.toLocaleString()} rows...\n`)
}

writeFileSync(outPath, lines.join(''), 'utf-8')
const sizeMb = (Buffer.byteLength(lines.join('')) / (1024 * 1024)).toFixed(2)
console.log(`\nDone: ${outPath}`)
console.log(`Rows: ${rowCount.toLocaleString()} | Size: ~${sizeMb} MB`)
console.log(`At chunk size 5,000 → ${Math.ceil(rowCount / 5000)} output files in ZIP`)
