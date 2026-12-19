/**
 * Model (verified against the original WVP calculator, 15 and 20 year examples):
 *  - Entry fee is included in the planned amount:  fee = amount * f / (100 + f)
 *      e.g. 10000 * 5 / 105 = 476.19
 *  - The fee is deducted from the initial deposit:
 *      net initial deposit = initial - fee
 *  - The rest of the planned amount is spread evenly over years 2..N:
 *      yearly payment = (amount - initial) / (years - 1)
 *      monthly payment (informative) = yearly payment / 12
 *  - Annual compounding: each year the (yearly payment is added at the start
 *    of years 2..N) and the whole balance grows by the annual return.
 *  - Total invested = amount - fee
 *  - Total earnings = end value - total invested
 */
export function endValue({ netInitial, yearly, years, ratePct }) {
  const g = 1 + ratePct / 100;
  let balance = netInitial;
  for (let y = 1; y <= years; y++) {
    if (y > 1) balance += yearly;
    balance *= g;
  }
  return balance;
}

export function calculate({ amount, initial, years, feePct, returns }) {
  const entryFee = (amount * feePct) / (100 + feePct);
  const netInitial = initial - entryFee;
  const yearly = years > 1 ? (amount - initial) / (years - 1) : 0;
  const monthly = yearly / 12;
  const totalInvested = amount - entryFee;

  const scenarios = returns.map((ratePct) => {
    const end = endValue({ netInitial, yearly, years, ratePct });
    return { rate: ratePct, endValue: end, profit: end - totalInvested };
  });

  return { entryFee, netInitial, yearly, monthly, totalInvested, scenarios };
}

/**
 * MONTHLY-PAYMENTS MODE (same calculation method as above:
 * annual compounding, yearly amounts added at the start of each year).
 *  - Optional initial deposit (can be 0) is paid at the start; the entry fee
 *    is deducted from it:  fee = initial * f0 / (100 + f0), where f0 is the
 *    initial-deposit fee (defaults to the monthly-payment fee f)
 *  - The entry fee is also deducted from EVERY monthly payment:
 *    fee = payment * f / (100 + f)
 *  - Each year 12 net monthly payments are added at the start of the year,
 *    then the balance grows by the annual return (years 1..N).
 *  - Total invested = net initial deposit + net monthly payments
 *  - Total earnings = end value - total invested
 */
export function endValueMonthly({ netInitial, netMonthly, years, ratePct }) {
  const g = 1 + ratePct / 100;
  let balance = netInitial;
  for (let y = 1; y <= years; y++) {
    balance += netMonthly * 12;
    balance *= g;
  }
  return balance;
}

export function calculateMonthly({ monthly, initial, years, feePct, initialFeePct = feePct, returns }) {
  const feePerPayment = (monthly * feePct) / (100 + feePct);
  const netMonthly = monthly - feePerPayment;
  const initialFee = (initial * initialFeePct) / (100 + initialFeePct);
  const netInitial = initial - initialFee;
  const payments = years * 12;

  const totalPaid = initial + monthly * payments;
  const totalFees = initialFee + feePerPayment * payments;
  const totalInvested = netInitial + netMonthly * payments;

  const scenarios = returns.map((ratePct) => {
    const end = endValueMonthly({ netInitial, netMonthly, years, ratePct });
    return { rate: ratePct, endValue: end, profit: end - totalInvested };
  });

  const totalMonthlyFees = feePerPayment * payments;

  return {
    feePerPayment, netMonthly, initialFee, netInitial, totalMonthlyFees,
    totalPaid, totalFees, totalInvested, scenarios,
  };
}

/** Points = fee / divisor;  amount = points * pointValue - deduction% */
export function pointsFromFee(fee, divisor) {
  return fee / divisor;
}
export function amountFromPoints(points, pointValue, deductionPct) {
  return points * pointValue * (1 - deductionPct / 100);
}

/**
 * Monthly rent (annuity payout): spreads `endValue` over `rentYears` years
 * while the remaining balance keeps earning `ratePct` per year.
 */
export function monthlyRent(endValue, ratePct, rentYears) {
  const n = rentYears * 12;
  if (n <= 0) return 0;
  const i = Math.pow(1 + ratePct / 100, 1 / 12) - 1;
  if (i === 0) return endValue / n;
  return (endValue * i) / (1 - Math.pow(1 + i, -n));
}

export const fmt = (n) =>
  new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(n) ? n : 0);
