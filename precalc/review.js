"use strict";
/* Typed answers (does "3/4" equal {{3|4}}?) and the review that is shown after Submit. */
const same=(()=>{
  const FN={sqrt:Math.sqrt,ln:Math.log,log:Math.log10,sin:Math.sin,cos:Math.cos,tan:Math.tan,sec:x=>1/Math.cos(x),csc:x=>1/Math.sin(x),cot:x=>1/Math.tan(x)};
  const UNIT=/([\d)])\s*(years?|days?|hours?|minutes?|mins?|seconds?|sec|s|m|cm|km|mg|g|feet|ft|acres?|dollars?|seats?|terms?|ways?|degrees?|db)$/;
  /* one spelling for everything */
  function tidy(s){s=String(s).toLowerCase();
    for(let i=0;i<6;i++)s=s.replace(/\{\{([^{}|]*)\|([^{}]*)\}\}/g,"(($1)/($2))").replace(/√\{([^{}]*)\}/g,"sqrt($1)").replace(/\^\{([^{}]*)\}/g,"^($1)").replace(/_\{([^{}]*)\}/g,"_$1");
    return s.replace(/√\s*\(/g,"sqrt(").replace(/√\s*(\d+|[a-z])/g,"sqrt($1)").replace(/⁻¹/g,"").replace(/²/g,"^2").replace(/³/g,"^3").replace(/[−–]/g,"-").replace(/\+\s*-\s*(?=\d*i\b)/g,"±").replace(/\+\/-/g,"±").replace(/[·×]/g,"*").replace(/÷/g,"/").replace(/π/g," pi ").replace(/∞|\binfinity\b|\binfty\b/g," inf ")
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
  function partEq(a,b){if(/[<>]/.test(a.e+b.e))return flat(a.e)===flat(b.e);
    if(words(b.p)&&a.p!==b.p)return false;
    if(a.p&&b.p&&a.p!==b.p&&a.p.length===1&&b.p.length===1)return false;
    const x=tup(a.e),y=tup(b.e);if(x||y)return !!(x&&y&&x.b===y.b&&x.q.length===y.q.length&&x.q.every((v,i)=>exprEq(v,y.q[i])));
    return exprEq(a.e,b.e)}
  function parts(s){let last="";return split(s).flatMap(x=>(x.split("±").length===2?[x.replace("±","+"),x.replace("±","-")]:[x])).map(x=>{const q=/[<>]/.test(x)?{p:"",e:x}:pre(x);if(q.p)last=q.p;else q.p=last;return q})}
  function listEq(t,r){const A=parts(t),B=parts(r);if(!A.length||A.length!==B.length)return false;
    if(B.every(x=>x.p===B[0].p)){const left=B.slice();return A.every(x=>{const i=left.findIndex(y=>partEq(x,y));if(i<0)return false;left.splice(i,1);return true})}
    return A.every((x,i)=>partEq(x,B[i]))}
  /* both sides are plain maths, so "not the same" really means wrong. Close decimals are left to the person. */
  function known(typed,right){try{const raw=String(right);if(/\n|\(a\)/.test(raw))return false;
      const read=s=>{const t=tidy(s);if(!t||/[<>|]/.test(t))throw 0;return parts(t).map(q=>{const e=q.e.replace(UNIT,"$1");if(words(e)||words(q.p))throw 0;const u=tup(e);(u?u.q:[e]).forEach(comp);return{e,u}})};
      const A=read(typed),B=read(raw.replace(/\s*\([^()]*[A-Za-z]{3,}[^()]*\)\s*$/,"").split("→").pop().split("≈")[0]);
      if(A.some(x=>x.u)!==B.some(x=>x.u))return false;
      const none=()=>NaN;return !A.some(x=>!x.u&&B.some(y=>{if(y.u)return false;const u=comp(x.e)(none),v=comp(y.e)(none);return u!==v&&Math.abs(u-v)<=.02*Math.abs(v)}))}catch(e){return false}}
  const eq=(typed,right)=>{try{
    if(!String(typed).trim())return false;const t=tidy(typed),raw=String(right),c=[raw];
    if(!/\n|\(a\)/.test(raw)){const b=raw.replace(/\s*\([^()]*[A-Za-z]{3,}[^()]*\)\s*$/,"");c.push(b);
      const w=/^(yes|no|even|odd|neither|decay|growth|cross)(?=$|\s*[,(:])/.exec(tidy(raw)),v=/^[a-z]+/.exec(t);if(w&&v&&w[1]===v[0]&&(t===w[1]||/^[a-z]+[ ,;(]/.test(t)))return true;
      const z=b.split("→").pop();c.push(z);z.split("≈").forEach(y=>{c.push(y);const e=y.split("=");if(e.length>1&&!/[,;]| or |<|>|≤|≥/.test(y.replace(/\d,\d{3}/g,""))&&!words(tidy(y))&&!/^\s*[a-zA-Z]\s*$/.test(e[e.length-2]))c.push(e.pop())})}
    const u=tup(tidy(raw)),T=parts(t);if(u&&u.b==="()"&&T.length===u.q.length&&T.every((x,i)=>x.p==="xyz"[i]&&exprEq(x.e,u.q[i])))return true;
    return c.some(r=>r.trim()&&listEq(t,tidy(r)))}catch(e){return false}};
  eq.known=known;return eq})();

/* ---------- the review of one question ---------- */
const AZ="ABCDE";
const stepsOf=x=>(DET[x.id]&&DET[x.id].s)||(x.steps&&x.steps.length?x.steps:x.w?[x.w]:[]);
/* r: {pick} for multiple choice, {typed, blank, paper} for written ones */
function rvBody(x,r,ok){const D=DET[x.id]||{},mc=x.k==="MC",why=mc&&!ok&&r.pick>=0?((D.n||[])[r.pick]||(x.n||[])[r.pick]||""):"";
  const you=mc?(r.pick>=0?`${AZ[r.pick]}. ${M(x.o[r.pick])}`:"left blank"):r.typed?esc(r.typed):r.blank?"left blank":"on your paper";
  return `<div class="rvy ${ok?"ok":ok===null?"mid":"no"}"><small>Your answer</small><b>${you}</b>${why?`<p>${M(why)}</p>`:""}</div>${ok&&mc?"":`<div class="rvc"><small>Correct answer</small><b>${mc?`${AZ[x.ai]}. ${M(x.o[x.ai])}`:M(x.a)}</b></div>`}
  <div class="rvh">Step by step</div><ol class="rvs">${stepsOf(x).map(s=>`<li class="${/^Trap:/.test(s)?"trp":""}">${M(s)}</li>`).join("")}</ol>`}
