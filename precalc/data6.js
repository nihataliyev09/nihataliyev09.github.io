/* Polynomial division: the question says which method. Own numbers. Only ever ADD at the end of a list, best in a new file. */
(()=>{const P=(id,o)=>{const t=TOPICS.find(x=>x.id===id);["formulas","ex","traps","hw","check"].forEach(k=>{if(o[k])t[k]=(t[k]||[]).concat(o[k])})},L="Division practice";
P("poly",{formulas:[{f:"Synthetic or long division?",say:"Look at the divisor",parts:["x − c, like x − 2 or x + 3 — synthetic is faster, long also works","x^2 or higher, like x^2 + 1 — only long division","2x + 1 — long is safest. Synthetic: use c = −1/2, then divide the quotient by 2","The question names a method — use that one, the work is graded too"]}],
hw:[
{n:L,q:"Use synthetic division: (3x^4 − 2x^3 − 10x + 4) ÷ (x − 2)",a:"3x^3 + 4x^2 + 8x + 6 remainder 16"},
{n:L,q:"Use long division: (x^4 − 3x^3 + 5x − 6) ÷ (x^2 − x + 2)",a:"x^2 − 2x − 4 remainder 5x + 2"},
{n:L,q:"Use synthetic division: (x^5 + 32) ÷ (x + 2)",a:"x^4 − 2x^3 + 4x^2 − 8x + 16 remainder 0"},
{n:L,q:"Use long division: (2x^3 − x^2 + 8x − 1) ÷ (x^2 + 4)",a:"2x − 1 remainder 3"}],
check:[
{q:"Use synthetic division: (x^3 − 4x^2 + x + 6) ÷ (x − 2)",a:"x^2 − 2x − 3 remainder 0"},
{q:"Use long division: (x^3 + 2x^2 − x + 4) ÷ (x^2 + 1)",a:"x + 2 remainder −2x + 2"},
{q:"Use synthetic division: (2x^3 + 5x^2 − 7) ÷ (x + 3)",a:"2x^2 − x + 3 remainder −16"},
{q:"Use long division: (6x^2 + 7x − 1) ÷ (2x + 1)",a:"3x + 2 remainder −3"}]});
})();
