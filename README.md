# WVP Investment Calculator (React + Vite)

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Where to adjust things
- `src/config.js` – funds, expected returns (3 scenarios), minimum initial deposit,
  entry-fee presets, min/max years. **Returns and minimums are placeholders.**
- `src/calculations.js` – the compound-interest formula and monthly-rent (annuity) formula.

## Features
- Fund selection, investor / representative, amount, years (10–30), yearly payments
- **User-selectable entry fee** (presets + custom %), optionally also on yearly payments
- Net investment, total invested, 3 return scenarios (end value + total earnings)
- One-off plan or monthly-payments mode (fee deducted from every payment), monthly rent calculator, shareable link (state in URL), print / save as PDF
