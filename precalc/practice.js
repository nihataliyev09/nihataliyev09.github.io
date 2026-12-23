"use strict";
/* Finals and question sets (answers first, one Submit at the end), weak list, formula trainer, plan. Uses the helpers from index.html. */
const T$=id=>TOPICS.find(x=>x.id===id)||{id,t:id,ic:"•"};
const ptsOf=ids=>Math.round(ids.reduce((s,t)=>s+(WT[t]||0),0));
const byPts=a=>a.slice().sort((x,y)=>(WT[y]||0)-(WT[x]||0));
/* two-tap buttons instead of a browser pop-up */
function arm(b,txt){if(b.dataset.arm)return true;const old=b.textContent;b.dataset.arm=1;b.textContent=txt;setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent=old}},3500);return false}

/* ---------- small celebrations ---------- */
function toast(t){let e=document.getElementById("toast");if(!e){e=document.createElement("div");e.id="toast";e.setAttribute("role","status");document.body.appendChild(e)}e.textContent=t;e.classList.remove("on");void e.offsetWidth;e.classList.add("on")}
function party(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const b=document.createElement("div");b.className="party";b.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${["#ffb703","#4cc9f0","#52e0a0","#e0409a","#b388ff"][i%5]};animation-delay:${(Math.random()*.5).toFixed(2)}s;--r:${Math.round(Math.random()*720-360)}deg;--x:${Math.round(Math.random()*160-80)}px"></i>`).join("");document.body.appendChild(b);setTimeout(()=>b.remove(),3200)}
function becameReady(t){toast(`✓ ${T$(t).t}: Ready`);party()}

/* ---------- papers: finals and question sets. Nothing is marked before Submit ---------- */
const EX=()=>window.EXAMS||[];
const MAXP=q=>q.t==="MC"?1:q.t==="SR"?2:3;
const fixSt=s=>{["a","g","w","f","ms","am","bl","un","ov"].forEach(k=>s[k]=s[k]||{});return s};
const exSt=i=>fixSt(S.exam[i]=S.exam[i]||{});
const live=st=>st.m==="x"&&!st.end; /* the clock is running */
const begun=st=>!st.end&&(live(st)||["a","w"].some(k=>Object.values(st[k]).some(v=>v!==""&&v!==undefined)));
const EXMS=80*60e3;
/* i = number of the final, or -1 for the question set */
const exItems=i=>EX()[i].q.map((q,k)=>({t:q.tag,id:`e:${i}:${k}`,k:q.t,q:q.q,o:q.o,ai:q.a,a:q.t==="MC"?null:q.a,w:q.w,steps:q.s,n:q.n,max:MAXP(q)}));
let SETC=null;
function setItems(){if(!S.set)return [];if(SETC&&SETC.s===S.set)return SETC.x;const m={};buildPool(TOPICS.map(t=>t.id),1).forEach(x=>m[x.id]=x);
  const x=S.set.q.map(([id,ord,again])=>{const y=m[id];if(!y)return null;const z=Object.assign({},y,{max:1,again});if(ord&&y.src){z.o=ord.map(i=>y.src.o[i]);z.n=ord.map(i=>y.src.n[i]);z.ai=ord.indexOf(0)}return z}).filter(Boolean);SETC={s:S.set,x};return x}
const P=i=>i<0?{x:setItems(),st:fixSt(S.set)}:{x:exItems(i),st:exSt(i)};
/* 1 = right, 0 = wrong or blank, null = the person has to compare it */
function mark(x,k,st){if(x.k==="MC")return st.a[k]===x.ai?1:0;const g=st.g[k];return g===undefined?null:g===x.max?1:0}
/* right, but the person was not sure: the points count, the topic does not */
const sure=(x,k,st)=>mark(x,k,st)===1&&!st.un[k];
/* answered and decided: only this says something about the topic */
const known=(x,k,st)=>x.k==="MC"?st.a[k]!==undefined:mark(x,k,st)!==null&&!st.bl[k];
const gotP=(x,k,st)=>x.k==="MC"?(st.a[k]===x.ai?x.max:0):st.g[k]||0;
const total=i=>{const {x,st}=P(i);return x.reduce((s,q,k)=>s+gotP(q,k,st),0)};
const score=i=>total(i);
const hasAns=(x,k,st)=>x.k==="MC"?st.a[k]!==undefined:!!(st.w[k]||"").trim()||st.f[k]===2||st.g[k]!==undefined;
function examsView(){
  return `<h2>📝 Practice finals</h2><p class="small">Same structure as the real final: 9 multiple choice (1 pt), 8 solution-required (2 pts), 3 applications (3 pts). 34 points, no calculator.</p>
  <div class="card"><b>How it works</b><p class="small" style="margin:.4em 0 0">Answer everything, then press <b>Submit</b> at the end. Only then you see your score, every mistake and how to solve it step by step.<br><b>Exam mode</b> has the 80-minute clock. It keeps running if you close the page.<br><b>No clock</b> is the same paper in your own time.</p></div>`+
  EX().map((e,i)=>[e,i]).sort((a,b)=>(a[0].lv||9)-(b[0].lv||9)).map(([e,i],j,all)=>{const r=exSt(i),used=begun(r),lv=live(r);return `${!e.lv&&(j===0||all[j-1][0].lv)?`<div class="sec">More practice</div><p class="small" style="margin:0 4px">More papers for practice. Your old results and open attempts are still here.</p>`:""}<div class="card ${e.lv?"lvc l"+e.lv:""}">${e.lv?`<div class="lvs" role="img" aria-label="Level ${e.lv} of 5">${[1,2,3,4,5].map(n=>`<i class="${n<=e.lv?"on":""}" style="height:${4+n*4}px"></i>`).join("")}<b>Level ${e.lv}</b></div>`:""}<div class="row"><b style="font-size:18px">${e.name}</b><span class="small" style="margin-left:auto">${r.best!==undefined?"best "+r.best+"/34":"not tried"}</span></div>${e.sub?`<div class="small">${e.sub}</div>`:""}${lv?`<p class="small" style="color:var(--a)">Exam in progress</p>`:""}<div class="row" style="margin-top:8px">${lv?`<button class="pri" onclick="go('#/e/${i}')">Continue the exam</button>`:`<button class="pri" onclick="startExam(${i},this)">⏱ Exam mode</button><button onclick="go('#/e/${i}')">${r.end?"See results":used?"Continue, no clock":"No clock"}</button>`}</div></div>`}).join("")}
function startExam(i,b){const st=exSt(i);if((st.end||begun(st))&&!arm(b,"Clears your old answers. Start?"))return;S.exam[i]={best:st.best,m:"x",t0:Date.now()};save();if(location.hash==="#/e/"+i)render();else go("#/e/"+i)}
let XIV=0;
function examTick(i){clearInterval(XIV);const st=exSt(i);if(!live(st))return;const f=()=>{const el=document.getElementById("tm");if(!el){clearInterval(XIV);return}const l=Math.max(0,Math.ceil((st.t0+EXMS-Date.now())/1000));el.textContent=`${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}`;el.classList.toggle("late5",l<300);if(!l){clearInterval(XIV);pSubmit(i)}};f();if(live(st))XIV=setInterval(f,500)}
function partOf(q){return q.k==="MC"?["Part A: multiple choice (1 pt each)","#4cc9f0"]:q.k==="SR"?["Part B: solution required (2 pts each)","#ffb703"]:["Part C: application and modelling (3 pts each)","#ff6b81"]}
function examView(i){const E=EX()[i];return E?paperView(i,E.name,`<a class="back" href="#/exams">← all finals</a>`):"<p>Not found</p>"}
const navCls=(x,k,st)=>{if(!st.end)return st.f[k]===1||st.fl&&st.fl[k]?"fl":hasAns(x,k,st)?"dn":"";const m=mark(x,k,st);return m===1?(st.un[k]?"ru":"r1"):m===0?"r0":"rq"};
function paperView(i,name,back){reJudge(i);
  const {x:L,st}=P(i),n=L.filter((x,k)=>hasAns(x,k,st)).length,all=L.reduce((s,x)=>s+x.max,0);
  let h=`${back}<div class="sticky"><div class="row"><h2 style="margin:0;font-size:20px">${name}</h2>${live(st)?`<span class="pill clock" id="tm">80:00</span>`:`<span class="pill" id="pcount" style="background:var(--card2);margin-left:auto">${st.end?`${total(i)} / ${all}`:`${n} of ${L.length} answered`}</span>`}</div>
  <div class="qnav">${L.map((x,k)=>`<button class="${navCls(x,k,st)}" id="qn${k}" onclick="qJump(${k})" aria-label="Question ${k+1}">${k+1}</button>`).join("")}</div></div>`;
  if(st.end)h+=i<0?setReport():examReport(i);
  else h+=`<p class="small">Nothing is marked until you press <b>Submit</b> at the end. Work on paper, then type your answer. Write x² as <b>x^2</b>. You can also write 3/4, sqrt(2), pi/3, or two answers like 2, −5. Type only <b>-</b> if you don't know.</p>`;
  let part="";
  L.forEach((x,k)=>{if(i>=0){const [lab,c]=partOf(x);if(lab!==part){part=lab;h+=`<div class="sec" style="color:${c}">${lab}</div>`}}h+=st.end?doneCard(i,x,k,st):askCard(i,x,k,st)});
  if(!st.end)h+=`<div class="card next"><b id="pleft">${leftTxt(L.length-n)}</b><p class="small" style="margin:.3em 0 .6em">After Submit you see the right answer and every step for each mistake.</p><button class="pri wide" id="psub" onclick="pTry(${i},this)">Submit</button></div>`;
  else if(i>=0)h+=`<div class="card"><button onclick="if(arm(this,'Tap again to clear all answers'))resetExam(${i})">Start this variant over</button></div>`;
  return h}
const leftTxt=n=>n?`${n} not answered yet`:"All answered";
function askCard(i,x,k,st){const fl=st.fl&&st.fl[k];
  return `<div class="card" id="xq${k}"><div class="row small"><span>Question ${k+1}${i<0?` · ${esc(T$(x.t).t)}`:""}</span><button class="mini" style="margin-left:auto" aria-pressed="${!!fl}" onclick="pFlag(${i},${k})">🚩 ${fl?"Come back":"Flag"}</button></div><div class="pq">${M(x.q)}</div>`+
   (x.k==="MC"?x.o.map((o,j)=>`<button class="mc ${st.a[k]===j?"sel":""}" aria-pressed="${st.a[k]===j}" onclick="pPick(${i},${k},${j})">${AZ[j]}. ${M(o)}</button>`).join("")
   :`<div class="pw"><input class="pin" aria-label="Your answer to question ${k+1}" placeholder="${ACC[x.id]&&!ACC[x.id].soft?"Answer, auto-checked":"Your answer"}" maxlength="160" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${esc(st.w[k]||"")}" oninput="pType(${i},${k},this)" onkeydown="if(event.key==='Enter')this.blur()"><button class="mini ${st.f[k]===2?"g":""}" aria-pressed="${st.f[k]===2}" onclick="pPaper(${i},${k})">${st.f[k]===2?"✓ On paper":"It is on paper"}</button></div><div class="small pwh">write x² as x^2</div>`)+`<button class="mini uns" aria-pressed="${!!st.un[k]}" onclick="pUns(${i},${k},this)">${UNS(st.un[k])}</button></div>`}
const UNS=v=>v?"🤔 ✓ Answered, but not sure":"🤔 Answered, but not sure";
function pUns(i,k,b){const {st}=P(i);if(st.end)return;st.un[k]=st.un[k]?0:1;save();b.textContent=UNS(st.un[k]);b.setAttribute("aria-pressed",!!st.un[k])}
function doneCard(i,x,k,st){const m=mark(x,k,st),un=m===1&&st.un[k],auto=x.k==="MC"||st.am[k],lost=x.max-gotP(x,k,st);
  const r={pick:st.a[k]===undefined?-1:st.a[k],typed:(st.w[k]||"").trim(),blank:st.bl[k]},idk=same.idk(r.typed),ov=st.ov[k];
  /* the page can be wrong about a typed answer: the person decides, and can take it back */
  const mine=x.k!=="MC"&&r.typed&&!idk&&(ov||m===0),own=!mine?"":ov?`<div class="own on"><b>✓ You marked it as correct</b><button onclick="pOwn(${i},${k})">↩ Undo</button></div>`:`<div class="own"><button class="g" onclick="pOwn(${i},${k})">✓ My answer was correct</button><span class="small">Same value, written differently? Check it and press this.</span></div>`;
  const body=rvBody(x,r,m===1?true:m===null?null:false,own);
  const learn=`<a class="rvl" href="#/t/${x.t}">Learn: ${esc(T$(x.t).t)} →</a>`;
  if(m===1&&auto&&!un)return `<details class="rvd" id="xq${k}"><summary><span class="rvt ok">✓</span><span class="small">${k+1}</span><span class="rvq">${M(x.q)}</span></summary><div class="in">${body}${learn}</div></details>`;
  const mk=x.k==="MC"||(idk&&m===0)?"":`<div class="rvg">${m===null?`<p><b>Compare it yourself.</b> ${r.typed?"What you typed does not match letter by letter. The same value in another form is right.":"Check your paper against the steps."}</p>`:""}<div class="row">${[["Got it",x.max,0],["Made it, but not sure",x.max,1],["Missed",0,0]].filter(z=>!mine||z[2]).map(([t,p,u])=>{const on=st.g[k]===p&&!!(p&&st.un[k])===!!u;return `<button class="${on?"pri":""}" aria-pressed="${on}" onclick="pGrade(${i},${k},${p},${u})">${t}</button>`}).join("")}</div>${x.max>1?`<div class="row" style="margin-top:8px"><span class="small">Only a part of it:</span>${Array.from({length:x.max-1},(_,p)=>`<button class="${st.g[k]===p+1?"pri":""}" aria-pressed="${st.g[k]===p+1}" onclick="pGrade(${i},${k},${p+1},0)">${p+1} pt${p?"s":""}</button>`).join("")}</div>`:""}${m===null?`<p class="small">Not sure keeps the points, but the question goes to your Weak list.</p>`:""}</div>`;
  return `<div class="card rv ${un?"uok":m===1?"ok":m===null?"mid":"no"}" id="xq${k}"><div class="row small"><span class="rvt ${un?"mid":m===1?"ok":m===null?"mid":"no"}">${un?"✓ Right, but not sure":m===1?"✓ Right":m===null?"Compare":m===0&&same.idk(r.typed)?"I don't know":r.blank||(x.k==="MC"&&r.pick<0)?"Not answered":gotP(x,k,st)?"Partly right":"✗ Wrong"}</span><span>Question ${k+1}</span>${i>=0&&lost&&m!==null?`<span style="margin-left:auto">−${lost} pt${lost>1?"s":""}</span>`:""}</div><div class="pq">${M(x.q)}</div>${body}${mk}${learn}</div>`}
/* small updates while working: no redraw, so the keyboard and the scroll position stay */
function pSync(i,k){const {x:L,st}=P(i),n=L.filter((x,k)=>hasAns(x,k,st)).length,b=document.getElementById("qn"+k),c=document.getElementById("pcount"),l=document.getElementById("pleft");if(b)b.className=navCls(L[k],k,st);if(c)c.textContent=`${n} of ${L.length} answered`;if(l)l.textContent=leftTxt(L.length-n)}
function pTime(st,k){st.ms[k]=Math.min((st.ms[k]||0)+lapse(),6e5);Q0=Date.now()}
function pPick(i,k,j){const {st}=P(i);if(st.end)return;pTime(st,k);if(st.a[k]===j)delete st.a[k];else st.a[k]=j;save();[...document.querySelectorAll(`#xq${k} .mc`)].forEach((b,q)=>{b.classList.toggle("sel",st.a[k]===q);b.setAttribute("aria-pressed",st.a[k]===q)});pSync(i,k)}
function pType(i,k,el){const {st}=P(i);if(st.end)return;if(st.ms[k]===undefined)pTime(st,k);else Q0=Date.now();st.w[k]=el.value;delete st.g[k];save();pSync(i,k)}
function pFlag(i,k){const {st}=P(i);if(st.end)return;st.fl=st.fl||{};st.fl[k]=st.fl[k]?0:1;if(st.f[k]===1)st.f[k]=0;save();const b=document.querySelector(`#xq${k} .mini`);b.textContent="🚩 "+(st.fl[k]?"Come back":"Flag");b.setAttribute("aria-pressed",!!st.fl[k]);pSync(i,k)}
function pPaper(i,k){const {st}=P(i);if(st.end)return;if(st.f[k]!==2)pTime(st,k);st.f[k]=st.f[k]===2?0:2;save();const b=document.querySelector(`#xq${k} .pw .mini`);b.textContent=st.f[k]===2?"✓ On paper":"It is on paper";b.classList.toggle("g",st.f[k]===2);b.setAttribute("aria-pressed",st.f[k]===2);pSync(i,k)}
function pTry(i,b){const {x:L,st}=P(i),n=L.filter((x,k)=>!hasAns(x,k,st)).length;if(n&&!arm(b,`${n} not answered. Submit anyway?`))return;pSubmit(i)}
function pRec(x,k,st,ok){if(x.again)return;const [kind,t,j]=x.id.split(":");if(kind==="c")(S.quiz[t]=S.quiz[t]||{})[j]=ok?1:0;if(kind==="h")(S.hw[t]=S.hw[t]||{})[j]=ok?1:0;rec(x.t,x.id,x.k,!!ok,st.ms[k]||0)}
function pSubmit(i){const {x:L,st}=P(i);if(st.end)return;clearInterval(XIV);
  if(i<0)st.rd=TOPICS.filter(t=>isReady(t.id)).map(t=>t.id);
  L.forEach((x,k)=>{if(x.k!=="MC"){const w=(st.w[k]||"").trim();
      const j=w?same.judge(w,x):null;
      if(j===1){st.g[k]=x.max;st.am[k]=1}
      else if(j===0)st.g[k]=0;
      else if(!w&&st.f[k]!==2&&st.g[k]===undefined){st.g[k]=0;st.bl[k]=1}}});
  st.jv=10;st.end=live(st)?Math.min(Date.now(),st.t0+EXMS):Date.now();
  L.forEach((x,k)=>{if(known(x,k,st))pRec(x,k,st,sure(x,k,st))}); /* empty or not compared yet: no mistake, no progress */
  if(i>=0)st.best=Math.max(st.best||0,total(i));save();
  if(location.hash===(i<0?"#/drill":"#/e/"+i)){render();if(i>=0?total(i)>=27:L.every((x,k)=>sure(x,k,st)))party()}}
/* papers submitted before the page could check these answers: check the ones that still wait */
function reJudge(i){const {x:L,st}=P(i);if(!st.end||st.jv===10)return;st.jv=10;L.forEach((x,k)=>{const w=(st.w[k]||"").trim();if(x.k==="MC"||!w||st.g[k]!==undefined)return;const j=same.judge(w,x);if(j===null)return;st.g[k]=j?x.max:0;if(j)st.am[k]=1;pRec(x,k,st,sure(x,k,st))});if(i>=0)st.best=Math.max(st.best||0,total(i));save()}
function pOwn(i,k){const {x:L,st}=P(i),x=L[k];if(!st.end)return;const o=st.ov[k];
  if(o){st.g[k]=o[0];st.un[k]=o[1];delete st.ov[k];if(i>=0)st.best=Math.max(o[2],total(i))}
  else{st.ov[k]=[st.g[k]||0,st.un[k]||0,st.best||0];st.g[k]=x.max;if(i>=0)st.best=Math.max(st.best||0,total(i))}
  pRec(x,k,st,sure(x,k,st));save();keep(render)}
function pGrade(i,k,p,u){const {x:L,st}=P(i),x=L[k];if(!st.end)return;if(p!==x.max)delete st.ov[k];st.g[k]=p;st.un[k]=u?1:0;pRec(x,k,st,sure(x,k,st));if(i>=0)st.best=Math.max(st.best||0,total(i));save();keep(render)}
function reportTop(L,st){const c=[0,0,0,0,0];L.forEach((x,k)=>{const m=mark(x,k,st);c[m===1?(st.un[k]?3:0):m===null?2:known(x,k,st)||st.g[k]?1:4]++});let f=L.findIndex((x,k)=>known(x,k,st)&&!sure(x,k,st));if(f<0)f=L.findIndex((x,k)=>!sure(x,k,st));
  return {c,html:`<div class="rvn"><span class="ok">✓ ${c[0]} right</span>${c[3]?`<span class="uns">🤔 ${c[3]} right, but not sure</span>`:""}<span class="no">✗ ${c[1]} wrong</span>${c[4]?`<span class="blk">${c[4]} not answered</span>`:""}${c[2]?`<span class="mid">${c[2]} to compare</span>`:""}</div>${f>=0?`<button class="pri" onclick="qJump(${f})">${c[1]?"Go to the first mistake":c[3]?"Go to the first unsure one":"Go to the first open one"} ↓</button>`:""}`}}
function examReport(i){const {x:L,st}=P(i),R=reportTop(L,st),mc=L.filter((x,k)=>x.k==="MC"&&st.a[k]===x.ai).length,used=st.t0?Math.max(1,Math.round((st.end-st.t0)/6e4)):0;
  const lost={};L.forEach((x,k)=>{if(mark(x,k,st)===null)return;const d=x.max-gotP(x,k,st);if(d)lost[x.t]=(lost[x.t]||0)+d});const Z=Object.entries(lost).sort((a,b)=>b[1]-a[1]),Y=[...new Set(L.filter((x,k)=>mark(x,k,st)===1&&st.un[k]).map(x=>x.t))].filter(t=>!lost[t]);
  return `<div class="card" style="border-left:5px solid var(--a)"><b>Your result</b><div class="score">${total(i)}/34${R.c[2]?` <span class="small">so far</span>`:""}</div><div class="small">Multiple choice ${mc}/9${used?` · ${used} min of 80`:""}</div>${R.html}
  ${R.c[2]?`<p class="small">Yellow questions: compare your answer with the steps and mark it.</p>`:""}${Z.length?`<div class="sec">Points you lost</div><div class="obchips">${Z.map(([t,p])=>`<button onclick="go('#/t/${t}')">${T$(t).ic} ${esc(T$(t).t)} −${p}</button>`).join("")}</div>`:""}${Y.length?`<div class="sec">Right, but not sure</div><div class="obchips">${Y.map(t=>`<button onclick="go('#/t/${t}')">${T$(t).ic} ${esc(T$(t).t)}</button>`).join("")}</div>`:""}${Z.length+Y.length?`<button style="margin-top:10px" onclick="drillStart(${esc(JSON.stringify(Z.map(x=>x[0]).concat(Y)))})">▶ Drill these topics</button>`:""}</div>`}
function qJump(k){const e=document.getElementById("xq"+k);if(!e)return;if(e.tagName==="DETAILS")e.open=true;window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(document.querySelector(".sticky").offsetHeight+8),behavior:"smooth"})}
function resetExam(i){S.exam[i]={best:exSt(i).best};save();render()}
function keep(fn){const y=scrollY,open=[...document.querySelectorAll(".sol.open,.rvd[open]")].map(e=>e.id);fn();open.forEach(id=>{const e=document.getElementById(id);if(e){if(e.tagName==="DETAILS")e.open=true;else e.classList.add("open")}});window.scrollTo(0,y)}

/* ---------- weak list ---------- */
const allItems=()=>buildPool(TOPICS.map(t=>t.id));
function mistakes(){const bad=new Set();TOPICS.forEach(t=>((S.stat[t.id]||{}).r||[]).forEach(x=>{if(!x.ok)bad.add(x.id)}));return bad}
function toGreen(s){return s.miss?`${s.miss} open mistake${s.miss>1?"s":""}`:s.n<4?`${4-s.n} more right answer${s.n===3?"":"s"} to Ready`:"a bit more speed to Ready"}
/* a question left empty says nothing about knowing it. Earlier versions counted it as a mistake: take exactly those out, once. */
function dropBlanks(){if(S.mig===12)return;S.mig=12;const out=(x,k,st)=>x.k==="MC"?st.a[k]===undefined:!!st.bl[k]&&!st.g[k]||st.g[k]===undefined;
  const cut=(L,st)=>L.forEach((x,k)=>{if(x.again||!out(x,k,st))return;const q=S.stat[x.t];if(q)q.r=q.r.filter(y=>y.id!==x.id||y.ok);const [kind,t,j]=x.id.split(":"),m=kind==="c"?S.quiz[t]:kind==="h"?S.hw[t]:null;if(m&&!m[j])delete m[j]});
  EX().forEach((e,i)=>{const st=exSt(i);if(st.end)cut(exItems(i),st)});if(S.set&&fixSt(S.set).end)cut(setItems(),S.set);save()}
function knowIt(b,t,id){const q=(S.stat[t]||{r:[]}).r.find(x=>x.id===id);if(!q)return;const was=isReady(t);q.ok=1;const [kind,tt,j]=id.split(":");if(kind==="c"&&S.quiz[tt])S.quiz[tt][j]=1;if(kind==="h"&&S.hw[tt])S.hw[tt][j]=1;save();if(!was&&isReady(t))becameReady(t);keep(render)}
function weakView(){
  const w=byPts(weakIds()),bad=mistakes(),m=bad.size,pool={};buildPool(TOPICS.map(t=>t.id)).forEach(x=>{if(bad.has(x.id))pool[x.id]=x});
  const one=x=>`<details class="rvd mist" id="mk-${x.id.replace(/:/g,"-")}"><summary><span class="rvq">${M(x.q)}</span></summary><div class="in"><div class="rvc"><small>Correct answer</small><b>${x.k==="MC"?M(x.o[x.ai]):M(x.a)}</b></div><div class="rvh">Step by step</div>${DIV.html(x.id)}<ol class="rvs">${stepsOf(x).map(s=>`<li class="${/^Trap:/.test(s)?"trp":""}">${M(s)}</li>`).join("")}</ol><button class="g" style="margin-top:10px" onclick="knowIt(this,'${x.t}','${x.id}')">✓ I know it now</button></div></details>`;
  const card=t=>{const T=T$(t),p=Math.round(WT[t]||0),ids=S.stat[t].r.filter(x=>!x.ok).map(x=>x.id),L=ids.map(i=>pool[i]).filter(Boolean),hid=ids.length-L.length;
    return `<div class="card"><div class="row"><b>${T.ic} ${esc(T.t)}</b><span style="margin-left:auto">${badge(t)}</span></div>${p?`<div class="small">about ${p} of 34 points</div>`:""}${L.map(one).join("")}${hid?`<p class="small">${hid} more in a paper you are doing now. You see ${hid>1?"them":"it"} after Submit.</p>`:""}<div class="row" style="margin-top:8px"><button onclick="go('#/t/${t}')">Learn the topic</button><button class="pri" onclick="drillStart(['${t}'])">Drill it</button></div></div>`};
  const rest=(k,txt)=>{const a=byPts(byStatus(k));return a.length?`<div class="sec">${STN[k]} (${a.length})</div><p class="small" style="margin:0 4px">${txt}</p><div class="obchips">${a.map(t=>`<button onclick="go('#/t/${t}')">${T$(t).ic} ${esc(T$(t).t)}</button>`).join("")}</div>`:""};
  return `<h2>🎯 Weak <span class="small">(Zəif)</span></h2><p class="small">Only your real mistakes: wrong answers, "-" and "not sure". Tap a question to learn it. It leaves the list when you get it right in a drill, or press "I know it now".</p>
  <div class="card"><b>${m?`${m} mistake${m>1?"s":""} in ${w.length} topic${w.length>1?"s":""}`:"No open mistakes"}</b><div class="row" style="margin-top:8px">${S.set&&begun(fixSt(S.set))?`<button class="pri" onclick="go('#/drill')">Continue: ${esc(S.set.n)}</button>`:""}${m?`<button class="pri" onclick="drillMistakes()">🔁 Redo my mistakes</button>`:`<button class="pri" onclick="go('#/exams')">Do a practice final</button>`}${byStatus("new").length?`<button onclick="drillStart(byStatus('new'))">▶ Try something new</button>`:""}</div></div>`+w.map(card).join("")+rest("new","You have not answered anything here yet.")+rest("ok","No mistakes, but not enough answers to be sure.")+rest("ready","At least 4 right answers and no open mistakes.")}

/* ---------- question sets (drill, quick check, homework) ---------- */
function buildPool(tids,every){const p=[];tids.forEach(t=>{const T=T$(t);(T.check||[]).forEach((c,j)=>p.push({t,id:`c:${t}:${j}`,k:"check",q:c.q,a:c.a,steps:c.s?[c.s]:[]}));(T.hw||[]).forEach((e,j)=>p.push({t,id:`h:${t}:${j}`,k:"hw",q:e.q,a:e.a,steps:e.s}))});
  EX().forEach((E,ei)=>{if(!every&&(begun(exSt(ei))||(E.hide&&!exSt(ei).end)))return; /* the hard finals stay a surprise until you submit them */exItems(ei).forEach(x=>{if(tids.includes(x.t))p.push(x)})});
  BANK.forEach(q=>{if(!tids.includes(q.tag))return;const o=shuf([0,1,2,3]);p.push({t:q.tag,id:"p:"+q.id,k:"MC",q:q.q,o:o.map(i=>q.o[i]),n:o.map(i=>q.n[i]),ai:o.indexOf(0),w:q.w,ord:o,src:q})});return p}
/* missed before first, then new questions, then ones already answered right; topics take turns */
function drillPick15(pool,n){const st={};TOPICS.forEach(t=>((S.stat[t.id]||{}).r||[]).forEach(x=>st[x.id]=x.ok&&!x.slow?1:-1));
  const g={};pool.map(x=>[st[x.id]===-1?0:st[x.id]===1?2:1,Math.random(),x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(([,,x])=>(g[x.t]=g[x.t]||[]).push(x));
  const ks=byPts(Object.keys(g)),out=[];while(out.length<n&&ks.some(k=>g[k].length))for(const k of ks)if(g[k].length&&out.length<n)out.push(g[k].shift());return out}
function drillGo(list,name){S.set={n:name||"Drill",q:list.map(x=>[x.id,x.ord||0,x.again||0])};fixSt(S.set);save();if(location.hash==="#/drill")render();else go("#/drill")}
function drillStart(tids){const t=tids&&tids.length?tids:weakIds().length?weakIds():TOPICS.filter(t=>!isReady(t.id)).map(t=>t.id);drillGo(drillPick15(buildPool(t),12))}
function drillMistakes(){const m=mistakes();drillGo(shuf(allItems().filter(x=>m.has(x.id))).slice(0,12),"My mistakes")}
function checkStart(t){drillGo(buildPool([t]).filter(x=>x.k==="check"),"Quick check")}
function hwStart(t){drillGo(drillPick15(buildPool([t]).filter(x=>x.k==="hw"),6),"Homework set")}
/* the same questions again: practice only, a second try does not hide the miss */
function redoMissed(){const {x:L,st}=P(-1);drillGo(shuf(L.map((x,k)=>sure(x,k,st)?null:Object.assign({},x,{again:known(x,k,st)?1:x.again||0})).filter(Boolean)),"Second try")}
function drillView(){const back=`<a class="back" href="#/weak">← my mistakes</a>`;
  if(!S.set)return `<h2>🎯 Drill</h2><button class="pri" onclick="drillStart()">▶ Drill weak topics</button>`;
  if(!setItems().length)return `<h2>🎯 Nothing to drill here</h2><p>All clear. Try a final in exam mode.</p><a class="back" href="#/exams">Go to the finals →</a>`;
  return paperView(-1,esc(S.set.n),back)}
function setReport(){const {x:L,st}=P(-1),R=reportTop(L,st),ids=[...new Set(L.map(x=>x.t))],nw=ids.filter(t=>isReady(t)&&!(st.rd||[]).includes(t)),weak=ids.filter(t=>!isReady(t)),miss=R.c[1]+R.c[2]+R.c[3]+R.c[4];
  return `<div class="card" style="border-left:5px solid var(--a)"><b>${miss?"Your result":"Perfect round"}</b><div class="score">${R.c[0]+R.c[3]}/${L.length}</div>${R.html}${R.c[2]?`<p class="small">Yellow questions: compare your answer with the steps, then mark them. Until then they count for nothing.</p>`:""}${nw.length?`<p style="color:var(--g)"><b>New green topics: ${nw.map(t=>esc(T$(t).t)).join(", ")}</b></p>`:""}
  <div class="row" style="margin-top:10px">${miss?`<button onclick="redoMissed()">🔁 Try the other ${miss} again</button>`:""}${weak.length?`<button onclick="drillStart(${esc(JSON.stringify(weak))})">▶ Next round</button>`:""}<button onclick="go('#/weak')">Weak list</button></div></div>`}
document.addEventListener("keydown",ev=>{if(OB||ev.ctrlKey||ev.metaKey||ev.altKey||ev.repeat)return;const k=ev.key.toLowerCase(),h=location.hash,f=document.activeElement;
  if(h==="#/fm"&&FT&&FT.i<FT.q.length&&k==="enter"&&!(f&&f.tagName==="BUTTON")){ev.preventDefault();fmStep()}});

/* ---------- formulas ---------- */
const FLIST=()=>TOPICS.flatMap(T=>(T.formulas||[]).map((f,j)=>({t:T.id,id:T.id+":"+j,f})).filter(x=>/[=⟺⟹]/.test(x.f.f)&&!/theorem/i.test(x.f.f)));
function partLi(p){const k=p.indexOf(" — ");return `<li>${k>0?`<b>${M(p.slice(0,k))}</b> — ${M(p.slice(k+3))}`:M(p)}</li>`}
function formulaView(){
  const kn=S.fm||{},L=FLIST(),ok=L.filter(x=>kn[x.id]===1).length;
  const g=(G,t)=>`<div class="sec">${t}</div>`+TOPICS.filter(x=>x.g===G).map(T=>`<details><summary><span style="font-size:18px">${T.ic}</span>${esc(T.t)}</summary><div class="in">${(T.formulas||[]).map(f=>`<div class="fcard"><div class="f">${M(f.f)}</div>${f.say?`<div class="small" style="text-align:center">${M(f.say)}</div>`:""}<details class="sym"><summary>What each part means</summary><ul class="parts">${(f.parts||[]).map(partLi).join("")}</ul></details></div>`).join("")}</div></details>`).join("");
  return `<h2>🧮 Formula sheet</h2><div class="card"><b>🧠 Memory test</b><p class="small" style="margin:.4em 0">See the name, say the formula, then check it symbol by symbol. The ones you are not sure about come back.</p><div class="bar" style="margin:8px 0"><i style="width:${Math.round(100*ok/L.length)}%"></i></div><div class="row"><button class="pri" onclick="fmStart()">▶ Test 10 formulas</button><span class="small">${ok} of ${L.length} known</span></div></div>`+g("pre","Before midterm")+g("post","After midterm")}
let FT=null;
function fmStart(){const kn=S.fm||{};const L=FLIST().map(x=>[(kn[x.id]===0?0:kn[x.id]===1?2:1),Math.random()-(WT[x.t]||0)/4,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,10).map(x=>x[2]);FT={q:shuf(L),i:0,s:0,ok:0,n:0};if(location.hash==="#/fm")render();else go("#/fm")}
function fmView(){if(!FT)return `<h2>🧠 Memory test</h2><button class="pri" onclick="fmStart()">▶ Start</button>`;
  if(FT.i>=FT.q.length)return `<h2>${FT.ok} of ${FT.n} known first time</h2><p class="small">Formulas you were not sure about come first next time.</p><div class="row"><button class="pri" onclick="fmStart()">▶ 10 more</button><button onclick="go('#/f')">Formula sheet</button></div>`;
  const x=FT.q[FT.i],P=x.f.parts||[],s=FT.s;
  return `<div class="row"><a class="back" href="#/f">← stop</a><span class="small" style="margin-left:auto">${FT.i+1} / ${FT.q.length}</span></div><div class="card"><div class="small">${T$(x.t).ic} ${esc(T$(x.t).t)}${x.again?" · again":""}</div><div class="dq">${M(x.f.say||"Formula")}</div>
  ${s?`<div class="f fbig">${M(x.f.f)}</div><ul class="parts">${P.slice(0,s-1).map(partLi).join("")}</ul>`:`<p class="small">Say it out loud or write it on paper.</p>`}
  ${s<=P.length?`<button class="${s?"":"pri "}wide" onclick="fmStep()">${s?`Next symbol (${s} of ${P.length})`:"Show the formula"}</button>`:""}
  ${s?`<div class="two"><button class="g" onclick="fmMark(1)">I knew it</button><button class="r" onclick="fmMark(0)">Not sure</button></div>`:""}</div>`}
function fmStep(){if(FT.s<=(FT.q[FT.i].f.parts||[]).length){FT.s++;keep(render)}}
function fmMark(v){const x=FT.q[FT.i];if(!x.again){(S.fm=S.fm||{})[x.id]=v;save();FT.n++;FT.ok+=v;if(!v)FT.q.splice(Math.min(FT.i+4,FT.q.length),0,Object.assign({},x,{again:1}))}FT.i++;FT.s=0;render()}

/* ---------- home: next step, progress, plan ---------- */
/* topics with mistakes first, then the rest, biggest points first */
function planOrder(){const v=t=>(WT[t]||0)+(statusOf(t)==="weak"?100:0);return TOPICS.map(t=>t.id).filter(t=>!isReady(t)).sort((a,b)=>v(b)-v(a))}
function nextCard(){const o=planOrder();
  const run=EX().findIndex((e,i)=>live(exSt(i)));if(run>=0)return `<div class="card next"><div class="small">Exam in progress</div><b class="nx">${EX()[run].name}</b><button class="pri wide" onclick="go('#/e/${run}')">Continue the exam</button></div>`;
  if(!o.length)return `<div class="card next"><div class="small">Next step</div><b class="nx">All 25 topics are Ready 🎉</b><button class="pri wide" onclick="go('#/exams')">Do a final in exam mode</button></div>`;
  const t=T$(o[0]),p=Math.round(WT[t.id]||0),ms=tstat(t.id).miss;
  return `<div class="card next"><div class="small">Best next step</div><b class="nx">${t.ic} ${esc(t.t)}</b><div class="small">${p?`about ${p} of 34 points in the practice finals`:"small, but quick to win"}${ms?` · ${ms} open mistake${ms>1?"s":""}`:statusOf(t.id)==="new"?" · not tried yet":""}</div><div class="two"><button onclick="go('#/t/${t.id}')">Learn it</button><button class="pri" onclick="drillStart(['${t.id}'])">▶ Drill it</button></div></div>`}
function progressCard(){const r=TOPICS.filter(t=>isReady(t.id)).map(t=>t.id),p=ptsOf(r);return `<div class="card"><div class="row"><b>Points you have proven</b><span class="small" style="margin-left:auto">about ${p} of 34</span></div><div class="bar" style="margin:8px 0"><i style="width:${Math.round(100*p/34)}%"></i></div><div class="small">${r.length} of ${TOPICS.length} topics Ready · ${pct()}% marked done</div></div>`}
function planView(){const o=planOrder(),P=window.PLAN||[];
  return `<h2>🗓️ Final plan</h2>${o.length?`<div class="card"><b>Your order: mistakes first, then the biggest points</b><p class="small" style="margin:.3em 0 .6em">It updates as topics turn green.</p><ol class="plan">${o.slice(0,10).map(t=>`<li><button onclick="go('#/t/${t}')"><span>${T$(t).ic} ${esc(T$(t).t)}</span><small>${Math.round(WT[t]||0)?"≈ "+Math.round(WT[t])+" pts":"&lt; 1 pt"}</small></button></li>`).join("")}</ol>${o.length>10?`<p class="small">Then ${o.length-10} smaller ones.</p>`:""}</div>`:""}`+P.map(p=>`<div class="card"><b>${p.t}</b><ul style="margin:.4em 0 0;padding-left:20px">${p.items.map(i=>`<li style="margin:4px 0">${M(i)}</li>`).join("")}</ul></div>`).join("")}
