# CSV Validation Platform

A React-based CSV upload, validation, and export tool. Upload mixed order/product/payment CSVs, auto-map columns, validate rows with config-driven rules, and download cleaned output (single CSV or chunked ZIP).

## Features

- **3-screen flow**: Upload → Column mapping → Results
- **Auto-mapping**: Column names matched to Order / Product / Payment categories
- **Config-driven validation**:
  - Phone rules by country (`PHONE_RULES` in `src/config/phoneRules.ts`)
  - Predefined date formats (`DATE_FORMATS` in `src/config/dateFormats.ts`)
  - Integrity checks (required fields, amounts, payment modes, duplicates, email, SKU)
- **Scalable**: PapaParse streaming + Web Worker with live progress bar
- **International**: Delimiter auto-detect (`,` `;` tab), UTF-8/UTF-16/Latin-1 encoding, European number formats
- **Outputs**: Cleaned CSV or chunked ZIP, plus error report CSV

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS
- PapaParse (streaming CSV)
- Web Workers
- JSZip
- Vercel (deployment)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Sample fixtures

Test files are in `public/fixtures/`:

- `valid_orders.csv` — rows that should pass validation
- `invalid_mixed.csv` — phone, date, and integrity errors
- `european.csv` — semicolon delimiter and European number format

## Usage

1. **Upload**: Drag-and-drop a CSV, select country for phone validation, set chunk size (default 5,000).
2. **Mapping**: Review auto-assigned column categories on 5 sample rows; adjust dropdowns if needed.
3. **Results**: View stats, error breakdown, and download cleaned output or error report.

## Configuration

| Setting | File | Default |
|---------|------|---------|
| Phone rules | `src/config/phoneRules.ts` | SG, IN, US, GB |
| Date formats | `src/config/dateFormats.ts` | YYYY-MM-DD, DD/MM/YYYY, etc. |
| Payment modes | `src/config/paymentModes.ts` | cash, card, upi, netbanking, wallet, cod |
| Chunk size | Upload screen | 5,000 (min 1,000) |

Add a new country: add one entry to `PHONE_RULES`.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`

`vercel.json` is included for SPA routing.

## Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```
