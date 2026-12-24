"use strict";
/* The look of hell: real fire (WebGL), embers, the gates, the nine circles */
const CIR=[1,8,9,10,11,12,13,14,15],RN=["I","II","III","IV","V","VI","VII","VIII","IX"];
const CN={1:["Limbo","They stopped studying after the midterm. They wait here forever."],8:["The Lost Signals","Every message arrives broken, and nobody sends it again."],9:["The Endless Route","Packets walk in circles, because nobody set the path."],10:["The Tangled Web","Every link leads to 404."],11:["The Drowned Tables","Everything is stored twice, and both copies disagree."],12:["The Broken Promise","The money left account A. It never reached account B."],13:["The Thinking Fire","It learned from bad data, and it is completely sure."],14:["The Eternal Project","The deadline moved. So did the requirements."],15:["The Judgment","They saw the warning signs and called them normal."]};

/* ---------- fire: full, low or off. Everyone chooses on the home page; saved in this browser only, not in S, so the sync code does not carry it ---------- */
const FKEY="infosysFire",FN={full:"Full",low:"Low",off:"Off"};let FL="full";
try{const f=localStorage.getItem(FKEY);if(Object.hasOwn(FN,f))FL=f}catch(e){}
/* the look: "fire" as always, "calm" = plain and light, "dark" = the calm look in dark colours. FX = the fire that really burns now */
const LKEY="infosysLook",LN={calm:"Calm",dark:"Calm Dark",fire:"Fire"};let LOOK="fire",FX="full";
try{const l=localStorage.getItem(LKEY);if(Object.hasOwn(LN,l))LOOK=l}catch(e){}
const calm=()=>LOOK!=="fire";
function dress(){FX=calm()?"off":FL;const d=document.documentElement.dataset;d.look=calm()?"calm":"fire";if(LOOK==="dark")d.dark="1";else delete d.dark;d.fire=FX;const m=document.querySelector&&document.querySelector("meta[name=theme-color]");if(m)m.content={calm:"#f4f5f7",dark:"#14171c",fire:"#0b0504"}[LOOK]}
dress();
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* repaint the page, and the welcome card if it is open. The switch is never shown while a question is open */
function redress(id){dress();embers();const y=scrollY;render();scrollTo(0,y);if($("un")){const v=$("un").value;obWelcome();$("un").value=v}const b=[...document.querySelectorAll("#"+id)].pop();if(b)b.focus({preventScroll:true})}
function setLook(l){LOOK=l;put(LKEY,l);redress("l-"+l)}
function setFire(f){FL=f;put(FKEY,f);redress("f-"+f)}
const segBar=(name,N,cur,fn,p)=>`<div class="fsw" role="group" aria-label="${name}"><span>${name}</span><div>${Object.keys(N).map(k=>`<button id="${p}-${k}" aria-pressed="${k===cur}" onclick="${fn}('${k}')">${N[k]}</button>`).join("")}</div></div>`;
const lookBar=()=>`<div class="lkb">${segBar("🎨 Look",LN,LOOK,"setLook","l")}${calm()?"":segBar("🔥 Fire effects",FN,FL,"setFire","f")+(RM&&FL!=="off"?'<p class="small">Your device asks for less motion, so the fire stands still.</p>':"")}</div>`;
/* in the calm look the interface speaks plainly. Only fixed phrases of the interface, never a question */
const PL=[["🔥 Hell question","Hard question"],["🔥 hell question","hard question"],["one hell question to go","one hard question to go"],["are hell questions","are hard questions"],["🔥 Inferno final","Hardest final"],["Inferno final","Hardest final"],["Trials of the nine circles","Hard tests by week"],["🔵 conquered","passed"],["Welcome to hell, ","Welcome, "],[" 🔥</h1>","</h1>"],["Open the gate →","Start →"],["🔥 What is new","What is new"],["let's see how deep you can go","let's see where you are"],["You walked through hell. The real final should feel calm.","Very strong. The real final should feel easier."],["Hell is meant to hurt. Every mistake","This one is meant to be hard. Every mistake"],["<span class=\"small\">hell</span>","<span class=\"small\">hard</span>"]];
const tone=h=>calm()?PL.reduce((s,p)=>s.split(p[0]).join(p[1]),h):h;
const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T,H,K,M,S;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return v;}
void main(){vec2 p=gl_FragCoord.xy/S;float y=gl_FragCoord.y/(R.y*H);
float w=b(vec2(p.x*1.1,p.y*.7-T*.55));
float t=b(vec2(p.x*2.2+w*1.7-.8,p.y*1.15-T*1.35));
float big=n(vec2(p.x*.55+T*.07,T*.22));
float f=(w*.55+t*.95)*(.75+.6*big)*K+.34-y*1.12;
f=clamp(f*1.15,0.,1.);
f*=1.-.2*smoothstep(.3,0.,y)*(1.15-t);f=min(f,.62+.4*t);
vec3 c=vec3(min(1.,1.6*f),.98*pow(f,2.8),.62*pow(f,7.));
c=mix(c,vec3(c.z*.8,c.y*.9+.12*f,c.x),M);
float a=smoothstep(.02,.42,f);gl_FragColor=vec4(c*a,a);}`;
function fire(c,o){if(!c||FX==="off")return;const low=FX==="low";o=Object.assign({h:.8,k:1,m:0},o);if(low){o.h*=.6;o.k*=.85}const g=c.getContext("webgl",{alpha:true,antialias:false,powerPreference:"low-power"});if(!g){c.classList.add("nofire");return}
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);
  if(!g.getProgramParameter(P,g.LINK_STATUS)){c.classList.add("nofire");return}
  g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,"a");g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  const U={};"RTHKMS".split("").forEach(k=>U[k]=g.getUniformLocation(P,k));let w=0,h=0,q=1,see=1,last=0,slow=0;const t0=performance.now()-Math.random()*6e4;
  const fit=()=>{const W=c.clientWidth,H=c.clientHeight,s=q*Math.min(.6,420/Math.max(W,1));const a=Math.max(2,Math.round(W*s)),b=Math.max(2,Math.round(H*s));if(a!==w||b!==h){c.width=w=a;c.height=h=b;g.viewport(0,0,w,h)}g.uniform2f(U.R,w,h);g.uniform1f(U.S,95*s)};
  if("IntersectionObserver"in window){new IntersectionObserver(e=>{see=e[e.length-1].isIntersecting}).observe(c)}
  const f=n=>{if(!c.isConnected){const x=g.getExtension("WEBGL_lose_context");if(x)x.loseContext();return}
    if(!document.hidden&&see&&n-last>30){const a=performance.now();if(last&&n-last>90&&++slow>20&&q>.5){q=.5;slow=0}last=n;fit();g.uniform1f(U.T,(a-t0)/(low?2500:1e3)%4000);g.uniform1f(U.H,o.h);g.uniform1f(U.K,o.k);g.uniform1f(U.M,o.m);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)}
    if(!RM||!last)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* embers that rise behind every page */
function embers(){const was=$("emb");if(was)was.remove();if(RM||FX==="off")return;const low=FX==="low",c=document.createElement("canvas");c.id="emb";c.setAttribute("aria-hidden","true");document.body.prepend(c);const x=c.getContext("2d");let w,h,last=0;const fit=()=>{const d=Math.min(1.5,devicePixelRatio||1);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)};fit();addEventListener("resize",fit);
  const n=Math.round((innerWidth<600?26:54)*(low?.3:1)),sp=low?.8:1.9,mk=y=>({x:Math.random()*w,y:y===undefined?h+10:y,r:.8+Math.random()*2,v:.35+Math.random()*.9,p:Math.random()*7,l:.55+Math.random()*.45}),P=[...Array(n)].map(()=>mk(Math.random()*h));
  const f=t=>{if(!c.isConnected){removeEventListener("resize",fit);return}if(!document.hidden&&t-last>32){last=t;x.clearRect(0,0,w,h);P.forEach((p,i)=>{p.y-=p.v*sp;p.p+=.04;p.x+=Math.sin(p.p)*.5;const a=Math.max(0,Math.min(1,p.y/h*1.5))*p.l*(.65+.35*Math.sin(p.p*3))*(low?.45:1);if(p.y<-8||a<=0){P[i]=mk();return}x.fillStyle=`rgba(255,${120+Math.round(90*p.y/h)},50,${a})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()})}requestAnimationFrame(f)};requestAnimationFrame(f)}
/* sparks after a right answer */
function sparks(b){if(RM||!b||FX==="off")return;const r=b.getBoundingClientRect(),d=document.createElement("div");d.className="spk";d.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px`;d.innerHTML=[...Array(FX==="low"?5:16)].map((_,i)=>{const a=-Math.PI*(.08+.84*Math.random()),k=60+Math.random()*120;return`<i style="--x:${(Math.cos(a)*k*1.5).toFixed(0)}px;--y:${(Math.sin(a)*k).toFixed(0)}px;animation-delay:${(i%4)*.02}s"></i>`}).join("");document.body.append(d);setTimeout(()=>d.remove(),950)}

/* ---------- the gates ---------- */
const door=()=>{const arch=(x,y,w,h)=>`M${x} ${y+h}V${y+w*.75}Q${x} ${y+w*.2} ${x+w/2} ${y}Q${x+w} ${y+w*.2} ${x+w} ${y+w*.75}V${y+h}Z`;
  const fl=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-26-12-30-44-12-66C-13-52-6-46-1-48C-8-74 4-92 16-104C13-84 32-68 30-38C29-18 18-4 0 0Z" fill="url(#gf)" stroke="#a8481a" stroke-width="1.6"/><path transform="translate(${x+2} ${y}) scale(${s*.5})" d="M0 0C-26-12-30-44-12-66C-13-52-6-46-1-48C-8-74 4-92 16-104C13-84 32-68 30-38C29-18 18-4 0 0Z" fill="#9c3a10" stroke="#ff9a4a" stroke-width="1.6" stroke-opacity=".8"/>`;
  const stud=[];for(let y=22;y<600;y+=37){stud.push([14,y],[286,y])}for(let x=48;x<270;x+=34){stud.push([x,14],[x,300],[x,586])}
  return`<svg viewBox="0 0 300 600" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs><linearGradient id="gd" x1="0" x2="1"><stop offset="0" stop-color="#0c0605"/><stop offset=".75" stop-color="#1d100c"/><stop offset="1" stop-color="#3a1a0e"/></linearGradient><linearGradient id="gi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a2a1d"/><stop offset=".5" stop-color="#231310"/><stop offset="1" stop-color="#5a2c18"/></linearGradient><linearGradient id="gf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7a2a0c"/><stop offset="1" stop-color="#1f0b07"/></linearGradient><radialGradient id="gr" cx=".35" cy=".3"><stop offset="0" stop-color="#c98a5a"/><stop offset="1" stop-color="#3a1c10"/></radialGradient></defs>
<rect width="300" height="600" fill="url(#gd)"/>${[60,120,180,240].map(x=>`<path d="M${x} 0V600" stroke="#000" stroke-opacity=".55" stroke-width="2"/>`).join("")}
<path d="M0 0H300V600H0Z M28 28V572H272V28Z" fill="url(#gi)" fill-rule="evenodd"/><rect x="28" y="286" width="244" height="28" fill="url(#gi)"/>
<path d="${arch(52,48,196,220)}" fill="#090403" stroke="#6b3620" stroke-width="5"/><path d="${arch(66,66,168,196)}" fill="none" stroke="#3b1d12" stroke-width="3"/>
<path d="${arch(52,334,196,220)}" fill="#090403" stroke="#6b3620" stroke-width="5"/><path d="${arch(66,352,168,196)}" fill="none" stroke="#3b1d12" stroke-width="3"/>
${fl(148,252,1.45)}${fl(105,254,.85)}${fl(192,254,.9)}${fl(148,538,1.45)}${fl(105,540,.9)}${fl(192,540,.85)}
${stud.map(s=>`<circle cx="${s[0]}" cy="${s[1]}" r="5.5" fill="url(#gr)"/>`).join("")}
<circle cx="252" cy="300" r="13" fill="url(#gr)"/><circle cx="252" cy="328" r="24" fill="none" stroke="#8a5233" stroke-width="7"/><circle cx="252" cy="328" r="24" fill="none" stroke="#d89a63" stroke-width="1.5" stroke-dasharray="40 110"/></svg>`};
const gates=()=>`<div class="gt gl">${door()}</div><div class="gt gr2">${door()}</div><div class="crack"></div>`;

/* ---------- the nine circles as a map ---------- */
const STEP=47;
function cone(){const nx=weak()[0],me=nx&&wk(nx),W=i=>174-i*10.4,Y=i=>16+i*STEP;
  const band=(w,i)=>{const T=TOPICS.filter(t=>wk(t)===w),a=W(i),b=a-6,y=Y(i),z=y+STEP-5,k=won(w),all=T.every(t=>isReady(t.id)),n=T.filter(t=>isReady(t.id)).length;
    return`<a href="#/c/${w}" class="cr ${k?"won":""} ${w===me?"me":""}" aria-label="Circle ${RN[i]}, ${WK[w]}: ${n} of ${T.length} topics ready${k?", conquered":""}"><path class="cb" style="--i:${i}" d="M${180-a} ${y}Q180 ${y+17} ${180+a} ${y}L${180+b} ${z}Q180 ${z+17} ${180-b} ${z}Z"/><path class="ct" d="M${180-a} ${y}Q180 ${y-15} ${180+a} ${y}Q180 ${y+17} ${180-a} ${y}Z"/><path class="rim" d="M${180-a} ${y}Q180 ${y+17} ${180+a} ${y}"/><text x="180" y="${y+26}" class="cl"><tspan class="rn">${RN[i]}</tspan> ${w===1?"Weeks 1–7":esc(WK[w])}</text>${T.map((t,j)=>`<circle cx="${180+(j-(T.length-1)/2)*12}" cy="${y+38}" r="3.8" class="so1 ${isReady(t.id)?"ok":tstat(t.id).n?"go":""}"/>`).join("")}</a>`};
  const edge=s=>CIR.map((_,i)=>`${i?"L":"M"}${180+s*(W(i)-1)} ${Y(i)}L${180+s*(W(i)-7)} ${Y(i)+STEP-5}`).join("");
  return`<svg class="cone" viewBox="0 0 360 ${16+9*STEP+34}" role="group" aria-label="Map of the nine circles">${CIR.map((w,i)=>i).reverse().map(i=>band(CIR[i],i)).join("")}<path class="lava" d="${edge(-1)}"/><path class="lava l2" d="${edge(1)}"/></svg>`}
const coneCard=rd=>calm()?`<div class="card"><div class="row"><b class="nx">Your weeks</b><span class="push small">${rd} of ${TOPICS.length} topics ready</span></div>${[8,9,10,11,12,13,14,15,1].map(k=>{const T=TOPICS.filter(t=>wk(t)===k),n=T.filter(t=>isReady(t.id)).length;return`<a class="bw wkl" href="#/w${k===1?"":"/"+k}"><span>${k===1?"Weeks 1–7":"Week "+k+" · "+WK[k]}</span><div class="bar"><i style="width:${100*n/T.length}%"></i></div><b>${n}/${T.length}</b></a>`}).join("")}</div>`:`<div class="card pit"><div class="row"><b class="nx">The nine circles</b><span class="push small">${rd} of ${TOPICS.length} topics ready · ${CIR.filter(won).length} of 9 conquered</span></div><div class="pw"><canvas id="pc"></canvas>${cone()}</div><p class="small">Tap a circle. Each dot is a topic: <span class="nw"><i class="dk"></i> not tried</span> <span class="nw"><i class="dk go"></i> tried</span> <span class="nw"><i class="dk ok"></i> ready</span>.${FX==="off"?"":" The fire at the top gets lower with every topic you prove."}</p></div>`;
function circleV(w){const i=CIR.indexOf(w);if(i<0)return topicsV();const T=TOPICS.filter(t=>wk(t)===w),x=S.ex["c"+w],k=won(w),n=T.filter(t=>isReady(t.id)).length,run=S.run&&S.run.v==="c"+w;if(calm())return`<a class="back" href="#/exams">← finals</a><h1>${w===1?"":"Week "+w+" · "}${WK[w]}</h1><div class="card"><div class="row"><b class="nx">Hard test</b><span class="push small">${x?`best ${x.best} / 10`:"not tried"}</span></div><p>10 of the hardest questions in 15 minutes. No answers shown and no going back. <b>8 right</b> = passed.</p><div class="row"><button class="pri" onclick="${run?"go('#/x')":`startEx('c${w}',this)`}">${run?"Continue":k?"Do it again":"Start"}</button>${x?`<button onclick="go('#/r/c${w}')">See my answers</button>`:""}</div></div><h2 class="sec">Topics</h2><div class="grid">${T.map(tile).join("")}</div>`;
  return`<a class="back" href="#/">← the nine circles</a><div class="hero cir ${k?"won":""}"><canvas id="cc"></canvas><div class="hin"><span class="rnb">${RN[i]}</span><h1>${CN[w][0]}</h1><p class="ln">${CN[w][1]}</p><div><b>${w===1?"":"Week "+w+" · "}${WK[w]}</b></div></div></div>
<div class="card trial ${k?"won":""}"><div class="row"><b class="nx">${k?"🔵 Conquered":"⚔️ The trial"}</b><span class="push small">${x?`best ${x.best} / 10`:"not tried"}</span></div><p>10 questions, mostly from hell. 15 minutes. No answers shown and no going back. <b>8 right</b> and the circle is yours.</p>${n<T.length&&!k?`<p class="small">${n} of ${T.length} topics are ready. You can try now, but it will burn.</p>`:""}<div class="row"><button class="pri" onclick="${run?"go('#/x')":`startEx('c${w}',this)`}">${run?"Continue the trial":k?"⚔️ Fight again":"⚔️ Enter the trial"}</button>${x?`<button onclick="go('#/r/c${w}')">See my answers</button>`:""}</div></div>
<div class="row"><button class="w" onclick="drill(${esc(JSON.stringify(T.map(t=>t.id).slice(0,6)))})">▶ Practice this circle</button></div><h2 class="sec">Topics in this circle</h2><div class="grid">${T.map(tile).join("")}</div><div class="two">${i?`<button onclick="go('#/c/${CIR[i-1]}')">↑ Circle ${RN[i-1]}</button>`:"<span></span>"}${i<8?`<button onclick="go('#/c/${CIR[i+1]}')">Circle ${RN[i+1]} ↓</button>`:""}</div>`}
