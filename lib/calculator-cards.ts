import type React from "react";
import {
  Calculator,
  RefreshCw,
  Home,
  TrendingUp,
  BarChart,
  DollarSign,
  Layers,
  Clock,
  PieChart,
  Percent,
} from "lucide-react";

export type CalculatorCard = {
  title: string;
  description: string;
  details: string;
  icon: React.ElementType;
  href: string;
};

export const calculators: CalculatorCard[] = [
  {
    title: "Mortgage Calculator",
    // The payment calculator lives on the homepage.
    href: "/#mortgage-calculator",
    details:
      "Estimate your monthly mortgage payment using the home price, down payment, interest rate and loan term. Include estimated property taxes, homeowners insurance and mortgage insurance where applicable for a more complete picture. Adjust the inputs to explore how different financing options affect your monthly budget.",
    description: "Calculate your monthly payments",
    icon: Calculator,
  },
  {
    title: "Refinance Calculator",
    href: "/mortgage-Calculators/refinance",
    details:
      "Explore what your monthly payment could look like if you replace your existing mortgage with a new loan. Enter the proposed balance, rate and term to compare your current and potential payments. Consider closing costs and any change in the repayment period before making a decision.",
    description: "Calculate your monthly refinance payment",
    icon: RefreshCw,
  },
  {
    title: "Home Affordability",
    href: "/mortgage-Calculators/affordability",
    details:
      "Find an estimated home price range based on your income, monthly debts, down payment and anticipated housing expenses. This tool helps you establish a realistic starting budget before shopping for a home. Actual qualification depends on lender requirements and your financial profile.",
    description: "How much can you afford?",
    icon: Home,
  },
  {
    title: "Should I Refinance?",
    href: "/mortgage-Calculators/should-i-refinance",
    details:
      "Compare your current mortgage with a potential new loan to estimate monthly savings and the time needed to recover refinancing costs. This break-even period can help you evaluate whether refinancing fits your plans. Consider total interest and how long you expect to keep the loan as well.",
    description: "Break even period, new payment",
    icon: TrendingUp,
  },
  {
    title: "Buy vs Rent Calculator",
    href: "/mortgage-Calculators/buy-vs-rent",
    details:
      "Compare the estimated costs of renting and owning a home over a selected period. Consider rent, mortgage payments, maintenance, taxes and potential equity growth. Results depend on assumptions about future costs and property values.",
    description: "Compare the cost of renting vs owning",
    icon: BarChart,
  },
  {
    title: "Extra Payment",
    href: "/mortgage-Calculators/extra-payment",
    details:
      "See how making additional payments toward your mortgage principal could reduce interest costs and shorten your repayment period. Try different recurring or one-time payment amounts to compare potential savings. Check your loan terms and confirm that extra payments are applied to principal.",
    description: "Calculate savings with extra payments",
    icon: DollarSign,
  },
  {
    title: "Blended Calculator",
    href: "/mortgage-Calculators/blended-rate",
    details:
      "Calculate the combined interest rate of multiple debts by weighting each rate according to its outstanding balance. This can help you compare existing obligations with a possible consolidation loan. Remember to consider fees, repayment terms and the risks of securing debt against your home.",
    description: "Calculate blended rate of debts",
    icon: Layers,
  },
  {
    title: "Should I Buy Points?",
    href: "/mortgage-Calculators/points",
    details:
      "Explore whether paying discount points upfront to obtain a lower mortgage rate could make financial sense. Estimate the monthly savings and how long it would take to recover the upfront expense. Compare that break-even period with the time you expect to keep the mortgage.",
    description: "Break even period, new payment",
    icon: Clock,
  },
  {
    title: "Principal",
    href: "/mortgage-Calculators/principal",
    details:
      "Estimate the remaining principal balance on your mortgage after a selected number of payments. See how your balance changes over time as payments are applied to principal and interest. This can help with planning a future sale, refinance or additional principal payment.",
    description: "Balance after any # of payments",
    icon: PieChart,
  },
  {
    title: "Buydown Calculator",
    href: "/mortgage-Calculators/buydown",
    details:
      "Estimate how a temporary interest-rate buydown could reduce your initial monthly principal and interest payments. Compare the payment during each buydown period with the full payment and estimate the subsidy needed. Eligibility, funding arrangements and terms vary by loan program.",
    description: "Monthly payment, What the subsidy costs",
    icon: Percent,
  },
];

