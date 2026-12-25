"use strict";
/* Optional trials that mix all weeks so far: "w10" = weeks 8, 9 and 10, "w7" = weeks 1-7. 25 questions and 50 minutes, like the final.
   They use the questions of the week tests. One that was answered before comes in another version, and its id is saved as "id~version" */
const MXW=[9,10,11,12,13,14,15,7],mxR=n=>LOW.filter(W=>n<8?W.w<8:W.w>7&&W.w<=n),mxN=n=>`Weeks ${n<8?1:8}–${n}`,mxOf=v=>/^w\d+$/.test(v)?+v.slice(1):0;
const OWK={};LOW.forEach(W=>W.L.forEach(o=>o.ids.forEach(id=>{OWK[id]=W.w})));
/* what was wrong last time, in all weeks of this trial */
const mxBad=n=>mxR(n).flatMap(W=>W.L.flatMap(o=>o.ids)).filter(id=>{const r=lastOf(id);return r&&!r.ok});
/* every week gets the same share and the newest weeks get the rest. Missed and new questions come first, and both questions of one outcome only when there is no other. 7 of the 25 are fill-in. v = the version that comes now: it can be of the other type */
function mxIds(n){const now={},v=id=>{const r=lastOf(id);return now[id]=now[id]||(r&&VF[id]?nextV(id,r.f||0):IT[id])},W=mxR(n),N=25,out=[],Q=W.map((_,i)=>Math.floor(N/W.length)+(i>=W.length-N%W.length?1:0)),fl=W.map(()=>0);
  shuf(W.map((_,i)=>i)).concat(...Array(6).fill(W.map((_,i)=>i))).forEach(i=>{const has=W[i].L.flatMap(o=>o.ids).filter(id=>v(id).k==="fill").length;if(fl.reduce((a,b)=>a+b,0)<7&&fl[i]<has&&fl[i]<Q[i])fl[i]++});
  W.forEach((w,i)=>{const used={},C=w.L.flatMap(o=>o.ids.map(id=>{const r=lastOf(id);return{id,o:o.key,k:v(id).k,s:(r?r.ok?1.2:0:.3)+Math.random()}})),take=(f,m)=>{for(let j=0;j<m;j++){const x=C.filter(x=>!x.u&&f(x)).sort((a,b)=>a.s+3*(used[a.o]||0)-b.s-3*(used[b.o]||0))[0];if(!x)return m-j;x.u=1;used[x.o]=(used[x.o]||0)+1;out.push(x.id)}return 0};
    const rest=take(x=>x.k==="fill",fl[i])+take(x=>x.k==="mc",Q[i]-fl[i]);if(rest)take(()=>true,rest)});
  return shuf(out).map(id=>v(id).id)}
const mxRedo=n=>{const b=mxBad(n);if(b.length){const L=shuf(b).map(i=>IT[i]);startDr(L,[...new Set(L.map(x=>x.t))],0,n)}};
const mxBtn=n=>{const b=mxBad(n).length;return b?`<button onclick="mxRedo(${n})">🔁 Only my mistakes (${b})</button>`:""};
const mxCard=n=>{if(!MXW.includes(n))return"";const x=S.ex["w"+n],on=S.run&&S.run.v==="w"+n;return`<h2 class="sec" id="mx">Trial: ${mxN(n)} · optional</h2><div class="card"><div class="row"><b>${mxN(n)} mixed in one exam</b><span class="push small">${x?`best ${x.best} / 25`:"not tried"}</span></div><p class="small">You do not have to do this. 25 questions in 50 minutes, about 7 of them fill in, and answers only at the end, like the final. Questions that you have answered before come back as different ones.</p><div class="row"><button class="pri" onclick="${on?"go('#/x')":`startEx('w${n}',this)`}">${on?"Continue the trial":"⏱ Start the trial"}</button>${x?`<button onclick="go('#/r/w${n}')">See my answers</button>`:""}${mxBtn(n)}</div></div>`};
const mxGo=n=>{go("#/w/"+n);setTimeout(()=>{const e=$("mx");if(e)e.scrollIntoView({block:"start"})},80)};
const mxList=()=>`<h2 class="sec">Trials that mix the weeks · optional</h2><div class="card"><p class="small">You do not have to do these. Finished weeks 8 and 9, and now week 10? Its trial has questions from all three.</p>${MXW.map(n=>{const x=S.ex["w"+n];return`<button class="mxb" onclick="mxGo(${n})"><span>${mxN(n)}</span><small>${x?`best ${x.best} / 25`:"not tried"}</small></button>`}).join("")}</div>`;
/* the end of a round with the mistakes of a trial */
function mxEnd(){const n=DR.tr;return`<div class="card ctr"><h1>${DR.ok} of ${DR.n} right</h1><p>Mistakes from ${mxN(n)}</p>${drFix()}</div>${DR.bad.length?`<h2 class="sec">Look at these again</h2>${DR.bad.map(x=>`<div class="card slim"><b>${md(x.q)}</b><p class="gr">${md(nice(x))}</p><small>${md(x.e)}</small></div>`).join("")}`:""}<div class="row">${mxBtn(n)}<button onclick="mxGo(${n})">Back to the trial</button></div>`}
