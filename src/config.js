// ============================================================
// ALL BUSINESS ASSUMPTIONS LIVE HERE.
// The returns / minimums below are PLACEHOLDERS - replace them
// with the exact values used by the original WVP calculator.
// ============================================================

export const MIN_YEARS = 10;
export const MAX_YEARS = 30;

// Entry-fee presets (in %). The user can also type a custom value.
export const FEE_PRESETS = [0, 1, 2, 3, 4, 4.5, 5];
export const MAX_FEE = 10; // hard cap for the custom input (%)

export const FUNDS = [
  {
    id: "premium",
    name: "WVP Премиум Акции",
    minInitial: 100, // EUR - placeholder
    defaultFee: 5, // % (5% matches the original for 10.000 and 13.000 EUR)
    // Expected average annual return (%) - [pessimistic, base, optimistic]
    returns: [4, 7, 10],
  },
  {
    id: "bond",
    name: "WVP БОНД",
    minInitial: 100, // EUR - placeholder
    defaultFee: 5, // %
    returns: [4, 7, 10],
  },
];

export const SCENARIO_LABELS = ["Песимистичен", "Основен", "Оптимистичен"];


export const MODES = [
  { id: "lump", label: "Еднократна уплата / план" },
  { id: "monthly", label: "Месечни уплати" },
];

// "Дополнително" section: points (бодови) and amount
export const POINT_DIVISOR = 31; // points = fee / 31
export const POINT_VALUE = 10.75; // amount = points * 10.75 ...
export const POINT_DEDUCTION_PCT = 10; // ... minus 10%
