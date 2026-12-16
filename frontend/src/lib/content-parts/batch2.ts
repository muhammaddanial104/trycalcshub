import type { CalcContent } from "../content";

export const batch2: Record<string, CalcContent> = {
  "auto-loan-calculator": {
    answer:
      "An auto loan calculator estimates your monthly car payment from the amount financed: car price minus down payment and trade-in value. Payment = P x i / (1 - (1 + i)^-n), where i is the monthly interest rate and n is the number of months. Financing $27,000 at 7% for 60 months costs $534.63 a month.",
    intro: [
      "Before you visit a dealer, this auto loan calculator shows what a car will really cost you each month. Enter the vehicle price, your down payment, any trade-in value, the annual interest rate and the loan term in years, and it works out the amount financed, the monthly payment, the total interest and the total paid over the life of the loan. As a car payment calculator, it is most useful for comparing offers side by side: change the term or the down payment and watch the payment and total interest move in opposite directions.",
      "Used as a car loan calculator with trade-in, it also shows how much your current car reduces what you borrow. A $5,000 trade-in on a $30,000 car with $3,000 down leaves $22,000 to finance, which at 7% over five years is $435.63 a month instead of $534.63. Remember that the sticker price is not the whole cost: sales tax, registration, dealer fees and insurance sit on top of the payment this tool calculates, so budget for those separately before you sign.",
    ],
    formulaHeading: "How this car payment calculator works out your monthly payment",
    formula: [
      "The calculator first finds the amount financed: P = car price - down payment - trade-in value. It then applies the standard amortising loan formula, monthly payment = P x i / (1 - (1 + i)^-n), where i is the annual interest rate divided by 12 and n is the term in months. If the rate is 0%, the payment is simply P divided by n. Total interest is the monthly payment multiplied by n, minus the amount financed.",
      "Worked example: a $30,000 car with $3,000 down and no trade-in means P = $27,000. At 7% a year, i = 0.07 / 12 = 0.005833, and a five-year term gives n = 60. The payment is $27,000 x 0.005833 / (1 - 1.005833^-60) = $534.63 a month. Over 60 months you pay $32,077.94 in total, of which $5,077.94 is interest.",
      "Interpret the result by looking at total interest, not just the monthly figure. Stretching the same loan to 72 months drops the payment to $460.32 but raises total interest to $6,143.27, and a longer term also means slower equity build-up while the car depreciates. A larger down payment or trade-in reduces both the payment and the interest, so test a few combinations before choosing a term.",
    ],
    table: {
      caption:
        "Monthly payment and total interest for $27,000 financed at 7% APR ($30,000 car, $3,000 down, no trade-in), by loan term.",
      headers: ["Loan term", "Monthly payment", "Total interest", "Total paid"],
      rows: [
        ["36 months (3 years)", "$833.68", "$3,012.54", "$30,012.54"],
        ["48 months (4 years)", "$646.55", "$4,034.33", "$31,034.33"],
        ["60 months (5 years)", "$534.63", "$5,077.94", "$32,077.94"],
        ["72 months (6 years)", "$460.32", "$6,143.27", "$33,143.27"],
        ["84 months (7 years)", "$407.50", "$7,230.20", "$34,230.20"],
      ],
    },
    faqs: [
      {
        q: "How much is a car payment on a $30,000 car?",
        a: "With $3,000 down, no trade-in, 7% interest and a 60-month term, you finance $27,000 and pay $534.63 a month, with $5,077.94 of interest in total. Putting 20% down ($6,000) cuts the payment to $475.23, while a longer term lowers the payment but raises the interest, so the rate and term matter as much as the price.",
      },
      {
        q: "Should I choose a 60-month or 72-month car loan?",
        a: "A 60-month loan usually costs less overall. On $27,000 at 7%, 60 months is $534.63 a month and $5,077.94 in interest, while 72 months is $460.32 a month but $6,143.27 in interest — over $1,000 more. Choose 72 months only if the lower payment is essential, and beware owing more than the car is worth.",
      },
      {
        q: "How much down payment should I put on a car?",
        a: "A common guideline is 20% of the price on a new car, which on $30,000 is $6,000 and brings the payment at 7% over 60 months down to $475.23. Even 10% helps, but keep an emergency fund intact rather than emptying savings for a bigger deposit, and include tax and fees in your cash budget.",
      },
      {
        q: "How do I calculate car loan EMI in Pakistan?",
        a: "Use the same formula: EMI = P x i / (1 - (1 + i)^-n), where P is the financed amount in rupees after your down payment, i is the annual bank rate divided by 12, and n is the tenure in months. For example, financing Rs 3,000,000 at 18% over 60 months gives an EMI of about Rs 76,180. Enter your bank's quoted rate to check.",
      },
    ],
    related: ["loan-calculator", "amortization-calculator", "mortgage-calculator"],
    accuracy:
      "This calculator uses the standard amortising payment formula on price minus down payment and trade-in; it excludes sales tax, registration, dealer fees, insurance and any balloon payment, so your lender's quoted payment may differ.",
    sources: [
      "Consumer Financial Protection Bureau (CFPB) auto loan guidance",
      "Federal Reserve consumer credit data",
      "Federal Trade Commission (FTC) car financing advice",
    ],
  },
  "mortgage-affordability-calculator": {
    answer:
      "This mortgage affordability calculator estimates how much house you can afford using the 28/36 rule: housing costs up to 28% of gross income and total debt up to 36%. On a $90,000 income with $300 of monthly debts, $20,000 down and 6.5% over 30 years, the maximum price is about $352,243, with a $2,100 monthly payment.",
    intro: [
      "Wondering how much house can I afford before you start viewing properties? This home affordability calculator turns your gross annual income, other monthly debts, down payment, interest rate and loan term into a maximum home price, the loan amount behind it and the monthly principal-and-interest payment that price implies. It is a house affordability calculator by salary in the truest sense: your income sets the ceiling, and your existing debts, deposit and the mortgage rate decide how close to that ceiling you can actually borrow.",
      "The estimate follows the 28/36 rule many lenders use as a first screen, so it is a realistic planning figure rather than a dream number. Treat it as a ceiling, not a target. The payment shown covers principal and interest only, so property taxes, homeowners insurance, HOA fees, maintenance and utilities all come on top. Many buyers are happier borrowing below the maximum, especially if they expect income to dip or expenses to rise. Run the numbers at a higher rate too, to see how much headroom you would keep if rates move.",
    ],
    formulaHeading: "How this home affordability calculator applies the 28/36 rule",
    formula: [
      "Two caps are calculated from gross income. The housing cap is 28% of annual income divided by 12, and the total-debt cap is 36% of annual income divided by 12, minus your other monthly debts. The calculator takes the lower of the two as your maximum monthly principal-and-interest payment, then works backwards through the amortisation formula to find the loan that payment supports: loan = payment x (1 - (1 + i)^-n) / i, where i is the monthly rate and n is the term in months. Your down payment is added to get the maximum price.",
      "Worked example: on $90,000 a year, the 28% cap is $2,100 a month and the 36% cap is $2,700, or $2,400 after $300 of other debts, so $2,100 is the binding limit. At 6.5% over 30 years, $2,100 a month supports a loan of about $332,243. Adding a $20,000 down payment gives a maximum price of about $352,243.",
      "Notice which cap binds. If debts are high, the 36% rule limits you first, and paying off a car loan or card balance can raise your affordable price more than a slightly bigger deposit. Conversely, a larger down payment raises the price one-for-one without raising the payment. Because taxes and insurance are excluded, leave a margin below the maximum rather than spending right up to it.",
    ],
    table: {
      caption:
        "Maximum affordable home price by gross annual income, assuming $300 of other monthly debts, $20,000 down, 6.5% interest and a 30-year term (principal and interest only).",
      headers: ["Gross annual income", "Max housing payment (28% rule)", "Maximum loan", "Maximum home price"],
      rows: [
        ["$60,000", "$1,400.00", "$221,495", "$241,495"],
        ["$80,000", "$1,866.67", "$295,327", "$315,327"],
        ["$100,000", "$2,333.33", "$369,159", "$389,159"],
        ["$120,000", "$2,800.00", "$442,990", "$462,990"],
        ["$150,000", "$3,500.00", "$553,738", "$573,738"],
      ],
    },
    faqs: [
      {
        q: "How much house can I afford on a $80,000 salary?",
        a: "Using the 28/36 rule with $300 of other monthly debts, $20,000 down, 6.5% interest and a 30-year term, about $315,327 — a loan of roughly $295,327 with a $1,866.67 monthly principal-and-interest payment. Property taxes and insurance come on top, so many buyers on this salary shop below that ceiling for comfort.",
      },
      {
        q: "What income do I need for a $400,000 house?",
        a: "It depends on your down payment. With $20,000 down at 6.5% over 30 years, the $380,000 loan costs $2,401.86 a month, which needs about $102,937 of gross income under the 28% rule. With 20% down ($80,000), the payment falls to $2,022.62 and the income needed to about $86,684, before taxes and insurance.",
      },
      {
        q: "How much house can I afford with $50k down?",
        a: "A $50,000 down payment adds directly to the loan your income supports. On an $80,000 salary with $300 of monthly debts at 6.5% over 30 years, the maximum price rises from about $315,327 with $20,000 down to about $345,327, while the monthly payment stays at $1,866.67. Keep cash back for closing costs and moving expenses.",
      },
      {
        q: "How much house can I afford in the UK on my salary?",
        a: "UK lenders assess affordability on income, committed spending and a stressed interest rate rather than a fixed multiple, so there is no single salary formula. This calculator still gives a useful ceiling: enter your salary, debts, deposit and rate in pounds and it applies the same 28/36 caps. For example, £50,000 with no other debts, a £25,000 deposit and 6.5% over 30 years suggests about £209,579.",
      },
    ],
    related: ["mortgage-calculator", "refinance-calculator", "amortization-calculator"],
    accuracy:
      "This is a planning estimate based on the 28/36 rule for principal and interest only; it excludes property taxes, insurance, HOA fees and closing costs, and a lender's actual approval also depends on credit score, employment and reserves.",
    sources: [
      "Consumer Financial Protection Bureau (CFPB) mortgage guidance",
      "U.S. Department of Housing and Urban Development (HUD)",
      "Fannie Mae homebuyer education resources",
    ],
  },
  "refinance-calculator": {
    answer:
      "A refinance calculator compares your current mortgage payment with a new loan to show monthly savings and the break-even point: closing costs divided by monthly saving. Refinancing a $250,000 balance from 7% with 25 years left into 6% over 30 years saves $268.07 a month, so $5,000 of closing costs breaks even in about 19 months.",
    intro: [
      "Refinancing only pays if you keep the new loan long enough for the monthly savings to outweigh the closing costs, and this refinance calculator makes that trade-off explicit. Enter your current balance, current rate and years remaining, then the new rate, new term and closing costs. As a mortgage refinance calculator it shows your current payment, the new payment and the monthly saving; as a refinance break-even calculator it converts those figures into the number of months before you come out ahead.",
      "Use it as a refinance savings calculator before paying for an appraisal or locking a rate. Try the term you actually intend to take, not just the lowest payment on offer: restarting a fresh 30-year term flatters the monthly saving but can raise the total interest you pay, even at a lower rate. If the break-even point is sooner than the date you expect to move or refinance again, the refinance is likely worth pursuing; if it is later, keeping your current loan is usually the cheaper option.",
    ],
    formulaHeading: "How this refinance break-even calculator finds your savings",
    formula: [
      "Both payments use the standard amortising formula, payment = P x i / (1 - (1 + i)^-n), where P is your current balance, i is the monthly rate and n is the number of months. The current payment uses your existing rate and years remaining; the new payment uses the new rate and new term on the same balance. Monthly saving is the current payment minus the new payment, and break-even in months is closing costs divided by that saving. If the saving is zero or negative, there is no break-even.",
      "Worked example: a $250,000 balance at 7% with 25 years remaining costs $1,766.95 a month. Refinancing into 6% over a new 30-year term drops the payment to $1,498.88, saving $268.07 a month. With $5,000 of closing costs, break-even is $5,000 / $268.07 = 18.7 months, so you recover the costs during the 19th month and save after that.",
      "Look beyond the monthly figure. That same refinance stretches payments over five extra years, so total payments rise from about $530,084 to about $539,595 despite the lower rate. Keeping a 25-year term at 6% instead gives a $1,610.75 payment, a $156.19 saving, a 32-month break-even and roughly $46,858 less paid overall. The right choice depends on whether you value cash flow now or total cost.",
    ],
    table: {
      caption:
        "Refinancing a $250,000 balance (currently 7%, 25 years remaining, $1,766.95 a month) into a new 30-year term with $5,000 closing costs, by new interest rate.",
      headers: ["New rate (30-year term)", "New monthly payment", "Monthly saving", "Break-even"],
      rows: [
        ["5.0%", "$1,342.05", "$424.89", "11.8 months"],
        ["5.5%", "$1,419.47", "$347.48", "14.4 months"],
        ["6.0%", "$1,498.88", "$268.07", "18.7 months"],
        ["6.5%", "$1,580.17", "$186.78", "26.8 months"],
      ],
    },
    faqs: [
      {
        q: "Is it worth refinancing my mortgage?",
        a: "It is usually worth it if the new rate is meaningfully lower and you will stay past the break-even point. Dropping from 7% to 6% on a $250,000 balance saves $268.07 a month with a new 30-year term, recovering $5,000 of closing costs in about 19 months. Moving sooner than that would make refinancing a loss.",
      },
      {
        q: "How do I calculate refinance break-even?",
        a: "Divide your total closing costs by the monthly payment saving: break-even months = closing costs / (current payment - new payment). For example, $5,000 of costs divided by a $268.07 monthly saving gives 18.7 months, so you are ahead from month 19. Include lender fees, appraisal and any points in the closing-cost figure.",
      },
      {
        q: "How much will I save refinancing from 7% to 6%?",
        a: "On a $300,000 loan over 30 years, the payment falls from $1,995.91 at 7% to $1,798.65 at 6%, a saving of $197.26 a month. On a $250,000 balance with 25 years left refinanced into a new 30-year term, the saving is $268.07 a month, partly because the term restarts, so compare total interest as well.",
      },
      {
        q: "Does refinancing restart my loan term?",
        a: "Yes, the new loan has its own term, so refinancing with 25 years remaining into a 30-year loan adds five years of payments. In the $250,000 example above, total payments rise by about $9,511 despite the lower rate. Choosing a 25-year or shorter new term avoids the restart, at a higher monthly payment.",
      },
    ],
    related: ["mortgage-calculator", "mortgage-affordability-calculator", "amortization-calculator"],
    accuracy:
      "This calculator compares principal-and-interest payments on the same balance and assumes closing costs are paid upfront, not rolled into the loan; it excludes taxes, insurance, PMI changes and prepayment penalties, so confirm figures against a lender Loan Estimate.",
    sources: [
      "Consumer Financial Protection Bureau (CFPB) refinance guidance",
      "Freddie Mac mortgage market resources",
      "Federal Reserve consumer mortgage information",
    ],
  },
  "retirement-calculator": {
    answer:
      "A retirement calculator projects your nest egg at retirement from current savings, monthly contributions and an assumed annual return, compounded monthly. Saving $300 a month from age 30 to 65, starting with $10,000 at a 7% annual return, grows to about $655,378, of which $136,000 is money you contributed and the rest is investment growth.",
    intro: [
      "This retirement calculator answers a simple but powerful question: if you keep saving at your current pace, what could you have by the time you retire? Enter your current age, planned retirement age, current savings, monthly contribution and an expected annual return, and it projects your balance at retirement, separating the money you put in from the growth your investments generate. As a retirement savings calculator it works for a 401k, an IRA, a workplace pension pot or any regular investing habit, because the maths of compounding is the same.",
      "The most useful way to use it is to test levers you control. Raise the monthly contribution, start a few years earlier, or retire a little later, and see which change moves the result most. Small increases early on usually beat large increases late, because each contribution gets more years to compound. Try a cautious return as well as an optimistic one: the gap between a 5% and a 7% assumption over 35 years is large, and planning around the cautious figure leaves you pleasantly surprised rather than short.",
    ],
    formulaHeading: "How this retirement savings calculator compounds your contributions",
    formula: [
      "The projection compounds monthly. With r = annual return / 12 and n = years until retirement x 12, the future value is: FV = current savings x (1 + r)^n + monthly contribution x ((1 + r)^n - 1) / r. The first term grows the money you already have; the second grows the stream of monthly contributions, each compounding for the months remaining after it is paid in. If the return is 0%, the result is simply savings plus contributions.",
      "Worked example: starting at 30 with $10,000 saved, contributing $300 a month until 65 at a 7% annual return means r = 0.005833 and n = 420 months. Your existing savings grow to about $115,062 and your contributions to about $540,316, giving a projected balance of about $655,378. You contributed $136,000 in total, so roughly $519,378 of the final figure is growth from returns.",
      "Interpret the result as a scenario, not a promise. Real returns vary year by year, and this projection does not deduct tax, fees or inflation, so the balance is in future dollars. To see the figure in today's money, run it again with a return net of inflation, such as 4-5% instead of 7%. Comparing the contributed total with the growth also shows how much of the outcome depends on time in the market.",
    ],
    table: {
      caption:
        "Projected balance at age 65 starting at age 30 with $10,000 already saved and a 7% annual return, by monthly contribution (before tax, fees and inflation).",
      headers: ["Monthly contribution", "Total contributed by 65", "Projected balance at 65", "Growth from returns"],
      rows: [
        ["$200", "$94,000", "$475,272", "$381,272"],
        ["$300", "$136,000", "$655,378", "$519,378"],
        ["$500", "$220,000", "$1,015,589", "$795,589"],
        ["$750", "$325,000", "$1,465,852", "$1,140,852"],
        ["$1,000", "$430,000", "$1,916,116", "$1,486,116"],
      ],
    },
    faqs: [
      {
        q: "How much do I need to retire at 60?",
        a: "It depends on your spending: a common rule of thumb is 25 times your annual spending, so $40,000 a year suggests about $1,000,000. This calculator shows what you will have rather than what you need — saving $300 a month from 30 with $10,000 already saved at 7% reaches about $447,156 by age 60.",
      },
      {
        q: "How much should I save monthly for retirement?",
        a: "Work backwards from a target. To reach $1,000,000 by 65 starting at 30 with $10,000 saved and a 7% return, you need about $491 a month; $500 a month projects to roughly $1,015,589. Starting later raises the required amount sharply, so increase contributions whenever your income rises rather than waiting for a perfect moment.",
      },
      {
        q: "Can I retire with $500,000?",
        a: "Possibly, if your spending is modest. Under the 4% rule, $500,000 supports about $20,000 a year of withdrawals before tax, which may be enough alongside Social Security or a pension, especially with a paid-off home. Higher spending, early retirement or expensive healthcare would need a larger pot, so compare the figure with your expected annual budget.",
      },
      {
        q: "How much pension will I get in the UK?",
        a: "It depends on your National Insurance record for the State Pension and on contributions and investment performance for workplace or private pensions, so no generic calculator can state your amount. This tool is a savings projection, not a UK pension calculator: enter your pot and monthly contributions in pounds to estimate growth, and check your official State Pension forecast separately.",
      },
    ],
    related: ["compound-interest-calculator", "investment-calculator", "paycheck-calculator"],
    accuracy:
      "This projection assumes a constant annual return compounded monthly and does not account for tax, investment fees, inflation, employer matching, Social Security or pension income, so treat the result as an illustrative scenario rather than a forecast.",
    sources: [
      "U.S. Securities and Exchange Commission (SEC) Investor.gov compound interest guidance",
      "Social Security Administration retirement planning resources",
      "Internal Revenue Service (IRS) retirement plan information",
      "UK MoneyHelper pension guidance",
    ],
  },
  "paycheck-calculator": {
    answer:
      "A paycheck calculator estimates take-home pay by applying flat federal and state tax rates that you enter to your gross salary, then dividing by the number of pay periods. On $60,000 a year paid monthly with a 10% federal and 5% state rate, gross pay is $5,000, tax is $750 and net pay is $4,250 a month.",
    intro: [
      "Knowing your salary is not the same as knowing what lands in your bank account. This paycheck calculator converts a gross annual salary into estimated take-home pay per pay period: enter your salary, choose weekly, biweekly, semi-monthly or monthly pay, and set the federal and state tax rates that apply to you. As a salary calculator after tax, it shows gross pay, tax withheld and net pay per period, plus your net pay per year and the effective tax rate implied by the rates you entered.",
      "Because you set the tax rates yourself, this take home pay calculator adapts to your situation. In a state with no state income tax, such as Texas, set the state rate to 0% and only the federal rate applies; elsewhere, enter your state's rate. If you want Social Security and Medicare reflected too, add roughly 7.65% to one of the rates. It is a quick planning estimate for budgeting, comparing job offers or checking a payslip — real withholding depends on tax brackets, deductions, credits and pre-tax benefits, which a flat-rate model cannot capture exactly.",
    ],
    formulaHeading: "How this take home pay calculator estimates net pay after tax",
    formula: [
      "The maths is deliberately simple. Gross pay per period = annual salary / number of pay periods (52 weekly, 26 biweekly, 24 semi-monthly or 12 monthly). The combined tax rate is your federal rate plus your state rate, tax per period is gross pay multiplied by that combined rate, and net pay is gross pay minus tax. Net pay per year is the per-period net multiplied by the number of periods.",
      "Worked example: a $60,000 salary paid monthly gives gross pay of $60,000 / 12 = $5,000. With a 10% federal rate and a 5% state rate, the combined rate is 15%, so tax is $5,000 x 0.15 = $750 and net pay is $4,250 a month, or $51,000 a year. Setting the state rate to 0%, as for Texas, cuts the tax to $500 and raises net pay to $4,500 a month.",
      "Choose rates that approximate your real situation. Your effective federal rate — total federal tax divided by gross income — is usually well below your top marginal bracket because lower brackets, the standard deduction and credits apply first. If last year's tax return shows you paid, say, 9% of gross income in federal tax, enter 9% rather than your bracket rate for a closer estimate, and add payroll taxes if you want them included.",
    ],
    table: {
      caption:
        "Estimated take-home pay at illustrative flat rates you might enter: 15% combined (10% federal + 5% state) versus 10% federal only, as in a no-state-income-tax state such as Texas. Monthly pay, before payroll taxes and benefits.",
      headers: ["Gross annual salary", "Net per year at 15%", "Net per month at 15%", "Net per year at 10% federal only", "Net per month at 10% federal only"],
      rows: [
        ["$40,000", "$34,000", "$2,833.33", "$36,000", "$3,000.00"],
        ["$60,000", "$51,000", "$4,250.00", "$54,000", "$4,500.00"],
        ["$80,000", "$68,000", "$5,666.67", "$72,000", "$6,000.00"],
        ["$100,000", "$85,000", "$7,083.33", "$90,000", "$7,500.00"],
      ],
    },
    faqs: [
      {
        q: "How much is $60,000 a year after tax?",
        a: "At the illustrative flat rates in this calculator — 10% federal plus 5% state — $60,000 a year becomes $51,000 after tax, or $4,250 a month. Your actual figure depends on filing status, deductions, credits, payroll taxes and your state, so adjust the two rate fields to match your payslip for a closer estimate.",
      },
      {
        q: "What is my paycheck after taxes in Texas?",
        a: "Texas has no state income tax, so set the state rate to 0% in this Texas paycheck calculator and only federal tax applies. On $60,000 paid monthly with a 10% federal rate entered, net pay is $4,500 a month instead of $4,250 with a 5% state rate. Federal income tax and payroll taxes still apply in Texas.",
      },
      {
        q: "How much tax is taken out of a $1,000 paycheck?",
        a: "It depends on the rates that apply to you. At a combined flat rate of 15% (10% federal plus 5% state), tax on a $1,000 gross paycheck is $150, leaving $850. With no state income tax and a 10% federal rate, $100 is taken out and you keep $900, before Social Security, Medicare and benefit deductions.",
      },
      {
        q: "What is $25 an hour annually after tax?",
        a: "$25 an hour at 40 hours a week for 52 weeks is $52,000 a year gross. At a combined flat rate of 15%, take-home pay is about $44,200 a year; with only a 10% federal rate entered, as in Texas, it is about $46,800. Enter $52,000 as the salary and your own rates to model your exact pay frequency.",
      },
    ],
    related: ["percentage-calculator", "retirement-calculator", "discount-calculator"],
    accuracy:
      "This calculator applies flat federal and state percentages that you enter, so it is a simplified estimate only: real tax is progressive and depends on brackets, deductions, credits, payroll taxes and pre-tax benefits, and it is not tax advice.",
    sources: [
      "Internal Revenue Service (IRS) withholding guidance",
      "Social Security Administration payroll tax information",
      "Texas Comptroller of Public Accounts",
    ],
  },
};
