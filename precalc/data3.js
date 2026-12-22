/* More homework and worksheet questions, plus the ideas they need. Everything here is ADDED at the end of the lists of a topic:
   saved answers use the position in the list, so never put anything in the middle. */
(()=>{const P=(id,o)=>{const t=TOPICS.find(x=>x.id===id);["formulas","ex","traps","hw","check"].forEach(k=>{if(o[k])t[k]=(t[k]||[]).concat(o[k])})};

P("alg",{hw:[
{n:"Rounding worksheet",q:"Round: 17635 to 2 s.f., 0.0001921 to 2 s.f., 9.99 to 1 s.f., 0.123456 to 4 s.f.",s:["17635: keep 1 and 7, the next digit is 6, so round up. Fill with zeros: 18000 (not 18).","0.0001921: the zeros in front do not count. Keep 1 and 9, the next digit is 2.","9.99: the next digit is 9, so 9 goes up to 10.","0.123456: keep 1234, the next digit is 5, so round up."],a:"18000;  0.00019;  10;  0.1235"}]});

P("func",{formulas:[
{f:"Even: f(−x) = f(x)     Odd: f(−x) = −f(x)",say:"Even, odd or neither",parts:["Test — replace every x by (−x) and simplify","Same function back — EVEN, the graph is a mirror image over the y-axis (x^2, |x|, cos x)","All signs flipped — ODD, the graph turns half a circle around the origin (x, x^3, sin x)","Anything else — NEITHER","Shortcut for polynomials — only even powers and numbers: even. Only odd powers: odd. Mixed: neither"]},
{f:"Local maximum and local minimum",say:"Reading them from a graph",parts:["Local maximum — a top of a hill. The value is the y, the place is the x","Local minimum — the bottom of a valley","A graph can have several of them, and a local maximum does not have to be the highest point of all"]}],
traps:["A number alone is an even power (x^0). So x^3 + 2 is neither, not odd."],
hw:[
{n:"Homework #65",q:"Even, odd or neither?  (a) 2x^5 − 3x^2 + 2   (b) x^3 − x^7   (c) {{1 − x^2|1 + x^2}}   (d) {{1|x + 2}}",s:["(a) f(−x) = −2x^5 − 3x^2 + 2. Only one sign changed.","(b) f(−x) = −x^3 + x^7 = −f(x).","(c) (−x)^2 = x^2, so nothing changes.","(d) f(−x) = {{1|2 − x}}. That is not f(x) and not −f(x)."],a:"(a) neither  (b) odd  (c) even  (d) neither"},
{n:"Homework #38–39",q:"Does the graph jump?  (a) f(x) = x + 6 if x < −2 ; x^2 if x ≥ −2   (b) f(x) = 1 − 2x if x ≤ 0 ; 2x − 1 if x > 0",s:["(a) At x = −2 the left piece reaches −2 + 6 = 4, the right piece starts at (−2)^2 = 4. They meet.","(b) At x = 0 the left piece ends at 1 (full circle), the right piece starts at −1 (empty circle)."],a:"(a) no jump  (b) jumps from 1 to −1"}],
check:[{q:"Is f(x) = x^4 − 3x^2 + 1 even, odd or neither?",a:"Even (only even powers)"},{q:"Is f(x) = x^3 + x + 1 even, odd or neither?",a:"Neither (the 1 is an even power)"}]});

P("types",{hw:[
{n:"Homework #5",q:"f(x) = −x^2 + 6x − 5: vertex, maximum or minimum, domain and range.",s:["x = −6/(2·(−1)) = 3. f(3) = −9 + 18 − 5 = 4.","a < 0, so it opens down and 4 is a maximum."],a:"Vertex (3, 4); maximum 4; domain ℝ; range (−∞, 4]"},
{n:"Homework #25",q:"Write f(x) = 3x^2 − 6x + 1 in the form a(x − h)^2 + k.",s:["Take 3 out of the x terms: 3(x^2 − 2x) + 1.","x^2 − 2x = (x − 1)^2 − 1.","3(x − 1)^2 − 3 + 1."],a:"3(x − 1)^2 − 2, minimum −2"},
{n:"Homework #21",q:"Write f(x) = −4x^2 − 16x + 3 in the form a(x − h)^2 + k.",s:["−4(x^2 + 4x) + 3.","x^2 + 4x = (x + 2)^2 − 4.","−4(x + 2)^2 + 16 + 3. Careful: −4 · (−4) = +16."],a:"−4(x + 2)^2 + 19, maximum 19"}]});

P("lin",{hw:[
{n:"Homework #19–20",q:"Line (a) through (2, 3) with slope 5, (b) through (−2, 4) with slope −1.",s:["(a) y − 3 = 5(x − 2) → y = 5x − 7.","(b) y − 4 = −(x + 2) → y = −x + 2."],a:"y = 5x − 7;  y = −x + 2"},
{n:"Homework #47",q:"Slope and y-intercept of x + 3y = 0.",s:["3y = −x → y = −{{1|3}}x."],a:"Slope −1/3, y-intercept 0"},
{n:"Homework #41–42",q:"What do the lines have in common?  (a) y = −2x + b for different b   (b) y = mx − 3 for different m",s:["(a) The slope is always −2.","(b) The y-intercept is always −3."],a:"(a) they are parallel  (b) they all go through (0, −3)"}]});

P("trans",{formulas:[
{f:"Horizontal stretch by factor c: y = f({{x|c}})",say:"Stretch sideways",parts:["c — how many times wider the graph becomes","Replace x by x/c, not by c·x. Inside works backwards","y = f(2x) is the opposite: half as wide"]}],
hw:[
{n:"Homework #3",q:"(a) f(x) = 7 − 3x is moved 4 units left. (b) f(x) = 2x^2 − x + 4 is stretched horizontally by factor 3. Find g(x).",s:["(a) Replace x by x + 4: 7 − 3(x + 4) = 7 − 3x − 12.","(b) Replace x by x/3: 2·{{x^2|9}} − {{x|3}} + 4."],a:"(a) −3x − 5   (b) {{2|9}}x^2 − {{1|3}}x + 4"},
{n:"Homework #10",q:"f has x-intercepts −5 and 1 and y-intercept −3. Intercepts of (a) f(x + 4)  (b) 3f(x)  (c) f({{x|2}})  (d) −f(x)?",s:["(a) Left 4: x-intercepts −9 and −3. The new y-intercept is f(4), and we do not know it.","(b) Zeros stay, the y-intercept is multiplied: −9.","(c) Twice as wide: −10 and 2. At x = 0 nothing changes: −3.","(d) Zeros stay, the sign of the y-intercept flips: 3."],a:"(a) −9, −3; y unknown  (b) −5, 1; −9  (c) −10, 2; −3  (d) −5, 1; 3"},
{n:"Homework #7 (cubic)",q:"f has turning points (1, 4) and (3, 0). Turning points of g(x) = −f(x − 1)?",s:["x − 1: move right 1, so x becomes 2 and 4.","Minus: y becomes −4 and 0."],a:"(2, −4) and (4, 0)"},
{n:"Homework #51–53",q:"Write the equation: (a) ⁴√x, reflect in the y-axis, up 1.  (b) x^2, stretch vertically by 2, down 2, right 3.",s:["(a) y-axis: x becomes −x. Then + 1.","(b) 2x^2 → 2x^2 − 2 → 2(x − 3)^2 − 2."],a:"(a) ⁴√{−x} + 1   (b) 2(x − 3)^2 − 2"},
{n:"Homework #59",q:"√x was changed. The new graph starts at (−2, 0) and goes down to the right. Find g(x).",s:["Start at −2: left 2 → √{x + 2}.","Goes down: minus in front."],a:"g(x) = −√{x + 2}"}]});

P("quad",{hw:[
{n:"Homework #35–36",q:"Write as a + bi: {{1|i}} and {{1|1 + i}}",s:["Multiply by −i top and bottom: {{−i|−i^2}} = {{−i|1}} = −i.","Multiply by 1 − i: {{1 − i|1 + 1}}."],a:"−i;   {{1|2}} − {{1|2}}i"},
{n:"Homework #48, #50",q:"√{−{{9|4}}} and √{{{1|3}}} · √{−27}",s:["√{9/4} = 3/2, and the minus gives i.","√{−27} = i√{27}. Then √{1/3 · 27} = √9 = 3."],a:"{{3|2}}i;   3i"},
{n:"Homework #7",q:"Real and imaginary part of {{−2 − 5i|3}}. And (2i)^4 = ?",s:["Divide both parts by 3.","2^4 · i^4 = 16 · 1."],a:"Real −2/3, imaginary −5/3 (without i);   16"},
{n:"Homework #58, #61, #64",q:"Solve 9x^2 + 4 = 0,  x^2 + 2x + 5 = 0,  x^2 − 3x + 3 = 0.",s:["x^2 = −4/9 → x = ±{{2|3}}i.","Δ = 4 − 20 = −16 → x = (−2 ± 4i)/2.","Δ = 9 − 12 = −3 → x = (3 ± i√3)/2."],a:"±{{2|3}}i;   −1 ± 2i;   {{3 ± i√{3}|2}}"}]});

P("poly",{hw:[
{n:"Practice #4",q:"P(x) = −(x + 2)^3 + 27. Find the x- and y-intercepts and the end behavior.",s:["y = 0: (x + 2)^3 = 27 → x + 2 = 3 → x = 1.","x = 0: −8 + 27 = 19.","Odd degree, negative leading coefficient: left up, right down."],a:"(1, 0), (0, 19); left up, right down"},
{n:"Practice #5a",q:"Synthetic division: (x^4 − 4x^2 + 2x + 5) ÷ (x − 2)",s:["Coefficients 1, 0, −4, 2, 5 (0 for the missing x^3), c = 2.","1 → 0 + 2 = 2 → −4 + 4 = 0 → 2 + 0 = 2 → 5 + 4 = 9."],a:"x^3 + 2x^2 + 2 remainder 9"},
{n:"Practice #5b",q:"Long division: (2x^5 + 4x^4 − x^3 − x^2 + 7) ÷ (2x^2 − 1)",s:["x^3: 2x^5 − x^3. Subtract: 4x^4 − x^2 + 7.","2x^2: 4x^4 − 2x^2. Subtract: x^2 + 7.","{{1|2}}: x^2 − {{1|2}}. Subtract: 7 + {{1|2}}."],a:"x^3 + 2x^2 + {{1|2}} remainder {{15|2}}"},
{n:"Homework #18",q:"Long division: (x^3 + 3x^2 + 4x + 3) ÷ (3x + 6)",s:["{{1|3}}x^2: x^3 + 2x^2. Subtract: x^2 + 4x + 3.","{{1|3}}x: x^2 + 2x. Subtract: 2x + 3.","{{2|3}}: 2x + 4. Subtract: −1."],a:"{{1|3}}x^2 + {{1|3}}x + {{2|3}} remainder −1"}]});

P("rat",{hw:[
{n:"Homework #29",q:"Asymptotes of r(x) = {{6x^3 − 2|2x^3 + 5x^2 + 6x}}",s:["Bottom: x(2x^2 + 5x + 6). The bracket has Δ = 25 − 48 < 0, so only x = 0 is a zero.","Equal degrees: 6/2."],a:"VA x = 0;  HA y = 3"},
{n:"Homework #42–43",q:"Intercepts and asymptotes: (a) {{2x + 6|−6x + 3}}   (b) {{4 − 3x|x + 7}}",s:["(a) Bottom 0: x = 1/2. HA 2/(−6) = −1/3. Top 0: x = −3. f(0) = 6/3 = 2.","(b) Bottom 0: x = −7. HA −3/1 = −3. Top 0: x = 4/3. f(0) = 4/7."],a:"(a) VA 1/2, HA −1/3, (−3, 0), (0, 2)   (b) VA −7, HA −3, (4/3, 0), (0, 4/7)"},
{n:"Homework #48",q:"Intercepts and asymptotes of s(x) = {{x + 2|(x + 3)(x − 1)}}",s:["Nothing cancels. Bottom 0: −3 and 1.","Top degree 1 < 2: HA y = 0. Top 0: x = −2. s(0) = 2/(−3)."],a:"VA x = −3, x = 1; HA y = 0; (−2, 0); (0, −2/3)"}]});

P("exp",{hw:[
{n:"Homework #29, #34",q:"Asymptote and range: h(x) = 4 + (1/2)^x and g(x) = 1 − 3^{−x}",s:["(1/2)^x > 0, so h > 4.","3^{−x} > 0, and it is subtracted, so g < 1."],a:"h: y = 4, (4, ∞).   g: y = 1, (−∞, 1)"},
{n:"Homework #14",q:"g(x) = −e^{x−1} − 2: moves, asymptote, range.",s:["Right 1, flip over the x-axis, down 2."],a:"Asymptote y = −2, range (−∞, −2)"},
{n:"Homework #38",q:"Why do 9^{x/2} and 3^x have the same graph?",s:["9 = 3^2, so 9^{x/2} = (3^2)^{x/2} = 3^x."],a:"They are the same function"}]});

P("expeq",{hw:[
{n:"Homework #7",q:"2^{1−x} = 3",s:["ln: (1 − x) ln 2 = ln 3.","1 − x = {{ln 3|ln 2}}."],a:"x = 1 − {{ln 3|ln 2}} ≈ −0.5850"},
{n:"Homework #11",q:"e^{1−4x} = 2",s:["1 − 4x = ln 2."],a:"x = {{1 − ln 2|4}} ≈ 0.0767"},
{n:"Homework #12",q:"4(1 + 10^{5x}) = 9",s:["Divide by 4 first: 1 + 10^{5x} = 2.25.","10^{5x} = 1.25 → 5x = log 1.25."],a:"x = {{log 1.25|5}} ≈ 0.0194"},
{n:"Homework #23",q:"2^{3x+1} = 3^{x−2}",s:["(3x + 1) ln 2 = (x − 2) ln 3.","x(3 ln 2 − ln 3) = −2 ln 3 − ln 2."],a:"x = −{{2 ln 3 + ln 2|3 ln 2 − ln 3}} ≈ −2.9469"},
{n:"Homework #32",q:"e^x − 12e^{−x} − 1 = 0",s:["Multiply everything by e^x: e^{2x} − 12 − e^x = 0.","u^2 − u − 12 = 0 → u = 4 or u = −3.","e^x = −3 is impossible."],a:"x = ln 4"},
{n:"Homework #31",q:"e^{4x} + 4e^{2x} − 21 = 0",s:["u = e^{2x}: u^2 + 4u − 21 = (u + 7)(u − 3) = 0.","e^{2x} = 3 → 2x = ln 3."],a:"x = {{ln 3|2}}"},
{n:"Homework #35–36",q:"4x^3e^{−3x} − 3x^4e^{−3x} = 0   and   x^2e^x + xe^x − e^x = 0",s:["First: x^3 e^{−3x}(4 − 3x) = 0 → x = 0 or x = 4/3.","Second: e^x(x^2 + x − 1) = 0. e^x is never 0, so use the quadratic formula."],a:"0, 4/3;   {{−1 ± √{5}|2}}"},
{n:"Homework #78",q:"$4000 at 9.75% compounded semiannually. When does it reach $5000?",s:["Semiannually: n = 2, r/n = 0.04875.","1.25 = (1.04875)^{2t} → t = {{ln 1.25|2 ln 1.04875}}."],a:"≈ 2.34 years"}],
traps:["Semiannually means twice a year: n = 2."]});

P("log",{hw:[
{n:"Homework #2",q:"f(x) = log_9 x. Find f(9), f(1), f(1/9), f(81), f(3).",s:["9 to what power? 9^1, 9^0, 9^{−1}, 9^2, 9^{1/2}."],a:"1, 0, −1, 2, 1/2"},
{n:"Homework #46–48",q:"y = log_a x passes through (a) (1/2, −1)  (b) (3, 1/2)  (c) (9, 2). Find a.",s:["(a) a^{−1} = 1/2 → a = 2.","(b) a^{1/2} = 3 → a = 9.","(c) a^2 = 9 → a = 3."],a:"2, 9, 3"},
{n:"Homework #4",q:"How are −log_2 x, log_2(−x) and −log_2(−x) related to log_2 x?",s:["Minus outside: flip over the x-axis. Minus inside: flip over the y-axis."],a:"Over the x-axis; over the y-axis (domain x < 0); over both"},
{n:"Homework #23–28",q:"Evaluate log √{10}, log_5 0.2, log_{49} 7, ln(1/e), log_4 √2.",s:["10^{1/2}.  0.2 = 1/5 = 5^{−1}.  49^{1/2} = 7.  1/e = e^{−1}.","4^y = 2^{1/2} → 2y = 1/2."],a:"1/2, −1, 1/2, −1, 1/4"}]});

P("logeq",{traps:["A negative x is not wrong by itself. Only a negative INSIDE is. In log_2(x^2 − x − 2) = 2 the answer x = −2 is fine."],
hw:[
{n:"Homework #44",q:"log_2(x^2 − x − 2) = 2",s:["x^2 − x − 2 = 4 → x^2 − x − 6 = 0 → (x − 3)(x + 2) = 0.","Check the inside: for 3 it is 4, for −2 it is 4 + 2 − 2 = 4. Both are positive."],a:"x = 3 or x = −2 (both work!)"},
{n:"Homework #46",q:"2 log x = log 2 + log(3x − 4)",s:["log x^2 = log(6x − 8) → x^2 − 6x + 8 = 0 → x = 2 or 4.","Check 3x − 4: 2 and 8, both positive."],a:"x = 2 or x = 4"},
{n:"Homework #47–48",q:"log x + log(x − 1) = log(4x)   and   log_5 x + log_5(x + 1) = log_5 20",s:["x(x − 1) = 4x → x^2 − 5x = 0 → x = 0 or 5. Reject 0.","x^2 + x − 20 = 0 → x = 4 or −5. Reject −5."],a:"x = 5;   x = 4"},
{n:"Homework #50",q:"log_3(x + 15) − log_3(x − 1) = 2",s:["{{x + 15|x − 1}} = 9 → x + 15 = 9x − 9 → 8x = 24."],a:"x = 3"},
{n:"Homework #57",q:"2^{2/log_5 x} = {{1|16}}",s:["1/16 = 2^{−4}, so 2/log_5 x = −4.","log_5 x = −1/2."],a:"x = 5^{−1/2} = {{1|√{5}}}"}]});

P("trig1",{hw:[
{n:"Homework #8, #11, #12",q:"cos 150°, cos(−150°), cos 420°;  csc(2π/3), cot(2π/3);  sec(−π/3), tan(−π/3)",s:["150° is in quadrant II: −√3/2. cos is even, so cos(−150°) is the same.","420° − 360° = 60° → 1/2.","csc = 1/sin = 2/√3 = 2√3/3. cot = cos/sin = −√3/3.","sec(−π/3) = 1/cos(π/3) = 2. tan is odd: −√3."],a:"−√3/2, −√3/2, 1/2;  2√3/3, −√3/3;  2, −√3"},
{n:"Worksheet #4–5, #14–15",q:"sin(−120°), cos(−240°), sin(−300°), cos(−150°)",s:["Add 360° first: 240°, 120°, 60°, 210°.","sin 240° < 0. cos 120° < 0. sin 60° > 0. cos 210° < 0."],a:"−√3/2, −1/2, √3/2, −√3/2"},
{n:"Homework #10",q:"sin and cos of 3π/4, 5π/4 and 7π/4",s:["All have reference angle π/4, so only the signs change.","3π/4: II (+, −). 5π/4: III (−, −). 7π/4: IV (−, +)."],a:"(√2/2, −√2/2), (−√2/2, −√2/2), (−√2/2, √2/2)"}],
check:[{q:"cos(7π/4)",a:"+√2/2 (quadrant IV, cos is positive)"},{q:"sin 330°",a:"−1/2 (reference 30°)"}]});

P("trig2",{formulas:[
{f:"sin(270° + x) = −cos x     cos(270° + x) = sin x",say:"The last pair of reductions",parts:["270° + x is in quadrant IV: sin is negative, cos is positive","270° swaps sin and cos"]}],
hw:[
{n:"Worksheet #16, #36",q:"Simplify sin(−x)cos(−x)  and  sin²x + cos(180° − x)cos x",s:["−sin x · cos x.","cos(180° − x) = −cos x, so it becomes sin²x − cos²x. That is NOT 1."],a:"−sin x cos x;   sin²x − cos²x"},
{n:"Class example",q:"Simplify sin(270° + x) · tan(360° + x)",s:["sin(270° + x) = −cos x, tan(360° + x) = tan x.","−cos x · {{sin x|cos x}}."],a:"−sin x"},
{n:"Practice",q:"Even, odd or neither?  (a) x² sin x   (b) x³ sin x   (c) sin x + cos x",s:["(a) x² stays, sin flips.","(b) both flip: minus times minus.","(c) −sin x + cos x: only one part flips."],a:"(a) odd  (b) even  (c) neither"}]});

P("sys",{formulas:[
{f:"3 × 3 with infinitely many: use z = t",say:"Writing the answer with a parameter",parts:["You see 0 = 0 after eliminating — one equation gave nothing new","Call z = t, where t can be any number","Write y with t, then x with t. The answer is a point like (3 − t, 2t − 3, t)"]}],
hw:[
{n:"Homework #27 (3×3)",q:"x + 2y − z = 1,  2x + 3y − 4z = −3,  3x + 6y − 3z = 4",s:["3 × first: 3x + 6y − 3z = 3. But the third says 4.","3 = 4 is false."],a:"No solution (inconsistent)"},
{n:"Homework #31 (3×3)",q:"x + y − z = 0,  x + 2y − 3z = −3,  2x + 3y − 4z = −3",s:["First + second = third, so the third gives nothing new.","Second − first: y − 2z = −3 → y = 2z − 3.","x = z − y = 3 − z. Put z = t."],a:"(3 − t, 2t − 3, t), t any number"},
{n:"Homework #32 (3×3)",q:"x − 2y + z = 3,  2x − 5y + 6z = 7,  2x − 3y − 2z = 5",s:["Second − 2·first: −y + 4z = 1 → y = 4z − 1.","Third − 2·first: y − 4z = −1, the same again.","x = 3 + 2y − z = 1 + 7z."],a:"(1 + 7t, 4t − 1, t), t any number"},
{n:"Homework #17 (3×3)",q:"x − y − z = 4,  2y + z = −1,  −x + y − 2z = 5",s:["First + third: −3z = 9 → z = −3.","2y − 3 = −1 → y = 1.","x = 4 + 1 − 3 = 2."],a:"(2, 1, −3)"},
{n:"Homework #17, #19",q:"(a) 2x − 3y = 12, −x + {{3|2}}y = 4   (b) −x + {{1|2}}y = −5, 2x − y = 10",s:["(a) Second × (−2): 2x − 3y = −8. But it must be 12.","(b) First × (−2): 2x − y = 10, the same line. y = 2x − 10."],a:"(a) no solution   (b) infinitely many: (t, 2t − 10)"},
{n:"Homework #53–54",q:"Solve with letters: (a) x + y = 0, x + ay = 1  (a ≠ 1)   (b) ax + by = 0, x + y = 1  (a ≠ b)",s:["(a) Subtract: (a − 1)y = 1.","(b) y = 1 − x: ax + b − bx = 0 → x(a − b) = −b."],a:"(a) y = {{1|a − 1}}, x = −{{1|a − 1}}   (b) x = {{b|b − a}}, y = {{a|a − b}}"},
{n:"Homework #63",q:"A plane flies 180 miles against the wind in 2 hours and back with the wind in 1 h 12 min. Speed of the plane and of the wind?",s:["1 h 12 min = 1.2 h.","p − w = 180/2 = 90.  p + w = 180/1.2 = 150.","Add: 2p = 240."],a:"Plane 120 mph, wind 30 mph"},
{n:"Homework #68",q:"Mix a 5% and a 20% salt solution to get 1 L with 14% salt. How many mL of each?",s:["x + y = 1000,  0.05x + 0.2y = 140.","0.05(1000 − y) + 0.2y = 140 → 0.15y = 90."],a:"400 mL of 5%, 600 mL of 20%"},
{n:"Homework #58–59",q:"(a) The sum of two numbers is twice their difference. The larger is 6 more than twice the smaller. (b) 14 coins, dimes ($0.10) and quarters ($0.25), together $2.75.",s:["(a) L + S = 2(L − S) → L = 3S. L = 2S + 6 → S = 6.","(b) d + q = 14, 10d + 25q = 275 → 15q = 135."],a:"(a) 18 and 6   (b) 5 dimes, 9 quarters"}],
traps:["Hours and minutes: 1 h 12 min is 1.2 h, not 1.12 h."]});

P("lp",{formulas:[
{f:"Bounded or unbounded?",say:"Describe the region",parts:["Bounded — you can draw a circle around the whole region","Unbounded — it goes on forever in some direction. Then a maximum may not exist","No overlap at all — the system has no solution","A corner of dashed lines (< or >) does not belong to the region"]}],
hw:[
{n:"Homework #25",q:"Vertices of y ≤ −2x + 8, y ≤ −{{1|2}}x + 5, x ≥ 0, y ≥ 0. Bounded?",s:["−2x + 8 = −x/2 + 5 → x = 2, y = 4.","x-axis: 8/2 = 4 (the other line hits 10, too far). y-axis: 5 (not 8)."],a:"(0, 0), (4, 0), (2, 4), (0, 5); bounded"},
{n:"Homework #27",q:"Vertices of 3x + 5y ≤ 15, 3x + 2y ≤ 9, x ≥ 0, y ≥ 0.",s:["Subtract: 3y = 6 → y = 2, x = 5/3.","x-axis: 3. y-axis: 3."],a:"(0, 0), (3, 0), (5/3, 2), (0, 3); bounded"},
{n:"Homework #21, #39",q:"Vertices: (a) x + y ≤ 4, y ≥ x   (b) x ≥ 0, y ≥ 0, x ≤ 5, x + y ≤ 7",s:["(a) The lines meet at x = y = 2. The region goes on to the left.","(b) Corner on x = 5: y = 7 − 5 = 2."],a:"(a) (2, 2); unbounded   (b) (0, 0), (5, 0), (5, 2), (0, 7); bounded"},
{n:"Homework #37",q:"Vertices of x + 2y ≤ 14, 3x − y ≥ 0, x − y ≥ 2.",s:["x + 2y = 14 and x − y = 2: 3y = 12 → (6, 4).","3x = y and x − y = 2: −2x = 2 → (−1, −3).","x + 2y = 14 and 3x = y give (2, 6), but 2 − 6 ≥ 2 is false. Not a corner."],a:"(6, 4) and (−1, −3); unbounded"},
{n:"Homework #42",q:"x + y > 12,  y < {{1|2}}x − 6,  3x + y < 6",s:["First and third: 2x < −6, so x < −3, and then y > 15.","But the second says y < −7.5."],a:"No solution"},
{n:"Homework #51",q:"At most 100 books a year. At least 20 are nonfiction (N). Fiction (F) is at least as much as nonfiction. Write the system and its corners.",s:["F + N ≤ 100, N ≥ 20, F ≥ N.","Corners (F, N): N = 20 with F = 20, N = 20 with F = 80, F = N = 50."],a:"(20, 20), (80, 20), (50, 50)"},
{n:"Homework #52",q:"Table: 3 h sawing, 1 h assembly. Chair: 2 h sawing, 2 h assembly. At most 12 h sawing and 8 h assembly. Write the system and its corners.",s:["3T + 2C ≤ 12, T + 2C ≤ 8, T ≥ 0, C ≥ 0.","Subtract: 2T = 4 → T = 2, C = 3."],a:"(0, 0), (4, 0), (2, 3), (0, 4)"},
{n:"Problem #1–2",q:"(a) M = 200 − x − y on the triangle (0, 2), (0, 5), (4, 0).  (b) N = {{1|2}}x + {{1|4}}y + 40 on the region with corners (1, 0), (4, 0), (2, 2), (1/2, 1/2).",s:["(a) 198, 195, 196.","(b) 40.5, 42, 41.5, 40.375."],a:"(a) max 198, min 195   (b) max 42, min 40.375"},
{n:"Worksheet #2",q:"f(x, y) = 6x − y with y ≤ −{{2|3}}x + 4, y ≥ x − 6, x ≥ 0.",s:["On x = 0: (0, 4) and (0, −6).","−(2/3)x + 4 = x − 6 → x = 6, y = 0.","f: −4, 6, 36."],a:"Max 36 at (6, 0); min −4 at (0, 4)"},
{n:"Worksheet #6",q:"600 acres for corn (C) and soybeans (S). At least 250 acres of soybeans. Profit $80 per acre of corn, $75 per acre of soybeans.",s:["C + S ≤ 600, S ≥ 250, C ≥ 0.","Corners (C, S): (0, 250), (350, 250), (0, 600).","P = 80C + 75S: 18,750;  46,750;  45,000."],a:"350 acres corn, 250 acres soybeans: $46,750"}],
traps:["Not every crossing of two lines is a corner. Check it in ALL the inequalities."]});

P("pf",{formulas:[
{f:"Repeated quadratic: {{Ax + B|x² + c}} + {{Cx + D|(x² + c)²}}",say:"Template 4",parts:["A quadratic that cannot be factored and is squared needs two fractions","Each of them has a linear top","A cubed linear factor (x − a)³ needs three fractions: powers 1, 2 and 3"]}],
hw:[
{n:"Homework #11",q:"Only the template: {{x³ + x + 1|x(2x − 5)³(x² + 2x + 5)²}}",s:["x: one fraction. (2x − 5)³: three.","x² + 2x + 5 has Δ = 4 − 20 < 0, so it stays. Squared: two fractions with linear tops."],a:"{{A|x}} + {{B|2x − 5}} + {{C|(2x − 5)²}} + {{D|(2x − 5)³}} + {{Ex + F|x² + 2x + 5}} + {{Gx + H|(x² + 2x + 5)²}}"},
{n:"Homework #5, #8, #12",q:"Only the template: (a) {{1|x⁴ − x³}}   (b) {{1|x⁴ − 1}}   (c) {{1|(x³ − 1)(x² − 1)}}",s:["(a) x³(x − 1).","(b) (x − 1)(x + 1)(x² + 1).","(c) (x − 1)(x² + x + 1)(x − 1)(x + 1): the factor x − 1 appears twice."],a:"(a) {{A|x}} + {{B|x²}} + {{C|x³}} + {{D|x − 1}}   (b) {{A|x − 1}} + {{B|x + 1}} + {{Cx + D|x² + 1}}   (c) {{A|x − 1}} + {{B|(x − 1)²}} + {{C|x + 1}} + {{Dx + E|x² + x + 1}}"},
{n:"Homework #19",q:"{{4|x² − 4}}",s:["4 = A(x + 2) + B(x − 2). x = 2: A = 1. x = −2: B = −1."],a:"{{1|x − 2}} − {{1|x + 2}}"},
{n:"Homework #23",q:"{{x|8x² − 10x + 3}}",s:["Bottom: (4x − 3)(2x − 1). x = A(2x − 1) + B(4x − 3).","x = 1/2: 1/2 = −B → B = −1/2.","x = 3/4: 3/4 = A/2 → A = 3/2."],a:"{{3|2(4x − 3)}} − {{1|2(2x − 1)}}"},
{n:"Homework #24",q:"{{7x − 3|x³ + 2x² − 3x}}",s:["Bottom: x(x + 3)(x − 1).","x = 0: −3 = −3A → A = 1.","x = −3: −24 = 12B → B = −2.","x = 1: 4 = 4C → C = 1."],a:"{{1|x}} − {{2|x + 3}} + {{1|x − 1}}"},
{n:"Homework #26",q:"{{−3x² − 3x + 27|(x + 2)(2x² + 3x − 9)}}",s:["2x² + 3x − 9 = (2x − 3)(x + 3).","x = −2: 21 = −7A → A = −3.","x = −3: 9 = 9B → B = 1.","x = 3/2: 15.75 = 15.75C → C = 1."],a:"−{{3|x + 2}} + {{1|x + 3}} + {{1|2x − 3}}"}]});
})();
