/* Step-by-step explanations shown after Submit. X(question id, "step // step", [why each option is wrong, in option order; "" = the right one]).
   Ids are the same as in the saved answers: e:final:question, c:topic:index, p:bank id. */
window.DET={};
(()=>{const X=(id,s,n)=>{window.DET[id]={s:s.split(" // "),n}};

/* ---------- finals, multiple choice ---------- */
X("e:0:0","Two things can break this function: a negative number under the root and a zero in the bottom. // Root: x − 2 ≥ 0, so x ≥ 2. The 2 itself is allowed, √0 = 0. // Bottom: x − 5 ≠ 0, so x ≠ 5. // Both together: start at 2 (closed bracket) and jump over 5: [2, 5) ∪ (5, ∞).",["","You left out x = 2, but √0 = 0 is fine. And you did not remove x = 5.","You forgot the bottom: at x = 5 you divide by zero.","You forgot the root: for x < 2 it is negative."]);
X("e:0:1","Vertex form: y = a(x − h)^2 + k has the vertex (h, k). // Compare: x − 3 gives h = 3, and + 1 gives k = 1. // Check: the square is smallest when x = 3, and then y = 2 · 0 + 1 = 1.",["","The sign inside is opposite: x − 3 means h = +3.","The number outside keeps its sign: + 1 means k = +1.","2 is the stretch a. It is not a coordinate."]);
X("e:0:2","Solve for y: −2y = −3x + 12, so y = {{3|2}}x − 6. The slope is 3/2. // Perpendicular slopes multiply to −1: m · {{3|2}} = −1. // m = −{{2|3}}: flip the fraction and change the sign.",["This is the slope of the line itself, so of a parallel line.","You changed the sign but did not flip.","You flipped but did not change the sign.",""]);
X("e:0:3","Powers of i repeat every 4: i, −1, −i, 1. // Divide the power by 4 and keep the remainder: 43 = 4 · 10 + 3. // So i^{43} = i^3 = i^2 · i = −i.",["i is for remainder 1. Here the remainder is 3.","","1 is for remainder 0, for example i^{44}.","−1 is for remainder 2, for example i^{42}."]);
X("e:0:4","log_2 8 asks: 2 to which power is 8? 2^3 = 8, so it is 3. // log_3 9 asks: 3 to which power is 9? 3^2 = 9, so it is 2. // 3 + 2 = 5. // The bases are different, so you cannot join them into one log. Work out each one.",["Check both: log_2 8 = 3 and log_3 9 = 2.","","6 is 3 · 2. The logs are added.","17 is 8 + 9. You added the numbers inside the logs."]);
X("e:0:5","Remainder theorem: the remainder of f(x) ÷ (x − c) is f(c). Here c = 2. // f(2) = 2^3 − 2 · 2 + 5. // = 8 − 4 + 5 = 9.",["Put in 2, not 0. f(0) = 5.","Work it out again: 8 − 4 + 5.","","Check the middle term: −2 · 2 = −4."]);
X("e:0:6","In degrees: 5π/6 = 5 · 30° = 150°. That is quadrant II. // Reference angle: 180° − 150° = 30°, and cos 30° = {{√3|2}}. // In quadrant II x is negative, so cos is negative: −{{√3|2}}.",["Right size, wrong sign. In quadrant II cos is negative.","","−1/2 is cos 120°. The reference angle here is 30°, not 60°.","1/2 is sin 150°. You took y instead of x."]);
X("e:0:7","Put k = 1, 2, 3, 4 into 2k: 2, 4, 6, 8. // Add: 2 + 4 + 6 + 8 = 20. // Or take the 2 out: 2 · (1 + 2 + 3 + 4) = 2 · 10 = 20.",["10 is only 1 + 2 + 3 + 4. The 2 is missing.","Write all four terms: 2, 4, 6, 8.","","The last term is 2 · 4 = 8. Nothing more is added."]);
X("e:0:8","C(6, 2) = {{6!|2! · 4!}}. The 4! cancels. // = {{6 · 5|2 · 1}} = {{30|2}} = 15. // You divide by 2! because the order does not matter: AB and BA are the same pair.",["12 is 6 · 2. That is not the rule for choosing.","","30 is P(6, 2), where order matters. Divide by 2!.","36 is 6 · 6. That lets you take the same thing twice."]);
X("e:1:0","A log needs a positive number inside: x^2 − 9 > 0. // (x − 3)(x + 3) > 0. The zeros are 3 and −3. // Test x = 0: −9, not positive. So the middle part does not work, the outside parts do. // x < −3 or x > 3. The ends are out because ln 0 does not exist.",["In the middle the inside is negative: x = 0 gives ln(−9).","","The middle is negative, and at ±3 you get ln 0.","Try x = 0: ln(−9) does not exist."]);
X("e:1:1","2^x is always positive. It gets close to 0 but never reaches it: 2^x > 0. // Subtract 3 on both sides: 2^x − 3 > −3. // It grows without end, so the range is (−3, ∞).",["That is the range of 2^x before the shift down by 3.","","− 3 moves the graph down, not up.","The graph lies above its asymptote y = −3, not below."]);
X("e:1:2","Compare the highest powers: top x^2, bottom x^2. The same degree. // Same degree: divide the leading coefficients, 6/2 = 3. // The asymptote is y = 3. For very big x, + 1 and − x do not matter.",["y = 0 is only for a bottom with the bigger degree.","You forgot to divide by the 2 in the bottom.","","There is none only when the top has the bigger degree."]);
X("e:1:3","|A| < 5 means that A is between −5 and 5. // −5 < 2x − 1 < 5. // Add 1 everywhere: −4 < 2x < 6. // Divide by 2: −2 < x < 3, that is (−2, 3).",["","The signs are swapped. Check x = −2.5: |−6| = 6, not less than 5.","That is the answer for > 5. Less than means between.","The right end is 6/2 = 3."]);
X("e:1:4","sin is odd: sin(−t) = −sin t. // sin(π/6) = sin 30° = 1/2. // So sin(−π/6) = −1/2. On the circle: −30° is quadrant IV, where y is negative.",["The minus comes out: sin is odd. Only cos drops the minus.","","√3/2 is sin 60°.","The sign is right, but sin 30° = 1/2, not √3/2."]);
X("e:1:5","For every element there are 2 choices: in the subset or not. // 4 elements: 2 · 2 · 2 · 2 = 2^4 = 16. // The empty set and the full set are counted too.",["8 is 2 · 4. The rule is 2^4.","12 is not a power of 2, so it cannot be right.","","24 is 4!. That counts orders, not subsets."]);
X("e:1:6","P(5, 2): put 2 of 5 things in order. // First place: 5 options. Second place: 4 options are left. // 5 · 4 = 20.",["10 is C(5, 2). In P the order matters, so do not divide by 2.","","25 is 5 · 5. After the first pick only 4 are left.","120 is 5!. Only 2 places are filled."]);
X("e:1:7","Every term is the one before times 1/3: r = 1/3. |r| < 1, so the sum exists. // S = {{a_1|1 − r}} = {{9|1 − 1/3}} = {{9|2/3}}. // Dividing by 2/3 is multiplying by 3/2: 9 · {{3|2}} = {{27|2}}.",["12 is only 9 + 3. The other terms add 1.5 more.","","Divide by 2/3, not by 1/2.","It exists when |r| < 1. Here r = 1/3."]);
X("e:1:8","These are conjugates: (a + b)(a − b) = a^2 − b^2. // 3^2 − (2i)^2 = 9 − 4i^2. // i^2 = −1, so −4i^2 = +4. // 9 + 4 = 13.",["i^2 = −1 changes the minus to a plus: 9 + 4.","(2i)^2 = 4i^2, and i^2 = −1. No i is left.","","No i is left: the middle terms cancel and i^2 = −1."]);
X("e:2:0","Put −2 in brackets everywhere: (−2)^2 − 3(−2). // (−2)^2 = 4. // −3 · (−2) = +6. // 4 + 6 = 10.",["4 − 6 = −2: but minus times minus is plus.","Two different parts: 4 and +6.","","(−2)^2 is +4, not −4."]);
X("e:2:1","Write y = 3x − 6 and swap x and y: x = 3y − 6. // Add 6: x + 6 = 3y. // Divide by 3: y = {{x + 6|3}}. // Check: f(4) = 6, and (6 + 6)/3 = 4 ✓.",["− 6 is undone with + 6.","","That is 1/f(x). An inverse is not one over f.","The 3 also has to be undone: divide by 3."]);
X("e:2:2","Slope = change in y over change in x. // m = {{8 − 2|3 − 1}} = {{6|2}} = 3.",["2 is only the change in x.","","6 is only the change in y.","You divided x by y. It is y over x."]);
X("e:2:3","Δ = b^2 − 4ac with a = 1, b = −6, c = 9. // Δ = (−6)^2 − 4 · 1 · 9 = 36 − 36 = 0. // Δ = 0 means one repeated root. Indeed x^2 − 6x + 9 = (x − 3)^2.",["","Work it out again: 36 − 4 · 9.","(−6)^2 is +36, not −36.","36 is only b^2. Subtract 4ac."]);
X("e:2:4","The factor (x − 1) has the power 2: multiplicity 2. // Even power: (x − 1)^2 is never negative, so f does not change its sign at x = 1. // The graph touches the axis there and turns back. At x = −2 (power 1) it crosses.",["It crosses only when the power is odd.","","Polynomials have no asymptotes.","Polynomials have no holes. A hole needs a factor that cancels in a fraction."]);
X("e:2:5","log_3 (1/27) asks: 3 to which power is 1/27? // 27 = 3^3, so 1/27 = 3^{−3}. // The answer is −3. The log of a number between 0 and 1 is negative (base > 1).",["3^3 is 27. For 1/27 the power is negative.","","3^{1/3} is a cube root of 3.","A minus in the power means one over, not a root."]);
X("e:2:6","300° is in quadrant IV. // Reference angle: 360° − 300° = 60°, and cos 60° = 1/2. // In quadrant IV x is positive, so cos 300° = +1/2.",["In quadrant IV cos is positive.","","√3/2 is cos 30°. The reference angle is 60°.","−√3/2 is sin 300°. You took y instead of x."]);
X("e:2:7","sin(180° − x) = sin x: the same height on the circle. // sin(−x) = −sin x, because sin is odd. // sin x + (−sin x) = 0.",["","sin(−x) is −sin x, so they cancel.","sin(180° − x) is +sin x.","The second part is not 0. It is −sin x."]);
X("e:2:8","4 letters: 4! = 24 orders. // The two O's look the same. Swapping them changes nothing, so every word was counted 2! = 2 times. // 24 / 2 = 12.",["24 treats the two O's as different.","","Divide only by 2!: 24/2.","Use 4!/2! = 24/2."]);
X("e:3:0","The root needs x − 4 ≥ 0. // The root is in the bottom, so it also cannot be 0: x − 4 ≠ 0. // Together x − 4 > 0, so x > 4: (4, ∞).",["At x = 4 you divide by √0 = 0.","","For x < 4 the root is of a negative number.","For x < 4 the root does not exist either."]);
X("e:3:1","(a − b)^2 = a^2 − 2ab + b^2 with a = x and b = 5. // Middle term: −2 · x · 5 = −10x. // Last term: (−5)^2 = +25. // x^2 − 10x + 25.",["The middle term is missing. (x − 5)^2 means (x − 5)(x − 5).","","The middle term is negative: −5x − 5x.","The middle term comes twice: −5x − 5x = −10x."]);
X("e:3:2","a = −1, so the parabola opens down and the vertex is the maximum. // x = −{{b|2a}} = −{{4|−2}} = 2. // y = −(2)^2 + 4 · 2 + 1 = −4 + 8 + 1 = 5. // The maximum VALUE is the y: 5.",["1 is the y-intercept, at x = 0.","You lost the + 1: −4 + 8 + 1.","","The vertex is above the axis: −4 + 8 + 1 = +5."]);
X("e:3:3","Powers of i repeat every 4. // 2000 is divisible by 4, so 2002 leaves the remainder 2. // i^{2002} = i^2 = −1.",["1 is for remainder 0, for example i^{2000}.","","i is for remainder 1.","−i is for remainder 3."]);
X("e:3:4","ln needs a positive number inside: x − 2 > 0, so x > 2. // At the border x = 2 the inside goes to 0 and ln goes down to −∞. // The vertical asymptote is x = 2: the graph of ln x moved right by 2.",["x = 0 is for ln x without the shift.","","A vertical asymptote has the form x = a number.","x − 2 moves the graph right, not left."]);
X("e:3:5","Write 32 with base 2: 2, 4, 8, 16, 32. That is 2^5. // 2^x = 2^5. // The same base, so the powers are equal: x = 5.",["2^4 = 16.","","16 is 32/2. The x is a power, not a factor.","2^6 = 64."]);
X("e:3:6","225° = 180° + 45°: quadrant III, reference angle 45°. // tan 45° = 1. // In quadrant III sin and cos are both negative, so tan = minus over minus = plus. // tan 225° = 1.",["In quadrant III tan is positive.","","√3 is tan 60°. The reference angle is 45°.","√3/3 is tan 30°."]);
X("e:3:7","Put i = 1 to 5 into 2^{i − 1}: 1, 2, 4, 8, 16. // The first power is 2^0 = 1. // The sum is 31. // Check with the formula: {{2^5 − 1|2 − 1}} = 31.",["16 is only the last term.","","The sum is 2^5 − 1, not 2^5.","15 stops one term early. There are 5 terms."]);
X("e:3:8","n(A ∪ B) = n(A) + n(B) − n(A ∩ B). // 15 + 12 = 27, but the 5 in both sets were counted twice. // 27 − 5 = 22.",["27 counts the 5 in both sets twice.","","Subtract the 5, do not add it.","Subtract the 5 only once."]);

/* ---------- finals, written ---------- */
X("e:0:9","a = 1, b = −4, c = 5. // Δ = b^2 − 4ac = 16 − 20 = −4. It is negative, so the roots are complex. // √{−4} = √4 · √{−1} = 2i. // x = {{4 ± 2i|2}}. Divide BOTH parts by 2: x = 2 ± i. // Trap: writing no solution. In complex numbers there are two.");
X("e:0:10","Get e^x alone first: divide by 3, e^x = 4. // Take ln of both sides: ln e^x = ln 4. // ln and e undo each other: x = ln 4. // Trap: ln(3e^x) is not 3x. That is why you divide first.");
X("e:0:11","Same base and a plus: log_2 x + log_2(x − 2) = log_2[x(x − 2)]. // log_2[…] = 3 means x(x − 2) = 2^3 = 8. // x^2 − 2x − 8 = 0, so (x − 4)(x + 2) = 0: x = 4 or x = −2. // Check in the ORIGINAL equation: x = −2 gives log_2(−2), not allowed. // x = 4 works: log_2 4 + log_2 2 = 2 + 1 = 3 ✓.");
X("e:0:12","Write y = {{x + 1|x − 2}} and swap: x = {{y + 1|y − 2}}. // Multiply by the bottom: x(y − 2) = y + 1, so xy − 2x = y + 1. // All y on one side: xy − y = 2x + 1. // Take y out: y(x − 1) = 2x + 1. // Divide: y = {{2x + 1|x − 1}}. // Check: f(3) = 4, and f⁻¹(4) = 9/3 = 3 ✓.");
X("e:0:13","Set up: {{A|x + 1}} + {{B|x + 2}}. Multiply by the whole bottom: 3x + 5 = A(x + 2) + B(x + 1). // Put x = −1, so B disappears: 2 = A · 1, A = 2. // Put x = −2, so A disappears: −1 = B · (−1), B = 1. // Answer: {{2|x + 1}} + {{1|x + 2}}. // Check with x = 0: 5/2 = 2 + 1/2 ✓.");
X("e:0:14","The second equation gives y easily: y = 4x − 10. // Put it into the first: 2x + 3(4x − 10) = 12. // 2x + 12x − 30 = 12, so 14x = 42 and x = 3. // y = 4 · 3 − 10 = 2. // Check: 2 · 3 + 3 · 2 = 12 ✓ and 4 · 3 − 2 = 10 ✓.");
X("e:0:15","From a_3 to a_7 there are 4 steps: 4d = 22 − 10 = 12, so d = 3. // Go back 2 steps to the start: a_1 = 10 − 2 · 3 = 4. // S_{10} = {{10|2}}[2a_1 + 9d]. // = 5 · (8 + 27) = 5 · 35 = 175. // Trap: there are 9 steps in 10 terms, not 10.");
X("e:0:16","From sin²x + cos²x = 1 you get 1 − cos²x = sin²x. // So the fraction is {{sin²x|sin x cos x}}. // One sin x cancels: {{sin x|cos x}}. // That is tan x.");
X("e:0:17","From words to maths: x = cakes, y = pies. At most 10 items: x + y ≤ 10. Oven hours: 2x + y ≤ 16. No negative numbers: x ≥ 0, y ≥ 0. Profit: P = 5x + 4y. // The best value is always at a corner, so find all corners. // On the axes: (0, 0), (8, 0) from 2x + y = 16, and (0, 10) from x + y = 10. // Where the lines meet: subtract x + y = 10 from 2x + y = 16, x = 6 and y = 4. // P = 5x + 4y: (0, 0) → 0, (8, 0) → 40, (0, 10) → 40, (6, 4) → 30 + 16 = 46. // The biggest is 46: 6 cakes, 4 pies, $46. // For full points write the table of corners and a sentence with units.");
X("e:0:18","Continuous means A = Pe^{rt} with P = 2000 and r = 0.04. // 2000e^{0.04t} = 6000. Divide by 2000: e^{0.04t} = 3. // Take ln: 0.04t = ln 3. // t = {{ln 3|0.04}} = 25 ln 3 years (about 27.5). // Trap: 4% is 0.04, not 0.4 and not 4.");
X("e:0:19","The first fall is 10 m, only down. // Then every bounce goes up AND down. The heights are 6, 3.6, 2.16, … with r = 0.6. // Sum of the heights: {{6|1 − 0.6}} = {{6|0.4}} = 15. // Up and down: 2 · 15 = 30. // Total: 10 + 30 = 40 m. // Trap: doubling the first 10 too. It was only one way.");
X("e:1:9","Four terms: group them in pairs. // x^2(x − 3) − 4(x − 3). // Take x − 3 out: (x − 3)(x^2 − 4). // x^2 − 4 = (x − 2)(x + 2). // Every factor can be zero: x = 3, x = 2, x = −2.");
X("e:1:10","Divide by x − 2, so c = 2. Coefficients: 2, −3, 1, −5. // Bring down 2. 2 · 2 = 4, and −3 + 4 = 1. // 1 · 2 = 2, and 1 + 2 = 3. // 3 · 2 = 6, and −5 + 6 = 1. This is the remainder. // Quotient: one degree less, 2x^2 + x + 3. Remainder 1. // Check: f(2) = 16 − 12 + 2 − 5 = 1 ✓.");
X("e:1:11","e^{2x} = (e^x)^2. Let u = e^x: u^2 − 7u + 12 = 0. // (u − 3)(u − 4) = 0, so u = 3 or u = 4. // Go back to x: e^x = 3 gives x = ln 3, e^x = 4 gives x = ln 4. // Both are fine because 3 and 4 are positive. Trap: stopping at u.");
X("e:1:12","log without a base is base 10. Join: log[(x + 2)(x − 1)] = 1. // (x + 2)(x − 1) = 10^1 = 10. // x^2 + x − 2 = 10, so x^2 + x − 12 = 0. // (x + 4)(x − 3) = 0: x = −4 or x = 3. // x = −4 gives log(−2), not allowed. x = 3: log 5 + log 2 = log 10 = 1 ✓.");
X("e:1:13","Reflect in the x-axis: minus in front, y = −x^2. // Left 2: x becomes x + 2, y = −(x + 2)^2. Inside it works the opposite way. // Up 5: y = −(x + 2)^2 + 5. // The vertex is (−2, 5) and it opens down, so 5 is the biggest value. // Range: (−∞, 5].");
X("e:1:14","Forget the minus first: cos t = √2/2 has the reference angle π/4. // cos is negative in quadrants II and III. // Quadrant II: π − π/4 = 3π/4. // Quadrant III: π + π/4 = 5π/4. // Both are between 0 and 2π. Trap: giving only one answer.");
X("e:1:15","Equation 1 minus equation 2: 2y = 2, so y = 1. // Put y = 1 into the first: x + z = 3. // Put y = 1 into the third: 2x − z = 0, so z = 2x. // x + 2x = 3, so x = 1 and z = 2. // Check: 1 + 1 + 2 = 4 ✓, 1 − 1 + 2 = 2 ✓, 2 + 1 − 2 = 1 ✓.");
X("e:1:16","Split the sum: 3 · Σk − Σ1. // Σk from 1 to 10 = {{10 · 11|2}} = 55. // Σ1 has ten terms: 10. // 3 · 55 − 10 = 165 − 10 = 155. // Trap: subtracting 1 instead of 10. The −1 is in every term.");
X("e:1:17","From words to maths: x = acres of corn, y = acres of wheat. Land: x + y ≤ 60. Seed: x ≤ 40 and y ≤ 30. No negative numbers: x ≥ 0, y ≥ 0. Profit: P = 300x + 200y. // Draw x + y = 60, x = 40 and y = 30, and find the corners of the region. // (0, 0), (40, 0), (0, 30). // x = 40 meets x + y = 60 at (40, 20). y = 30 meets it at (30, 30). // P = 300x + 200y: 0, 12,000, 6,000, 16,000 at (40, 20), 15,000 at (30, 30). // Best: 40 acres of corn, 20 acres of wheat, $16,000.");
X("e:1:18","Let m be the minutes. A = 15 + 0.10m, B = 5 + 0.20m. // Same cost: 15 + 0.10m = 5 + 0.20m. // 10 = 0.10m, so m = 100. // Cost: 15 + 0.10 · 100 = 25. Check B: 5 + 20 = 25 ✓. // The question asks for two things: 100 minutes and $25.");
X("e:1:19","Half-life formula: A(t) = A_0 · (1/2)^{t/h} with A_0 = 80 and h = 6. // A(t) = 80 · (1/2)^{t/6}. // Put A = 5: (1/2)^{t/6} = 5/80 = 1/16. // 1/16 = (1/2)^4, so t/6 = 4 and t = 24 days. // Check by halving: 80, 40, 20, 10, 5 is 4 halvings of 6 days ✓.");
X("e:2:9","|A| ≥ 5 means A ≥ 5 OR A ≤ −5. Two cases. // 2x − 3 ≥ 5: 2x ≥ 8, x ≥ 4. // 2x − 3 ≤ −5: 2x ≤ −2, x ≤ −1. // x ≤ −1 or x ≥ 4. // Check x = 0: |−3| = 3, not ≥ 5, so the middle is out ✓.");
X("e:2:10","Vertex: x = −{{b|2a}} = {{6|2}} = 3. // y = g(3) = 9 − 18 + 5 = −4. The vertex is (3, −4). // x-intercepts: g(x) = 0, so (x − 1)(x − 5) = 0, x = 1 and x = 5. // Check: the vertex is in the middle, (1 + 5)/2 = 3 ✓.");
X("e:2:11","Factor the top: 2(x − 3). // x − 3 cancels: a hole at x = 3. What is left is {{2|x + 1}}. // Height of the hole: 2/(3 + 1) = 1/2, so (3, 1/2). // The bottom that stays: x + 1 = 0 gives the vertical asymptote x = −1. // Top degree 1, bottom degree 2: the horizontal asymptote is y = 0. // Trap: calling x = 3 an asymptote.");
X("e:2:12","The bases cannot be made equal, so take ln: ln 5^x = ln 3^{x + 2}. // Bring the powers down. Keep the bracket: x ln 5 = (x + 2) ln 3. // x ln 5 = x ln 3 + 2 ln 3. // x on one side: x(ln 5 − ln 3) = 2 ln 3. // x = {{2 ln 3|ln 5 − ln 3}}.");
X("e:2:13","Join: log_3[x(x + 6)] = 3. // x(x + 6) = 3^3 = 27. Not 9: it is 3 · 3 · 3. // x^2 + 6x − 27 = 0, so (x + 9)(x − 3) = 0. // x = −9 gives the log of a negative number: reject. // x = 3: log_3 3 + log_3 9 = 1 + 2 = 3 ✓.");
X("e:2:14","Set up: {{A|x}} + {{B|x + 2}}. Multiply by x(x + 2): 1 = A(x + 2) + Bx. // Put x = 0: 1 = 2A, A = 1/2. // Put x = −2: 1 = −2B, B = −1/2. // Answer: {{1/2|x}} − {{1/2|x + 2}}. // Check with x = 2: 1/8 = 1/4 − 1/8 ✓.");
X("e:2:15","S_n = {{a_1(r^n − 1)|r − 1}} with a_1 = 2, r = 3, n = 6. // 3^6 = 729. // S_6 = {{2 · (729 − 1)|2}} = 728. // Check: 2 + 6 + 18 + 54 + 162 + 486 = 728 ✓.");
X("e:2:16","At least one: count everything and take away none. // All committees: C(9, 3) = {{9 · 8 · 7|6}} = 84. // Without a man, 3 of the 4 women: C(4, 3) = 4. // 84 − 4 = 80. // Trap: 5 · C(8, 2) counts many committees more than once.");
X("e:2:17","From words to maths: t = seconds. Start height 80, going up 64t, gravity takes away 16t^2: h(t) = −16t^2 + 64t + 80. // It opens down, so the maximum is at the vertex: t = −{{64|2 · (−16)}} = 2 s. // h(2) = −64 + 128 + 80 = 144 ft. // Ground means h = 0: −16t^2 + 64t + 80 = 0. Divide by −16: t^2 − 4t − 5 = 0. // (t − 5)(t + 1) = 0, t = 5 or t = −1. // Time cannot be negative: it lands at t = 5 s.");
X("e:2:18","Name them: A adults, C children. A + C = 100 and 8A + 5C = 620. // C = 100 − A. // 8A + 5(100 − A) = 620, so 3A + 500 = 620. // 3A = 120, A = 40, C = 60. // Check: 320 + 300 = 620 ✓.");
X("e:2:19","The same amount is added every year: arithmetic, a_1 = 30,000, d = 2,000, n = 10. // Total means the SUM: S_{10} = {{10|2}}[2a_1 + 9d]. // = 5 · (60,000 + 18,000) = 5 · 78,000. // = $390,000. // Trap: a_{10} = 48,000 is only the pay of year 10.");
X("e:3:9","a = 1, b = −2, c = 5. // Δ = 4 − 20 = −16. // √{−16} = 4i. // x = {{2 ± 4i|2}} = 1 ± 2i. Divide both parts by 2. // Check: the sum of the roots is 2 = −b/a ✓.");
X("e:3:10","(f∘g)(x) = f(g(x)): put g into f. √{x − 4}. // Domain: x − 4 ≥ 0, so x ≥ 4: [4, ∞). // (g∘f)(x) = g(f(x)): put f into g. √x − 4. The 4 is outside the root. // Trap: these are two different functions. The one next to x works first.");
X("e:3:11","Possible zeros: ± divisors of 6. Try 1: 1 − 7 + 6 = 0 ✓. // So x − 1 is a factor. Divide with 1, 0, −7, 6 (write the 0 for x^2): the quotient is x^2 + x − 6. // x^2 + x − 6 = (x + 3)(x − 2). // (x − 1)(x − 2)(x + 3). // Check the constants: (−1)(−2)(3) = 6 ✓.");
X("e:3:12","f(x + h) = (x + h)^2 − 3(x + h). // = x^2 + 2xh + h^2 − 3x − 3h. // Subtract f(x) = x^2 − 3x with brackets: 2xh + h^2 − 3h is left. // Every term has an h. Take it out: h(2x + h − 3). // Divide by h: 2x + h − 3.");
X("e:3:13","A minus between logs means divide: log_2 {{x + 3|x − 1}} = 1. // {{x + 3|x − 1}} = 2^1 = 2. // x + 3 = 2(x − 1) = 2x − 2. // x = 5. // Check: log_2 8 − log_2 4 = 3 − 2 = 1 ✓.");
X("e:3:14","2^{2x} = (2^x)^2. Let u = 2^x: u^2 − 5u + 4 = 0. // (u − 1)(u − 4) = 0, u = 1 or u = 4. // 2^x = 1 gives x = 0. // 2^x = 4 gives x = 2. // Trap: 5 · 2^x is not 10^x.");
X("e:3:15","Multiply the first equation by 2: 6x − 4y = 8. // The second one says 6x − 4y = 9. // Subtract: 0 = 1 (8 = 9). That is never true. // No solution: the system is inconsistent. The lines are parallel, both have the slope 3/2.");
X("e:3:16","Expand the square: sin²x + 2 sin x cos x + cos²x. // Subtract 2 sin x cos x: the middle terms cancel. // sin²x + cos²x = 1. // Trap: (sin x + cos x)^2 is not sin²x + cos²x. The middle term is there.");
X("e:3:17","From words to maths: x = bags of Basic, y = bags of Plus. Protein, at least 4: x + y ≥ 4. Vitamins, at least 6: x + 3y ≥ 6. No negative numbers: x ≥ 0, y ≥ 0. Cost: C = 2x + 3y. // At least gives ≥, at most gives ≤. // Here the region goes on forever, up and to the right. For a minimum look at its corners. // On the axes take the bigger one, because both ≥ must hold: (6, 0) and (0, 4). // Where the lines meet: x + 3y = 6 minus x + y = 4 gives 2y = 2, y = 1, x = 3. // C = 2x + 3y: (6, 0) → 12, (3, 1) → 9, (0, 4) → 12. // The cheapest is 9 at (3, 1): 3 bags of Basic, 1 bag of Plus, $9.");
X("e:3:18","A = P(1 + {{r|n}})^{nt}. // P = 4000, r = 0.06, quarterly means n = 4, t = 2. // r/n = 0.06/4 = 0.015. // nt = 4 · 2 = 8. // A = 4000(1.015)^8. // Trap: using 6% every quarter or the power 2.");
X("e:3:19","Fill the 5 places one by one and multiply. // (a) Repeats allowed: 26 · 26 · 10 · 10 · 10. // = 676 · 1000 = 676,000. // (b) No repeats: every next place has one option less, 26 · 25 · 10 · 9 · 8. // = 650 · 720 = 468,000.");

/* ---------- quick checks ---------- */
const C=(t,...l)=>l.forEach((s,j)=>X(`c:${t}:${j}`,s));
C("alg","(a − b)^2 = a^2 − 2ab + b^2 with a = x, b = 4. // Middle term: −2 · x · 4 = −8x. Last term: 16. // Trap: x^2 − 16 is wrong, the middle term is missing.",
"49 = 7^2, so this is a difference of squares: a^2 − b^2 = (a + b)(a − b). // a = x, b = 7.",
"|x| is the distance from 0. More than 3 away means left of −3 or right of 3. // Greater than gives two outside parts, less than gives the middle.",
"Two decimals: 2.46|50. The next digit is 5. // 5 or more rounds up: 2.47.",
"Zeros at the front do not count: 0.00 is only the position. // 3, 4 and the last 0 count. The last 0 is written on purpose.");
C("func","Under a root there must be 0 or more: x + 2 ≥ 0. // x ≥ −2, with −2 included: [−2, ∞).",
"The bottom cannot be 0: x^2 − 4 ≠ 0. // x^2 = 4 has two solutions: 2 and −2. Both are out.",
"Put −1 in brackets: 2(−1)^2 − (−1). // (−1)^2 = 1, so 2 · 1 = 2. // − (−1) = +1. Together 3.",
"A function gives one y for every x. // x = 4: y^2 = 4 gives y = 2 and y = −2. Two values, so no. // The graph is a parabola on its side and fails the vertical line test.",
"Put in −x: (−x)^4 − 3(−x)^2 + 1 = x^4 − 3x^2 + 1. // Nothing changed: f(−x) = f(x), so it is even. // A number alone (the 1) counts as an even power, x^0.",
"f(−x) = −x^3 − x + 1. // That is not f(x), and not −f(x) = −x^3 − x − 1. // So neither. The 1 breaks it: odd powers and an even power are mixed.");
C("types","y = a(x − h)^2 + k has the vertex (h, k). // x + 2 = x − (−2), so h = −2. k = −5.",
"Inside the root: x − 1 ≥ 0, so x ≥ 1. // A square root is never negative, so y ≥ 0. // The graph starts at (1, 0) and goes up to the right.",
"x = −{{b|2a}} with a = 1, b = −6. // x = 6/2 = 3. An axis is a line, so write x = 3, not only 3.",
"Two cases: 3x = 12 or 3x = −12. // x = 4 or x = −4.",
"⟦x⟧ is the greatest integer that is not bigger than x. // The integers below −0.5 are −1, −2, … The greatest is −1. // 0 is bigger than −0.5, so it is not allowed.");
C("lin","Solve for y: −2y = −3x + 12. // y = {{3|2}}x − 6. The slope is the number in front of x.",
"Perpendicular slopes multiply to −1. // Flip and change the sign: −4 becomes 1/4. // Check: −4 · 1/4 = −1 ✓.",
"(0, 5) is on the y-axis, so b = 5. // y = mx + b with m = −2: y = −2x + 5.",
"On the x-axis y = 0: 0 = 4x − 8. // 4x = 8, x = 2.");
C("model","Fixed part 30, plus 15 for every month. // C(6) = 30 + 15 · 6 = 30 + 90 = 120. // Trap: (30 + 15) · 6. You join only once.",
"The y-intercept is the point with x = 0. // So it is the value at the start: the joining fee, the first amount, the start height.");
C("comp","(g∘f)(3) = g(f(3)). f works first. // f(3) = 3 + 1 = 4. // g(4) = 4^2 = 16. // Trap: starting with g gives 10.",
"Swap x and y: x = 5y − 2. // Add 2: x + 2 = 5y. // Divide by 5: y = {{x + 2|5}}.",
"The inverse goes back: f sends 2 to 7, so f⁻¹ sends 7 to 2. // You do not need the formula of f.",
"f⁻¹(1) asks: which x gives f(x) = 1? // 7 − 2x = 1, so 2x = 6, x = 3.",
"One-to-one means that different x give different y. // x^2 − 4x = x(x − 4) is 0 for x = 0 and for x = 4. The same y twice. // So no. The parabola fails the horizontal line test.");
C("trans","x + 2 inside: left 2 (inside works the opposite way). // Minus in front: reflect over the x-axis. // + 1 outside: up 1.",
"y = a(x − h)^2 + k: h = 4 and k = 5. // The 2 only makes it narrower. The vertex is (4, 5).",
"The minus is on x, so left and right change places. // That is a mirror in the y-axis. −f(x) would be the x-axis.");
C("quad","Δ = b^2 − 4ac = (−6)^2 − 4 · 1 · 9. // 36 − 36 = 0. // Zero means one repeated real root, x = 3.",
"Powers of i repeat every 4. 7 = 4 + 3. // i^7 = i^3 = i^2 · i = −i.",
"(a + b)(a − b) = a^2 − b^2: 9 − (2i)^2. // (2i)^2 = 4i^2 = −4. // 9 + 4 = 13.",
"The sum of the roots is −b/a. // a = 2, b = −8: 8/2 = 4. // The product would be c/a = 5/2.");
C("poly","The degree is the biggest power: 5. // The leading coefficient stands in front of it: −5. // Trap: the first term written is not always the leading one.",
"Remainder theorem: the remainder is f(2). // f(2) = 4 + 6 + 1 = 11.",
"Synthetic division is for x − c. // x + 4 = x − (−4), so c = −4.");
C("zeros","Factor theorem: x − 3 is a factor if f(3) = 0. // 27 − 27 = 0 ✓. So yes. // x^3 − 27 = (x − 3)(x^2 + 3x + 9).",
"Top: divisors of the last number 6: 1, 2, 3, 6. // Bottom: divisors of the first number 2: 1, 2. // All fractions with ±: ±1, ±2, ±3, ±6, ±1/2, ±3/2. // 2/2 and 6/2 are repeats.",
"Odd multiplicity: the sign changes, so the graph crosses. // With 3 or more it lies flat for a moment, like x^3 at 0.");
C("rat","Top and bottom have the same degree 2. // Divide the leading coefficients: 3/1 = 3, so y = 3.",
"Bottom = 0: x^2 = 9, x = 3 and x = −3. // The top x + 1 is not 0 there, so nothing cancels. Two vertical asymptotes.",
"The bottom cannot be 0: x − 7 ≠ 0. // x ≠ 7: (−∞, 7) ∪ (7, ∞).",
"x^2 − 4 = (x − 2)(x + 2). The factor x − 2 cancels. // Cancelled means a hole at x = 2. Its height is 1/(2 + 2) = 1/4. // x + 2 stays, so the asymptote is x = −2.");
C("exp","2^0 = 1, so f(0) = 5. // 2^3 = 8, so f(3) = 5 · 8 = 40. // Trap: do not multiply 5 · 2 first. The power is only on the 2.",
"The base 0.7 is between 0 and 1. // Every step multiplies by 0.7, so it gets smaller: decay.",
"e^x gets close to 0 on the left side. // So y gets close to 0 + 4: the line y = 4.",
"x = 2: 2^2 = 4 and 2^2 = 4 ✓. // x = 4: 2^4 = 16 and 4^2 = 16 ✓. // x = 5: 32 and 25. From here 2^x is always bigger.");
C("expeq","81 = 3^4. // 3^x = 3^4, the same base, so x = 4.",
"Divide by 4: e^x = 5. // Take ln: x = ln 5.",
"Doubling: e^{0.05t} = 2. // 0.05t = ln 2, so t = {{ln 2|0.05}} = 20 ln 2 ≈ 13.9.",
"A = Pe^{rt} with P = 1000, r = 0.05, t = 2. // rt = 0.1, so A = 1000e^{0.1}. // Without a calculator leave it like this.");
C("log","4 to which power is 16? // 4^2 = 16, so 2.",
"No base written means base 10. // 10^3 = 1000, so 3.",
"ln is the log with base e. // e to which power is e^5? 5.",
"Plus means multiply inside: 6 · 3/2 = 9. // log_3 9 = 2, because 3^2 = 9.",
"The inside must be positive: x − 5 > 0. // x > 5. The 5 is not included.",
"Plus means multiply: 40 · 25 = 1000. // log 1000 = 3.",
"Minus means divide: 72/2 = 36. // log_6 36 = 2.");
C("logeq","Write it as a power: x = 3^4. // 3^4 = 81.",
"ln x = 0 means x = e^0. // e^0 = 1.",
"Join: log 5x = 2. // 5x = 10^2 = 100. // x = 20. Check: 20 > 0 ✓.",
"A power with a positive base is never negative or 0. // So the log of such a number does not exist. // These extra solutions appear when you join the logs. Always check in the original equation.");
C("trig1","Multiply by π/180: 150π/180. // Cancel 30: 5π/6.",
"120° is quadrant II, reference angle 60°. // cos 60° = 1/2, and cos is negative in quadrant II: −1/2.",
"sin is odd: sin(−π/4) = −sin(π/4). // sin(π/4) = √2/2, so −√2/2.",
"tan = sin/cos. // At 45° both are √2/2, so the answer is 1.",
"The period of sin(bx) is 2π/b. // 2π/2 = π.",
"7π/4 = 315°: quadrant IV, reference angle π/4. // cos π/4 = √2/2. In quadrant IV x is positive, so plus.",
"330° is quadrant IV, reference angle 30°. // sin 30° = 1/2. In quadrant IV y is negative: −1/2.",
"sin²t = 1 − cos²t = 1 − 25/169 = 144/169. // sin t = ±12/13. // In quadrant III y is negative: −12/13. It is the 5-12-13 triangle.",
"sin < 0: quadrants III and IV. // tan < 0: quadrants II and IV. // Both: only IV.");
C("trig2","sin is odd: sin(−x) = −sin x. // −sin x + sin x = 0.",
"180° − x is the mirror in the y-axis. // The height stays, x changes its sign: cos(180° − x) = −cos x. // Test: cos 120° = −cos 60° ✓.",
"90° − x swaps sin and cos. // sin(90° − x) = cos x. Test with 30°: sin 60° = cos 30° ✓.",
"sin²x + cos²x = 1. // 1 + tan²x is left, and that is sec²x.");
C("sys","Add the equations: 2x = 6, x = 3. // y = 5 − 3 = 2. // Check: 3 − 2 = 1 ✓.",
"0 = 7 is never true. // So no x and y can work: no solution, inconsistent. // 0 = 0 would mean infinitely many.",
"Put x = 2 in: 4 + y = 7. // y = 3.");
C("lp","A line cuts the plane into two sides. One test point tells which side fits. // With (0, 0) the calculation is the easiest. // If the line goes through (0, 0), take another point, for example (1, 0).",
"P grows in one direction, so it is largest and smallest at the edge of the region. // The last point you touch is a corner. // So: find all corners, put them into P, compare.",
"Add: 2x = 6, x = 3. // y = 4 − 3 = 1.");
C("pf","Three different linear factors: one fraction for each. // Over a linear factor goes a single number: A, B, C.",
"Over x + 1 goes a number A. // x² + 4 cannot be factored, so over it goes Bx + C, one degree less. // Trap: only B over x² + 4.",
"The top must have a smaller degree than the bottom. // 3 ≥ 2, so divide first. Then split the remainder part.");
C("arith","Second minus first: 7 − 10 = −3. // Check: 4 − 7 = −3 ✓. The sequence falls, so d is negative.",
"a_n = a_1 + (n − 1)d. // a_{10} = 2 + 9 · 5 = 47. // Trap: 9 steps, not 10.",
"S = {{n|2}}(first + last). // 100/2 · (1 + 100) = 50 · 101 = 5050.",
"d = 3. From 7 to 100 it is 93, and 93/3 = 31 steps. // The number of terms is one more than the steps: 32.",
"u_2 = 2 · 3 − 1 = 5. // u_3 = 2 · 5 − 1 = 9.");
C("geom","Divide a term by the one before: 15/5 = 3. // Check: 45/15 = 3 ✓.",
"a = 1, r = 1/3. |r| < 1, so the sum exists. // S = {{1|1 − 1/3}} = {{1|2/3}} = {{3|2}}.",
"r = 2. The terms get bigger, so the sum grows without end. // A sum exists only if |r| < 1.",
"r = −2/6 = −1/3. // S = {{6|1 − (−1/3)}} = {{6|4/3}}. // 6 · 3/4 = 9/2. // Trap: 1 − (−1/3) is 4/3, not 2/3.",
"The terms are a, 2a, 4a. // Their sum: 7a = 14, so a = 2.");
C("sigma","1 + 2 + 3 + 4 + 5 = 15. // Or {{n(n + 1)|2}} = {{5 · 6|2}} = 15.",
"There is no i after Σ, so 3 is added every time. // From 2 to 5 there are 5 − 2 + 1 = 4 terms. // 4 · 3 = 12. Trap: 5 · 3 or 3 · 3.",
"k = 1: 3. k = 2: 5. k = 3: 7. // 3 + 5 + 7 = 15.");
C("sets","∩ means: in both sets. // Only 3 is in both: {3}. Write the brackets, the answer is a set.",
"n(A ∪ B) = n(A) + n(B) − n(A ∩ B). // 10 + 12 − 4 = 18. The 4 were counted twice.",
"Every element is in or out: 2 options. // 2^5 = 32.",
"B has 10 elements, 6 of them are also in A. // 10 − 6 = 4. The other numbers are not needed.",
"De Morgan: not in A and not in B is the same as not in (A or B). // A′ ∩ B′ = (A ∪ B)′. The sign turns over.",
"ℤ⁺ is the set of positive integers: 1, 2, 3, … // 0 is not positive and not negative, so no.");
C("count","{{6 · 5|2 · 1}} = {{30|2}}. // = 15.",
"4 options for the first place, 3 for the second. // 4 · 3 = 12.",
"There is exactly one way to arrange nothing. // Also from 1! = 1 · 0!, so 0! = 1.",
"First place 4 options, then 3, 2, 1. // 4! = 24.",
"Every question has 2 answers. // 2 · 2 · 2 · 2 · 2 = 32. Trap: 5 · 2 = 10.",
"8! = 8 · 7 · 6!. // The 6! cancels: 8 · 7 = 56.",
"7! = 7 · 6!. // 7 · 6! + 1 · 6! = (7 + 1) · 6! = 8 · 6!.",
"Glue the 2 friends into one block: 5 things to arrange, 5! = 120. // Inside the block they can swap: 2 ways. // 2 · 120 = 240.",
"Every 2 corners give a line: C(8, 2) = 28. // 8 of these lines are the sides. // 28 − 8 = 20.");

/* ---------- level check bank ---------- */
const B=(id,s)=>X("p:"+id,s);
B("alg1","Undo − 7 first: add 7 on both sides, 3x = 18. // Divide by 3: x = 6. // Check: 18 − 7 = 11 ✓.");
B("func1","Put −2 in brackets: 2 · (−2)^2 − 3. // The square first: (−2)^2 = 4. // Then 2 · 4 = 8, and 8 − 3 = 5.");
B("lin1","Slope = change in y over change in x. // Change in y: 8 − 2 = 6. Change in x: 3 − 1 = 2. // m = 6/2 = 3.");
B("exp1","The same base, multiplied: add the powers. // 2^{3 + 4} = 2^7. // See it: (2·2·2)·(2·2·2·2) is seven 2's.");
B("sets1","∪ means everything from both sets. // A ∪ B = {1, 2, 3, 4}. The 3 is written once. // 4 elements.");
B("trig1a","30° is a special angle: the point on the unit circle is (√3/2, 1/2). // sin is the y, so 1/2. // cos 30° is the √3/2.");
B("arith1","The difference is 5 − 2 = 3, always the same. // 11 + 3 = 14.");
B("log1","The question is: 10 to which power is 1000? // 10^3 = 1000. // So the log is 3.");
B("quad1","Find two numbers with product 6 and sum −5: −2 and −3. // (x − 2)(x − 3) = 0. // x = 2 or x = 3. The signs turn over.");
B("geom1","Divide a term by the one before it: 6/3 = 2. // Check: 12/6 = 2 and 24/12 = 2 ✓.");
B("sigma1","Put in k = 1, 2, 3, 4 and add. // 1 + 2 + 3 + 4 = 10.");
B("count1","4! means 4 · 3 · 2 · 1. // 12 · 2 · 1 = 24.");
B("types2","|A| = 5 has two cases: A = 5 or A = −5. // 2x − 1 = 5: 2x = 6, x = 3. // 2x − 1 = −5: 2x = −4, x = −2.");
B("comp2","Write y = 3x − 6 and swap: x = 3y − 6. // Add 6: x + 6 = 3y. // Divide by 3: y = {{x + 6|3}}.");
B("comp2b","(f∘g)(x) = f(g(x)): g goes inside f. // g(x) = 2x, so f(2x). // f adds 3: 2x + 3. // Trap: 2(x + 3) is g∘f.");
B("trans2","y = (x − h)^2 + k has the vertex (h, k). // x − 2 gives h = 2 (the sign turns over). // + 1 gives k = 1 (the sign stays). So (2, 1).");
B("poly2","Remainder theorem: dividing by x − 1, the remainder is f(1). // f(1) = 1 + 2 + 3 = 6. No long division needed.");
B("log2","The same base and a plus: multiply inside. // log(5 · 20) = log 100. // 10^2 = 100, so 2.");
B("trig1b","Degrees to radians: multiply by π/180. // 150π/180. // Cancel 30: 5π/6.");
B("sys2","Add both equations, y disappears: 2x = 6, x = 3. // Put it into the first: 3 + y = 5, y = 2. // Check: 3 − 2 = 1 ✓.");
B("geom2","a_n = a_1 · r^{n − 1}. // For the 5th term the power is 4: 3 · 2^4. // 3 · 16 = 48. Check: 3, 6, 12, 24, 48 ✓.");
B("count2","Order does not matter: use C. // C(5, 2) = {{5 · 4|2 · 1}} = {{20|2}}. // = 10.");
B("sets2","Add both: 10 + 8 = 18. // The 3 in both sets were counted twice, so take them away once. // 18 − 3 = 15.");
B("arith2","a_n = a_1 + (n − 1)d. // From the 1st to the 10th term there are 9 steps. // 7 + 9 · 4 = 7 + 36 = 43.");
B("model2","Start price 2, plus 0.5 for every km. // Cost = 2 + 0.5 · 12. // = 2 + 6 = 8.");
B("exp2","For very negative x, 2^x gets close to 0. // Then y gets close to 0 + 3. // The asymptote is the line y = 3. Without + 3 it would be y = 0.");
B("lin2","The slope of the line is 2. // Perpendicular slopes multiply to −1: m · 2 = −1. // m = −{{1|2}}: flip and change the sign.");
B("alg2","(a + b)^2 = a^2 + 2ab + b^2 with a = x, b = 3. // Middle term: 2 · x · 3 = 6x. // x^2 + 6x + 9.");
B("func3","The root needs x − 2 ≥ 0: x ≥ 2, the 2 included. // The bottom needs x − 5 ≠ 0: x ≠ 5. // Together: [2, 5) ∪ (5, ∞).");
B("expeq3","Write both sides with base 3: 9 = 3^2 and 27 = 3^3. // 3^{2x} = 3^{3(x − 1)}. Multiply the whole bracket: 3x − 3. // 2x = 3x − 3, so x = 3. // Check: 9^3 = 729 and 27^2 = 729 ✓.");
B("comp3","(g∘f)(2) = g(f(2)): f works first. // f(2) = 2 · 2 + 1 = 5. // g(5) = 5^2 = 25. // Trap: f(g(2)) = 9.");
B("sigma3","Put in k = 1, 2, 3, 4: 3, 5, 7, 9. // 3 + 5 + 7 + 9 = 24. // Or 2 · 10 + 4 · 1 = 24.");
B("quad3","Conjugates: (a + b)(a − b) = a^2 − b^2. // 4 − (3i)^2 = 4 − 9i^2. // i^2 = −1, so 4 + 9 = 13.");
B("quad3b","The discriminant tells how many: Δ = b^2 − 4ac. // Δ = 16 − 40 = −24. // Negative: no real solutions (two complex ones).");
B("rat3","Top and bottom both have degree 2. // The same degree: divide the leading coefficients, 3/1. // y = 3.");
B("logeq3","Write it as a power: x − 1 = 2^3. // x − 1 = 8, so x = 9. // Check: log_2 8 = 3 ✓.");
B("trig2a","sin²x + cos²x = 1 gives 1 − cos²x = sin²x. // The fraction is {{sin²x|sin x}}. // One sin x cancels: sin x.");
B("pf3","Set up {{A|x}} + {{B|x + 1}} and multiply by x(x + 1): 1 = A(x + 1) + Bx. // x = 0: 1 = A. // x = −1: 1 = −B, so B = −1. // {{1|x}} − {{1|x + 1}}.");
B("lp3","The maximum is at a corner. Corners: (0, 0), (4, 0), (0, 4). // Put them into 2x + y: 0, 8, 4. // The biggest is 8, at (4, 0).");
B("count3","4 letters: 4! = 24. // The two O's are the same, so divide by 2! = 2. // 24/2 = 12.");
B("arith3","d = 4. The 20th term: 5 + 19 · 4 = 81. // S = {{n|2}}(first + last) = 10 · (5 + 81). // = 10 · 86 = 860.");
B("geom3","r = 6/12 = 1/2. It is less than 1, so the sum exists. // S = {{a_1|1 − r}} = {{12|1/2}}. // Dividing by 1/2 is multiplying by 2: 24.");
B("types3","x = −{{b|2a}} = 6/2 = 3. // y = f(3) = 9 − 18 + 5 = −4. // The vertex is (3, −4).");
B("zeros3","x − c is a factor when f(c) = 0. Test the options. // f(2) = 8 − 14 + 6 = 0 ✓. // So x − 2 is a factor. Careful: x + 2 would need f(−2) = 0.");
B("log3","The number in front goes up as a power: 2 log x = log x^2. // Plus means multiply: log(x^2 y). // Minus means divide: log {{x^2 y|z}}.");
B("zeros4","Try small divisors of 6: f(1) = 1 − 2 − 5 + 6 = 0 ✓. // Divide by x − 1: x^2 − x − 6. // Factor: (x − 3)(x + 2). // Zeros: 1, 3, −2.");
B("logeq4","Join: log[x(x − 3)] = 1, so x(x − 3) = 10. // x^2 − 3x − 10 = 0, (x − 5)(x + 2) = 0. // x = −2 gives the log of a negative number: reject. // x = 5: log 5 + log 2 = log 10 = 1 ✓.");
B("trig2b","cos²θ = 1 − sin²θ = 1 − 9/25 = 16/25. // cos θ = ±4/5. // In quadrant II x is negative: −4/5.");
B("expeq4","How many half-lives? 18/6 = 3. // Halve 3 times: 80 → 40 → 20 → 10. // 10 mg.");
B("sigma4","Split: 3 · Σk − Σ1. // Σk from 1 to 10 is 55, and Σ1 is 10. // 165 − 10 = 155.");
B("sys4","a adults, so 10 − a children. // 8a + 5(10 − a) = 62. // 3a + 50 = 62, 3a = 12, a = 4. // Check: 32 + 30 = 62 ✓.");
B("pf4","Multiply by (x − 1)(x + 1): 5x − 1 = A(x + 1) + B(x − 1). // Put x = 1, so B disappears: 4 = 2A. // A = 2.");
B("rat4","Factor both: {{(x − 3)(x + 3)|(x − 2)(x − 3)}}. // x − 3 cancels: a hole at x = 3, not an asymptote. // x − 2 stays in the bottom: the asymptote is x = 2.");
B("count4","Men: C(5, 2) = 10. // Woman: C(4, 1) = 4. // You need both, AND means multiply: 10 · 4 = 40.");
B("trans4","Inside: 2x must be the old x. 2x = 4, so x = 2. // Outside: + 1 on y, 6 + 1 = 7. // The new point is (2, 7). // Trap: 2x halves the x, it does not double it.");
B("trig1c","The formula s = rθ needs radians. // 60° = π/3. // s = 6 · π/3 = 2π. // Trap: 6 · 60 = 360.");
B("arith4","From a_3 to a_7 there are 4 steps: 4d = 27 − 11 = 16, d = 4. // Go back 2 steps: a_1 = 11 − 2 · 4 = 3. // Check: 3, 7, 11 ✓.");
B("quad4","Exactly one solution means Δ = 0. // Δ = k^2 − 4 · 1 · 9 = k^2 − 36. // k^2 = 36, so k = 6 or k = −6. Do not forget the minus.");
B("lp4","Corners: (0, 0), (4, 0), (0, 6), and x = 4 meets x + y = 6 at (4, 2). // 3x + 2y: 0, 12, 12, 16. // The maximum is 16 at (4, 2).");
B("model4","Same cost: 20 + 0.10x = 5 + 0.25x. // Subtract 5 and 0.10x: 15 = 0.15x. // x = 15/0.15 = 100 minutes. // Check: 30 and 30 ✓.");
B("func4","f(x + h) = (x + h)^2 = x^2 + 2xh + h^2. // Subtract x^2: 2xh + h^2. // Divide by h: 2x + h.");
B("expeq5","e^{2x} = (e^x)^2. Let u = e^x: u^2 − 3u + 2 = 0. // (u − 1)(u − 2) = 0. // e^x = 1 gives x = 0, e^x = 2 gives x = ln 2.");
B("logeq5","Join: (x + 2)(x − 4) = 2^4 = 16. // x^2 − 2x − 24 = 0, (x − 6)(x + 4) = 0. // x = −4 makes the logs negative inside: reject. // x = 6: log_2 8 + log_2 2 = 3 + 1 = 4 ✓.");
B("types5","Case 1: x − 2 = 2x − 7 gives x = 5. // Case 2: x − 2 = −(2x − 7), 3x = 9, x = 3. // Check: x = 5: |3| = 3 and 10 − 7 = 3 ✓. // x = 3: |1| = 1, but 6 − 7 = −1 ✗. Only x = 5.");
B("comp5","Swap: x = {{2y + 1|y − 3}}. Multiply: xy − 3x = 2y + 1. // y on one side: xy − 2y = 3x + 1. // y(x − 2) = 3x + 1. // y = {{3x + 1|x − 2}}.");
B("trig2c","sin(90° + x) = cos x, and cos(−x) = cos x. // sin(180° − x) = sin x. // cos²x + sin²x = 1.");
B("zeros5","A factor x − 2 means f(2) = 0. // f(2) = 8 + 4k − 6 − 10 = 4k − 8. // 4k − 8 = 0, so k = 2.");
B("log5","The inside must be positive: x^2 − 9 > 0. // The zeros are 3 and −3. In the middle it is negative (x = 0 gives −9). // So the outside parts: (−∞, −3) ∪ (3, ∞).");
B("geom5","From a_2 to a_5 there are 3 steps: r^3 = 48/6 = 8, r = 2. // a_1 = 6/2 = 3. // S_6 = {{3(2^6 − 1)|2 − 1}} = 3 · 63. // = 189.");
B("count5","The first digit cannot be 0: 4 options. // The second can be 0, but not the first digit: 4 options. // The third: 3 are left. // 4 · 4 · 3 = 48.");
B("sigma5","Take the 2 out: 2 · (5 + 6 + … + 12). // 8 terms, first 5, last 12: {{8|2}} · 17 = 68. // 2 · 68 = 136. // Trap: from 5 to 12 there are 8 terms, not 7.");
B("pf5","Multiply by (x − 1)^2: x + 4 = A(x − 1) + B. // Put x = 1: B = 5. // Compare the x terms: 1 = A. // Check with x = 0: 4 = −1 + 5 ✓.");
B("sys5","Equation 1 minus equation 2: 2y = 4, y = 2. // Then x + z = 4 and 2x − z = −1. // Add them: 3x = 3, x = 1. // z = 4 − 1 = 3. The question asks only for z.");
B("quad5","Multiply top and bottom by the conjugate 1 + i. // Top: (3 + i)(1 + i) = 3 + 3i + i + i^2 = 2 + 4i. // Bottom: 1 − i^2 = 2. // Divide both parts: 1 + 2i.");
B("trig1d","210°: quadrant III, reference 30°, so cos 210° = −√3/2. // 225°: quadrant III, reference 45°, tan is positive there: 1. // 1 − √3/2 = {{2 − √3|2}}.");
})();
