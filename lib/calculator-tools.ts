import {
  affordablePrice, balanceAfter, buydown, buyVsRent, monthlyPayment, payoffWithExtra,
  type BuyRentInput,
} from "./mortgage-math";

export type ToolField = {
  key: string;
  label: string;
  value: number;
  unit?: string;
  min?: number;
  max?: number;
  whole?: boolean;
  optional?: boolean;
  options?: { value: number; label: string }[];
};
export type ToolResult = { label: string; value: string; rows: [string, string][]; error?: string };
export type Tool = {
  fields: ToolField[];
  note: string;
  compute: (v: Record<string, number>) => ToolResult;
};

const usd = (n: number, digits = 2) =>
  (Math.abs(n) < 0.005 ? 0 : n).toLocaleString("en-US", {
    style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits,
  });
const pct = (n: number) => `${n.toFixed(3)}%`;
const time = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr`, m && `${m} mo`].filter(Boolean).join(" ") || "0 mo";
};
const failed = (error: string): ToolResult => ({ label: "", value: "", rows: [], error });

const money = (key: string, label: string, value: number, extra: Partial<ToolField> = {}): ToolField =>
  ({ key, label, value, unit: "$", ...extra });
const rate = (key: string, label: string, value: number, extra: Partial<ToolField> = {}): ToolField =>
  ({ key, label, value, unit: "%", max: 30, ...extra });
const years = (key: string, label: string, value: number): ToolField =>
  ({ key, label, value, unit: "years", min: 1, max: 40, whole: true });

const PMI = 0.5; // % of loan per year, same estimate as the homepage calculator
const PI_NOTE = "Payments shown are principal and interest only. Taxes, insurance and mortgage insurance are not included.";

/** Shared by both refinance tools. */
function compareLoans(v: Record<string, number>) {
  const oldPmt = monthlyPayment(v.balance, v.oldRate, v.oldYears * 12);
  const newPmt = monthlyPayment(v.newLoan ?? v.balance, v.newRate, v.newYears * 12);
  return {
    oldPmt,
    newPmt,
    saving: oldPmt - newPmt,
    oldInterest: oldPmt * v.oldYears * 12 - v.balance,
    newInterest: newPmt * v.newYears * 12 - (v.newLoan ?? v.balance),
  };
}

export const tools: Record<string, Tool> = {
  refinance: {
    fields: [
      money("balance", "Current loan balance", 300000, { min: 1 }),
      rate("oldRate", "Current interest rate", 7.5),
      years("oldYears", "Years left on current loan", 27),
      money("newLoan", "New loan amount", 300000, { min: 1 }),
      rate("newRate", "New interest rate", 6.5),
      years("newYears", "New loan term", 30),
      money("costs", "Closing costs", 6000),
    ],
    note: `${PI_NOTE} Closing costs are treated as paid upfront.`,
    compute: (v) => {
      const c = compareLoans(v);
      return {
        label: "New monthly payment",
        value: usd(c.newPmt),
        rows: [
          ["Current monthly payment", usd(c.oldPmt)],
          [c.saving >= 0 ? "Monthly decrease" : "Monthly increase", usd(Math.abs(c.saving))],
          ["Interest left on current loan", usd(c.oldInterest)],
          ["Total interest on new loan", usd(c.newInterest)],
          ["New interest plus closing costs", usd(c.newInterest + v.costs)],
        ],
      };
    },
  },

  affordability: {
    fields: [
      money("income", "Yearly income before tax", 100000, { min: 1 }),
      money("debts", "Monthly debt payments", 500),
      money("down", "Down payment", 40000),
      rate("rate", "Interest rate", 6.5),
      years("years", "Loan term", 30),
      rate("taxRate", "Yearly property tax", 1.2, { max: 10, unit: "% of price" }),
      rate("insRate", "Yearly home insurance", 0.5, { max: 10, unit: "% of price" }),
      money("hoa", "Monthly HOA dues", 0, { optional: true }),
      rate("frontRatio", "Housing costs limit", 28, { min: 1, max: 60, unit: "% of income" }),
      rate("backRatio", "Total debt limit", 36, { min: 1, max: 60, unit: "% of income" }),
    ],
    note: "Mortgage insurance of 0.5% a year is included when the down payment is below 20%. Debt limits are common guidelines; actual limits vary by lender and loan program.",
    compute: (v) => {
      const r = affordablePrice({ ...(v as any), pmiRate: PMI });
      if (r.maxHousing <= v.hoa)
        return failed("With these debts and limits, no monthly budget is left for a home payment.");
      return {
        label: "Estimated home price, up to",
        value: usd(r.price, 0),
        rows: [
          ["Loan amount", usd(r.loan, 0)],
          ["Monthly housing budget", usd(r.maxHousing)],
          ["Principal and interest", usd(r.pi)],
          ["Property tax and insurance", usd((r.price * (v.taxRate + v.insRate)) / 1200)],
          ["Mortgage insurance", usd(r.pmi)],
        ],
      };
    },
  },

  "should-i-refinance": {
    fields: [
      money("balance", "Current loan balance", 300000, { min: 1 }),
      rate("oldRate", "Current interest rate", 7.5),
      years("oldYears", "Years left on current loan", 27),
      rate("newRate", "New interest rate", 6.5),
      years("newYears", "New loan term", 30),
      money("costs", "Refinancing costs", 6000),
      years("keep", "Years you expect to keep the loan", 7),
    ],
    note: `${PI_NOTE} Net savings compares payments made, refinancing costs and the balance still owed at the end of the period you entered.`,
    compute: (v) => {
      const c = compareLoans(v);
      const keep = v.keep * 12;
      const paid = (p: number, y: number) => p * Math.min(keep, y * 12);
      const net =
        paid(c.oldPmt, v.oldYears) + balanceAfter(v.balance, v.oldRate, v.oldYears * 12, keep) -
        (paid(c.newPmt, v.newYears) + balanceAfter(v.balance, v.newRate, v.newYears * 12, keep) + v.costs);
      return {
        label: "Break-even time",
        value: c.saving > 0 ? time(Math.ceil(v.costs / c.saving - 1e-9)) : "No monthly savings",
        rows: [
          ["Current monthly payment", usd(c.oldPmt)],
          ["New monthly payment", usd(c.newPmt)],
          [c.saving >= 0 ? "Monthly savings" : "Monthly increase", usd(Math.abs(c.saving))],
          [`Net ${net >= 0 ? "savings" : "cost"} after ${v.keep} yr`, usd(Math.abs(net))],
          ["Interest left on current loan", usd(c.oldInterest)],
          ["Total interest on new loan", usd(c.newInterest)],
        ],
      };
    },
  },

  "buy-vs-rent": {
    fields: [
      years("stay", "Years to compare", 7),
      money("price", "Home price", 400000, { min: 1 }),
      money("down", "Down payment", 80000),
      rate("rate", "Mortgage interest rate", 6.5),
      years("years", "Loan term", 30),
      money("rent", "Monthly rent", 2200),
      rate("rentGrowth", "Yearly rent increase", 3, { max: 20 }),
      rate("growth", "Yearly home value growth", 3, { min: -20, max: 20 }),
      rate("taxRate", "Yearly property tax", 1.2, { max: 10, unit: "% of value" }),
      rate("insRate", "Yearly home insurance", 0.5, { max: 10, unit: "% of value" }),
      rate("maintRate", "Yearly maintenance", 1, { max: 10, unit: "% of value" }),
      rate("closingRate", "Buying closing costs", 3, { max: 10, unit: "% of price" }),
      rate("sellRate", "Selling costs", 6, { max: 15, unit: "% of sale price" }),
      rate("invest", "Yearly return on savings if renting", 4, { max: 20 }),
    ],
    note: "Buying cost is everything paid, less what you would keep after selling. Renting cost is rent paid, less growth on the upfront cash you did not spend. Income tax effects are not included. Mortgage insurance of 0.5% a year is included while more than 80% of the price is owed.",
    compute: (v) => {
      if (v.down > v.price) return failed("The down payment cannot be more than the home price.");
      const input = { ...(v as any), pmiRate: PMI } as BuyRentInput;
      const r = buyVsRent(input);
      const diff = r.rentCost - r.buyCost;
      let even = 0;
      for (let y = 1; y <= 40 && !even; y++) {
        const t = buyVsRent(input, y);
        if (t.buyCost <= t.rentCost) even = y;
      }
      return {
        label: `Lower estimated cost over ${v.stay} yr`,
        value: Math.abs(diff) < 0.5 ? "About the same" : diff > 0 ? "Buying" : "Renting",
        rows: [
          ["Estimated difference", usd(Math.abs(diff), 0)],
          ["Net cost of buying", usd(r.buyCost, 0)],
          ["Net cost of renting", usd(r.rentCost, 0)],
          ["Monthly mortgage payment", usd(r.pmt)],
          ["Total paid when buying", usd(r.paidBuying, 0)],
          ["Kept after selling", usd(r.equity, 0)],
          ["Total rent paid", usd(r.rentPaid, 0)],
          ["Buying first costs less after", even ? `${even} yr` : "Not within 40 yr"],
        ],
      };
    },
  },

  "extra-payment": {
    fields: [
      money("loan", "Current loan balance", 300000, { min: 1 }),
      rate("rate", "Interest rate", 6.5),
      years("years", "Years left on loan", 30),
      money("extraMonthly", "Extra each month", 200, { optional: true }),
      money("extraYearly", "Extra once a year", 0, { optional: true }),
      money("oneTime", "One-time extra payment", 0, { optional: true }),
      { key: "oneTimeMonth", label: "One-time payment made in month", value: 1, min: 1, max: 480, whole: true },
    ],
    note: "Assumes every extra payment goes to principal and the loan has no prepayment penalty.",
    compute: (v) => {
      const i = { loan: v.loan, rate: v.rate, months: v.years * 12, extraMonthly: v.extraMonthly, extraYearly: v.extraYearly, oneTime: v.oneTime, oneTimeMonth: v.oneTimeMonth };
      const base = payoffWithExtra({ ...i, extraMonthly: 0, extraYearly: 0, oneTime: 0 });
      const fast = payoffWithExtra(i);
      return {
        label: "Interest saved",
        value: usd(base.interest - fast.interest),
        rows: [
          ["Paid off sooner by", time(base.months - fast.months)],
          ["New payoff time", time(fast.months)],
          ["Regular monthly payment", usd(base.payment)],
          ["Interest without extra payments", usd(base.interest)],
          ["Interest with extra payments", usd(fast.interest)],
        ],
      };
    },
  },

  "blended-rate": {
    fields: [1, 2, 3, 4].flatMap((n) => [
      money(`b${n}`, `Debt ${n} balance`, [250000, 40000, 10000, 0][n - 1], { optional: true }),
      rate(`r${n}`, `Debt ${n} interest rate`, [4, 9, 20, 0][n - 1], { optional: true, max: 100 }),
    ]),
    note: "Each rate is weighted by its balance. Leave a debt at 0 if you do not need it.",
    compute: (v) => {
      const debts = [1, 2, 3, 4].map((n) => ({ b: v[`b${n}`], r: v[`r${n}`] }));
      const total = debts.reduce((s, d) => s + d.b, 0);
      if (total <= 0) return failed("Enter at least one balance above 0.");
      const interest = debts.reduce((s, d) => s + (d.b * d.r) / 100, 0);
      return {
        label: "Blended interest rate",
        value: pct((interest / total) * 100),
        rows: [
          ["Total balance", usd(total)],
          ["Approximate interest per year", usd(interest)],
          ["Approximate interest per month", usd(interest / 12)],
        ],
      };
    },
  },

  points: {
    fields: [
      money("loan", "Loan amount", 300000, { min: 1 }),
      years("years", "Loan term", 30),
      rate("rate", "Rate without points", 6.75),
      { key: "points", label: "Points purchased", value: 1, min: 0, max: 10, unit: "1 point = 1% of loan" },
      rate("newRate", "Rate with points", 6.5),
      years("keep", "Years you expect to keep the loan", 7),
    ],
    note: `${PI_NOTE} The rate reduction per point varies, so use the rates quoted to you.`,
    compute: (v) => {
      const cost = (v.loan * v.points) / 100;
      const a = monthlyPayment(v.loan, v.rate, v.years * 12);
      const b = monthlyPayment(v.loan, v.newRate, v.years * 12);
      const saving = a - b;
      const net = saving * Math.min(v.keep, v.years) * 12 - cost;
      return {
        label: "Break-even time",
        value: saving > 0 ? time(Math.ceil(cost / saving - 1e-9)) : "No monthly savings",
        rows: [
          ["Cost of points", usd(cost)],
          ["Payment without points", usd(a)],
          ["Payment with points", usd(b)],
          [saving >= 0 ? "Monthly savings" : "Monthly increase", usd(Math.abs(saving))],
          [`Net payment ${net >= 0 ? "savings" : "cost"} after ${v.keep} yr`, usd(Math.abs(net))],
        ],
      };
    },
  },

  principal: {
    fields: [
      money("loan", "Original loan amount", 300000, { min: 1 }),
      rate("rate", "Interest rate", 6.5),
      years("years", "Loan term", 30),
      { key: "paid", label: "Number of monthly payments made", value: 60, min: 0, max: 480, whole: true },
    ],
    note: "Assumes every payment was made on time with no extra principal payments.",
    compute: (v) => {
      const n = v.years * 12;
      if (v.paid > n) return failed(`A ${v.years}-year loan has ${n} payments. Enter ${n} or fewer.`);
      const pmt = monthlyPayment(v.loan, v.rate, n);
      const bal = balanceAfter(v.loan, v.rate, n, v.paid);
      const at = (y: number): [string, string] => [`Balance after ${y} yr`, usd(balanceAfter(v.loan, v.rate, n, y * 12))];
      return {
        label: `Balance after ${v.paid} payment${v.paid === 1 ? "" : "s"}`,
        value: usd(bal),
        rows: [
          ["Monthly payment", usd(pmt)],
          ["Principal paid", usd(v.loan - bal)],
          ["Interest paid", usd(pmt * v.paid - (v.loan - bal))],
          ...[5, 10, 15, 20, 25].filter((y) => y < v.years && y * 12 !== v.paid).map(at),
        ],
      };
    },
  },

  buydown: {
    fields: [
      money("loan", "Loan amount", 300000, { min: 1 }),
      rate("rate", "Full (note) interest rate", 6.5),
      years("years", "Loan term", 30),
      {
        key: "type", label: "Buydown type", value: 2, max: 3,
        options: [
          { value: 3, label: "3-2-1 (three years)" },
          { value: 2, label: "2-1 (two years)" },
          { value: 1, label: "1-0 (one year)" },
        ],
      },
    ],
    note: `${PI_NOTE} The subsidy is the total of the monthly differences during the buydown.`,
    compute: (v) => {
      const cuts = Array.from({ length: v.type }, (_, k) => v.type - k);
      if (v.rate < v.type) return failed(`The note rate must be at least ${v.type}% for this buydown.`);
      if (v.years <= v.type) return failed("The loan term must be longer than the buydown period.");
      const r = buydown(v.loan, v.rate, v.years, cuts);
      return {
        label: "Estimated subsidy needed",
        value: usd(r.subsidy),
        rows: [
          ...r.steps.flatMap((s, k): [string, string][] => [
            [`Year ${k + 1} payment at ${pct(s.rate)}`, usd(s.payment)],
            [`Year ${k + 1} monthly savings`, usd(s.monthlySubsidy)],
          ]),
          [`Full payment from year ${v.type + 1}`, usd(r.full)],
        ],
      };
    },
  },
};
