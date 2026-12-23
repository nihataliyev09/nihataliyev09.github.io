"use strict";
/* Typed answers (does "3/4" equal {{3|4}}?) and the review that is shown after Submit. */
const same=(()=>{
  const FN={sqrt:Math.sqrt,ln:Math.log,log:Math.log10,sin:Math.sin,cos:Math.cos,tan:Math.tan,sec:x=>1/Math.cos(x),csc:x=>1/Math.sin(x),cot:x=>1/Math.tan(x)};
  const UNIT=/([\d)])\s*(years?|days?|hours?|minutes?|mins?|seconds?|sec|s|m|cm|km|mg|g|feet|ft|acres?|dollars?|seats?|terms?|ways?|degrees?|db)$/;
  /* one spelling for everything */
  function tidy(s){s=String(s).toLowerCase().replace(/х/g,"x").replace(/у/g,"y").replace(/ˆ|\*\*/g,"^");
    for(let i=0;i<6;i++)s=s.replace(/\{\{([^{}|]*)\|([^{}]*)\}\}/g,"(($1)/($2))").replace(/√\{([^{}]*)\}/g,"sqrt($1)").replace(/\^\{([^{}]*)\}/g,"^($1)").replace(/_\{([^{}]*)\}/g,"_$1");
    return s.replace(/√\s*\(/g,"sqrt(").replace(/√\s*(\d+|[a-z])/g,"sqrt($1)").replace(/⁻¹/g,"").replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>"^("+[...m].map(c=>c==="⁻"?"-":"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("")+")").replace(/[−–]/g,"-").replace(/\+\s*-\s*(?=\d*i\b)/g,"±").replace(/\+\/-/g,"±").replace(/[·×]/g,"*").replace(/÷/g,"/").replace(/π/g," pi ").replace(/∞|\binfinity\b|\binfty\b/g," inf ")
      .replace(/≤|=</g,"<=").replace(/≥|=>/g,">=").replace(/[$°✓]/g,"").replace(/(\d),(?=\d{3}(?!\d))/g,"$1").replace(/([)\]])\s*(?:∪|u|or)\s*([(\[])/g,"$1;$2").replace(/\s+(or|and)\s+/g,";").replace(/\s+/g," ").trim().replace(/\.$/,"")}
  function split(s){const out=[];let d=0,c="";for(const ch of s){if("([{".includes(ch))d++;if(")]}".includes(ch))d--;if((ch===","||ch===";")&&d<=0){out.push(c.trim());c=""}else c+=ch}out.push(c.trim());return out.filter(Boolean)}
  /* small calculator: text -> function of the letters in it, or null */
  function comp(src){let p=0;const s=src;
    const ws=()=>{while(s[p]===" ")p++},pk=()=>{ws();return s[p]},fnAt=()=>{ws();const m=/^(sqrt|ln|log|sin|cos|tan|sec|csc|cot)/.exec(s.slice(p));return m&&m[1]};
    const no=()=>{throw 0};
    function expr(){let a=term();for(;;){const c=pk();if(c!=="+"&&c!=="-")return a;p++;const l=a,r=term();a=c==="+"?e=>l(e)+r(e):e=>l(e)-r(e)}}
    function term(){let a=un();for(;;){const c=pk();if(c==="*"||c==="/"){p++;const l=a,r=un();a=c==="*"?e=>l(e)*r(e):e=>l(e)/r(e)}else if(c&&/[\d.a-z(]/.test(c)){const l=a,r=pow();a=e=>l(e)*r(e)}else return a}}
    function un(){const c=pk();if(c==="-"){p++;const r=un();return e=>-r(e)}if(c==="+"){p++;return un()}return pow()}
    function pow(){let a=post();if(pk()==="^"){p++;const l=a,r=un();a=e=>Math.pow(l(e),r(e))}return a}
    function post(){let a=atom();while(pk()==="!"){p++;const l=a;a=e=>{let n=l(e),r=1;if(n<0||n>170||n%1)return NaN;for(;n>1;n--)r*=n;return r}}return a}
    function atom(){const c=pk();if(!c)no();
      if(c==="("){p++;const r=expr();if(pk()!==")")no();p++;return r}
      const m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(p));if(m){p+=m[0].length;const v=+m[0];return()=>v}
      const f=fnAt();if(f){p+=f.length;let base=null,ex=null;if(s[p]==="_"){p++;const b=/^(\d+|[a-z])/.exec(s.slice(p));if(!b)no();p+=b[0].length;base=/\d/.test(b[0])?+b[0]:0;if(!base)no()}if(pk()==="^"){p++;ex=un1()}
        let g;if(pk()==="(")g=atom();else{g=pow();while(pk()&&/[\d.a-z]/.test(pk())&&!fnAt()){const l=g,r=pow();g=e=>l(e)*r(e)}}
        const h=FN[f];return e=>{let v=h(g(e));if(base)v=Math.log(g(e))/Math.log(base);return ex?Math.pow(v,ex(e)):v}}
      if(s.startsWith("pi",p)){p+=2;return()=>Math.PI}if(s.startsWith("inf",p)){p+=3;return()=>Infinity}
      if(/[a-z]/.test(c)){p++;if(s[p]==="_")no();return c==="e"?()=>Math.E:e=>e(c)}return no()}
    function un1(){if(pk()==="-"){p++;const r=atom();return e=>-r(e)}return atom()}
    const r=expr();if(pk())no();return r}
  const words=s=>/[a-z]{3,}/.test(s.replace(/sqrt|ln|log|sin|cos|tan|sec|csc|cot|pi|inf/g," "));
  const flat=s=>s.replace(/\s+/g,"");
  function exprEq(a,b){if(flat(a)===flat(b))return true;a=a.replace(UNIT,"$1");b=b.replace(UNIT,"$1");if(words(a)||words(b))return false;let f,g;try{f=comp(a);g=comp(b)}catch(e){return false}
    let n=0;for(const t of [1.37,2.71,3.93,6.21,.63,-1.73,-4.19]){const env=c=>t*(1+.137*(c.charCodeAt(0)%11)),u=f(env),v=g(env);if(isNaN(u)&&isNaN(v))continue;if(u===v){n++;continue}if(!(Math.abs(u-v)<=1e-9*Math.max(1,Math.abs(u),Math.abs(v))))return false;n++}
    return n>1}
  const tup=s=>{const m=/^([(\[{])(.*)([)\]}])$/.exec(s);if(!m)return null;const q=split(m[2]);return q.length>1?{b:m[1]+m[3],q}:null};
  const pre=s=>{const m=/^([^=<>]*)=(?!=)(.*)$/.exec(s);return m?{p:flat(m[1]),e:m[2].trim()}:{p:"",e:s}};
  const ineq=s=>{const m=/^([^<>]+)(<=|>=|<|>)([^<>]+)$/.exec(s);if(!m)return null;const a=flat(m[1]),b=flat(m[3]);if(/^[a-z]$/.test(a))return{v:a,o:m[2],e:m[3].trim()};if(/^[a-z]$/.test(b))return{v:b,o:m[2].replace(/[<>]/,c=>c==="<"?">":"<"),e:m[1].trim()};return null};
  function partEq(a,b){if(/[<>]/.test(a.e+b.e)){if(flat(a.e)===flat(b.e))return true;const x=ineq(a.e),y=ineq(b.e);return !!(x&&y&&x.v===y.v&&x.o===y.o&&exprEq(x.e,y.e))}
    if(words(b.p)&&a.p!==b.p)return false;
    if(a.p&&b.p&&a.p!==b.p&&a.p.length===1&&b.p.length===1)return false;
    const x=tup(a.e),y=tup(b.e);if(x||y)return !!(x&&y&&x.b===y.b&&x.q.length===y.q.length&&x.q.every((v,i)=>exprEq(v,y.q[i])));
    return exprEq(a.e,b.e)}
  function parts(s){let last="";return split(s).flatMap(x=>(x.split("±").length===2?[x.replace("±","+"),x.replace("±","-")]:[x])).map(x=>{const q=/[<>]/.test(x)?{p:"",e:x}:pre(x);if(q.p)last=q.p;else q.p=last;return q})}
  function listEq(t,r){const A=parts(t),B=parts(r);if(!A.length||A.length!==B.length)return false;
    if(B.every(x=>x.p===B[0].p)){const left=B.slice();return A.every(x=>{const i=left.findIndex(y=>partEq(x,y));if(i<0)return false;left.splice(i,1);return true})}
    return A.every((x,i)=>partEq(x,B[i]))}
  const none=()=>NaN;
  /* a typed decimal close to the exact value: maybe only rounded */
  const round=(u,v)=>u!==v&&Math.abs(u-v)<=.02*Math.abs(v)&&!(Number.isInteger(u)&&Number.isInteger(Math.round(v*1e9)/1e9));
  /* both sides are plain maths, so "not the same" really means wrong. Close decimals are left to the person. */
  function known(typed,right){try{const raw=String(right);if(/\n|\(a\)/.test(raw))return false;
      const read=s=>{const t=tidy(s);if(!t||/[<>|]/.test(t))throw 0;return parts(t).map(q=>{const e=q.e.replace(UNIT,"$1");if(words(e)||words(q.p))throw 0;const u=tup(e);(u?u.q:[e]).forEach(comp);return{e,u}})};
      const A=read(typed),B=read(raw.replace(/\s*\([^()]*[A-Za-z]{3,}[^()]*\)\s*$/,"").split("→").pop().split("≈")[0]);
      if(A.some(x=>x.u)!==B.some(x=>x.u))return false;
      return !A.some(x=>!x.u&&/^-?[\d.]+$/.test(flat(x.e))&&B.some(y=>{if(y.u)return false;const u=comp(x.e)(none),v=comp(y.e)(none);return round(u,v)}))}catch(e){return false}}
  const eq=(typed,right)=>{try{
    if(!String(typed).trim())return false;const t=tidy(typed),raw=String(right),c=[raw];
    if(!/\n|\(a\)/.test(raw)){const b=raw.replace(/\s*\([^()]*[A-Za-z]{3,}[^()]*\)\s*$/,"");c.push(b);
      const w=/^(yes|no|even|odd|neither|decay|growth|cross)(?=$|\s*[,(:])/.exec(tidy(raw)),v=/^[a-z]+/.exec(t);if(w&&v&&w[1]===v[0]&&(t===w[1]||/^[a-z]+[ ,;(]/.test(t)))return true;
      const z=b.split("→").pop();c.push(z);z.split("≈").forEach(y=>{c.push(y);const e=y.split("=");if(e.length>1&&!/[,;]| or |<|>|≤|≥/.test(y.replace(/\d,\d{3}/g,""))&&!words(tidy(y))&&!/^\s*[a-zA-Z]\s*$/.test(e[e.length-2]))c.push(e.pop())})}
    const u=tup(tidy(raw)),T=parts(t);if(u&&u.b==="()"&&T.length===u.q.length&&T.every((x,i)=>x.p==="xyz"[i]&&exprEq(x.e,u.q[i])))return true;
    return c.some(r=>r.trim()&&listEq(t,tidy(r)))}catch(e){return false}};
  eq.known=known;
  /* ---- short answers of the finals ---- */
  /* the maths in a sentence: "6 cakes and 4 pies: 46" -> 6;4;46 */
  const plain=s=>tidy(s).replace(/(\d)\s*(?:cm|km|ft|m)\^\(?2\)?/g,"$1").replace(/ by /g,";").replace(/\b[xy]-?\s*intercepts?\b/g,";").replace(/\bv\s*(?=\()/g,";").replace(/\b(pies?|costs?|at|is|so|va|ha|ft|km|are|for|to|the|of|in)\b/g,";").replace(/[a-z]{2,}/g,w=>words(w)?";":w).replace(/:/g,";").replace(/(\d)\s+(?=[\d.]|[a-z]\s*=)/g,"$1;").replace(/\(([a-d])\)\s*/g,";").replace(/(^|[\s;,\d])([a-d])\)\s*/g,"$1;").replace(/(\d)\s*[hl](?=\s*(?:[;,]|$))/g,"$1").replace(/\((-?[\d.]+),\s*(-?[\d.]+)\)\s+(?=\d)/g,"$1;$2;");
  const nums=p=>parts(p).flatMap(q=>{const u=/[<>]/.test(q.e)?null:tup(q.e);return u&&u.b==="()"?u.q:[q.e]}).map(e=>comp(e.replace(UNIT,"$1"))(none));
  const near=(u,v)=>Math.abs(u-v)<=1e-9*Math.max(1,Math.abs(v));
  /* 1 right, 0 wrong, null = a person has to compare */
  /* only a dash = "I don't know". -5 is still a number. */
  eq.idk=t=>/^\s*[-−–—](\s*[-−–—])*\s*$/.test(t||"");
  eq.judge=(typed,x)=>{if(eq.idk(typed))return 0;const A=(window.ACC||{})[x.id];
    /* "6,8,820" is three numbers here, not 8,820 */
    if(A&&A.list&&!x.cm&&/\d,\d{3}(?!\d)/.test(typed)&&eq.judge(String(typed).replace(/,/g," ; "),Object.assign({},x,{cm:1}))===1)return 1;if(A&&A.div)typed=String(typed).replace(/(^|[^a-z])(?:remainder|rem|r)\.?(?:\s*\(x\))?\s*(?:is|[:=])?\s*(?=[-−–+\d(x{.])/gi,"$1, ").replace(/^\s*(?:quotient|q)(?:\s*\(x\))?\s*(?:is|[:=])?\s*/i,"").replace(/[,;]\s*,/g,",");if(!A)return eq(typed,x.a)?1:known(typed,x.a)?0:null;
    if(A.has&&A.has.test(typed))return 1;
    try{const p=plain(typed),alts=[x.a].concat(A.any||[]);
      if(alts.some(a=>eq(typed,a)||(p.trim()&&eq(p,a))))return A.form&&!A.form.test(flat(tidy(typed)).replace(/^[^=]*=/,""))?null:1;
      let N=null;try{N=nums(p)}catch(e){}
      if(N&&N.length&&N.every(v=>!isNaN(v))){const L=A.list||[];if(L.some(l=>l.length===N.length&&l.every((v,i)=>near(N[i],v))))return 1;
        const so=a=>a.slice().sort((a,b)=>a-b);if(!A.strict&&L.some(l=>l.length===N.length&&so(l).every((v,i)=>near(so(N)[i],v))))return null}
      if(A.soft)return null;
      const B=parts(p);if(!B.length||!B.every(q=>{if(/[<>]/.test(q.e))return !!ineq(q.e);const u=tup(q.e);(u?u.q:[q.e]).forEach(e=>comp(e.replace(UNIT,"$1")));return true}))return null;
      /* a rounded decimal of the right answer is not called wrong */
      if(N&&!/[+*/^a-z(]/.test(p.replace(/[a-z]\s*=/g,""))&&alts.some(a=>{try{const v=nums(plain(a));return v.length===N.length&&v.every((y,i)=>near(N[i],y)||round(N[i],y))&&v.some((y,i)=>round(N[i],y))}catch(e){return false}}))return null;
      return 0}catch(e){return null}};
  return eq})();

/* ---------- the review of one question ---------- */
const AZ="ABCDE";
const stepsOf=x=>(DET[x.id]&&DET[x.id].s)||(x.steps&&x.steps.length?x.steps:x.w?[x.w]:[]);
/* r: {pick} for multiple choice, {typed, blank, paper} for written ones */
function rvBody(x,r,ok,extra){const D=DET[x.id]||{},mc=x.k==="MC",why=mc&&!ok&&r.pick>=0?((D.n||[])[r.pick]||(x.n||[])[r.pick]||""):"";
  const you=mc?(r.pick>=0?`${AZ[r.pick]}. ${M(x.o[r.pick])}`:"left blank"):same.idk(r.typed)?"I don't know":r.typed?esc(r.typed):r.blank?"left blank":"on your paper";
  return `<div class="rvy ${ok?"ok":ok===null?"mid":"no"}"><small>Your answer</small><b>${you}</b>${why?`<p>${M(why)}</p>`:""}</div>${ok&&mc?"":`<div class="rvc"><small>Correct answer</small><b>${mc?`${AZ[x.ai]}. ${M(x.o[x.ai])}`:M(x.a)}</b></div>`}${extra||""}
  <div class="rvh">Step by step</div>${DIV.html(x.id)}<ol class="rvs">${stepsOf(x).map(s=>`<li class="${/^Trap:/.test(s)?"trp":""}">${M(s)}</li>`).join("")}</ol>`}

/* other right ways to write the answers of the finals.
   any = texts, list = numbers in this order, form = how it has to look, soft = never called wrong by the page */
window.ACC=(()=>{const A={};EXAMS.forEach((e,i)=>e.q.forEach((q,k)=>{if(q.t!=="MC")A[`e:${i}:${k}`]=Object.assign({},q.acc)}));const X=(id,o)=>Object.assign(A["e:"+id],o);
X("0:13",{form:/\/.*\//});X("0:14",{strict:1,any:["y = 2, x = 3"],list:[[3,2]]});X("0:16",{any:["sin x/cos x"],form:/^[^^]{1,16}$/});X("0:17",{list:[[6,4,46],[46,6,4]]});
X("1:10",{any:["2x^2 + x + 3, 1","2x^2 + x + 3 + 1/(x − 2)"]});X("1:13",{any:["y = −(x + 2)^2 + 5, (−∞, 5]","−(x + 2)^2 + 5, y ≤ 5"]});X("1:14",{any:["135, 225"]});X("1:15",{list:[[1,1,2]]});
X("1:17",{list:[[40,20,16000],[16000,40,20]]});X("1:18",{list:[[100,25],[25,100]]});X("1:19",{any:["80(1/2)^{t/6}, 24","24, 80(1/2)^{t/6}"]});
X("2:9",{any:["(−∞, −1] ∪ [4, ∞)"]});X("2:10",{any:["(3, −4), (1, 0), (5, 0)"],list:[[3,-4,1,5],[3,-4,5,1],[1,5,3,-4]]});X("2:11",{soft:1,any:["(3, 1/2), x = −1, y = 0","x = −1, y = 0, (3, 1/2)"]});X("2:14",{form:/\/.*\//});
X("2:17",{list:[[144,5],[144,2,5],[2,144,5]]});X("2:18",{list:[[40,60]]});
X("3:10",{soft:1,any:["√{x − 4}, [4, ∞), √x − 4","√{x − 4}, x ≥ 4, √x − 4"]});X("3:11",{form:/^[^^]*$/});X("3:12",{form:/^[^/]*$/});X("3:15",{has:/no\s+sol|none|inconsistent|parallel|empty|∅/i});X("3:16",{form:/^1$/});
X("3:17",{list:[[9,3,1],[3,1,9]]});X("3:19",{list:[[676000,468000]]});
return A})();
