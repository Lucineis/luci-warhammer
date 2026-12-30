{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const by=Object.fromEntries(MEN.map(m=>[m.id,m]));
const img=n=>"img/"+n+".webp";
let seen=[];try{seen=JSON.parse(localStorage.getItem("wh-candles")||"[]").filter(i=>by[i])}catch(e){}

// one stained glass window. Without a man, it's boarded up.
const OUT="M10 322V130C10 74 58 34 100 6c42 28 90 68 90 124v192z",MID="M20 312V132C20 81 62 46 100 19c38 27 80 62 80 113v180z",IN="M30 303V134C30 88 68 57 100 32c32 25 70 56 70 102v169z";
function win(m,k){
 const [a,b,c]=m?m.glass:["#2c2028","#221820","#33262e"];
 return `<svg viewBox="0 0 200 328" aria-hidden="true"><defs><clipPath id="c${k}"><path d="${IN}"/></clipPath><clipPath id="o${k}"><path d="${OUT}"/></clipPath></defs>
<g clip-path="url(#o${k})"><path d="${MID}" fill="#0a0608" stroke="${a}" stroke-width="22"/><path d="${MID}" fill="none" stroke="${b}" stroke-width="22" stroke-dasharray="26 52"/><path d="${MID}" fill="none" stroke="${c}" stroke-width="22" stroke-dasharray="13 143" stroke-dashoffset="-59"/><path d="${MID}" fill="none" stroke="#140a10" stroke-width="22" stroke-dasharray="2.600 23.400"/><path d="${MID}" fill="none" stroke="#fff" stroke-width="2" opacity=".28" transform="translate(-2 -2)"/></g>
<g clip-path="url(#c${k})">${m?`<image href="${img(m.id+"-window")}" x="29" y="30" width="142" height="276" preserveAspectRatio="xMidYMid slice"/>`:`<path d="M30 30h140v280H30z" fill="#150d12"/><path d="M20 110l160-26v34L20 144zM20 196l160 22v34L20 230z" fill="#4a3228"/><path d="M20 122l160-26M20 208l160 22" stroke="#2f1f19" stroke-width="2"/>`}</g>
<path d="${IN}" fill="none" stroke="#140a10" stroke-width="5"/><path d="${OUT}" fill="none" stroke="#8d7480" stroke-width="7"/><path d="${OUT}" fill="none" stroke="#2a1a22" stroke-width="2" transform="translate(0 3)"/><path d="M2 316h196v12H2z" fill="#8d7480"/><path d="M2 324h196v4H2z" fill="#4e3b45"/></svg>`}

$(".windows").innerHTML=MEN.map((m,i)=>`<li><button class="win" data-id="${m.id}" style="--g:${m.glass[0]}"><span class="glow"></span>${win(m,i)}<b>${m.name}</b><i>${m.title}</i></button></li>`).join("");
$$(".win").forEach(b=>b.onclick=()=>location.hash=b.dataset.id);
$(".unlit").innerHTML=DARK.map((d,i)=>`<article>${win(null,"d"+i)}<div><h3>${d[0]}</h3><small>${d[1]}</small><p>${d[2]}</p></div></article>`).join("");

function candles(){
 $(".candles").innerHTML=MEN.map((m,i)=>{const h=[62,48,70,54,74,50][i];return `<div class="cn ${seen.includes(m.id)?"on":""}"><svg viewBox="0 -14 40 132"><g class="fl"><ellipse cx="20" cy="${98-h}" rx="19" ry="21" fill="${m.glass[0]}" opacity=".4"/><path d="M20 ${74-h}c9 12 11 18 8 24-3 6-13 6-16 0-3-6 0-13 8-24z" fill="#ffc14d"/><path d="M20 ${86-h}c4 6 5 9 4 12-2 3-6 3-8 0-1-3 0-6 4-12z" fill="#fff6d8"/></g><path d="M20 ${102-h}v8" stroke="#2a1a22" stroke-width="2.500"/><path d="M7 ${110-h}q13-6 26 0V112H7z" fill="#ff7db8"/><path d="M7 ${110-h}q4-2 8-3v24q-3 5-5 0V${124-h}zM26 ${107-h}q4 1 7 3V112h-7z" fill="#ffb0d5" opacity=".75"/><ellipse cx="20" cy="112" rx="18" ry="5" fill="#8a5a33"/></svg></div>`}).join("");
 const n=seen.length;if(n)$(".say").textContent=n<6?`${n} of 6 candles lit. ${["","One down.","They've noticed each other.","Halfway to hell.","This is getting out of hand.","One left. He's pretending not to wait."][n]}`:"All six are lit. The chapel cat has declared you Empress. Nobody's arguing.";
}
candles();
let cl=0;$(".cat").onclick=e=>{const c=e.currentTarget;c.classList.toggle("pet");$(".say").textContent=CATLINES[cl++%CATLINES.length]};

function mood(i){const [t,id,n,why]=MOODS[i],m=by[id];$$(".moods button").forEach((b,k)=>b.setAttribute("aria-pressed",k==i));
 $(".pick").innerHTML=`<img src="${img(id)}" alt="${m.name}"><div><h3>${m.name}</h3><p><b>Start with \u201c${m.intros[n-1][0]}.\u201d</b> ${why}</p><button class="go">Meet him</button></div>`;
 $(".pick .go").onclick=()=>{hit=n;location.hash=id}}
let hit=0;
$(".moods").innerHTML=MOODS.map(m=>`<button>${m[0]}</button>`).join("");$$(".moods button").forEach((b,i)=>b.onclick=()=>mood(i));mood(0);

const face=id=>`<a href="#${id}"><img src="${img(id+"-face")}" alt="" loading="lazy">${by[id].name}</a>`;
$(".times").innerHTML=TIMES.map(t=>`<li><h3>${t[0]}</h3><p>${t[1]}</p>${t[2].map(face).join("")}</li>`).join("");
$("dl").innerHTML=WORDS.map(w=>`<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join("");

const E={};for(const a in TIES)for(const [b] of TIES[a][2])E[[a,b].sort().join()]=[a,b];
$(".nodes svg").innerHTML=Object.entries(E).map(([k,[a,b]])=>`<line data-k="${k}" x1="${TIES[a][0]}" y1="${TIES[a][1]}" x2="${TIES[b][0]}" y2="${TIES[b][1]}"/>`).join("");
$(".nodes").insertAdjacentHTML("beforeend",MEN.map(m=>`<button data-id="${m.id}" style="left:${TIES[m.id][0]}%;top:${TIES[m.id][1]}%"><img src="${img(m.id+"-face")}" alt=""><span>${m.name}</span></button>`).join(""));
function tie(id){$$(".nodes button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.id==id));$$(".nodes line").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(id)));
 $(".tiebox").innerHTML=`<h3>${by[id].name}</h3>`+TIES[id][2].map(([o,t])=>`<p><b>${by[o].name}.</b> ${t}</p>`).join("")}
$$(".nodes button").forEach(b=>b.onclick=()=>tie(b.dataset.id));tie("emperor");

// little things to pick up
const I={
bird:'<path d="M30 78l4 12M44 78l-2 12" stroke="#8a5a1c" stroke-width="3"/><path d="M12 52L2 30l22 12z" fill="#b77a24"/><ellipse cx="38" cy="60" rx="25" ry="20" fill="#d99a35"/><path d="M34 52C28 34 46 22 56 20c0 18-6 30-18 36z" fill="#f2c566"/><circle cx="62" cy="42" r="13" fill="#e8b04a"/><path d="M73 38l14 5-14 5z" fill="#8a5a1c"/><circle cx="65" cy="40" r="4.500" fill="#fff4d0"/><circle cx="65" cy="40" r="2" fill="#1d1109"/><circle cx="34" cy="64" r="8" fill="none" stroke="#8a5a1c" stroke-width="4" stroke-dasharray="4 2.300"/>',
lion:'<path d="M18 90V64q0-14 18-14h24q18 0 18 14v26H66V74H32v16z" fill="#d99a35"/><path d="M78 66q14-4 10-20" stroke="#b77a24" stroke-width="5" fill="none"/><circle cx="34" cy="42" r="23" fill="#9c5f1c"/><circle cx="34" cy="43" r="15" fill="#f2c566"/><path d="M28 41h1M40 41h1" stroke="#1d1109" stroke-width="5" stroke-linecap="round"/><path d="M34 46v4q-4 4-7 1M34 50q4 4 7 1" stroke="#1d1109" stroke-width="2" fill="none"/>',
tag:'<path d="M46 8c-8 8-2 16 2 20" stroke="#e9dcc2" stroke-width="3" fill="none"/><path d="M44 12c-14-8-18 6-2 6 16 0 14-14 2-6z" fill="none" stroke="#e9dcc2" stroke-width="3"/><path d="M24 34l24-10 22 10v56H24z" fill="#c8242b"/><circle cx="47" cy="35" r="4" fill="#fff"/><path d="M31 48h32v8H31z" fill="#fff"/><path d="M31 64h32M31 72h32M31 80h20" stroke="#ffd2cc" stroke-width="2.500"/>',
box:'<path d="M14 46l12-26h50l-10 26z" fill="#5a2f55"/><path d="M14 46h62v44H14z" fill="#7d4275"/><path d="M14 46h62v8H14z" fill="#d99a35"/><path d="M76 68h12v-10" stroke="#d99a35" stroke-width="5" fill="none"/><circle cx="45" cy="70" r="9" fill="#d99a35"/><path d="M45 40v-14l10 4" stroke="#f2c566" stroke-width="3" fill="none"/>',
plan:'<path d="M10 30h70v58H10z" fill="#e9dcc2"/><path d="M4 26q6-6 12 0v62q-6 6-12 0zM74 26q6-6 12 0v62q-6 6-12 0z" fill="#cdb98f"/><path d="M26 78V52q19-20 38 0v26zM32 78V56q13-12 26 0v22M22 82h46" stroke="#3f5e86" stroke-width="2.500" fill="none"/><path d="M33 56q6 14 0 22M57 56q-6 14 0 22" stroke="#a83232" stroke-width="3" fill="none"/>',
stool:'<path d="M26 44l-10 46M64 44l10 46M45 44v46M20 70h50" stroke="#6d6660" stroke-width="6" stroke-linecap="round"/><ellipse cx="45" cy="42" rx="32" ry="9" fill="#a88b5a"/><ellipse cx="45" cy="38" rx="32" ry="9" fill="#d3b682"/>',
button:'<ellipse cx="45" cy="88" rx="24" ry="4" opacity=".3"/><circle cx="45" cy="66" r="22" fill="#c8b184"/><circle cx="45" cy="66" r="15" fill="none" stroke="#8f7748" stroke-width="3"/><g fill="#3a2a16"><circle cx="40" cy="61" r="2.800"/><circle cx="50" cy="61" r="2.800"/><circle cx="40" cy="71" r="2.800"/><circle cx="50" cy="71" r="2.800"/></g>',
feather:'<path d="M20 90C22 50 40 18 72 8c2 34-10 60-42 70z" fill="#fff"/><path d="M20 90C32 62 46 38 68 14" stroke="#c9b9a4" stroke-width="3" fill="none"/><path d="M52 50l14-2M42 64l14-1M46 42l-2-12" stroke="#ddd0bf" stroke-width="2"/>',
pencil:'<path d="M20 82l44-30 8 12-44 30z" fill="#e2a72e"/><path d="M20 82l44-30 3 5-44 30z" fill="#f7cf6b"/><path d="M64 52l8 12 12-20z" fill="#efd9b3"/><path d="M78 47l3 6 4-10z" fill="#222"/>',
leaf:'<path d="M14 88C10 48 34 24 80 20 82 62 58 88 24 82z" fill="#b5652a"/><path d="M14 90C32 68 50 46 72 28M38 62l2-20M38 62l22-2M52 46l0-14" stroke="#7a3d14" stroke-width="3" fill="none"/>',
picture:'<path d="M14 14h62v76H14z" fill="#c98a35"/><path d="M22 22h46v60H22z" fill="#f4e6cd"/><path d="M45 34c12 0 14 12 12 22 4 8 4 16 4 26H29c0-10 0-18 4-26-2-10 0-22 12-22z" fill="#8c4a3a"/><circle cx="45" cy="50" r="10" fill="#f0cba8"/><path d="M41 49h1M49 49h1" stroke="#2d6ea8" stroke-width="4" stroke-linecap="round"/>',
cake:'<ellipse cx="45" cy="70" rx="36" ry="7" fill="#e6e0dc"/><path d="M42 76h6v10h-6zM30 86h30v5H30z" fill="#b9b0ab"/><ellipse cx="45" cy="68" rx="24" ry="4" fill="#fff"/><path d="M45 66V48" stroke="#ff7db8" stroke-width="5"/><path d="M45 36c5 6 5 9 0 11-5-2-5-5 0-11z" fill="#ffc14d"/><g fill="#8a4b22"><circle cx="30" cy="67" r="2"/><circle cx="58" cy="66" r="2"/><circle cx="36" cy="70" r="1.500"/><circle cx="64" cy="69" r="1.500"/></g>'};
const NM={bird:"Clockwork bird",lion:"Tiny golden lion",tag:"Red fault tag",box:"Music box",plan:"A drawing",stool:"Your stool",button:"A button",feather:"A feather",pencil:"The end of a pencil",leaf:"A leaf",picture:"A portrait",cake:"An empty cake stand"};
const ic=k=>`<svg viewBox="0 0 90 96" aria-hidden="true">${I[k]}</svg>`;
const statue=(i,c)=>{const t=[-8,0,7,-4,10][i%5];return `<svg viewBox="0 0 60 104" aria-hidden="true"><path d="M8 88h44v14H8z" fill="#8f7aa3"/><path d="M4 84h52v7H4z" fill="#c9b8d8"/><g transform="rotate(${t} 30 84)"><path d="M18 84c-2-22 2-40 6-46h12c6 8 10 26 6 46z" fill="#f3ecf7"/><path d="M34 38c6 8 10 26 8 46h-9c2-18 3-32 1-46z" fill="#c3b1d2"/>${i%3==0?'<path d="M22 44L8 28l4-4 14 14z" fill="#e2d6ea"/>':i%3==1?'<path d="M36 42l16 8-3 5-14-5z" fill="#c3b1d2"/>':''}${i==9?'':'<circle cx="30" cy="27" r="10" fill="#f3ecf7"/><path d="M20 26c0-14 20-14 20 0 2 6 0 12-3 14 0-10-3-15-7-15s-9 4-10 1z" fill="#d6c6e2"/>'}${i%4==2?'<path d="M26 50l6 8-4 7 6 12" stroke="#7a5f92" stroke-width="2" fill="none"/>':''}</g></svg>`};
const CAT=c=>`<svg viewBox="0 0 120 84" aria-hidden="true">${$(".cat svg").innerHTML}</svg>`;

function toy(m){const t=m.toy;let h=`<h2>${t.name}</h2><p>${t.sub}</p>`;
 if(t.kind=="pairs")h+=`<div class="pairs">${t.items.map(i=>`<button aria-pressed="false"><small>${t.a}</small><span>${i[0]}</span></button>`).join("")}</div>`;
 if(t.kind=="shelf")h+=`<div class="shelf">${t.items.map(i=>`<button aria-pressed="false" aria-label="${NM[i[0]]}">${ic(i[0])}</button>`).join("")}</div>`;
 if(t.kind=="statues")h+=`<div class="stat">${t.items.map((x,i)=>`<button aria-pressed="false" aria-label="Statue ${i+1}">${statue(i)}</button>`).join("")}</div>`;
 if(t.kind=="feathers")h+=`<button class="featherbtn" aria-label="Pull out a feather">${ic("feather")}</button>`;
 return h+(t.kind=="pairs"?"":`<p class="out" aria-live="polite"></p>`)}
function wire(m){const t=m.toy,o=$(".out");
 if(t.kind=="pairs")$$(".pairs button").forEach((b,i)=>b.onclick=()=>{const on=b.getAttribute("aria-pressed")!="true";b.setAttribute("aria-pressed",on);b.firstChild.textContent=on?t.b:t.a;b.lastChild.textContent=t.items[i][on?1:0]});
 const L=$$(".shelf button,.stat button");L.forEach((b,i)=>b.onclick=()=>{L.forEach(x=>x.setAttribute("aria-pressed",x==b));o.textContent=t.kind=="shelf"?`${NM[t.items[i][0]]}: \u201c${t.items[i][1]}\u201d`:`Number ${i+1}: \u201c${t.items[i]}\u201d`});
 if(L[0])L[0].click();
 if(t.kind=="feathers")o.textContent="\u201cThere is nothing on the floor. Don't look at the floor.\u201d";let f=0;const fb=$(".featherbtn");if(fb)fb.onclick=()=>{o.textContent=`\u201c${t.items[f++%t.items.length]}\u201d`;for(let k=0;k<9;k++){const d=document.createElement("div");d.className="fall";d.innerHTML=ic("feather");d.style.left=Math.random()*94+"%";d.style.animationDelay=Math.random()*1.2+"s";d.style.scale=.5+Math.random();document.body.append(d);setTimeout(()=>d.remove(),6400)}};
}

function man(m){
 const [bg,fg,ac]=m.page,[a,b,c]=m.glass,el=$("#man"),k=MEN.indexOf(m),nx=MEN[(k+1)%6],pv=MEN[(k+5)%6],link=(window.BOT_LINKS||{})[m.id];
 const strip=`<div class="strip" style="background:${m.id=="perturabo"?"repeating-linear-gradient(-45deg,#f0b400 0 22px,#171514 22px 44px)":`repeating-linear-gradient(90deg,${a} 0 46px,#0a0608 46px 49px,${b} 49px 78px,#0a0608 78px 81px,${a} 81px 120px,#0a0608 120px 123px,${c} 123px 140px,#0a0608 140px 143px)`}"></div>`;
 el.dataset.id=m.id;el.style.cssText=`--bg:${bg};--fg:${fg};--ac:${ac}`;
 el.innerHTML=`<div class="top"><img class="pic" src="${img(m.id)}" alt="${m.name}"><div class="intro"><h1>${m.name}</h1><p class="t">${m.title}</p><p class="hook">${m.hook}</p><blockquote>\u201c${m.quote}\u201d</blockquote>
<p><b>Who you are.</b> ${m.you}</p>${m.about.map(x=>`<p>${x}</p>`).join("")}<ul class="tags"><li>${m.when}</li><li>${m.pov}</li><li>10 intros</li></ul>${link?`<a class="go" href="${link}">Play ${m.name}</a> `:""}<a class="back" href="#top">Back to the chapel</a></div></div>
${strip}<section class="sec alt"><div>${toy(m)}</div></section>
<section class="sec"><div><h2>The important things</h2><ul class="facts">${m.facts.map(f=>`<li><b>${f[0]}</b>${f[1]}</li>`).join("")}</ul></div></section>
${strip}<section class="sec alt"><div><h2>Ten ways to start</h2><p>They're in story order, but you can begin a new chat with any of them.</p><ol class="ten">${m.intros.map(i=>`<li><h3>${i[0]}</h3><p>${i[1]}</p></li>`).join("")}</ol></div></section>
<section class="sec"><div><h2>Who else is around</h2><div class="folk">${m.people.map(p=>`<div><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join("")}</div></div></section>
${strip}<section class="sec alt"><div class="two"><div><h2>Don't open this</h2><button class="seal" aria-expanded="false"><svg viewBox="0 0 90 96" aria-hidden="true"><path d="M30 54l-8 38 14-8 9 10 9-10 14 8-8-38z" fill="#b51c5f"/><path d="M45 6c8-4 14 4 20 4 6 2 5 10 11 15 5 5 0 11 1 18 0 7-8 9-12 15-5 6-13 2-20 4-7-1-14 1-19-5-3-6-11-8-11-15 1-7-4-13 1-18 5-5 4-12 11-14 6 0 11-7 18-4z" fill="#d81f6c"/><circle cx="45" cy="35" r="19" fill="#ff5fa8"/><path d="M45 47C27 33 36 23 45 31c9-8 18 2 0 16z" fill="#a8104c"/></svg><span>Big spoiler. Tap the seal if you can't help yourself.</span></button></div>
<div><h2>The cat's here too</h2><div class="note">${CAT()}<p>${m.cat}</p></div><p><b>Content notes.</b> ${m.warn}.</p></div></div></section>
<section class="sec"><div class="next"><a href="#${pv.id}"><img src="${img(pv.id+"-face")}" alt="">${pv.name}</a><a href="#${nx.id}">${nx.name}<img src="${img(nx.id+"-face")}" alt=""></a></div></section>`;
 $(".seal").onclick=e=>{const s=e.currentTarget,on=s.getAttribute("aria-expanded")=="true";s.setAttribute("aria-expanded",!on);$("span",s).textContent=on?"Sealed again. I saw nothing.":m.secret;$("span",s).style.fontWeight=on?700:400};
 wire(m);
}
const T=document.title;
function route(){$$(".fall").forEach(f=>f.remove());const id=decodeURIComponent(location.hash.slice(1)),m=by[id];$("#home").hidden=!!m;$("#man").hidden=!m;
 if(m){man(m);document.title=m.name+" | "+T;if(!seen.includes(id)){seen.push(id);try{localStorage.setItem("wh-candles",JSON.stringify(seen))}catch(e){}candles()}
  if(hit){const li=$$(".ten li")[hit-1];hit=0;li.classList.add("hit");li.scrollIntoView({block:"center",behavior:"instant"})}else scrollTo({top:0,behavior:"instant"});$("#man").focus({preventScroll:true})}
 else{document.title=T;const s=id&&document.getElementById(id);if(s)s.scrollIntoView();else scrollTo({top:0,behavior:"instant"})}}
addEventListener("hashchange",route);route();
}
