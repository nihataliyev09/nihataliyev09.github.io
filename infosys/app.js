"use strict";
/* State, helpers, pages */
const KEY="infosysGuideV1",VERS=29,EXAM=new Date(2027,0,5),SLOW=75e3,NOTES="https://ada-site.github.io/SITE-1101/notes/";
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,$=i=>document.getElementById(i);
let S={user:"",seenVer:0,stat:{},check:null,ex:{},run:null,lo:{}};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
/* d = when the question was answered, in seconds. Answers from before v7 get -n..-1: their order is known, their date is not */
const stamp=r=>{r.forEach((x,i)=>{if(!Number.isFinite(x.d))x.d=i&&r[i-1].d>0?r[i-1].d+1:i-r.length});return r};
Object.values(S.stat).forEach(s=>stamp(s.r));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const md=s=>esc(s).replace(/\n/g,"<br>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\^\{([^}]*)\}/g,"<sup>$1</sup>").replace(/_\{([^}]*)\}/g,"<sub>$1</sub>");
const shuf=(a,r=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const TP=Object.fromEntries(TOPICS.map(t=>[t.id,t])),post=t=>t.w>7;
const WK={8:"Telecom and networks",9:"The Internet",10:"Web and cloud",11:"Databases",12:"SQL and transactions",13:"AI and machine learning",14:"System development",15:"Ethics and security",1:"Before the midterm (weeks 1–7)"};
/* the deeper the circle, the hotter the fire: ember red to blue */
const WC={1:"#5b4438",8:"#8a3412",9:"#9a2a10",10:"#a31f1c",11:"#a11a3c",12:"#8f1a5c",13:"#76247e",14:"#542f96",15:"#2f45a6"};
const wk=t=>post(t)?t.w:1;

/* ---------- items ---------- */
const IT={};
TOPICS.forEach(t=>{
  t.q.forEach((q,i)=>{const id=t.id+":"+i,x={id,t:t.id,l:q[0],q:q[1]};if(q.h)x.h=1;if(q.v)x.v=1;if(q.n)x.n=1;if(q.s)x.s=1;if(q.xw)x.xw=1;if(q.r)x.r=1;if(q.lo)x.lo=q.lo;
    if(Array.isArray(q[2])){x.k="mc";x.o=q[2].map(o=>o.replace(/^\*/,""));x.a=q[2].map((o,j)=>o[0]==="*"?j:-1).filter(j=>j>=0);x.e=q[3]}
    else{x.k="fill";x.f=q[2].slice(1).split("|");if(q[3][0]==="!"){x.no=q[3].slice(1).split("|");x.e=q[4]}else x.e=q[3]}
    IT[id]=x});
  t.terms.forEach((m,i)=>{const id="t:"+t.id+":"+i;IT[id]={id,t:t.id,l:2,k:"fill",term:1,q:"Which term is this? "+m[1][0].toUpperCase()+m[1].slice(1)+".",f:m[0].split("|"),e:"For example: "+m[2]}})});
/* "id~2" = version 2 of a question (again.js), used in the trials of mix.js */
const itOf=id=>{const[b,f]=String(id).split("~"),I=Object.hasOwn(IT,b)?IT[b]:undefined;return I&&f!==undefined?(VF[b]||[])[+f]:I};
const QS=Object.values(IT).filter(x=>!x.term);

/* ---------- typed answers ---------- */
const nrm=s=>String(s).toLowerCase().replace(/(\d),(\d)/g,"$1.$2").replace(/^\s*(a|an|the)\s+/,"").replace(/[^\p{L}\p{N}.\-−]/gu,"").replace(/(\D)[\-−]|^[\-−](?=\D)/gu,"$1").replace(/\.$/,"");
function lev(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=t}}return d[b.length]}
const NAMES=new Set();TOPICS.forEach(t=>t.terms.forEach(m=>m[0].split("|").forEach(n=>NAMES.add(nrm(n)))));["eight","mean","model"].forEach(w=>NAMES.add(w));
/* 2 = right, 1 = right with a typing mistake, 0 = wrong */
function match(txt,it){const u=nrm(txt);if(!u)return 0;const F=it.f.map(nrm);
  if(F.includes(u))return 2;if(it.no&&it.no.some(n=>nrm(n)===u))return 0;
  if(F.some(f=>/^[\d.\-−]+$/.test(f))&&/^[\-−]?[\d.]+$/.test(u))return F.some(f=>parseFloat(f)===parseFloat(u))?2:0;
  if(NAMES.has(u)||/\d/.test(u))return 0;
  return F.some(f=>f.length>=5&&lev(u,f)<=(f.length>=10?2:1))?1:0}
const okMC=(it,sel)=>sel.length===it.a.length&&it.a.every(i=>sel.includes(i));
const offBy=(it,sel)=>it.o.filter((o,i)=>it.a.includes(i)!==sel.includes(i)).length;

/* ---------- finals: 25 questions like the midterm announcement (18 multiple choice, 7 fill-in), 20 after the midterm, 5 before ---------- */
const NF=3,DUR=50*60e3;
const FIN=(()=>{let s=1101;const r=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const used=new Set(),hot=new Set(),cnt={},out=[],free=(t,k,h)=>QS.filter(x=>x.t===t&&x.k===k&&!used.has(x.id)&&!x.v&&!x.n&&x.l>1&&(h?x.h&&!hot.has(t):!x.h));
  const pickT=(ts,n)=>{const c=[];for(let i=0;i<n;i++){const o=shuf(ts,r).sort((a,b)=>(cnt[a.id]||0)-(cnt[b.id]||0));const t=o.find(x=>!c.includes(x.id))||o[0];cnt[t.id]=(cnt[t.id]||0)+1;c.push(t.id)}return c};
  for(let v=0;v<NF;v++){let sl=[];[8,9,10,11,12,13,14,15].forEach((w,i)=>sl.push(...pickT(TOPICS.filter(t=>t.w===w),(i+v)%2?2:3)));sl.push(...pickT(TOPICS.filter(t=>!post(t)),5));sl=shuf(sl,r);
    const ids=[];let f=7,hq=8;sl.forEach((t,i)=>{const F=free(t,"fill"),C=free(t,"mc");const left=sl.length-i;let k=(f>0&&F.length>1&&(r()<.45||left<=f))||C.length<3&&F.length?"fill":"mc";if(k==="fill"&&f<=0)k="mc";const hl=hq&&r()<.62?free(t,k,1):[];const x=shuf(hl.length?hl:k==="fill"?F:C,r)[0]||F[0]||C[0];if(x.h){hot.add(t);hq--}if(x.k==="fill")f--;used.add(x.id);ids.push(x.id)});
    out.push(ids)}
  return out})();
/* Finals 4 and 5: only questions in the wording of the exam (data9.js), chosen once with a fixed seed: 14 + 6 from weeks 8-15, 4 + 1 from weeks 1-7 */
(()=>{let s=2612;const r=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const used=new Set(),cnt={};
  const pick=(ts,n)=>shuf(ts,r).sort((a,b)=>(cnt[a.id]||0)-(cnt[b.id]||0)).slice(0,n).map(t=>{cnt[t.id]=(cnt[t.id]||0)+1;return t.id}),one=(t,k)=>{const x=shuf(QS.filter(x=>x.s&&x.t===t&&x.k===k&&!used.has(x.id)),r)[0];if(x)used.add(x.id);return x&&x.id};
  for(let v=0;v<2;v++){const A=shuf([8,9,10,11,12,13,14,15].flatMap((w,i)=>pick(TOPICS.filter(t=>t.w===w),(i+v)%2?2:3)),r),B=pick(TOPICS.filter(t=>!post(t)),5);const q=(L,f)=>{let n=f;return L.map(t=>{const id=n>0?one(t,"fill"):0;if(id){n--;return id}return one(t,"mc")})};FIN.push(shuf([...q(A,6),...q(B,1)],r))}})();
const locked=()=>{const l=new Set();FIN.forEach((f,v)=>{if(!S.ex[v])f.forEach(i=>l.add(i))});return l};
const pool=()=>{const l=locked();return QS.filter(x=>!l.has(x.id))};

/* Finals 6 and 7: exactly the structure announced on Dec 23: after the midterm 15 + 5 fill-in, before it 3 + 2. Fixed lists, so new questions never change them */
FIN.push(["tele:24","nn:25","db:22","dns:23","logic:29","osi:19","modes:16","ip:27","cloud:20","markup:20","web:28","big:22","nosql:26","dbms:21","sql:25","reg:27","sdlc:31","roles:21","meth:29","eth:29","alg:24","info:31","bin:19","hw:24","gates:18"],["devs:27","algo:20","ip:29","sql:26","web:29","topo:17","dist:16","addr:20","markup:19","er:19","models:21","db:20","dbms:22","ai:23","nn:27","test:25","sdlc:28","soc:18","sec:38","eth:34","alg:32","bin:18","soft:30","mem:22","info:29"]);

/* ---------- tracking: a topic is Weak until proven ---------- */
/* f = which version of the question was answered (again.js) */
function rec(id,ok,ms,f){const t=IT[id].t,was=isReady(t),st=S.stat[t]=S.stat[t]||{r:[]};st.r=st.r.filter(r=>r.id!==id);st.r.push({id,ok:ok?1:0,s:ok&&ms>SLOW?1:0,t:Math.round(ms/1000),d:Math.max(Math.floor(Date.now()/1e3),(st.r.length?st.r[st.r.length-1].d:0)+1)});if(f)st.r[st.r.length-1].f=f;st.r=st.r.slice(-100);save();if(!was&&isReady(t)){toast("✓ "+TP[t].t+": Ready");party()}}
function tstat(t){const r=((S.stat[t]||{}).r||[]).slice(-8),good=r.filter(x=>x.ok&&!x.s).length;return{n:r.length,good,ok:r.filter(x=>x.ok).length,slow:r.filter(x=>x.s).length,ex:r.filter(x=>x.id.slice(0,2)!=="t:").length}}
/* Ready also needs one hell question right, so easy points alone never count */
const hellOk=t=>((S.stat[t]||{}).r||[]).some(x=>x.ok&&IT[x.id]&&IT[x.id].h);
const isReady=t=>{const s=tstat(t);return s.n>=5&&s.ex>=3&&s.good/s.n>=.8&&hellOk(t)};
const need=t=>{const s=tstat(t);return!s.n?"not tested yet":s.good/s.n>=.8?(s.n<5?`${s.good} of ${s.n} right, ${5-s.n} more to go`:s.ex<3?"a few exam-style questions to go":"one hell question to go"):s.slow>s.n-s.ok?`${s.ok} of last ${s.n} right, but slow`:`${s.good} of last ${s.n} right`};
/* exam weight estimate: 20 questions spread evenly over weeks 8-15, 5 over weeks 1-7 */
const wt=t=>post(t)?2.5/TOPICS.filter(x=>x.w===t.w).length:5/TOPICS.filter(x=>!post(x)).length;
const weak=()=>TOPICS.filter(t=>!isReady(t.id)).sort((a,b)=>rank(b)-rank(a));
const inCheck=id=>S.check&&S.check.weak.includes(id)?1:0;
function rank(t){const s=tstat(t.id);return wt(t)*(s.n?1.9-s.good/s.n:1.15)+inCheck(t.id)*.5}
const missed=()=>Object.values(S.stat).flatMap(s=>s.r).filter(r=>!r.ok&&IT[r.id]).map(r=>IT[r.id]);
const bdg=id=>isReady(id)?'<span class="bdg ok">● Ready</span>':'<span class="bdg no">● Weak</span>';

/* ---------- small effects ---------- */
function toast(t){let e=$("toast");if(!e){e=document.createElement("div");e.id="toast";e.setAttribute("role","status");document.body.append(e)}e.textContent=t;e.className="";void e.offsetWidth;e.className="on"}
function party(){if(RM||FX==="off")return;const p=document.createElement("div");p.className="party";p.innerHTML=[...Array(FX==="low"?12:36)].map((_,i)=>`<i style="left:${Math.random()*100}%;background:${["#ff5a1f","#ffb020","#ffe08a","#ff3b2f","#5cc8ff"][i%5]};--x:${Math.random()*160-80}px;--r:${Math.random()*900-450}deg;animation-delay:${Math.random()*.4}s"></i>`).join("");document.body.append(p);setTimeout(()=>p.remove(),3200)}
function arm(b,fn,txt){if(b.dataset.a){fn();return}b.dataset.a=1;const o=b.innerHTML;b.innerHTML=txt;setTimeout(()=>{if(b.isConnected){b.innerHTML=o;delete b.dataset.a}},3000)}
let SPK=0;
function speak(id,b){if(!("speechSynthesis"in window)){toast("This browser cannot read aloud");return}if(SPK){speechSynthesis.cancel();SPK=0;b.textContent="🎧 Listen";return}
  const t=TP[id],L=[t.t+".",t.big,...t.terms.map(m=>m[0].split("|")[0]+": "+m[1]+"."),t.hook];SPK=1;b.textContent="⏹ Stop";L.forEach((s,i)=>{const u=new SpeechSynthesisUtterance(s.replace(/[`*_^{}]/g,""));u.lang="en-US";u.rate=.95;if(i===L.length-1)u.onend=()=>{SPK=0;if(b.isConnected)b.textContent="🎧 Listen"};speechSynthesis.speak(u)})}

/* ---------- pages ---------- */
const go=h=>{if(location.hash===h)render();else location.hash=h};
function left(){const n=new Date(),d=Math.round((EXAM-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);return d<0?["Done","The final was on"]:d?[`${d} day${d>1?"s":""}`,"until the final"]:["Today","Good luck!"]}
const tile=t=>`<a class="tile" href="#/t/${t.id}" style="--c:${WC[wk(t)]}"><span class="ic">${t.e}</span><b>${esc(t.t)}</b><small>${isReady(t.id)?'<i class="ok">✓ Ready</i>':`<i>Weak</i> ${need(t.id)}`}</small></a>`;
function home(){const L=left(),w=weak(),rd=TOPICS.length-w.length,n=w[0],m=missed().length,run=S.run;
  return`<div class="hero"><canvas id="hc"></canvas><div class="hin"><small>SITE 1101 · Principles of Information Systems</small><h1>${calm()?"Final exam guide":"Inferno"}</h1><p class="ln">${calm()?"Notes, outcomes and practice for every week.":"The way through the final exam goes down."}</p><div class="big">${L[0]}</div><div>${L[1]} · <b>Tue, Jan 5</b></div></div></div>
${lookBar()}
${S.seenVer<28?`<div class="card note"><div class="row"><b>🔥 What is new</b><button class="mini push" onclick="S.seenVer=VERS;save();render()">Got it</button></div><ul><li><b>📅 New date of the final</b>: Tuesday, January 5. The countdown and the plan are updated</li><li><b>🧠 Before midterm: quick recall</b>: 18 key ideas from weeks 1–7 in one short round, on this page and under Finals</li><li><b>🤔 Right, but not sure</b>: guessed it? Tap this under a right answer, and it counts as a mistake and comes back as a different question. In finals and trials, tap Not sure while you answer, or mark it later in your answers</li><li><b>⏱ Trials that mix the weeks</b> (optional): for example weeks 8, 9 and 10 in one exam. They stand under the notes of <a href="#/w">each week</a>, from week 9 on</li><li><b>🔁 Mistakes come back as different questions</b>: same idea, new situation or new numbers. In the tests of the weeks each idea now has five different questions. Right? Then a second different one comes at once. Only when both are right, the mistake is fixed. Ready for the tests of <a href="#/w">all weeks</a> and for all seven finals</li><li><b>🌐 Русский и Azərbaycanca</b>: simple explanations under the notes of every week. Choose the language at the top of <a href="#/w/8">a week</a>. Questions stay in English, like the exam</li><li><b>✅ Weeks</b>: a new tab with all learning outcomes, short notes, a small test and a checklist for <a href="#/w">every week</a></li><li><b>⏱ Finals 6 and 7</b>: exactly the structure that the instructor announced on Dec 23</li><li><b>🎨 Three looks</b>: Calm is plain and light, Calm Dark is the same for the night, Fire is the one you know. Choose at the top of this page</li><li><b>🔄 Sync progress</b>: take your results from the laptop to the phone and back with a code. It is <a href="#/sync">at the bottom of this page</a></li><li>Your progress and all finals stay as they were. ${QS.length} questions in total</li></ul></div>`:""}
${run?`<div class="card nxt"><b class="nx">⏱ A final is running</b><button class="pri w" onclick="go('#/x')">Continue</button></div>`:""}
${qrCard()}
<div class="card"><div class="row"><b>Hi, ${esc(S.user||"friend")} 👋</b>${S.check?`<span class="push">Level: <b style="color:${LV[S.check.lvl].c}">${LV[S.check.lvl].name}</b></span>`:'<span class="push small">No level check yet</span>'}</div>${S.check&&S.check.weak.filter(i=>!isReady(i)).length?`<p class="small">Your points to work on:</p><div class="chips">${S.check.weak.filter(i=>!isReady(i)).slice(0,5).map(i=>`<a href="#/t/${i}">${TP[i].e} ${esc(TP[i].t)}</a>`).join("")}</div>`:""}<button class="${S.check?"":"pri "}w" onclick="obStart()">${S.check?"Check my level again":"Take the level check (about 5 minutes)"}</button></div>
${n?`<div class="card nxt"><small>Best next step</small><b class="nx">${n.e} ${esc(n.t)}</b><small>Week ${n.w} · ${need(n.id)}</small><div class="two"><button onclick="go('#/t/${n.id}')">Learn it</button><button class="pri" onclick="drill(['${n.id}'])">▶ Practice</button></div></div>`:`<div class="card nxt"><b class="nx">🏆 All ${TOPICS.length} topics are Ready</b><small>Keep it fresh with a full final.</small></div>`}
${coneCard(rd)}
<div class="grid"><a class="tile" href="#/topics" style="--c:#8a3412"><span class="ic">📚</span><b>All topics</b><small>weeks 8–15 first</small></a><a class="tile" href="#/exams" style="--c:#a31f1c"><span class="ic">⏱</span><b>Practice finals</b><small>and the Inferno final</small></a><a class="tile" href="#/terms" style="--c:#76247e"><span class="ic">⌨️</span><b>Type the terms</b><small>training for fill-in-the-blank</small></a><button class="tile" style="--c:#542f96" onclick="${m?"drillMissed()":"go('#/weak')"}"><span class="ic">🔁</span><b>${m?"Redo my mistakes":"Weak list"}</b><small>${m?m+" waiting":w.length+" topics"}</small></button></div>
${fmtCard()}${syncCard()}`}
const fmtCard=()=>`<div class="card"><b>What the exam looks like</b><table class="t"><tr><th></th><th>Multiple answer</th><th>Fill in</th><th>Total</th></tr><tr><td>After the midterm (weeks 8–15)</td><td>15</td><td>5</td><td><b>20</b></td></tr><tr><td>Before it (weeks 1–7)</td><td>3</td><td>2</td><td><b>5</b></td></tr><tr><td>Total</td><td>18</td><td>7</td><td><b>25</b></td></tr></table><ul class="small"><li>50 minutes, 1 point for each question.</li><li>Multiple answer: one or <b>more</b> right answers. Miss one and you get 0 points.</li><li>Fill in: partial points are possible, so never leave it empty.</li><li>One question at a time, random order, no going back. A calculator is on the screen. No paper.</li></ul><p class="small">From the instructor's announcement on Dec 23.</p></div>`;
const topicsV=()=>`<h1>📚 Topics</h1><p class="small">About 80% of the final comes from weeks 8–15, so they come first.</p><button class="pri w" onclick="drillSty()">🎓 12 questions in exam wording</button><button class="w" onclick="drillVid()">🎬 12 questions from the course videos</button>`+[8,9,10,11,12,13,14,15,1].map(k=>`<h2 class="sec">${calm()?"":`<a href="#/c/${k}">Circle ${RN[CIR.indexOf(k)]}</a> · `}${k===1?"":"Week "+k+" · "}${WK[k]}</h2><div class="grid">${TOPICS.filter(t=>wk(t)===k).map(tile).join("")}</div>`).join("");
const termRow=m=>{const n=m[0].split("|");return`<div class="tm"><b>${esc(n[0])}${n[1]&&n[1].length<8?` <em>${esc(n[1])}</em>`:""}</b><span>${md(m[1])}</span><small>${md(m[2])}</small>${n[0] in VT?visBox("11.5",VT[n[0]]):""}</div>`};
function topicV(id){const t=TP[id];if(!t)return topicsV();const i=TOPICS.indexOf(t),p=TOPICS[i-1],n=TOPICS[i+1];
  return`<a class="back" href="#/topics">← all topics</a><div class="th" style="--c:${WC[wk(t)]}"><span class="ic">${t.e}</span><h1>${esc(t.t)}</h1><div>${bdg(id)}${calm()?`<a class="pill" href="#/w/${LOW.some(W=>W.w===t.w)?t.w:1}">Week ${t.w}</a>`:`<a class="pill" href="#/c/${wk(t)}">Circle ${RN[CIR.indexOf(wk(t))]} · Week ${t.w}</a>`}<span class="pill">${need(id)}</span></div><div class="row"><button class="pri" onclick="drill(['${id}'])">▶ Practice</button><button onclick="speak('${id}',this)">🎧 Listen</button></div></div>
<div class="card idea"><b>🎯 Big idea</b><p>${md(t.big)}</p>${t.x?'<p class="small">The learning outcomes ask for this, but the lecture notes cover it only partly. The missing parts use standard textbook definitions, so check the course videos below too.</p>':""}</div>
${labCard(id)}
<h2 class="sec">Key terms</h2><div class="card tms">${t.terms.map(termRow).join("")}<button class="w" onclick="drillTerms(['${id}'])">⌨️ Type these terms from memory</button></div>
${t.clips?`<h2 class="sec">🎬 From the videos</h2><div class="card clips">${t.clips.map(c=>`<a href="https://www.youtube.com/watch?v=${c[1]}" target="_blank" rel="noopener"><b>▶ ${esc(c[0])}</b><span>${c[2]?md(c[2]):"No text of this video was available, so the questions here do not cover it. Watch it yourself."}</span></a>`).join("")}</div>`:""}<h2 class="sec">Do not mix up</h2>${t.mix.map(m=>`<div class="vs"><div><b>${md(m[0])}</b>${md(m[1])}</div><i>≠</i><div><b>${md(m[2])}</b>${md(m[3])}</div></div>`).join("")}
${t.tbl?`<h2 class="sec">In one table</h2><div class="card tw"><table class="t">${t.tbl.map((r,j)=>`<tr>${r.map((c,k)=>j&&k?`<td>${md(c)}</td>`:`<th>${md(c)}</th>`).join("")}</tr>`).join("")}</table></div>`:""}
${(t.more||[]).map(m=>`<h2 class="sec">${esc(m[0])}</h2><div class="card tw"><table class="t">${m[1].map((r,j)=>`<tr>${r.map((c,k)=>j&&(k||r.length===2&&m[1][0].join().match(/Challenges|Hurts/))?`<td>${md(c)}</td>`:`<th>${md(c)}</th>`).join("")}</tr>`).join("")}</table></div>`).join("")}${t.src?`<p class="small">${esc(t.src)}</p>`:""}
<div class="card hook"><b>🧷 Remember</b><p>${md(t.hook)}</p></div>
<div class="card"><b>Now prove it</b><p class="small">Ready = at least 5 of your last 8 answers counted, 80% right, not slow, and at least one 🔥 hell question right.</p><button class="pri w" onclick="drill(['${id}'])">▶ Practice this topic</button><p class="small">The instructor says the notes alone are not enough, so watch the videos too: <a href="${NOTES}${t.n}/#additional-material" target="_blank" rel="noopener">course videos</a> · <a href="${NOTES}${t.n}/" target="_blank" rel="noopener">original notes</a></p></div>
<div class="two">${p?`<button onclick="go('#/t/${p.id}')">← ${esc(p.t)}</button>`:"<span></span>"}${n?`<button onclick="go('#/t/${n.id}')">${esc(n.t)} →</button>`:""}</div>`}
function weakV(){const w=weak(),c=w.filter(t=>tstat(t.id).n),u=w.filter(t=>!tstat(t.id).n),m=missed().length;const row=t=>`<div class="card slim"><div class="row"><b>${t.e} ${esc(t.t)}</b><span class="push bdg no">● Weak</span></div><small>Week ${t.w} · ${need(t.id)}</small><div class="two"><button onclick="go('#/t/${t.id}')">Learn</button><button class="pri" onclick="drill(['${t.id}'])">Practice</button></div></div>`;
  return`<h1>🎯 Weak</h1><div class="card"><b>${w.length} weak · ${TOPICS.length-w.length} ready</b><div class="bar"><i style="width:${100-100*w.length/TOPICS.length}%"></i></div><p class="small">Anything not proven counts as weak, also topics you have not tried.</p><div class="row">${w.length?`<button class="pri" onclick="drill(weak().slice(0,5).map(t=>t.id))">▶ Practice the top 5</button>`:""}${m?`<button onclick="drillMissed()">🔁 Redo my mistakes (${m})</button>`:""}</div></div>${c.length?`<h2 class="sec">Tried, still weak</h2>`+c.map(row).join(""):""}${u.length?`<h2 class="sec">Not tested yet</h2>`+u.map(row).join(""):""}`}
const termsV=()=>`<h1>⌨️ Type the terms</h1><p class="small">7 questions in the exam format ask you to type the answer. You see the meaning and type the term. Small typing mistakes are fine.</p><button class="pri w" onclick="drillTerms(weak().filter(post).slice(0,6).map(t=>t.id))">▶ Mix from my weak topics</button>`+[8,9,10,11,12,13,14,15,1].map(k=>`<h2 class="sec">${k===1?"":"Week "+k+" · "}${WK[k]}</h2><div class="card tl">${TOPICS.filter(t=>wk(t)===k).map(t=>{const kn=((S.stat[t.id]||{}).r||[]).filter(r=>r.id.slice(0,2)==="t:"&&r.ok).length;return`<button onclick="drillTerms(['${t.id}'])"><span>${t.e} ${esc(t.t)}</span><small>${kn?kn+" recent right · ":""}${t.terms.length} terms</small></button>`}).join("")}</div>`).join("");
function planV(){const w=weak(),D=[["Sat 2",`Another exam today? Do that one first. Then the level check here, week 8 and its trial`,[8]],["Sun 3","Weeks 9, 10, 11, 12 with their trials. In the evening: Final 4 (exam wording)",[9,10,11,12]],["Mon 4","Weeks 13, 14, 15, then a quick look at weeks 1–7. Final 5 (exam wording), then your mistakes. More time? Finals 1–3 and the Inferno final",[13,14,15,1]],["Tue 5","Only light review: your weak terms and the hooks. Student ID with you, Blackboard password in your head",[]]];
  return`<h1>🗓️ Plan</h1><div class="card"><b>Four days</b>${D.map(d=>{const T=TOPICS.filter(t=>d[2].includes(wk(t))),r=T.filter(t=>isReady(t.id)).length;return`<div class="day"><b>${d[0]}</b><div>${d[1]}${T.length?`<div class="bar"><i style="width:${100*r/T.length}%"></i></div><small>${r} of ${T.length} topics ready</small>`:""}</div></div>`}).join("")}</div>
<div class="card"><b>Your order</b><p class="small">Weak topics, the ones likely to bring more points first. This assumes that weeks 8–15 get an equal share.</p><ol class="ord">${w.slice(0,12).map(t=>`<li><a href="#/t/${t.id}"><span>${t.e} ${esc(t.t)}</span><small>${need(t.id)}</small></a></li>`).join("")||"<li>Nothing weak left. Do a full final.</li>"}</ol></div>
<div class="card"><b>In the exam</b><ul><li>For every multiple choice question, judge <b>each option alone</b>: true or false? Do not stop after the first right one.</li><li>50 minutes for 25 questions = 2 minutes each. You cannot return, so decide and move on.</li><li>Never leave a blank empty. A partly right answer can still get points there.</li><li>Phone off and on the proctor's desk. A watch or a phone on you counts as a violation.</li></ul></div>`}

/* ---------- router ---------- */
function render(){const h=location.hash||"#/",Q=h.split("/"),sy=Q[1]==="sync",p=sy?"":Q[1],a=Q[2];AQ=null;if(SPK){speechSynthesis.cancel();SPK=0}
  const V={"":home,topics:topicsV,t:()=>topicV(a),c:()=>circleV(+a),w:()=>a?weekV(+a):weeksV(),weak:weakV,terms:termsV,plan:planV,exams:examsV,x:examV,r:()=>reportV(a),d:drillV};
  $("app").innerHTML=tone((V[p]||home)());document.body.classList.toggle("focus",p==="x"&&!!S.run);
  const on={"":"",w:"w",topics:"topics",t:"topics",c:"topics",exams:"exams",x:"exams",r:mxOf(a)?"w":"exams",terms:"terms",weak:"weak",d:DR&&DR.tr==="q"?"exams":DR&&(DR.wk||DR.tr)?"w":"weak",plan:"plan"}[p]||"";
  $("nav").innerHTML=[["","🏠","Home"],["w","✅","Weeks"],["topics","📚","Topics"],["exams","⏱","Finals"],["terms","⌨️","Terms"],["weak","🎯","Weak"],["plan","🗓️","Plan"]].map(n=>`<a href="#/${n[0]}" class="${n[0]===on?"on":""}" ${n[0]===on?'aria-current="page"':""}><b>${n[1]}</b>${n[2]}</a>`).join("");
  scrollTo(0,0);if(p==="t")labInit(a);if(!p)fire($("hc"),{h:.95,k:1.05-.45*(TOPICS.length-weak().length)/TOPICS.length});if(!p)fire($("pc"),{h:.8,k:.95});if(p==="c"&&$("cc"))fire($("cc"),{h:.9,k:1,m:won(+a)?1:0});if(p==="x")exTick();if(AQ)qFocus();if(sy)$("sync").scrollIntoView({block:"center"})}
/* An open tab or home screen app looks for a newer version when it is shown again, and reloads itself, but never in the middle of a round, a final or typing */
let PK=null,PKN=0,PKT=0,PKH=null;const PKS="infosysX",u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
document.addEventListener("pointerup",e=>{if(!e.target.closest||!e.target.closest(".hero h1"))return;const n=Date.now();PKN=n-PKT<800?PKN+1:1;PKT=n;if(PKN>4){PKN=0;PK?setTimeout(pkOn,350):pkBox()}});
function pkBox(){if($("pkb"))return;const d=document.createElement("div");d.id="pkb";d.innerHTML='<form><input type="password" autocomplete="off" aria-label="Code"><button class="pri" aria-label="OK">→</button></form>';document.body.append(d);const i=d.querySelector("input"),f=d.firstChild;const t0=Date.now();d.onmousedown=e=>{if(e.target===d)e.preventDefault()};d.onclick=e=>{if(e.target===d&&Date.now()-t0>600)d.remove()};d.onkeydown=e=>{e.stopPropagation();if(e.key==="Escape")d.remove()};f.onsubmit=async e=>{e.preventDefault();const b=f.lastChild;if(b.disabled||!i.value)return;b.disabled=true;b.textContent="…";try{PK=await pkGet(i.value);i.value="";d.remove();pkOn()}catch(x){b.disabled=false;b.textContent="→";i.value="";i.placeholder=x===0?"No connection":"";f.className="";void f.offsetWidth;f.className="sh";i.focus()}};i.focus()}
async function pkGet(c){let r;try{r=await fetch("pack.dat?v="+VERS);if(!r.ok)throw 0}catch(e){throw 0}const b=new Uint8Array(await r.arrayBuffer()),m=await crypto.subtle.importKey("raw",new TextEncoder().encode(c.normalize("NFC").trim()),"PBKDF2",false,["deriveKey"]),k=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:b.slice(0,16),iterations:1e6},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]),o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(16,28)},k,b.slice(28))));o.k=k;o.s=null;try{const x=u8(localStorage.getItem(PKS));o.s=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:x.slice(0,12)},k,x.slice(12))))}catch(e){}return o}
let PKQ=Promise.resolve();const pkSave=o=>{const t=new TextEncoder().encode(JSON.stringify(o)),k=PK&&PK.k;if(!k)return;PK.s=JSON.parse(JSON.stringify(o));PKQ=PKQ.then(async()=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},k,t));let s="";for(const x of [...iv,...c])s+=String.fromCharCode(x);localStorage.setItem(PKS,btoa(s))}).catch(()=>{})};
function pkOn(){if($("pk")||!PK)return;const r=document.createElement("div");r.id="pk";const y=document.createElement("style");y.id="pky";y.textContent=PK.css;document.head.append(y);document.body.append(r);document.body.classList.add("lock");history.pushState({pk:1},"");PKH={root:r,load:()=>PK.s,save:pkSave,close:()=>history.state&&history.state.pk?history.back():pkOff(),lock(){const c=PKH.close;PK=null;PKH.back=null;c()}};PKH.end=0;const cl=PKH.close;PKH.close=()=>{PKH.end=1;cl()};new Function("H",PK.js)(PKH)}
function pkOff(){for(const i of ["pk","pky"])if($(i))$(i).remove();document.body.classList.remove("lock");PKH=null}
addEventListener("popstate",()=>{if(!$("pk"))return;if(!PKH.end&&PKH.back&&PKH.back()){history.pushState({pk:1},"");return}pkOff()});
let NEWV=0,UPT=0;
const busy=()=>!!(DR&&DR.i<DR.L.length||S.run||$("ob")||$("pk")||$("pkb")||[...document.querySelectorAll("input:not([type=checkbox]),textarea")].some(e=>e.value));
function swap(){if(!NEWV||busy())return false;try{if(sessionStorage.getItem("infosysUp")===""+NEWV)return false;sessionStorage.setItem("infosysUp",NEWV);sessionStorage.setItem("infosysY",scrollY)}catch(e){return false}location.reload();return true}
async function look4(){if(document.hidden||Date.now()-UPT<6e4)return;UPT=Date.now();try{const r=await fetch("index.html",{cache:"no-store"}),n=r.ok?+(/app\.js\?v=(\d+)/.exec(await r.text())||[])[1]:0;if(n>VERS){NEWV=n;swap()}}catch(e){}}
function start(){let y=0;try{y=+sessionStorage.getItem("infosysY");sessionStorage.removeItem("infosysY")}catch(e){}render();if(y)scrollTo(0,y);addEventListener("hashchange",()=>{swap()||render()});document.addEventListener("visibilitychange",look4);addEventListener("pageshow",look4);setInterval(look4,6e5)}
