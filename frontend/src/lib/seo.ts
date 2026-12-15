export interface PageSeo {
  title: string;
  description: string;
  keywords: string[];
}

export const homeSeo: PageSeo = {
  title: "TryCalcsHub — Free Online Calculators for Finance, Health & Math",
  description:
    "Use 25+ free online calculators for mortgage, loan, compound interest, BMI, TDEE calorie, percentage, GPA, and date math. Fast, private, and no sign-up.",
  keywords: [
    "free online calculators",
    "online calculator",
    "finance calculator",
    "health calculator",
    "math calculator",
    "mortgage calculator",
    "bmi calculator",
    "percentage calculator",
    "compound interest calculator",
    "calorie calculator",
  ],
};

export const calculatorSeoBySlug: Record<string, PageSeo> = {
  "mortgage-calculator": {
    title: "Mortgage Calculator — Monthly Payment, Interest & Amortization",
    description:
      "Calculate your monthly mortgage payment, total interest, and yearly amortization schedule. Estimate home loan payments with down payment and term.",
    keywords: [
      "mortgage calculator",
      "monthly mortgage payment calculator",
      "home loan calculator",
      "mortgage amortization calculator",
      "house payment estimator",
    ],
  },
  "compound-interest-calculator": {
    title: "Compound Interest Calculator — Growth & Monthly Contributions",
    description:
      "Calculate compound interest with monthly contributions and compounding frequency. See how your savings and investments grow over time.",
    keywords: [
      "compound interest calculator",
      "compound interest with monthly contributions",
      "savings growth calculator",
      "investment compounding calculator",
      "future value calculator",
    ],
  },
  "loan-calculator": {
    title: "Loan Calculator — Monthly Payment, Total Interest & Payoff",
    description:
      "Estimate monthly payments, total interest, and payoff schedule for personal, business, or fixed-rate loans in seconds.",
    keywords: [
      "loan calculator",
      "loan payment calculator",
      "personal loan calculator",
      "monthly loan payment",
      "loan interest calculator",
    ],
  },
  "investment-calculator": {
    title: "Investment Calculator — Future Value & Return Estimator",
    description:
      "Project your investment portfolio value with initial deposit, recurring monthly contributions, and expected annual return rate.",
    keywords: [
      "investment calculator",
      "investment growth calculator",
      "portfolio return calculator",
      "future value investment",
      "wealth projection calculator",
    ],
  },
  "amortization-calculator": {
    title: "Amortization Calculator — Loan Payment Schedule & Principal Split",
    description:
      "Generate a clear loan amortization schedule showing yearly principal, interest paid, and remaining balance over your loan term.",
    keywords: [
      "amortization calculator",
      "loan amortization schedule",
      "principal and interest calculator",
      "amortization table",
      "loan payoff schedule",
    ],
  },
  "auto-loan-calculator": {
    title: "Auto Loan Calculator — Monthly Car Payment & Interest",
    description:
      "Calculate your monthly car payment, total loan interest, and total vehicle cost with down payment, trade-in, and loan term.",
    keywords: [
      "auto loan calculator",
      "car payment calculator",
      "car loan calculator",
      "monthly car payment",
      "vehicle financing calculator",
    ],
  },
  "mortgage-affordability-calculator": {
    title: "Home Affordability Calculator — How Much House Can I Afford?",
    description:
      "Find out how much house you can afford based on annual income, monthly debts, down payment, and current mortgage interest rates.",
    keywords: [
      "how much house can i afford",
      "mortgage affordability calculator",
      "home affordability calculator",
      "house budget calculator",
      "DTI mortgage calculator",
    ],
  },
  "refinance-calculator": {
    title: "Mortgage Refinance Calculator — Monthly Savings & Break-Even",
    description:
      "Compare your current mortgage with a new refinance rate to see monthly savings, lifetime interest difference, and break-even point.",
    keywords: [
      "refinance calculator",
      "mortgage refinance calculator",
      "refinance break even calculator",
      "refinance savings estimator",
      "home loan refinance",
    ],
  },
  "retirement-calculator": {
    title: "Retirement Calculator — Nest Egg & 401(k) Savings Projection",
    description:
      "Estimate your retirement savings nest egg at your target retirement age with monthly contributions and compound growth.",
    keywords: [
      "retirement calculator",
      "401k calculator",
      "retirement savings calculator",
      "nest egg calculator",
      "retirement planning tool",
    ],
  },
  "paycheck-calculator": {
    title: "Paycheck Calculator — Net Take-Home Pay After Taxes",
    description:
      "Estimate your net take-home paycheck after tax deductions from annual salary or hourly pay across pay periods.",
    keywords: [
      "paycheck calculator",
      "take home pay calculator",
      "net pay calculator",
      "salary after taxes calculator",
      "income tax paycheck estimator",
    ],
  },
  "bmi-calculator": {
    title: "BMI Calculator — Body Mass Index & Healthy Weight Range",
    description:
      "Calculate your Body Mass Index (BMI) in metric or imperial units and see your weight category and healthy BMI range.",
    keywords: [
      "bmi calculator",
      "body mass index calculator",
      "bmi calculator for men and women",
      "healthy weight range",
      "bmi chart calculator",
    ],
  },
  "calorie-calculator": {
    title: "Calorie & TDEE Calculator — Daily Maintenance & Weight Loss",
    description:
      "Calculate your daily calorie needs (TDEE) and BMR based on age, height, weight, and activity level for weight loss or maintenance.",
    keywords: [
      "calorie calculator",
      "tdee calculator",
      "daily calorie needs calculator",
      "maintenance calories calculator",
      "weight loss calorie deficit",
    ],
  },
  "body-fat-calculator": {
    title: "Body Fat Calculator — US Navy Method Body Fat Percentage",
    description:
      "Estimate your body fat percentage and lean body mass using the US Navy tape-measure method in seconds.",
    keywords: [
      "body fat calculator",
      "body fat percentage calculator",
      "us navy body fat calculator",
      "lean body mass calculator",
      "body composition estimator",
    ],
  },
  "ideal-weight-calculator": {
    title: "Ideal Weight Calculator — Devine Formula & Healthy Range",
    description:
      "Find your ideal body weight based on height and gender using the Devine formula and healthy BMI weight range.",
    keywords: [
      "ideal weight calculator",
      "ideal body weight by height",
      "healthy weight calculator",
      "devine formula weight",
      "target weight calculator",
    ],
  },
  "percentage-calculator": {
    title: "Percentage Calculator — Percent Of, Increase & Decrease",
    description:
      "Solve percentage problems instantly: find what is X percent of Y, percentage increase, percentage decrease, and percent change.",
    keywords: [
      "percentage calculator",
      "what is x percent of y",
      "percentage increase calculator",
      "percentage decrease calculator",
      "percent change calculator",
    ],
  },
  "area-calculator": {
    title: "Area & Square Footage Calculator — Rectangle, Circle & Triangle",
    description:
      "Calculate the area and square footage of rectangles, circles, triangles, and trapezoids for math, DIY, and construction.",
    keywords: [
      "area calculator",
      "square footage calculator",
      "circle area calculator",
      "triangle area calculator",
      "surface area math",
    ],
  },
  "volume-calculator": {
    title: "Volume Calculator — Box, Cylinder, Sphere & Cone",
    description:
      "Calculate the 3D volume of rectangular boxes, cylinders, spheres, and cones quickly in cubic units.",
    keywords: [
      "volume calculator",
      "cylinder volume calculator",
      "cubic feet calculator",
      "sphere volume calculator",
      "box volume calculator",
    ],
  },
  "ratio-calculator": {
    title: "Ratio Calculator — Simplify, Scale & Solve Proportions",
    description:
      "Simplify ratios to lowest terms, scale proportions up or down, and solve missing values in any A:B ratio.",
    keywords: [
      "ratio calculator",
      "proportion calculator",
      "simplify ratio calculator",
      "aspect ratio calculator",
      "ratio solver",
    ],
  },
  "scientific-calculator": {
    title: "Scientific Calculator — Trigonometry, Logs & Exponents",
    description:
      "Free online scientific calculator for trigonometry (sin, cos, tan), logarithms, powers, roots, and everyday math.",
    keywords: [
      "scientific calculator",
      "online scientific calculator",
      "trigonometry calculator",
      "sin cos tan calculator",
      "logarithm calculator",
    ],
  },
  "tip-calculator": {
    title: "Tip Calculator — Gratuity, Total Bill & Split Per Person",
    description:
      "Calculate restaurant tip amount, total bill, and exact per-person split in seconds for any group size.",
    keywords: [
      "tip calculator",
      "bill splitter calculator",
      "gratuity calculator",
      "split bill per person",
      "restaurant tip calculator",
    ],
  },
  "age-calculator": {
    title: "Age Calculator — Exact Age in Years, Months & Days",
    description:
      "Calculate your exact chronological age in years, months, and days from your date of birth, plus days until your next birthday.",
    keywords: [
      "age calculator",
      "exact age calculator",
      "date of birth age calculator",
      "chronological age calculator",
      "birthday countdown",
    ],
  },
  "gpa-calculator": {
    title: "GPA Calculator — Weighted College & High School GPA",
    description:
      "Calculate your semester or cumulative GPA (CGPA) from course letter grades and credit hours accurately.",
    keywords: [
      "gpa calculator",
      "cgpa calculator",
      "college gpa calculator",
      "weighted gpa calculator",
      "grade point average calculator",
    ],
  },
  "discount-calculator": {
    title: "Discount Calculator — Percent Off, Sale Price & Savings",
    description:
      "Calculate the final sale price and total money saved on any percent-off discount while shopping.",
    keywords: [
      "discount calculator",
      "percent off calculator",
      "sale price calculator",
      "price after discount",
      "shopping savings calculator",
    ],
  },
  "unit-converter": {
    title: "Unit Converter — Length, Weight & Temperature Conversion",
    description:
      "Convert metric and imperial units for length, weight, and temperature (km to miles, kg to lbs, Celsius to Fahrenheit).",
    keywords: [
      "unit converter",
      "metric to imperial converter",
      "length weight temperature converter",
      "km to miles converter",
      "kg to lbs converter",
    ],
  },
  "date-calculator": {
    title: "Date Calculator — Days Between Two Dates & Duration",
    description:
      "Count the exact number of days, weeks, and months between two calendar dates for planning and deadlines.",
    keywords: [
      "date calculator",
      "days between dates calculator",
      "date duration calculator",
      "day counter",
      "time between two dates",
    ],
  },
};
