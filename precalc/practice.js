"use strict";
/* Finals (practice + real exam mode), weak list, drill, formula trainer, plan. Uses the helpers from index.html. */
const T$=id=>TOPICS.find(x=>x.id===id)||{id,t:id,ic:"•"};
const ptsOf=ids=>Math.round(ids.reduce((s,t)=>s+(WT[t]||0),0));
const byPts=a=>a.slice().sort((x,y)=>(WT[y]||0)-(WT[x]||0));
/* two-tap buttons instead of a browser pop-up */
function arm(b,txt){if(b.dataset.arm)return true;const old=b.textContent;b.dataset.arm=1;b.textContent=txt;setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent=old}},3500);return false}

/* ---------- small celebrations ---------- */
function toast(t){let e=document.getElementById("toast");if(!e){e=document.createElement("div");e.id="toast";e.setAttribute("role","status");document.body.appendChild(e)}e.textContent=t;e.classList.remove("on");void e.offsetWidth;e.classList.add("on")}
function party(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const b=document.createElement("div");b.className="party";b.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${["#ffb703","#4cc9f0","#52e0a0","#e0409a","#b388ff"][i%5]};animation-delay:${(Math.random()*.5).toFixed(2)}s;--r:${Math.round(Math.random()*720-360)}deg;--x:${Math.round(Math.random()*160-80)}px"></i>`).join("");document.body.appendChild(b);setTimeout(()=>b.remove(),3200)}
function becameReady(t){toast(`✓ ${T$(t).t}: Ready`);party()}

/* ---------- finals ---------- */
const EX=()=>window.EXAMS||[];
const MAXP=q=>q.t==="MC"?1:q.t==="SR"?2:3;
const exSt=i=>{const s=S.exam[i]=S.exam[i]||{a:{},g:{}};s.a=s.a||{};s.g=s.g||{};return s};
const live=st=>st.m==="x"&&!st.end;
const EXMS=80*60e3;
function score(i){const E=EX()[i],st=exSt(i);let s=0;E.q.forEach((q,k)=>{if(q.t==="MC"){if(st.a[k]===q.a)s++}else s+=st.g[k]||0});return s}
function examsView(){
  return `<h2>📝 Practice finals</h2><p class="small">Same structure as the real final: 9 multiple choice (1 pt), 8 solution-required (2 pts), 3 applications (3 pts). 34 points, no calculator.</p>
  <div class="card"><b>Two ways to use them</b><p class="small" style="margin:.4em 0 0"><b>Exam mode</b>: 80 minutes, no answers until you finish, like the real one. The clock keeps running if you close the page.<br><b>Practice mode</b>: check each answer straight away, no clock.</p></div>`+
  EX().map((e,i)=>{const r=exSt(i),used=Object.keys(r.a).length+Object.keys(r.g).length,lv=live(r);return `<div class="card"><div class="row"><b style="font-size:18px">${e.name}</b><span class="small" style="margin-left:auto">${r.best!==undefined?"best "+r.best+"/34":"not tried"}</span></div>${lv?`<p class="small" style="color:var(--a)">Exam in progress</p>`:""}<div class="row" style="margin-top:8px">${lv?`<button class="pri" onclick="go('#/e/${i}')">Continue the exam</button>`:`<button class="pri" onclick="startExam(${i},this)">⏱ Exam mode</button><button onclick="go('#/e/${i}')">${used?(r.end?"Review answers":"Continue practice"):"Practice mode"}</button>`}</div></div>`}).join("")}
function startExam(i,b){const st=exSt(i);if(Object.keys(st.a).length+Object.keys(st.g).length&&!arm(b,"Clears your old answers. Start?"))return;S.exam[i]={a:{},g:{},best:st.best,m:"x",t0:Date.now(),ms:{},f:{}};save();if(location.hash==="#/e/"+i)render();else go("#/e/"+i)}
let XIV=0;
function examTick(i){clearInterval(XIV);const st=exSt(i);if(!live(st))return;const f=()=>{const el=document.getElementById("tm");if(!el){clearInterval(XIV);return}const l=Math.max(0,Math.ceil((st.t0+EXMS-Date.now())/1000));el.textContent=`${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}`;el.classList.toggle("late5",l<300);if(!l){clearInterval(XIV);finishExam(i)}};f();if(live(st))XIV=setInterval(f,500)}
function partOf(q){return q.t==="MC"?["Part A: multiple choice (1 pt each)","#4cc9f0"]:q.t==="SR"?["Part B: solution required (2 pts each)","#ffb703"]:["Part C: application and modelling (3 pts each)","#ff6b81"]}
function examView(i){
  const E=EX()[i];if(!E)return "<p>Not found</p>";const st=exSt(i),X=live(st);st.f=st.f||{};
  const isDone=(q,k)=>q.t==="MC"?st.a[k]!==undefined:X?st.f[k]===2:st.g[k]!==undefined,n=E.q.filter(isDone).length;
  let h=`<a class="back" href="#/exams">← all finals</a><div class="sticky"><div class="row"><h2 style="margin:0;font-size:20px">${E.name}</h2>${X?`<span class="pill clock" id="tm">80:00</span>`:`<span class="pill" style="background:var(--card2);margin-left:auto">${score(i)} / 34</span>`}</div>
  <div class="qnav">${E.q.map((q,k)=>`<button class="${st.f[k]===1&&X?"fl":X?(isDone(q,k)?"dn":""):q.t==="MC"?(st.a[k]===undefined?(st.end?"r0":""):st.a[k]===q.a?"r1":"r0"):st.g[k]===undefined?"":st.g[k]===MAXP(q)?"r1":"r0"}" onclick="qJump(${k})" aria-label="Question ${k+1}">${k+1}</button>`).join("")}</div></div>`;
  if(X)h+=`<p class="small">Work on paper. Answers stay hidden until you finish. Tap 🚩 to come back to a question later.</p>`;
  if(st.end)h+=examReport(i);
  let part="";
  E.q.forEach((q,k)=>{const [lab,c]=partOf(q);
    if(lab!==part){part=lab;h+=`<div class="sec" style="color:${c}">${lab}</div>`}
    h+=`<div class="card" id="xq${k}"><div class="row small"><span>Question ${k+1}</span>${X?`<button class="mini" style="margin-left:auto" aria-pressed="${st.f[k]===1}" onclick="flag(${i},${k},1)">🚩 ${st.f[k]===1?"Come back":"Flag"}</button>`:q.tag?`<a href="#/t/${q.tag}" style="color:var(--a);margin-left:auto">${esc(T$(q.tag).t)}</a>`:""}</div><div style="margin:6px 0 10px;font-weight:600">${M(q.q)}</div>`;
    if(q.t==="MC"){const ch=st.a[k],show=!X&&(ch!==undefined||st.end);
      h+=q.o.map((o,j)=>`<button class="mc ${show?(j===q.a?"ok":ch===j?"bad":""):ch===j?"sel":""}" onclick="pick(${i},${k},${j})">${"ABCD"[j]}. ${M(o)}</button>`).join("");
      if(show)h+=`<div class="small" style="margin-top:6px">${ch===q.a?"✓ Correct. ":ch===undefined?"Not answered. Answer: "+"ABCD"[q.a]+". ":"✗ Answer: "+"ABCD"[q.a]+". "}${M(q.w||"")}</div>`}
    else if(X)h+=`<button class="${st.f[k]===2?"g":""}" onclick="flag(${i},${k},2)">${st.f[k]===2?"✓ Done on paper":"Mark as done on paper"}</button>`;
    else{const id="e"+i+"_"+k;h+=solBtns(id)+solBlock(id,q.s,q.a,`<div class="row" style="margin-top:8px"><span class="small">Your score:</span>${Array.from({length:MAXP(q)+1},(_,p)=>`<button class="${st.g[k]===p?"pri":""}" onclick="grade(${i},${k},${p})">${p}</button>`).join("")}<span class="small">Not sure? Give yourself the lower one.</span></div>`)}
    h+=`</div>`});
  h+=X?`<div class="card"><b>${n} of 20 done</b><p class="small">When you finish you see every solution and score Part B and C yourself.</p><button class="pri" onclick="if(arm(this,'${n<20?`${20-n} not done. Finish anyway?`:"Tap again to finish"}'))finishExam(${i})">Finish the exam</button></div>`
    :`<div class="card"><div class="small">Your score (multiple choice is automatic, the rest you grade)</div><div class="score">${score(i)}/34</div><button onclick="if(arm(this,'Tap again to clear all answers'))resetExam(${i})">Start this variant over</button></div>`;
  return h}
function examReport(i){const E=EX()[i],st=exSt(i),mc=E.q.filter((q,k)=>q.t==="MC"&&st.a[k]===q.a).length,left=E.q.filter((q,k)=>q.t!=="MC"&&st.g[k]===undefined).length,used=Math.max(1,Math.round((st.end-st.t0)/6e4));
  const lost={};E.q.forEach((q,k)=>{const got=q.t==="MC"?+(st.a[k]===q.a):st.g[k];if(got===undefined)return;const d=MAXP(q)-got;if(d)lost[q.tag]=(lost[q.tag]||0)+d});const L=Object.entries(lost).sort((a,b)=>b[1]-a[1]);
  return `<div class="card" style="border-left:5px solid var(--a)"><b>${left?"Finished. Now score Part B and C":"Your result"}</b><div class="score">${score(i)}/34${left?` <span class="small">so far</span>`:""}</div><div class="small">Multiple choice ${mc}/9 · ${used} min of 80${left?` · ${left} left to score`:""}</div>
  ${L.length?`<div class="sec">Points you lost</div><div class="obchips">${L.map(([t,p])=>`<button onclick="go('#/t/${t}')">${T$(t).ic} ${esc(T$(t).t)} −${p}</button>`).join("")}</div><button class="pri" style="margin-top:10px" onclick="drillStart(${esc(JSON.stringify(L.map(x=>x[0])))})">▶ Drill what I lost</button>`:""}</div>`}
function qJump(k){const e=document.getElementById("xq"+k);if(e)window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(document.querySelector(".sticky").offsetHeight+8),behavior:"smooth"})}
function flag(i,k,v){const st=exSt(i);if(!live(st))return;if(v===2)st.ms[k]=(st.ms[k]||0)+lapse();st.f[k]=st.f[k]===v?0:v;save();keep(render)}
function pick(i,k,j){const st=exSt(i),q=EX()[i].q[k];
  if(live(st)){st.ms[k]=(st.ms[k]||0)+lapse();st.a[k]=j;save();keep(render);return}
  if(st.a[k]!==undefined||st.end)return;rec(q.tag,`e:${i}:${k}`,"MC",j===q.a,lapse());st.a[k]=j;st.best=Math.max(st.best||0,score(i));save();keep(render)}
function finishExam(i){const st=exSt(i);if(!live(st))return;clearInterval(XIV);st.end=Math.min(Date.now(),st.t0+EXMS);
  EX()[i].q.forEach((q,k)=>{if(q.t==="MC")rec(q.tag,`e:${i}:${k}`,"MC",st.a[k]===q.a,st.ms[k]||0)});st.best=Math.max(st.best||0,score(i));save();if(location.hash==="#/e/"+i)render()}
function grade(i,k,p){const st=exSt(i),q=EX()[i].q[k],id="e"+i+"_"+k,ms=st.end&&st.ms?st.ms[k]||0:PEND[id]!==undefined?PEND[id]:lapse();rec(q.tag,`e:${i}:${k}`,q.t,p===MAXP(q),ms);st.g[k]=p;st.best=Math.max(st.best||0,score(i));save();
  const all=st.end&&EX()[i].q.every((q,k)=>q.t==="MC"||st.g[k]!==undefined);keep(render);if(all){window.scrollTo({top:0,behavior:"smooth"});if(score(i)>=27)party()}}
function resetExam(i){S.exam[i]={a:{},g:{},best:exSt(i).best};save();render()}
function keep(fn){const y=scrollY,open=[...document.querySelectorAll(".sol.open")].map(e=>[e.id,[...e.querySelectorAll(".hid")].length]);fn();open.forEach(([id,h])=>{const e=document.getElementById(id);if(e)e.classList.add("open")});window.scrollTo(0,y)}

/* ---------- weak list ---------- */
const allItems=()=>buildPool(TOPICS.map(t=>t.id));
function mistakes(){const bad=new Set();TOPICS.forEach(t=>((S.stat[t.id]||{}).r||[]).forEach(x=>{if(!x.ok)bad.add(x.id)}));return bad}
function toGreen(s){if(s.n<4)return `${4-s.n} more good answer${s.n===3?"":"s"} needed`;return "Needs more right and quick answers"}
function weakView(){
  const w=byPts(weakIds()),r=byPts(TOPICS.filter(t=>isReady(t.id)).map(t=>t.id)),m=mistakes().size;
  const row=id=>{const s=tstat(id),t=T$(id),p=Math.round(WT[id]||0);return `<div class="card slim"><div class="row"><b>${t.ic} ${esc(t.t)}</b><span style="margin-left:auto">${badge(id)}</span></div><div class="small">${p?`about ${p} of 34 points · `:""}${s.n?`${s.right} of last ${s.n} right${s.slow?`, ${s.slow} slow`:""}`:"no answers yet"}${isReady(id)?"":` · ${toGreen(s)}`}</div><div class="row" style="margin-top:8px"><button onclick="go('#/t/${id}')">Learn</button><button class="pri" onclick="drillStart(['${id}'])">Drill</button></div></div>`};
  return `<h2>🎯 Weak topics <span class="small">(Zəif mövzular)</span></h2><p class="small">Biggest points first. A topic turns <b style="color:#52e0a0">Ready</b> after at least 4 answers that are 80% right and not slow. Not sure or not tried yet means <b style="color:#ff6b81">Weak</b>.</p>
  <div class="card"><b>${w.length} weak · ${r.length} ready</b><div class="bar" style="margin:8px 0"><i style="width:${Math.round(100*r.length/TOPICS.length)}%"></i></div><div class="row">${w.length?`<button class="pri" onclick="drillStart()">▶ Drill weak topics</button>`:""}${m?`<button onclick="drillMistakes()">🔁 Redo my mistakes (${m})</button>`:""}</div></div>`+w.map(row).join("")+(r.length?`<div class="sec">Ready</div>`+r.map(row).join(""):"")}

/* ---------- drill ---------- */
let DR=null;
function buildPool(tids){const p=[];tids.forEach(t=>{const T=T$(t);(T.check||[]).forEach((c,j)=>p.push({t,id:`c:${t}:${j}`,k:"check",q:c.q,a:c.a,steps:c.s?[c.s]:[]}));(T.hw||[]).forEach((e,j)=>p.push({t,id:`h:${t}:${j}`,k:"hw",q:e.q,a:e.a,steps:e.s}))});
  EX().forEach((E,ei)=>{if(live(exSt(ei)))return;E.q.forEach((q,k)=>{if(tids.includes(q.tag))p.push({t:q.tag,id:`e:${ei}:${k}`,k:q.t,q:q.q,o:q.o,ai:q.a,a:q.t==="MC"?null:q.a,w:q.w,steps:q.s})})});
  BANK.forEach(q=>{if(!tids.includes(q.tag))return;const o=shuf([0,1,2,3]);p.push({t:q.tag,id:"p:"+q.id,k:"MC",q:q.q,o:o.map(i=>q.o[i]),n:o.map(i=>q.n[i]),ai:o.indexOf(0),w:q.w})});return p}
/* missed before first, then new questions, then ones already answered right; topics take turns */
function drillPick15(pool,n){const st={};TOPICS.forEach(t=>((S.stat[t.id]||{}).r||[]).forEach(x=>st[x.id]=x.ok&&!x.slow?1:-1));
  const g={};pool.map(x=>[st[x.id]===-1?0:st[x.id]===1?2:1,Math.random(),x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(([,,x])=>(g[x.t]=g[x.t]||[]).push(x));
  const ks=byPts(Object.keys(g)),out=[];while(out.length<n&&ks.some(k=>g[k].length))for(const k of ks)if(g[k].length&&out.length<n)out.push(g[k].shift());return out}
function drillGo(list){DR=list.length?{list,i:0,ph:"q",t0:0,ok:0,n:0,rd:TOPICS.filter(t=>isReady(t.id)).map(t=>t.id)}:{ph:"none"};if(location.hash==="#/drill")render();else go("#/drill")}
function drillStart(tids){const t=tids&&tids.length?tids:weakIds();drillGo(drillPick15(buildPool(t),12))}
function drillMistakes(){const m=mistakes();drillGo(shuf(allItems().filter(x=>m.has(x.id))).slice(0,12))}
function drillView(){
  if(!DR)return `<h2>🎯 Drill</h2><button class="pri" onclick="drillStart()">▶ Drill weak topics</button>`;
  if(DR.ph==="none")return `<h2>🎯 Nothing to drill here</h2><p>All clear. Try a final in exam mode.</p><a class="back" href="#/exams">Go to the finals →</a>`;
  if(DR.ph==="end"){const ids=[...new Set(DR.list.map(x=>x.t))],nw=ids.filter(t=>isReady(t)&&!DR.rd.includes(t));
    return `<h2>${DR.ok===DR.n?"Perfect round":"Round done"}: ${DR.ok} of ${DR.n}</h2>${nw.length?`<p style="color:var(--g)"><b>New green topics: ${nw.map(t=>esc(T$(t).t)).join(", ")}</b></p>`:""}`+ids.map(t=>{const s=tstat(t);return `<div class="card slim"><div class="row"><b>${T$(t).ic} ${esc(T$(t).t)}</b><span style="margin-left:auto">${badge(t)}</span></div>${isReady(t)?"":`<div class="small">${toGreen(s)}</div>`}</div>`}).join("")+`<div class="row"><button class="pri" onclick="drillStart(${esc(JSON.stringify(ids.filter(t=>!isReady(t))))})">▶ Next round</button><button onclick="go('#/weak')">Weak list</button></div>`}
  const x=DR.list[DR.i],T=T$(x.t);if(DR.ph==="q"&&!DR.t0)DR.t0=Date.now();
  let h=`<div class="row"><a class="back" href="#/weak">← stop</a><span class="small" style="margin-left:auto">${DR.i+1} / ${DR.list.length}</span></div><div class="bar" style="height:6px;margin:8px 0 12px"><i style="width:${100*DR.i/DR.list.length}%"></i></div><div class="small">${T.ic} ${esc(T.t)}${x.again?" · second try":""}</div><div class="card drill"><div class="dq">${M(x.q)}</div>`;
  if(x.k==="MC"){h+=x.o.map((o,j)=>{const c=DR.ph==="q"?"":(j===x.ai?"ok":DR.pick===j?"bad":"");return `<button class="mc ${c}" ${DR.ph==="q"?"":"disabled"} onclick="drillPick(${j})">${"ABCD"[j]}. ${M(o)}</button>`}).join("");
    if(DR.ph==="a"){const ok=DR.pick===x.ai;h+=`<div class="obfb ${ok?"ok":"no"}"><b>${ok?"✓ Correct":DR.pick<0?"Here is how:":"✗ Not quite"}</b>${!ok&&x.n&&x.n[DR.pick]?`<div>${M(x.n[DR.pick])}</div>`:""}<div>${M(x.w||"")}</div></div><button class="pri wide" onclick="drillNext()">Next →</button>`}
    else h+=`<button class="wide" onclick="drillPick(-1)">Not sure</button>`}
  else if(DR.ph==="q")h+=`<p class="small">Work it out on paper first.</p><button class="pri wide" onclick="drillReveal()">Show answer</button>`;
  else h+=`<div class="sol open">${(x.steps||[]).map(s=>`<p>${M(s)}</p>`).join("")}<span class="ans">${M(x.a)}</span></div><div class="two"><button class="g" onclick="drillMark(1)">Got it</button><button class="r" onclick="drillMark(0)">Missed / unsure</button></div>`;
  return h+`</div><p class="small keys">${x.k==="MC"?"Keys: A–D answer, Enter next":"Keys: Enter shows the answer, then G = got it, M = missed"}</p>`}
function drillRes(ok,ms){const x=DR.list[DR.i];if(!x.again){rec(x.t,x.id,x.k,ok,ms);DR.n++;if(ok)DR.ok++;
  else DR.list.splice(Math.min(DR.i+4,DR.list.length),0,Object.assign({},x,{again:1}))}} /* a miss comes back once; the second try does not hide the miss */
function drillPick(j){if(!DR||DR.ph!=="q")return;const x=DR.list[DR.i];DR.pick=j;DR.ph="a";drillRes(j===x.ai,Math.min(Date.now()-DR.t0,6e5));keep(render);const f=document.querySelector(".drill .pri");if(f)f.scrollIntoView({block:"nearest",behavior:"smooth"})}
function drillReveal(){if(DR.ph!=="q")return;DR.ms=Math.min(Date.now()-DR.t0,6e5);DR.ph="a";keep(render)}
function drillMark(v){if(DR.ph!=="a")return;drillRes(v===1,DR.ms||0);drillNext()}
function drillNext(){DR.i++;DR.t0=0;DR.pick=undefined;DR.ms=0;DR.ph=DR.i>=DR.list.length?"end":"q";render()}
document.addEventListener("keydown",ev=>{if(OB||ev.ctrlKey||ev.metaKey||ev.altKey||ev.repeat)return;const k=ev.key.toLowerCase(),h=location.hash,f=document.activeElement;
  if(h==="#/drill"&&DR&&DR.list&&DR.ph!=="end"){const x=DR.list[DR.i],mc=x.k==="MC",m={a:0,b:1,c:2,d:3}[k];
    if(DR.ph==="q"){if(mc&&m!==undefined)drillPick(m);else if(!mc&&k==="enter"){ev.preventDefault();drillReveal()}}
    else if(mc&&(k==="enter"||k==="arrowright")){ev.preventDefault();drillNext()}else if(!mc&&(k==="g"||k==="m"))drillMark(k==="g"?1:0)}
  else if(h==="#/fm"&&FT&&FT.i<FT.q.length&&k==="enter"&&!(f&&f.tagName==="BUTTON")){ev.preventDefault();fmStep()}});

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
function planOrder(){const c=(S.check||{}).weak||[];return weakIds().sort((a,b)=>(WT[b]||0)*(c.includes(b)?1.6:1)-(WT[a]||0)*(c.includes(a)?1.6:1))}
function nextCard(){const o=planOrder();
  const run=EX().findIndex((e,i)=>live(exSt(i)));if(run>=0)return `<div class="card next"><div class="small">Exam in progress</div><b class="nx">${EX()[run].name}</b><button class="pri wide" onclick="go('#/e/${run}')">Continue the exam</button></div>`;
  if(!o.length)return `<div class="card next"><div class="small">Next step</div><b class="nx">All 25 topics are Ready 🎉</b><button class="pri wide" onclick="go('#/exams')">Do a final in exam mode</button></div>`;
  const t=T$(o[0]),p=Math.round(WT[t.id]||0),miss=((S.check||{}).weak||[]).includes(t.id);
  return `<div class="card next"><div class="small">Best next step</div><b class="nx">${t.ic} ${esc(t.t)}</b><div class="small">${p?`about ${p} of 34 points in the practice finals`:"small, but quick to win"}${miss?" · you missed it in the level check":""}</div><div class="two"><button onclick="go('#/t/${t.id}')">Learn it</button><button class="pri" onclick="drillStart(['${t.id}'])">▶ Drill it</button></div></div>`}
function progressCard(){const r=TOPICS.filter(t=>isReady(t.id)).map(t=>t.id),p=ptsOf(r);return `<div class="card"><div class="row"><b>Points you have proven</b><span class="small" style="margin-left:auto">about ${p} of 34</span></div><div class="bar" style="margin:8px 0"><i style="width:${Math.round(100*p/34)}%"></i></div><div class="small">${r.length} of ${TOPICS.length} topics Ready · ${pct()}% marked done</div></div>`}
function planView(){const o=planOrder(),P=window.PLAN||[];
  return `<h2>🗓️ Final plan</h2>${o.length?`<div class="card"><b>Your order, biggest points first</b><p class="small" style="margin:.3em 0 .6em">Built from your weak topics${S.check?" and your level check":""}. It updates as topics turn green.</p><ol class="plan">${o.slice(0,10).map(t=>`<li><button onclick="go('#/t/${t}')"><span>${T$(t).ic} ${esc(T$(t).t)}</span><small>${Math.round(WT[t]||0)?"≈ "+Math.round(WT[t])+" pts":"&lt; 1 pt"}</small></button></li>`).join("")}</ol>${o.length>10?`<p class="small">Then ${o.length-10} smaller ones. See the Weak tab.</p>`:""}</div>`:""}`+P.map(p=>`<div class="card"><b>${p.t}</b><ul style="margin:.4em 0 0;padding-left:20px">${p.items.map(i=>`<li style="margin:4px 0">${M(i)}</li>`).join("")}</ul></div>`).join("")}
