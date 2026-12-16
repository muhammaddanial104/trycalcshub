import type { CalcContent } from "../content";

export const batch3: Record<string, CalcContent> = {
  "bmi-calculator": {
    answer:
      "A BMI calculator estimates body mass index from weight and height using BMI = weight (kg) ÷ height (m)². For example, 70 kg at 175 cm (1.75 m) gives 70 ÷ 3.0625 = 22.9, which falls in the WHO healthy-weight range of 18.5–24.9. It is a screening estimate, not a body-fat measurement.",
    intro: [
      "This BMI calculator gives you a quick, free way to check where your weight sits for your height. Enter your weight in kilograms and your height in centimetres, and the body mass index calculator returns your BMI, your WHO weight category, and the healthy weight range for your height. It works the same as a BMI calculator for women and a BMI calculator for men, because the adult formula and the standard categories do not change by sex.",
      "BMI is widely used by doctors, researchers and health organisations as a first screening step, not as a diagnosis. It cannot tell muscle from fat, and it does not show where fat is stored, so two people with the same BMI can have quite different health profiles. Use the result as a starting point, then consider waist size, fitness, medical history and professional advice before making decisions about your weight or health. That context matters more than chasing a single decimal place on the scale each morning.",
    ],
    formulaHeading: "How to Calculate BMI Manually: The Body Mass Index Formula",
    formula: [
      "The body mass index formula is BMI = weight in kilograms ÷ (height in metres)². First convert your height from centimetres to metres by dividing by 100, square that number, then divide your weight by the result. For example, at 70 kg and 175 cm, height is 1.75 m and 1.75² is 3.0625, so BMI = 70 ÷ 3.0625 = 22.857, which rounds to 22.9. This calculator does that arithmetic for you and rounds the displayed BMI to one decimal place.",
      "The result is then compared with the WHO adult bands: below 18.5 is underweight, 18.5–24.9 is healthy weight, 25.0–29.9 is overweight, and 30.0 or above is obese. The calculator also works backwards from those limits to show a healthy weight range for your height. At 175 cm, that range is 18.5 × 3.0625 = 56.7 kg to 24.9 × 3.0625 = 76.3 kg, so 70 kg sits comfortably inside it.",
      "Interpret the number with care. A result near a boundary is not meaningfully different from one just across it, and BMI tends to overstate fatness in muscular athletes while understating it in some older adults who have lost muscle. It is also not designed for children, teenagers or pregnancy, where age- and stage-specific charts are used instead. If your result concerns you, discuss it with a qualified health professional rather than treating BMI alone as a verdict on your health.",
    ],
    table: {
      caption: "WHO adult BMI categories and the matching weight range at 175 cm",
      headers: ["Category", "BMI range", "Weight at 175 cm"],
      rows: [
        ["Underweight", "Below 18.5", "Below 56.7 kg"],
        ["Healthy weight", "18.5–24.9", "56.7–76.3 kg"],
        ["Overweight", "25.0–29.9", "76.6–91.6 kg"],
        ["Obese", "30.0 or above", "91.9 kg or above"],
      ],
    },
    faqs: [
      {
        q: "What is a healthy BMI for my height?",
        a: "For adults, the healthy BMI range is 18.5–24.9 at any height; what changes with height is the matching weight range. Multiply your height in metres squared by 18.5 and by 24.9 to find it. At 175 cm, for example, the healthy weight range is about 56.7–76.3 kg.",
      },
      {
        q: "What BMI is considered obese?",
        a: "A BMI of 30.0 or above is classified as obese in the WHO adult categories. It is sometimes split further into class I (30.0–34.9), class II (35.0–39.9) and class III (40.0 or above). BMI is a screening measure, so a clinician will usually consider other factors alongside it.",
      },
      {
        q: "Is BMI accurate for athletes?",
        a: "Often not. BMI cannot distinguish muscle from fat, and muscle is denser than fat, so a lean, muscular athlete can be labelled overweight or even obese despite low body fat. For athletes, body fat percentage, waist measurement and performance or clinical markers usually give a fairer picture than BMI alone.",
      },
      {
        q: "What is the ideal BMI for a woman?",
        a: "There is no single ideal BMI for a woman. The same adult healthy range of 18.5–24.9 applies to women and men, and any point inside it can be healthy depending on muscle mass, age, fat distribution and overall health. BMI should not be used during pregnancy; ask a clinician for stage-appropriate guidance.",
      },
    ],
    related: ["ideal-weight-calculator", "body-fat-calculator", "calorie-calculator"],
    accuracy:
      "BMI is calculated exactly from the weight and height you enter, but it is only a screening estimate: it does not measure body fat, muscle mass or fat distribution, and the adult categories do not apply to children or during pregnancy.",
    sources: [
      "World Health Organization (WHO) adult BMI classification",
      "Centers for Disease Control and Prevention (CDC) adult BMI categories",
      "National Heart, Lung, and Blood Institute (NHLBI)",
    ],
  },

  "calorie-calculator": {
    answer:
      "A calorie calculator estimates maintenance calories, or TDEE, by multiplying basal metabolic rate (BMR) by an activity factor. Using the Mifflin-St Jeor equation, a 30-year-old man weighing 80 kg at 180 cm has a BMR of 1,780 kcal/day; moderately active (×1.55), his TDEE is about 2,759 kcal/day.",
    intro: [
      "This calorie calculator estimates how many calories you burn each day so you can set a sensible eating target for maintaining, losing or gaining weight. It works as a TDEE calculator and a maintenance calories calculator in one: enter your sex, age, weight, height and activity level, and it estimates your basal metabolic rate, your total daily energy expenditure, and adjusted targets for mild weight loss, weight loss and muscle gain.",
      "You can also use it as a calorie deficit calculator by comparing your maintenance figure with the lower targets shown. A modest, consistent deficit is generally easier to sustain than an aggressive one, and the right target depends on your size, activity, health and how quickly you want to change. Treat the result as a starting estimate, track your weight trend for a few weeks, and adjust your intake based on what actually happens. Small adjustments you can repeat daily usually beat short bursts of strict dieting that are hard to maintain.",
    ],
    formulaHeading: "TDEE Calculator Formula: Mifflin-St Jeor and Activity Multipliers",
    formula: [
      "The calculator first estimates basal metabolic rate (BMR) — the calories your body uses at rest — with the Mifflin-St Jeor equation. For men: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age (years) + 5. For women, the same equation ends with − 161 instead of + 5. A 30-year-old man at 80 kg and 180 cm gives 800 + 1,125 − 150 + 5 = 1,780 kcal/day.",
      "BMR is then multiplied by an activity factor to estimate TDEE, your maintenance calories. The factors used here are 1.2 for sedentary, 1.375 for lightly active, 1.55 for moderately active, 1.725 for very active and 1.9 for extremely active. Continuing the example, 1,780 × 1.55 = 2,759 kcal/day at a moderate activity level. Choosing the activity level honestly matters more than small rounding differences, because each step changes the result by roughly 200–300 kcal.",
      "From maintenance, the calculator shows three goal targets: minus 250 kcal for mild weight loss, minus 500 kcal for weight loss, and plus 300 kcal for muscle gain. In the example those are 2,509, 2,259 and 3,059 kcal/day. A 500 kcal daily deficit is often associated with roughly 0.5 kg of weight loss per week, but real results vary with adherence, water retention and metabolic adaptation. Reassess after two to three weeks of consistent tracking, and seek professional advice for medical conditions, pregnancy or very low targets.",
    ],
    table: {
      caption: "Activity multipliers and example maintenance calories for a BMR of 1,780 kcal/day",
      headers: ["Activity level", "Multiplier", "Example TDEE"],
      rows: [
        ["Sedentary (little or no exercise)", "1.2", "2,136 kcal/day"],
        ["Lightly active (1–3 days/week)", "1.375", "2,448 kcal/day"],
        ["Moderately active (3–5 days/week)", "1.55", "2,759 kcal/day"],
        ["Very active (6–7 days/week)", "1.725", "3,070 kcal/day"],
        ["Extremely active (physical job + training)", "1.9", "3,382 kcal/day"],
      ],
    },
    faqs: [
      {
        q: "How many calories should I eat to lose weight?",
        a: "Start from your maintenance calories (TDEE) and subtract about 300–500 kcal per day. For example, if your TDEE is 2,759 kcal, a weight-loss target would be roughly 2,259–2,459 kcal/day. Avoid going far below your BMR or following very low targets without professional guidance, especially if you have a medical condition.",
      },
      {
        q: "How do I calculate a calorie deficit?",
        a: "A calorie deficit is maintenance calories minus the calories you eat. If your TDEE is 2,759 kcal and you eat 2,259 kcal, your deficit is 500 kcal per day, or 3,500 kcal per week. That is often linked to about 0.5 kg of weight loss weekly, though individual results vary considerably.",
      },
      {
        q: "How many calories does a woman need per day?",
        a: "It depends on age, size and activity. For example, a 30-year-old woman weighing 65 kg at 165 cm has an estimated BMR of about 1,370 kcal/day, giving maintenance calories of roughly 1,644 kcal/day if sedentary and about 1,884 kcal/day if lightly active. Use the calculator with your own details for a personal estimate.",
      },
      {
        q: "Why am I not losing weight in a calorie deficit?",
        a: "Common reasons include overestimating activity, under-recording food and drinks, water retention masking fat loss, and your TDEE estimate simply being too high. Check portions and tracking for a couple of weeks and judge by the weight trend, not single days. If weight still does not change, a clinician or dietitian can help investigate.",
      },
    ],
    related: ["bmi-calculator", "body-fat-calculator", "ideal-weight-calculator"],
    accuracy:
      "The Mifflin-St Jeor equation and activity multipliers produce an estimate, not a measurement; individual energy needs can differ by several hundred calories a day, so adjust your target using your actual weight trend over two to three weeks.",
    sources: [
      "Mifflin-St Jeor equation (Mifflin et al., 1990)",
      "National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK)",
      "Academy of Nutrition and Dietetics",
    ],
  },

  "body-fat-calculator": {
    answer:
      "A body fat calculator estimates body fat percentage from tape measurements using the US Navy method. For men it uses waist, neck and height; for women it also adds hip measurement. For example, a man with a 90 cm waist, 40 cm neck and 180 cm height gets an estimate of about 18.5%.",
    intro: [
      "This body fat calculator estimates your body fat percentage from simple tape measurements, with no calipers, scales or gym equipment required. It uses the navy body fat calculator method: men enter waist, neck and height, while the body fat calculator for women also includes hip measurement, because fat distribution differs between the sexes. The result is shown as a percentage with a simple category such as athletic, fit, average or above average.",
      "Body fat percentage can be more informative than weight or BMI alone, because it separates fat mass from lean mass such as muscle, bone and water. That makes this body fat percentage calculator useful for tracking change over time: measure the same way, at the same time of day, and compare trends rather than obsessing over a single reading. Remember that it is an estimate, and a healthy range depends on sex, age and overall health. Consistent technique matters more than buying expensive equipment for most people tracking general fitness at home.",
    ],
    formulaHeading: "Navy Body Fat Calculator Formula Using Tape Measurements",
    formula: [
      "The US Navy method uses logarithms of circumference measurements. For men, the formula applied here is: body fat % = 86.01 × log10(waist − neck) − 70.041 × log10(height) + 36.76, with measurements entered in centimetres. For women, hip is added: body fat % = 163.205 × log10(waist + hip − neck) − 97.684 × log10(height) − 78.387. The neck measurement partly corrects for overall frame size, so a larger neck lowers the estimate for the same waist.",
      "For example, a man with a 90 cm waist, 40 cm neck and 180 cm height first converts to inches (waist − neck = 19.7 in, height = 70.9 in), then 86.01 × log10(19.7) − 70.041 × log10(70.9) + 36.76 = about 18.5%, inside this calculator's average band for men. Small measurement errors matter: a waist reading just 2 cm too large can shift the result noticeably, so measure carefully and repeat each measurement twice.",
      "Measure your waist at the navel, your neck just below the Adam's apple, and, for women, your hips at their widest point. Keep the tape level, snug but not compressing the skin, and measure relaxed rather than holding your stomach in. The categories shown are general fitness bands, not medical cut-offs, and very low body fat carries its own health risks. If you need a clinical-grade figure, methods such as DEXA scanning, arranged through a health professional, are more precise.",
    ],
    table: {
      caption: "Body fat percentage categories used by this calculator, by sex",
      headers: ["Category", "Men", "Women"],
      rows: [
        ["Athletic", "Below 14%", "Below 21%"],
        ["Fit", "14–17.9%", "21–24.9%"],
        ["Average", "18–24.9%", "25–31.9%"],
        ["Above average", "25% or above", "32% or above"],
      ],
    },
    faqs: [
      {
        q: "How do I measure body fat at home without calipers?",
        a: "Use a flexible tape measure and the US Navy method in this calculator. Measure your waist at the navel and your neck below the Adam's apple; women also measure hips at the widest point. Enter those figures with your height, keep the tape level and snug, and repeat measurements to check consistency.",
      },
      {
        q: "What body fat percentage is visible abs?",
        a: "There is no exact threshold, because genetics and fat distribution matter. Many men start seeing abdominal definition below roughly 15% body fat, and many women below roughly 20–22%, but some people show definition higher and others lower. Chasing very low percentages can harm health, so treat visible abs as an aesthetic goal, not a health requirement.",
      },
      {
        q: "What is average body fat for a woman?",
        a: "This calculator treats 25–31.9% as the average band for women, with 21–24.9% classed as fit and below 21% as athletic. Population averages vary with age, and women naturally carry more essential fat than men. A single percentage does not diagnose health; discuss concerns with a qualified health professional.",
      },
      {
        q: "What is a healthy body fat percentage for women?",
        a: "A commonly cited healthy fitness range for women is roughly 21–24% in the American Council on Exercise categories, with average extending to about 31%. Essential fat for women is around 10–13%, which is a physiological minimum, not a target. Age, pregnancy, medical conditions and athletic goals all change what is appropriate for an individual.",
      },
    ],
    related: ["bmi-calculator", "calorie-calculator", "ideal-weight-calculator"],
    accuracy:
      "Tape-based Navy estimates are approximations affected by measurement technique, hydration and individual fat distribution; use them to track trends over time rather than as a precise or medical measurement of body composition.",
    sources: [
      "U.S. Department of the Navy body composition assessment method",
      "American Council on Exercise body fat percentage categories",
      "Centers for Disease Control and Prevention (CDC)",
    ],
  },

  "ideal-weight-calculator": {
    answer:
      "An ideal weight calculator estimates ideal body weight from height and sex, here using the Devine formula: men 50 kg plus 2.3 kg per inch over 5 feet, women 45.5 kg plus 2.3 kg per inch over 5 feet. At 180 cm, a man's Devine ideal weight is about 75.0 kg.",
    intro: [
      "This ideal weight calculator estimates a reference weight for your height using the Devine formula, and shows it alongside the healthy BMI weight range so you can see both a single figure and a sensible range. As an ideal body weight calculator it needs only your sex and height in centimetres, making it a quick healthy weight calculator for checking roughly where a typical weight for your height might sit.",
      "The phrase ideal weight for height can be misleading, because no single number is ideal for everyone. Frame size, muscle mass, age and medical history all influence a healthy weight, and the Devine formula was originally developed for medication dosing rather than appearance or fitness goals. Use the result as a reference point, compare it with the healthy range, and talk to a health professional before setting a personal weight target. A range also leaves room for normal day-to-day fluctuation, strength training, and the simple fact that healthy bodies differ.",
    ],
    formulaHeading: "Ideal Body Weight Calculator: The Devine Formula Explained",
    formula: [
      "The Devine formula starts from a base weight at 5 feet (60 inches) tall and adds 2.3 kg for every inch above that. For men: ideal weight = 50 kg + 2.3 × (height in inches − 60). For women: ideal weight = 45.5 kg + 2.3 × (height in inches − 60). Because this calculator takes height in centimetres, it first divides by 2.54 to convert to inches. Below 5 feet, no inches are added or subtracted, so the base weight is returned.",
      "For example, a man who is 180 cm tall measures 180 ÷ 2.54 = 70.9 inches, which is 10.9 inches over 5 feet. His Devine ideal weight is 50 + 2.3 × 10.9 = about 75.0 kg. A woman of the same height gets 45.5 + 25.0 = about 70.5 kg, exactly 4.5 kg less, because the two formulas differ only in their starting base weight.",
      "Alongside the Devine figure, the calculator shows the healthy weight range from BMI 18.5–24.9. At 180 cm that range is about 59.9–80.7 kg, and the Devine result sits inside it. That range is usually the better guide: a muscular person may be healthy near the top of it, while someone with a small frame may sit near the bottom. Age is not part of the formula, even though body composition changes with age, so treat the output as an estimate, not a prescription.",
    ],
    table: {
      caption: "Devine ideal weight and healthy BMI weight range by height",
      headers: ["Height", "Men (Devine)", "Women (Devine)", "Healthy BMI range"],
      rows: [
        ["160 cm", "56.9 kg", "52.4 kg", "47.4–63.7 kg"],
        ["165 cm", "61.4 kg", "56.9 kg", "50.4–67.8 kg"],
        ["170 cm", "65.9 kg", "61.4 kg", "53.5–72.0 kg"],
        ["175 cm", "70.5 kg", "66.0 kg", "56.7–76.3 kg"],
        ["180 cm", "75.0 kg", "70.5 kg", "59.9–80.7 kg"],
        ["185 cm", "79.5 kg", "75.0 kg", "63.3–85.2 kg"],
      ],
    },
    faqs: [
      {
        q: "What is the ideal weight for a 5'6\" woman?",
        a: "Using the Devine formula, a woman who is 5 feet 6 inches (about 167.6 cm) tall has an ideal weight of 45.5 + 2.3 × 6 = 59.3 kg. Her healthy BMI weight range is wider, roughly 52.0–70.0 kg, and frame size and muscle mass influence where in that range she may healthily sit.",
      },
      {
        q: "What should I weigh for my height and age?",
        a: "The Devine formula and the healthy BMI range use height and sex only; neither includes age. Body composition does change with age, and older adults may benefit from avoiding the very bottom of the range, but there is no separate official ideal weight for each age. A clinician can advise on a target for your situation.",
      },
      {
        q: "What is a healthy weight range for my height?",
        a: "Multiply your height in metres squared by 18.5 for the lower limit and by 24.9 for the upper limit, matching the healthy BMI range. At 175 cm, that gives about 56.7–76.3 kg. This calculator shows the range automatically next to your Devine ideal weight whenever you enter your height.",
      },
      {
        q: "Is ideal weight different for men and women?",
        a: "Yes. In the Devine formula, men start from a base of 50 kg at 5 feet and women from 45.5 kg, then both add 2.3 kg per inch above 5 feet. That makes the male result exactly 4.5 kg higher than the female result at any given height, reflecting average differences in muscle and bone mass.",
      },
    ],
    related: ["bmi-calculator", "calorie-calculator", "body-fat-calculator"],
    accuracy:
      "The Devine formula gives a single reference estimate based only on height and sex; it ignores frame size, muscle mass, age and medical history, so the healthy BMI range shown alongside it is generally a better guide than the single figure.",
    sources: [
      "Devine formula (Devine, 1974)",
      "World Health Organization (WHO) adult BMI classification",
      "National Heart, Lung, and Blood Institute (NHLBI)",
    ],
  },

  "percentage-calculator": {
    answer:
      "A percentage calculator finds a percent of a number, applies a percentage increase or decrease, and calculates percentage change between two values. For example, 15% of 200 is 200 × 15 ÷ 100 = 30; increasing 200 by 15% gives 230, while decreasing it by 15% gives 170.",
    intro: [
      "This percentage calculator handles the percentage questions that come up every day: what percent of a number you need for a discount or tip, how a price changes after a percentage increase or decrease, and how much a value has grown or shrunk between two points. Enter a number and a percentage, and it instantly shows the percentage of that number plus the increased and decreased values.",
      "It also works as a percent increase calculator and a percentage change calculator. Add a second value in the compare field and it reports the change from the first number to the second as a signed percentage, so increases show as positive and decreases as negative. That covers everything from exam scores and sales figures to interest, tax and price rises, without needing to remember which value belongs in the denominator. Whether you are checking a bill, a grade, or a pay rise, the same three formulas do the work.",
    ],
    formulaHeading: "Percent Increase Calculator and Percentage Change Formula",
    formula: [
      "Three formulas cover everything this calculator does. To find a percent of a number, multiply the number by the percentage and divide by 100: 15% of 200 = 200 × 15 ÷ 100 = 30. To increase a number by a percentage, multiply by (1 + percentage ÷ 100), so 200 increased by 15% is 200 × 1.15 = 230. To decrease it, multiply by (1 − percentage ÷ 100): 200 × 0.85 = 170.",
      "Percentage change compares two values: percentage change = (new value − original value) ÷ original value × 100. Going from 200 to 230 gives (230 − 200) ÷ 200 × 100 = +15%, an increase. Going from 80 down to 60 gives (60 − 80) ÷ 80 × 100 = −25%, a 25% decrease. The original value is always the denominator, which is why rising from 50 to 65 is a 30% increase, while falling back from 65 to 50 is about a 23.1% decrease.",
      "A common mix-up is percentage difference, which compares two values without treating either as the original: it divides the difference by the average of the two values instead. This calculator reports percentage change from your first number to the compare value, so use it when one value clearly comes first, such as an old price and a new price. For quick mental checks, remember that 10% is one tenth, 25% is one quarter, and 1% is one hundredth of the number.",
    ],
    table: {
      caption: "Percentage formulas with worked examples",
      headers: ["Calculation", "Formula", "Example"],
      rows: [
        ["Percent of a number", "Number × percentage ÷ 100", "15% of 200 = 30"],
        ["Percentage increase", "Number × (1 + percentage ÷ 100)", "200 + 15% = 230"],
        ["Percentage decrease", "Number × (1 − percentage ÷ 100)", "200 − 15% = 170"],
        ["Percentage change", "(New − original) ÷ original × 100", "200 to 230 = +15%"],
        ["What percent of", "Part ÷ whole × 100", "45 of 180 = 25%"],
      ],
    },
    faqs: [
      {
        q: "What is 20% of 150?",
        a: "20% of 150 is 30. Multiply 150 by 20 and divide by 100: 150 × 20 ÷ 100 = 30. A quick mental check is that 10% of 150 is 15, so 20% is double that, which is also 30. Enter 150 and 20 in the calculator to see the same result instantly.",
      },
      {
        q: "How do I find what percent one number is of another?",
        a: "Divide the part by the whole and multiply by 100. For example, to find what percent 45 is of 180, calculate 45 ÷ 180 × 100 = 25%. This is the formula behind test scores, completion rates and market share, where the whole is the total you are comparing against.",
      },
      {
        q: "How do I calculate percentage difference?",
        a: "Percentage difference divides the difference between two values by their average, then multiplies by 100. For 40 and 50, the difference is 10 and the average is 45, so the percentage difference is 10 ÷ 45 × 100 = about 22.2%. Use it when neither value is the original; otherwise use percentage change.",
      },
      {
        q: "What is the formula for percentage change?",
        a: "Percentage change = (new value − original value) ÷ original value × 100. For example, rising from 50 to 65 gives (65 − 50) ÷ 50 × 100 = +30%, while falling from 80 to 60 gives −25%. A positive result means an increase and a negative result means a decrease.",
      },
    ],
    related: ["discount-calculator", "tip-calculator", "ratio-calculator"],
    accuracy:
      "Results are exact arithmetic from the values you enter, displayed rounded to two decimal places; for percentage change, make sure the first number is the original value, because swapping the two values changes the result.",
    sources: [
      "Khan Academy — percentages",
      "OpenStax Prealgebra — percent equations",
    ],
  },
};
