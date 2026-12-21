window.EXAMS=[
{name:"Final – Variant 1",blurb:"20 questions · 80 min · no calculator. 9 multiple choice (1 pt), 8 solution-required (2 pts), 3 applications (3 pts).",q:[
{t:"MC",q:"Domain of f(x) = {{√{x − 2}|x − 5}}",o:["[2, 5) ∪ (5, ∞)","(2, ∞)","[2, ∞)","(−∞, 5) ∪ (5, ∞)"],a:0,w:"Root needs x ≥ 2, denominator needs x ≠ 5.",tag:"func"},
{t:"MC",q:"Vertex of y = 2(x − 3)^2 + 1",o:["(3, 1)","(−3, 1)","(3, −1)","(2, 1)"],a:0,w:"Vertex form a(x − h)^2 + k gives (h, k) = (3, 1).",tag:"types"},
{t:"MC",q:"Slope of a line perpendicular to 3x − 2y = 12",o:["3/2","−3/2","2/3","−2/3"],a:3,w:"3x − 2y = 12 → y = (3/2)x − 6, slope 3/2. Perpendicular: flip and change the sign → −2/3.",tag:"lin"},
{t:"MC",q:"i^{43} = ?",o:["i","−i","1","−1"],a:1,w:"43 mod 4 = 3, and i^3 = −i.",tag:"quad"},
{t:"MC",q:"log_2 8 + log_3 9 = ?",o:["4","5","6","17"],a:1,w:"3 + 2 = 5.",tag:"log"},
{t:"MC",q:"Remainder when x^3 − 2x + 5 is divided by x − 2",o:["5","7","9","11"],a:2,w:"Remainder theorem: f(2) = 8 − 4 + 5 = 9.",tag:"poly"},
{t:"MC",q:"cos(5π/6) = ?",o:["√3/2","−√3/2","−1/2","1/2"],a:1,w:"5π/6 = 150°, quadrant II, reference 30°; cos is negative: −√3/2.",tag:"trig1"},
{t:"MC",q:"Σ from k = 1 to 4 of 2k = ?",o:["10","16","20","24"],a:2,w:"2 + 4 + 6 + 8 = 20.",tag:"sigma"},
{t:"MC",q:"C(6, 2) = ?",o:["12","15","30","36"],a:1,w:"6·5/2 = 15.",tag:"count"},
{t:"SR",q:"Solve x^2 − 4x + 5 = 0.",a:"x = 2 ± i",s:["Δ = 16 − 20 = −4, √{−4} = 2i.","x = (4 ± 2i)/2 = 2 ± i."],tag:"quad"},
{t:"SR",q:"Solve 3e^x = 12.",a:"x = ln 4",s:["Isolate: e^x = 4.","Take ln of both sides: x = ln 4."],tag:"expeq"},
{t:"SR",q:"Solve log_2 x + log_2(x − 2) = 3.",a:"x = 4",s:["Combine: log_2[x(x − 2)] = 3 → x(x − 2) = 8.","x^2 − 2x − 8 = 0 → (x − 4)(x + 2) = 0.","x = −2 makes a log argument negative → reject. x = 4."],tag:"logeq"},
{t:"SR",q:"Find the inverse of f(x) = {{x + 1|x − 2}}.",a:"f⁻¹(x) = {{2x + 1|x − 1}}",s:["y = (x + 1)/(x − 2). Swap: x = (y + 1)/(y − 2).","xy − 2x = y + 1 → y(x − 1) = 2x + 1.","y = (2x + 1)/(x − 1)."],tag:"comp"},
{t:"SR",q:"Decompose {{3x + 5|(x + 1)(x + 2)}} into partial fractions.",a:"{{2|x + 1}} + {{1|x + 2}}",s:["3x + 5 = A(x + 2) + B(x + 1).","x = −1: 2 = A. x = −2: −1 = −B → B = 1.","Check x = 0: 5/2 = 2 + 1/2 ✓."],tag:"pf"},
{t:"SR",q:"Solve the system 2x + 3y = 12 and 4x − y = 10.",a:"(3, 2)",s:["From the second: y = 4x − 10.","2x + 3(4x − 10) = 12 → 14x = 42 → x = 3. y = 2."],tag:"sys"},
{t:"SR",q:"An arithmetic sequence has a_3 = 10 and a_7 = 22. Find S_10.",a:"175",s:["4d = 12 → d = 3. a_1 = 10 − 6 = 4.","S_10 = 10/2 · (2·4 + 9·3) = 5 · 35 = 175."],tag:"arith"},
{t:"SR",q:"Simplify {{1 − cos²x|sin x cos x}}.",a:"tan x",s:["1 − cos²x = sin²x.","sin²x/(sin x cos x) = sin x/cos x = tan x."],tag:"trig2"},
{t:"AM",q:"A bakery makes x cakes and y pies a day. Constraints: x + y ≤ 10, 2x + y ≤ 16, x, y ≥ 0. Profit is 5x + 4y dollars. Find the best production and the profit.",a:"6 cakes and 4 pies: $46",s:["Corners: (0,0), (8,0), (0,10), and the intersection of x + y = 10 and 2x + y = 16: x = 6, y = 4.","P: 0, 40, 40, 30 + 16 = 46.","Max at (6, 4)."],tag:"lp"},
{t:"AM",q:"$2000 is invested at 4% interest compounded continuously. After how many years does it reach $6000? Leave the answer exact.",a:"t = 25 ln 3 years",s:["2000 e^{0.04t} = 6000 → e^{0.04t} = 3.","0.04t = ln 3 → t = ln 3 / 0.04 = 25 ln 3 ≈ 27.5 years."],tag:"expeq"},
{t:"AM",q:"A ball is dropped from 10 m. After each bounce it rises to 60% of its previous height. Find the total distance travelled until it stops.",a:"40 m",s:["Down 10. Then each bounce goes up and down: heights 6, 3.6, … a geometric series with a_1 = 6, r = 0.6.","Sum of heights = 6/(1 − 0.6) = 15, travelled twice = 30.","Total 10 + 30 = 40 m."],tag:"geom"}
]},

{name:"Final – Variant 2",blurb:"20 questions · 80 min · no calculator. Another mix of the same topics.",q:[
{t:"MC",q:"Domain of f(x) = ln(x^2 − 9)",o:["(−3, 3)","x < −3 or x > 3","[−3, 3]","all real numbers"],a:1,w:"Need x^2 − 9 > 0 → x < −3 or x > 3.",tag:"log"},
{t:"MC",q:"Range of f(x) = 2^x − 3",o:["(0, ∞)","(−3, ∞)","(3, ∞)","(−∞, −3)"],a:1,w:"2^x > 0, so f > −3.",tag:"exp"},
{t:"MC",q:"Horizontal asymptote of f(x) = {{6x^2 + 1|2x^2 − x}}",o:["y = 0","y = 6","y = 3","none"],a:2,w:"Equal degrees: 6/2 = 3.",tag:"rat"},
{t:"MC",q:"Solution set of |2x − 1| < 5",o:["(−2, 3)","(−3, 2)","(−∞, −2) ∪ (3, ∞)","(−2, 2)"],a:0,w:"−5 < 2x − 1 < 5 → −4 < 2x < 6 → −2 < x < 3.",tag:"alg"},
{t:"MC",q:"sin(−π/6) = ?",o:["1/2","−1/2","√3/2","−√3/2"],a:1,w:"sin is odd: −sin(π/6) = −1/2.",tag:"trig1"},
{t:"MC",q:"How many subsets does a 4-element set have?",o:["8","12","16","24"],a:2,w:"2^4 = 16.",tag:"sets"},
{t:"MC",q:"P(5, 2) = ?",o:["10","20","25","120"],a:1,w:"5 · 4 = 20.",tag:"count"},
{t:"MC",q:"Sum of the infinite series 9 + 3 + 1 + 1/3 + …",o:["12","27/2","18","does not exist"],a:1,w:"r = 1/3, S = 9/(1 − 1/3) = 27/2.",tag:"geom"},
{t:"MC",q:"(3 + 2i)(3 − 2i) = ?",o:["5","9 − 4i","13","9 + 4i"],a:2,w:"a^2 + b^2 = 9 + 4 = 13.",tag:"quad"},
{t:"SR",q:"Find all zeros of x^3 − 3x^2 − 4x + 12.",a:"x = 3, 2, −2",s:["Group: x^2(x − 3) − 4(x − 3) = (x − 3)(x^2 − 4).","(x − 3)(x − 2)(x + 2)."],tag:"zeros"},
{t:"SR",q:"Divide 2x^3 − 3x^2 + x − 5 by x − 2.",a:"2x^2 + x + 3 remainder 1",s:["Synthetic division with c = 2: coefficients 2, −3, 1, −5.","2 → 2·2 = 4, −3 + 4 = 1 → 1·2 = 2, 1 + 2 = 3 → 3·2 = 6, −5 + 6 = 1."],tag:"poly"},
{t:"SR",q:"Solve e^{2x} − 7e^x + 12 = 0.",a:"x = ln 3 or x = ln 4",s:["u = e^x: u^2 − 7u + 12 = 0 → (u − 3)(u − 4) = 0.","e^x = 3 → x = ln 3; e^x = 4 → x = ln 4."],tag:"expeq"},
{t:"SR",q:"Solve log(x + 2) + log(x − 1) = 1.",a:"x = 3",s:["(x + 2)(x − 1) = 10 → x^2 + x − 12 = 0 → (x + 4)(x − 3) = 0.","x = −4 makes the logs undefined. x = 3."],tag:"logeq"},
{t:"SR",q:"Start with y = x^2. Reflect in the x-axis, shift left 2 and up 5. Write the equation and the range.",a:"y = −(x + 2)^2 + 5, range (−∞, 5]",s:["Reflect: −x^2. Left 2: −(x + 2)^2. Up 5: −(x + 2)^2 + 5.","Opens down, vertex (−2, 5)."],tag:"trans"},
{t:"SR",q:"Solve cos x = −√2/2 for 0 ≤ x ≤ 2π.",a:"x = 3π/4 or 5π/4",s:["Reference angle π/4. cos is negative in quadrants II and III.","π − π/4 = 3π/4 and π + π/4 = 5π/4."],tag:"trig1"},
{t:"SR",q:"Solve x + y + z = 4, x − y + z = 2, 2x + y − z = 1.",a:"(1, 1, 2)",s:["Add the first two: 2x + 2z = 6 → x + z = 3. Subtract: 2y = 2 → y = 1.","Third: 2x + 1 − z = 1 → z = 2x. Then x + 2x = 3 → x = 1, z = 2."],tag:"sys"},
{t:"SR",q:"Evaluate Σ from k = 1 to 10 of (3k − 1).",a:"155",s:["3 · (1 + … + 10) − 10 = 3 · 55 − 10 = 155."],tag:"sigma"},
{t:"AM",q:"A farmer plants x acres of corn and y acres of wheat. x + y ≤ 60, x ≤ 40, y ≤ 30, x, y ≥ 0. Profit 300x + 200y per season. Find the best plan and profit.",a:"40 acres corn, 20 acres wheat: $16,000",s:["Corners: (0,0), (40,0), (40,20), (30,30), (0,30).","P: 0, 12000, 16000, 15000, 6000.","Maximum at (40, 20)."],tag:"lp"},
{t:"AM",q:"Plan A: $15 plus $0.10 per minute. Plan B: $5 plus $0.20 per minute. For how many minutes do they cost the same? What is that cost?",a:"100 minutes, $25",s:["15 + 0.1m = 5 + 0.2m → 10 = 0.1m → m = 100.","Cost: 15 + 10 = 25."],tag:"model"},
{t:"AM",q:"A sample of 80 g decays with half-life 6 days. Write the amount A(t) and find when 5 g remain.",a:"A(t) = 80(1/2)^{t/6}; 24 days",s:["A(t) = 80(1/2)^{t/6}.","5/80 = 1/16 = (1/2)^4 → t/6 = 4 → t = 24."],tag:"expeq"}
]},

{name:"Final – Variant 3",blurb:"20 questions · 80 min · no calculator. Third mix.",q:[
{t:"MC",q:"f(x) = x^2 − 3x. Find f(−2).",o:["−2","2","10","−10"],a:2,w:"(−2)^2 − 3(−2) = 4 + 6 = 10.",tag:"func"},
{t:"MC",q:"The inverse of f(x) = 3x − 6 is",o:["{{x − 6|3}}","{{x + 6|3}}","{{1|3x − 6}}","3x + 6"],a:1,w:"y = 3x − 6; swap: x = 3y − 6 → y = (x + 6)/3.",tag:"comp"},
{t:"MC",q:"Slope of the line through (1, 2) and (3, 8)",o:["2","3","6","1/3"],a:1,w:"(8 − 2)/(3 − 1) = 3.",tag:"lin"},
{t:"MC",q:"Discriminant of x^2 − 6x + 9",o:["0","18","−72","36"],a:0,w:"36 − 36 = 0: one repeated root.",tag:"quad"},
{t:"MC",q:"f(x) = (x − 1)^2 (x + 2). At x = 1 the graph",o:["crosses the axis","touches the axis and turns back","has an asymptote","has a hole"],a:1,w:"Multiplicity 2 is even: it touches and bounces.",tag:"zeros"},
{t:"MC",q:"log_3(1/27) = ?",o:["3","−3","1/3","−1/3"],a:1,w:"3^{−3} = 1/27.",tag:"log"},
{t:"MC",q:"cos 300° = ?",o:["−1/2","1/2","√3/2","−√3/2"],a:1,w:"Quadrant IV, reference 60°, cos positive: 1/2.",tag:"trig1"},
{t:"MC",q:"sin(180° − x) + sin(−x) = ?",o:["0","2 sin x","−2 sin x","sin x"],a:0,w:"sin x − sin x = 0.",tag:"trig2"},
{t:"MC",q:"How many different arrangements of the letters of BOOK?",o:["24","12","6","8"],a:1,w:"4!/2! = 12.",tag:"count"},
{t:"SR",q:"Solve |2x − 3| ≥ 5.",a:"x ≤ −1 or x ≥ 4",s:["2x − 3 ≥ 5 → x ≥ 4.","2x − 3 ≤ −5 → x ≤ −1."],tag:"alg"},
{t:"SR",q:"For g(x) = x^2 − 6x + 5 find the vertex and the x-intercepts.",a:"Vertex (3, −4); x-intercepts 1 and 5",s:["x = −b/2a = 3. g(3) = 9 − 18 + 5 = −4.","(x − 1)(x − 5) = 0."],tag:"types"},
{t:"SR",q:"For f(x) = {{2x − 6|(x − 3)(x + 1)}} find holes and asymptotes.",a:"Hole at (3, 1/2); VA x = −1; HA y = 0",s:["Factor top: 2(x − 3). Cancel (x − 3): hole at x = 3.","Simplified 2/(x + 1): at x = 3 it is 2/4 = 1/2.","VA at x = −1; degree top 1 < bottom 2 (original) → HA y = 0."],tag:"rat"},
{t:"SR",q:"Solve 5^x = 3^{x + 2}.",a:"x = {{2 ln 3|ln 5 − ln 3}}",s:["x ln 5 = (x + 2) ln 3.","x(ln 5 − ln 3) = 2 ln 3."],tag:"expeq"},
{t:"SR",q:"Solve log_3 x + log_3(x + 6) = 3.",a:"x = 3",s:["x(x + 6) = 27 → x^2 + 6x − 27 = 0 → (x + 9)(x − 3) = 0.","x = −9 rejected (log of negative)."],tag:"logeq"},
{t:"SR",q:"Decompose {{1|x(x + 2)}}.",a:"{{1/2|x}} − {{1/2|x + 2}}",s:["1 = A(x + 2) + Bx.","x = 0: 1 = 2A → A = 1/2. x = −2: 1 = −2B → B = −1/2."],tag:"pf"},
{t:"SR",q:"A geometric sequence has a_1 = 2 and r = 3. Find S_6.",a:"728",s:["S_6 = 2(3^6 − 1)/(3 − 1) = 3^6 − 1 = 729 − 1 = 728."],tag:"geom"},
{t:"SR",q:"A committee of 3 is chosen from 5 men and 4 women. How many committees have at least one man?",a:"80",s:["Total C(9, 3) = 84. No men: C(4, 3) = 4.","84 − 4 = 80."],tag:"count"},
{t:"AM",q:"A ball is thrown so its height is h(t) = −16t^2 + 64t + 80 feet. Find the maximum height and when it hits the ground.",a:"Max 144 ft at t = 2 s; lands at t = 5 s",s:["Vertex: t = −64/(2·(−16)) = 2. h(2) = −64 + 128 + 80 = 144.","h = 0: t^2 − 4t − 5 = 0 → (t − 5)(t + 1) = 0 → t = 5."],tag:"types"},
{t:"AM",q:"A theater sold 100 tickets for $620. Adult tickets cost $8 and child tickets $5. How many of each?",a:"40 adult, 60 child",s:["A + C = 100, 8A + 5C = 620.","8A + 5(100 − A) = 620 → 3A = 120 → A = 40, C = 60."],tag:"sys"},
{t:"AM",q:"A job pays $30,000 in year 1 and rises by $2,000 every year. How much is earned in total over 10 years?",a:"$390,000",s:["Arithmetic: a_1 = 30000, d = 2000.","S_10 = 10/2 (2·30000 + 9·2000) = 5 · 78000 = 390000."],tag:"arith"}
]},

{name:"Final – Variant 4",blurb:"20 questions · 80 min · no calculator. Fourth mix.",q:[
{t:"MC",q:"Domain of f(x) = {{3|√{x − 4}}}",o:["[4, ∞)","(4, ∞)","(−∞, 4)","x ≠ 4"],a:1,w:"Root in the denominator: x − 4 > 0.",tag:"func"},
{t:"MC",q:"Expand (x − 5)^2",o:["x^2 − 25","x^2 − 10x + 25","x^2 + 10x + 25","x^2 − 5x + 25"],a:1,w:"a^2 − 2ab + b^2 with a = x, b = 5.",tag:"alg"},
{t:"MC",q:"Maximum value of y = −x^2 + 4x + 1",o:["1","4","5","−5"],a:2,w:"Vertex x = 2, y = −4 + 8 + 1 = 5.",tag:"types"},
{t:"MC",q:"i^{2002} = ?",o:["1","−1","i","−i"],a:1,w:"2002 mod 4 = 2 → i^2 = −1.",tag:"quad"},
{t:"MC",q:"Vertical asymptote of y = ln(x − 2)",o:["x = 0","x = 2","y = 2","x = −2"],a:1,w:"The argument must be > 0; the boundary x = 2 is the asymptote.",tag:"log"},
{t:"MC",q:"Solve 2^x = 32.",o:["4","5","16","6"],a:1,w:"32 = 2^5.",tag:"exp"},
{t:"MC",q:"tan 225° = ?",o:["−1","1","√3","−√3/3"],a:1,w:"225° is quadrant III, reference 45°, tan is positive there: 1.",tag:"trig1"},
{t:"MC",q:"Σ from i = 1 to 5 of 2^{i − 1} = ?",o:["16","31","32","15"],a:1,w:"1 + 2 + 4 + 8 + 16 = 31.",tag:"sigma"},
{t:"MC",q:"n(A) = 15, n(B) = 12, n(A ∩ B) = 5. Find n(A ∪ B).",o:["27","22","32","17"],a:1,w:"15 + 12 − 5 = 22.",tag:"sets"},
{t:"SR",q:"Solve x^2 − 2x + 5 = 0.",a:"x = 1 ± 2i",s:["Δ = 4 − 20 = −16, √{−16} = 4i.","x = (2 ± 4i)/2 = 1 ± 2i."],tag:"quad"},
{t:"SR",q:"f(x) = √x and g(x) = x − 4. Find (f∘g)(x) with its domain, and (g∘f)(x).",a:"(f∘g) = √{x − 4}, domain [4, ∞); (g∘f) = √x − 4",s:["f(g(x)) = √{x − 4}; need x − 4 ≥ 0.","g(f(x)) = √x − 4."],tag:"comp"},
{t:"SR",q:"Factor x^3 − 7x + 6 completely.",a:"(x − 1)(x − 2)(x + 3)",s:["Candidates ±1, ±2, ±3, ±6. f(1) = 0 ✓.","Divide by (x − 1): x^2 + x − 6 = (x − 2)(x + 3)."],tag:"zeros"},
{t:"SR",q:"For f(x) = x^2 − 3x find {{f(x + h) − f(x)|h}}.",a:"2x + h − 3",s:["f(x + h) = x^2 + 2xh + h^2 − 3x − 3h.","Subtract f(x): 2xh + h^2 − 3h. Divide by h."],tag:"func"},
{t:"SR",q:"Solve log_2(x + 3) − log_2(x − 1) = 1.",a:"x = 5",s:["(x + 3)/(x − 1) = 2 → x + 3 = 2x − 2 → x = 5.","Check: both arguments positive ✓."],tag:"logeq"},
{t:"SR",q:"Solve 2^{2x} − 5 · 2^x + 4 = 0.",a:"x = 0 or x = 2",s:["u = 2^x: u^2 − 5u + 4 = 0 → u = 1 or 4.","2^x = 1 → x = 0; 2^x = 4 → x = 2."],tag:"expeq"},
{t:"SR",q:"Solve 3x − 2y = 4 and 6x − 4y = 9.",a:"No solution",s:["Multiply the first by 2: 6x − 4y = 8. The second says 9.","8 = 9 is false → inconsistent."],tag:"sys"},
{t:"SR",q:"Simplify (sin x + cos x)^2 − 2 sin x cos x.",a:"1",s:["Expand: sin²x + 2 sin x cos x + cos²x − 2 sin x cos x.","= sin²x + cos²x = 1."],tag:"trig2"},
{t:"AM",q:"Minimize the cost C = 2x + 3y with x + y ≥ 4, x + 3y ≥ 6, x, y ≥ 0.",a:"Minimum 9 at (3, 1)",s:["Corners of the unbounded region: (6, 0), (3, 1), (0, 4).","(3, 1) is where x + y = 4 meets x + 3y = 6.","C: 12, 6 + 3 = 9, 12. Minimum 9."],tag:"lp"},
{t:"AM",q:"$4000 is invested at 6% compounded quarterly for 2 years. Write the expression for the final amount (do not compute).",a:"A = 4000(1.015)^8",s:["r/n = 0.06/4 = 0.015, nt = 4 · 2 = 8.","A = 4000(1 + 0.015)^8."],tag:"expeq"},
{t:"AM",q:"A licence plate has 2 letters followed by 3 digits. How many plates if (a) repeats are allowed, (b) no letter or digit repeats?",a:"(a) 676,000  (b) 468,000",s:["(a) 26 · 26 · 10 · 10 · 10 = 676 · 1000 = 676,000.","(b) 26 · 25 · 10 · 9 · 8 = 650 · 720 = 468,000."],tag:"count"}
]}
];

window.PLAN=[
{t:"Tonight (about 3–4 hours): the toolbox and the first half",items:[
"Open the app and use the Listen button on each topic while you do the examples with a pencil.",
"Algebra toolbox → Functions → Linear (15 min each): you probably know most of it, so just do the 'Check yourself' cards.",
"Quadratics and complex numbers → Polynomials & division → Zeros → Rational functions (25 min each): do every homework card.",
"Exponentials, equations and models → Logarithms → Log equations (30 min each): these have the most unique homework. Always check domains."]},
{t:"Tomorrow morning (before the exam on Dec 23): the second half",items:[
"Trigonometry I and II (45 min): memorise the special-angle table and the signs (ASTC).",
"Systems → Linear programming (45 min): practise solving a 3×3 system and testing the corners.",
"Partial fractions → Sequences → Sigma → Sets → Counting (20 min each).",
"Open Formulas and read it out loud once."]},
{t:"Last session: practise the real format",items:[
"Do Final Variant 1 with the 80-minute timer, no calculator, on paper.",
"Mark it. For each mistake open the linked topic and redo that card.",
"If there is time, do Variant 2 and 3. Keep Variant 4 for the night before."]},
{t:"Exam-day rules of thumb",items:[
"Structure: 9 multiple choice (1 pt), 8 solution-required (2 pts), 3 applications (3 pts), 34 points in 80 minutes. Spend about 15 minutes on the MC, 40 on SR, 20 on applications.",
"Show every step in the SR and application questions. Partial credit is real.",
"Check domains for log equations and division. Check the signs for trig and inequalities."]}
];
