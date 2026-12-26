/**
 * Pure mortgage maths shared by the homepage calculator and the calculator
 * tools. Rates are annual percentages (6.5 = 6.5%); results are unrounded.
 */

/** Level monthly principal-and-interest payment. */
export function monthlyPayment(loan: number, annualRate: number, months: number): number {
  if (loan <= 0 || months <= 0) return 0;
  const r = annualRate / 1200;
  if (r === 0) return loan / months;
  const f = Math.pow(1 + r, months);
  return (loan * r * f) / (f - 1);
}

/** Balance left after `paid` scheduled payments. */
export function balanceAfter(loan: number, annualRate: number, months: number, paid: number): number {
  if (paid >= months) return 0;
  const r = annualRate / 1200;
  const pmt = monthlyPayment(loan, annualRate, months);
  if (r === 0) return Math.max(0, loan - pmt * paid);
  const f = Math.pow(1 + r, paid);
  return Math.max(0, loan * f - (pmt * (f - 1)) / r);
}

// ---------- Homepage payment calculator ----------
export const TAX_RATE = 1.2; // % of price per year (estimate)
export const INSURANCE_RATE = 0.5; // % of price per year (estimate)

/** Estimated annual mortgage insurance rate (%) by loan type. */
export function mortgageInsuranceRate(loanType: string, downPercent: number): number {
  switch (loanType) {
    case "Conv":
      return downPercent < 20 ? 0.5 : 0;
    case "Jumbo":
      return downPercent < 20 ? 0.6 : 0;
    case "FHA":
      return 0.85;
    case "USDA":
      return 0.35;
    default:
      return 0; // VA has no monthly mortgage insurance
  }
}

export type LoanInput = {
  price: number;
  downPaymentPercent: number;
  interestRate: number;
  term: number; // years
  loanType: string;
};

export function estimatePayment(i: LoanInput) {
  const downPayment = (i.price * i.downPaymentPercent) / 100;
  const loanAmount = i.price - downPayment;
  const principalAndInterest = monthlyPayment(loanAmount, i.interestRate, i.term * 12);
  const pmi = (loanAmount * mortgageInsuranceRate(i.loanType, i.downPaymentPercent)) / 1200;
  const monthlyTax = (i.price * TAX_RATE) / 1200;
  const monthlyInsurance = (i.price * INSURANCE_RATE) / 1200;
  return {
    downPayment,
    loanAmount,
    principalAndInterest,
    pmi,
    monthlyTax,
    monthlyInsurance,
    totalMonthly: principalAndInterest + pmi + monthlyTax + monthlyInsurance,
  };
}

export type AmortRow = { principal: number; interest: number; balance: number };

export function amortize(loan: number, annualRate: number, months: number): AmortRow[] {
  const r = annualRate / 1200;
  const pmt = monthlyPayment(loan, annualRate, months);
  const rows: AmortRow[] = [];
  let balance = loan;
  for (let m = 1; m <= months; m++) {
    const interest = balance * r;
    const principal = m === months ? balance : Math.min(pmt - interest, balance);
    balance = Math.max(0, balance - principal);
    rows.push({ principal, interest, balance });
  }
  return rows;
}

// ---------- Extra payments ----------
export function payoffWithExtra(i: {
  loan: number; rate: number; months: number;
  extraMonthly: number; extraYearly: number; oneTime: number; oneTimeMonth: number;
}) {
  const r = i.rate / 1200;
  const pmt = monthlyPayment(i.loan, i.rate, i.months);
  let balance = i.loan;
  let interest = 0;
  let m = 0;
  while (balance > 0.005 && m < i.months) {
    m++;
    const int = balance * r;
    interest += int;
    let principal = pmt - int + i.extraMonthly;
    if (m % 12 === 0) principal += i.extraYearly;
    if (m === i.oneTimeMonth) principal += i.oneTime;
    balance -= Math.min(principal, balance);
  }
  return { payment: pmt, months: m, interest };
}

// ---------- Affordability ----------
export function affordablePrice(i: {
  income: number; debts: number; down: number; rate: number; years: number;
  taxRate: number; insRate: number; hoa: number; frontRatio: number; backRatio: number;
  pmiRate: number;
}) {
  const gross = i.income / 12;
  const maxHousing = Math.min((gross * i.frontRatio) / 100, (gross * i.backRatio) / 100 - i.debts);
  const housing = (price: number) => {
    const loan = Math.max(0, price - i.down);
    const pmi = price > 0 && i.down / price < 0.2 ? (loan * i.pmiRate) / 1200 : 0;
    const pi = monthlyPayment(loan, i.rate, i.years * 12);
    return { loan, pi, pmi, total: pi + pmi + (price * (i.taxRate + i.insRate)) / 1200 + i.hoa };
  };
  if (maxHousing <= i.hoa) return { maxHousing, price: 0, ...housing(0) };
  let lo = 0;
  let hi = 1e9;
  for (let k = 0; k < 100; k++) {
    const mid = (lo + hi) / 2;
    if (housing(mid).total <= maxHousing) lo = mid;
    else hi = mid;
  }
  return { maxHousing, price: lo, ...housing(lo) };
}

// ---------- Buy vs rent ----------
export type BuyRentInput = {
  price: number; down: number; rate: number; years: number; stay: number;
  taxRate: number; insRate: number; maintRate: number; closingRate: number;
  sellRate: number; growth: number; rent: number; rentGrowth: number; invest: number;
  pmiRate: number;
};

/** Net cost of each option after `stay` years (lower is better). */
export function buyVsRent(i: BuyRentInput, stay = i.stay) {
  const loan = i.price - i.down;
  const months = i.years * 12;
  const pmt = monthlyPayment(loan, i.rate, months);
  const upfront = i.down + (i.price * i.closingRate) / 100;
  const needsPmi = loan > i.price * 0.8;
  let paidBuying = upfront;
  let rentPaid = 0;
  let balance = loan;
  for (let m = 0; m < stay * 12; m++) {
    const y = Math.floor(m / 12);
    const value = i.price * Math.pow(1 + i.growth / 100, y);
    paidBuying += (value * (i.taxRate + i.insRate + i.maintRate)) / 1200;
    if (m < months) {
      if (needsPmi && balance > i.price * 0.8) paidBuying += (loan * i.pmiRate) / 1200;
      paidBuying += pmt;
      balance = Math.max(0, balance - (pmt - (balance * i.rate) / 1200));
    }
    rentPaid += i.rent * Math.pow(1 + i.rentGrowth / 100, y);
  }
  const saleValue = i.price * Math.pow(1 + i.growth / 100, stay);
  const equity = saleValue * (1 - i.sellRate / 100) - balance;
  const investGain = upfront * (Math.pow(1 + i.invest / 100, stay) - 1);
  return { pmt, paidBuying, equity, buyCost: paidBuying - equity, rentPaid, investGain, rentCost: rentPaid - investGain };
}

// ---------- Temporary buydown ----------
export function buydown(loan: number, noteRate: number, years: number, reductions: number[]) {
  const full = monthlyPayment(loan, noteRate, years * 12);
  const steps = reductions.map((cut) => {
    const rate = Math.max(0, noteRate - cut);
    const payment = monthlyPayment(loan, rate, years * 12);
    return { rate, payment, monthlySubsidy: full - payment };
  });
  return { full, steps, subsidy: steps.reduce((s, x) => s + x.monthlySubsidy * 12, 0) };
}
