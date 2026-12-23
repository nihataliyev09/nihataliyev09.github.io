window.TOPICS=window.TOPICS||[];
TOPICS.push(
{id:"alg",g:"pre",ic:"🧰",t:"Algebra toolbox",w:"Week 1 · rounding, rules",
idea:"Everything later is built from a few algebra moves. Letters like a and b are just numbers you put in instead of the letters. Know these cold and the rest gets easy.",
viz:[],
formulas:[
{f:"(a+b)^2 = a^2 + 2ab + b^2",say:"Square of a sum",parts:["a, b — any two numbers (or expressions). Put them in instead of the letters.","a^2 — the first number times itself","2ab — two times the first times the second (the 'middle term' people forget)","b^2 — the second number times itself","Example — a=3, b=4: (3+4)^2 = 49 and 9 + 24 + 16 = 49 ✓"]},
{f:"(a−b)^2 = a^2 − 2ab + b^2",say:"Square of a difference",parts:["Same as above, only the middle term gets a minus sign","Example — (x−5)^2 = x^2 − 10x + 25"]},
{f:"(a+b)(a−b) = a^2 − b^2",say:"Difference of squares",parts:["a^2 − b^2 — a square minus a square always factors this way","Example — x^2 − 9 = (x+3)(x−3)","Warning — a^2 + b^2 does NOT factor over real numbers"]},
{f:"a^3 ± b^3 = (a ± b)(a^2 ∓ ab + b^2)",say:"Sum and difference of cubes",parts:["Sum: a^3 + b^3 = (a+b)(a^2 − ab + b^2)","Difference: a^3 − b^3 = (a−b)(a^2 + ab + b^2)","Memory trick — SOAP: Same sign, Opposite sign, Always Positive"]},
{f:"b^m · b^n = b^{m+n}   (b^m)^n = b^{mn}   {{b^m|b^n}} = b^{m−n}",say:"Exponent laws",parts:["b — the base (any positive number)","m, n — exponents","b^0 = 1,  b^{−n} = {{1|b^n}},  b^{1/n} = n-th root of b","(ab)^n = a^n b^n  but  (a+b)^n ≠ a^n + b^n"]},
{f:"x = {{−b ± √{b^2 − 4ac}|2a}}",say:"Quadratic formula",parts:["a, b, c — the numbers in front of x^2, x and the loose number, in ax^2+bx+c=0","b^2 − 4ac — the discriminant: positive → 2 real roots, zero → 1, negative → 2 complex roots","± — one answer with +, another with −"]},
{f:"|x| = a  ⟹  x = a or x = −a",say:"Absolute value equations and inequalities",parts:["|x| < a  ⟺  −a < x < a   (inside: AND, a sandwich)","|x| > a  ⟺  x < −a  or  x > a   (outside: OR)","a must be ≥ 0, if a is negative |x| = a has no solution"]}
],
steps:["Rounding: look at the digit right after the place you keep. 5 or more → round up, 4 or less → leave it. Never round in the middle of a calculation.","Significant figures: all non-zero digits count; zeros between digits count; leading zeros never count; trailing zeros count only after a decimal point (0.0450 has 3 s.f.).","Solving an inequality: same as an equation, but flip the sign when you multiply or divide by a negative number.","Quadratic or rational inequality: move everything to one side, factor, mark the zeros on a number line, test one point in each interval."],
ex:[
{q:"Expand (2x+3)^2.",s:["a = 2x, b = 3.","a^2 = 4x^2; 2ab = 2·2x·3 = 12x; b^2 = 9."],a:"4x^2 + 12x + 9"},
{q:"Factor 9x^2 − 16.",s:["9x^2 = (3x)^2 and 16 = 4^2 so this is a difference of squares.","(3x+4)(3x−4)."],a:"(3x+4)(3x−4)"},
{q:"Factor x^3 − 27.",s:["27 = 3^3, difference of cubes with a = x, b = 3.","(x−3)(x^2 + 3x + 9). The quadratic factor has no real roots."],a:"(x−3)(x^2+3x+9)"},
{q:"Solve x^2 − 5x + 6 > 0.",s:["Factor: (x−2)(x−3) > 0. Zeros at 2 and 3.","Test x=0: (−2)(−3)=6 > 0 ✓ left side works. Test x=2.5: negative ✗. Test x=4: positive ✓.","Greater than zero → the outer pieces."],a:"(−∞, 2) ∪ (3, ∞)"},
{q:"Solve |2x − 1| ≤ 5.",s:["Sandwich: −5 ≤ 2x − 1 ≤ 5.","Add 1: −4 ≤ 2x ≤ 6. Divide by 2: −2 ≤ x ≤ 3."],a:"[−2, 3]"}
],
traps:["(a+b)^2 is NOT a^2 + b^2. The middle term 2ab is always there.","√{a^2 + b^2} is NOT a + b.","When you divide an inequality by a negative number the sign flips: −2x > 6 → x < −3.","Do not cancel terms across a plus sign: {{x+3|3}} is not x."],
check:[{q:"Expand (x − 4)^2",a:"x^2 − 8x + 16"},{q:"Factor x^2 − 49",a:"(x+7)(x−7)"},{q:"Solve |x| > 3",a:"x < −3 or x > 3"},{q:"Round 2.4650 to 2 decimals",a:"2.47 (the 5 rounds up)"},{q:"How many significant figures in 0.00340?",a:"3 (3, 4 and the final 0)"}]
},

{id:"func",g:"pre",ic:"🧩",t:"Functions: notation, domain, range",w:"Week 2 · topic 1–2",
idea:"A function is a machine: you drop in an input x and it gives back exactly ONE output f(x). Domain = every input that is allowed. Range = every output you can get.",
viz:["fn"],vizNote:"The yellow curve is a function. The red circle is not: one x gives two y's (fails the vertical line test).",
formulas:[
{f:"f(a) = (the rule with x replaced by a)",say:"Evaluating a function",parts:["f — the name of the machine","a — the number (or expression) you put in","f(a) — what comes out. Put brackets around a when you replace x, especially for negatives!","Example — f(x)=x^2−3x, f(−2) = (−2)^2 − 3(−2) = 4 + 6 = 10"]},
{f:"Domain restrictions",say:"Three things that can break",parts:["Denominator ≠ 0 — never divide by zero","Even root (√, ⁴√): inside ≥ 0","Logarithm: inside > 0 (strictly)","Everything else (polynomials, odd roots) has domain all real numbers"]},
{f:"Interval notation",say:"Brackets and parentheses",parts:["( ) — endpoint NOT included. [ ] — endpoint included","∞ and −∞ always get ( )","∪ — 'union', glue two intervals together","Example — x ≥ 3 and x ≠ 5 → [3, 5) ∪ (5, ∞)"]},
{f:"{{f(x+h) − f(x)|h}}",say:"Difference quotient",parts:["h — a small step, h ≠ 0","f(x+h) — replace every x by the WHOLE (x+h), then expand","Subtract f(x), simplify, cancel the h. This is the slope between two points.","Example — f(x)=x^2: {{(x+h)^2 − x^2|h}} = {{2xh + h^2|h}} = 2x + h"]},
{f:"f(x) = { rule₁ if x<c ; rule₂ if x≥c }",say:"Piecewise function",parts:["Look at the input first, choose the rule whose condition it satisfies, then plug in","Example — f(x)= x^2 if x<0 ; x+1 if x≥0. f(−2)=4, f(0)=1, f(3)=4"]}
],
steps:["To find the domain: write down all restrictions (denominator, even root, log) as inequalities, solve, and combine them with AND.","To find the range: use the graph (lowest and highest y), or for a quadratic use the vertex.","To check 'is it a function?': vertical line test. A vertical line must touch the graph at most once."],
ex:[
{q:"Find the domain of f(x) = {{√{x−3}|x−5}}.",s:["Root: x − 3 ≥ 0 → x ≥ 3.","Denominator: x − 5 ≠ 0 → x ≠ 5.","Both must hold."],a:"[3, 5) ∪ (5, ∞)"},
{q:"f(x) = 3x + 2. Find {{f(x+h) − f(x)|h}}.",s:["f(x+h) = 3(x+h)+2 = 3x + 3h + 2.","Subtract: (3x+3h+2) − (3x+2) = 3h.","Divide by h: 3."],a:"3"},
{q:"f(x) = x^2 + 1. Find {{f(x+h) − f(x)|h}}.",s:["f(x+h) = (x+h)^2 + 1 = x^2 + 2xh + h^2 + 1.","Subtract f(x): 2xh + h^2.","Divide by h: 2x + h."],a:"2x + h"},
{q:"Range of g(x) = (x−1)^2 + 4.",s:["A square is ≥ 0 so g(x) ≥ 4. The vertex (1, 4) is the lowest point and it opens up."],a:"[4, ∞)"}
],
traps:["f(x+h) ≠ f(x) + h. For f(x)=x^2: f(x+h) = x^2+2xh+h^2.","f(2x) means replace x by 2x. It is not 2·f(x).","Domain of √{x−3} is x ≥ 3, not x > 3 (zero is allowed under a root).","Domain of a log needs strictly greater than zero."],
hw:[
{n:"Homework #61",q:"Domain of f(x) = {{3|√{x−4}}}",s:["Root needs x − 4 ≥ 0, and it is in the denominator so it cannot be 0.","So x − 4 > 0."],a:"(4, ∞)"},
{n:"Homework #57",q:"Domain of g(x) = {{√{2+x}|3−x}}",s:["2 + x ≥ 0 → x ≥ −2. 3 − x ≠ 0 → x ≠ 3."],a:"[−2, 3) ∪ (3, ∞)"},
{n:"Homework #64",q:"Domain of f(x) = {{x|⁴√{9−x^2}}}",s:["Fourth root in the denominator → 9 − x^2 > 0.","x^2 < 9 → −3 < x < 3."],a:"(−3, 3)"},
{n:"Homework #38",q:"Difference quotient of f(x) = {{1|x+1}}",s:["f(x+h) − f(x) = {{1|x+h+1}} − {{1|x+1}} = {{(x+1) − (x+h+1)|(x+h+1)(x+1)}} = {{−h|(x+h+1)(x+1)}}.","Divide by h."],a:"{{−1|(x+1)(x+h+1)}}"},
{n:"Homework #29",q:"f(x) = x^2+2x if x ≤ −1 ; x if −1<x≤1 ; −1 if x>1. Find f(−4), f(−3/2), f(−1), f(0), f(25).",s:["f(−4): −4 ≤ −1 → 16 − 8 = 8.","f(−3/2): ≤ −1 → 9/4 − 3 = −3/4.","f(−1): ≤ −1 → 1 − 2 = −1. f(0): middle → 0. f(25): > 1 → −1."],a:"8, −3/4, −1, 0, −1"}
],
check:[{q:"Domain of √{x+2}",a:"[−2, ∞)"},{q:"Domain of {{1|x^2 − 4}}",a:"all real x except 2 and −2"},{q:"f(x)=2x^2−x. Find f(−1).",a:"2(1) + 1 = 3"},{q:"Does x = y^2 define y as a function of x?",a:"No (x=4 gives y=2 and y=−2)"}]
},

{id:"types",g:"pre",ic:"📐",t:"Absolute value, quadratic, root functions",w:"Week 3 · topic 3",
idea:"Three basic shapes: |x| is a V, x^2 is a U (parabola), √x is half a sideways parabola. Learn the key point of each (vertex or start) and everything else is shifting.",
viz:["abs","quad","root"],
formulas:[
{f:"|x| = x if x ≥ 0;  −x if x < 0",say:"Absolute value",parts:["|x| — the distance from x to zero, never negative","Graph: V with vertex (0,0). Domain all reals, range y ≥ 0","|x − 5| = x − 5 if x ≥ 5, otherwise 5 − x"]},
{f:"f(x) = a(x − h)^2 + k",say:"Vertex form of a parabola",parts:["(h, k) — the vertex","a — opens up if a > 0, down if a < 0. Bigger |a| = narrower","Axis of symmetry: x = h","Sign trap: (x − 3)^2 has vertex at x = +3"]},
{f:"f(x) = ax^2 + bx + c,  vertex at x = {{−b|2a}}",say:"Standard form",parts:["a, b, c — the three numbers","x = −b/(2a) — x of the vertex. Plug it back in to get the y of the vertex","c — the y-intercept (value at x = 0)","Max value if a < 0, min value if a > 0"]},
{f:"f(x) = √x",say:"Square root function",parts:["Starts at (0,0) and rises slowly","Domain x ≥ 0, range y ≥ 0","√(x − 3) + 1 starts at (3, 1): shift right 3, up 1"]}
],
steps:["Complete the square to get vertex form: ax^2+bx+c → a(x−h)^2+k.","Max/min of a quadratic = the y of the vertex.","Quadratic modelling: 'how far' = zeros (set f = 0), 'how high' = vertex."],
ex:[
{q:"Write f(x) = x^2 − x − 6 in vertex form.",s:["Half of the x-coefficient: −1/2. Square it: 1/4.","x^2 − x = (x − 1/2)^2 − 1/4.","So f(x) = (x − 1/2)^2 − 1/4 − 6 = (x − 1/2)^2 − 25/4."],a:"(x − 1/2)^2 − {{25|4}}   vertex (1/2, −25/4)"},
{q:"Min value of g(x) = 2x^2 + 6x + 3.",s:["Vertex x = −6/(2·2) = −3/2.","g(−3/2) = 2·(9/4) − 9 + 3 = 9/2 − 6 = −3/2."],a:"−3/2 at x = −3/2"},
{q:"A cannonball follows h(x) = 10x − 0.01x^2 (feet). Max height? How far does it travel?",s:["Vertex x = −10/(2·(−0.01)) = 500.","h(500) = 5000 − 2500 = 2500.","Hits the water when h = 0: x(10 − 0.01x) = 0 → x = 1000."],a:"Max height 2500 ft; travels 1000 ft"},
{q:"Solve |x − 2| = 7.",s:["x − 2 = 7 or x − 2 = −7."],a:"x = 9 or x = −5"}
],
traps:["|x − 5| is not 'drop the minus'. It changes sign at x = 5.","Vertex form (x + 3)^2 has vertex at x = −3.","The vertex y-value is f(−b/2a), not −b/2a itself.","√{x^2} = |x|, not x."],
hw:[],
check:[{q:"Vertex of y = (x+2)^2 − 5",a:"(−2, −5)"},{q:"Domain and range of √{x−1}",a:"Domain x ≥ 1, range y ≥ 0"},{q:"Axis of symmetry of y = x^2 − 6x + 1",a:"x = 3"},{q:"Solve |3x| = 12",a:"x = 4 or x = −4"}]
},

{id:"lin",g:"pre",ic:"📈",t:"Linear functions & lines",w:"Week 4 · topic 4",
idea:"A line is a constant rate of change. The slope m tells you how steep it is, b tells you where it crosses the y-axis.",
viz:["line"],
formulas:[
{f:"m = {{y_2 − y_1|x_2 − x_1}}",say:"Slope between two points",parts:["m — slope: rise over run","(x_1, y_1) and (x_2, y_2) — two points on the line","Subtract in the SAME order on top and bottom","m > 0 rises, m < 0 falls, m = 0 horizontal, vertical line = undefined slope"]},
{f:"y = mx + b",say:"Slope-intercept form",parts:["m — slope","b — y-intercept, where the line crosses the y-axis (x = 0)","To find the x-intercept set y = 0"]},
{f:"y − y_0 = m(x − x_0)",say:"Point-slope form",parts:["(x_0, y_0) — a point you know","m — the slope","Use it when you know a point and a slope, then tidy up to y = mx + b"]},
{f:"Ax + By = C",say:"Standard form",parts:["Rewrite as y = −{{A|B}}x + {{C|B}} to see the slope","Example — 3x − 2y = 12 → y = {{3|2}}x − 6: slope 3/2, y-intercept −6"]},
{f:"Parallel: m_1 = m_2     Perpendicular: m_1 · m_2 = −1",say:"Parallel and perpendicular lines",parts:["Parallel lines have the same slope","Perpendicular: flip the fraction AND change the sign. Slope 2/3 → −3/2"]}
],
steps:["Line through two points: compute m → pick one point → point-slope → simplify.","Collinear check: slopes between consecutive pairs must be equal.","Area of triangle with the axes: find both intercepts a and b, area = ½·a·b."],
ex:[
{q:"Line through (2, 3) and (6, 11).",s:["m = (11−3)/(6−2) = 8/4 = 2.","y − 3 = 2(x − 2) → y = 2x − 1."],a:"y = 2x − 1"},
{q:"Line perpendicular to y = {{2|3}}x + 1 through (4, 5).",s:["Slope of perpendicular = −3/2.","y − 5 = −(3/2)(x − 4) = −(3/2)x + 6.","y = −(3/2)x + 11."],a:"y = −{{3|2}}x + 11"},
{q:"Are (1,1), (3,9), (6,21) collinear?",s:["Slope of first pair: (9−1)/(3−1) = 4. Second pair: (21−9)/(6−3) = 4.","Equal slopes."],a:"Yes, collinear"},
{q:"Area of the triangle formed by the axes and 2y + 3x − 6 = 0.",s:["x-intercept (y=0): 3x = 6 → x = 2. y-intercept (x=0): 2y = 6 → y = 3.","Area = ½ · 2 · 3 = 3."],a:"3"}
],
traps:["Subtract in the same order: (y_2−y_1)/(x_2−x_1), never mixed.","Perpendicular slope: flip AND change sign.","A vertical line x = c has an undefined slope and is not a function.","x-intercept means y = 0 (not x = 0)."],
hw:[
{n:"Homework #60",q:"Are (−1,3), (1,7), (4,15) collinear?",s:["Slope of first pair: (7−3)/(1−(−1)) = 4/2 = 2.","Slope of second pair: (15−7)/(4−1) = 8/3.","2 ≠ 8/3."],a:"Not collinear"},
{n:"Homework #62",q:"Area of the triangle formed by the axes and 2y + 3x − 6 = 0.",s:["Intercepts (2, 0) and (0, 3).","Area = ½ · 2 · 3."],a:"3"},
{n:"Homework #7",q:"Slope through P(2, 2), Q(−10, 0).",s:["(0 − 2)/(−10 − 2) = −2/−12."],a:"{{1|6}}"}
],
check:[{q:"Slope of the line 3x − 2y = 12",a:"3/2"},{q:"Slope of a line perpendicular to slope −4",a:"1/4"},{q:"Line through (0, 5) with slope −2",a:"y = −2x + 5"},{q:"x-intercept of y = 4x − 8",a:"x = 2"}]
},

{id:"model",g:"pre",ic:"🚕",t:"Linear modelling",w:"Week 5 · topic 5",
idea:"Word problem → line. The slope is the rate ('per hour', 'per km'), the y-intercept is the starting amount. Then plug in or solve.",
viz:[],
formulas:[
{f:"y = mx + b",say:"The model",parts:["x — the thing you control (time, distance, number of items)","y — the thing that results (cost, height, amount)","m — the rate: how much y changes for each 1 unit of x. Always say its units.","b — the starting value (when x = 0), often a fixed fee"]},
{f:"m = {{change in y|change in x}}",say:"Finding the rate from two data points",parts:["Take two data points (x_1, y_1), (x_2, y_2)","m = (y_2 − y_1)/(x_2 − x_1)","Then find b using one point: b = y_1 − m x_1"]},
{f:"Break-even: m_1 x + b_1 = m_2 x + b_2",say:"Comparing two plans",parts:["Two plans cost the same where the two lines meet","Solve for x, then find y","Before that point one plan is cheaper, after it the other is"]}
],
steps:["Define variables with units (x = months, y = cost in dollars).","Find m (a rate or from two points) and b (starting value).","Write y = mx + b. Predict: plug in x. 'When?': set y equal to the value and solve for x.","Interpret in a sentence with units."],
ex:[
{q:"A taxi charges a $2.50 start fee plus $0.80 per km. Write the cost C and find the cost of 10 km.",s:["Start fee is b = 2.50, rate m = 0.80 $/km.","C = 0.8d + 2.5. For d = 10: C = 8 + 2.5 = 10.5."],a:"C = 0.8d + 2.5 → $10.50"},
{q:"Plan A: $20 + $5 per month. Plan B: $50 + $2 per month. When do they cost the same?",s:["20 + 5x = 50 + 2x → 3x = 30 → x = 10.","Cost then: 20 + 50 = 70."],a:"After 10 months, both $70"},
{q:"A plant is 12 cm after 2 weeks and 20 cm after 6 weeks. Linear model and height at week 10?",s:["m = (20−12)/(6−2) = 2 cm per week.","b = 12 − 2·2 = 8. So H = 2t + 8.","t = 10 → 28."],a:"H = 2t + 8, 28 cm"}
],
traps:["Always give the meaning of the slope with units: 'cost goes up $0.80 for each extra km'.","Decide which number is fixed (b) and which is 'per unit' (m).","Predictions far outside the data are unreliable (extrapolation)."],
hw:[],
check:[{q:"A gym costs $30 to join and $15 a month. Cost after 6 months?",a:"30 + 15·6 = $120"},{q:"What does the y-intercept of a model mean?",a:"The starting value when x = 0"}]
},

{id:"comp",g:"pre",ic:"🔗",t:"Composition & inverse functions",w:"Week 6 · topic 6",
idea:"Composition = chain two machines (the output of one feeds the next). The inverse is the machine that undoes f. Graph of the inverse is the mirror image over the line y = x.",
viz:["inv"],vizNote:"A point (a, b) on f becomes (b, a) on f⁻¹. Swap x and y.",
formulas:[
{f:"(f∘g)(x) = f(g(x))",say:"Composition",parts:["f∘g — read 'f of g'","Do g FIRST, then feed the result into f","Generally f∘g ≠ g∘f","Domain: x must be in the domain of g AND g(x) must be in the domain of f"]},
{f:"f⁻¹(f(x)) = x    f(f⁻¹(x)) = x",say:"Inverse functions undo each other",parts:["f⁻¹ — the inverse of f. It is NOT {{1|f(x)}}!","To check that two functions are inverses show BOTH compositions give x","Domain of f⁻¹ = range of f. Range of f⁻¹ = domain of f"]},
{f:"Inverse: swap x and y, then solve for y",say:"How to find the inverse",parts:["1. Write y = f(x)","2. Swap: x = f(y)","3. Solve for y. That is f⁻¹(x)","Only one-to-one functions have inverses (horizontal line test)"]}
],
steps:["Composition: replace the x of the outer function by the whole inner expression, then simplify.","Inverse: y = f(x) → swap → solve for y → state domain/range.","If f is not one-to-one (like x^2), restrict the domain first (x ≥ 0 → inverse √x)."],
ex:[
{q:"f(x) = 2x + 3, g(x) = x^2. Find (f∘g)(x), (g∘f)(x), (f∘g)(2).",s:["f(g(x)) = 2(x^2) + 3 = 2x^2 + 3.","g(f(x)) = (2x+3)^2 = 4x^2 + 12x + 9.","(f∘g)(2) = 2·4 + 3 = 11."],a:"2x^2+3;  (2x+3)^2;  11"},
{q:"Inverse of f(x) = {{2x+1|x−3}}.",s:["y = (2x+1)/(x−3). Swap: x = (2y+1)/(y−3).","x(y−3) = 2y + 1 → xy − 3x = 2y + 1.","Collect y: xy − 2y = 3x + 1 → y(x − 2) = 3x + 1.","y = (3x+1)/(x−2)."],a:"f⁻¹(x) = {{3x+1|x−2}}, x ≠ 2"},
{q:"Inverse of f(x) = 3x − 7.",s:["y = 3x − 7. Swap: x = 3y − 7 → y = (x+7)/3."],a:"f⁻¹(x) = {{x+7|3}}"},
{q:"Are f(x) = 2x + 4 and g(x) = {{x−4|2}} inverses?",s:["f(g(x)) = 2·(x−4)/2 + 4 = x.","g(f(x)) = (2x+4−4)/2 = x.","Both give x."],a:"Yes"}
],
traps:["f⁻¹(x) is not 1/f(x). The −1 is not a power here.","(f∘g)(2): compute g(2) first.","Forgetting the domain restriction when f is not one-to-one.","To show inverses you must check both compositions."],
hw:[],
check:[{q:"f(x)=x+1, g(x)=x^2. (g∘f)(3)=?",a:"16"},{q:"Inverse of y = 5x − 2",a:"y = (x+2)/5"},{q:"If f(2) = 7, then f⁻¹(7) = ?",a:"2"}]
},

{id:"trans",g:"pre",ic:"🎢",t:"Transformations of functions",w:"Week 7 · topic 7",
idea:"Moving and stretching a graph. Outside the bracket (vertical) changes act normally. Inside the bracket (horizontal) changes act backwards.",
viz:["shift"],vizNote:"Yellow: y = ½x². Blue: stretched by ½, moved right 2 and up 3: y = ½(x−2)² + 3.",
formulas:[
{f:"y = a · f( b(x − h) ) + k",say:"General transformation",parts:["k — shift UP by k (down if k < 0)","h — shift RIGHT by h (left if h < 0). Opposite of the sign inside!","a — vertical stretch by |a|; if a < 0 reflect over the x-axis","b — horizontal compression by 1/b ('squeeze by b'); if b < 0 reflect over the y-axis","Point rule: (x, y) → ( {{x|b}} + h , a·y + k )"]},
{f:"Table of the six moves",say:"Quick reference",parts:["f(x) + k — up k","f(x − h) — right h  (f(x + 3) moves LEFT 3)","−f(x) — reflect over x-axis","f(−x) — reflect over y-axis","a f(x), a > 1 — taller, a < 1 — flatter","f(bx), b > 1 — squeezed horizontally"]}
],
steps:["Pick a few key points of the original graph (vertex, intercepts, endpoints).","Apply scaling and reflections first, then the shifts.","Plot the moved points and redraw the shape through them.","Domain/range: shifts move them, stretches multiply them, reflections flip them."],
ex:[
{q:"f(x) = x^2. Describe y = 3f(x − 1) + 2 and write it out.",s:["x − 1: right 1. 3×: vertical stretch by 3. +2: up 2.","y = 3(x − 1)^2 + 2."],a:"3(x−1)^2 + 2, vertex (1, 2)"},
{q:"f(2x − 6): describe.",s:["Factor inside: f(2(x − 3)).","Compress horizontally by 2 AND shift right 3 (not 6)."],a:"Squeeze by 2, right 3"},
{q:"f has domain [−2, 3] and range [−1, 7]. Domain and range of g(x) = f(x + 3) − 4.",s:["x + 3: shift left 3 → domain [−5, 0].","−4: shift down 4 → range [−5, 3]."],a:"Domain [−5, 0], range [−5, 3]"},
{q:"f(x) = x^2 − 3x is reflected in the x-axis. Find g(x).",s:["Reflect in x-axis: g(x) = −f(x) = −x^2 + 3x."],a:"−x^2 + 3x"}
],
traps:["Horizontal changes feel backwards: f(x + 3) moves LEFT.","f(2x − 6) = f(2(x − 3)): the shift is 3, not 6.","Do scaling and reflection BEFORE shifting.","Reflecting in the x-axis changes the sign of the whole function: −f(x); in the y-axis only the x: f(−x)."],
hw:[
{n:"Homework #7",q:"f(x) = 3x^2 − x + 4 is translated by vector (−1, 3). Write g(x) = ax^2 + bx + c.",s:["Vector (−1, 3): left 1, up 3.","g(x) = f(x + 1) + 3 = 3(x+1)^2 − (x+1) + 4 + 3.","= 3x^2 + 6x + 3 − x − 1 + 7 = 3x^2 + 5x + 9."],a:"3x^2 + 5x + 9"},
{n:"Homework #2",q:"A parabola y = x^2 is reflected and translated; the new vertex is (−3, 2) and it opens down. Find g(x) in the form ax^2 + bx + c.",s:["Reflected → a = −1. Vertex form: g(x) = −(x + 3)^2 + 2.","Expand: −(x^2 + 6x + 9) + 2 = −x^2 − 6x − 7."],a:"−x^2 − 6x − 7"},
{n:"Homework #6",q:"f(x) = (x+1)^2 + 4 is translated 2 units right and 4 units up. Find g and state the range of g.",s:["Right 2: replace x by x − 2 → (x − 1)^2 + 4. Up 4: add 4.","g(x) = (x − 1)^2 + 8. Vertex (1, 8) opening up."],a:"g(x) = (x−1)^2 + 8, range [8, ∞)"}
],
check:[{q:"y = −f(x + 2) + 1. Describe.",a:"Left 2, reflect over x-axis, up 1"},{q:"The vertex of y = 2(x − 4)^2 + 5",a:"(4, 5)"},{q:"f(−x) does what to the graph?",a:"Reflects it over the y-axis"}]
},

{id:"quad",g:"pre",ic:"🔮",t:"Quadratic equations & complex numbers",w:"Week 8 · topic 8–9",
idea:"Three ways to solve ax^2+bx+c=0: factor, complete the square, or the formula. When the discriminant is negative the answers are complex numbers: a + bi.",
viz:[],
formulas:[
{f:"x = {{−b ± √{b^2 − 4ac}|2a}}",say:"Quadratic formula",parts:["Put the equation in ax^2 + bx + c = 0 FIRST","a, b, c — the three numbers (watch the signs)","The ± gives two answers. 2a divides the whole numerator."]},
{f:"Δ = b^2 − 4ac",say:"Discriminant",parts:["Δ > 0 — two different real roots","Δ = 0 — one repeated real root","Δ < 0 — two complex (non-real) conjugate roots","Sum of roots = −b/a, product of roots = c/a (use to check)"]},
{f:"i = √{−1},  i^2 = −1,  i^3 = −i,  i^4 = 1",say:"The imaginary unit",parts:["i — a symbol defined by i^2 = −1","Powers repeat in a cycle of 4: i, −1, −i, 1","To find i^n: divide n by 4 and look at the remainder (0→1, 1→i, 2→−1, 3→−i)","√{−n} = i√{n}"]},
{f:"a + bi",say:"Complex number",parts:["a — real part, b — imaginary part (the number in front of i)","Conjugate of a + bi is a − bi","(a + bi)(a − bi) = a^2 + b^2  (always real)","Add/subtract: real with real, imaginary with imaginary","Multiply: FOIL then replace i^2 with −1","Divide: multiply top and bottom by the conjugate of the bottom"]}
],
steps:["Solve ax^2+bx+c=0: try factoring; if hard, use the formula.","Complete the square (a = 1): add (b/2)^2 to both sides → (x + b/2)^2 = (b/2)^2 − c. If a ≠ 1 divide by a first.","Complex division: multiply numerator AND denominator by the conjugate, then simplify."],
ex:[
{q:"Solve 2x^2 − 3x − 2 = 0.",s:["Discriminant: 9 + 16 = 25, √25 = 5.","x = (3 ± 5)/4 → x = 2 or x = −1/2."],a:"x = 2 or x = −1/2"},
{q:"Solve x^2 − 4x + 5 = 0.",s:["Δ = 16 − 20 = −4. √{−4} = 2i.","x = (4 ± 2i)/2 = 2 ± i."],a:"x = 2 ± i"},
{q:"Compute (2 − 3i)/(1 − 2i).",s:["Multiply by (1 + 2i)/(1 + 2i): denominator (1−2i)(1+2i) = 1 + 4 = 5.","Numerator (2 − 3i)(1 + 2i) = 2 + 4i − 3i − 6i^2 = 2 + i + 6 = 8 + i."],a:"{{8 + i|5}}"},
{q:"Compute i^{100} and i^{1002}.",s:["100 ÷ 4 remainder 0 → 1.","1002 ÷ 4 remainder 2 → −1."],a:"1 and −1"}
],
traps:["Put the equation equal to 0 before using the formula. If b is negative, −b becomes positive.","The ± and the 2a apply to the whole numerator.","After multiplying, replace i^2 by −1 (the most forgotten step).","Completing the square with a ≠ 1: divide by a first."],
hw:[
{n:"Homework #39",q:"(26 + 39i)/(2 − 3i)",s:["Multiply by (2 + 3i): denominator 4 + 9 = 13.","Numerator: 52 + 78i + 78i + 117i^2 = 52 − 117 + 156i = −65 + 156i.","Divide by 13."],a:"−5 + 12i"},
{n:"Homework #38",q:"(5 − i)/(3 + 4i)",s:["Multiply by (3 − 4i): denominator 9 + 16 = 25.","Numerator: 15 − 20i − 3i + 4i^2 = 11 − 23i."],a:"{{11 − 23i|25}}"},
{n:"Homework #40",q:"25/(4 − 3i)",s:["Multiply by (4 + 3i): denominator 25.","Numerator 25(4 + 3i). Cancel 25."],a:"4 + 3i"},
{n:"Homework #49",q:"√{−3} · √{−12}",s:["Pull out the i first: i√3 · i√12 = i^2 √36 = −6.","(Do NOT combine the roots first: √{(−3)(−12)} would give +6, which is wrong.)"],a:"−6"},
{n:"Homework #59–64",q:"Solve x^2 − 6x + 10 = 0 and x^2 + x + 1 = 0.",s:["First: Δ = 36 − 40 = −4 → x = (6 ± 2i)/2 = 3 ± i.","Second: Δ = 1 − 4 = −3 → x = (−1 ± i√3)/2."],a:"3 ± i;   {{−1 ± i√{3}|2}}"},
{n:"Homework #57",q:"x^2 + 49 = 0",s:["x^2 = −49 → x = ±√{−49} = ±7i."],a:"±7i"}
],
check:[{q:"Discriminant of x^2 − 6x + 9",a:"36 − 36 = 0, one repeated root"},{q:"i^7 = ?",a:"i^3 = −i (7 mod 4 = 3)"},{q:"(3 + 2i)(3 − 2i)",a:"13"},{q:"Sum of the roots of 2x^2 − 8x + 5 = 0",a:"−b/a = 4"}]
},

{id:"poly",g:"pre",ic:"📊",t:"Polynomials & division",w:"Week 9 · topic 10–11",
idea:"A polynomial is a sum of powers of x. Its leading term decides how the ends behave. Long and synthetic division let you divide one polynomial by another.",
viz:["poly"],vizNote:"Degree 3, positive leading coefficient: left end down, right end up. It crosses at −2, 1 and 3.",
formulas:[
{f:"f(x) = a_n x^n + a_{n−1}x^{n−1} + … + a_1 x + a_0",say:"Polynomial",parts:["n — the degree (highest power)","a_n — the leading coefficient","Max n real zeros and max n − 1 turning points"]},
{f:"End behavior",say:"Decided by the leading term only",parts:["Even degree, a_n > 0 — both ends UP","Even degree, a_n < 0 — both ends DOWN","Odd degree, a_n > 0 — left DOWN, right UP","Odd degree, a_n < 0 — left UP, right DOWN"]},
{f:"f(x) = d(x) · q(x) + r(x)",say:"Division algorithm",parts:["f(x) — dividend","d(x) — divisor","q(x) — quotient","r(x) — remainder, its degree is less than the degree of d(x)"]},
{f:"Synthetic division by (x − c)",say:"Shortcut for dividing by x − c",parts:["Write the coefficients of f, with 0 for missing powers","Bring down the first coefficient; multiply by c; add to the next; repeat","Last number = remainder, the others = quotient coefficients (one degree lower)","For x + 3 use c = −3; for x − 3 use c = 3"]}
],
steps:["Long division: divide leading terms → multiply back → subtract (all signs flip!) → bring down → repeat until the remainder has lower degree.","Write missing powers as 0: x^3 − 2 = x^3 + 0x^2 + 0x − 2.","Answer in the form quotient + {{remainder|divisor}}."],
ex:[
{q:"Long division: (4x^3 + 2x^2 − 2x − 3) ÷ (2x + 1).",s:["4x^3 ÷ 2x = 2x^2. 2x^2(2x+1) = 4x^3 + 2x^2. Subtract: −2x − 3.","−2x ÷ 2x = −1. −1(2x+1) = −2x − 1. Subtract: −2.","Quotient 2x^2 − 1, remainder −2."],a:"2x^2 − 1 remainder −2"},
{q:"Synthetic division: (x^3 − 8x + 2) ÷ (x + 3).",s:["c = −3, coefficients 1, 0, −8, 2.","Bring down 1. 1·(−3) = −3 → 0 + (−3) = −3. (−3)(−3) = 9 → −8 + 9 = 1. 1·(−3) = −3 → 2 − 3 = −1."],a:"x^2 − 3x + 1 remainder −1"},
{q:"Describe the end behavior of f(x) = −2x^4 + x^2 − 5.",s:["Even degree, negative leading coefficient."],a:"Both ends go down"}
],
traps:["For divisor x + 3 use c = −3.","Missing powers MUST be filled with zero coefficients.","Subtract the whole product: every sign flips.","Result form: f = divisor · quotient + remainder."],
hw:[
{n:"Homework #19",q:"Long division: (x^3 + 6x + 3) ÷ (x^2 − 2x + 2)",s:["x^3 ÷ x^2 = x. x(x^2 − 2x + 2) = x^3 − 2x^2 + 2x. Subtract: 2x^2 + 4x + 3.","2x^2 ÷ x^2 = 2. 2(x^2 − 2x + 2) = 2x^2 − 4x + 4. Subtract: 8x − 1."],a:"x + 2 remainder 8x − 1"},
{n:"Homework #20",q:"Long division: (3x^4 − 5x^3 − 20x − 5) ÷ (x^2 + x + 3)",s:["3x^2: 3x^4 + 3x^3 + 9x^2. Subtract: −8x^3 − 9x^2 − 20x − 5.","−8x: −8x^3 − 8x^2 − 24x. Subtract: −x^2 + 4x − 5.","−1: −x^2 − x − 3. Subtract: 5x − 2."],a:"3x^2 − 8x − 1 remainder 5x − 2"},
{n:"Homework #17",q:"Long division: (4x^3 + 2x^2 − 2x − 3) ÷ (2x + 1)",s:["Quotient 2x^2 − 1, remainder −2 (worked above)."],a:"2x^2 − 1 remainder −2"},
{n:"Homework #39–42",q:"Use synthetic division and the Remainder Theorem to evaluate P(c): P(x) = x^3 + 3x^2 − 7x + 6, c = 2.",s:["Coefficients 1, 3, −7, 6 with c = 2: bring 1; 2 → 3 + 2 = 5; 10 → −7 + 10 = 3; 6 → 6 + 6 = 12."],a:"P(2) = 12"},
{n:"Homework #40",q:"Use synthetic division and the Remainder Theorem to evaluate P(c): P(x) = 2x^2 + 9x + 1, c = 1/2.",s:["Plug in: 2·(1/4) + 9/2 + 1 = 1/2 + 9/2 + 1 = 6."],a:"P(1/2) = 6"}
],
check:[{q:"Degree and leading coefficient of 3x^2 − 5x^5 + 1",a:"Degree 5, leading coefficient −5"},{q:"Remainder when x^2 + 3x + 1 is divided by x − 2",a:"f(2) = 4 + 6 + 1 = 11"},{q:"Synthetic division needs c = ? for x + 4",a:"c = −4"}]
},

{id:"zeros",g:"pre",ic:"🎯",t:"Zeros of polynomials",w:"Week 10 · topic 12–13",
idea:"A zero is an x where f(x) = 0 (an x-intercept). The Remainder and Factor Theorems turn 'is this a zero?' into 'plug it in'.",
viz:["poly"],
formulas:[
{f:"Remainder Theorem: remainder of f ÷ (x − c) is f(c)",say:"Remainder theorem",parts:["c — any number","f(c) — plug c into f. That IS the remainder (no division needed)"]},
{f:"Factor Theorem: (x − c) is a factor ⟺ f(c) = 0",say:"Factor theorem",parts:["If f(c) = 0, then c is a zero and (x − c) divides f exactly","If you find a zero, divide it out to get a smaller polynomial"]},
{f:"Rational Zeros Theorem: possible zeros = ± {{p|q}}",say:"Candidates for rational zeros",parts:["p — a factor of the constant term a_0","q — a factor of the leading coefficient a_n","List all ± p/q, then test them (start with ±1, ±2)"]},
{f:"Multiplicity: factor (x − r)^k",say:"How a graph behaves at a zero",parts:["k odd — the graph CROSSES the x-axis (k = 1 straight, k = 3 flattens)","k even — the graph TOUCHES the axis and bounces back","Complex zeros of real polynomials come in conjugate pairs a ± bi","A degree-n polynomial has exactly n zeros counting multiplicity (including complex)"]}
],
steps:["List the candidates ± p/q.","Test with synthetic division until the remainder is 0.","Repeat on the quotient (smaller degree). Finish with factoring or the quadratic formula.","Write f(x) = a(x − r_1)(x − r_2)…","Sketch: intercepts → multiplicity behavior → end behavior → connect smoothly."],
ex:[
{q:"Find all zeros of f(x) = x^3 − 2x^2 − 5x + 6.",s:["Constant 6, leading 1 → candidates ±1, ±2, ±3, ±6.","f(1) = 1 − 2 − 5 + 6 = 0 ✓ so (x − 1) is a factor.","Divide: x^3 − 2x^2 − 5x + 6 = (x − 1)(x^2 − x − 6) = (x − 1)(x − 3)(x + 2)."],a:"x = 1, 3, −2"},
{q:"Find a polynomial with real coefficients of degree 3 with zeros 2 and 1 + i.",s:["Complex zeros come in conjugate pairs → 1 − i is also a zero.","(x − (1+i))(x − (1−i)) = (x − 1)^2 + 1 = x^2 − 2x + 2.","Multiply by (x − 2): x^3 − 2x^2 + 2x − 2x^2 + 4x − 4."],a:"x^3 − 4x^2 + 6x − 4"},
{q:"For which k is (x − 2) a factor of x^3 − kx + 6?",s:["Factor theorem: f(2) = 0 → 8 − 2k + 6 = 0 → k = 7."],a:"k = 7"},
{q:"f(x) = (x − 1)^2 (x + 2). Behavior at each zero?",s:["x = 1 has multiplicity 2 (even): touches and bounces.","x = −2 has multiplicity 1: crosses."],a:"Touches at 1, crosses at −2"}
],
traps:["Testing all candidates is long: start with ±1 and ±2.","A cancelled factor in a rational function is a hole, not a zero issue.","A graph with a repeated zero touches the axis, it does not cross.","Zeros count with multiplicity when you match the degree."],
hw:[],
check:[{q:"Is (x − 3) a factor of x^3 − 27?",a:"Yes, f(3) = 0"},{q:"Possible rational zeros of 2x^3 − x + 6",a:"± factors of 6 over factors of 2: ±1, ±2, ±3, ±6, ±1/2, ±3/2"},{q:"Zero 2 with multiplicity 3: cross or touch?",a:"Cross (odd), but flattens"}]
},

{id:"rat",g:"pre",ic:"🌀",t:"Rational functions",w:"Week 11 · topic 14–15",
idea:"A fraction of two polynomials. Denominator zeros that stay are vertical asymptotes; zeros that cancel are holes. Compare degrees for the horizontal asymptote.",
viz:["rat"],vizNote:"y = 2x/(x − 2): vertical asymptote x = 2, horizontal asymptote y = 2, passes through (0, 0).",
formulas:[
{f:"f(x) = {{P(x)|Q(x)}},   Q(x) ≠ 0",say:"Rational function",parts:["P(x) — numerator polynomial","Q(x) — denominator polynomial. Its zeros are excluded from the domain"]},
{f:"Vertical asymptote: zero of Q that does not cancel",say:"Vertical asymptotes and holes",parts:["Factor top and bottom first!","Factor cancels → HOLE (find its y by plugging into the simplified function)","Factor stays in the denominator → vertical asymptote x = that zero"]},
{f:"Horizontal asymptote (n = deg P, m = deg Q)",say:"Compare the degrees",parts:["n < m — y = 0","n = m — y = {{leading coeff of P|leading coeff of Q}}","n > m — no horizontal asymptote; if n = m + 1 there is a slant (oblique) asymptote: do long division, the quotient (without remainder) is the line"]},
{f:"x-intercepts: zeros of P (not cancelled).  y-intercept: f(0)",say:"Intercepts",parts:["x-intercept: set the numerator = 0","y-intercept: plug in x = 0"]}
],
steps:["Factor numerator and denominator.","Domain: all x with Q(x) ≠ 0.","Cancel common factors → holes. Remaining denominator zeros → vertical asymptotes.","Horizontal asymptote by degrees. Intercepts.","Test points between the key x-values to get the sign and sketch."],
ex:[
{q:"Analyze f(x) = {{4x − 4|x + 2}}.",s:["VA: x + 2 = 0 → x = −2.","Degrees equal: HA y = 4/1 = 4.","x-intercept: 4x − 4 = 0 → x = 1. y-intercept: f(0) = −4/2 = −2."],a:"VA x = −2, HA y = 4, (1,0), (0,−2)"},
{q:"Analyze f(x) = {{x^2 − 4|x − 2}}.",s:["Factor: (x−2)(x+2)/(x−2). Cancels → hole at x = 2.","Simplified: x + 2, so the hole is at (2, 4). It is a line with a hole."],a:"Hole at (2, 4), no VA"},
{q:"Slant asymptote of f(x) = {{x^2 + 1|x}}.",s:["Divide: x^2/x = x, remainder 1/x.","The line y = x."],a:"y = x"},
{q:"Solve {{x − 1|x + 2}} ≥ 0.",s:["Zeros: x = 1 (numerator), x = −2 (denominator, not allowed).","Sign chart: x < −2 positive; −2 < x < 1 negative; x > 1 positive.","Include 1 (equals zero), exclude −2."],a:"(−∞, −2) ∪ [1, ∞)"}
],
traps:["A cancelled factor is a HOLE, not a vertical asymptote.","The graph can cross a horizontal asymptote in the middle; it describes only the ends.","Always factor first, otherwise you miss holes.","Denominator zero is never included in the answer."],
hw:[
{n:"Homework #25",q:"s(x) = {{6x^2 + 1|2x^2 + x − 1}}: asymptotes.",s:["Denominator 2x^2 + x − 1 = (2x − 1)(x + 1) → VA x = 1/2 and x = −1.","Degrees equal: HA y = 6/2 = 3."],a:"VA x = 1/2, x = −1;  HA y = 3"},
{n:"Homework #23",q:"r(x) = {{6x|x^2 + 2}}: asymptotes.",s:["x^2 + 2 is never 0 → no vertical asymptote.","Degree 1 < 2 → HA y = 0."],a:"No VA; HA y = 0"},
{n:"Homework #45",q:"r(x) = {{18|(x − 3)^2}}: intercepts, asymptotes, domain, range.",s:["VA x = 3; HA y = 0; y-intercept 18/9 = 2; no x-intercept.","Always positive, never touches 0."],a:"Domain x ≠ 3; range y > 0"},
{n:"Homework #47",q:"s(x) = {{4x − 8|(x − 4)(x + 1)}}",s:["VA x = 4, x = −1; HA y = 0; x-intercept 2 (4x − 8 = 0); y-intercept (−8)/(−4) = 2."],a:"VA 4, −1; HA 0; (2, 0); (0, 2)"}
],
check:[{q:"HA of {{3x^2|x^2 + 5}}",a:"y = 3"},{q:"VA of {{x + 1|x^2 − 9}}",a:"x = 3 and x = −3"},{q:"Domain of {{1|x − 7}}",a:"all x except 7"},{q:"Does {{x − 2|x^2 − 4}} have a hole or a VA at x = 2?",a:"A hole (factor cancels); VA only at x = −2"}]
}
);
