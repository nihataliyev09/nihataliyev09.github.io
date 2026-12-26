"use strict";
/* Sync progress between two devices with a text code. No server: Copy code packs S into text, Paste code merges it in.
   Merge rule per question: the newer answer wins. Answers from before v7 have no date (d <= 0): between two of them the better one wins, and a dated one is always newer. */
const B62="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",bits=(n,w)=>n.toString(2).padStart(w,"0"),wid=n=>32-Math.clz32(n);
const fnv=b=>{let h=2166136261;for(const x of b)h=Math.imul(h^x,16777619);return h>>>0};
/* text -> LZW -> letters and digits only (47 bits = 8 characters), so no chat app changes it */
function zip(txt){const b=new TextEncoder().encode(txt),D=new Map();for(let i=0;i<256;i++)D.set(String.fromCharCode(i),i);let w="",c="",n=0;const out=k=>{c+=bits(D.get(k),wid(D.size-1));n++};
  for(const x of b){const ch=String.fromCharCode(x);if(D.has(w+ch))w+=ch;else{out(w);D.set(w+ch,D.size);w=ch}}if(w)out(w);
  c=bits(fnv(b),32)+bits(n,24)+c;let r="";for(let i=0;i<c.length;i+=47){let v=parseInt(c.slice(i,i+47).padEnd(47,"0"),2),s="";for(let k=0;k<8;k++){s=B62[v%62]+s;v=Math.floor(v/62)}r+=s}return r}
function unzip(t){if(!t||t.length%8)return null;const c=[];for(let i=0;i<t.length;i+=8){let v=0;for(const ch of t.slice(i,i+8))v=v*62+B62.indexOf(ch);if(v>=2**47)return null;c.push(bits(v,47))}
  const s=c.join(""),h=parseInt(s.slice(0,32),2),n=parseInt(s.slice(32,56),2),D=[];for(let i=0;i<256;i++)D.push(String.fromCharCode(i));let p=56,w="",o=[];
  for(let i=0;i<n;i++){const l=i?wid(D.length):8,k=parseInt(s.slice(p,p+l),2);p+=l;if(p>s.length)return null;const e=k<D.length?D[k]:k===D.length&&i?w+w[0]:null;if(e===null)return null;if(i)D.push(w+e[0]);w=e;o.push(e)}
  const b=Uint8Array.from(o.join(""),x=>x.charCodeAt(0));return fnv(b)===h?new TextDecoder().decode(b):null}

/* ---------- S <-> short form. A final that is still running stays on its device ---------- */
function pack(){const s={},x={};for(const t in S.stat){let p=0;s[t]=S.stat[t].r.map(r=>{const k=r.id.split(":"),z=[(k[0]==="t"?"t":"")+k.pop(),(r.ok?1:0)+(r.s?2:0)+(r.f||0)*4,r.t||0,(r.d-p).toString(36)].join();p=r.d;return z}).join(";")}
  for(const v in S.ex){const e=S.ex[v];x[v]=[e.best,e.n||1,e.min||0,e.d||0,e.ids.map((id,i)=>[id,(e.ord[i]||[]).join(""),Array.isArray(e.a[i])?e.a[i].join(""):e.a[i]===undefined?null:e.a[i],e.p[i]?1:0,...(e.u&&e.u[i]?[e.u[i]]:[])])]}
  return JSON.stringify({u:S.user,c:S.check,s,x,l:S.lo})}
function unpack(o){const stat={},ex={};for(const t in o.s||{}){let p=0;stat[t]={r:String(o.s[t]).split(";").filter(Boolean).map(z=>{const[k,f,m,d]=z.split(",");p+=parseInt(d,36);return{id:k[0]==="t"?"t:"+t+":"+k.slice(1):t+":"+k,ok:f&1,s:f>>1&1,t:+m,d:p,f:f>>2}})}}
  for(const v in o.x||{}){const[best,n,min,d,Q]=o.x[v];ex[v]={best,n,min,d,ids:Q.map(q=>q[0]),ord:Q.map(q=>[...q[1]].map(Number)),a:Q.map(q=>q[2]===null?null:(itOf(q[0])||{}).k==="mc"?[...q[2]].map(Number):q[2]),p:Q.map(q=>q[3]),u:Q.map(q=>q[4]||0)}}
  return{user:o.u,check:o.c,stat,ex,lo:o.l}}
/* keep only what this guide knows, so a strange code can never break the saved progress */
function clean(o){const now=Math.floor(Date.now()/1e3),int=(n,a,b)=>Math.max(a,Math.min(b,Math.round(+n)||0)),R={user:typeof o.user==="string"?o.user.trim().slice(0,20):"",check:null,stat:{},ex:{},lo:{}};for(const k in o.lo||{}){const l=o.lo[k];if(Object.hasOwn(LOI,k)&&Array.isArray(l))R.lo[k]=[l[0]?1:0,int(l[1],0,now+300)]}
  for(const t in o.stat||{}){if(!Object.hasOwn(TP,t))continue;const m={},r=((o.stat[t]||{}).r||[]).filter(r=>r&&Object.hasOwn(IT,r.id)&&IT[r.id].t===t).map(r=>({id:r.id,ok:r.ok?1:0,s:r.ok&&r.s?1:0,t:int(r.t,0,1e6),d:Number.isFinite(r.d)?int(r.d,-99,now+300):undefined,...(int(r.f,0,9)?{f:int(r.f,0,9)}:{})}));if(r.length)R.stat[t]={r:stamp(r)}}
  for(const v in o.ex||{}){const e=o.ex[v]||{},I=e.ids,c=v[0]==="c",N=c?10:25;if(!(c?CIR.includes(+v.slice(1))&&v==="c"+ +v.slice(1):v==="m"||v==="h"||/^\d$/.test(v)&&FIN[v]||MXW.includes(mxOf(v))&&v==="w"+mxOf(v)))continue;
    if(!Array.isArray(I)||I.length!==N||new Set(I.map(i=>String(i).split("~")[0])).size!==N||!I.every(i=>mxOf(v)?itOf(i):Object.hasOwn(IT,i))||![e.ord,e.a,e.p].every(Array.isArray))continue;const perm=(x,n)=>Array.isArray(x)&&x.length===n&&new Set(x).size===n&&x.every(j=>j>=0&&j<n&&j%1===0);
    const IQ=I.map(itOf);if(!IQ.every((q,i)=>q.k!=="mc"||perm(e.ord[i],q.o.length)))continue;const p=I.map((_,i)=>e.p[i]?1:0);
    R.ex[v]={best:Math.max(int(e.best,0,N),p.reduce((a,b)=>a+b,0)),n:int(e.n,1,999),ids:I.slice(),ord:IQ.map((q,i)=>q.k==="mc"?e.ord[i]:[]),a:IQ.map((q,i)=>{const a=e.a[i];return q.k==="mc"?(Array.isArray(a)?a.filter(j=>q.o[j]!==undefined):[]):a===null||a===undefined?"":String(a).slice(0,80)}),p,min:int(e.min,1,50),d:int(e.d,0,now+300)};const u=I.map((_,i)=>p[i]&&Array.isArray(e.u)?int(e.u[i],0,now+300):0);if(u.some(x=>x))R.ex[v].u=u}
  const c=o.check;if(c&&LV[c.lvl]&&Array.isArray(c.weak))R.check={lvl:+c.lvl,weak:c.weak.filter(t=>Object.hasOwn(TP,t)),q:(c.q||[]).filter(i=>Object.hasOwn(IT,i)).slice(0,30),at:+c.at||0};return R}

/* ---------- merge: every step picks a winner by a fixed order, so both devices end up the same and a second import changes nothing ---------- */
const qual=r=>r.ok?(r.s?1:2):0,winR=(a,b)=>(a.d<=0&&b.d<=0?qual(a)-qual(b)||a.d-b.d||b.t-a.t:a.d-b.d||qual(a)-qual(b)||b.t-a.t)||(a.f||0)-(b.f||0);
const sum=e=>e.p.reduce((a,b)=>a+b,0),core=e=>JSON.stringify(e.ids.map((id,i)=>[id,(e.ord[i]||[]).join(""),String(e.a[i]===undefined||e.a[i]===null?"":e.a[i]),e.p[i]?1:0])),winE=(a,b)=>(a.d||0)-(b.d||0)||sum(a)-sum(b)||(core(a)>core(b)?1:-1);
function merge(o){const n={add:0,upd:0,kept:0,ex:0,lvl:0,lo:0};for(const k in o.lo){const a=o.lo[k],l=S.lo[k];if(!l||a[1]>l[1]||a[1]===l[1]&&a[0]>l[0]){if(!l&&a[0]||l&&l[0]!==a[0])n.lo++;S.lo[k]=a}}
  for(const t in o.stat){const M=new Map(((S.stat[t]||{}).r||[]).map(r=>[r.id,r]));o.stat[t].r.forEach(r=>{const l=M.get(r.id);if(!l){M.set(r.id,r);n.add++}else{const w=winR(r,l);if(w>0){M.set(r.id,r);n.upd++}else if(w<0)n.kept++}});S.stat[t]={r:[...M.values()].sort((a,b)=>a.d-b.d||(a.id<b.id?-1:1))}}
  for(const v in o.ex){const l=S.ex[v],e=o.ex[v];if(!l){S.ex[v]=e;n.ex++;continue}const was=core(l)+l.best,w=core(l)!==core(e)&&winE(e,l)>0?e:l;S.ex[v]=Object.assign({},w,{best:Math.max(l.best,e.best),n:Math.max(l.n||1,e.n)});if(core(w)+S.ex[v].best!==was)n.ex++}
  if(o.check&&(!S.check||o.check.at>(S.check.at||0))){S.check=o.check;n.lvl=1}
  if(!S.user&&o.user)S.user=o.user;return n}

/* ---------- the card on the home page ---------- */
let SY={};const many=(n,w)=>`${n} ${w}${n===1?"":"s"}`,nReady=()=>TOPICS.filter(t=>isReady(t.id)).length;
/* another open tab may have saved something newer */
function other(){try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o)merge(clean(o))}catch(e){}}
const syncCard=()=>`<div class="card" id="sync"><b class="nx">🔄 Sync progress</b><p class="small">Your results are saved only in this browser. To take them to your phone or laptop, copy the code here and paste it there. Nothing gets lost: for every question the newer result stays.</p><div class="two"><button class="${SY.m?"":"pri"}" onclick="syCopy()">📋 Copy code</button><button onclick="syPaste()">📥 Paste code</button></div>
${SY.m==="copy"?`<p id="sym" class="sym" role="status">${SY.msg}</p><textarea id="syt" class="syt" readonly aria-label="Your sync code" onclick="sySel()">${SY.code}</textarea><p class="small">The code has your name and your answers in it, so send it only to yourself.${S.run?" The final you are doing now stays on this device until you finish it.":""}</p>`:""}
${SY.m==="paste"?`<textarea id="syt" class="syt" aria-label="Paste your sync code here" placeholder="Paste the code from your other device here" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><button class="pri w" onclick="syImport()">Import</button><p id="sym" class="sym" role="status"></p>`:""}
${SY.m==="done"?`<p id="sym" class="sym ok" role="status">${SY.msg}</p>${SY.old?'<button class="lnk" onclick="syUndo()">Undo this import</button>':""}`:""}</div>`;
function syShow(){const o=$("sync");if(!o)return;o.outerHTML=syncCard()}
function sySel(){const t=$("syt");t.focus({preventScroll:true});t.select();t.setSelectionRange(0,t.value.length)}
function syCopy(){other();save();const code="INFOSYS1-"+zip(pack())+"-END";SY={m:"copy",code,msg:"Copying…"};syShow();$("syt").scrollIntoView({block:"center"});sySel();let ok=false;try{ok=document.execCommand("copy")}catch(e){}
  const end=y=>{const m=$("sym");if(SY.code!==code||!m)return;m.className="sym"+(y?" ok":"");m.textContent=y?"✓ Copied. Send it to yourself, open this page on the other device and tap Paste code there. If nothing pastes, copy it from the box below.":"Copy it by hand: tap the box below, then Select All and Copy."};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(()=>end(true),()=>end(ok));else end(ok)}
function syPaste(){SY={m:"paste"};syShow();const t=$("syt");t.focus({preventScroll:true});t.scrollIntoView({block:"center"})}
function syImport(){const bad=m=>{const e=$("sym");e.className="sym no";e.textContent=m},raw=$("syt").value.replace(/[^0-9A-Za-z\-]/g,"");if(!raw){bad("The box is empty. Tap it and paste the code first.");return}
  const i=raw.indexOf("INFOSYS1-");if(i<0){bad("This is not a sync code. It has to start with INFOSYS1.");return}const c=raw.slice(i+9).split("-");if(c[1]===undefined||c[1].slice(0,3)!=="END"){bad("The end of the code is missing. Copy the whole code again. Nothing was changed.");return}
  let o=null;try{o=clean(unpack(JSON.parse(unzip(c[0]))))}catch(e){}if(!o){bad("The code is damaged. Copy the whole code again. Nothing was changed.");return}
  other();const old=JSON.stringify(S),r0=nReady(),n=merge(o),r1=nReady();save();let kept=false;try{kept=localStorage.getItem(KEY)===JSON.stringify(S)}catch(e){}
  const L=[n.add&&many(n.add,"new answer"),n.upd&&many(n.upd,"updated answer"),n.ex&&many(n.ex,"final")+" or trial"+(n.ex===1?"":"s"),n.lo&&many(n.lo,"tick")+" in Weeks",n.lvl&&"the level check"].filter(Boolean);
  SY={m:"done",old:L.length?old:"",msg:(L.length?`✓ Imported${o.user?" from "+esc(o.user):""}: ${L.join(", ")}.${n.kept?` ${many(n.kept,"answer")} stayed, because this device had the newer or better one.`:""} Ready topics: ${r0===r1?r1:r0+" → "+r1}.`:"✓ Already up to date. This code has nothing new for this device.")+(kept?"":" But this browser does not save data (private mode?), so it will be gone when you close the page.")};
  render();$("sync").scrollIntoView({block:"center"})}
function syUndo(){if(!SY.old)return;S=JSON.parse(SY.old);save();SY={m:"done",msg:"The import was undone. Everything is as it was before."};render();$("sync").scrollIntoView({block:"center"})}
addEventListener("hashchange",()=>{SY=SY.keep?{m:SY.m}:{}});
