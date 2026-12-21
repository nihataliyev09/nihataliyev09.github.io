TOPICS.push(
{id:"exp",g:"post",ic:"🚀",c:"#0ea5a5",t:"Exponential functions",w:"Week 6–7 · topic 17",
idea:"In an exponential function the variable is in the EXPONENT: f(x) = a·b^x. It multiplies by the same factor every step. Growth if b > 1, decay if 0 < b < 1.",
viz:["exp"],vizNote:"Green: 2ˣ grows. Red: (½)ˣ decays. Both pass through (0, 1) and never touch the x-axis (horizontal asymptote y = 0).",
formulas:[
{f:"f(x) = a · b^x   (b > 0, b ≠ 1)",say:"Exponential function",parts:["a — the starting value: f(0) = a, the y-intercept is (0, a)","b — the growth factor. b > 1 growth, 0 < b < 1 decay","x — the exponent (time, steps)","Domain all reals. Range y > 0 (if a > 0). Horizontal asymptote y = 0. No x-intercept"]},
{f:"f(x) = a · b^{x − h} + k",say:"Transformed exponential",parts:["h — shift right by h","k — shift up by k. The asymptote moves to y = k and the range becomes y > k","−b^x — reflected over the x-axis (range y < 0)"]},
{f:"e ≈ 2.718,  f(x) = e^x",say:"The natural exponential",parts:["e — a special irrational number, the 'natural' base","e^x is increasing, passes through (0, 1), asymptote y = 0","e^{−x} is the decay version (reflection over the y-axis)"]},
{f:"b^m · b^n = b^{m+n}   {{b^m|b^n}} = b^{m−n}   (b^m)^n = b^{mn}",say:"Exponent laws",parts:["b^{−n} = {{1|b^n}}   b^0 = 1   b^{1/n} = n-th root of b","(ab)^x = a^x b^x but a^x + b^x cannot be combined"]}
],
steps:["To find a from a point: plug the point in and solve. If f(x) = a^x goes through (2, 9): a^2 = 9 → a = 3.","To graph a transformation: start from the basic graph, move the asymptote first, then shift the key point (0, 1).","Always state the asymptote, domain and range."],
ex:[
{q:"Domain, range and asymptote of f(x) = 2^x − 3. Y-intercept?",s:["Shift basic 2^x down 3.","Asymptote y = −3, range y > −3, domain all reals.","f(0) = 1 − 3 = −2."],a:"Asymptote y = −3; range (−3, ∞); (0, −2)"},
{q:"f(x) = −3^x: describe and give the range.",s:["Reflection of 3^x in the x-axis."],a:"Range y < 0, asymptote y = 0"},
{q:"The graph of f(x) = a^x passes through (−1, 1/5). Find a.",s:["a^{−1} = 1/5 → 1/a = 1/5 → a = 5."],a:"a = 5"},
{q:"f(x) = 10^{x+3}: describe the graph.",s:["x + 3 → shift LEFT 3. y-intercept f(0) = 10^3 = 1000."],a:"Left 3, y-intercept 1000"}
],
traps:["−3^x (reflected, range y < 0) is not the same as (−3)^x (not a function for all x).","A vertical shift moves the asymptote and changes the range.","(ab)^x ≠ a^x + b^x, and b^m + b^n cannot be combined.","Negative exponent flips the base: 2^{−3} = 1/8."],
hw:[
{n:"Homework #19",q:"f(x) = a^x passes through (2, 9). Find a and f(−1).",s:["a^2 = 9 → a = 3. f(−1) = 3^{−1} = 1/3."],a:"a = 3, f(−1) = 1/3"},
{n:"Homework #27",q:"g(x) = 2^x − 3: sketch idea and state domain/range.",s:["Start from 2^x; move down 3. Asymptote y = −3. Passes through (0, −2) and (1, −1)."],a:"Domain ℝ, range (−3, ∞)"},
{n:"Homework #31",q:"f(x) = 10^{x+3}: transformation.",s:["Shift left 3, no change of asymptote: y = 0."],a:"Left 3; asymptote y = 0"},
{n:"Homework #35",q:"y = 3 − 10^{x−1}",s:["Right 1, reflect in x-axis, up 3. Asymptote y = 3. Range y < 3."],a:"Asymptote y = 3, range (−∞, 3)"}
],
check:[{q:"f(x) = 5·2^x. f(0) and f(3)?",a:"5 and 40"},{q:"Is f(x) = (0.7)^x growth or decay?",a:"Decay (0 < b < 1)"},{q:"Asymptote of y = e^x + 4",a:"y = 4"}]
},

{id:"expeq",g:"post",ic:"💰",c:"#0ea5a5",t:"Exponential equations & models",w:"Week 8 · topic 18–19",
idea:"To free a variable from the exponent use the same base, or take ln of both sides. Models: money growing, populations, radioactive decay.",
viz:[],
formulas:[
{f:"Same base: b^u = b^v ⟹ u = v",say:"Same-base method",parts:["Rewrite both sides with the same base, then set exponents equal","Example — 2^x = 8 = 2^3 → x = 3"]},
{f:"b^x = c ⟹ x = {{ln c|ln b}}",say:"Different bases: take logs",parts:["ISOLATE the exponential term first","Take ln of both sides; ln(b^x) = x ln b brings the exponent down","With base e: e^x = c → x = ln c"]},
{f:"A = P(1 + {{r|n}})^{nt}",say:"Compound interest",parts:["A — final amount","P — principal (money you start with)","r — annual rate as a decimal (5% = 0.05)","n — compounds per year (monthly 12, quarterly 4, daily 365)","t — years"]},
{f:"A = P e^{rt}",say:"Continuous compounding",parts:["e — 2.718…","r — rate as a decimal; t — time; P — starting amount"]},
{f:"N(t) = N_0 e^{kt}   or   N = N_0 (1/2)^{t/h}",say:"Growth and decay",parts:["N_0 — amount at time 0","k — growth rate (k > 0 growth). For decay use e^{−kt} with k positive","h — half-life. k = {{ln 2|h}}","Doubling time t = {{ln 2|k}}"]}
],
steps:["Isolate the exponential: 3·2^x = 12 → 2^x = 4.","Same base? Equate exponents. Otherwise take ln of both sides and solve for x.","Quadratic in disguise: let u = e^x, solve for u, reject u ≤ 0, then x = ln u.","Models: write down P, r, n, t. Convert percent to decimal. Do not round until the end.","No calculator? Leave answers in terms of ln and fractions."],
ex:[
{q:"Solve 2e^x = 50.",s:["Isolate: e^x = 25.","Take ln: x = ln 25 ≈ 3.2189."],a:"x = ln 25"},
{q:"Solve e^{2x} − 5e^x + 6 = 0.",s:["Let u = e^x: u^2 − 5u + 6 = 0 → (u − 2)(u − 3) = 0 → u = 2 or 3.","e^x = 2 → x = ln 2. e^x = 3 → x = ln 3."],a:"x = ln 2 or x = ln 3"},
{q:"Solve 5^x = 4^{x+1}.",s:["ln both sides: x ln 5 = (x + 1) ln 4.","x ln 5 − x ln 4 = ln 4 → x(ln 5 − ln 4) = ln 4."],a:"x = {{ln 4|ln 5 − ln 4}}"},
{q:"$5000 at 8.5% compounded quarterly. Amount after 3 years? Time to double?",s:["r/n = 0.085/4 = 0.02125, nt = 12.","A = 5000(1.02125)^{12} ≈ 6435.","Double: 2 = (1.02125)^{4t} → 4t ln(1.02125) = ln 2 → t = {{ln 2|4 ln(1.02125)}} ≈ 8.24 years."],a:"A = 5000(1.02125)^{12} ≈ $6435;  t ≈ 8.24 years"},
{q:"A substance has half-life 5 years. How long until 1/8 is left?",s:["1/8 = (1/2)^3, so 3 half-lives."],a:"15 years"}
],
traps:["Isolate the exponential BEFORE taking the log: in 3·2^x = 12 first divide by 3.","Percent → decimal: 5% = 0.05.","Quarterly n = 4, monthly n = 12, daily n = 365.","Do not round in the middle.","In decay models k is positive; the minus sign is already in e^{−kt}."],
hw:[
{n:"Homework #1",q:"2e^x = 50, find x.",s:["e^x = 25 → x = ln 25 ≈ 3.2189."],a:"x = ln 25 ≈ 3.2189"},
{n:"Homework #29",q:"e^{2x} − 3e^x + 2 = 0",s:["u = e^x: u^2 − 3u + 2 = 0 → u = 1 or 2.","x = ln 1 = 0 or x = ln 2."],a:"x = 0 or x = ln 2"},
{n:"Homework #33",q:"x^2·2^x − 2^x = 0",s:["Factor out 2^x: 2^x(x^2 − 1) = 0.","2^x is never 0, so x^2 = 1."],a:"x = 1 or x = −1"},
{n:"Homework #9",q:"3e^x = 10",s:["e^x = 10/3 → x = ln(10/3)."],a:"x = ln(10/3) ≈ 1.204"},
{n:"Homework #21",q:"5^x = 4^{x+1}",s:["x ln 5 = (x + 1) ln 4 → x(ln 5 − ln 4) = ln 4."],a:"x = {{ln 4|ln(5/4)}} ≈ 6.21"},
{n:"Homework #24",q:"7^{x/2} = 5^{1−x}",s:["({{x|2}}) ln 7 = (1 − x) ln 5.","x(ln 7/2 + ln 5) = ln 5 → x = {{ln 5|ln 5 + ½ ln 7}}."],a:"x = {{ln 5|ln 5 + (1/2) ln 7}}"},
{n:"Homework #75",q:"$5000 at 8.5% compounded quarterly: amount after 3 years, and time to double.",s:["A = 5000(1.02125)^{12} ≈ 6435. Double: t = ln 2 / (4 ln 1.02125) ≈ 8.24 years."],a:"≈ $6435; ≈ 8.24 yr"},
{n:"Homework #76",q:"$6500 at 6% continuous. Amount after 2 years? When does it reach $8000?",s:["A = 6500 e^{0.06·2} = 6500 e^{0.12}.","8000 = 6500 e^{0.06t} → e^{0.06t} = 16/13 → t = {{ln(16/13)|0.06}}."],a:"6500 e^{0.12};  t = ln(16/13)/0.06 ≈ 3.46 yr"},
{n:"Homework #77",q:"Time for $5000 to grow to $8000 at 7.5% compounded quarterly.",s:["8000 = 5000(1.01875)^{4t} → 1.6 = (1.01875)^{4t}.","t = {{ln 1.6|4 ln 1.01875}} ≈ 6.33 years."],a:"t = ln 1.6 / (4 ln 1.01875) ≈ 6.33 yr"}
],
check:[{q:"Solve 3^x = 81",a:"x = 4"},{q:"Solve 4·e^x = 20",a:"x = ln 5"},{q:"Doubling time if k = 0.05",a:"ln 2 / 0.05 ≈ 13.9"},{q:"$1000 at 5% compounded continuously for 2 years",a:"1000 e^{0.1}"}]
},

{id:"log",g:"post",ic:"🔑",c:"#0ea5a5",t:"Logarithms: meaning, laws, graphs",w:"Week 7–8 · topic 20–21",
idea:"A logarithm is an exponent. log_b(x) = y means 'b to the power y gives x'. Log is the inverse of the exponential: it undoes it.",
viz:["log"],vizNote:"Blue log₂x is the mirror image of green 2ˣ over y = x. It passes through (1, 0) and (2, 1) and never touches x = 0.",
formulas:[
{f:"log_b x = y  ⟺  b^y = x",say:"Definition",parts:["b — the base (b > 0, b ≠ 1)","x — the argument, must be positive","y — the answer: the exponent that b needs to become x","log x means log_10 x (common log). ln x means log_e x (natural log)"]},
{f:"log_b 1 = 0   log_b b = 1   b^{log_b x} = x   log_b(b^x) = x",say:"Special values and cancelling",parts:["log_b 1 = 0 because b^0 = 1","log_b b = 1 because b^1 = b","ln(e^x) = x and e^{ln x} = x"]},
{f:"log_b(MN) = log_b M + log_b N",say:"Product law",parts:["M, N — positive numbers","Multiplication inside becomes addition outside"]},
{f:"log_b({{M|N}}) = log_b M − log_b N",say:"Quotient law",parts:["Division inside becomes subtraction outside"]},
{f:"log_b(M^p) = p · log_b M",say:"Power law",parts:["p — any number; the exponent comes down in front","Example — log 8 = log 2^3 = 3 log 2"]},
{f:"log_b x = {{ln x|ln b}} = {{log x|log b}}",say:"Change of base",parts:["Use it to compute log_2 5 = ln 5 / ln 2","Any base on the right works, as long as it is the same top and bottom"]},
{f:"Graph of y = log_b x (b > 1)",say:"Shape",parts:["Domain x > 0, range all reals","Vertical asymptote x = 0; passes through (1, 0) and (b, 1)","y = log_b(x − h) + k: asymptote x = h, domain x > h"]}
],
steps:["To evaluate log_b x ask: 'b to what power is x?' Rewrite as b^y = x.","To expand: power law first, then product/quotient.","To condense: move numbers in front back as powers, then combine into one log.","Domain of log(g(x)): solve g(x) > 0."],
ex:[
{q:"Evaluate log_2 8, log_3(1/27), log_5 1, log_9 3.",s:["2^3 = 8 → 3.","3^{−3} = 1/27 → −3.","5^0 = 1 → 0.","9^{1/2} = 3 → 1/2."],a:"3, −3, 0, 1/2"},
{q:"Expand log({{x^2 y|√{z}}}).",s:["= log(x^2) + log y − log(z^{1/2}).","= 2 log x + log y − ½ log z."],a:"2 log x + log y − ½ log z"},
{q:"Condense 2 log x − log 3 + log y.",s:["2 log x = log x^2.","log x^2 − log 3 + log y = log({{x^2 y|3}})."],a:"log({{x^2 y|3}})"},
{q:"Domain of f(x) = log(x^2 − 4).",s:["x^2 − 4 > 0 → (x − 2)(x + 2) > 0.","Outside the zeros."],a:"x < −2 or x > 2"},
{q:"Write log_2 5 using natural logs.",s:["Change of base."],a:"{{ln 5|ln 2}}"}
],
traps:["log(M + N) ≠ log M + log N.","{{log M|log N}} ≠ log({{M|N}}).","(log M)^p ≠ p log M. Only log(M^p) = p log M.","You cannot take the log of zero or a negative number.","The domain of log(g(x)) needs g(x) strictly greater than 0."],
hw:[
{n:"Homework #7",q:"Write in exponential form: log_5 25 = 2, log_8 2 = 1/3, ln(x + 1) = 2.",s:["5^2 = 25.","8^{1/3} = 2.","e^2 = x + 1."],a:"5^2 = 25;  8^{1/3} = 2;  e^2 = x + 1"},
{n:"Homework #16",q:"Write in log form: 4^{−3/2} = 0.125",s:["base 4, exponent −3/2, answer 0.125."],a:"log_4 0.125 = −3/2"},
{n:"Homework #19–28",q:"Evaluate: log_9 √3, log_4(1/2), log_4 8, log_8 0.25, 2^{log_2 37}, e^{ln √5}.",s:["9^{1/4} = 3^{1/2} = √3 → 1/4.","4^{−1/2} = 1/2 → −1/2.","4^{3/2} = 8 → 3/2.","8^{−2/3} = 1/4 → −2/3.","2^{log_2 37} = 37.   e^{ln√5} = √5."],a:"1/4, −1/2, 3/2, −2/3, 37, √5"},
{n:"Homework #29–33",q:"Find x: log_2 x = 5, log_5 x = 4, log_3 243 = x.",s:["2^5 = 32.  5^4 = 625.  3^5 = 243 → x = 5."],a:"32, 625, 5"},
{n:"Homework #49–50",q:"Graph f(x) = 2 + ln x and g(x) = ln(x − 2). Say what changed.",s:["2 + ln x: basic ln x moved UP 2, asymptote still x = 0 (passes through (1, 2)).","ln(x − 2): moved RIGHT 2, asymptote x = 2, passes through (3, 0), domain x > 2."],a:"2 + ln x: up 2;  ln(x − 2): right 2, VA x = 2"}
],
check:[{q:"log_4 16",a:"2"},{q:"log 1000",a:"3"},{q:"ln e^5",a:"5"},{q:"Simplify log_3 6 + log_3 (3/2)",a:"log_3 9 = 2"},{q:"Domain of ln(x − 5)",a:"x > 5"}]
},

{id:"logeq",g:"post",ic:"⚖️",c:"#0ea5a5",t:"Logarithmic equations & models",w:"Week 8–9 · topic 22–23",
idea:"Make each side ONE log, then drop the logs (or turn it into an exponent). Then CHECK every answer in the original equation, because the inside of a log must stay positive.",
viz:[],
formulas:[
{f:"log_b A = log_b B ⟹ A = B",say:"One log on each side",parts:["Combine the logs on each side with the product/quotient laws","Then the insides are equal"]},
{f:"log_b A = c ⟹ A = b^c",say:"Log equals a number",parts:["Convert to exponential form","Example — log(3x + 5) = 2 → 3x + 5 = 10^2"]},
{f:"Check: every argument must be > 0",say:"Extraneous solutions",parts:["Plug each answer back into the ORIGINAL equation","If any log has a zero or negative inside, reject that answer"]},
{f:"pH = −log[H⁺]    L = 10 log({{I|I_0}})    M = log({{I|S}})",say:"Famous log models",parts:["pH — acidity; [H⁺] hydrogen concentration","L — loudness in decibels; I — intensity; I_0 — threshold. Every ×10 in intensity adds 10 dB","M — Richter magnitude; I — quake intensity; S — standard. Every +1 means 10 times stronger"]}
],
steps:["Isolate the log terms and combine into a single log on each side.","If log A = log B → A = B. If log A = c → A = b^c.","Solve (may be a quadratic).","Check domain: reject any answer that makes a log argument ≤ 0.","If a sum of logs on one side, use the product law: log x + log(x − 3) = log[x(x − 3)]."],
ex:[
{q:"Solve log_2 x + log_2(x − 3) = 2.",s:["log_2[x(x − 3)] = 2 → x(x − 3) = 2^2 = 4.","x^2 − 3x − 4 = 0 → (x − 4)(x + 1) = 0 → x = 4 or x = −1.","Check: x = −1 makes log of a negative → reject."],a:"x = 4"},
{q:"Solve log(3x + 5) = 2.",s:["3x + 5 = 10^2 = 100 → 3x = 95."],a:"x = {{95|3}}"},
{q:"Solve log_5(x + 1) − log_5(x − 1) = 2.",s:["log_5({{x+1|x−1}}) = 2 → {{x+1|x−1}} = 25.","x + 1 = 25x − 25 → 26 = 24x."],a:"x = {{13|12}}"},
{q:"A sound is 10^5 times the threshold intensity. Loudness?",s:["L = 10 log(10^5) = 10 · 5 = 50."],a:"50 dB"},
{q:"Solve 4 − log(3 − x) = 3.",s:["log(3 − x) = 1 → 3 − x = 10 → x = −7.","Check: 3 − (−7) = 10 > 0 ✓."],a:"x = −7"}
],
traps:["Forgetting to check the domain: the most common lost mark in log equations.","You must have a SINGLE log before you exponentiate. You cannot exponentiate one term of a sum.","If logs are on one side and a number on the other, isolate the log first.","log_b(x^2) = 2 log_b x only if x > 0 (watch the domain when you expand)."],
hw:[
{n:"Homework #2",q:"log 3 + log(x − 2) = log x",s:["Combine: log[3(x − 2)] = log x → 3(x − 2) = x.","3x − 6 = x → x = 3. Check: x − 2 = 1 > 0 ✓."],a:"x = 3"},
{n:"Homework #41",q:"log(3x + 5) = 2",s:["3x + 5 = 100 → x = 95/3."],a:"x = 95/3"},
{n:"Homework #43",q:"4 − log(3 − x) = 3",s:["log(3 − x) = 1 → 3 − x = 10 → x = −7."],a:"x = −7"},
{n:"Homework #42",q:"log_3(2 − x) = 3",s:["2 − x = 3^3 = 27 → x = −25. Check 2 − (−25) = 27 > 0 ✓."],a:"x = −25"},
{n:"Homework #49",q:"log_5(x + 1) − log_5(x − 1) = 2",s:["(x + 1)/(x − 1) = 25 → x + 1 = 25x − 25 → x = 26/24 = 13/12.","Check: x − 1 = 1/12 > 0 ✓."],a:"x = 13/12"},
{n:"Homework #45",q:"log_2 3 + log_2 x = log_2 5 + log_2(x − 2)",s:["log_2 3x = log_2 5(x − 2) → 3x = 5x − 10 → x = 5. Check ✓."],a:"x = 5"},
{n:"Homework #51–52",q:"log x + log(x − 3) = 1",s:["x(x − 3) = 10 → x^2 − 3x − 10 = 0 → (x − 5)(x + 2) = 0.","x = −2 rejected (log of negative)."],a:"x = 5"},
{n:"Homework #53",q:"log_9(x − 5) + log_9(x + 3) = 1",s:["(x − 5)(x + 3) = 9 → x^2 − 2x − 24 = 0 → (x − 6)(x + 4) = 0.","x = −4 makes x − 5 negative → reject."],a:"x = 6"},
{n:"Homework #54",q:"ln(x − 1) + ln(x + 2) = 1",s:["(x − 1)(x + 2) = e → x^2 + x − 2 − e = 0.","x = {{−1 + √{9 + 4e}|2}}. The minus root is negative → reject."],a:"x = {{−1 + √{9 + 4e}|2}}"},
{n:"Homework #55–56",q:"log(x + 3) = log x + log 3.  And: (log x)^3 = 3 log x.",s:["First: x + 3 = 3x → x = 3/2.","Second: let u = log x: u^3 − 3u = 0 → u(u^2 − 3) = 0 → u = 0 or ±√3.","x = 10^0 = 1, x = 10^{±√3}."],a:"3/2;   x = 1 or 10^{±√3}"},
{n:"Homework #58",q:"log_2(log_3 x) = 4",s:["log_3 x = 2^4 = 16 → x = 3^{16}."],a:"x = 3^{16}"},
{n:"Homework #37",q:"ln x = 10",s:["x = e^{10}."],a:"x = e^{10}"}
],
check:[{q:"Solve log_3 x = 4",a:"x = 81"},{q:"Solve ln x = 0",a:"x = 1"},{q:"Solve log x + log 5 = 2",a:"log 5x = 2 → 5x = 100 → x = 20"},{q:"Why reject a solution that makes a log argument negative?",a:"Log is only defined for positive inputs (extraneous solution)"}]
},

{id:"trig1",g:"post",ic:"🎡",c:"#d946ef",t:"Trigonometry I: angles, unit circle, ratios",w:"Week 9 · topic 24",
idea:"Trig functions take an angle and give a ratio. On the unit circle (radius 1), the point at angle θ is (cos θ, sin θ). Learn the special angles once and every question becomes a lookup.",
viz:["unit","trig"],vizNote:"Gold = degrees, teal = radians, white = (cos, sin). The letters ASTC in the corners show where each function is positive.",
formulas:[
{f:"π rad = 180°",say:"Degrees and radians",parts:["Degrees → radians: multiply by {{π|180}}","Radians → degrees: multiply by {{180|π}}","Example — 60° = {{π|3}}; {{5π|6}} = 150°"]},
{f:"s = rθ    A = ½ r^2 θ",say:"Arc length and sector area",parts:["θ — angle in RADIANS","r — radius","s — length of the arc","A — area of the sector"]},
{f:"sin θ = {{opp|hyp}}   cos θ = {{adj|hyp}}   tan θ = {{opp|adj}}",say:"SOH-CAH-TOA (right triangle)",parts:["opp — side opposite the angle; adj — side next to it; hyp — the longest side","Reciprocals: csc θ = {{1|sin θ}}, sec θ = {{1|cos θ}}, cot θ = {{1|tan θ}}"]},
{f:"(cos θ, sin θ) on the unit circle,   tan θ = {{sin θ|cos θ}}",say:"Unit circle definition",parts:["x-coordinate = cos θ, y-coordinate = sin θ","sin² θ + cos² θ = 1 because the point is on a circle of radius 1","tan θ is undefined where cos θ = 0 (θ = 90°, 270°)"]},
{f:"Special angles",say:"Memorize this table",parts:["30°: sin 1/2, cos √3/2, tan √3/3","45°: sin √2/2, cos √2/2, tan 1","60°: sin √3/2, cos 1/2, tan √3","0°: sin 0, cos 1.  90°: sin 1, cos 0"]},
{f:"Quadrants: All, Sin, Tan, Cos (ASTC)",say:"Signs",parts:["I: all positive.  II: only sin (and csc) positive","III: only tan (and cot) positive.  IV: only cos (and sec) positive","Reference angle = the acute angle to the x-axis; same values as the reference angle, with the sign from the quadrant"]},
{f:"Graphs: y = A sin(Bx)",say:"Sine and cosine graphs",parts:["Amplitude = |A|. Period = {{2π|B}}","sin and cos have range [−1, 1] and period 2π","tan has period π, range all reals, vertical asymptotes at x = {{π|2}} + kπ"]}
],
steps:["Find the angle's quadrant and its reference angle.","Read the special-angle value for the reference angle.","Put the sign from ASTC.","For negative angles go clockwise. For angles over 360° subtract 360° until you land in [0°, 360°)."],
ex:[
{q:"Find sin 210°, cos(7π/6), tan 330°.",s:["210° is in quadrant III, reference angle 30°. sin is negative: −1/2.","7π/6 = 210°, cos negative: −√3/2.","330° is in quadrant IV, reference 30°. tan negative: −√3/3."],a:"−1/2, −√3/2, −√3/3"},
{q:"Coordinates on the unit circle for θ = 5π/3.",s:["5π/3 = 300°, quadrant IV, reference 60°.","cos = +1/2, sin = −√3/2."],a:"(1/2, −√3/2)"},
{q:"Solve cos x = −1/2 for x in [0, 2π]. And sin x = −√3/2 in [0°, 360°].",s:["cos is negative in II and III, reference angle π/3 → 2π/3 and 4π/3.","sin is negative in III and IV, reference 60° → 240° and 300°."],a:"2π/3, 4π/3;   240°, 300°"},
{q:"A 30-60-90 triangle has hypotenuse 10. Find the sides.",s:["Sides are in ratio 1 : √3 : 2.","Side opposite 30° = 5, side opposite 60° = 5√3."],a:"5 and 5√3"},
{q:"A circle of radius 6. Arc length for an angle of π/3? Sector area?",s:["s = 6·π/3 = 2π.","A = ½·36·π/3 = 6π."],a:"s = 2π;  A = 6π"}
],
traps:["Negative angles go clockwise: sin(−30°) = −sin 30° = −1/2.","sin 330° is −1/2 (not −√3/2). Check by reference angle 30°.","tan 90° and tan 270° are undefined, not zero.","For arc length the angle must be in radians."],
hw:[
{n:"Homework #5",q:"sin(2π/3), cos(2π/3), tan(2π/3)",s:["2π/3 = 120°, quadrant II, reference 60°.","sin = √3/2, cos = −1/2, tan = −√3."],a:"√3/2, −1/2, −√3"},
{n:"Homework #7",q:"sin 210°, sin(−30°), sin 330°",s:["210°: III, ref 30° → −1/2.","−30° → −sin 30° = −1/2.","330°: IV, ref 30° → −1/2."],a:"−1/2, −1/2, −1/2"},
{n:"Homework #25",q:"Fill the table for t = 0, π/2, π, 3π/2: sin, cos, tan, csc, sec, cot.",s:["t = 0: sin 0, cos 1, tan 0, csc undef, sec 1, cot undef.","t = π/2: sin 1, cos 0, tan undef, csc 1, sec undef, cot 0.","t = π: sin 0, cos −1, tan 0, csc undef, sec −1, cot undef.","t = 3π/2: sin −1, cos 0, tan undef, csc −1, sec undef, cot 0."],a:"Undefined where a denominator is 0"},
{n:"Homework #20–22",q:"sin(5π/4)? sec(5π/4)? csc(3π/2)? cot(2π/3)?",s:["5π/4 = 225°, III, ref 45°. sin −√2/2, sec = 1/cos = −√2.","csc(3π/2) = 1/sin = 1/(−1) = −1.","cot(2π/3) = cos/sin = (−1/2)/(√3/2) = −1/√3 = −√3/3."],a:"−√2/2, −√2, −1, −√3/3"},
{n:"Homework #51–54",q:"In which quadrant is the terminal side for sin θ < 0 and cos θ > 0?",s:["sin negative: III or IV; cos positive: I or IV."],a:"Quadrant IV"}
],
check:[{q:"Convert 150° to radians",a:"5π/6"},{q:"cos 120°",a:"−1/2"},{q:"sin(−π/4)",a:"−√2/2"},{q:"tan 45°",a:"1"},{q:"Period of y = sin(2x)",a:"π"}]
},

{id:"trig2",g:"post",ic:"🧬",c:"#d946ef",t:"Trigonometry II: identities & reduction",w:"Week 9 · topic 25",
idea:"Same value, different clothes. Use identities to simplify. Reduction formulas turn angles like 180° − x or 270° + x into simple ones.",
viz:["unit"],
formulas:[
{f:"sin²x + cos²x = 1",say:"Pythagorean identity",parts:["Also: 1 + tan²x = sec²x and 1 + cot²x = csc²x","Rearranged: 1 − cos²x = sin²x and 1 − sin²x = cos²x"]},
{f:"tan x = {{sin x|cos x}}   cot x = {{cos x|sin x}}   sec x = {{1|cos x}}   csc x = {{1|sin x}}",say:"Quotient and reciprocal identities",parts:["When stuck, rewrite everything in sin and cos"]},
{f:"sin(−x) = −sin x   cos(−x) = cos x   tan(−x) = −tan x",say:"Even and odd",parts:["cos is EVEN (same), sin and tan are ODD (flip the sign)"]},
{f:"Reduction with 90° and 270°: swap sin ↔ cos",say:"Swapping",parts:["sin(90° − x) = cos x     cos(90° − x) = sin x","cos(90° + x) = −sin x     sin(90° + x) = cos x","sin(270° − x) = −cos x     cos(270° − x) = −sin x"]},
{f:"Reduction with 180° and 360°: keep the same function",say:"Same function, fix the sign",parts:["sin(180° − x) = sin x     cos(180° − x) = −cos x","sin(180° + x) = −sin x     cos(180° + x) = −cos x     tan(180° + x) = tan x","sin(360° − x) = −sin x     cos(360° − x) = cos x     tan(360° + x) = tan x"]},
{f:"Rule of thumb",say:"How to reduce any angle",parts:["Imagine x is a small acute angle. Find the quadrant of the whole angle.","The sign is the sign of the ORIGINAL function in that quadrant (ASTC).","With 90° or 270° the function swaps (sin ↔ cos). With 180° or 360° it stays."]}
],
steps:["Simplify: turn everything into sin and cos, find a common denominator, use sin² + cos² = 1.","Prove: work on ONE side only (usually the more complicated), until it equals the other.","Reduce: sign from the quadrant, swap for 90°/270°."],
ex:[
{q:"Simplify {{1 − cos²x|sin x}}.",s:["1 − cos²x = sin²x. So sin²x / sin x = sin x."],a:"sin x"},
{q:"Simplify {{1|cos x}} − cos x.",s:["Common denominator: {{1 − cos²x|cos x}} = {{sin²x|cos x}}."],a:"{{sin²x|cos x}} = sin x tan x"},
{q:"Prove {{1|1 + tan²x}} = cos²x.",s:["1 + tan²x = sec²x.","{{1|sec²x}} = cos²x. ∎"],a:"cos²x"},
{q:"Simplify {{sin x|1 + cos x}} + {{1 + cos x|sin x}}.",s:["Common denominator sin x (1 + cos x).","Numerator: sin²x + (1 + cos x)² = sin²x + 1 + 2cos x + cos²x = 2 + 2cos x = 2(1 + cos x).","Cancel (1 + cos x)."],a:"{{2|sin x}}"},
{q:"Evaluate sin(180° − 30°) + cos(90° − 60°).",s:["sin(180° − 30°) = sin 150° = sin 30° = 1/2.","cos(90° − 60°) = cos 30° = √3/2 (also equal to sin 60°)."],a:"{{1 + √3|2}}"},
{q:"Evaluate cos(270° − 30°) − sin(90° + 60°).",s:["cos 240° = −1/2.","sin 150° = 1/2.","−1/2 − 1/2 = −1."],a:"−1"}
],
traps:["Do not divide both sides when proving: work on one side.","cos(−x) = cos x (even), but sin(−x) = −sin x.","Reduction: the sign comes from the quadrant of the ORIGINAL function.","sin²x means (sin x)², not sin(x²)."],
hw:[
{n:"Worksheet #20",q:"Simplify {{1 + tan²x|sec²x}}",s:["1 + tan²x = sec²x → ratio 1."],a:"1"},
{n:"Worksheet #21",q:"Simplify {{sin²x|1 − cos x}}",s:["sin²x = 1 − cos²x = (1 − cos x)(1 + cos x).","Cancel (1 − cos x)."],a:"1 + cos x"},
{n:"Worksheet #23",q:"Simplify {{1 − sin²x|1 + tan²x}}",s:["Top = cos²x. Bottom = sec²x = 1/cos²x.","cos²x · cos²x = cos⁴x."],a:"cos⁴x"},
{n:"Worksheet #34",q:"Simplify sin(−x) + cos(180° − x)",s:["sin(−x) = −sin x. cos(180° − x) = −cos x."],a:"−sin x − cos x"},
{n:"Worksheet #37",q:"tan(180° + 45°) + sin(360° − 30°)",s:["tan 225° = tan 45° = 1. sin(360° − 30°) = −sin 30° = −1/2."],a:"1/2"},
{n:"Worksheet #39",q:"sin(270° − 45°) + cos(180° + 60°)",s:["sin 225° = −√2/2. cos 240° = −cos 60° = −1/2."],a:"−{{√2 + 1|2}}"},
{n:"Worksheet #38",q:"Simplify {{sin(−x)|cos(180° − x)}}",s:["Top −sin x; bottom −cos x → tan x."],a:"tan x"},
{n:"Worksheet #40",q:"Simplify sin(90° − x) cos(90° − x)",s:["cos x · sin x."],a:"sin x cos x"}
],
check:[{q:"Simplify sin(−x) + sin x",a:"0"},{q:"cos(180° − x) = ?",a:"−cos x"},{q:"sin(90° − x) = ?",a:"cos x"},{q:"Simplify sin²x + cos²x + tan²x",a:"1 + tan²x = sec²x"}]
},

{id:"sys",g:"post",ic:"🧮",c:"#f59e0b",t:"Systems of linear equations",w:"Week 10 · topic 26–27",
idea:"Several equations that must be true at the same time. Solving = finding the point (or planes) where they all meet. Three possible outcomes: one solution, none, or infinitely many.",
viz:[],
formulas:[
{f:"Substitution",say:"Method 1",parts:["Solve one equation for one variable (e.g. y = …)","Substitute into the other equation, solve, then go back for the second value"]},
{f:"Elimination",say:"Method 2",parts:["Multiply equations so one variable has opposite coefficients, then add them","Works for 2×2 and 3×3 (eliminate the same variable twice, then solve the 2×2)"]},
{f:"Types of solution",say:"Three outcomes",parts:["Unique solution — consistent and independent (lines/planes meet at one point)","No solution — inconsistent (parallel lines; you get a false statement like 0 = 5)","Infinitely many — dependent (same line; you get 0 = 0). Write the answer using a parameter"]},
{f:"Triangular system (back-substitution)",say:"Easiest form",parts:["The last equation gives z directly, put it in the one above for y, then x"]}
],
steps:["2 × 2: substitution or elimination.","3 × 3: use two equations to eliminate one variable, use another pair to eliminate the SAME variable, solve the resulting 2×2, back-substitute.","Always check the solution in all original equations.","Word problems: name the unknowns, write one equation per fact."],
ex:[
{q:"Solve x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2.",s:["Add eq1 + eq3: 2x + 3y = 8.","Add eq2 + eq3: 3x + y = 5 → y = 5 − 3x.","2x + 3(5 − 3x) = 8 → 2x + 15 − 9x = 8 → x = 1. y = 2.","z = 6 − 1 − 2 = 3."],a:"(x, y, z) = (1, 2, 3)"},
{q:"Back-substitute: x − 2y + 4z = 3, y + 2z = 7, z = 2.",s:["z = 2. y = 7 − 4 = 3. x = 3 + 6 − 8 = 1."],a:"(1, 3, 2)"},
{q:"x + y = 2 and 2x + 2y = 5.",s:["Multiply first by 2: 2x + 2y = 4. But the second says 5.","4 = 5 is false."],a:"No solution (inconsistent)"},
{q:"x + y = 2 and 2x + 2y = 4.",s:["Second is 2 × first: 0 = 0 always true."],a:"Infinitely many: (t, 2 − t)"}
],
traps:["Eliminate the SAME variable in both pairs.","Distribute negative signs when you subtract equations.","0 = 0 means infinitely many solutions, 0 = 5 means none.","Check the answer in all the original equations."],
hw:[
{n:"Homework #66",q:"Coffee blend: Kenyan $3.50/lb, Sri Lankan $5.60/lb. 3 lb of blend costs $11.55. How much of each?",s:["K + S = 3, 3.5K + 5.6S = 11.55.","3.5K + 5.6(3 − K) = 11.55 → 16.8 − 2.1K = 11.55 → K = 2.5.","S = 0.5."],a:"2.5 lb Kenyan, 0.5 lb Sri Lankan"},
{n:"Homework #67",q:"Mixing acid: 300 mL of container 1 + 600 mL of container 2 gives 15% acid. 100 mL of 1 + 500 mL of 2 gives 12.5%. Concentrations?",s:["300a + 600b = 0.15·900 = 135 → a + 2b = 0.45.","100a + 500b = 0.125·600 = 75 → a + 5b = 0.75.","Subtract: 3b = 0.3 → b = 0.1, a = 0.25."],a:"25% and 10%"},
{n:"Homework #40",q:"Gas station: Regular $3.00, Plus $3.20, Premium $3.30. 6500 gal sold for $20,050. Three times as much Regular as Premium. How many gallons of each?",s:["R = 3P. R + L + P = 6500 → L = 6500 − 4P.","3R + 3.2L + 3.3P = 20050 → 9P + 3.2(6500 − 4P) + 3.3P = 20050.","9P + 20800 − 12.8P + 3.3P = 20050 → −0.5P = −750 → P = 1500."],a:"Regular 4500, Plus 500, Premium 1500"},
{n:"Homework #7",q:"Solve x − 2y + 4z = 3, y + 2z = 7, z = 2.",s:["z = 2, y = 3, x = 1."],a:"(1, 3, 2)"}
],
check:[{q:"Solve x + y = 5, x − y = 1",a:"(3, 2)"},{q:"What does 0 = 7 mean after elimination?",a:"No solution (inconsistent)"},{q:"2x + y = 7 and x = 2: y = ?",a:"3"}]
},

{id:"lp",g:"post",ic:"🏭",c:"#f59e0b",t:"Inequalities, feasible regions & linear programming",w:"Week 10 · topic 28–29",
idea:"A system of inequalities is shaded region of the plane (the feasible region). Linear programming: the best (max or min) value of a profit/cost function always sits at a CORNER of that region.",
viz:["lp"],vizNote:"Feasible region with corners (0,0), (4,0), (3,2), (0,6). Test the objective function at each corner.",
formulas:[
{f:"Graph ax + by ≤ c",say:"One inequality",parts:["Draw the line ax + by = c. Solid line for ≤ or ≥, dashed for < or >","Test a point like (0, 0): if it makes the inequality true shade that side, otherwise the other side"]},
{f:"Feasible region = overlap of all shaded regions",say:"System of inequalities",parts:["Corner points (vertices) = where two boundary lines meet. Solve the two equations together","Bounded region = closed polygon. Unbounded region = goes on forever"]},
{f:"Objective function  P = ax + by",say:"What you maximize or minimize",parts:["x, y — the quantities you choose","a, b — profit (or cost) per unit","Evaluate P at every corner. The biggest = maximum, the smallest = minimum"]}
],
steps:["Define variables and write the objective function (profit/cost).","Write constraints as inequalities (include x ≥ 0, y ≥ 0).","Draw the lines, shade the feasible region.","Find all corners (solve two lines at a time).","Plug each corner into the objective function. Pick max or min.","Answer with a sentence: how many of each, and the profit."],
ex:[
{q:"Corners of: 4x + 3y ≤ 18, 2x + y ≤ 8, x ≥ 0, y ≥ 0.",s:["(0,0). x-axis: 2x + y = 8 → (4, 0) (check 4·4 = 16 ≤ 18 ✓). y-axis: 4x + 3y = 18 → (0, 6).","Intersection of the two lines: y = 8 − 2x → 4x + 24 − 6x = 18 → x = 3, y = 2."],a:"(0,0), (4,0), (3,2), (0,6)"},
{q:"Toy company: at least 20 truck cases, at least 30 doll cases, at most 80 cases total. Profit $200 per truck case, $180 per doll case. Best mix?",s:["T ≥ 20, D ≥ 30, T + D ≤ 80. Corners: (20, 30), (50, 30), (20, 60).","P = 200T + 180D: 4000 + 5400 = 9400;  10000 + 5400 = 15400;  4000 + 10800 = 14800."],a:"50 truck cases and 30 doll cases: $15,400"},
{q:"Maximize P = 140 − x + 3y with x, y ≥ 0, 2x + y ≤ 10, 2x + 4y ≤ 28.",s:["Corners: (0,0), (5,0), (0,7), and the intersection (2, 6) (from 3y = 18).","P: 140, 135, 161, 140 − 2 + 18 = 156."],a:"Max 161 at (0, 7); min 135 at (5, 0)"}
],
traps:["Include x ≥ 0 and y ≥ 0 when the quantities cannot be negative.","Solid vs dashed line: ≤ ≥ solid, < > dashed.","You must test EVERY corner. Do not guess which one is best.","Check each corner satisfies all constraints."],
hw:[
{n:"Homework #5",q:"Furniture: table needs 2 h carpentry + 1 h finishing; chair 3 h + ½ h. Max 108 h carpentry, 20 h finishing per day. Profit $35 per table, $20 per chair. How many of each?",s:["2T + 3C ≤ 108, T + ½C ≤ 20, T, C ≥ 0.","Corners: (0,0), (20,0), (0,36), intersection: T = 20 − ½C → 40 − C + 3C = 108 → C = 34, T = 3.","P = 35T + 20C: 0, 700, 720, 105 + 680 = 785."],a:"3 tables and 34 chairs: $785"},
{n:"Homework #6",q:"Housing: 100 lots. Colonial: $30,000 capital, $4,000 profit. Ranch: $40,000, $8,000 profit. Capital $3.6 million. Max profit? Vacant lots?",s:["C + R ≤ 100, 3C + 4R ≤ 360 (in tens of thousands), profit 4000C + 8000R.","Corners: (0,0), (100,0), (0,90), intersection C = 40, R = 60.","P: 0, 400,000, 720,000, 640,000."],a:"0 colonial, 90 ranch: $720,000; 10 lots vacant"},
{n:"Homework #3",q:"P = 140 − x + 3y with x, y ≥ 0, 2x + y ≤ 10, 2x + 4y ≤ 28.",s:["Corners (0,0), (5,0), (0,7), (2,6). P = 140, 135, 161, 156."],a:"Max 161, min 135"},
{n:"Homework #4",q:"Q = 70x + 82y with x, y ≥ 0, x ≤ 10, y ≤ 20, x + y ≥ 5, x + 2y ≤ 18.",s:["Corners: (5,0), (10,0), (10,4), (0,9), (0,5).","Q: 350, 700, 700 + 328 = 1028, 738, 410."],a:"Max 1028 at (10, 4); min 350 at (5, 0)"},
{n:"Worksheet #5",q:"Sheds: small uses 10 drywall + 15 studs, large 15 + 45. Have 60 drywall, 135 studs. Profit $390 small, $520 large.",s:["10S + 15L ≤ 60, 15S + 45L ≤ 135. Corners (0,0), (6,0), (0,3), (3,2).","P = 390S + 520L: 0, 2340, 1560, 2210."],a:"6 small sheds, 0 large: $2340"},
{n:"Worksheet #4",q:"Earrings (max 12) and necklaces (max 20), 8 beads per earring, 6 per necklace, 144 beads. Profit $21 and $15.",s:["E ≤ 12, N ≤ 20, 8E + 6N ≤ 144. Corners (0,0), (12,0), (12,8), (3,20), (0,20).","P: 0, 252, 372, 363, 300."],a:"12 earrings, 8 necklaces: $372"}
],
check:[{q:"Why test (0,0)?",a:"It is an easy point to tell which side of the line to shade (if it is not on the line)"},{q:"Where is the max or min of P on a bounded feasible region?",a:"At a corner (vertex)"},{q:"Corner where x + y = 4 and x − y = 2",a:"(3, 1)"}]
},

{id:"pf",g:"post",ic:"🧩",c:"#f59e0b",t:"Partial fractions",w:"Week 11 · topic 30",
idea:"Break one big fraction into a sum of simple ones (the reverse of adding fractions). You need the denominator factored and a matching template for each factor.",
viz:[],
formulas:[
{f:"{{P(x)|Q(x)}} with degree P < degree Q",say:"Requirement",parts:["If the top has degree ≥ the bottom, do long division first and decompose the remainder fraction"]},
{f:"Distinct linear factors: {{A|x − a}} + {{B|x − b}}",say:"Template 1",parts:["One fraction for each factor, with a constant on top"]},
{f:"Repeated factor: {{A|x − a}} + {{B|(x − a)²}}",say:"Template 2",parts:["For (x − a)^k you need k fractions, with powers 1, 2, …, k in the denominator"]},
{f:"Irreducible quadratic: {{Bx + C|x² + c}}",say:"Template 3",parts:["A quadratic that cannot be factored gets a LINEAR numerator Bx + C"]},
{f:"Cover-up shortcut (distinct linear factors)",say:"Fast way to find A and B",parts:["Multiply out: P = A(x − b) + B(x − a)","Plug in x = a to kill B and get A; plug in x = b to get B"]}
],
steps:["Factor the denominator completely.","Write the template (one fraction per factor).","Multiply both sides by the denominator to clear the fractions.","Find the constants: plug in the zeros of the factors, or compare coefficients of like powers.","Check by plugging in an easy x value (like 0)."],
ex:[
{q:"Decompose {{5|(x − 1)(x + 4)}}.",s:["{{A|x − 1}} + {{B|x + 4}}: 5 = A(x + 4) + B(x − 1).","x = 1: 5 = 5A → A = 1. x = −4: 5 = −5B → B = −1."],a:"{{1|x − 1}} − {{1|x + 4}}"},
{q:"Decompose {{x + 6|x(x + 3)}}.",s:["x + 6 = A(x + 3) + Bx. x = 0: 6 = 3A → A = 2. x = −3: 3 = −3B → B = −1."],a:"{{2|x}} − {{1|x + 3}}"},
{q:"Decompose {{2x + 3|(x + 1)²}}.",s:["{{A|x + 1}} + {{B|(x + 1)²}}: 2x + 3 = A(x + 1) + B.","x = −1: 1 = B. Compare x terms: A = 2."],a:"{{2|x + 1}} + {{1|(x + 1)²}}"},
{q:"Decompose {{1|x(x² + 1)}}.",s:["{{A|x}} + {{Bx + C|x² + 1}}: 1 = A(x² + 1) + (Bx + C)x.","x = 0: A = 1. x²: A + B = 0 → B = −1. x: C = 0."],a:"{{1|x}} − {{x|x² + 1}}"},
{q:"Write only the TEMPLATE for {{x² − 3x + 5|(x − 2)²(x + 4)}} (do not solve).",s:["Repeated (x − 2)^2 → two fractions. Distinct (x + 4) → one."],a:"{{A|x − 2}} + {{B|(x − 2)²}} + {{C|x + 4}}"}
],
traps:["Repeated factors need ALL powers (x − a) and (x − a)².","Irreducible quadratics need Bx + C on top, not just a constant.","If top degree ≥ bottom degree, divide first.","Factor completely before writing the template."],
hw:[
{n:"Homework #16",q:"{{x + 6|x(x + 3)}}",s:["A = 2, B = −1."],a:"{{2|x}} − {{1|x + 3}}"},
{n:"Homework #17",q:"{{12|x² − 9}}",s:["x² − 9 = (x − 3)(x + 3). 12 = A(x + 3) + B(x − 3).","x = 3: 12 = 6A → A = 2. x = −3: 12 = −6B → B = −2."],a:"{{2|x − 3}} − {{2|x + 3}}"},
{n:"Homework #18",q:"{{x − 12|x² − 4x}}",s:["Denominator x(x − 4). x − 12 = A(x − 4) + Bx.","x = 0: −12 = −4A → A = 3. x = 4: −8 = 4B → B = −2."],a:"{{3|x}} − {{2|x − 4}}"},
{n:"Homework #20",q:"{{2x + 1|x² + x − 2}}",s:["(x + 2)(x − 1). 2x + 1 = A(x + 2) + B(x − 1). x = 1: 3 = 3A → A = 1. x = −2: −3 = −3B → B = 1."],a:"{{1|x − 1}} + {{1|x + 2}}"},
{n:"Homework #21",q:"{{x + 14|x² − 2x − 8}}",s:["(x − 4)(x + 2). x = 4: 18 = 6A → A = 3. x = −2: 12 = −6B → B = −2."],a:"{{3|x − 4}} − {{2|x + 2}}"},
{n:"Homework #22",q:"{{8x − 3|2x² − x}}",s:["x(2x − 1). 8x − 3 = A(2x − 1) + Bx. x = 0: −3 = −A → A = 3. x = 1/2: 1 = B/2 → B = 2."],a:"{{3|x}} + {{2|2x − 1}}"},
{n:"Homework #25",q:"{{9x² − 9x + 6|2x³ − x² − 8x + 4}}",s:["Factor: x²(2x − 1) − 4(2x − 1) = (2x − 1)(x − 2)(x + 2).","9x² − 9x + 6 = A(x² − 4) + B(2x − 1)(x + 2) + C(2x − 1)(x − 2).","x = 2: 24 = 12B → B = 2. x = −2: 60 = 20C → C = 3. x = 1/2: 15/4 = −15A/4 → A = −1.","Check at x = 0: left 6/4 = 1.5. Right: 1 − 1 + 1.5 = 1.5 ✓."],a:"−{{1|2x − 1}} + {{2|x − 2}} + {{3|x + 2}}"}
],
check:[{q:"Template for {{1|(x − 1)(x + 2)(x + 3)}}",a:"A/(x−1) + B/(x+2) + C/(x+3)"},{q:"Template for {{x|(x + 1)(x² + 4)}}",a:"A/(x+1) + (Bx + C)/(x² + 4)"},{q:"First step if the top has degree 3 and the bottom degree 2?",a:"Long division"}]
},

{id:"arith",g:"post",ic:"🪜",c:"#22c55e",t:"Arithmetic sequences & series",w:"Week 11 · topic 31–32",
idea:"A sequence that goes up (or down) by the SAME number d each time. A series is the sum of the terms.",
viz:["arith"],vizNote:"3, 7, 11, 15, 19, 23: common difference d = 4.",
formulas:[
{f:"a_n = a_1 + (n − 1)d",say:"The n-th term",parts:["a_n — the n-th term","a_1 — the first term","n — the position","d — the common difference (a_2 − a_1)"]},
{f:"S_n = {{n|2}}(a_1 + a_n) = {{n|2}}[2a_1 + (n − 1)d]",say:"Sum of the first n terms",parts:["S_n — the sum of the first n terms","Use the first form when you know the last term, the second when you know d"]},
{f:"Recursive form: a_n = a_{n−1} + d",say:"Recursive rule",parts:["Each term is the previous one plus d. You need the first term to start."]}
],
steps:["Find a_1 and d (d = second − first).","Find the n-th term with the formula. To find n: solve a_n = value for n.","Sum: first decide whether you know a_n; use the matching formula.","Word problems: 'each row has 3 more seats' = arithmetic."],
ex:[
{q:"3, 7, 11, 15, … Find a_20 and S_20.",s:["a_1 = 3, d = 4. a_20 = 3 + 19·4 = 79.","S_20 = 20/2 (3 + 79) = 10 · 82 = 820."],a:"a_20 = 79, S_20 = 820"},
{q:"Which term of 5, 9, 13, … is 101?",s:["5 + (n − 1)4 = 101 → (n − 1)·4 = 96 → n − 1 = 24."],a:"n = 25"},
{q:"a_3 = 10 and a_7 = 22. Find a_1 and d.",s:["a_7 − a_3 = 4d = 12 → d = 3. a_1 = 10 − 2·3 = 4."],a:"a_1 = 4, d = 3"}
],
traps:["The n-th term uses (n − 1)d, not n·d.","Sum formula needs n/2 (not n).","d can be negative (decreasing sequence).","Count terms carefully in Σ: from k = 0 to 10 there are 11 terms."],
hw:[
{n:"Homework #65",q:"Theater seating: 15 seats in row 1, 18 in row 2, 21 in row 3, and so on. Capacity 870. How many rows?",s:["a_1 = 15, d = 3. S_n = n/2[30 + 3(n − 1)] = 870.","n(27 + 3n) = 1740 → 3n² + 27n − 1740 = 0 → n² + 9n − 580 = 0.","Discriminant 81 + 2320 = 2401 = 49². n = (−9 + 49)/2 = 20."],a:"20 rows"},
{n:"Homework #66",q:"Falling ball: 16 ft in the first second, 48 in the next, 80 in the next. (a) distance in 6 s (b) formula for n seconds.",s:["a_1 = 16, d = 32.","S_6 = 6/2 (2·16 + 5·32) = 3 · 192 = 576.","S_n = n/2 [32 + 32(n − 1)] = n/2 · 32n = 16n²."],a:"576 ft;  16n²"},
{n:"Homework #53",q:"Σ from k = 0 to 10 of (3 + 0.25k)",s:["11 terms. First 3, last 5.5.","Sum = 11/2 (3 + 5.5) = 11/2 · 8.5 = 46.75."],a:"46.75"},
{n:"Homework #54",q:"Σ from n = 0 to 20 of (1 − 2n)",s:["21 terms. First 1, last 1 − 40 = −39.","Sum = 21/2 (1 − 39) = 21/2 · (−38) = −399."],a:"−399"}
],
check:[{q:"d for 10, 7, 4, 1, …",a:"−3"},{q:"a_10 for a_1 = 2, d = 5",a:"47"},{q:"Sum of 1 + 2 + … + 100",a:"100/2 (1 + 100) = 5050"}]
},

{id:"geom",g:"post",ic:"🧬",c:"#22c55e",t:"Geometric sequences & series",w:"Week 11 · topic 33–34",
idea:"A sequence that is MULTIPLIED by the same ratio r each time. Think compound interest, bouncing balls, doubling bacteria.",
viz:["geo"],vizNote:"2, 4, 8, 16, 32, 64: ratio r = 2.",
formulas:[
{f:"a_n = a_1 · r^{n−1}",say:"The n-th term",parts:["a_1 — first term","r — common ratio (a_2 ÷ a_1)","n − 1 — the power is one less than the position"]},
{f:"S_n = a_1 {{1 − r^n|1 − r}}   (r ≠ 1)",say:"Sum of the first n terms",parts:["S_n — sum of n terms","If r = 1 the sum is just n · a_1"]},
{f:"S_∞ = {{a_1|1 − r}}   only if |r| < 1",say:"Infinite geometric series",parts:["The sum converges (settles on a number) only when −1 < r < 1","If |r| ≥ 1 the infinite sum does not exist"]}
],
steps:["r = second term ÷ first term. Check with the next pair.","Use a_n = a_1 r^{n−1} for a single term.","For a sum, use S_n. For an endless sum check |r| < 1 first, then S_∞."],
ex:[
{q:"3, 6, 12, 24, … Find a_8 and S_8.",s:["r = 2. a_8 = 3 · 2^7 = 384.","S_8 = 3(1 − 2^8)/(1 − 2) = 3 · 255 = 765."],a:"a_8 = 384, S_8 = 765"},
{q:"Sum of 8 + 4 + 2 + 1 + … forever.",s:["r = 1/2, |r| < 1. S_∞ = 8/(1 − 1/2) = 16."],a:"16"},
{q:"Bacteria: 5000 at start, grows 8% every hour. Formula after n hours and amount after 5 hours.",s:["Ratio 1.08. N(n) = 5000(1.08)^n.","After 5 hours: 5000(1.08)^5 ≈ 7347."],a:"N = 5000(1.08)^n;  ≈ 7347"}
],
traps:["Do NOT use S_∞ if |r| ≥ 1.","a_n uses r^{n−1}, not r^n.","Geometric: multiply. Arithmetic: add. Check which one!","Negative r makes the terms alternate in sign."],
hw:[
{n:"Homework #75 (coolant)",q:"Radiator 5 gal of water. Each time, 1 gal is removed and replaced with antifreeze. Water left after 3 times? 5 times? n times?",s:["Each cycle keeps 4/5 of the water. Water after n: 5(4/5)^n.","n = 3: 5 · 64/125 = 64/25 = 2.56 gal. n = 5: 5 · 1024/3125 = 1.6384 gal."],a:"2.56 gal, 1.6384 gal, 5(4/5)^n"},
{n:"Homework #80",q:"Drug: total after n doses = Σ 50(1/2)^{k−1}. (a) n = 10 (b) infinite.",s:["a_1 = 50, r = 1/2. S_10 = 50(1 − (1/2)^{10})/(1/2) = 100(1 − 1/1024) ≈ 99.9 mg.","S_∞ = 50/(1 − 1/2) = 100 mg."],a:"≈ 99.9 mg;  100 mg"},
{n:"Homework #49",q:"Σ from k = 0 to 10 of 3(1/2)^k",s:["11 terms, a_1 = 3, r = 1/2.","S = 3(1 − (1/2)^{11})/(1/2) = 6(1 − 1/2048) = 6 − 3/1024."],a:"6 − 3/1024 ≈ 5.997"},
{n:"Homework #50",q:"Σ from j = 0 to 5 of 7(3/2)^j",s:["6 terms, a_1 = 7, r = 3/2.","S = 7((3/2)^6 − 1)/(3/2 − 1) = 14(729/64 − 1) = 14 · 665/64 = 4655/32."],a:"4655/32 ≈ 145.5"},
{n:"Homework #74",q:"Bacteria 5000, +8% each hour. How many after 5 hours? Formula for n hours.",s:["N = 5000(1.08)^n. After 5 h ≈ 7347."],a:"≈ 7347;  5000(1.08)^n"}
],
check:[{q:"r for 5, 15, 45, …",a:"3"},{q:"S_∞ of 1 + 1/3 + 1/9 + …",a:"1/(1 − 1/3) = 3/2"},{q:"Does 2 + 4 + 8 + … have an infinite sum?",a:"No (r = 2, |r| ≥ 1)"}]
},

{id:"sigma",g:"post",ic:"∑",c:"#22c55e",t:"Sigma notation",w:"Week 12 · topic 35",
idea:"The big Greek letter Σ means 'add them all up'. The numbers above and below tell you where to start and stop, and the formula tells you what to add.",
viz:[],
formulas:[
{f:"∑_{i=m}^{n} a_i = a_m + a_{m+1} + … + a_n",say:"Sigma notation",parts:["∑ — 'the sum of'","i — the index (counter). It is replaced by m, m + 1, … n","m — the starting value (bottom)","n — the ending value (top)","a_i — the term formula that you evaluate for each i"]},
{f:"∑_{i=1}^{n} c = nc",say:"Sum of a constant",parts:["If the term does not contain the index you just count the terms and multiply","Number of terms from m to n = n − m + 1"]},
{f:"∑(a_i + b_i) = ∑a_i + ∑b_i      ∑c·a_i = c ∑a_i",say:"Properties",parts:["The sum splits over addition and constants can be pulled out"]},
{f:"∑_{k=1}^{n} k = {{n(n+1)|2}}    ∑_{k=1}^{n} k² = {{n(n+1)(2n+1)|6}}",say:"Useful sums",parts:["Sum of the first n counting numbers and of squares"]}
],
steps:["Write out the first few terms by plugging in the index.","Count the terms: n − m + 1.","Recognize an arithmetic or geometric pattern and use its sum formula.","Writing a sum in sigma notation: find the pattern of the term, then the start and the end."],
ex:[
{q:"Evaluate Σ_{k=1}^{4} k²",s:["1 + 4 + 9 + 16."],a:"30"},
{q:"Evaluate Σ_{i=1}^{8} [1 + (−1)^i]",s:["i odd: 1 − 1 = 0. i even: 1 + 1 = 2.","Four even values of i (2, 4, 6, 8) → 4 · 2 = 8."],a:"8"},
{q:"Evaluate Σ_{i=4}^{12} 10",s:["Terms from 4 to 12: 12 − 4 + 1 = 9 terms, each 10."],a:"90"},
{q:"Write 1 + x + x² + … + x^{100} in sigma notation.",s:["Pattern x^k with k from 0 to 100."],a:"Σ_{k=0}^{100} x^k"},
{q:"Evaluate Σ_{i=1}^{3} i·2^i",s:["1·2 + 2·4 + 3·8 = 2 + 8 + 24."],a:"34"}
],
traps:["Count terms as n − m + 1, not n − m.","If the start is not 1, do not assume it is.","For alternating signs use (−1)^k or (−1)^{k+1}. Check which one gives +1 for the first term.","The index letter does not matter: Σ k and Σ i are the same."],
hw:[
{n:"Homework #41–43",q:"Σ_{k=1}^{4} k, and Σ_{k=1}^{3} 1/k",s:["1 + 2 + 3 + 4 = 10.","1 + 1/2 + 1/3 = 11/6."],a:"10;  11/6"},
{n:"Homework #44",q:"Σ_{j=1}^{100} (−1)^j",s:["−1 + 1 − 1 + 1 … 100 terms. 50 pairs of (−1 + 1)."],a:"0"},
{n:"Homework #47",q:"Σ_{k=1}^{5} 2^{k−1}",s:["1 + 2 + 4 + 8 + 16 = 31 (geometric: (2^5 − 1)/(2 − 1))."],a:"31"},
{n:"Homework #66",q:"Write in sigma notation: √1/1² + √2/2² + √3/3² + … + √n/n²",s:["Term pattern √k / k², k from 1 to n."],a:"Σ_{k=1}^{n} {{√{k}|k²}}"},
{n:"Homework #68",q:"Write 1 − 2x + 3x² − 4x³ + 5x⁴ − … − 100x^{99} in sigma notation.",s:["Coefficient k, power k − 1, alternating sign starting +: (−1)^{k+1}.","k from 1 to 100."],a:"Σ_{k=1}^{100} (−1)^{k+1} k x^{k−1}"}
],
check:[{q:"Σ_{k=1}^{5} k",a:"15"},{q:"Σ_{i=2}^{5} 3",a:"4 terms × 3 = 12"},{q:"Σ_{k=1}^{3} (2k + 1)",a:"3 + 5 + 7 = 15"}]
},

{id:"sets",g:"post",ic:"⭕",c:"#06b6d4",t:"Sets",w:"Week 12 · topic 36",
idea:"A set is a collection of distinct things. Know the notation and the four operations: union, intersection, difference, complement. Venn diagrams make them visible.",
viz:["venn"],
formulas:[
{f:"Set notation",say:"Words and symbols",parts:["{1, 2, 3} — curly brackets list the members (elements)","x ∈ A — x is in A.   x ∉ A — x is not in A","∅ — the empty set. U — the universal set (everything we are talking about)","A ⊆ B — A is a subset of B (every element of A is in B)","A set with n elements has 2^n subsets"]},
{f:"A ∪ B   A ∩ B",say:"Union and intersection",parts:["A ∪ B — everything in A or B or both","A ∩ B — only what is in BOTH","Disjoint sets — A ∩ B = ∅"]},
{f:"A − B   A′ (complement)",say:"Difference and complement",parts:["A − B — in A but not in B","A′ — in U but not in A (everything outside A)"]},
{f:"n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",say:"Counting with two sets",parts:["n(A) — the number of elements in A","Subtract the overlap because it was counted twice"]}
],
steps:["Write each set out as a list.","Union: combine all, write repeated elements once. Intersection: keep the common ones.","Draw a Venn diagram: fill the overlap FIRST, then the 'only' parts."],
ex:[
{q:"A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, U = {1, …, 8}. Find A ∪ B, A ∩ B, A − B, A′.",s:["A ∪ B = {1, 2, 3, 4, 5, 6}.","A ∩ B = {3, 4}.","A − B = {1, 2}.","A′ = {5, 6, 7, 8}."],a:"{1,…,6}, {3,4}, {1,2}, {5,6,7,8}"},
{q:"In a class of 40, 25 like tea, 20 like coffee, 8 like both. How many like neither?",s:["Tea or coffee = 25 + 20 − 8 = 37.","Neither = 40 − 37 = 3."],a:"3"},
{q:"How many subsets does {a, b, c, d} have?",s:["2^4 = 16."],a:"16"}
],
traps:["Fill the overlap first in a Venn diagram, then the rest.","Write repeated elements once.","Complement is always relative to the universal set U.","∅ is a subset of every set."],
hw:[],
check:[{q:"{1,2,3} ∩ {3,4}",a:"{3}"},{q:"n(A) = 10, n(B) = 12, n(A ∩ B) = 4. n(A ∪ B)?",a:"18"},{q:"Number of subsets of a 5-element set",a:"32"}]
},

{id:"count",g:"post",ic:"🎲",c:"#06b6d4",t:"Counting: principles, permutations, combinations",w:"Week 12 · topic 37–38",
idea:"How many ways? Multiply when you make one choice AFTER another (AND). Add when it is one choice OR the other. Order matters → permutation. Order does not matter → combination.",
viz:[],
formulas:[
{f:"Multiplication principle: m × n ways",say:"AND",parts:["If one task can be done in m ways and then another in n ways, together m · n ways","Example — 3 shirts, 4 pants → 12 outfits"]},
{f:"Addition principle: m + n ways",say:"OR",parts:["If tasks cannot happen at the same time: m + n ways","Example — go by bus (3 routes) OR train (2 routes) → 5 ways"]},
{f:"n! = n(n − 1)(n − 2) … 2 · 1,   0! = 1",say:"Factorial",parts:["n! — the number of ways to arrange n different objects in a row","5! = 120"]},
{f:"P(n, r) = {{n!|(n − r)!}}",say:"Permutations (order matters)",parts:["n — how many things you choose from","r — how many you pick and arrange","Example — president, VP, treasurer from 8 people: P(8, 3) = 8·7·6 = 336"]},
{f:"C(n, r) = {{n!|r!(n − r)!}}",say:"Combinations (order does not matter)",parts:["Same n and r, but divide by r! to ignore order","Example — committee of 3 from 8: C(8, 3) = 56","C(n, r) = C(n, n − r),  handshakes among n people = C(n, 2)"]},
{f:"Arrangements with repeats: {{n!|a! b! …}}",say:"Repeated letters",parts:["Divide by the factorial of each repeated count","Example — LEVEL: 5!/(2!·2!) = 30"]}
],
steps:["Ask: is order important? (a line, a ranking, a code → permutation. A group, a committee, a hand of cards → combination).","Ask: AND (multiply) or OR (add)?","'At least one' problems: total − (none).","Use the formulas, cancel before multiplying (no calculator!)."],
ex:[
{q:"How many 3-letter codes from A–E if letters cannot repeat?",s:["5 · 4 · 3 = 60 (this is P(5, 3))."],a:"60"},
{q:"President, VP and treasurer from 8 people. Then a committee of 3 from 8.",s:["Order matters: P(8, 3) = 8·7·6 = 336.","Order does not matter: C(8, 3) = 336/6 = 56."],a:"336 and 56"},
{q:"10 people at a party shake hands once each. How many handshakes?",s:["C(10, 2) = 10·9/2 = 45."],a:"45"},
{q:"6 men and 4 women. Committee of 3 with at least one woman.",s:["Total C(10, 3) = 120. No women: C(6, 3) = 20.","120 − 20 = 100."],a:"100"},
{q:"Arrangements of the letters of LEVEL.",s:["5! = 120, divide by 2! (two L) and 2! (two E): 120/4 = 30."],a:"30"}
],
traps:["Order matters? Check it before choosing P or C.","'At least one' = total − none (much shorter).","Divide by factorials for repeated letters.","Do not compute huge factorials: cancel first (C(10,3) = 10·9·8/3·2·1)."],
hw:[],
check:[{q:"C(6, 2)",a:"15"},{q:"P(4, 2)",a:"12"},{q:"0!",a:"1"},{q:"How many ways to arrange 4 books on a shelf?",a:"4! = 24"},{q:"A test has 5 true/false questions. How many answer patterns?",a:"2^5 = 32"}]
}
);
