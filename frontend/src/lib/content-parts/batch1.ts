import type { CalcContent } from "../content";

export const batch1: Record<string, CalcContent> = {
  "mortgage-calculator": {
    answer:
      "A mortgage calculator estimates the fixed monthly principal and interest payment on a home loan using M = P × r(1+r)^n / ((1+r)^n − 1), where P is the loan amount, r the monthly rate and n the number of payments. A $300,000 loan at 6.5% over 30 years costs $1,896.20 a month.",
    intro: [
      "Use this mortgage calculator to estimate the monthly payment on a home loan before you talk to a lender. Enter the home price, your down payment, the annual interest rate and the loan term, and it works out the loan amount, the fixed monthly principal and interest payment, the total interest over the life of the loan and a year-by-year breakdown of interest, principal and remaining balance.",
      "As a monthly mortgage payment calculator it covers principal and interest only, so if you need a mortgage payment calculator with taxes and insurance, add your estimated property tax, homeowner's insurance and any PMI on top of the result. Use it as a home loan calculator for comparing scenarios: a larger down payment lowers the amount borrowed, while a shorter term raises the monthly payment but cuts total interest sharply. Small rate differences matter too, so run the same loan at a few rates before you commit to a price range.",
    ],
    formulaHeading: "Monthly mortgage payment formula",
    formula: [
      "The monthly mortgage payment formula is M = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). M is the fixed monthly payment, P is the loan amount (home price minus down payment), r is the monthly interest rate (the annual rate divided by 12, written as a decimal) and n is the total number of monthly payments (years × 12). The payment stays the same while the balance falls, so each month a little less goes to interest and a little more goes to principal.",
      "For a $300,000 home with no down payment at 6.5% over 30 years, r = 0.065 ÷ 12 ≈ 0.005417 and n = 360, giving M = $1,896.20 a month. Over 360 payments that is $682,633.47 paid in total, of which $382,633.47 is interest — more than the amount borrowed. With a $60,000 down payment the loan falls to $240,000 and the payment drops to $1,516.96 a month.",
      "Two levers change the result most. Shortening the same loan to 15 years at the same 6.5% rate raises the payment to $2,613.32 but cuts total interest to $170,397.98, saving about $212,235. Lowering the rate or increasing the down payment reduces both the payment and the total interest. Always compare loans on total cost and APR, not the monthly payment alone, and remember that taxes and insurance sit on top of this figure.",
    ],
    table: {
      caption: "Monthly principal and interest at 6.5% over 30 years, by loan amount",
      headers: ["Loan amount", "Monthly payment (P&I)", "Total interest", "Total paid"],
      rows: [
        ["$200,000", "$1,264.14", "$255,088.98", "$455,088.98"],
        ["$300,000", "$1,896.20", "$382,633.47", "$682,633.47"],
        ["$400,000", "$2,528.27", "$510,177.95", "$910,177.95"],
        ["$500,000", "$3,160.34", "$637,722.44", "$1,137,722.44"],
      ],
    },
    faqs: [
      {
        q: "How much is a mortgage payment on a $300,000 house?",
        a: "With no down payment, a $300,000 loan at 6.5% over 30 years costs $1,896.20 a month in principal and interest. With 20% down ($60,000), the loan is $240,000 and the payment falls to $1,516.96. Property taxes, homeowner's insurance and PMI are extra, so your actual housing payment will be higher.",
      },
      {
        q: "What is the mortgage payment on a $400k house at 6.5%?",
        a: "Borrowing the full $400,000 at 6.5% over 30 years gives a monthly principal and interest payment of $2,528.27 and $510,177.95 in total interest. A down payment reduces both figures: every $10,000 you do not borrow saves about $63.21 a month at this rate and term. Taxes and insurance are not included.",
      },
      {
        q: "How much house can I afford with a $2,000 monthly payment?",
        a: "At 6.5% over 30 years, $2,000 a month covers principal and interest on a loan of about $316,422. Because taxes, insurance and PMI must also fit your budget, the home price you can comfortably afford is usually lower than that loan plus your down payment. Lenders also check income, debts and credit score.",
      },
      {
        q: "Is a 15-year or 30-year mortgage better?",
        a: "Neither is automatically better. On a $300,000 loan at 6.5%, a 15-year term costs $2,613.32 a month versus $1,896.20 over 30 years, but total interest drops from $382,633.47 to $170,397.98. Choose 15 years if the higher payment fits comfortably; choose 30 years for flexibility and consider extra principal payments when you can.",
      },
    ],
    related: [
      "mortgage-affordability-calculator",
      "amortization-calculator",
      "refinance-calculator",
    ],
    accuracy:
      "Payments use the standard amortisation formula with a fixed rate for the whole term. The result excludes property taxes, insurance, PMI and lender fees, so your actual monthly housing payment will be higher than the figure shown.",
    sources: [
      "Consumer Financial Protection Bureau (CFPB)",
      "Freddie Mac",
      "Federal Reserve",
    ],
  },

  "compound-interest-calculator": {
    answer:
      "A compound interest calculator shows how savings grow when interest earns interest, using A = P(1 + r/n)^(nt) plus regular contributions. At 7% compounded monthly, $10,000 grows to $20,096.61 in 10 years with no extra deposits; adding $200 a month lifts the balance to $54,713.58.",
    intro: [
      "This compound interest calculator shows how an initial deposit grows over time, with or without regular monthly contributions. Enter your starting amount, monthly contribution, annual interest rate, number of years and compounding frequency — annually, quarterly, monthly or daily — and it estimates the future balance, total contributions and interest earned, with a year-by-year breakdown so you can change one input at a time and compare.",
      "It works as a savings growth calculator for goals like an emergency fund, a house deposit or long-term investing, and as a daily compound interest calculator if your account credits interest every day. The key lesson is time: because each period's interest joins the balance and earns interest itself, growth speeds up the longer money stays invested. Try the same deposit over 10, 20 and 30 years to see how much of the final balance is interest rather than money you put in. Starting earlier usually matters more than finding a slightly higher rate.",
    ],
    formulaHeading: "Compound interest formula with monthly contributions",
    formula: [
      "The compound interest formula is A = P × (1 + r/n)^(n × t). A is the final amount, P is the starting principal, r is the annual interest rate as a decimal, n is how many times a year interest compounds and t is the number of years. This calculator applies interest period by period and adds your monthly contribution across the year, so contributions start earning interest in later periods and compound from then on.",
      "With $10,000 at 7% compounded monthly for 10 years, A = $10,000 × (1 + 0.07/12)^120 = $20,096.61, so interest adds $10,096.61 and the money roughly doubles. Simple interest at the same rate would give only $17,000. Adding $200 a month raises total contributions to $34,000 and the final balance to $54,713.58, meaning $20,713.58 of the result is interest rather than deposits.",
      "Compounding frequency helps, but only a little: on the same $10,000 at 7% over 10 years, daily compounding gives $20,136.18 versus $19,671.51 with annual compounding, a difference of $464.67. The rate, the number of years and how much you contribute move the result far more. When comparing savings accounts, look at the effective annual rate (APY), which already includes the effect of compounding frequency.",
    ],
    table: {
      caption: "Growth of $10,000 at 7% for 10 years by compounding frequency (no contributions)",
      headers: ["Compounding", "Effective annual rate", "Balance after 10 years", "Interest earned"],
      rows: [
        ["Annually", "7.00%", "$19,671.51", "$9,671.51"],
        ["Quarterly", "7.19%", "$20,015.97", "$10,015.97"],
        ["Monthly", "7.23%", "$20,096.61", "$10,096.61"],
        ["Daily", "7.25%", "$20,136.18", "$10,136.18"],
      ],
    },
    faqs: [
      {
        q: "How much will $10,000 grow in 10 years at 7%?",
        a: "At 7% compounded monthly, $10,000 grows to $20,096.61 in 10 years with no extra deposits, earning $10,096.61 in interest. Annual compounding gives $19,671.51 and daily compounding $20,136.18. These figures assume the rate stays fixed for the full 10 years and ignore taxes, fees and withdrawals.",
      },
      {
        q: "What is the compound interest formula?",
        a: "The formula is A = P × (1 + r/n)^(n × t), where A is the final amount, P the starting principal, r the annual rate as a decimal, n the number of compounding periods per year and t the years. Regular contributions are added on top and then compound in the same way.",
      },
      {
        q: "How often should interest compound to grow fastest?",
        a: "More frequent compounding always grows money slightly faster, so daily beats monthly, which beats annual. The gap is small, though: $10,000 at 7% for 10 years earns $464.67 more with daily than annual compounding. Rate, time and contribution size matter far more, so compare accounts by effective annual rate.",
      },
      {
        q: "How much do I need to invest monthly to reach $100,000?",
        a: "Starting from zero at 7% compounded monthly, reaching $100,000 takes about $577.75 a month over 10 years, or $191.97 a month over 20 years. The longer route needs far less per month because compounding does more of the work: total contributions fall from about $69,330 to about $46,072.",
      },
    ],
    related: [
      "investment-calculator",
      "retirement-calculator",
      "loan-calculator",
    ],
    accuracy:
      "Results assume a fixed interest rate and regular contributions for the whole period, with no taxes, fees, inflation or withdrawals. Real savings and investment returns vary, so treat the balance as an illustration, not a promise.",
    sources: [
      "Investor.gov (U.S. Securities and Exchange Commission)",
      "Federal Deposit Insurance Corporation (FDIC)",
      "Consumer Financial Protection Bureau (CFPB)",
    ],
  },

  "loan-calculator": {
    answer:
      "A loan calculator (EMI calculator) finds the fixed monthly payment on an amortising loan using EMI = P × r(1+r)^n / ((1+r)^n − 1), where P is the amount borrowed, r the monthly rate and n the number of payments. Borrowing $20,000 at 8% over 5 years costs $405.53 a month, with $4,331.67 in total interest.",
    intro: [
      "Use this loan calculator to find the monthly payment on a personal loan, car loan or any other fixed-rate borrowing. Enter the loan amount, the annual interest rate and the term in years, and this loan payment calculator shows the monthly payment, the total interest, the total amount you will repay and a year-by-year schedule of interest, principal and remaining balance. The yearly schedule makes it easy to see the balance falling over time before you sign anything.",
      "It also works as an EMI calculator: EMI (equated monthly instalment) is the same fixed monthly payment, just under the name used in Pakistan, India and many other countries, and the maths is identical in dollars, rupees or any other currency. As a personal loan calculator it is most useful for comparing offers side by side — a lower monthly payment from a longer term usually means much more total interest. Check whether a quoted rate includes fees, because the APR, not the headline rate, reflects the full cost.",
    ],
    formulaHeading: "EMI formula for a personal loan",
    formula: [
      "The EMI formula is EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). P is the loan amount, r is the monthly interest rate (annual rate divided by 12, as a decimal) and n is the number of monthly payments. Each month, interest is charged on the remaining balance and the rest of the fixed payment reduces the principal, so the interest share shrinks and the principal share grows over time.",
      "For a $20,000 loan at 8% over 5 years, r = 0.08 ÷ 12 ≈ 0.006667 and n = 60, giving a payment of $405.53 a month. The first payment splits into $133.33 interest and $272.20 principal. Over the full term you repay $24,331.67, of which $4,331.67 is interest — the true cost of borrowing on top of the $20,000 you received.",
      "Term length is the big trade-off. Stretching the same loan to 7 years lowers the payment to $311.72 but raises total interest to $6,184.84, while a 3-year term costs $626.73 a month and only $2,562.18 in interest. Paying extra principal, where your lender allows it without penalty, also cuts interest: an extra $50 a month on the 5-year loan clears it in about 53 months and saves roughly $590.",
    ],
    table: {
      caption: "Monthly payment and total interest on a $20,000 loan at 8%, by term",
      headers: ["Loan term", "Monthly payment (EMI)", "Total interest", "Total repaid"],
      rows: [
        ["3 years", "$626.73", "$2,562.18", "$22,562.18"],
        ["5 years", "$405.53", "$4,331.67", "$24,331.67"],
        ["7 years", "$311.72", "$6,184.84", "$26,184.84"],
      ],
    },
    faqs: [
      {
        q: "How do I calculate EMI on a loan?",
        a: "Use EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the annual rate divided by 12 as a decimal and n is the number of monthly payments. For example, $20,000 at 8% over 5 years gives r ≈ 0.006667, n = 60 and an EMI of $405.53.",
      },
      {
        q: "What is the EMI for a 500,000 loan in Pakistan?",
        a: "It depends on the rate and term your bank offers. At an illustrative 20% annual rate over 5 years, a Rs 500,000 loan has an EMI of about Rs 13,246.94 a month and total interest of about Rs 294,816.51. That rate is an example, not a bank quote — always check the APR and processing fees.",
      },
      {
        q: "How much interest will I pay on a $20,000 loan?",
        a: "At 8% over 5 years, a $20,000 loan costs $405.53 a month and $4,331.67 in total interest, so you repay $24,331.67 in all. Shortening the term to 3 years at the same rate cuts interest to $2,562.18, while stretching to 7 years raises it to $6,184.84.",
      },
      {
        q: "What is the difference between EMI and simple interest?",
        a: "An EMI loan charges interest on the shrinking balance, while simple or flat interest is charged on the original amount for the whole term. On $20,000 at 8% over 5 years, flat interest would be $8,000, but the amortising EMI loan costs $4,331.67. Same headline rate, very different cost — compare total repayable amounts.",
      },
    ],
    related: [
      "mortgage-calculator",
      "auto-loan-calculator",
      "amortization-calculator",
    ],
    accuracy:
      "Payments assume a fixed rate, monthly payments and no fees, insurance or prepayment penalties. Lender rounding and payment dates can shift the final instalment slightly, so confirm the exact schedule in your loan agreement.",
    sources: [
      "Consumer Financial Protection Bureau (CFPB)",
      "Federal Reserve",
      "State Bank of Pakistan",
    ],
  },

  "investment-calculator": {
    answer:
      "An investment calculator projects future value from an initial deposit, monthly contributions and an assumed annual return, compounding monthly. Starting with $5,000 and adding $200 a month at 8% for 20 years gives a projected $142,438.10, of which $53,000 is money contributed and $89,438.10 is growth.",
    intro: [
      "This investment calculator estimates how your money could grow with an initial deposit, regular monthly contributions and an assumed annual return. Enter your starting balance, how much you add each month, the return you expect and how many years you will stay invested, and this future value calculator shows the projected balance split into money you contributed and investment growth.",
      "As an investment return calculator it is best used for comparing plans rather than predicting markets: starting five years earlier versus contributing more each month, or a cautious 5% return versus an optimistic 10%. The same maths powers a SIP calculator, where a fixed amount is invested monthly into mutual funds. Because real returns arrive unevenly, run a conservative scenario as well as your expected one, and remember inflation and taxes reduce what the final figure will actually buy. Even a small monthly amount benefits from a long horizon, which is why the contribution and years inputs deserve as much attention as the return.",
    ],
    formulaHeading: "Investment return formula with monthly contributions",
    formula: [
      "The future value formula is FV = P × (1 + r)^n + PMT × [((1 + r)^n − 1) ÷ r]. P is the initial investment, PMT is the monthly contribution, r is the monthly return (annual return divided by 12, as a decimal) and n is the number of months. The first part grows your starting deposit; the second grows the stream of monthly contributions, each compounding from the month it is added.",
      "Starting with $5,000, adding $200 a month and assuming 8% a year for 20 years gives r ≈ 0.006667 and n = 240, so FV = $142,438.10. You contribute $53,000 of that and growth provides the other $89,438.10. Doubling the contribution to $400 a month lifts the projection to $260,242.18, while the starting $5,000 alone, with no contributions, would reach only $24,634.01.",
      "Time is the strongest input. The same $5,000 plus $200 a month at 8% reaches $47,687.41 after 10 years and $352,750.54 after 30 years, even though contributions only rise from $29,000 to $77,000. That gap is compounding: early contributions earn returns for decades. It also means the assumed return matters enormously over long periods, so test lower returns before relying on a projection.",
    ],
    table: {
      caption: "Projected value after 20 years at 8%, starting from $5,000, by monthly contribution",
      headers: ["Monthly contribution", "Total contributed", "Projected value", "Investment growth"],
      rows: [
        ["$100", "$29,000", "$83,536.06", "$54,536.06"],
        ["$200", "$53,000", "$142,438.10", "$89,438.10"],
        ["$300", "$77,000", "$201,340.14", "$124,340.14"],
        ["$500", "$125,000", "$319,144.22", "$194,144.22"],
      ],
    },
    faqs: [
      {
        q: "How much will my investment grow in 20 years?",
        a: "It depends on contributions and returns. Starting with $5,000 and adding $200 a month at an assumed 8% annual return, the projected value after 20 years is $142,438.10, from $53,000 contributed. The $5,000 alone with no contributions would grow to about $24,634.01 at the same return. Real markets will not return a steady 8%.",
      },
      {
        q: "What return do I need to double my money?",
        a: "It depends on the timeframe: doubling in 10 years needs about 7.18% a year, while doubling in 20 years needs only about 3.53% a year. The rule of 72 gives a quick estimate — divide 72 by the annual return to get the years to double, so 8% doubles money in roughly 9 years.",
      },
      {
        q: "How does a SIP calculator work in India?",
        a: "A SIP (systematic investment plan) invests a fixed amount monthly into a mutual fund, and the calculator compounds those instalments at an assumed return. Investing ₹10,000 a month at an assumed 12% for 10 years means ₹1,200,000 contributed and a projected value of about ₹2,300,387. The maths is currency-neutral; SIP returns are market-linked and never guaranteed.",
      },
      {
        q: "How much should I invest monthly for retirement?",
        a: "Work backwards from a target and timeframe. To reach $1,000,000 in 30 years at an assumed 8% return starting from zero takes about $670.98 a month; with only 20 years it takes about $1,697.73 a month. Your real target depends on spending, inflation, taxes and other income, so treat this as a starting estimate.",
      },
    ],
    related: [
      "compound-interest-calculator",
      "retirement-calculator",
      "paycheck-calculator",
    ],
    accuracy:
      "Projections assume a steady return compounded monthly and exclude taxes, fees and inflation. Actual investment returns fluctuate and can be negative, so the projected value is a planning illustration, not a guarantee of future results.",
    sources: [
      "Investor.gov (U.S. Securities and Exchange Commission)",
      "FINRA",
      "CFA Institute",
    ],
  },

  "amortization-calculator": {
    answer:
      "An amortization calculator builds the repayment schedule for a loan, splitting each fixed payment into interest and principal. A $100,000 loan at 5% over 10 years costs $1,060.66 a month and $27,278.62 in total interest; the first payment is $416.67 interest and $643.99 principal.",
    intro: [
      "This amortization calculator shows exactly how a loan is paid off over time. Enter the loan amount, annual interest rate and term, and this amortization schedule calculator works out the fixed monthly payment, total interest and total paid, plus a year-by-year loan amortization table showing how much interest and principal you pay each year and the balance still owed. It works for a mortgage, personal loan, auto loan or any other fixed-rate borrowing repaid in equal monthly instalments.",
      "The schedule explains why balances fall slowly at first: early payments are mostly interest because interest is charged on the full balance, and the principal share grows as the balance shrinks. If you are looking for a mortgage amortization calculator with extra payments, note that this tool models the standard schedule without extras — extra principal payments still cut total interest and shorten the loan, and comparing a shorter term here shows the scale of interest you could save.",
    ],
    formulaHeading: "How an amortization schedule is calculated",
    formula: [
      "First the fixed monthly payment is found with M = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r the monthly rate and n the number of payments. Then each month repeats three steps: interest = current balance × r, principal = payment − interest, and the new balance = old balance − principal. Repeating this until the balance reaches zero builds the full amortization schedule.",
      "For a $100,000 loan at 5% over 10 years, the payment is $1,060.66 a month. The first payment splits into $416.67 interest and $643.99 principal, leaving a balance of $99,356.01. Across year one you pay $4,820.42 in interest and $7,907.44 in principal, ending the year owing $92,092.56. By the final year, interest is only $338.11 of the $12,727.86 paid.",
      "Long, high-rate loans stay interest-heavy far longer: on a $300,000 mortgage at 6.5% over 30 years, principal does not overtake interest in a single payment until month 233, over 19 years in. Extra principal payments attack this directly, because every extra dollar reduces the balance that future interest is charged on. Even modest extras early in the term save disproportionately more interest than the same extras near the end.",
    ],
    table: {
      caption: "Year-by-year amortization snapshot: $100,000 loan at 5% over 10 years",
      headers: ["Year", "Interest paid", "Principal paid", "Balance at year end"],
      rows: [
        ["Year 1", "$4,820.42", "$7,907.44", "$92,092.56"],
        ["Year 2", "$4,415.86", "$8,312.00", "$83,780.56"],
        ["Year 5", "$3,073.70", "$9,654.16", "$56,204.87"],
        ["Year 10", "$338.11", "$12,389.75", "$0.00"],
      ],
    },
    faqs: [
      {
        q: "What is an amortization schedule?",
        a: "An amortization schedule is a table showing how each loan payment splits between interest and principal, and the balance remaining after it. Early payments are mostly interest because the balance is largest; later payments are mostly principal. This calculator summarises the schedule year by year for any loan amount, rate and term.",
      },
      {
        q: "When does principal overtake interest in my payments?",
        a: "It depends on the rate and term. On a $100,000 loan at 5% over 10 years, principal already beats interest in the first payment ($643.99 versus $416.67). On a $300,000 mortgage at 6.5% over 30 years, principal only overtakes interest at month 233, about 19 years and 5 months in.",
      },
      {
        q: "How do I read an amortization table?",
        a: "Each row covers one year: interest paid, principal paid and the balance at year end. The interest and principal columns add up to 12 monthly payments — for example $4,820.42 plus $7,907.44 in year one of a $100,000 loan at 5%. Watch the principal column grow and the balance column shrink as the loan ages.",
      },
      {
        q: "Can I pay off my mortgage 5 years early with extra payments?",
        a: "Yes, if your lender applies extras to principal without penalty. On a $300,000 mortgage at 6.5% over 30 years, paying $2,025.62 instead of $1,896.20 — an extra $129.42 a month — clears the loan in 25 years and saves about $74,947 in interest. This calculator shows the standard schedule, so it has no extra-payment field.",
      },
    ],
    related: [
      "mortgage-calculator",
      "loan-calculator",
      "refinance-calculator",
    ],
    accuracy:
      "The schedule assumes a fixed rate, equal monthly payments and no extra payments, fees or escrow amounts. Lender payment dates and rounding can shift individual rows slightly, so use your lender's statement for the exact payoff figure.",
    sources: [
      "Consumer Financial Protection Bureau (CFPB)",
      "Federal Reserve",
      "Freddie Mac",
    ],
  },
};
