"use strict";
/* Welcome screen + adaptive level check. Uses the helpers from index.html (S, save, rec, M, esc, TOPICS, EX, go, render, drillStart). */
const VERS=17,OBMIN=8,OBMAX=10;
const LV=[null,
  {n:"Warm-up",name:"Starter",c:"#ff6b81",msg:"Start with the basics. They are the fastest points to win."},
  {n:"Basic",name:"Building",c:"#ff9e5e",msg:"The basics are coming together. Close the gaps below first."},
  {n:"Medium",name:"Solid",c:"#ffb703",msg:"You can do standard questions. Now fix the weak spots."},
  {n:"Hard",name:"Strong",c:"#4cc9f0",msg:"Hard questions are within reach. Polish the topics below."},
  {n:"Final-level",name:"Final-ready",c:"#52e0a0",msg:"You handle final-level questions. Keep it sharp with a timed final."}];
let OB=null;
const topic=T$;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const slowQ=r=>r.ok&&r.ms>LIM.MC;
/* average points a topic is worth in the practice finals (out of 34) */
const WT=(()=>{const w={},E=EX();E.forEach(e=>e.q.forEach(q=>{w[q.tag]=(w[q.tag]||0)+({MC:1,SR:2}[q.t]||3)/E.length}));return w})();

/* ---------- adaptive engine ---------- */
/* ability estimate on the 1-5 scale from all answers so far (a miss on an easy question costs more than one on a hard question) */
function ability(res){let a=0,b=0;for(let t=0;t<=6;t+=.1){let p=Math.exp(-((t-3)**2)/8);res.forEach(r=>{const k=.15+.85/(1+Math.exp(-1.8*(t-r.l+.5)));p*=r.ok?k:1-k});a+=p*t;b+=p}return a/b}
const levelOf=res=>Math.max(1,Math.min(5,Math.round(ability(res))));
/* right = one level up, right but slow = same level, wrong or unsure = one level down */
function nextLevel(res,start){if(!res.length)return start;const r=res[res.length-1];return Math.max(1,Math.min(5,r.l+(r.ok?(slowQ(r)?0:1):-1)))}
function finished(res){const n=res.length;if(n<OBMIN)return false;if(n>=OBMAX)return true;return levelOf(res)===levelOf(res.slice(0,-1))&&levelOf(res)===levelOf(res.slice(0,-2))}
function pickQ(l,used){
  const last=(S.check||{}).weak||[],seen=S.seenQ||[];
  const free=BANK.filter(q=>!used.includes(q.tag));
  const near=Math.min(...free.map(q=>Math.abs(q.l-l)));
  const sc=q=>(seen.includes(q.id)?-4:0)+(last.includes(q.tag)?3:0)+(isReady(q.tag)?0:1)+Math.min(WT[q.tag]||0,3)/3+Math.random()*2;
  const q=free.filter(q=>Math.abs(q.l-l)===near).map(q=>[sc(q),q]).sort((a,b)=>b[0]-a[0])[0][1];
  const ord=shuf([0,1,2,3]);
  return Object.assign({},q,{o:ord.map(i=>q.o[i]),n:ord.map(i=>q.n[i]),a:ord.indexOf(0)})}

/* ---------- screen ---------- */
const OBSYM="π ∑ √ ∞ x² Δ θ % ≥ log ƒ(x) i e n!".split(" ").map((c,i)=>`<span style="left:${(i*37+6)%94}%;font-size:${22+(i*7)%26}px;animation-delay:${-(i*2.3).toFixed(1)}s;animation-duration:${18+(i*3)%11}s">${c}</span>`).join("");
const byId=i=>document.getElementById(i);
function obOpen(retake){
  if(OB)return;OB={ph:S.user&&retake?"intro":"name",q:null,sel:-1,done:false,res:[],used:[],t0:0,busy:false,tm:0};
  const e=document.createElement("div");e.id="ob";e.setAttribute("role","dialog");e.setAttribute("aria-modal","true");e.setAttribute("aria-label","Welcome and level check");
  e.innerHTML=`<div class="obsym" aria-hidden="true">${OBSYM}</div><div class="obwrap" id="obw"></div>`;
  document.body.appendChild(e);document.documentElement.classList.add("obon");["app","nav"].forEach(i=>byId(i).inert=true);obDraw()}
function obClose(then){
  if(!OB)return;clearTimeout(OB.tm);obRec();OB=null;const e=byId("ob");document.documentElement.classList.remove("obon");["app","nav"].forEach(i=>byId(i).inert=false);
  if(e){e.id="obgone";e.inert=true;setTimeout(()=>e.remove(),240)}
  if(then)then();else render()}
/* swap the card: short fade out, then the new one comes in. The background is never redrawn, so it keeps floating. */
function obSwap(){if(!OB||OB.busy)return;const c=byId("obw").firstElementChild;if(!c)return obDraw();OB.busy=true;c.classList.add("out");setTimeout(()=>{if(OB){OB.busy=false;obDraw()}},150)}
function obDraw(){
  const w=byId("obw"),v={name:obNameView,intro:obIntroView,q:obQView,sub:obSubView,res:obResView}[OB.ph]();w.innerHTML=v;byId("ob").scrollTop=0;
  const inp=byId("obname"),card=w.firstElementChild;
  if(inp&&matchMedia("(hover:hover)").matches){inp.focus();inp.select()}else{card.tabIndex=-1;card.focus({preventScroll:true})}
  if(OB.ph==="q")OB.t0=Date.now();
  if(OB.ph==="res")requestAnimationFrame(()=>requestAnimationFrame(()=>{const r=byId("obladder");if(r)r.classList.add("go")}))}
function obNameView(){return `<div class="obcard hello"><div class="oblogo">π</div><h1><span>Pre-Calc</span> <span>Final</span> <span>Guide</span></h1><div class="late"><label for="obname" class="dim">Welcome! What should I call you?</label><input id="obname" maxlength="24" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go" placeholder="Your username" value="${esc(S.user||"")}"><button class="pri wide" data-main onclick="obName()">Continue →</button></div></div>`}
function obIntroView(){return `<div class="obcard in"><div class="obhi">👋</div><h1>Hi, ${esc(S.user)}!</h1><p>Quick level check: <b>${OBMIN} to ${OBMAX} questions</b>, about 5 minutes. It starts ${startLevel()>1?"near your last level":"easy"} and follows your level.</p><p class="dim">Nothing is marked while you answer. After <b>Submit</b> you get your level, every mistake and how to solve it. If you don't know one, press <b>Not sure</b>. Guessing hides your weak spots.</p><button class="pri wide" data-main onclick="obStart()">Start →</button><button class="ghost wide" onclick="obClose()">Skip for now</button><p class="small keys"><kbd>A</kbd>–<kbd>D</kbd> or <kbd>↑</kbd><kbd>↓</kbd> choose · <kbd>Enter</kbd> next</p></div>`}
function obName(){const i=byId("obname"),v=i.value.trim();if(!v){obShake();i.focus();return}S.user=v.slice(0,24);save();i.blur();OB.ph="intro";obSwap()}
function obShake(){const c=byId("obw").firstElementChild;c.classList.remove("hello","in","shake");void c.offsetWidth;c.classList.add("shake")}
const startLevel=()=>S.check&&S.check.lv?Math.max(1,Math.min(3,S.check.lv-1)):1;
function obStart(){if(OB.busy)return;OB.res=[];OB.used=[];OB.start=startLevel();OB.ph="q";obLoad();obSwap()}
function obLoad(){OB.q=pickQ(nextLevel(OB.res,OB.start),OB.used);OB.used.push(OB.q.tag);OB.sel=-1;OB.done=false;S.seenQ=(S.seenQ||[]).filter(x=>x!==OB.q.id).concat(OB.q.id).slice(-30);save()}
function obQView(){const q=OB.q,i=OB.res.length,n=Math.max(OBMIN,i+1);
  let d="";for(let k=0;k<n;k++)d+=`<i class="${k<i?"did":k===i?"cur":""}"></i>`;
  return `<div class="obcard in"><div class="obdots" aria-hidden="true">${d}</div><div class="row obtop"><span class="small obn">Question ${i+1}</span></div><div class="obq">${M(q.q)}</div><div id="obopts">${q.o.map((o,j)=>`<button class="obopt" aria-pressed="false" onclick="obSel(${j})"><b>${"ABCD"[j]}</b><span>${M(o)}</span></button>`).join("")}</div><div class="obact"><button class="pri" id="obmain" data-main onclick="obEnter()">Next →</button><button id="obuns" onclick="obUnsure()">Not sure</button><button class="ghost" id="obskip" onclick="obClose()">Exit</button></div></div>`}
function obSel(j){if(!OB||OB.ph!=="q"||OB.done||OB.busy)return;OB.sel=j;[...byId("obopts").children].forEach((b,k)=>{b.classList.toggle("sel",k===j);b.setAttribute("aria-pressed",k===j)})}
function obUnsure(){if(OB&&OB.ph==="q"&&!OB.done&&!OB.busy)obAnswer(false,true)}
/* only stores the answer: right or wrong is shown after Submit */
function obAnswer(ok,unsure){
  const q=OB.q,ms=Math.min(Date.now()-OB.t0,6e5);OB.done=true;
  OB.res.push({ok,unsure,ms,id:"p:"+q.id,sel:unsure?-1:OB.sel,x:{id:"p:"+q.id,t:q.tag,k:"MC",q:q.q,o:q.o,n:q.n,ai:q.a,w:q.w},tag:q.tag,l:q.l,q:q.q,note:ok||unsure?"":q.n[OB.sel],pick:ok||unsure?"":q.o[OB.sel]});obNext()}
function obRec(){if(!OB||OB.saved)return;OB.saved=1;OB.res.forEach(r=>rec(r.tag,r.id,"MC",r.ok,r.ms))}
function obSubView(){const n=OB.res.length;return `<div class="obcard in obc"><div class="obhi">📨</div><h1>${n} questions answered</h1><p>Submit to see your level, your mistakes and the full solutions.</p><button class="pri wide" data-main onclick="obEnter()">Submit</button></div>`}
function obNext(){if(!OB||OB.ph!=="q"||!OB.done||OB.busy)return;if(finished(OB.res))OB.ph="sub";else obLoad();obSwap()}
function obEnter(){if(!OB||OB.busy)return;
  if(OB.ph==="name")return obName();if(OB.ph==="intro")return obStart();if(OB.ph==="res")return obClose();if(OB.ph==="sub"){obRec();obEnd();return obSwap()}
  if(OB.done)return obNext();if(OB.sel<0)return obShake();obAnswer(OB.sel===OB.q.a,false)}

/* ---------- result ---------- */
function obEnd(){
  const R=OB.res,lv=levelOf(R),old=S.check,why={};
  const bad=R.filter(r=>!r.ok||slowQ(r)).sort((a,b)=>(a.ok-b.ok)||(a.l-b.l)||((WT[b.tag]||0)-(WT[a.tag]||0)));
  bad.forEach(r=>why[r.tag]={k:r.ok?"slow":r.unsure?"unsure":"wrong",note:r.note,pick:r.pick,q:r.q,l:r.l});
  const good=R.filter(r=>r.ok&&!slowQ(r)).map(r=>r.tag);
  /* weak last time and not tested now: still weak until proven */
  const kept=old&&old.why?(old.weak||[]).filter(t=>!R.some(r=>r.tag===t)&&!isReady(t)):[];kept.forEach(t=>why[t]=Object.assign({},old.why[t],{old:1}));
  const next=TOPICS.map(t=>t.id).filter(t=>!R.some(r=>r.tag===t)&&!isReady(t)).sort((a,b)=>(WT[b]||0)-(WT[a]||0)).slice(0,3);
  S.check={date:new Date().toISOString().slice(0,10),lv,lvl:LV[lv].name,weak:bad.map(r=>r.tag).concat(kept),why,good,next,right:R.filter(r=>r.ok).length,n:R.length,top:Math.max(0,...R.filter(r=>r.ok).map(r=>r.l)),
    was:old&&old.lv?old.lv:0,fixed:old?(old.weak||[]).filter(t=>good.includes(t)):[]};save();OB.ph="res"}
/* one or two sentences about how this person missed points, not just where */
function obStory(c){const W=Object.values(c.why).filter(w=>!w.old),k=x=>W.filter(w=>w.k===x).length,easy=W.filter(w=>w.k!=="slow"&&w.l<=2).length,s=[];
  if(!W.length)return "No misses and no slow answers this time.";
  if(easy)s.push(`${easy===1?"One miss was":easy+" misses were"} on easy questions, so start there: those are quick points.`);
  else if(k("wrong")+k("unsure"))s.push("You missed only medium or hard questions. Your basics held up.");
  if(k("unsure"))s.push(`You marked ${k("unsure")} as not sure: read the big idea of ${k("unsure")===1?"that topic":"those topics"} before drilling.`);
  if(k("slow"))s.push(`${k("slow")===1?"One right answer was":k("slow")+" right answers were"} slow, and the final gives you about 4 minutes a question. Drill for speed.`);
  return s.slice(0,2).join(" ")}
function obWhy(w){return (w.old?"<b>Still open from last time.</b> ":"")+`<span class="obwq">${M(w.q)}</span><br>`+(w.k==="slow"?"Right, but slow. Drill it until it is automatic.":w.k==="unsure"?"You were not sure. Read the big idea, then drill.":`You chose <b>${M(w.pick)}</b>. ${M(w.note)}`)}
function obPts(t){const p=Math.round(WT[t]||0);return p>1?`<em>about ${p} of 34 points in the practice finals</em>`:""}
function obRow(t,txt,i){const T=topic(t);return `<div class="obrow" style="--i:${i}"><div><b>${T.ic} ${esc(T.t)}</b><p>${txt}</p>${obPts(t)}</div><button onclick="obGo('${t}')" aria-label="Open ${esc(T.t)}">Open</button></div>`}
function obResView(){const c=S.check,L=LV[c.lv],W=c.weak;
  const move=c.was&&c.was!==c.lv?(c.lv>c.was?`Up from ${LV[c.was].name} last time.`:`Last time you were ${LV[c.was].name}.`):"";
  return `<div class="obcard in" style="--c:${L.c}"><div class="small obc">${esc(S.user)}, your level is</div><h1 class="obc oblvl">${L.name}</h1><div id="obladder" class="obladder" aria-label="Level ${c.lv} of 5">${[1,2,3,4,5].map(k=>`<i class="${k<=c.lv?"on":""}" style="--k:${k}"></i>`).join("")}</div><p class="dim obc">${c.right} of ${c.n} right${c.top?` · hardest solved: ${LV[c.top].n}`:""}${move?`<br>${move}`:""}</p><p>${c.lv<3&&W.some(t=>!c.why[t].old&&c.why[t].k!=="slow"&&c.why[t].l<=2)?"":L.msg+" "}${obStory(c)}</p>${c.fixed.length?`<p class="obfix">✓ Better than last time: ${c.fixed.map(t=>esc(topic(t).t)).join(", ")}</p>`:""}
  ${W.length?`<div class="sec">Work on these, in this order</div>${W.map((t,i)=>obRow(t,obWhy(c.why[t]),i)).join("")}`:c.next.length?`<div class="sec">Not proven yet, try these next</div>${c.next.map((t,i)=>obRow(t,"Not in this check.",i)).join("")}`:""}
  ${(m=>m.length?`<div class="sec">Your mistakes, step by step</div>${m.map(r=>`<div class="card rv no"><div class="row small"><span class="rvt no">${r.unsure?"Not sure":"✗ Wrong"}</span><span>Question ${OB.res.indexOf(r)+1} · ${esc(topic(r.tag).t)}</span></div><div class="pq">${M(r.q)}</div>${rvBody(r.x,{pick:r.sel},false)}</div>`).join("")}`:"")(OB.res.filter(r=>!r.ok))}
  <div class="obact"><button class="pri" onclick="obDrill()">▶ Drill ${W.length===1?"this":"these"}</button><button data-main onclick="obClose()">Open the guide</button></div>
  <p class="small">A topic turns green after at least 4 answers that are mostly right and not slow. Your mistakes from this check are on the Weak page.</p></div>`}
function obGo(t){obClose(()=>{go("#/t/"+t);render()})}
function obDrill(){const c=S.check,w=c.weak.length?c.weak:c.next;obClose(()=>drillStart(w.length?w:undefined))}

document.addEventListener("keydown",ev=>{
  if(!OB||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=ev.key,f=document.activeElement;
  if(k==="Enter"){ /* a focused side button (Not sure, Exit, Open...) keeps its own Enter */
    if(f&&f.tagName==="BUTTON"&&!f.classList.contains("obopt")&&!("main" in f.dataset))return;
    ev.preventDefault();if(!ev.repeat)obEnter();return}
  if(OB.ph!=="q")return;
  if(k==="ArrowRight"){ev.preventDefault();if(!ev.repeat)obEnter();return}
  if(OB.done)return;
  const m={a:0,b:1,c:2,d:3,"1":0,"2":1,"3":2,"4":3}[k.toLowerCase()];
  if(m!==undefined){ev.preventDefault();obSel(m)}
  else if(k==="ArrowDown"||k==="ArrowUp"){ev.preventDefault();obSel(OB.sel<0?(k==="ArrowDown"?0:3):(OB.sel+(k==="ArrowDown"?1:3))%4)}});
/* time away from the tab does not count as slow */
let obHid=0;document.addEventListener("visibilitychange",()=>{if(document.hidden)obHid=Date.now();else if(obHid){const d=Date.now()-obHid;Q0+=d;if(OB)OB.t0+=d;obHid=0}});

/* ---------- home cards ---------- */
function whatsNew(){if(S.seenVer===VERS||!S.user)return "";return `<div class="card" style="border-left:5px solid var(--g)"><div class="row"><b>✨ What changed (v${VERS})</b><button style="margin-left:auto" onclick="S.seenVer=${VERS};save();render()">Got it</button></div><ul style="margin:6px 0 0;padding-left:18px" class="small"><li><b>Finals are a staircase now</b>: Level 3, 4 and 5 have clean numbers, but each one needs a deeper understanding. Variants 1 and 2 are the same as before</li><li><b>Polynomial division</b>: the question now says synthetic or long, and the solution is written out in that method. 8 new questions</li><li><b>Weak now means only your real mistakes</b>, listed one by one with the solution. What you never tried is "Not tried"</li><li><b>One Submit at the end.</b> Finals, drills, quick checks and the level check no longer show right or wrong after each question</li><li><b>Answered, but not sure</b>: a new button on every question. You keep the points, you see the full solution, and the question goes to Weak</li><li><b>Word problems are only words now</b>: you build the variables, the inequalities and the profit yourself</li><li><b>Every mistake explained</b>: your answer, the correct one, why yours is wrong and all the steps</li><li><b>Short written answers in the finals are checked for you</b>, in any right form: 3/4 or 0.75, roots in any order, with or without x =</li><li>Your saved progress is kept</li></ul></div>`}
function whoCard(){if(!S.user)return "";const c=S.check&&S.check.lv?S.check:null,w=c?(c.weak.length?c.weak:c.next).filter(t=>!isReady(t)):[];
  return `<div class="card"><div class="row"><b>Hi, ${esc(S.user)} 👋</b><span class="small" style="margin-left:auto">${c?`Level: <b style="color:${LV[c.lv].c}">${c.lvl}</b>`:"No level check yet"}</span></div>${w.length?`<div class="small" style="margin-top:8px">Your points to work on:</div><div class="obchips">${w.map(t=>`<button onclick="go('#/t/${t}')">${topic(t).ic} ${esc(topic(t).t)}</button>`).join("")}</div>`:""}<div class="row" style="margin-top:8px">${w.length?`<button class="pri" onclick="drillStart(${esc(JSON.stringify(w))})">▶ Drill them</button>`:""}<button class="${w.length?"":"pri"}" onclick="obOpen(true)">${c?"Retake level check":"Take the level check"}</button></div></div>`}
