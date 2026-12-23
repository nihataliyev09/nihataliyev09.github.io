/* What the lecture slides have and the guide did not. Own numbers. Only ever ADD at the end of a list, best in a new file. */
(()=>{const P=(id,o)=>{const t=TOPICS.find(x=>x.id===id);["formulas","ex","traps","hw","check"].forEach(k=>{if(o[k])t[k]=(t[k]||[]).concat(o[k])})},L="From the slides";

P("func",{formulas:[
{f:"Is y a function of x?",say:"Test an equation",parts:["Solve for y. One y for every x — yes. A ± appears — no","x = y^2 → y = ±√x — not a function","x = y^3 → y = ∛x — a function","x^2 + 2y = 4 — a function: the square is on x, not on y","On a graph — vertical line test"]},
{f:"Calculate · State · Show that · Hence · Sketch",say:"Command words: what the question wants from you",parts:["Calculate, Find — give the number, with your work","State, Write down — just the answer, no work needed","Show that, Verify — the answer is given, you write every step to it","Hence — use the result you have just found","Determine whether — yes or no AND a reason","Express y in terms of x — get y alone, only x on the other side","Sketch — the right shape with intercepts, vertex and asymptotes. No exact scale","Evaluate — put the number in and simplify"]}],
hw:[
{n:L,q:"f(x) = 2x + 3 if x < −1, and f(x) = 4 − x if x ≥ −1. Find f(−3), f(−1), f(2). Sketch it. Range?",s:["Choose the rule first: −3 uses the first, −1 and 2 use the second.","First part: a line that ends at (−1, 1) with an OPEN circle.","Second part: a line that starts at (−1, 5) with a FULL circle and goes down.","The first part gives y < 1. The second gives all y ≤ 5."],a:"f(−3) = −3,  f(−1) = 5,  f(2) = 2;  range (−∞, 5]"},
{n:L,q:"Which define y as a function of x?  (a) x + y^2 = 9   (b) x^2 + y = 9   (c) x^2y + y = 1   (d) 2x + |y| = 0   (e) x = y^3",s:["(a) y = ±√{9 − x}: two values.","(c) y(x^2 + 1) = 1: one value.","(d) |y| = −2x: for x = −1 both y = 2 and y = −2."],a:"(b), (c), (e)"},
{n:L,q:"Parking costs $3 for the first hour or part of it, and $2 for every further hour or part of it, up to 3 hours. Write the cost C(t) in pieces.",s:["Part of an hour is paid as a whole hour, so the graph is a staircase.","At t = 1 it is still $3. Just after that it is $5."],a:"C(t) = 3 if 0 < t ≤ 1;  5 if 1 < t ≤ 2;  7 if 2 < t ≤ 3"}],
traps:["Piecewise: at the border point only ONE rule holds, the one with ≤ or ≥. Full circle there, open circle on the other piece."]});

P("types",{formulas:[
{f:"y = x,  x^2,  x^3,  √x,  ∛x,  {{1|x}},  {{1|x^2}},  |x|,  ⟦x⟧",say:"Shapes you must know without a table",parts:["x^2, x^4 — a cup, y ≥ 0.   x^3, x^5 — an S that goes through (0, 0)","√x — starts at (0, 0), only x ≥ 0.   ∛x — all x, also negative","1/x — two branches, in quadrants I and III.   1/x^2 — two branches, both above the x-axis","|x| — a V","⟦x⟧ — the greatest integer that is not bigger than x, a staircase: ⟦2.7⟧ = 2, ⟦−1.2⟧ = −2"]}],
check:[{q:"⟦−0.5⟧ = ?",a:"−1 (go down, not to zero)"}]});

P("zeros",{hw:[
{n:"Lesson notes",q:"Divide 2x^3 − 3x^2 + 5 by 2x − 1 with synthetic division.",s:["2x − 1 = 2(x − 1/2). Use 1/2 in the corner, and write 0 for the missing x.","Row: 2, −3, 0, 5 → 2, −2, −1, 9/2.","Divide the QUOTIENT by 2: x^2 − x − 1/2. The remainder stays."],a:"Q = x^2 − x − {{1|2}},  R = {{9|2}}"}],
traps:["Synthetic division by 2x − 1: divide the quotient by 2, but never the remainder."]});

P("exp",{formulas:[
{f:"n(t) = n_0 · 2^{t/a}",say:"Doubling time a",parts:["n_0 — the amount at the start","a — the time to double. t and a in the same unit!","For a half-life h the same with 1/2 — m(t) = m_0 · 2^{−t/h}"]},
{f:"APY: 1 + r_{APY} = (1 + {{r|n}})^n",say:"Annual percentage yield",parts:["The simple yearly rate that gives the same money after ONE year","It is always a bit bigger than r when n > 1"]}],
hw:[
{n:L,q:"The graph of y = b^x goes through (3, 1/64). Find b. Does it go up or down?",s:["b^3 = 1/64 = (1/4)^3."],a:"b = 1/4, decreasing"},
{n:L,q:"A colony doubles every 4 hours. After 12 hours there are 4,000 bacteria. How many were there at the start, and how many after 20 hours?",s:["12/4 = 3 doublings: n_0 · 8 = 4000.","20/4 = 5 doublings: 500 · 32."],a:"500;  16,000"},
{n:L,q:"10% per year, compounded twice a year. Find the APY.",s:["(1 + 0.05)^2 = 1.1025."],a:"10.25%"}],
check:[{q:"Where do 2^x and x^2 meet for x > 0?",a:"At x = 2 and x = 4. After 4 the exponential wins forever"}]});

P("expeq",{formulas:[
{f:"2^{t/a} = e^{rt}   with   r = {{ln 2|a}}",say:"From doubling time to base e",parts:["a — doubling time, r — relative growth rate","Decay with half-life h — m(t) = m_0 · e^{−rt},  r = ln 2 / h","Both forms give the same graph"]}],
hw:[
{n:L,q:"Solve x^2 e^x − 5x e^x = 0.",s:["Take out x e^x: x e^x (x − 5) = 0.","e^x is never 0."],a:"x = 0 or x = 5"},
{n:L,q:"A sample of 80 mg has a half-life of 6 days. (a) Write m(t) with base 2 and with base e. (b) When are 20 mg left? (c) When are 60 mg left?",s:["(a) r = ln 2 / 6.","(b) 80 → 40 → 20: two half-lives, no logarithm needed.","(c) 60/80 = 3/4: −(ln 2/6)t = ln(3/4)."],a:"(a) 80 · 2^{−t/6} = 80 · e^{−(ln 2)t/6}\n(b) 12 days\n(c) t = {{6 ln(4/3)|ln 2}} ≈ 2.5 days"}]});

P("logeq",{hw:[
{n:L,q:"Earthquakes: M = log({{I|S}}). (a) One quake has M = 5.2. Another is 100 times as intense. Its magnitude? (b) How many times more intense is M = 7 than M = 4?",s:["(a) log(100 · I/S) = 2 + 5.2.","(b) The difference 3 is a power of ten."],a:"(a) 7.2\n(b) 1000 times"},
{n:L,q:"Sound: B = 10 log({{I|I_0}}), I_0 = 10^{−12}. (a) Level for I = 10^{−5}. (b) A machine has 90 dB. Two of them together?",s:["(a) 10 · log 10^7.","(b) The intensity doubles: 10 log 2 + 90. It does not become 180."],a:"(a) 70 dB\n(b) 90 + 10 log 2 ≈ 93 dB"},
{n:L,q:"pH = −log[H⁺]. (a) [H⁺] = 10^{−3}: pH? Acidic or basic? (b) pH = 9: [H⁺]?",s:["Below 7 is acidic, above 7 is basic."],a:"(a) 3, acidic\n(b) 10^{−9}"},
{n:L,q:"Solve for P:  log P = log P_0 − c · log(t + 1)",s:["log P = log P_0 − log(t + 1)^c = log {{P_0|(t + 1)^c}}.","Equal logs, equal insides."],a:"P = {{P_0|(t + 1)^c}}"},
{n:L,q:"Solve for I:  −{{1|k}} ln({{I|I_0}}) = x",s:["Multiply by −k: ln(I/I_0) = −kx.","I/I_0 = e^{−kx}."],a:"I = I_0 e^{−kx}"}],
traps:["On a log scale +1 means times 10 (earthquakes, pH), and +10 dB means times 10."]});

P("log",{formulas:[
{f:"−log_b x     log_b(−x)     −log_b(−x)",say:"Mirrors of the log graph (b > 1)",parts:["−log_b x — mirror in the x-axis. Falls, through (1, 0), x > 0","log_b(−x) — mirror in the y-axis. Lives on x < 0, through (−1, 0)","−log_b(−x) — both mirrors. Rises on x < 0","A shift: log_b(x − 3) has the asymptote x = 3 and the domain x > 3"]}],
hw:[{n:L,q:"Domain: (a) ln(9 − x^2)   (b) log(x^2 − x − 6)   (c) log_2(−x) + 1",s:["The inside must be > 0.","(b) (x − 3)(x + 2) > 0: outside the zeros."],a:"(a) (−3, 3)\n(b) (−∞, −2) ∪ (3, ∞)\n(c) (−∞, 0)"}],
traps:["{{log 6|log 2}} is NOT log 3, and (log_2 x)^3 is NOT 3 log_2 x. The laws work only for things INSIDE the log."]});

P("trig1",{formulas:[
{f:"Domain and range of the six functions",say:"Where they exist",parts:["sin, cos — all real numbers. Range [−1, 1]","tan, sec — not at π/2 + nπ (cos would be 0)","cot, csc — not at nπ (sin would be 0)","tan, cot — range: all real numbers","sec, csc — range: ≤ −1 or ≥ 1, never between"]},
{f:"t → take off 2π → reference angle → sign",say:"Any big angle in four moves",parts:["1. Write t as a full number of 2π plus a rest","2. The rest tells the quadrant","3. Reference angle — the shortest way to the X-axis (never to the y-axis)","4. Value from the table, sign from the quadrant"]}],
hw:[
{n:L,q:"Find the terminal point on the unit circle for t = 23π/6.",s:["23π/6 − 2π = 11π/6: quadrant IV.","Reference angle π/6: (√3/2, 1/2). In IV the y is minus."],a:"({{√3|2}}, −{{1|2}})"},
{n:L,q:"Find sin(17π/4), tan(−2π/3) and cos(7π/3).",s:["17π/4 = 4π + π/4.","−2π/3 is in quadrant III, tan is plus there, reference π/3.","7π/3 = 2π + π/3."],a:"{{√2|2}},  √3,  {{1|2}}"},
{n:L,q:"Is sec t = 1/2 possible? And tan t = 100?",s:["sec t = 1/cos t = 1/2 needs cos t = 2.","tan takes every real value."],a:"No. Yes"}]});

P("sys",{hw:[
{n:L,q:"Solve 2x − 6y = 10 and 3x − 9y = 15. Write all solutions.",s:["Both are x − 3y = 5: the same line.","Let y = t. Then x = 3t + 5."],a:"Infinitely many: (3t + 5, t) for any real t (a dependent system)"},
{n:L,q:"What do you see at the end of elimination: 0 = 7? 0 = 0? z = 4?",s:["False line: nothing works.","True line: one equation was extra."],a:"No solution (inconsistent);  infinitely many (dependent);  one solution, go on backwards"}]});

P("lp",{hw:[
{n:L,q:"Corners of the region: (0, 0), (0, 8), (3, 9), (5, 4). Find the maximum and the minimum of z = 3x − y.",s:["0, −8, 0, 11.","The minimum is not at (0, 0), because y has a minus."],a:"Maximum 11 at (5, 4), minimum −8 at (0, 8)"},
{n:L,q:"Sam can work at most 18 hours a week. The shop pays $12 an hour and tutoring pays $9 an hour. The shop wants Sam for at least 2 and at most 7 hours, and Sam never wants more hours in the shop than as a tutor. Which plan pays the most, and how much?",s:["x = hours in the shop, y = hours as a tutor. At most 18 together: x + y ≤ 18. The shop: 2 ≤ x ≤ 7. Not more in the shop: x ≤ y. Pay: 12x + 9y.","Corners: (2, 2), (7, 7), (7, 11), (2, 16).","12x + 9y: 42, 147, 183, 168."],a:"7 hours in the shop, 11 as a tutor, $183"}]});

P("arith",{formulas:[
{f:"From a pattern to a_n",say:"Find the rule",parts:["Look at top, bottom and sign one by one","Even numbers 2n.  Odd numbers 2n − 1.  Squares n^2.  Powers 2^n","Signs − + − + → (−1)^n.   Signs + − + − → (−1)^{n+1}"]},
{f:"S_1 = a_1,  S_2 = a_1 + a_2,  S_n = a_1 + … + a_n",say:"Partial sums",parts:["S_n — the sum of the first n terms","Backwards — a_n = S_n − S_{n−1}"]}],
hw:[
{n:L,q:"Find a_n: (a) 1/3, 3/5, 5/7, 7/9   (b) −3, 9, −27, 81   (c) 1, −4, 9, −16",s:["(a) Top: odd numbers. Bottom: two more.","(b) Powers of 3 with − first.","(c) Squares with + first."],a:"(a) {{2n − 1|2n + 1}}\n(b) (−1)^n 3^n\n(c) (−1)^{n+1} n^2"},
{n:L,q:"How many terms of 4, 7, 10, … must be added to get 209?",s:["n/2 · (8 + (n − 1)3) = 209 → 3n^2 + 5n − 418 = 0.","D = 25 + 5016 = 5041 = 71^2. n = (−5 + 71)/6 = 11. The other root is negative."],a:"11 terms"},
{n:L,q:"The first row of a theatre has 20 seats, every next row has 3 more. 15 rows. How many seats?",s:["S = 15/2 · (40 + 14 · 3)."],a:"615"},
{n:L,q:"The sum of the first n terms is S_n = n^2 + 3n. Find a_1 and a_{10}.",s:["a_1 = S_1 = 4.","a_{10} = S_{10} − S_9 = 130 − 108."],a:"4 and 22"}]});

P("geom",{hw:[
{n:L,q:"Write 0.272727… as a fraction.",s:["27/100 + 27/10,000 + …: a = 27/100, r = 1/100.","27/100 ÷ 99/100 = 27/99."],a:"{{3|11}}"},
{n:L,q:"Write 1.4666… as a fraction.",s:["Keep the part that does not repeat: 14/10.","6/100 + 6/1000 + … = 6/100 ÷ 9/10 = 1/15.","7/5 + 1/15 = 22/15."],a:"{{22|15}}"},
{n:L,q:"The third term is 12 and the sixth term is −96. Find the fifth term.",s:["r^3 = −8 → r = −2.","a_5 = a_3 · r^2 = 12 · 4."],a:"48"},
{n:L,q:"Partial sums of 1/2 + 1/4 + 1/8 + …: find S_1, S_2, S_3, a formula for S_n and the endless sum.",s:["1/2, 3/4, 7/8: always one piece is missing to 1."],a:"S_n = 1 − {{1|2^n}}, and the endless sum is 1"}],
traps:["In 1.4666… only the 6 repeats. Split off the 1.4 first."]});

P("sigma",{hw:[
{n:L,q:"Write with Σ: (a) 1/(1·2) + 1/(2·3) + … + 1/(99·100)   (b) √5 + √6 + … + √40, once from k = 5 and once from k = 1",s:["(b) If k starts 4 lower, put k + 4 inside and end 4 lower."],a:"(a) Σ from k = 1 to 99 of {{1|k(k + 1)}}\n(b) Σ from 5 to 40 of √k  =  Σ from 1 to 36 of √{k + 4}"},
{n:L,q:"Calculate: (a) Σ from i = 4 to 9 of 5   (b) Σ from k = 0 to 3 of (−1)^k (2k + 1)",s:["(a) From 4 to 9 there are 9 − 4 + 1 = 6 terms.","(b) 1 − 3 + 5 − 7."],a:"(a) 30\n(b) −4"}]});

P("count",{hw:[
{n:L,q:"From 10 students choose a president, a secretary and 3 other members of a committee. How many ways?",s:["The jobs are different: order matters, 10 · 9 = 90.","The 3 others are equal: C(8, 3) = 56.","AND: multiply."],a:"5040"},
{n:L,q:"7 people stand in a row. Ana and Ben do NOT want to stand together. How many ways?",s:["All: 7! = 5040. Together: 2 · 6! = 1440."],a:"3600"}]});
})();
