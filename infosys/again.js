"use strict";
/* Repeating a question in other words. VR (data15.js and later) has other versions of a question: same idea, new situation or new numbers.
   VF[id] = [the question itself, version 1, version 2]. Results are always saved under the id of the first one; r.f says which version was answered last.
   A question that was answered before comes back in the next version. A missed one is fixed only when two different versions in a row are right. */
const VF={},bid=it=>it.base||it.id;
{const mk=(b,q,f)=>{const x={id:b.id+"~"+f,base:b.id,ver:f,t:b.t,l:b.l,q:q[0]};["h","v","s","xw","lo"].forEach(k=>{if(b[k])x[k]=b[k]});
  if(Array.isArray(q[1])){x.k="mc";x.o=q[1].map(o=>o.replace(/^\*/,""));x.a=q[1].map((o,j)=>o[0]==="*"?j:-1).filter(j=>j>=0);x.e=q[2]}
  else{x.k="fill";x.f=q[1].slice(1).split("|");if(q[2][0]==="!"){x.no=q[2].slice(1).split("|");x.e=q[3]}else x.e=q[2]}return x};
 const add=(id,L)=>{if(IT[id])VF[id]=[IT[id],...L.map((q,i)=>mk(IT[id],q,i+1))]};
 for(const k in VR)LOI[k]?VR[k].forEach((L,i)=>add(LOI[k].ids[i],L)):add(k,VR[k])}
/* With more than three versions the first one, which is known best, is not asked again */
const nextV=(id,f)=>{const V=VF[id],n=V.length;return V[n>3?f%(n-1)+1:(f+1)%n]};
/* one entry of a practice round. miss = the last answer to it was wrong */
function entry(it){const id=bid(it),r=lastOf(id);if(!r||!VF[id])return{it};return{it:nextV(id,r.f||0),miss:!r.ok}}
/* after each answer in practice. again = asked once more after a mistake, conf = the second right answer in a row that is needed */
function drCheck(x,r){const it=x.it,id=bid(it),V=VF[id],f=it.ver||0,first=!x.again&&!x.conf,more=o=>DR.L.splice(o.conf?DR.i+1:DR.L.length,0,Object.assign({it:V?nextV(id,f):it},o));
  if(first){DR.st=r.ok?DR.st+1:0;if(r.ok)DR.ok++;else DR.bad.push(it)}
  if(!V){if(first){rec(id,r.ok,r.ms);if(!r.ok)more({again:1})}return""}
  if(!r.ok){rec(id,0,r.ms,f);if(first){more({again:1});return""}return(x.conf?"So this idea is not fixed yet. It":"This idea")+" stays in your mistakes. Next time you get a different question about it."}
  if(x.miss||x.again){const o=lastOf(id);if(o){o.f=f;save()}more({conf:1});return"Now one more question about the same idea, but a different one. If it is right too, this mistake is fixed."}
  rec(id,1,r.ms,f);if(x.conf){DR.fix=(DR.fix||0)+1;return"✓ Fixed: two different questions about this idea were right."}return""}
const drTag=x=>{const V=VF[bid(x.it)];return x.conf?" · same idea, second check":x.again?V?" · same idea, new question":" · once more":x.miss?" · missed before, new question":""};
const drFix=()=>DR.fix?`<p>🔁 ${DR.fix} mistake${DR.fix>1?"s":""} fixed with two different questions${DR.fix>1?" each":""}.</p>`:"";

/* "Right, but not sure": the answer counts as a wrong one. Everything that the right answer changed is put back first, so a second tap takes the mark away again */
const DBT=on=>on?"🤔 Not sure ✓ counts as a mistake":"🤔 Right, but not sure";
function drAns(x,r){const t=x.it.t,s=AQ.snap;if(!s)AQ.snap={st:JSON.stringify(S.stat[t]||null),D:{L:DR.L.slice(),bad:DR.bad.slice(),ok:DR.ok,st:DR.st,fix:DR.fix}};
  else{const o=JSON.parse(s.st);if(o)S.stat[t]=o;else delete S.stat[t];Object.assign(DR,s.D,{L:s.D.L.slice(),bad:s.D.bad.slice()})}return drCheck(x,r)}
function qDoubt(){if(!AQ||!AQ.done||!AQ.doubt||!AQ.res.ok)return;const on=AQ.dbt=!AQ.dbt,note=AQ.doubt(on),b=$("ds"),n=document.querySelector("#fb .nt");if(n)n.remove();if(note)b.insertAdjacentHTML("beforebegin",`<p class="nt">${note}</p>`);b.setAttribute("aria-pressed",on);b.textContent=DBT(on);const g=$("go");g.textContent=AQ.last&&AQ.last()?"Finish":"Next →";g.focus({preventScroll:true})}
/* the same mark in the report of a final or trial. x.u[i] = when the mark was saved, so taking it away never hides a newer mistake */
function exDoubt(v,i,b){const x=S.ex[v],[id,f]=x.ids[i].split("~"),r=lastOf(id),on=!(x.u&&x.u[i]);x.u=x.u||x.ids.map(()=>0);if(on){rec(id,0,r?r.t*1e3:0,+f||0);x.u[i]=lastOf(id).d}else{if(r&&r.d===x.u[i])rec(id,1,r.t*1e3,+f||0);x.u[i]=0}save();b.setAttribute("aria-pressed",on);b.textContent=DBT(on);$("su"+i).textContent=on?"🤔 ":"";$("mb").innerHTML=exMine(v)}
const exBad=v=>mxOf(v)?mxBad(mxOf(v)):S.ex[v].ids.filter(id=>{const r=lastOf(id);return r&&!r.ok});
function exRedo(v){if(mxOf(v))return mxRedo(mxOf(v));const L=shuf(exBad(v)).map(i=>IT[i]);if(L.length)startDr(L,[...new Set(L.map(x=>x.t))])}
const exMine=v=>{const n=exBad(v).length;return n?`<button class="pri w" onclick="exRedo('${v}')">🔁 Only my mistakes (${n})</button><p class="small">${mxOf(v)?`All open mistakes from ${mxN(mxOf(v))}, also the ones you were not sure about. You get a different question for each one.`:"What you missed here, and what you were not sure about."}</p>`:""};
