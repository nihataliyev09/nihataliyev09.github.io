"use strict";
/* Polynomial division written out like on paper, in the method the question asks for.
   DIV[id] = {m:"s" synthetic | "l" long, p: dividend, d: divisor (highest power first), pre / post: extra steps, qr: the answer is quotient + remainder} */
const DIV=(()=>{const D={};
  const g=(a,b)=>b?g(b,a%b):Math.abs(a)||1,F=(n,d=1)=>{if(d<0){n=-n;d=-d}const k=g(n,d);return[n/k,d/k]};
  const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),add=(a,b)=>sub(a,[-b[0],b[1]]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
  const abs=a=>a[1]===1?String(Math.abs(a[0])):`{{${Math.abs(a[0])}|${a[1]}}}`,num=a=>(a[0]<0?"−":"")+abs(a),neg=a=>a[0]<0?`(${num(a)})`:num(a);
  const xp=k=>k===0?"":k===1?"x":`x^${k}`;
  const body=(c,k)=>k&&c[1]===1&&Math.abs(c[0])===1?xp(k):abs(c)+xp(k),mono=(c,k)=>(c[0]<0?"−":"")+body(c,k);
  /* list of coefficients, highest power first -> text */
  const poly=a=>{let s="";a.forEach((c,i)=>{if(!c[0])return;const t=body(c,a.length-1-i);s+=s?(c[0]<0?" − ":" + ")+t:(c[0]<0?"−":"")+t});return s||"0"};
  function longDiv(p,d){const n=p.length-d.length,r=p.slice(),q=[],st=[];for(let i=0;i<=n;i++){const c=div(r[i],d[0]);q.push(c);if(!c[0])continue;const lead=r[i],pr=d.map(z=>mul(z,c));pr.forEach((z,j)=>r[i+j]=sub(r[i+j],z));st.push({i,c,lead,pr,left:r.slice()})}return{q,r:r.slice(n+1),st}}
  function synth(p,c){const low=[null],sum=[p[0]];for(let i=1;i<p.length;i++){low.push(mul(sum[i-1],c));sum.push(add(p[i],low[i]))}return{low,sum}}
  const T=(c,k,first)=>M((c[0]<0?"−":first?"":"+")+body(c,k));
  function longHtml(o){const{p,d}=o,n=p.length,R=longDiv(p,d),deg=i=>n-1-i,w=d.length;
    const row=(cls,lead,f)=>`<tr class="${cls}"><th>${lead}</th>${p.map((_,i)=>f(i)).join("")}</tr>`,td=(t,c="")=>`<td${c?` class="${c}"`:""}>${t}</td>`;
    let q0=true,h=row("q","",i=>{const k=i-(w-1);if(k<0||!R.q[k][0])return td("");const t=T(R.q[k],deg(i),q0);q0=false;return td(t)});
    h+=row("top",M(poly(d)),i=>td(p[i][0]?T(p[i],deg(i),i===0):M("+0"+xp(deg(i))),p[i][0]?"":"z"));
    R.st.forEach((s,m)=>{h+=row("sub","−",i=>{const j=i-s.i;return j<0||j>=w?td(""):td(s.pr[j][0]?T(s.pr[j],deg(i),j===0):"","u")});
      const end=m===R.st.length-1;let f=true;const all0=s.left.every(z=>!z[0]);
      h+=row(end?"rem":"",end?`<small>remainder</small>`:"",i=>{const z=s.left[i];if(all0)return td(i===n-1?"0":"");if(!z[0])return td("");const t=T(z,deg(i),f);f=false;return td(t)})});
    return `<div class="dvw" tabindex="0" role="group" aria-label="Long division"><table class="dv ld">${h}</table></div>`}
  function synHtml(o){const c=div([-o.d[1][0],o.d[1][1]],o.d[0]),R=synth(o.p,c),n=o.p.length,r=(k,l,a)=>`<tr class="${k}"><th>${l}</th>${a.map((v,i)=>`<td class="${i===n-1?"last":""}">${v}</td>`).join("")}</tr>`;
    return `<div class="dvw" tabindex="0" role="group" aria-label="Synthetic division"><table class="dv sd">${r("hd","",o.p.map((_,i)=>M(i===n-1?"1":xp(n-1-i))))}${r("",M(num(c)),o.p.map(z=>M(num(z))))}${r("low","",R.low.map(z=>z?M(num(z)):"↓"))}${r("sum","",R.sum.map(z=>M(num(z))))}</table></div>`}
  function steps(o){const s=(o.pre||[]).slice(),{p,d}=o,n=p.length,gap=p.map((z,i)=>z[0]?"":n-1-i?xp(n-1-i):"the number").filter(Boolean);
    if(o.m==="s"){const c=div([-d[1][0],d[1][1]],d[0]),R=synth(p,c),one=d[0][0]===1&&d[0][1]===1;
      s.push(`${o.pc?`c = ${num(c)}`:`${poly(d)} = 0 gives c = ${num(c)}`}. Coefficients: ${p.map(num).join(", ")}${gap.length?` (0 for the missing ${gap.join(", ")})`:""}.`,`Bring down ${num(p[0])}.`);
      for(let i=1;i<n;i++)s.push(`${num(R.sum[i-1])} · ${neg(c)} = ${num(R.low[i])}, then ${num(p[i])} + ${neg(R.low[i])} = ${num(R.sum[i])}.`);
      const q=R.sum.slice(0,-1);if(!one)s.push(`The divisor starts with ${num(d[0])}, so divide the quotient ${poly(q)} by ${num(d[0])}. The remainder stays.`);
      o.Q=one?q:q.map(z=>div(z,d[0]));o.R=[R.sum[n-1]]}
    else{const R=longDiv(p,d);if(gap.length)s.push(`Write 0 for the missing ${gap.join(", ")}.`);
      R.st.forEach(t=>{const k=n-1-t.i,a=t.left.slice(t.i+1);s.push(`${mono(t.lead,k)} ÷ ${neg(d[0]).length>4?`(${mono(d[0],d.length-1)})`:mono(d[0],d.length-1)} = ${mono(t.c,k-d.length+1)}. Multiply: ${mono(t.c,k-d.length+1)} · (${poly(d)}) = ${poly(t.pr.concat(Array(n-t.i-t.pr.length).fill([0,1])))}. Subtract: ${poly(a)}.`)});
      if(d.length>2||poly(R.r)!=="0")s.push(poly(R.r)==="0"?"Nothing is left: remainder 0.":`Stop: ${poly(R.r)} has a smaller power than ${poly(d)}.`);
      o.Q=R.q;o.R=R.r}
    s.push(`Quotient ${poly(o.Q)}, remainder ${poly(o.R)}.`);return s.concat(o.post||[])}
  const A=(id,m,p,d,o)=>{const z=D[id]=Object.assign({m,p:p.map(v=>F(v)),d:d.map(v=>Array.isArray(v)?F(...v):F(v))},o);z.s=steps(z);z.qt=poly(z.Q);z.rt=poly(z.R);
    if(id[0]!=="x"){(DET[id]=DET[id]||{}).s=z.s;const[k,t,j]=id.split(":");if(k==="h")TOPICS.find(x=>x.id===t).hw[j].s=z.s;
      if(z.qr){const r=z.rt,q=z.qt,any=[`${q}, ${r}`,`Q = ${q}, R = ${r}`,`${q} + (${r})/(${poly(z.d)})`];if(r==="0")any.push(q);ACC[id]=Object.assign(ACC[id]||{},{div:1,any})}}};
  const Q={qr:1};
  /* finals */
  A("e:0:5","s",[1,0,-2,5],[1,-2],{post:["Check: f(2) = 8 − 4 + 5 = 9 ✓."]});
  A("e:1:10","s",[2,-3,1,-5],[1,-2],Q);
  A("e:3:11","l",[1,0,-7,6],[1,-1],{pre:["Candidates for a zero: ±1, ±2, ±3, ±6. f(1) = 1 − 7 + 6 = 0 ✓, so divide by x − 1."],post:["x^2 + x − 6 = (x − 2)(x + 3).","So (x − 1)(x − 2)(x + 3)."]});
  /* finals, levels 3 to 5 */
  A("e:4:10","l",[1,-2,0,5,-1],[1,1,-1],Q);A("e:6:10","l",[2,-1,0,3,-4],[2,1,-1],Q);
  A("e:5:10","s",[1,-1,-5,-1,-6],[1,-3],{pre:["Candidates: ±1, ±2, ±3, ±6. P(3) = 81 − 27 − 45 − 3 − 6 = 0 ✓, so divide by x − 3."],post:["Group: x^3 + 2x^2 + x + 2 = x^2(x + 2) + (x + 2) = (x + 2)(x^2 + 1).","x + 2 = 0 gives x = −2. x^2 + 1 = 0 gives x = ±i.","Zeros: 3, −2, i, −i."]});
  /* homework */
  A("h:poly:0","l",[1,0,6,3],[1,-2,2],Q);A("h:poly:1","l",[3,-5,0,-20,-5],[1,1,3],Q);A("h:poly:2","l",[4,2,-2,-3],[2,1],Q);
  A("h:poly:3","s",[1,3,-7,6],[1,-2],{pc:1,post:["Remainder theorem: P(2) is the remainder, 12."]});
  A("h:poly:4","s",[2,9,1],[1,[-1,2]],{pc:1,post:["Remainder theorem: P(1/2) is the remainder, 6."]});
  A("h:poly:6","s",[1,0,-4,2,5],[1,-2],Q);A("h:poly:7","l",[2,4,-1,-1,0,7],[2,0,-1],Q);A("h:poly:8","l",[1,3,4,3],[3,6],Q);
  A("h:poly:9","s",[3,-2,0,-10,4],[1,-2],Q);A("h:poly:10","l",[1,-3,0,5,-6],[1,-1,2],Q);A("h:poly:11","s",[1,0,0,0,0,32],[1,2],Q);A("h:poly:12","l",[2,-1,8,-1],[1,0,4],Q);
  A("h:zeros:0","s",[2,-3,-8,-3],[1,-3],{pre:["Candidates: ±1, ±3, ±1/2, ±3/2. f(3) = 54 − 27 − 24 − 3 = 0 ✓, so divide by x − 3."],post:["2x^2 + 3x + 1 = (2x + 1)(x + 1), so the zeros are 3, −1/2 and −1."]});
  A("h:zeros:3","s",[2,-3,0,5],[2,-1],Q);
  /* quick check */
  A("c:poly:3","s",[1,-4,1,6],[1,-2],Q);A("c:poly:4","l",[1,2,-1,4],[1,0,1],Q);A("c:poly:5","s",[2,5,0,-7],[1,3],Q);A("c:poly:6","l",[6,7,-1],[2,1],Q);
  /* worked examples */
  A("x:poly:0","l",[4,2,-2,-3],[2,1]);A("x:poly:1","s",[1,0,-8,2],[1,3]);
  D.html=id=>{const o=Object.prototype.hasOwnProperty.call(D,id)&&D[id];return o&&o.p?`<div class="dvc"><small>${o.m==="s"?"Synthetic division":"Long division"}</small>${o.m==="s"?synHtml(o):longHtml(o)}</div>`:""};
  return D})();
