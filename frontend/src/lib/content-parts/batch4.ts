import type { CalcContent } from "../content";

export const batch4: Record<string, CalcContent> = {
  "area-calculator": {
    "answer": "An area calculator finds how much flat surface a shape covers, measured in square units. For a rectangle or room, area = length × width, so a 12 ft × 12 ft room has 144 square feet of floor area. Circles use π × radius², and triangles use ½ × base × height.",
    "intro": [
      "Whether you are ordering flooring, painting a wall, laying turf or checking a plot of land, the first number you need is area. This free area calculator works as a square footage calculator for rooms and rectangles, an area of a circle calculator for round patios, rugs and tabletops, and a quick land area calculator for rectangular plots. Choose rectangle, square, circle, triangle or trapezoid, enter the measurements in one consistent unit, and the result comes back in square units of that same unit.",
      "That consistency matters more than the arithmetic. If you measure a room in feet, you get square feet; measure in metres and you get square metres, with no hidden conversion in between. For flooring and tiling, most installers also add roughly 10% extra for cuts, pattern matching and waste, so a 144 square foot room usually means ordering about 158.4 square feet of material. Measure each wall or section separately, add the pieces together, and you can handle L-shaped rooms just as reliably."
    ],
    "formulaHeading": "Square footage calculator formulas for every shape",
    "formula": [
      "Each shape has one core formula. Rectangle: area = length × width. Square: area = side², which is length × width with equal sides. Circle: area = π × radius², where the radius is half the diameter, so halve a diameter measurement before entering it. Triangle: area = ½ × base × height, where the height is the perpendicular distance from the base to the opposite corner, not the length of a sloping side. Trapezoid: area = ½ × (base₁ + base₂) × height, using the two parallel sides and the perpendicular distance between them.",
      "Worked examples make the units clear. A rectangle 10 units long and 5 units wide covers 10 × 5 = 50 square units. A circle with radius 5 covers π × 5² = about 78.54 square units, and a triangle with base 10 and height 6 covers ½ × 10 × 6 = 30 square units. Notice that doubling a circle's radius quadruples its area, because the radius is squared, while doubling both sides of a rectangle also quadruples the result.",
      "One honest limitation: in this tool the trapezoid option uses the second entered value as both the second base and the height, so its result is exact only when those two measurements are equal. For any other trapezoid, apply ½ × (base₁ + base₂) × height yourself or split the shape into a rectangle and triangles. For irregular land, the same splitting approach works: divide the plot into rectangles and triangles, calculate each piece, then add them."
    ],
    "table": {
      "caption": "Area formulas with worked examples",
      "headers": [
        "Shape",
        "Formula",
        "Example",
        "Area"
      ],
      "rows": [
        [
          "Rectangle",
          "length × width",
          "10 × 5",
          "50 square units"
        ],
        [
          "Square",
          "side²",
          "8 × 8",
          "64 square units"
        ],
        [
          "Circle",
          "π × radius²",
          "π × 5²",
          "78.54 square units"
        ],
        [
          "Triangle",
          "½ × base × height",
          "½ × 10 × 6",
          "30 square units"
        ],
        [
          "Trapezoid",
          "½ × (base₁ + base₂) × height",
          "½ × (10 + 5) × 5",
          "37.5 square units"
        ]
      ]
    },
    "faqs": [
      {
        "q": "How do I calculate the area of a room?",
        "a": "Measure the room's length and width in the same unit, then multiply them: area = length × width. A room 12 ft long and 10 ft wide has 120 square feet of floor area. For an L-shaped room, split it into two rectangles, calculate each area separately, and add the results together."
      },
      {
        "q": "How many square feet is a 12x12 room?",
        "a": "A 12 ft × 12 ft room is 144 square feet, because 12 × 12 = 144. In metric units that is about 13.38 square metres. If you are buying flooring for it, adding a typical 10% allowance for cuts and waste means ordering roughly 158.4 square feet of material."
      },
      {
        "q": "How do I calculate land area in marla and kanal?",
        "a": "First calculate the plot area in square feet with length × width, then convert: 1 marla = 272.25 square feet and 1 kanal = 20 marla = 5,445 square feet. So a 5 marla plot is 1,361.25 square feet. This calculator returns square units, so divide its square-foot result by 272.25 to get marla."
      },
      {
        "q": "How much area do I need for flooring?",
        "a": "Start with the room's floor area, length × width, then add about 10% for cuts, waste and pattern matching. A 144 square foot room therefore needs roughly 158.4 square feet of flooring. Check the coverage printed on each box, round up to whole boxes, and keep one spare box for future repairs."
      }
    ],
    "related": [
      "volume-calculator",
      "unit-converter",
      "percentage-calculator"
    ],
    "accuracy": "Results are rounded to two decimal places and keep whatever unit you enter, so mixing feet and inches or metres and centimetres will give a wrong answer. The trapezoid option uses the second value as both second base and height, as noted above.",
    "sources": [
      "NIST — Guide for the Use of the International System of Units (SI)",
      "BIPM — The International System of Units (SI Brochure)",
      "Encyclopaedia Britannica — Geometry"
    ]
  },
  "volume-calculator": {
    "answer": "A volume calculator finds how much three-dimensional space an object holds, measured in cubic units. For a box, volume = length × width × height, so a 10 × 5 × 4 box holds 200 cubic units. A cylinder uses π × radius² × height, and a sphere uses ⁴⁄₃ × π × radius³.",
    "intro": [
      "Volume answers practical questions: how much water a tank holds, how much concrete a slab needs, how much air a room contains, or whether a storage box will fit everything. This free volume calculator works as a cubic feet calculator for rooms and boxes, a volume of a cylinder calculator for tanks, pipes and drums, and a tank volume calculator when you convert the result into litres. It covers four shapes: box or rectangular prism, cylinder, sphere and cone.",
      "Enter every dimension in the same unit and the answer is in cubic units of that unit: centimetres give cubic centimetres, metres give cubic metres, and feet give cubic feet. That makes conversion straightforward afterwards, because 1 cubic metre equals exactly 1,000 litres and 1 cubic foot equals about 28.32 litres. For a cylindrical tank, remember to enter the radius, which is half the diameter, rather than the full width across the tank."
    ],
    "formulaHeading": "Tank volume calculator formulas for boxes, cylinders, spheres and cones",
    "formula": [
      "Each shape multiplies a base area by a height, with one exception. Box: volume = length × width × height, using all three fields. Cylinder: volume = π × radius² × height, where the radius is half the diameter and the height is the length of the side; the third field is not used. Cone: volume = ⅓ × π × radius² × height, one third of a cylinder with the same base and height. Sphere: volume = ⁴⁄₃ × π × radius³, using the radius alone, so the other fields do not affect the result.",
      "Worked examples show the scale of each formula. A box measuring 10 × 5 × 4 holds 200 cubic units. A cylinder with radius 3 and height 10 holds π × 3² × 10 = about 282.74 cubic units, while a cone with the same radius and height holds about 94.25 cubic units, one third as much. A sphere with radius 5 holds ⁴⁄₃ × π × 5³ = about 523.60 cubic units. Because the radius is squared or cubed, small measuring errors grow quickly, so measure round objects carefully.",
      "Converting to capacity is a single step once the unit is known. If your dimensions were in centimetres, divide cubic centimetres by 1,000 to get litres, which is what the result line shows. If they were in metres, multiply cubic metres by 1,000 for litres. If they were in feet, multiply cubic feet by about 28.32 for litres, or divide by 27 to get cubic yards, the unit concrete is often sold in."
    ],
    "table": {
      "caption": "Volume formulas with worked examples",
      "headers": [
        "Shape",
        "Formula",
        "Example",
        "Volume"
      ],
      "rows": [
        [
          "Box / rectangular prism",
          "length × width × height",
          "10 × 5 × 4",
          "200 cubic units"
        ],
        [
          "Cylinder",
          "π × radius² × height",
          "π × 3² × 10",
          "282.74 cubic units"
        ],
        [
          "Sphere",
          "⁴⁄₃ × π × radius³",
          "⁴⁄₃ × π × 5³",
          "523.60 cubic units"
        ],
        [
          "Cone",
          "⅓ × π × radius² × height",
          "⅓ × π × 3² × 10",
          "94.25 cubic units"
        ]
      ]
    },
    "faqs": [
      {
        "q": "How many cubic feet is my room?",
        "a": "Multiply length × width × ceiling height, all in feet. A room 12 ft long, 10 ft wide with an 8 ft ceiling contains 12 × 10 × 8 = 960 cubic feet. Use the box shape in this calculator and enter the three measurements in feet to get cubic feet directly."
      },
      {
        "q": "How do I calculate water tank volume in litres?",
        "a": "Calculate the volume first, then convert. A cylindrical tank with radius 0.5 m and height 1 m holds π × 0.5² × 1 = about 0.785 cubic metres, and since 1 cubic metre = 1,000 litres, that is about 785 litres. Enter metres in the cylinder shape, then multiply the result by 1,000."
      },
      {
        "q": "How much concrete volume do I need?",
        "a": "Treat the slab as a box: length × width × thickness, with thickness converted to the same unit. A slab 5 m × 4 m × 0.15 m needs 3 cubic metres of concrete. Add roughly 5–10% for spillage and uneven ground, and confirm the final order quantity with your concrete supplier."
      },
      {
        "q": "How do I calculate the volume of a cylinder if I only know the diameter?",
        "a": "Halve the diameter to get the radius, then use volume = π × radius² × height. A tank 1 m across has a radius of 0.5 m, so at 1 m tall it holds about 0.785 cubic metres, or roughly 785 litres. Entering the full diameter as the radius would overstate the volume four times."
      }
    ],
    "related": [
      "area-calculator",
      "unit-converter",
      "scientific-calculator"
    ],
    "accuracy": "Results are rounded to two decimal places and assume perfect geometric shapes with all dimensions in one unit; real tanks, rooms and slabs with sloped or irregular sides will differ. The litres line assumes your dimensions were entered in centimetres.",
    "sources": [
      "NIST — Guide for the Use of the International System of Units (SI)",
      "BIPM — The International System of Units (SI Brochure)",
      "Encyclopaedia Britannica — Geometry"
    ]
  },
  "ratio-calculator": {
    "answer": "A ratio calculator compares two quantities and simplifies them to their lowest terms by dividing both parts by their greatest common divisor. For example, 12:18 simplifies to 2:3, which is a 40% to 60% split. Enter a total and it also divides that total in the same proportion.",
    "intro": [
      "Ratios show up everywhere: mixing paint or concrete, scaling a recipe, splitting a bill or a profit, and describing the shape of a video frame. This free ratio calculator is a ratio simplifier for reducing two numbers to their lowest terms, a ratio to percentage calculator that shows each part as a share of the whole, and, because screen sizes are just two numbers, an aspect ratio calculator for checking formats like 16:9. It works with two parts at a time.",
      "Enter the first and second parts, and you immediately get the simplified ratio and the percentage split. Add a total in the third field and the calculator also scales the ratio to that amount, which is how you split money, ingredients or materials fairly. For example, a 2:3 split of 100 gives 40 and 60, matching the 40% and 60% shares. Decimals are accepted too, so a ratio like 1.5:2.5 simplifies to 3:5."
    ],
    "formulaHeading": "Ratio simplifier: how simplification, percentages and scaling work",
    "formula": [
      "Simplifying means dividing both parts by their greatest common divisor, the largest number that divides both exactly. In 12:18, both parts divide by 6, giving 2:3, and 2 and 3 share no further common divisor, so that is the lowest form. The value of the ratio never changes during simplification, only the size of the numbers: 12:18, 6:9 and 2:3 all describe exactly the same proportion, just as equivalent fractions do.",
      "The percentage split comes from adding the parts together. For 2:3 the total is 5 parts, so the first share is 2 ÷ 5 = 40% and the second is 3 ÷ 5 = 60%. Scaling to a real total uses the same idea: divide the total by the sum of the parts to find the value of one part, then multiply by each part. Splitting 100 in the ratio 2:3 gives one part = 20, so the shares are 40 and 60.",
      "Aspect ratios are the same maths applied to width and height. A 1920 × 1080 video frame simplifies by dividing both numbers by 120, giving 16:9, the standard widescreen format, which is a 64% to 36% split of the two dimensions. A 1280 × 720 frame also simplifies to 16:9, which is why both look the same shape at different resolutions. Enter any width and height here to check a frame, image or screen format."
    ],
    "table": {
      "caption": "Common ratios, simplified forms and percentage splits",
      "headers": [
        "Original ratio",
        "Simplified",
        "Percentage split",
        "Common use"
      ],
      "rows": [
        [
          "12:18",
          "2:3",
          "40% / 60%",
          "Splitting amounts"
        ],
        [
          "4:6",
          "2:3",
          "40% / 60%",
          "Mixing and recipes"
        ],
        [
          "1920:1080",
          "16:9",
          "64% / 36%",
          "Widescreen video (Full HD)"
        ],
        [
          "1280:720",
          "16:9",
          "64% / 36%",
          "Widescreen video (HD)"
        ],
        [
          "4:3",
          "4:3",
          "57.1% / 42.9%",
          "Older screens and photos"
        ],
        [
          "1:1",
          "1:1",
          "50% / 50%",
          "Square images"
        ]
      ]
    },
    "faqs": [
      {
        "q": "What is the ratio of 4 to 6 simplified?",
        "a": "The ratio 4:6 simplifies to 2:3, because both parts divide by their greatest common divisor, 2. The proportion is unchanged: 2:3 is still a 40% to 60% split, exactly like 4:6. Enter 4 and 6 in this calculator to see the simplified ratio and percentage split instantly."
      },
      {
        "q": "How do I calculate aspect ratio for video?",
        "a": "Enter the frame width and height as the two ratio parts and simplify. A 1920 × 1080 frame divides by 120 to give 16:9, the standard widescreen aspect ratio, and 1280 × 720 also simplifies to 16:9. Matching aspect ratios means the video fills the screen without stretching or black bars."
      },
      {
        "q": "How do I convert a ratio to a percentage?",
        "a": "Add the parts, then divide each part by that total and multiply by 100. For 3:1 the total is 4, so the shares are 3 ÷ 4 = 75% and 1 ÷ 4 = 25%. This calculator shows the percentage split automatically for any two parts you enter."
      },
      {
        "q": "What is the golden ratio?",
        "a": "The golden ratio is approximately 1.618:1, written with the Greek letter phi (φ). It appears when a line is divided so the whole length relates to the longer part as the longer part relates to the shorter. Enter 1.618 and 1 here to see its percentage split of about 61.8% to 38.2%."
      }
    ],
    "related": [
      "percentage-calculator",
      "unit-converter",
      "scientific-calculator"
    ],
    "accuracy": "Simplified ratios are rounded to two decimal places and percentage splits to one decimal place, so repeating decimals may not add to exactly 100%. This tool handles two-part ratios; three-part ratios such as 1:2:3 need to be simplified in stages.",
    "sources": [
      "OpenStax — Prealgebra",
      "Khan Academy — Ratios and Proportions",
      "Encyclopaedia Britannica — Golden Ratio"
    ]
  },
  "scientific-calculator": {
    "answer": "This free online scientific calculator evaluates typed expressions using +, −, ×, ÷, powers, parentheses and percentages, following the standard order of operations. For example, (12 + 8) × 3² = 20 × 9 = 180. Type an expression and the answer updates instantly in your browser, with nothing sent to a server.",
    "intro": [
      "A scientific calculator handles the multi-step expressions that a basic four-function calculator cannot: powers, grouped calculations and percentages combined in one line. This online scientific calculator lets you type a whole expression, such as (12 + 8) * 3 ^ 2, and see the result update as you type, which makes it easy to check homework, engineering arithmetic or a long bill calculation without re-entering intermediate answers.",
      "It supports addition, subtraction, multiplication, division, parentheses, powers with the ^ symbol, and percentages with the % symbol, so 2^10 gives 1,024 and 200*15% gives 30. Roots work through fractional powers: 16^0.5 gives 4, the square root of 16. To be clear about its limits, it does not have sin, cos, tan or log buttons and does not display fractions, so trigonometry and logarithm questions need a fuller calculator; the reference table below covers common trig values for the standard angles you are most likely to need in class or homework."
    ],
    "formulaHeading": "Online scientific calculator: order of operations, powers and percentages",
    "formula": [
      "The calculator follows the standard order of operations, often remembered as BODMAS or PEMDAS: brackets (parentheses) first, then powers, then multiplication and division from left to right, then addition and subtraction from left to right. That is why (12 + 8) * 3 ^ 2 equals 180: the brackets give 20, the power gives 3² = 9, and 20 × 9 = 180. Without the brackets, 12 + 8 * 3 ^ 2 would equal 84 instead, because multiplication and powers are done before addition.",
      "Use ^ for powers, so 2^10 means 2 multiplied by itself ten times, giving 1,024. Fractional powers give roots: 16^0.5 = 4 and 27^(1/3) = 3, the cube root of 27, though the brackets matter so the whole fraction becomes the exponent. Negative powers give reciprocals, so 2^-2 = 0.25. The % symbol converts the number before it into a hundredth, so 200*15% = 200 × 0.15 = 30, which is the quickest way to find a percentage of an amount.",
      "Division produces decimals rather than fractions, so 3/4 shows 0.75 and 1/3 shows a rounded decimal. If you need an exact fraction answer, keep the division written as a fraction on paper and use this tool only for a decimal check. Only numbers and the operators + − * / ( ) ^ % are accepted; letters and function names such as sin or log are rejected, and unmatched brackets produce an error message rather than a guessed answer."
    ],
    "table": {
      "caption": "Common trigonometry values for reference (degrees)",
      "headers": [
        "Angle",
        "sin",
        "cos",
        "tan"
      ],
      "rows": [
        [
          "0°",
          "0",
          "1",
          "0"
        ],
        [
          "30°",
          "0.5",
          "0.8660",
          "0.5774"
        ],
        [
          "45°",
          "0.7071",
          "0.7071",
          "1"
        ],
        [
          "60°",
          "0.8660",
          "0.5",
          "1.7321"
        ],
        [
          "90°",
          "1",
          "0",
          "Undefined"
        ]
      ]
    },
    "faqs": [
      {
        "q": "What does log mean on a calculator?",
        "a": "Log means logarithm: log₁₀(x) asks what power 10 must be raised to in order to get x, so log₁₀(1,000) = 3 because 10³ = 1,000. The ln key uses base e instead. This calculator has no log function, so use it for powers and arithmetic, and a fuller scientific calculator for logarithms."
      },
      {
        "q": "How do I calculate sin, cos and tan online?",
        "a": "Use a trigonometry calculator with sin, cos and tan keys, check whether it is set to degrees or radians, then enter the angle. For example, sin(30°) = 0.5 and tan(45°) = 1. This calculator does not evaluate trig functions, so the reference table above covers the common angles instead."
      },
      {
        "q": "What is the difference between DEG and RAD?",
        "a": "DEG measures angles in degrees, where a full circle is 360°, while RAD measures them in radians, where a full circle is 2π radians, about 6.283. The same angle gives different trig answers in each mode, so always check the mode first. This calculator has no angle mode because it has no trig functions."
      },
      {
        "q": "Can I use a scientific calculator for exams online?",
        "a": "Only if your exam rules explicitly allow it. Most school, university and professional exams permit only approved physical calculators, ban phones and internet access, and treat unauthorised online tools as cheating. Check your exam board's calculator policy in advance, and use this calculator for practice and homework rather than in the exam room."
      }
    ],
    "related": [
      "percentage-calculator",
      "ratio-calculator",
      "unit-converter"
    ],
    "accuracy": "Results are rounded to four decimal places and everything is computed in your browser, so repeating decimals such as 1/3 are approximations. Only numbers and + − * / ( ) ^ % are accepted; trig, log and fraction display are not supported.",
    "sources": [
      "OpenStax — Precalculus",
      "Wolfram MathWorld — Trigonometry",
      "Wolfram MathWorld — Logarithm"
    ]
  },
  "tip-calculator": {
    "answer": "A tip calculator works out the gratuity as a percentage of the bill: tip = bill × tip percentage ÷ 100. On a $50 bill, an 18% tip is $9.00, making the total $59.00, or $29.50 each when split between two people. Enter the bill, percentage and number of people to split it fairly.",
    "intro": [
      "Working out how much to tip, and then splitting the total fairly, is exactly the kind of mental arithmetic that goes wrong at the end of a meal. This free tip calculator is a restaurant tip calculator that shows the tip amount, the total bill and each person's share in one step, and a tip calculator split bill tool for groups who want an even split without passing a phone around the table doing long division.",
      "Enter the bill amount in dollars, choose a tip percentage, and set how many people are sharing. In the United States, 15–20% is the usual range for sit-down restaurant service, with 18% a common middle choice and 20% or more for excellent service. The calculator defaults to 18% on a $50 bill split between two people, but every field can be changed, including tipping a different percentage for delivery, takeout or a large group, without any sign-up or app to install first."
    ],
    "formulaHeading": "How much to tip: the tip and bill-splitting formula",
    "formula": [
      "The maths is a single percentage calculation. Tip amount = bill × tip percentage ÷ 100, total = bill + tip, and each person's share = total ÷ number of people. On a $50 bill at 18%, the tip is 50 × 18 ÷ 100 = $9.00, the total is $59.00, and split between two people that is $29.50 each, of which $4.50 is tip. The calculator shows all three figures, including the tip per person, so nobody has to work backwards.",
      "A quick mental check helps when you are away from a calculator: 10% of any bill is the bill divided by ten, so 10% of $50 is $5, and 20% is simply double that, $10. Fifteen percent is 10% plus half of 10%, giving $7.50 on $50. Rounding the tip up to the nearest dollar is common and keeps the total tidy; on a $50 bill, rounding an 18% tip from $9.00 to $10 makes it a clean 20% and a $60 total.",
      "Whether to tip on the pre-tax subtotal or the after-tax total is a matter of custom rather than maths, and the difference is usually small. Many people tip on the pre-tax amount, while tipping on the full total is simpler and slightly more generous. Either way, enter the amount you have chosen as the bill here. For large groups, check whether the restaurant has already added a service charge or automatic gratuity before tipping again on top."
    ],
    "table": {
      "caption": "Tip amounts and totals on a $50 bill",
      "headers": [
        "Tip percentage",
        "Tip on $50",
        "Total bill",
        "Service guide"
      ],
      "rows": [
        [
          "10%",
          "$5.00",
          "$55.00",
          "Below-average service"
        ],
        [
          "15%",
          "$7.50",
          "$57.50",
          "Standard service"
        ],
        [
          "18%",
          "$9.00",
          "$59.00",
          "Good service"
        ],
        [
          "20%",
          "$10.00",
          "$60.00",
          "Excellent service"
        ],
        [
          "25%",
          "$12.50",
          "$62.50",
          "Exceptional service"
        ]
      ]
    },
    "faqs": [
      {
        "q": "How much should I tip on a $50 bill?",
        "a": "On a $50 bill, 15% is a $7.50 tip ($57.50 total), 18% is $9.00 ($59.00 total), and 20% is $10.00 ($60.00 total). In the US, 15–20% covers most restaurant meals, so choose within that range based on the service and round up if you want a tidy total."
      },
      {
        "q": "What is a 20% tip on $80?",
        "a": "A 20% tip on an $80 bill is $16.00, because 80 × 20 ÷ 100 = 16, making the total $96.00. A quick way to check: 10% of $80 is $8, and doubling it gives the 20% tip of $16. Split between two people, that total is $48.00 each."
      },
      {
        "q": "How do I split a bill with tip between 4 people?",
        "a": "Add the tip to the bill first, then divide by four. For a $100 bill with a 20% tip, the total is $120, so each of the four people pays $30.00. Enter the bill, tip percentage and 4 people in this calculator and it shows the per-person total and tip share."
      },
      {
        "q": "How much do you tip for delivery in the US?",
        "a": "For food delivery in the US, 15–20% of the order total is a common guideline, with a minimum of about $3–$5 for small orders, and more in bad weather or for long distances. On a $30 order that is $4.50–$6.00. Check whether a delivery fee already goes to the driver before deciding."
      }
    ],
    "related": [
      "percentage-calculator",
      "discount-calculator",
      "ratio-calculator"
    ],
    "accuracy": "Amounts are rounded to the nearest cent, so per-person shares may differ by a cent from the total when multiplied back. Tipping customs vary by country and situation, and this calculator assumes an even split rather than itemised shares.",
    "sources": [
      "Emily Post Institute — Tipping Guide",
      "U.S. Department of Labor, Wage and Hour Division — Tipped Employees"
    ]
  }
};
