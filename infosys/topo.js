"use strict";
/* Extra parts for the notes of week 8: sizes of networks (8.2) and drawings of the topologies (8.7), which open with a tap. Lines are cables, small boxes are devices, big filled boxes are switches */
let TPO=false;
const PIC={"8.2":()=>`<table class="nsz"><thead><tr><th>Network</th><th>Usual size</th><th>Example</th></tr></thead><tbody>${[
["PAN","a few meters, up to about 10 m","phone, watch and earbuds around you"],
["LAN","one home, office or campus, up to about 1 km","home Wi-Fi, a university lab"],
["MAN","a city, about 5 to 50 km","offices of one bank joined across Baku"],
["WAN","countries and continents, thousands of km","the Internet"]].map(([a,b,c])=>`<tr><th>${a}</th><td>${b}</td><td>${c}</td></tr>`).join("")}</tbody></table><p class="small">The numbers are approximate. What decides is the area: around a person, a building or campus, a city, the world.</p>`,
"8.7":(()=>{
  const L=(...p)=>p.map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}"/>`).join(""),D=(...p)=>p.map(([x,y])=>`<rect x="${x-8}" y="${y-6.5}" width="16" height="13" rx="3"/>`).join(""),W=(...p)=>p.map(([x,y])=>`<rect class="tsw" x="${x-12}" y="${y-8}" width="24" height="16" rx="4"/>`).join("");
  const C=(n,cx,cy,r)=>[...Array(n)].map((_,i)=>{const a=(i/n-.25)*2*Math.PI;return[Math.round(cx+r*Math.cos(a)),Math.round(cy+r*Math.sin(a))]});
  const st=C(6,60,50,39),ri=C(6,60,50,38),me=C(5,60,53,40),all=me.flatMap((p,i)=>me.slice(i+1).map(q=>[...p,...q]));
  const T=[
["Bus","one main cable for all",L([6,50,114,50],[24,50,24,22],[60,50,60,22],[96,50,96,22],[42,50,42,78],[78,50,78,78])+`<path class="bb" d="M6 50H114M6 43V57M114 43V57"/>`+D([24,18],[60,18],[96,18],[42,82],[78,82]),["cheap, needs little cable","easy to set up"],["the main cable breaks: all stop","many devices: collisions, slow","hard to find the fault"]],
["Star","all connect to one center",L(...st.map(p=>[60,50,...p]))+W([60,50])+D(...st),["one cable breaks: only one device is lost","easy to manage and to add devices","good speed"],["the center fails: all stop","more cable than a bus or a ring"]],
["Ring","each has two neighbors, a closed loop",L(...ri.map((p,i)=>[...p,...ri[(i+1)%6]]))+D(...ri),["no collisions","everybody gets an equal turn"],["one break can stop the whole ring","hard to add or move devices"]],
["Mesh","many direct links. Here a full mesh: 5 devices, 10 links",L(...all)+D(...me),["very reliable: there is another path","works well with much traffic"],["expensive, many cables","hard to install and maintain"]],
["Tree","stars in levels",L([60,16,28,50],[60,16,92,50],[28,50,12,84],[28,50,44,84],[92,50,76,84],[92,50,108,84])+W([60,16],[28,50],[92,50])+D([12,86],[44,86],[76,86],[108,86]),["easy to make bigger","clear levels, good for a campus"],["an upper switch fails: its whole branch is cut off","more cable and more complex than a star"]],
["Line","one after another, the ends are not connected",L([12,50,108,50])+D([12,50],[36,50],[60,50],[84,50],[108,50]),["simple","easy to add devices at the ends"],["a middle device fails: the line is cut in two","does not grow well"]],
["Hybrid","a mix. Here a star joined to a ring",L([28,50,10,22],[28,50,10,78],[28,50,32,14],[28,50,32,86],[28,50,66,50],[66,50,86,24],[86,24,108,50],[108,50,86,76],[86,76,66,50])+W([28,50])+D([10,22],[10,78],[32,14],[32,86],[66,50],[86,24],[108,50],[86,76]),["fits different needs in one network","can grow part by part"],["complex to plan and repair","can be expensive"]]];
  const li=(h,c,x)=>`<div class="${c}"><b>${h}</b><ul>${x.map(t=>`<li>${t}</li>`).join("")}</ul></div>`;
  const H=`<div class="tps">${T.map(([n,w,g,p,c])=>`<figure><svg viewBox="0 0 120 100" role="img" aria-label="${n} topology: ${w}">${g}</svg><figcaption><b>${n}</b><br>${w}</figcaption>${li("Pros","pl",p)}${li("Cons","mi",c)}</figure>`).join("")}</div><p class="small">Small box = device, big colored box = switch, line = cable.</p>`;
  return()=>`<details class="tpd"${TPO?" open":""} ontoggle="TPO=this.open"><summary id="tpd-s">Topology diagrams with pros and cons</summary>${H}</details>`})()};
