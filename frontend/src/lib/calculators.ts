// CalcHub calculator registry + calculation engine.
// Every calculator is pure client-side math. No database, no records saved.

export type FieldType = "number" | "select" | "date" | "text";

export interface FieldOption {
  value: string;
  label: string;
}

export interface Field {
  id: string;
  label: string;
  type: FieldType;
  defaultValue: string | number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  placeholder?: string;
  options?: FieldOption[];
}

export interface CalcLine {
  label: string;
  value: string;
}

export interface CalcResult {
  primary: string;
  primaryLabel: string;
  lines: CalcLine[];
  table?: { headers: string[]; rows: string[][] };
  note?: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface CalculatorDef {
  slug: string;
  name: string;
  short: string;
  category: "Finance" | "Health" | "Math" | "Everyday";
  description: string;
  seoTitle: string;
  seoDescription: string;
  howTo: string[];
  faqs: Faq[];
  fields: Field[];
  compute: (v: Record<string, string | number>) => CalcResult;
}

export type Values = Record<string, string | number>;

export const num = (v: string | number | undefined, d = 0): number => {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? ""));
  return Number.isFinite(n) ? n : d;
};

export const money = (n: number): string =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const money0 = (n: number): string =>
  "$" + Math.round(n).toLocaleString("en-US");

export const fmt = (n: number, d = 2): string =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

export const pct = (n: number): string => fmt(n, 1) + "%";

/** Standard amortising monthly payment. P = principal, annualRatePct, n = months. */
export const monthlyPayment = (P: number, annualRatePct: number, n: number): number => {
  if (n <= 0) return 0;
  const i = annualRatePct / 100 / 12;
  if (i === 0) return P / n;
  return (P * i) / (1 - Math.pow(1 + i, -n));
};

/** Yearly amortisation summary rows: [year, interest, principal, balance]. */
export const yearlySchedule = (
  P: number,
  annualRatePct: number,
  months: number,
  payment: number
): string[][] => {
  const i = annualRatePct / 100 / 12;
  let balance = P;
  const rows: string[][] = [];
  const years = Math.ceil(months / 12);
  for (let y = 1; y <= years; y++) {
    let interest = 0;
    let principal = 0;
    for (let m = 0; m < 12 && (y - 1) * 12 + m < months; m++) {
      const interestM = balance * i;
      const principalM = Math.min(payment - interestM, balance);
      interest += interestM;
      principal += principalM;
      balance -= principalM;
    }
    rows.push([
      `Year ${y}`,
      money(interest),
      money(principal),
      money(Math.max(balance, 0)),
    ]);
  }
  return rows;
};

// ---------------------------------------------------------------- Finance

const mortgage: CalculatorDef = {
  slug: "mortgage-calculator",
  name: "Mortgage Calculator",
  short: "Estimate your monthly home loan payment.",
  category: "Finance",
  description:
    "Estimate your monthly mortgage payment (principal and interest) and see a year-by-year breakdown of interest, principal and remaining balance.",
  seoTitle: "Mortgage Calculator — Monthly Payment, Interest & Amortization",
  seoDescription:
    "Free mortgage calculator: estimate your monthly payment, total interest and full amortization schedule for any home price, rate and term.",
  howTo: [
    "Enter the home price and your down payment.",
    "Set the annual interest rate and loan term in years.",
    "Read your monthly principal & interest payment and the yearly breakdown below.",
  ],
  faqs: [
    {
      q: "What does the monthly payment include?",
      a: "Principal and interest only. Taxes, homeowner's insurance and PMI are not included, so treat this as the core loan payment.",
    },
    {
      q: "How is the monthly payment calculated?",
      a: "With the standard amortisation formula: payment = P × r / (1 − (1 + r)^-n), where P is the loan amount, r the monthly rate and n the number of months.",
    },
    {
      q: "What is a good mortgage rate?",
      a: "Rates move with the market and your credit score. Compare offers from several lenders and look at the APR, not just the headline rate.",
    },
  ],
  fields: [
    { id: "price", label: "Home price", type: "number", defaultValue: 300000, min: 0, step: 1000, unit: "$" },
    { id: "down", label: "Down payment", type: "number", defaultValue: 0, min: 0, step: 1000, unit: "$" },
    { id: "rate", label: "Interest rate", type: "number", defaultValue: 6.5, min: 0, max: 30, step: 0.05, unit: "%" },
    { id: "years", label: "Loan term", type: "number", defaultValue: 30, min: 1, max: 40, step: 1, unit: "years" },
  ],
  compute: (v) => {
    const price = num(v.price);
    const down = Math.min(num(v.down), price);
    const loan = Math.max(price - down, 0);
    const rate = num(v.rate);
    const years = Math.max(num(v.years, 30), 1);
    const months = years * 12;
    const payment = monthlyPayment(loan, rate, months);
    const totalPaid = payment * months;
    const totalInterest = totalPaid - loan;
    return {
      primary: money(payment),
      primaryLabel: "Monthly payment (P&I)",
      lines: [
        { label: "Loan amount", value: money(loan) },
        { label: "Total interest", value: money(totalInterest) },
        { label: "Total paid", value: money(totalPaid) },
        { label: "Number of payments", value: String(months) },
      ],
      table: {
        headers: ["Year", "Interest", "Principal", "Balance"],
        rows: yearlySchedule(loan, rate, months, payment),
      },
    };
  },
};

const compound: CalculatorDef = {
  slug: "compound-interest-calculator",
  name: "Compound Interest Calculator",
  short: "See how savings grow with compound interest.",
  category: "Finance",
  description:
    "Calculate how an investment grows with compound interest, including regular monthly contributions, with a year-by-year balance breakdown.",
  seoTitle: "Compound Interest Calculator — Growth With Monthly Contributions",
  seoDescription:
    "Free compound interest calculator: see your future balance, total contributions and interest earned, with a year-by-year breakdown.",
  howTo: [
    "Enter your starting principal and any monthly contribution.",
    "Set the annual interest rate, years, and compounding frequency.",
    "Compare the future value with what you actually contributed.",
  ],
  faqs: [
    {
      q: "What is compound interest?",
      a: "Interest earned on both your original money and the interest already earned. Over long periods it grows much faster than simple interest.",
    },
    {
      q: "Are contributions added at the end of each month?",
      a: "Yes. Monthly contributions are added at the end of each month and then start earning interest in the following periods.",
    },
    {
      q: "What return should I assume?",
      a: "Long-term stock market averages are often quoted around 7% a year after inflation, but no return is guaranteed. Try a few rates to see the range.",
    },
  ],
  fields: [
    { id: "principal", label: "Initial investment", type: "number", defaultValue: 10000, min: 0, step: 100, unit: "$" },
    { id: "monthly", label: "Monthly contribution", type: "number", defaultValue: 0, min: 0, step: 10, unit: "$" },
    { id: "rate", label: "Annual interest rate", type: "number", defaultValue: 7, min: 0, max: 30, step: 0.1, unit: "%" },
    { id: "years", label: "Years to grow", type: "number", defaultValue: 10, min: 1, max: 60, step: 1, unit: "years" },
    {
      id: "freq", label: "Compounding", type: "select", defaultValue: "12",
      options: [
        { value: "1", label: "Annually" },
        { value: "4", label: "Quarterly" },
        { value: "12", label: "Monthly" },
        { value: "365", label: "Daily" },
      ],
    },
  ],
  compute: (v) => {
    const principal = num(v.principal);
    const monthly = num(v.monthly);
    const rate = num(v.rate) / 100;
    const years = Math.max(num(v.years, 10), 1);
    const freq = Math.max(num(v.freq, 12), 1);
    let balance = principal;
    const rows: string[][] = [];
    for (let y = 1; y <= years; y++) {
      for (let p = 0; p < freq; p++) {
        balance = balance * (1 + rate / freq);
        balance += monthly * (12 / freq);
      }
      rows.push([`Year ${y}`, money(balance)]);
    }
    const totalContrib = principal + monthly * 12 * years;
    return {
      primary: money(balance),
      primaryLabel: "Future value",
      lines: [
        { label: "Total contributions", value: money(totalContrib) },
        { label: "Interest earned", value: money(balance - totalContrib) },
        { label: "Starting principal", value: money(principal) },
      ],
      table: { headers: ["Year", "Balance"], rows },
    };
  },
};

const loan: CalculatorDef = {
  slug: "loan-calculator",
  name: "Loan Calculator",
  short: "Monthly payment for any personal loan.",
  category: "Finance",
  description:
    "Calculate the monthly payment, total interest and total cost of a personal loan, with a full yearly amortisation schedule.",
  seoTitle: "Loan Calculator — Monthly Payment & Total Interest",
  seoDescription:
    "Free loan calculator: find your monthly payment, total interest and payoff schedule for any loan amount, rate and term.",
  howTo: [
    "Enter the loan amount, annual interest rate and term.",
    "Read your monthly payment and total interest.",
    "Use the yearly table to see how the balance falls over time.",
  ],
  faqs: [
    {
      q: "What is the difference between APR and interest rate?",
      a: "The interest rate is the cost of borrowing the principal. APR also includes fees, so it is usually slightly higher and better for comparing loans.",
    },
    {
      q: "Does a longer term mean lower payments?",
      a: "Yes, but you pay much more total interest. A shorter term costs more per month and far less overall.",
    },
    {
      q: "Can I pay a loan off early?",
      a: "Usually yes, but check for prepayment penalties in your loan agreement before doing so.",
    },
  ],
  fields: [
    { id: "amount", label: "Loan amount", type: "number", defaultValue: 20000, min: 0, step: 100, unit: "$" },
    { id: "rate", label: "Annual interest rate", type: "number", defaultValue: 8, min: 0, max: 40, step: 0.05, unit: "%" },
    { id: "years", label: "Loan term", type: "number", defaultValue: 5, min: 1, max: 30, step: 1, unit: "years" },
  ],
  compute: (v) => {
    const amount = num(v.amount);
    const rate = num(v.rate);
    const years = Math.max(num(v.years, 5), 1);
    const months = years * 12;
    const payment = monthlyPayment(amount, rate, months);
    return {
      primary: money(payment),
      primaryLabel: "Monthly payment",
      lines: [
        { label: "Total interest", value: money(payment * months - amount) },
        { label: "Total paid", value: money(payment * months) },
        { label: "Number of payments", value: String(months) },
      ],
      table: {
        headers: ["Year", "Interest", "Principal", "Balance"],
        rows: yearlySchedule(amount, rate, months, payment),
      },
    };
  },
};

const investment: CalculatorDef = {
  slug: "investment-calculator",
  name: "Investment Calculator",
  short: "Project the future value of your investments.",
  category: "Finance",
  description:
    "Project how your investments grow with an initial deposit, regular monthly contributions and an assumed annual return.",
  seoTitle: "Investment Calculator — Future Value With Monthly Contributions",
  seoDescription:
    "Free investment calculator: project your future balance from an initial deposit, monthly contributions and expected annual return.",
  howTo: [
    "Enter your starting balance and monthly contribution.",
    "Set your expected annual return and investment horizon.",
    "See how much of the final balance is contributions vs growth.",
  ],
  faqs: [
    {
      q: "Is the projected return guaranteed?",
      a: "No. Markets go up and down. The result is a projection based on a steady assumed return, not a promise.",
    },
    {
      q: "Why do small contributions matter so much?",
      a: "Compounding: money contributed early earns returns for decades. Starting early usually beats contributing more later.",
    },
    {
      q: "What return rate should I use?",
      a: "Many people model 6–8% for a diversified stock portfolio before inflation, or 4–5% after inflation. Try a conservative rate too.",
    },
  ],
  fields: [
    { id: "initial", label: "Initial investment", type: "number", defaultValue: 5000, min: 0, step: 100, unit: "$" },
    { id: "monthly", label: "Monthly contribution", type: "number", defaultValue: 200, min: 0, step: 10, unit: "$" },
    { id: "rate", label: "Expected annual return", type: "number", defaultValue: 8, min: 0, max: 30, step: 0.1, unit: "%" },
    { id: "years", label: "Years invested", type: "number", defaultValue: 20, min: 1, max: 60, step: 1, unit: "years" },
  ],
  compute: (v) => {
    const initial = num(v.initial);
    const monthly = num(v.monthly);
    const r = num(v.rate) / 100 / 12;
    const n = Math.max(num(v.years, 20), 1) * 12;
    const fv =
      r === 0
        ? initial + monthly * n
        : initial * Math.pow(1 + r, n) + monthly * ((Math.pow(1 + r, n) - 1) / r);
    const contributed = initial + monthly * n;
    return {
      primary: money(fv),
      primaryLabel: "Projected future value",
      lines: [
        { label: "Total contributed", value: money(contributed) },
        { label: "Investment growth", value: money(fv - contributed) },
        { label: "Monthly contribution", value: money(monthly) },
      ],
    };
  },
};

const amortization: CalculatorDef = {
  slug: "amortization-calculator",
  name: "Amortization Calculator",
  short: "Full payoff schedule for any loan.",
  category: "Finance",
  description:
    "Build a complete amortisation schedule for a loan: monthly payment, total interest, and a year-by-year table of interest, principal and balance.",
  seoTitle: "Amortization Calculator — Payment Schedule & Total Interest",
  seoDescription:
    "Free amortization calculator: monthly payment plus a full year-by-year schedule of interest, principal and remaining balance.",
  howTo: [
    "Enter the loan amount, interest rate and term.",
    "Read the monthly payment.",
    "Scroll the schedule to see when interest stops dominating the payment.",
  ],
  faqs: [
    {
      q: "What is amortisation?",
      a: "Paying a loan off in fixed instalments. Early payments are mostly interest; later payments are mostly principal.",
    },
    {
      q: "Why is the first payment mostly interest?",
      a: "Interest is charged on the full balance, which is largest at the start. As the balance falls, the interest share shrinks.",
    },
    {
      q: "How do extra payments change the schedule?",
      a: "Extra payments go straight to principal, cutting total interest and shortening the loan. This calculator shows the standard schedule without extras.",
    },
  ],
  fields: [
    { id: "amount", label: "Loan amount", type: "number", defaultValue: 100000, min: 0, step: 1000, unit: "$" },
    { id: "rate", label: "Annual interest rate", type: "number", defaultValue: 5, min: 0, max: 40, step: 0.05, unit: "%" },
    { id: "years", label: "Loan term", type: "number", defaultValue: 10, min: 1, max: 40, step: 1, unit: "years" },
  ],
  compute: (v) => {
    const amount = num(v.amount);
    const rate = num(v.rate);
    const years = Math.max(num(v.years, 10), 1);
    const months = years * 12;
    const payment = monthlyPayment(amount, rate, months);
    return {
      primary: money(payment),
      primaryLabel: "Monthly payment",
      lines: [
        { label: "Total interest", value: money(payment * months - amount) },
        { label: "Total paid", value: money(payment * months) },
        { label: "Payoff date", value: `${months} months` },
      ],
      table: {
        headers: ["Year", "Interest", "Principal", "Balance"],
        rows: yearlySchedule(amount, rate, months, payment),
      },
    };
  },
};

const autoLoan: CalculatorDef = {
  slug: "auto-loan-calculator",
  name: "Auto Loan Calculator",
  short: "Monthly car payment with down payment.",
  category: "Finance",
  description:
    "Calculate your monthly car payment from the vehicle price, down payment, trade-in value, interest rate and loan term.",
  seoTitle: "Auto Loan Calculator — Monthly Car Payment",
  seoDescription:
    "Free auto loan calculator: estimate your monthly car payment from price, down payment, trade-in, rate and term.",
  howTo: [
    "Enter the car price, down payment and trade-in value.",
    "Set the interest rate and term in years.",
    "Compare terms — a shorter loan costs more monthly but far less interest.",
  ],
  faqs: [
    {
      q: "What is a typical auto loan term?",
      a: "36 to 72 months. Longer terms lower the monthly payment but increase total interest and the risk of owing more than the car is worth.",
    },
    {
      q: "Does a bigger down payment help?",
      a: "Yes — it lowers the amount financed, the monthly payment and the total interest, and it protects you from going underwater on the loan.",
    },
    {
      q: "What credit score do I need for a good rate?",
      a: "Higher scores get lower rates. Even a 1% rate difference changes the total cost by hundreds of dollars on a typical car loan.",
    },
  ],
  fields: [
    { id: "price", label: "Car price", type: "number", defaultValue: 30000, min: 0, step: 500, unit: "$" },
    { id: "down", label: "Down payment", type: "number", defaultValue: 3000, min: 0, step: 100, unit: "$" },
    { id: "trade", label: "Trade-in value", type: "number", defaultValue: 0, min: 0, step: 100, unit: "$" },
    { id: "rate", label: "Annual interest rate", type: "number", defaultValue: 7, min: 0, max: 30, step: 0.05, unit: "%" },
    { id: "years", label: "Loan term", type: "number", defaultValue: 5, min: 1, max: 8, step: 1, unit: "years" },
  ],
  compute: (v) => {
    const financed = Math.max(num(v.price) - num(v.down) - num(v.trade), 0);
    const rate = num(v.rate);
    const months = Math.max(num(v.years, 5), 1) * 12;
    const payment = monthlyPayment(financed, rate, months);
    return {
      primary: money(payment),
      primaryLabel: "Monthly payment",
      lines: [
        { label: "Amount financed", value: money(financed) },
        { label: "Total interest", value: money(payment * months - financed) },
        { label: "Total paid", value: money(payment * months) },
      ],
    };
  },
};

const affordability: CalculatorDef = {
  slug: "mortgage-affordability-calculator",
  name: "Mortgage Affordability Calculator",
  short: "How much house can you afford?",
  category: "Finance",
  description:
    "Find out how much house you can afford using the 28/36 rule: housing costs under 28% of gross income and total debt under 36%.",
  seoTitle: "Mortgage Affordability Calculator — How Much House Can I Afford?",
  seoDescription:
    "Free affordability calculator: estimate the maximum home price you can afford from your income, debts, down payment and rate.",
  howTo: [
    "Enter your gross annual income and other monthly debts.",
    "Add your down payment, rate and term.",
    "See the maximum home price and the monthly payment it implies.",
  ],
  faqs: [
    {
      q: "What is the 28/36 rule?",
      a: "A common lender guideline: spend no more than 28% of gross income on housing and no more than 36% on all debt combined.",
    },
    {
      q: "Does this include taxes and insurance?",
      a: "No — this is principal and interest only. Taxes, insurance and HOA fees reduce the price you can afford, so leave room for them.",
    },
    {
      q: "Will a lender approve this exact amount?",
      a: "Not necessarily. Lenders also check credit score, employment history and reserves. This is a planning estimate, not a pre-approval.",
    },
  ],
  fields: [
    { id: "income", label: "Gross annual income", type: "number", defaultValue: 90000, min: 0, step: 1000, unit: "$" },
    { id: "debts", label: "Other monthly debts", type: "number", defaultValue: 300, min: 0, step: 10, unit: "$" },
    { id: "down", label: "Down payment", type: "number", defaultValue: 20000, min: 0, step: 1000, unit: "$" },
    { id: "rate", label: "Interest rate", type: "number", defaultValue: 6.5, min: 0, max: 30, step: 0.05, unit: "%" },
    { id: "years", label: "Loan term", type: "number", defaultValue: 30, min: 1, max: 40, step: 1, unit: "years" },
  ],
  compute: (v) => {
    const income = num(v.income);
    const debts = num(v.debts);
    const down = num(v.down);
    const rate = num(v.rate);
    const months = Math.max(num(v.years, 30), 1) * 12;
    const maxHousing = (income * 0.28) / 12;
    const maxTotalDebt = (income * 0.36) / 12;
    const maxPI = Math.max(Math.min(maxHousing, maxTotalDebt - debts), 0);
    const i = rate / 100 / 12;
    const loan = i === 0 ? maxPI * months : (maxPI * (1 - Math.pow(1 + i, -months))) / i;
    const price = loan + down;
    const payment = monthlyPayment(loan, rate, months);
    return {
      primary: money0(price),
      primaryLabel: "Maximum affordable home price",
      lines: [
        { label: "Maximum loan amount", value: money(loan) },
        { label: "Monthly payment at that price", value: money(payment) },
        { label: "Max housing cost (28% rule)", value: money(maxHousing) + "/mo" },
      ],
    };
  },
};

const refinance: CalculatorDef = {
  slug: "refinance-calculator",
  name: "Refinance Calculator",
  short: "Is refinancing worth it? Find your break-even.",
  category: "Finance",
  description:
    "Compare your current mortgage with a refinance: new monthly payment, monthly savings and how many months it takes to break even on closing costs.",
  seoTitle: "Refinance Calculator — Savings, New Payment & Break-Even",
  seoDescription:
    "Free refinance calculator: compare your current payment with a new loan, see monthly savings and your break-even point.",
  howTo: [
    "Enter your current balance, rate and years remaining.",
    "Enter the new rate, new term and closing costs.",
    "Check the monthly saving and break-even months before deciding.",
  ],
  faqs: [
    {
      q: "What is the break-even point?",
      a: "The number of months of savings needed to recover the closing costs. If you move or refinance again before then, refinancing loses money.",
    },
    {
      q: "When is refinancing worth it?",
      a: "Usually when the new rate is at least 0.75–1% lower and you will stay in the home past the break-even point.",
    },
    {
      q: "Does refinancing restart the clock?",
      a: "Yes — a new 30-year loan means 30 more years of payments. A shorter term avoids that, at a higher monthly payment.",
    },
  ],
  fields: [
    { id: "balance", label: "Current loan balance", type: "number", defaultValue: 250000, min: 0, step: 1000, unit: "$" },
    { id: "currentRate", label: "Current interest rate", type: "number", defaultValue: 7, min: 0, max: 30, step: 0.05, unit: "%" },
    { id: "remaining", label: "Years remaining", type: "number", defaultValue: 25, min: 1, max: 40, step: 1, unit: "years" },
    { id: "newRate", label: "New interest rate", type: "number", defaultValue: 6, min: 0, max: 30, step: 0.05, unit: "%" },
    { id: "newTerm", label: "New loan term", type: "number", defaultValue: 30, min: 1, max: 40, step: 1, unit: "years" },
    { id: "closing", label: "Closing costs", type: "number", defaultValue: 5000, min: 0, step: 100, unit: "$" },
  ],
  compute: (v) => {
    const balance = num(v.balance);
    const current = monthlyPayment(balance, num(v.currentRate), Math.max(num(v.remaining, 25), 1) * 12);
    const next = monthlyPayment(balance, num(v.newRate), Math.max(num(v.newTerm, 30), 1) * 12);
    const saving = current - next;
    const closing = num(v.closing);
    const breakEven = saving > 0 ? closing / saving : 0;
    return {
      primary: money(saving),
      primaryLabel: "Monthly saving",
      lines: [
        { label: "Current payment", value: money(current) },
        { label: "New payment", value: money(next) },
        {
          label: "Break-even",
          value: saving > 0 ? `${fmt(breakEven, 1)} months` : "No saving — refinancing does not help",
        },
        { label: "Closing costs", value: money(closing) },
      ],
      note:
        saving > 0
          ? `You recover the closing costs after about ${Math.ceil(breakEven)} months of lower payments.`
          : "The new rate does not lower your payment, so refinancing is not worth it on these numbers.",
    };
  },
};

const retirement: CalculatorDef = {
  slug: "retirement-calculator",
  name: "Retirement Calculator",
  short: "Project your nest egg at retirement.",
  category: "Finance",
  description:
    "Estimate your retirement savings at your chosen retirement age, from current savings, monthly contributions and an assumed annual return.",
  seoTitle: "Retirement Calculator — Project Your Savings at Retirement",
  seoDescription:
    "Free retirement calculator: project your nest egg from current savings, monthly contributions, return rate and retirement age.",
  howTo: [
    "Enter your current age and retirement age.",
    "Add current savings and your monthly contribution.",
    "Set an expected annual return and see the projected balance.",
  ],
  faqs: [
    {
      q: "What return should I assume for retirement?",
      a: "Many planners use 5–7% a year for a diversified portfolio. Use a lower rate for a conservative estimate.",
    },
    {
      q: "How much do I need to retire?",
      a: "A common rule of thumb is 25× your annual spending (the 4% rule). This calculator shows what you will have, not what you need.",
    },
    {
      q: "Does this include inflation?",
      a: "No. The result is in future dollars. For a real-terms view, use a return rate net of inflation, for example 4–5% instead of 7%.",
    },
  ],
  fields: [
    { id: "age", label: "Current age", type: "number", defaultValue: 30, min: 18, max: 80, step: 1, unit: "years" },
    { id: "retireAge", label: "Retirement age", type: "number", defaultValue: 65, min: 40, max: 90, step: 1, unit: "years" },
    { id: "savings", label: "Current savings", type: "number", defaultValue: 10000, min: 0, step: 1000, unit: "$" },
    { id: "monthly", label: "Monthly contribution", type: "number", defaultValue: 300, min: 0, step: 10, unit: "$" },
    { id: "rate", label: "Expected annual return", type: "number", defaultValue: 7, min: 0, max: 20, step: 0.1, unit: "%" },
  ],
  compute: (v) => {
    const years = Math.max(num(v.retireAge, 65) - num(v.age, 30), 0);
    const r = num(v.rate) / 100 / 12;
    const n = years * 12;
    const savings = num(v.savings);
    const monthly = num(v.monthly);
    const fv =
      r === 0
        ? savings + monthly * n
        : savings * Math.pow(1 + r, n) + monthly * ((Math.pow(1 + r, n) - 1) / r);
    const contributed = savings + monthly * n;
    return {
      primary: money0(fv),
      primaryLabel: `Projected balance at age ${num(v.retireAge, 65)}`,
      lines: [
        { label: "Years until retirement", value: String(years) },
        { label: "Total contributed", value: money(contributed) },
        { label: "Growth from returns", value: money(fv - contributed) },
      ],
    };
  },
};

const paycheck: CalculatorDef = {
  slug: "paycheck-calculator",
  name: "Paycheck Calculator",
  short: "Net pay after taxes, per pay period.",
  category: "Finance",
  description:
    "Estimate your take-home pay per pay period from gross salary and flat federal and state tax rates. A simplified estimate, not tax advice.",
  seoTitle: "Paycheck Calculator — Take-Home Pay After Taxes",
  seoDescription:
    "Free paycheck calculator: estimate your net pay per pay period from gross salary, pay frequency and tax rates.",
  howTo: [
    "Enter your gross annual salary and how often you are paid.",
    "Set your federal and state tax rates.",
    "See your net pay per period and per year.",
  ],
  faqs: [
    {
      q: "Why is this only an estimate?",
      a: "Real US tax is progressive with brackets, deductions and credits, and varies by state. This calculator applies flat rates for a quick estimate.",
    },
    {
      q: "What about Social Security and Medicare?",
      a: "Add them to the tax rates if you want a fuller picture — roughly 7.65% combined for most employees.",
    },
    {
      q: "Does it include 401(k) contributions?",
      a: "No. Pre-tax retirement contributions lower your taxable income; add them separately if you contribute.",
    },
  ],
  fields: [
    { id: "salary", label: "Gross annual salary", type: "number", defaultValue: 60000, min: 0, step: 1000, unit: "$" },
    {
      id: "freq", label: "Pay frequency", type: "select", defaultValue: "12",
      options: [
        { value: "52", label: "Weekly" },
        { value: "26", label: "Biweekly" },
        { value: "24", label: "Semi-monthly" },
        { value: "12", label: "Monthly" },
      ],
    },
    { id: "federal", label: "Federal tax rate", type: "number", defaultValue: 10, min: 0, max: 40, step: 0.5, unit: "%" },
    { id: "state", label: "State tax rate", type: "number", defaultValue: 5, min: 0, max: 15, step: 0.5, unit: "%" },
  ],
  compute: (v) => {
    const salary = num(v.salary);
    const freq = Math.max(num(v.freq, 12), 1);
    const taxRate = (num(v.federal) + num(v.state)) / 100;
    const gross = salary / freq;
    const tax = gross * taxRate;
    const net = gross - tax;
    return {
      primary: money(net),
      primaryLabel: "Net pay per period",
      lines: [
        { label: "Gross pay per period", value: money(gross) },
        { label: "Taxes per period", value: money(tax) },
        { label: "Net pay per year", value: money(net * freq) },
        { label: "Effective tax rate", value: pct(taxRate * 100) },
      ],
      note: "Simplified flat-rate estimate. Real tax is progressive and varies by state, deductions and credits.",
    };
  },
};

export const financeCalculators: CalculatorDef[] = [
  mortgage,
  compound,
  loan,
  investment,
  amortization,
  autoLoan,
  affordability,
  refinance,
  retirement,
  paycheck,
];

// ---------------------------------------------------------------- Health

const bmi: CalculatorDef = {
  slug: "bmi-calculator",
  name: "BMI Calculator",
  short: "Body mass index with WHO weight bands.",
  category: "Health",
  description:
    "Calculate your body mass index (BMI) from weight and height and see which WHO weight category you fall into.",
  seoTitle: "BMI Calculator — Body Mass Index & Weight Category",
  seoDescription:
    "Free BMI calculator: enter weight and height to get your body mass index and WHO weight category instantly.",
  howTo: [
    "Enter your weight in kilograms and height in centimetres.",
    "Read your BMI and weight category.",
    "See the healthy weight range for your height.",
  ],
  faqs: [
    {
      q: "What is a healthy BMI?",
      a: "The WHO defines 18.5–24.9 as healthy, under 18.5 as underweight, 25–29.9 as overweight, and 30 or above as obese.",
    },
    {
      q: "Is BMI accurate for everyone?",
      a: "BMI is a screening tool. It does not distinguish muscle from fat, so very muscular people and some older adults may get misleading results.",
    },
    {
      q: "How is BMI calculated?",
      a: "BMI = weight in kilograms divided by height in metres squared (kg/m²).",
    },
  ],
  fields: [
    { id: "weight", label: "Weight", type: "number", defaultValue: 70, min: 1, max: 400, step: 0.1, unit: "kg" },
    { id: "height", label: "Height", type: "number", defaultValue: 175, min: 50, max: 250, step: 0.5, unit: "cm" },
  ],
  compute: (v) => {
    const weight = num(v.weight);
    const h = num(v.height) / 100;
    const value = h > 0 ? weight / (h * h) : 0;
    const band =
      value < 18.5 ? "Underweight" : value < 25 ? "Healthy weight" : value < 30 ? "Overweight" : "Obese";
    const low = 18.5 * h * h;
    const high = 24.9 * h * h;
    return {
      primary: fmt(value, 1),
      primaryLabel: "Your BMI — " + band,
      lines: [
        { label: "Category", value: band },
        { label: "Healthy weight for your height", value: `${fmt(low, 1)} – ${fmt(high, 1)} kg` },
        { label: "Healthy BMI range", value: "18.5 – 24.9" },
      ],
    };
  },
};

const calorie: CalculatorDef = {
  slug: "calorie-calculator",
  name: "Calorie Calculator",
  short: "Daily calories (TDEE) via Mifflin-St Jeor.",
  category: "Health",
  description:
    "Estimate your daily calorie needs (TDEE) from age, sex, weight, height and activity level, using the Mifflin-St Jeor equation.",
  seoTitle: "Calorie Calculator — Daily Calorie Needs (TDEE)",
  seoDescription:
    "Free calorie calculator: estimate your maintenance calories, plus targets for weight loss and muscle gain, with the Mifflin-St Jeor formula.",
  howTo: [
    "Enter your age, sex, weight and height.",
    "Pick your activity level honestly.",
    "Use the maintenance figure as your baseline, then adjust for your goal.",
  ],
  faqs: [
    {
      q: "What is TDEE?",
      a: "Total Daily Energy Expenditure — the calories you burn in a day including basal metabolism and activity. Eat this much to maintain weight.",
    },
    {
      q: "What is the Mifflin-St Jeor equation?",
      a: "The most widely used BMR formula: men 10×weight + 6.25×height − 5×age + 5; women the same minus 161. It is then multiplied by an activity factor.",
    },
    {
      q: "How many calories to lose weight?",
      a: "A common starting point is maintenance minus 300–500 calories a day, which targets roughly 0.5–1 lb of fat loss per week.",
    },
  ],
  fields: [
    {
      id: "sex", label: "Sex", type: "select", defaultValue: "male",
      options: [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
      ],
    },
    { id: "age", label: "Age", type: "number", defaultValue: 30, min: 10, max: 100, step: 1, unit: "years" },
    { id: "weight", label: "Weight", type: "number", defaultValue: 80, min: 20, max: 300, step: 0.5, unit: "kg" },
    { id: "height", label: "Height", type: "number", defaultValue: 180, min: 100, max: 230, step: 0.5, unit: "cm" },
    {
      id: "activity", label: "Activity level", type: "select", defaultValue: "1.55",
      options: [
        { value: "1.2", label: "Sedentary (little or no exercise)" },
        { value: "1.375", label: "Lightly active (1–3 days/week)" },
        { value: "1.55", label: "Moderately active (3–5 days/week)" },
        { value: "1.725", label: "Very active (6–7 days/week)" },
        { value: "1.9", label: "Extremely active (physical job + training)" },
      ],
    },
  ],
  compute: (v) => {
    const w = num(v.weight);
    const h = num(v.height);
    const age = num(v.age);
    const bmr =
      v.sex === "female"
        ? 10 * w + 6.25 * h - 5 * age - 161
        : 10 * w + 6.25 * h - 5 * age + 5;
    const tdee = bmr * num(v.activity, 1.55);
    return {
      primary: fmt(tdee, 0) + " kcal",
      primaryLabel: "Maintenance calories per day",
      lines: [
        { label: "BMR (at rest)", value: fmt(bmr, 0) + " kcal/day" },
        { label: "Mild weight loss (−250 kcal)", value: fmt(tdee - 250, 0) + " kcal/day" },
        { label: "Weight loss (−500 kcal)", value: fmt(tdee - 500, 0) + " kcal/day" },
        { label: "Muscle gain (+300 kcal)", value: fmt(tdee + 300, 0) + " kcal/day" },
      ],
    };
  },
};

const bodyFat: CalculatorDef = {
  slug: "body-fat-calculator",
  name: "Body Fat Calculator",
  short: "US Navy method from tape measurements.",
  category: "Health",
  description:
    "Estimate your body fat percentage with the US Navy method, using waist, neck and height measurements (plus hip for women).",
  seoTitle: "Body Fat Calculator — US Navy Method",
  seoDescription:
    "Free body fat calculator: estimate body fat percentage from waist, neck and height with the US Navy formula.",
  howTo: [
    "Measure your waist at the navel and your neck below the Adam's apple.",
    "Women also measure the hip at its widest point.",
    "Enter your height and read the estimate.",
  ],
  faqs: [
    {
      q: "How accurate is the US Navy method?",
      a: "Typically within 3–4% of DEXA scans for most people. It is an estimate, not a medical measurement.",
    },
    {
      q: "What is a healthy body fat percentage?",
      a: "Roughly 10–20% for men and 18–28% for women is commonly cited as a healthy fitness range; athletes are lower.",
    },
    {
      q: "Do I need a special tape?",
      a: "A flexible cloth measuring tape works best. Measure on bare skin, relaxed, without pulling the tape tight.",
    },
  ],
  fields: [
    {
      id: "sex", label: "Sex", type: "select", defaultValue: "male",
      options: [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
      ],
    },
    { id: "waist", label: "Waist", type: "number", defaultValue: 90, min: 30, max: 200, step: 0.5, unit: "cm" },
    { id: "neck", label: "Neck", type: "number", defaultValue: 40, min: 20, max: 80, step: 0.5, unit: "cm" },
    { id: "height", label: "Height", type: "number", defaultValue: 180, min: 100, max: 230, step: 0.5, unit: "cm" },
    { id: "hip", label: "Hip (women only)", type: "number", defaultValue: 95, min: 30, max: 200, step: 0.5, unit: "cm" },
  ],
  compute: (v) => {
    // US Navy constants expect inches; inputs are centimetres.
    const waist = num(v.waist) / 2.54;
    const neck = num(v.neck) / 2.54;
    const h = num(v.height) / 2.54;
    let bf: number;
    if (v.sex === "female") {
      const hip = num(v.hip) / 2.54;
      bf = 163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(h) - 78.387;
    } else {
      bf = 86.01 * Math.log10(waist - neck) - 70.041 * Math.log10(h) + 36.76;
    }
    bf = Math.max(0, Math.min(70, bf));
    const band =
      v.sex === "female"
        ? bf < 21 ? "Athletic" : bf < 25 ? "Fit" : bf < 32 ? "Average" : "Above average"
        : bf < 14 ? "Athletic" : bf < 18 ? "Fit" : bf < 25 ? "Average" : "Above average";
    return {
      primary: fmt(bf, 1) + "%",
      primaryLabel: "Estimated body fat — " + band,
      lines: [
        { label: "Category", value: band },
        { label: "Fat mass", value: "See lean mass below" },
        { label: "Method", value: "US Navy formula" },
      ],
      note: "Estimate only — within roughly ±3–4% of a DEXA scan for most people.",
    };
  },
};

const idealWeight: CalculatorDef = {
  slug: "ideal-weight-calculator",
  name: "Ideal Weight Calculator",
  short: "Devine formula + healthy BMI range.",
  category: "Health",
  description:
    "Find your ideal body weight from your height using the Devine formula, plus the healthy weight range from BMI.",
  seoTitle: "Ideal Weight Calculator — Devine Formula & Healthy Range",
  seoDescription:
    "Free ideal weight calculator: get your ideal weight by the Devine formula and the healthy BMI range for your height.",
  howTo: [
    "Enter your height and sex.",
    "Read your Devine ideal weight.",
    "Compare it with the healthy BMI range for your height.",
  ],
  faqs: [
    {
      q: "What is the Devine formula?",
      a: "Men: 50 kg + 2.3 kg per inch over 5 feet. Women: 45.5 kg + 2.3 kg per inch over 5 feet. It was designed for drug dosing, not as a beauty standard.",
    },
    {
      q: "Is ideal weight the same as healthy weight?",
      a: "Not exactly. The BMI healthy range (18.5–24.9) is a better guide to health; the Devine number is a single point inside that range.",
    },
    {
      q: "Does frame size matter?",
      a: "Yes — larger frames naturally weigh more. Treat the result as a guide, not a target you must hit exactly.",
    },
  ],
  fields: [
    {
      id: "sex", label: "Sex", type: "select", defaultValue: "male",
      options: [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
      ],
    },
    { id: "height", label: "Height", type: "number", defaultValue: 180, min: 120, max: 230, step: 0.5, unit: "cm" },
  ],
  compute: (v) => {
    const h = num(v.height);
    const inches = h / 2.54;
    const over = Math.max(inches - 60, 0);
    const ideal = (v.sex === "female" ? 45.5 : 50) + 2.3 * over;
    const hm = h / 100;
    const low = 18.5 * hm * hm;
    const high = 24.9 * hm * hm;
    return {
      primary: fmt(ideal, 1) + " kg",
      primaryLabel: "Ideal weight (Devine)",
      lines: [
        { label: "Healthy BMI range", value: `${fmt(low, 1)} – ${fmt(high, 1)} kg` },
        { label: "Your height", value: `${fmt(h, 0)} cm (${fmt(inches, 1)} in)` },
      ],
    };
  },
};

// ---------------------------------------------------------------- Math

const percentage: CalculatorDef = {
  slug: "percentage-calculator",
  name: "Percentage Calculator",
  short: "Percent of, increase and decrease.",
  category: "Math",
  description:
    "Calculate percentages instantly: what is X% of a number, a number increased or decreased by a percentage, and percentage change.",
  seoTitle: "Percentage Calculator — Percent Of, Increase & Decrease",
  seoDescription:
    "Free percentage calculator: find X% of a number, increase or decrease by a percentage, and percentage change between two values.",
  howTo: [
    "Enter a number and a percentage.",
    "Read the percentage of the number, plus the increased and decreased values.",
    "Use the change section to compare two numbers.",
  ],
  faqs: [
    {
      q: "How do I calculate X% of a number?",
      a: "Multiply the number by X and divide by 100. For example, 15% of 200 = 200 × 15 ÷ 100 = 30.",
    },
    {
      q: "How do I increase a number by a percentage?",
      a: "Multiply by (1 + percentage/100). Increasing 200 by 15% gives 200 × 1.15 = 230.",
    },
    {
      q: "What is percentage change?",
      a: "Change divided by the original value, times 100. From 200 to 230 is (30 ÷ 200) × 100 = 15% increase.",
    },
  ],
  fields: [
    { id: "value", label: "Number", type: "number", defaultValue: 200, step: 0.1 },
    { id: "percent", label: "Percentage", type: "number", defaultValue: 15, step: 0.1, unit: "%" },
    { id: "compare", label: "Compare with (optional)", type: "number", defaultValue: 230, step: 0.1 },
  ],
  compute: (v) => {
    const value = num(v.value);
    const p = num(v.percent);
    const compare = num(v.compare);
    const change = value !== 0 ? ((compare - value) / Math.abs(value)) * 100 : 0;
    return {
      primary: fmt((value * p) / 100, 2),
      primaryLabel: `${fmt(p, 1)}% of ${fmt(value, 2)}`,
      lines: [
        { label: `Increased by ${fmt(p, 1)}%`, value: fmt(value * (1 + p / 100), 2) },
        { label: `Decreased by ${fmt(p, 1)}%`, value: fmt(value * (1 - p / 100), 2) },
        {
          label: `Change from ${fmt(value, 2)} to ${fmt(compare, 2)}`,
          value: `${change >= 0 ? "+" : ""}${fmt(change, 2)}%`,
        },
      ],
    };
  },
};

const area: CalculatorDef = {
  slug: "area-calculator",
  name: "Area Calculator",
  short: "Area of rectangles, circles, triangles and more.",
  category: "Math",
  description:
    "Calculate the area of rectangles, squares, circles, triangles and trapezoids from simple measurements.",
  seoTitle: "Area Calculator — Rectangle, Circle, Triangle & More",
  seoDescription:
    "Free area calculator: find the area of rectangles, squares, circles, triangles and trapezoids in square units.",
  howTo: [
    "Pick a shape.",
    "Enter its dimensions.",
    "Read the area in square units.",
  ],
  faqs: [
    {
      q: "What is the area of a circle?",
      a: "π × radius². A circle with radius 5 has an area of about 78.54 square units.",
    },
    {
      q: "What is the area of a triangle?",
      a: "½ × base × height. A triangle with base 10 and height 6 has an area of 30.",
    },
    {
      q: "What units does this use?",
      a: "Whatever unit you enter — centimetres give square centimetres, metres give square metres, and so on.",
    },
  ],
  fields: [
    {
      id: "shape", label: "Shape", type: "select", defaultValue: "rectangle",
      options: [
        { value: "rectangle", label: "Rectangle" },
        { value: "square", label: "Square" },
        { value: "circle", label: "Circle" },
        { value: "triangle", label: "Triangle" },
        { value: "trapezoid", label: "Trapezoid" },
      ],
    },
    { id: "a", label: "Length / radius / base", type: "number", defaultValue: 10, min: 0, step: 0.1 },
    { id: "b", label: "Width / height / second base", type: "number", defaultValue: 5, min: 0, step: 0.1 },
  ],
  compute: (v) => {
    const a = num(v.a);
    const b = num(v.b);
    let area = 0;
    let formula = "";
    switch (v.shape) {
      case "square": area = a * a; formula = "side²"; break;
      case "circle": area = Math.PI * a * a; formula = "π × radius²"; break;
      case "triangle": area = 0.5 * a * b; formula = "½ × base × height"; break;
      case "trapezoid": area = 0.5 * (a + b) * b; formula = "½ × (base₁ + base₂) × height — uses second value for both"; break;
      default: area = a * b; formula = "length × width";
    }
    return {
      primary: fmt(area, 2),
      primaryLabel: "Area (square units)",
      lines: [
        { label: "Formula", value: formula },
        { label: "Shape", value: String(v.shape) },
      ],
    };
  },
};

const volume: CalculatorDef = {
  slug: "volume-calculator",
  name: "Volume Calculator",
  short: "Volume of boxes, cylinders, spheres and cones.",
  category: "Math",
  description:
    "Calculate the volume of boxes, cylinders, spheres and cones from simple dimensions.",
  seoTitle: "Volume Calculator — Box, Cylinder, Sphere & Cone",
  seoDescription:
    "Free volume calculator: find the volume of boxes, cylinders, spheres and cones in cubic units.",
  howTo: [
    "Pick a shape.",
    "Enter its dimensions.",
    "Read the volume in cubic units.",
  ],
  faqs: [
    {
      q: "What is the volume of a cylinder?",
      a: "π × radius² × height. A cylinder with radius 3 and height 10 has a volume of about 282.74 cubic units.",
    },
    {
      q: "What is the volume of a sphere?",
      a: "⁴⁄₃ × π × radius³. A sphere with radius 5 has a volume of about 523.6 cubic units.",
    },
    {
      q: "How do I convert cubic units to litres?",
      a: "1 cubic metre = 1,000 litres. 1 cubic centimetre = 1 millilitre.",
    },
  ],
  fields: [
    {
      id: "shape", label: "Shape", type: "select", defaultValue: "box",
      options: [
        { value: "box", label: "Box / rectangular prism" },
        { value: "cylinder", label: "Cylinder" },
        { value: "sphere", label: "Sphere" },
        { value: "cone", label: "Cone" },
      ],
    },
    { id: "a", label: "Length / radius", type: "number", defaultValue: 10, min: 0, step: 0.1 },
    { id: "b", label: "Width / height", type: "number", defaultValue: 5, min: 0, step: 0.1 },
    { id: "c", label: "Height / depth", type: "number", defaultValue: 4, min: 0, step: 0.1 },
  ],
  compute: (v) => {
    const a = num(v.a);
    const b = num(v.b);
    const c = num(v.c);
    let volume = 0;
    let formula = "";
    switch (v.shape) {
      case "cylinder": volume = Math.PI * a * a * b; formula = "π × radius² × height"; break;
      case "sphere": volume = (4 / 3) * Math.PI * Math.pow(a, 3); formula = "⁴⁄₃ × π × radius³"; break;
      case "cone": volume = (1 / 3) * Math.PI * a * a * b; formula = "⅓ × π × radius² × height"; break;
      default: volume = a * b * c; formula = "length × width × height";
    }
    return {
      primary: fmt(volume, 2),
      primaryLabel: "Volume (cubic units)",
      lines: [
        { label: "Formula", value: formula },
        { label: "In litres (if units are cm)", value: fmt(volume / 1000, 2) + " L" },
      ],
    };
  },
};

const ratio: CalculatorDef = {
  slug: "ratio-calculator",
  name: "Ratio Calculator",
  short: "Simplify ratios and scale them up or down.",
  category: "Math",
  description:
    "Simplify a ratio to its lowest terms, scale it to a new total, and convert it to a percentage split.",
  seoTitle: "Ratio Calculator — Simplify, Scale & Split",
  seoDescription:
    "Free ratio calculator: simplify any ratio, scale it to a new amount, and see the percentage split.",
  howTo: [
    "Enter the two parts of the ratio.",
    "Read the simplified ratio and percentage split.",
    "Optionally enter a new total to scale both parts.",
  ],
  faqs: [
    {
      q: "How do you simplify a ratio?",
      a: "Divide both parts by their greatest common divisor. 12:18 simplifies to 2:3 because both divide by 6.",
    },
    {
      q: "How do I split an amount by a ratio?",
      a: "Divide the amount by the sum of the parts, then multiply by each part. For 2:3 and 100, the parts are 40 and 60.",
    },
    {
      q: "Can a ratio have decimals?",
      a: "Yes — multiply both sides by 10, 100 or 1,000 to remove decimals, then simplify as usual.",
    },
  ],
  fields: [
    { id: "a", label: "First part", type: "number", defaultValue: 12, min: 0, step: 0.1 },
    { id: "b", label: "Second part", type: "number", defaultValue: 18, min: 0, step: 0.1 },
    { id: "total", label: "Split this total (optional)", type: "number", defaultValue: 100, min: 0, step: 0.1 },
  ],
  compute: (v) => {
    const a = num(v.a);
    const b = num(v.b);
    const total = num(v.total);
    const gcd = (x: number, y: number): number => {
      const ix = Math.round(Math.abs(x) * 100);
      const iy = Math.round(Math.abs(y) * 100);
      let p = ix, q = iy;
      while (q !== 0) { const t = p % q; p = q; q = t; }
      return p / 100 || 1;
    };
    const g = gcd(a, b);
    const sa = a / g;
    const sb = b / g;
    const sum = a + b;
    const shareA = sum > 0 ? (total * a) / sum : 0;
    const shareB = sum > 0 ? (total * b) / sum : 0;
    return {
      primary: `${fmt(sa, 2)} : ${fmt(sb, 2)}`,
      primaryLabel: "Simplified ratio",
      lines: [
        { label: "Original ratio", value: `${fmt(a, 2)} : ${fmt(b, 2)}` },
        { label: "Percentage split", value: sum > 0 ? `${fmt((a / sum) * 100, 1)}% / ${fmt((b / sum) * 100, 1)}%` : "—" },
        { label: `Split of ${fmt(total, 2)}`, value: `${fmt(shareA, 2)} and ${fmt(shareB, 2)}` },
      ],
    };
  },
};

const scientific: CalculatorDef = {
  slug: "scientific-calculator",
  name: "Scientific Calculator",
  short: "Evaluate expressions with powers, roots and more.",
  category: "Math",
  description:
    "A free scientific calculator: type any expression with +, −, ×, ÷, powers, parentheses and percentages and get the answer instantly.",
  seoTitle: "Scientific Calculator — Free Online Calculator",
  seoDescription:
    "Free scientific calculator online: evaluate expressions with powers, roots, percentages and parentheses instantly in your browser.",
  howTo: [
    "Type an expression, for example (12 + 8) * 3 ^ 2.",
    "Use ^ for powers, % for percent, and parentheses to group.",
    "The answer updates as you type.",
  ],
  faqs: [
    {
      q: "What can I type in the expression?",
      a: "Numbers, +, −, *, /, parentheses, ^ for powers and % for percent. For example: 2^10, (5+3)*4, 200*15%.",
    },
    {
      q: "Does it follow the order of operations?",
      a: "Yes — parentheses first, then powers, then multiplication and division, then addition and subtraction.",
    },
    {
      q: "Is my calculation sent anywhere?",
      a: "No. Everything is computed in your browser and nothing is saved or sent to a server.",
    },
  ],
  fields: [
    { id: "expr", label: "Expression", type: "text", defaultValue: "(12 + 8) * 3 ^ 2", placeholder: "e.g. (12 + 8) * 3 ^ 2" },
  ],
  compute: (v) => {
    const raw = String(v.expr ?? "").trim();
    if (!raw) return { primary: "—", primaryLabel: "Result", lines: [] };
    if (!/^[0-9+\-*/().%\s^]+$/.test(raw)) {
      return {
        primary: "Invalid",
        primaryLabel: "Result",
        lines: [{ label: "Allowed", value: "Numbers, + − * / ( ) ^ %" }],
        note: "Only numbers and basic operators are allowed.",
      };
    }
    try {
      const js = raw.replace(/\^/g, "**").replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
      const value = Function(`"use strict"; return (${js});`)() as number;
      if (typeof value !== "number" || !Number.isFinite(value)) throw new Error("bad");
      return {
        primary: fmt(value, 4),
        primaryLabel: "Result",
        lines: [{ label: "Expression", value: raw }],
      };
    } catch {
      return {
        primary: "Error",
        primaryLabel: "Result",
        lines: [{ label: "Expression", value: raw }],
        note: "Check the expression — for example, make sure parentheses match.",
      };
    }
  },
};

// ---------------------------------------------------------------- Everyday

const tip: CalculatorDef = {
  slug: "tip-calculator",
  name: "Tip Calculator",
  short: "Tip, total and split per person.",
  category: "Everyday",
  description:
    "Calculate the tip, total bill and how much each person pays when splitting a restaurant bill.",
  seoTitle: "Tip Calculator — Tip, Total & Split Per Person",
  seoDescription:
    "Free tip calculator: find the tip amount, total bill and cost per person for any bill and tip percentage.",
  howTo: [
    "Enter the bill amount and tip percentage.",
    "Set how many people are splitting the bill.",
    "Read the tip, total and each person's share.",
  ],
  faqs: [
    {
      q: "How much should I tip?",
      a: "15–20% is standard in the US for good service, 10% for average service, and 20%+ for excellent service.",
    },
    {
      q: "Do I tip on the total including tax?",
      a: "Custom varies. Most people tip on the pre-tax subtotal; tipping on the total is also common and simpler.",
    },
    {
      q: "How do I split a bill evenly?",
      a: "Divide the total including tip by the number of people. This calculator does that for you.",
    },
  ],
  fields: [
    { id: "bill", label: "Bill amount", type: "number", defaultValue: 50, min: 0, step: 0.5, unit: "$" },
    { id: "percent", label: "Tip percentage", type: "number", defaultValue: 18, min: 0, max: 100, step: 1, unit: "%" },
    { id: "people", label: "Number of people", type: "number", defaultValue: 2, min: 1, max: 50, step: 1 },
  ],
  compute: (v) => {
    const bill = num(v.bill);
    const tipAmount = (bill * num(v.percent)) / 100;
    const total = bill + tipAmount;
    const people = Math.max(num(v.people, 1), 1);
    return {
      primary: money(tipAmount),
      primaryLabel: "Tip amount",
      lines: [
        { label: "Total bill", value: money(total) },
        { label: "Per person (total)", value: money(total / people) },
        { label: "Tip per person", value: money(tipAmount / people) },
      ],
    };
  },
};

const age: CalculatorDef = {
  slug: "age-calculator",
  name: "Age Calculator",
  short: "Exact age in years, months and days.",
  category: "Everyday",
  description:
    "Calculate your exact age in years, months and days from your date of birth, plus total days, weeks and hours lived.",
  seoTitle: "Age Calculator — Exact Age in Years, Months & Days",
  seoDescription:
    "Free age calculator: find your exact age in years, months and days, and total days lived, from your date of birth.",
  howTo: [
    "Enter your date of birth.",
    "Optionally change the date to calculate age at.",
    "Read your exact age and total time lived.",
  ],
  faqs: [
    {
      q: "How is exact age calculated?",
      a: "By comparing the calendar dates: full years first, then remaining months, then days, borrowing days from the previous month when needed.",
    },
    {
      q: "Does it account for leap years?",
      a: "Yes — the day count uses real calendar dates, so leap years are handled automatically.",
    },
    {
      q: "Can I calculate age at a future date?",
      a: "Yes. Change the 'age at' date to any date after your birth date.",
    },
  ],
  fields: [
    { id: "birth", label: "Date of birth", type: "date", defaultValue: "1995-06-15" },
    { id: "asOf", label: "Age at this date", type: "date", defaultValue: "2026-12-05" },
  ],
  compute: (v) => {
    const birth = new Date(String(v.birth));
    const asOf = new Date(String(v.asOf));
    if (Number.isNaN(birth.getTime()) || Number.isNaN(asOf.getTime()) || asOf < birth) {
      return {
        primary: "—",
        primaryLabel: "Your age",
        lines: [],
        note: "Enter a valid birth date that is before the 'age at' date.",
      };
    }
    let years = asOf.getFullYear() - birth.getFullYear();
    let months = asOf.getMonth() - birth.getMonth();
    let days = asOf.getDate() - birth.getDate();
    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(asOf.getFullYear(), asOf.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    const totalDays = Math.floor((asOf.getTime() - birth.getTime()) / 86400000);
    return {
      primary: `${years} years, ${months} months, ${days} days`,
      primaryLabel: "Your age",
      lines: [
        { label: "Total days lived", value: totalDays.toLocaleString("en-US") },
        { label: "Total weeks lived", value: Math.floor(totalDays / 7).toLocaleString("en-US") },
        { label: "Total hours lived", value: (totalDays * 24).toLocaleString("en-US") },
      ],
    };
  },
};

const gpa: CalculatorDef = {
  slug: "gpa-calculator",
  name: "GPA Calculator",
  short: "Weighted GPA from course grades and credits.",
  category: "Everyday",
  description:
    "Calculate your GPA from up to four courses: enter each grade and credit hours and get your weighted grade point average.",
  seoTitle: "GPA Calculator — Weighted GPA From Grades & Credits",
  seoDescription:
    "Free GPA calculator: enter grades and credit hours for up to four courses to get your weighted GPA on a 4.0 scale.",
  howTo: [
    "Pick each course grade and its credit hours.",
    "Leave unused courses at 0 credits.",
    "Read your weighted GPA on the 4.0 scale.",
  ],
  faqs: [
    {
      q: "How is GPA calculated?",
      a: "Each grade is worth points (A = 4.0, B = 3.0, and so on). Multiply points by credits, add them up, and divide by total credits.",
    },
    {
      q: "What is a good GPA?",
      a: "On a 4.0 scale, 3.5+ is generally strong, 3.0 is a B average, and 2.0 is the usual minimum to stay in good standing.",
    },
    {
      q: "Does this use weighted or unweighted GPA?",
      a: "Unweighted on a 4.0 scale. AP and honours courses sometimes add extra points — check your school's policy.",
    },
  ],
  fields: [
    {
      id: "g1", label: "Course 1 grade", type: "select", defaultValue: "4",
      options: [
        { value: "4", label: "A (4.0)" }, { value: "3.7", label: "A− (3.7)" },
        { value: "3.3", label: "B+ (3.3)" }, { value: "3", label: "B (3.0)" },
        { value: "2.7", label: "B− (2.7)" }, { value: "2.3", label: "C+ (2.3)" },
        { value: "2", label: "C (2.0)" }, { value: "1", label: "D (1.0)" }, { value: "0", label: "F (0.0)" },
      ],
    },
    { id: "c1", label: "Course 1 credits", type: "number", defaultValue: 3, min: 0, max: 12, step: 1 },
    {
      id: "g2", label: "Course 2 grade", type: "select", defaultValue: "3.3",
      options: [
        { value: "4", label: "A (4.0)" }, { value: "3.7", label: "A− (3.7)" },
        { value: "3.3", label: "B+ (3.3)" }, { value: "3", label: "B (3.0)" },
        { value: "2.7", label: "B− (2.7)" }, { value: "2.3", label: "C+ (2.3)" },
        { value: "2", label: "C (2.0)" }, { value: "1", label: "D (1.0)" }, { value: "0", label: "F (0.0)" },
      ],
    },
    { id: "c2", label: "Course 2 credits", type: "number", defaultValue: 3, min: 0, max: 12, step: 1 },
    {
      id: "g3", label: "Course 3 grade", type: "select", defaultValue: "4",
      options: [
        { value: "4", label: "A (4.0)" }, { value: "3.7", label: "A− (3.7)" },
        { value: "3.3", label: "B+ (3.3)" }, { value: "3", label: "B (3.0)" },
        { value: "2.7", label: "B− (2.7)" }, { value: "2.3", label: "C+ (2.3)" },
        { value: "2", label: "C (2.0)" }, { value: "1", label: "D (1.0)" }, { value: "0", label: "F (0.0)" },
      ],
    },
    { id: "c3", label: "Course 3 credits", type: "number", defaultValue: 4, min: 0, max: 12, step: 1 },
    {
      id: "g4", label: "Course 4 grade", type: "select", defaultValue: "3",
      options: [
        { value: "4", label: "A (4.0)" }, { value: "3.7", label: "A− (3.7)" },
        { value: "3.3", label: "B+ (3.3)" }, { value: "3", label: "B (3.0)" },
        { value: "2.7", label: "B− (2.7)" }, { value: "2.3", label: "C+ (2.3)" },
        { value: "2", label: "C (2.0)" }, { value: "1", label: "D (1.0)" }, { value: "0", label: "F (0.0)" },
      ],
    },
    { id: "c4", label: "Course 4 credits", type: "number", defaultValue: 3, min: 0, max: 12, step: 1 },
  ],
  compute: (v) => {
    let points = 0;
    let credits = 0;
    for (let i = 1; i <= 4; i++) {
      const c = num(v[`c${i}`]);
      points += num(v[`g${i}`]) * c;
      credits += c;
    }
    const gpaValue = credits > 0 ? points / credits : 0;
    return {
      primary: fmt(gpaValue, 2),
      primaryLabel: "Your GPA (4.0 scale)",
      lines: [
        { label: "Total credit hours", value: String(credits) },
        { label: "Total grade points", value: fmt(points, 2) },
        { label: "Letter equivalent", value: gpaValue >= 3.7 ? "A" : gpaValue >= 3.3 ? "B+" : gpaValue >= 3.0 ? "B" : gpaValue >= 2.0 ? "C" : "Below C" },
      ],
    };
  },
};

const discount: CalculatorDef = {
  slug: "discount-calculator",
  name: "Discount Calculator",
  short: "Sale price, savings and tax-inclusive total.",
  category: "Everyday",
  description:
    "Calculate the sale price after a discount, how much you save, and the final total with tax.",
  seoTitle: "Discount Calculator — Sale Price & Savings",
  seoDescription:
    "Free discount calculator: find the sale price, your savings and the total with tax for any original price and discount.",
  howTo: [
    "Enter the original price and discount percentage.",
    "Optionally add a sales tax rate.",
    "Read the sale price, savings and final total.",
  ],
  faqs: [
    {
      q: "How do I calculate a discount?",
      a: "Sale price = original price × (1 − discount ÷ 100). A 25% discount on $80 gives $80 × 0.75 = $60.",
    },
    {
      q: "Is tax calculated before or after the discount?",
      a: "Usually after — tax applies to the discounted price. This calculator applies tax to the sale price.",
    },
    {
      q: "What does 'buy one get one free' equal in percent?",
      a: "Buying two for the price of one is a 50% discount on the pair.",
    },
  ],
  fields: [
    { id: "price", label: "Original price", type: "number", defaultValue: 80, min: 0, step: 0.5, unit: "$" },
    { id: "discount", label: "Discount", type: "number", defaultValue: 25, min: 0, max: 100, step: 1, unit: "%" },
    { id: "tax", label: "Sales tax (optional)", type: "number", defaultValue: 0, min: 0, max: 30, step: 0.5, unit: "%" },
  ],
  compute: (v) => {
    const price = num(v.price);
    const sale = price * (1 - num(v.discount) / 100);
    const taxAmount = sale * (num(v.tax) / 100);
    return {
      primary: money(sale),
      primaryLabel: "Sale price",
      lines: [
        { label: "You save", value: money(price - sale) },
        { label: "Tax", value: money(taxAmount) },
        { label: "Final total", value: money(sale + taxAmount) },
      ],
    };
  },
};

const unitConverter: CalculatorDef = {
  slug: "unit-converter",
  name: "Unit Converter",
  short: "Length, weight and temperature conversions.",
  category: "Everyday",
  description:
    "Convert between common units of length, weight and temperature — metres to miles, kilograms to pounds, Celsius to Fahrenheit and more.",
  seoTitle: "Unit Converter — Length, Weight & Temperature",
  seoDescription:
    "Free unit converter: convert length, weight and temperature between metric and imperial units instantly.",
  howTo: [
    "Pick a category: length, weight or temperature.",
    "Enter a value and choose the from and to units.",
    "The converted value updates instantly.",
  ],
  faqs: [
    {
      q: "How many kilograms is a pound?",
      a: "1 pound = 0.453592 kg. So 10 lb is about 4.54 kg.",
    },
    {
      q: "How do I convert Celsius to Fahrenheit?",
      a: "Multiply by 9/5 and add 32. 20°C = 68°F.",
    },
    {
      q: "How many feet in a metre?",
      a: "1 metre = 3.28084 feet.",
    },
  ],
  fields: [
    {
      id: "category", label: "Category", type: "select", defaultValue: "length",
      options: [
        { value: "length", label: "Length" },
        { value: "weight", label: "Weight" },
        { value: "temp", label: "Temperature" },
      ],
    },
    { id: "value", label: "Value", type: "number", defaultValue: 10, step: 0.1 },
    {
      id: "from", label: "From unit", type: "select", defaultValue: "km",
      options: [
        { value: "m", label: "Metres (m)" }, { value: "km", label: "Kilometres (km)" },
        { value: "mi", label: "Miles (mi)" }, { value: "ft", label: "Feet (ft)" },
        { value: "in", label: "Inches (in)" }, { value: "cm", label: "Centimetres (cm)" },
        { value: "kg", label: "Kilograms (kg)" }, { value: "g", label: "Grams (g)" },
        { value: "lb", label: "Pounds (lb)" }, { value: "oz", label: "Ounces (oz)" },
        { value: "C", label: "Celsius (°C)" }, { value: "F", label: "Fahrenheit (°F)" },
        { value: "K", label: "Kelvin (K)" },
      ],
    },
    {
      id: "to", label: "To unit", type: "select", defaultValue: "mi",
      options: [
        { value: "m", label: "Metres (m)" }, { value: "km", label: "Kilometres (km)" },
        { value: "mi", label: "Miles (mi)" }, { value: "ft", label: "Feet (ft)" },
        { value: "in", label: "Inches (in)" }, { value: "cm", label: "Centimetres (cm)" },
        { value: "kg", label: "Kilograms (kg)" }, { value: "g", label: "Grams (g)" },
        { value: "lb", label: "Pounds (lb)" }, { value: "oz", label: "Ounces (oz)" },
        { value: "C", label: "Celsius (°C)" }, { value: "F", label: "Fahrenheit (°F)" },
        { value: "K", label: "Kelvin (K)" },
      ],
    },
  ],
  compute: (v) => {
    const value = num(v.value);
    const from = String(v.from);
    const to = String(v.to);
    const toBase: Record<string, number> = {
      m: 1, km: 1000, mi: 1609.344, ft: 0.3048, in: 0.0254, cm: 0.01,
      kg: 1, g: 0.001, lb: 0.45359237, oz: 0.0283495231,
    };
    let result: number;
    let label: string;
    if (from === to) {
      result = value;
    } else if (["C", "F", "K"].includes(from) && ["C", "F", "K"].includes(to)) {
      const c = from === "C" ? value : from === "F" ? ((value - 32) * 5) / 9 : value - 273.15;
      result = to === "C" ? c : to === "F" ? c * (9 / 5) + 32 : c + 273.15;
    } else if (toBase[from] !== undefined && toBase[to] !== undefined) {
      result = (value * toBase[from]) / toBase[to];
    } else {
      return {
        primary: "—",
        primaryLabel: "Converted value",
        lines: [],
        note: "Pick units from the same category (length, weight or temperature).",
      };
    }
    label = `${fmt(value, 4)} ${from} = ${fmt(result, 4)} ${to}`;
    return {
      primary: fmt(result, 4) + " " + to,
      primaryLabel: "Converted value",
      lines: [{ label: "Conversion", value: label }],
    };
  },
};

const dateCalc: CalculatorDef = {
  slug: "date-calculator",
  name: "Date Calculator",
  short: "Days, weeks and months between two dates.",
  category: "Everyday",
  description:
    "Calculate the time between two dates: total days, weeks, months, years and approximate business days.",
  seoTitle: "Date Calculator — Days Between Two Dates",
  seoDescription:
    "Free date calculator: find the days, weeks, months and years between any two dates, plus business days.",
  howTo: [
    "Enter the start date and end date.",
    "Read the total days, weeks and months between them.",
    "Business days are counted Monday to Friday.",
  ],
  faqs: [
    {
      q: "Are both dates counted?",
      a: "The result is the difference between the dates, not counting the start date. From 1 Jan to 2 Jan is 1 day.",
    },
    {
      q: "How are business days counted?",
      a: "Monday to Friday only, excluding the start date. Public holidays are not excluded.",
    },
    {
      q: "Can the end date be before the start date?",
      a: "No — the end date must be on or after the start date.",
    },
  ],
  fields: [
    { id: "start", label: "Start date", type: "date", defaultValue: "2024-01-01" },
    { id: "end", label: "End date", type: "date", defaultValue: "2026-12-05" },
  ],
  compute: (v) => {
    const start = new Date(String(v.start));
    const end = new Date(String(v.end));
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
      return {
        primary: "—",
        primaryLabel: "Time between dates",
        lines: [],
        note: "Enter valid dates with the end date on or after the start date.",
      };
    }
    const days = Math.floor((end.getTime() - start.getTime()) / 86400000);
    let business = 0;
    const d = new Date(start);
    while (d < end) {
      d.setDate(d.getDate() + 1);
      const day = d.getDay();
      if (day !== 0 && day !== 6) business++;
    }
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    if (end.getDate() < start.getDate()) months -= 1;
    if (months < 0) { years -= 1; months += 12; }
    return {
      primary: `${days.toLocaleString("en-US")} days`,
      primaryLabel: "Time between dates",
      lines: [
        { label: "Weeks", value: fmt(days / 7, 1) },
        { label: "Months (approx)", value: `${years} years, ${months} months` },
        { label: "Business days", value: business.toLocaleString("en-US") },
        { label: "Hours", value: (days * 24).toLocaleString("en-US") },
      ],
    };
  },
};

export const healthCalculators: CalculatorDef[] = [bmi, calorie, bodyFat, idealWeight];
export const mathCalculators: CalculatorDef[] = [percentage, area, volume, ratio, scientific];
export const everydayCalculators: CalculatorDef[] = [tip, age, gpa, discount, unitConverter, dateCalc];

export const allCalculators: CalculatorDef[] = [
  ...financeCalculators,
  ...healthCalculators,
  ...mathCalculators,
  ...everydayCalculators,
];

export const getCalculator = (slug: string): CalculatorDef | undefined =>
  allCalculators.find((c) => c.slug === slug);

export const categories = ["Finance", "Health", "Math", "Everyday"] as const;

export const defaultValues = (def: CalculatorDef): Values => {
  const v: Values = {};
  for (const f of def.fields) v[f.id] = f.defaultValue;
  return v;
};
