"use strict";
/* Drawings of the network topologies for outcome 8.7. Lines are cables, small boxes are devices, big filled boxes are switches */
const PIC={"8.7":(()=>{
  const L=(...p)=>p.map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}"/>`).join(""),D=(...p)=>p.map(([x,y])=>`<rect x="${x-8}" y="${y-6.5}" width="16" height="13" rx="3"/>`).join(""),W=(...p)=>p.map(([x,y])=>`<rect class="tsw" x="${x-12}" y="${y-8}" width="24" height="16" rx="4"/>`).join("");
  const C=(n,cx,cy,r)=>[...Array(n)].map((_,i)=>{const a=(i/n-.25)*2*Math.PI;return[Math.round(cx+r*Math.cos(a)),Math.round(cy+r*Math.sin(a))]});
  const st=C(6,60,50,39),ri=C(6,60,50,38),me=C(5,60,53,40),all=me.flatMap((p,i)=>me.slice(i+1).map(q=>[...p,...q]));
  const T=[
["Bus","one main cable for all",L([6,50,114,50],[24,50,24,22],[60,50,60,22],[96,50,96,22],[42,50,42,78],[78,50,78,78])+`<path class="bb" d="M6 50H114M6 43V57M114 43V57"/>`+D([24,18],[60,18],[96,18],[42,82],[78,82]),"cheap, little cable","the main cable breaks, all stop. Many devices: collisions"],
["Star","all connect to one center",L(...st.map(p=>[60,50,...p]))+W([60,50])+D(...st),"one cable breaks, only one device is lost","the center fails, all stop"],
["Ring","each has two neighbors, a closed loop",L(...ri.map((p,i)=>[...p,...ri[(i+1)%6]]))+D(...ri),"no collisions, everybody gets a turn","one break can stop the whole ring"],
["Mesh","many direct links. Here a full mesh: 5 devices, 10 links",L(...all)+D(...me),"very reliable, there is always another path","expensive, many cables"],
["Tree","stars in levels",L([60,16,28,50],[60,16,92,50],[28,50,12,84],[28,50,44,84],[92,50,76,84],[92,50,108,84])+W([60,16],[28,50],[92,50])+D([12,86],[44,86],[76,86],[108,86]),"easy to make bigger, good for a campus","an upper switch fails, its whole branch is cut off"],
["Line","one after another, the ends are not connected",L([12,50,108,50])+D([12,50],[36,50],[60,50],[84,50],[108,50]),"simple, easy to add at the ends","a middle device fails, the line is cut in two"],
["Hybrid","a mix. Here a star joined to a ring",L([28,50,10,22],[28,50,10,78],[28,50,32,14],[28,50,32,86],[28,50,66,50],[66,50,86,24],[86,24,108,50],[108,50,86,76],[86,76,66,50])+W([28,50])+D([10,22],[10,78],[32,14],[32,86],[66,50],[86,24],[108,50],[86,76]),"fits different needs in one network","complex to plan and repair"]];
  return `<div class="tps">${T.map(([n,w,g,p,c])=>`<figure><svg viewBox="0 0 120 100" role="img" aria-label="${n} topology: ${w}">${g}</svg><figcaption><b>${n}</b>: ${w}<span class="pl"><i>+</i> ${p}</span><span class="mi"><i>−</i> ${c}</span></figcaption></figure>`).join("")}</div><p class="small">Small box = device, big colored box = switch, line = cable.</p>`})()};
