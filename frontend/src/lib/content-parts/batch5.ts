import type { CalcContent } from "../content";

export const batch5: Record<string, CalcContent> = {
  "age-calculator": {
    answer:
      "An age calculator finds your exact age by comparing your date of birth with a chosen date, counting completed years first, then remaining months and days. For example, someone born on 15 June 1995 was 31 years, 5 months and 20 days old on 5 December 2026, having lived 11,496 days.",
    intro: [
      "This age calculator works from your date of birth, so it gives your exact age in years, months and days rather than a rough figure based only on the year you were born. Enter your birth date, keep today's date or change the 'age at' date, and you also get your total days, weeks and hours lived. That makes it useful for checking a milestone birthday, seeing how many days you have lived, or confirming an age before filling in a form.",
      "An exact age calculator is especially helpful when a single day matters, such as school admission, insurance, sports categories or job eligibility with a fixed cut-off date. Because the calculation uses real calendar dates, leap years and months of different lengths are handled automatically. You can also set the 'age at' date in the future to see how old you will be on a specific date, such as an exam, wedding or retirement date.",
    ],
    formulaHeading: "Exact Age Calculator by Date of Birth: How It Works",
    formula: [
      "The method is calendar subtraction. First subtract the birth year from the 'age at' year, then adjust for months and days: if the day of the month has not yet been reached, borrow the number of days in the previous month; if the birth month has not yet been reached in the year, subtract one year and add twelve months. Total days lived is simply the difference between the two dates, total weeks is that figure divided by seven and rounded down, and total hours is total days multiplied by 24.",
      "Worked example: born 15 June 1995, age at 5 December 2026. The year difference is 31, five full months are completed by 15 November, and the remaining days from 15 November to 5 December are 20. So the exact age is 31 years, 5 months and 20 days. The same dates are 11,496 days apart, which is 1,642 full weeks or 275,904 hours.",
      "For most official purposes, only completed years count: you are 31 from your 31st birthday until the day before your 32nd, even though your exact age keeps changing daily. When a form or advertisement gives a cut-off date, set that date as the 'age at' date instead of using today, and check whether the rules say age must be below, above, or not more than a stated limit on that day.",
    ],
    table: {
      caption: "Age milestones example: born 15 June 2000",
      headers: ["Milestone birthday", "Date reached", "Total days lived"],
      rows: [
        ["1st birthday", "15 June 2001", "365"],
        ["5th birthday", "15 June 2005", "1,826"],
        ["10th birthday", "15 June 2010", "3,652"],
        ["18th birthday", "15 June 2018", "6,574"],
        ["21st birthday", "15 June 2021", "7,670"],
        ["30th birthday", "15 June 2030", "10,957"],
      ],
    },
    faqs: [
      {
        q: "How old am I if I was born in 2000?",
        a: "You turn 26 during 2026: you are 25 before your birthday in 2026 and 26 on or after it. For example, someone born on 15 June 2000 turned 26 on 15 June 2026, having lived 9,496 days. Enter your exact birth date above for your precise age in years, months and days.",
      },
      {
        q: "How do I calculate my exact age in days?",
        a: "Subtract your date of birth from the date you want to measure to, counting real calendar days including leap days. Do not multiply your age in years by 365, because leap years add extra days. This calculator shows total days lived automatically; for example, 15 June 1995 to 5 December 2026 is 11,496 days.",
      },
      {
        q: "How many days until my next birthday?",
        a: "Count the days from today to your next birthday date, using next year's date if this year's birthday has passed. For example, from 5 December 2026 to a 15 June birthday in 2027 is 192 days. You can check any such gap with the date calculator by entering today as the start date and your birthday as the end date.",
      },
      {
        q: "How do I calculate age for government job eligibility in Pakistan or India?",
        a: "Use the cut-off date stated in the job advertisement, not today's date: enter your date of birth above and set the 'age at' date to that cut-off date. Then compare your completed years with the minimum and maximum limits, and check the advertisement for any age relaxation for your category, because those rules vary by post and department.",
      },
    ],
    related: ["date-calculator", "bmi-calculator", "percentage-calculator"],
    accuracy:
      "Ages are calculated from calendar dates only, without time of birth or time zone, so a result can differ by a day from a legal or official determination made at a specific hour. Always follow the cut-off and rounding rules in the official notice for eligibility decisions.",
    sources: [
      "ISO 8601 date representation standard",
      "Gregorian calendar leap-year rules",
      "Official recruitment advertisement for the post applied for",
    ],
  },

  "gpa-calculator": {
    answer:
      "A GPA calculator finds your grade point average by multiplying each course grade's points by its credit hours, adding those products, and dividing by total credits. For example, grades A (3 credits), B+ (3), A (4) and B (3) give 46.9 grade points over 13 credits, a GPA of 3.61 on a 4.0 scale.",
    intro: [
      "This GPA calculator gives your weighted grade point average on the standard 4.0 scale from up to four courses. Pick each course grade, enter its credit hours, and leave any unused course at zero credits. Because credits weight the result, an A in a four-credit course lifts your GPA more than an A in a one-credit course, which is exactly how a college GPA calculator should behave.",
      "Use it to check a semester result before official grades are published, test how one grade change would move your average, or plan the grades you need next term. A cumulative GPA calculator uses the same formula across every course you have taken: total grade points from all terms divided by total credits from all terms. This tool handles four courses at a time, so for a cumulative figure, add up each term's grade points and credits first, then divide. It is also a quick way to compare two possible grade outcomes before results day arrives.",
    ],
    formulaHeading: "College GPA Calculator Formula and Cumulative GPA",
    formula: [
      "GPA = total grade points ÷ total credit hours, where grade points for one course = grade value × credits. On this calculator's 4.0 scale, A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, D = 1.0 and F = 0.0. Credits are the weight: a course with more credit hours influences the average more, so improving a high-credit course is usually the fastest way to raise a GPA.",
      "Worked example, using the default courses: A for 3 credits gives 4.0 × 3 = 12.0 points, B+ for 3 credits gives 3.3 × 3 = 9.9, A for 4 credits gives 4.0 × 4 = 16.0, and B for 3 credits gives 3.0 × 3 = 9.0. The total is 46.9 grade points over 13 credits, and 46.9 ÷ 13 = 3.61. The calculator also shows total credits, total grade points and the nearest letter equivalent.",
      "To interpret the result, remember that a GPA is an average, not a percentage: 3.61 sits between B+ (3.3) and A− (3.7), closer to A−. For cumulative GPA, never average your semester GPAs directly unless every term had equal credits; instead sum all grade points and all credits across terms and divide once. Early terms matter most, because later credits are averaged over a larger total and move the figure less.",
    ],
    table: {
      caption: "Grade points used by this GPA calculator (4.0 scale)",
      headers: ["Letter grade", "Grade points", "Example: points for a 3-credit course"],
      rows: [
        ["A", "4.0", "12.0"],
        ["A−", "3.7", "11.1"],
        ["B+", "3.3", "9.9"],
        ["B", "3.0", "9.0"],
        ["B−", "2.7", "8.1"],
        ["C+", "2.3", "6.9"],
        ["C", "2.0", "6.0"],
        ["D", "1.0", "3.0"],
        ["F", "0.0", "0.0"],
      ],
    },
    faqs: [
      {
        q: "What GPA do I need for a scholarship?",
        a: "There is no single figure, because each scholarship sets its own minimum. Many merit scholarships ask for at least 3.0, and competitive ones often expect 3.5 or higher, sometimes alongside test scores or activities. Check the provider's stated requirement and whether it uses semester or cumulative GPA, then test your courses above to see where you stand.",
      },
      {
        q: "How do I convert CGPA to percentage in India or Pakistan?",
        a: "Formulas vary by board and university, so use your institution's official conversion. A common Indian school formula is percentage = CGPA × 9.5, so a CGPA of 8.5 gives 80.75%. Some universities in Pakistan use GPA ÷ 4 × 100, which would make 3.61 equal 90.25%, but others publish their own table. This calculator reports GPA only and does not convert CGPA to percentage.",
      },
      {
        q: "How many credits do I need to raise my GPA?",
        a: "It depends on how many credits you already have. For example, a 3.0 GPA over 60 credits plus 15 new credits of straight A grades becomes (180 + 60) ÷ 75 = 3.20. Reaching 3.5 from that starting point would need 60 further credits of A grades, which is why raising a cumulative GPA gets harder over time.",
      },
      {
        q: "How do I calculate my cumulative GPA across semesters?",
        a: "Add the grade points from every semester together, add all the credit hours together, then divide total points by total credits. Do not simply average the semester GPAs unless each semester had the same credits. You can work out each term of up to four courses with this calculator, note its grade points and credits, and combine the terms.",
      },
    ],
    related: ["percentage-calculator", "age-calculator", "scientific-calculator"],
    accuracy:
      "GPA scales vary by institution: some use 4.0, others 5.0 or 10.0, and weighted scales add points for advanced courses, which this unweighted calculator does not. Only the grades listed above are supported, so confirm your school's scale and rounding before relying on the result.",
    sources: [
      "Your institution's official grading policy",
      "College Board guidance on GPA",
      "CBSE CGPA conversion guidance, where applicable",
    ],
  },

  "discount-calculator": {
    answer:
      "A discount calculator finds the sale price by multiplying the original price by one minus the discount rate: sale price = original price × (1 − discount ÷ 100). For example, 25% off an $80 item gives $80 × 0.75 = $60, so you save $20 before any sales tax is added.",
    intro: [
      "This discount calculator works as a sale price calculator and a percent off calculator in one: enter the original price and the discount percentage to see the sale price and exactly how much you save. Add an optional sales tax rate and it also shows the tax amount and your final total, with tax applied to the discounted price, which is how most shops charge it.",
      "It is handy in a store or while shopping online when a tag shows a percentage but not the final price, when comparing two offers such as 30% off one item versus a fixed amount off another, or when checking that a checkout total is correct. Because the saving grows with the original price, the same percentage can mean very different amounts of money, so checking the actual sale price before you buy is always worthwhile. That check takes seconds and can prevent overpaying when a promotion is less generous than it first looks.",
    ],
    formulaHeading: "Sale Price Calculator: The Percent Off Formula",
    formula: [
      "Sale price = original price × (1 − discount ÷ 100), and savings = original price − sale price. The term in brackets is the fraction of the price you still pay: 25% off means you pay 75%, so multiply by 0.75. To find the discount percentage when you know both prices, use discount % = (original − sale) ÷ original × 100. To recover the original price from a sale price, divide by the fraction paid: original = sale ÷ (1 − discount ÷ 100).",
      "Worked example: an $80 item at 25% off costs $80 × 0.75 = $60, saving $20. If 8% sales tax applies, tax is charged on the $60 sale price, adding $4.80 for a final total of $64.80. This calculator follows that order: discount first, then tax on the reduced price. Enter a tax rate of zero if prices already include tax or no tax applies.",
      "Stacked discounts do not add up: 20% off followed by an extra 10% off is not 30% off. On $100, the first discount gives $80 and the second takes 10% of $80, leaving $72, an effective discount of 28%. This calculator takes one discount at a time, so for stacked offers either run it twice, using the first sale price as the new original price, or enter the combined effective percentage.",
    ],
    table: {
      caption: "Discount examples on an original price of $120",
      headers: ["Discount", "Sale price", "You save"],
      rows: [
        ["10% off", "$108.00", "$12.00"],
        ["20% off", "$96.00", "$24.00"],
        ["25% off", "$90.00", "$30.00"],
        ["30% off", "$84.00", "$36.00"],
        ["50% off", "$60.00", "$60.00"],
        ["75% off", "$30.00", "$90.00"],
      ],
    },
    faqs: [
      {
        q: "How much is 30% off $120?",
        a: "30% off $120 is $84, a saving of $36. The calculation is $120 × (1 − 0.30) = $120 × 0.70 = $84, because a 30% discount means you pay 70% of the original price. Enter 120 and 30 above to see the sale price and saving, and add a tax rate if you need the final total.",
      },
      {
        q: "Can I stack two discounts?",
        a: "Yes, if the store allows it, but the percentages multiply rather than add. For example, 20% off then 10% off a $100 item gives $100 × 0.80 × 0.90 = $72, an effective 28% discount, not 30%. This calculator takes one discount at a time, so run it twice or enter the combined 28%.",
      },
      {
        q: "What is the final price after 20% off and tax?",
        a: "Apply the discount first, then tax on the reduced price. For example, an $80 item at 20% off costs $64, and 8% tax on $64 adds $5.12, giving a final price of $69.12. Your own tax rate may differ, so enter it in the optional tax field above to get your exact total.",
      },
      {
        q: "How do I find the original price after a discount?",
        a: "Divide the sale price by the fraction of the price you paid. If an item costs $84 after 30% off, you paid 70%, so the original price was $84 ÷ 0.70 = $120. Do not add 30% to $84, because that gives $109.20, which is wrong: the discount was calculated on the larger original price.",
      },
    ],
    related: ["percentage-calculator", "tip-calculator", "unit-converter"],
    accuracy:
      "Results are rounded to cents, and real checkout totals can differ by a cent depending on how a store rounds each item. Tax rules, coupon conditions and whether tax applies before or after a discount vary by place and retailer, so check the final receipt.",
    sources: [
      "U.S. Federal Trade Commission pricing guidance",
      "State and local sales tax authorities",
    ],
  },

  "unit-converter": {
    answer:
      "A unit converter changes a measurement between units of the same kind by multiplying by a fixed conversion factor. This converter covers length, weight and temperature; for example, to convert kilograms to pounds multiply by 2.20462, so 70 kg × 2.20462 = 154.32 lb, and 10 km equals 6.2137 miles.",
    intro: [
      "This unit converter handles the conversions people need most often: length, weight and temperature, between metric and imperial units. As a length converter it covers metres, kilometres, miles, feet, inches and centimetres; for weight it covers kilograms, grams, pounds and ounces; and for temperature, Celsius, Fahrenheit and Kelvin. Pick a category, enter a value, choose the from and to units, and the converted value updates instantly.",
      "Typical uses include a kg to lbs converter check for luggage or body weight, an inches to cm converter check for screen sizes, clothing or height, and converting road distances between kilometres and miles when travelling. Choose units from the same category, because length cannot convert to weight. Volume and area are not included in this tool, so conversions such as gallons to litres or marla to square feet are explained in the questions below using standard factors. Keeping the from and to units straight matters most, because reversing them gives the reciprocal answer instead of the conversion you wanted.",
    ],
    formulaHeading: "Length Converter and Kg to Lbs Converter Factors",
    formula: [
      "Most conversions use exact defined factors through a base unit. For length, 1 inch = 2.54 centimetres exactly, 1 foot = 30.48 centimetres, and 1 mile = 1,609.344 metres. For weight, 1 pound = 0.45359237 kilograms exactly, so 1 kilogram = 2.20462 pounds and 1 ounce = 28.3495 grams. This converter multiplies your value by the from-unit's factor and divides by the to-unit's factor, which is why converting there and back returns the original value apart from rounding.",
      "Worked example: a height of 5 feet 6 inches is 5 × 12 + 6 = 66 inches, and 66 × 2.54 = 167.64 centimetres, or 1.6764 metres. In the tool, choose length, enter 66, and convert inches to centimetres. Similarly, the default conversion shows 10 kilometres = 6.2137 miles, because 10,000 metres ÷ 1,609.344 = 6.2137.",
      "Temperature is the exception because the scales have different zero points, so it needs a formula rather than a simple factor: Fahrenheit = Celsius × 9/5 + 32, and Celsius = (Fahrenheit − 32) × 5/9. For example, 20°C = 68°F and 100°F = 37.78°C. Kelvin is Celsius plus 273.15. For everyday use, two decimal places are plenty; keep more digits only for technical or scientific work.",
    ],
    table: {
      caption: "Common unit conversions used by this converter",
      headers: ["Conversion", "Factor or result"],
      rows: [
        ["1 inch to centimetres", "2.54 cm"],
        ["1 foot to centimetres", "30.48 cm"],
        ["1 mile to kilometres", "1.609344 km"],
        ["1 kilometre to miles", "0.621371 mi"],
        ["1 kilogram to pounds", "2.20462 lb"],
        ["1 pound to kilograms", "0.453592 kg"],
        ["1 ounce to grams", "28.3495 g"],
        ["0°C to Fahrenheit", "32°F"],
        ["100°C to Fahrenheit", "212°F"],
      ],
    },
    faqs: [
      {
        q: "How many cm is 5 feet 6 inches?",
        a: "5 feet 6 inches is 167.64 cm. First convert to inches: 5 × 12 + 6 = 66 inches, then multiply by the exact factor 2.54 cm per inch, giving 66 × 2.54 = 167.64 cm, which is 1.6764 metres. In this converter, choose length, enter 66, and convert inches to centimetres.",
      },
      {
        q: "What is 1 marla in square feet?",
        a: "In Pakistan, 1 marla = 272.25 square feet, so a 5 marla plot is 1,361.25 square feet, about 126.46 square metres. Area units are not part of this converter, which covers length, weight and temperature, so use the factor manually and confirm the marla definition in your land records, as local practice can differ.",
      },
      {
        q: "How many litres are in a gallon?",
        a: "It depends on which gallon: 1 US gallon = 3.785 litres, while 1 imperial gallon, used in the UK, = 4.546 litres. That difference of about 0.76 litres matters for fuel and recipes, so check which gallon your source means. Volume is not included in this converter, so multiply litres by the matching factor manually.",
      },
      {
        q: "How do I convert tola to grams?",
        a: "Multiply by 11.664: 1 tola = 11.664 grams, so 10 tola of gold weighs 116.64 grams. Tola is not one of this converter's weight units, which are kilograms, grams, pounds and ounces, so do the multiplication manually, or convert the gram result to ounces above if you need it in imperial units.",
      },
    ],
    related: ["area-calculator", "volume-calculator", "ratio-calculator"],
    accuracy:
      "Length and weight factors are exact international definitions, but displayed results are rounded, so converting back and forth can differ in the last decimal place. Regional units such as marla and tola follow local conventions, so confirm the definition used in your documents before relying on those factors.",
    sources: [
      "National Institute of Standards and Technology (NIST)",
      "Bureau International des Poids et Mesures, SI Brochure",
    ],
  },

  "date-calculator": {
    answer:
      "A date calculator finds the time between two dates by subtracting the start date from the end date in calendar days, then expressing that span in weeks, months, years and business days. For example, 1 January 2024 to 5 December 2026 is 1,069 days, which is 152.7 weeks and 764 business days.",
    intro: [
      "This date calculator is a days between dates calculator: enter a start date and an end date to see the total days between them, plus the same span in weeks, years and months, business days and hours. It works for planning deadlines, counting down to an event, working out how long a project or contract lasts, or checking the gap between two appointments without counting weeks on a calendar by hand.",
      "As a date duration calculator it uses real calendar dates, so leap years and months of 28 to 31 days are handled correctly rather than assuming every month has 30 days. The end date must be on or after the start date, and the result is the difference between the dates, so the start date itself is not counted: from 1 January to 2 January is one day. Business days are counted Monday to Friday, excluding the start date. That clarity helps when a deadline, notice period or payment date depends on the exact count.",
    ],
    formulaHeading: "Days Between Dates Calculator and Date Duration Method",
    formula: [
      "The core calculation is end date minus start date, counted in whole calendar days. Weeks are total days divided by seven, hours are total days multiplied by 24, and the years-and-months figure is worked out on the calendar: full years first, then full months, adjusting when the end day of the month is earlier than the start day. That is why the months figure is labelled approximate, since calendar months have different lengths and a span of 30 days is not always one month.",
      "Worked example, using the default dates: 1 January 2024 to 5 December 2026 is 1,069 days. Dividing by seven gives 152.7 weeks, multiplying by 24 gives 25,656 hours, and the calendar duration is 2 years and 11 months. Counting only Mondays to Fridays after the start date gives 764 business days. The period includes 29 February 2024, a leap day, which is counted automatically.",
      "Two interpretation points matter. First, if you need an inclusive count that includes both the first and last day, such as hotel nights versus days of a trip or leave days including both ends, add one to the day total. Second, business days here exclude weekends only; public holidays are not removed, so subtract any holidays in your range yourself when planning working time, delivery dates or notice periods.",
    ],
    table: {
      caption: "Days in each month and leap years",
      headers: ["Months", "Days"],
      rows: [
        ["January, March, May, July, August, October, December", "31"],
        ["April, June, September, November", "30"],
        ["February in a normal year", "28"],
        ["February in a leap year", "29"],
        ["Whole normal year", "365"],
        ["Whole leap year", "366"],
      ],
    },
    faqs: [
      {
        q: "What date is 90 days from today?",
        a: "Count 90 calendar days forward from today's date, moving through the actual month lengths. For example, 90 days after 1 January 2026 is 1 April 2026, because January, February and March 2026 together span 90 days. This calculator measures between two dates rather than adding days, so enter today and your target date above to verify the gap is 90 days.",
      },
      {
        q: "How many weeks until Christmas?",
        a: "Find the days between today and 25 December, then divide by seven. For example, if Christmas Day is 70 days away, that is exactly 10 weeks; if it is 65 days away, that is about 9.3 weeks. Enter today as the start date and 25 December as the end date above, and use next year's Christmas if this year's has passed.",
      },
      {
        q: "How do I calculate working days between dates, including holidays?",
        a: "Start with the business days figure above, which counts Mondays to Fridays after the start date, then subtract any public holidays that fall on weekdays in your range, because holidays are not excluded automatically. For example, the default range shows 764 business days before holidays. Also decide whether your workplace counts both the first and last day.",
      },
      {
        q: "What day of the week was I born?",
        a: "Check your birth date against a calendar for that year, since the weekday depends on the exact date, including leap years. For example, 15 June 1995 was a Thursday. This calculator reports the time between two dates and does not show weekdays, so use a phone or online calendar for your birth date, then use the age calculator for your exact age.",
      },
    ],
    related: ["age-calculator", "percentage-calculator", "unit-converter"],
    accuracy:
      "Calculations use whole calendar dates without times or time zones, so spans crossing daylight saving changes are still counted in days, not exact hours. Business days exclude weekends only, not public holidays, and the years-and-months figure is approximate because month lengths vary.",
    sources: [
      "ISO 8601 date representation standard",
      "Gregorian calendar leap-year rules",
      "U.S. Naval Observatory calendar information",
    ],
  },
};
