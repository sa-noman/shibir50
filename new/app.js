// লেখা বদলাতে data.js দেখুন। এই ফাইলে কক্ষগুলোর নড়াচড়া। স্ক্রল সব জায়গায় সাধারণ, কোথাও আটকায় না।
const $=s=>document.getElementById(s),q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=1000;
const MONTH=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const el=(t,p={},h='')=>{const e=document.createElement(t);for(const k in p)k in e&&k!=='style'?e[k]=p[k]:e.setAttribute(k,p[k]);if(h)e.innerHTML=h;return e};
const rnd=(i,s=1)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)};
const dhaka=()=>{const n=new Date(Date.now()+6*36e5);return new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()))},daysTo=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-dhaka())/864e5);
const src=(s,u)=>`<a href="${u}" target="_blank" rel="noopener">সূত্র: ${s}</a>`;
const press=(list,i)=>list.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
const inYears=(a,b)=>SHAHEED.filter(s=>+s[2].slice(0,4)>=a&&+s[2].slice(0,4)<=b);
// INIT: পাতা খুললে একবার। PRE: কক্ষ কাছে এলে একবার। ON: কক্ষ চোখের সামনে এলে। OFF: সরে গেলে।
const INIT={},PRE={},ON={},OFF={};

/* ---------- শহীদের ছবি ---------- */
const BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const photo=(s,i=6)=>`https://static.shibir.org.bd/uploads/store/shaheed/${s[5]}/image/${s[i]}`,byNo=n=>SHAHEED[n-1];
const date=s=>{const[y,m,d]=s[2].split('-');return`${bn(+d)} ${MONTH[m-1]} ${bn(y)}`};
const face=(s,i)=>`<span class="af"><img src="${photo(s,i)}" alt="" loading="lazy"></span>`;
document.addEventListener('error',e=>{const t=e.target;if(t.tagName!=='IMG'||!/^https/.test(t.src))return;const u=t.src;if(!t.dataset.r){t.dataset.r=1;setTimeout(()=>{if(t.src===u){t.src=BLANK;t.src=u}},2500)}else t.src=BLANK},true);

const SZ=[]; // পর্দার চওড়া বদলালে যা আবার মাপতে হয়

/* ---------- কক্ষ থেকে কক্ষে ---------- */
const rooms=qa('.room'),DC={dorja:'#a9dcf6',pothchola:'#0f4a31',timeline:'#efcf86',slogan:'#a9a69d',campus:'#e8cd84',eidgah:'#fff',trial:'#cfcfc6',july:'#d95a45',vote:'#cfeaf6',conf:'#6d0c12',days:'#f1e2bd',quotes:'#d29a35',songs:'#2c7a57',chhad:'#fbe3a8'};
let cur=-1;const seen=new Set,live=new Set,idx=id=>rooms.findIndex(r=>r.id===id),isLive=id=>live.has($(id));
const label=i=>i?`${bn(i)}. ${rooms[i].dataset.n}`:rooms[i].dataset.n;
rooms.forEach((r,i)=>{const a=el('a',{href:'#'+r.id},`<span>${label(i)}</span>`);a.setAttribute('aria-label',label(i));$('tiny').append(a);
 const b=el('a',{href:'#'+r.id},`<b>${i?bn(i):''}</b>${r.dataset.n}`);b.style.gridArea='r'+i;const li=el('li');li.append(b);$('fl').append(li);
 // পাশের দরজা (বড় পর্দা) আর মেঝের দরজা (ফোন): চাপ দিলে যায়, না দিলেও স্ক্রলেই আসে
 const door=(k,c,t)=>{const n=rooms[k];if(!n||!i)return;const d=el('button',{type:'button',className:'door '+c},`<span class="dw"><i></i></span><span class="dt">${t}<b>${n.dataset.n}</b></span>`);d.style.setProperty('--dc',DC[n.id]);d.onclick=()=>goto(k);r.append(d)};door(i-1,'dprev','আগের কক্ষ');door(i+1,'dnext','পরের কক্ষ');
 if(i&&rooms[i+1]){const t=el('a',{className:'thr',href:'#'+rooms[i+1].id,tabIndex:-1},'<span><i></i><i></i></span>');t.setAttribute('aria-hidden','true');t.style.setProperty('--dc',DC[rooms[i+1].id]);r.append(t)}});
function goto(i){const r=rooms[i];if(!r)return;const t=r.getBoundingClientRect().top;r.scrollIntoView({behavior:still||Math.abs(t)>innerHeight*3?'instant':'smooth',block:'start'});try{history.replaceState(null,'','#'+r.id)}catch{}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.className==='skip')return;const i=idx(a.getAttribute('href').slice(1));if(i<0)return;e.preventDefault();qa('dialog[open]').forEach(d=>d.close());goto(i)});
function mark(){const y=innerHeight*.45;let k=0;rooms.forEach((r,i)=>{if(r.getBoundingClientRect().top<y)k=i});if(k===cur)return;for(let i=cur<0?k:Math.min(cur,k);i<=k;i++)seen.add(i);cur=k;[$('tiny'),$('fl')].forEach(n=>qa('a',n).forEach((a,i)=>{a.classList.toggle('seen',seen.has(i));i===cur?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}));document.title=(cur?rooms[cur].dataset.n+' | ':'')+'৫০ বছরের জাদুঘর'}
const SCR=[];let ly=scrollY,tick=0;addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;const d=scrollY-ly;ly=scrollY;mark();if(Math.abs(d)<innerHeight*1.5)SCR.forEach(f=>f(d))})},{passive:true});
qa('[data-plan],#planbtn').forEach(b=>b.onclick=()=>$('plan').showModal());
qa('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()}));
// নিজে নিজে চলা: কক্ষ সামনে থাকলে চলে, কেউ হাত দিলে থামে
function auto(id,ms,step){let t=0,own=false;const go=()=>{clearInterval(t);if(!still&&!own&&isLive(id))t=setInterval(()=>{if(!document.hidden&&!q('dialog[open]'))step()},ms)};return{go,stop(){clearInterval(t)},own(){own=true;clearInterval(t)}}}
const web=/^http/.test(location.protocol),frameOf=(v,t)=>`<iframe src="https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0" title="${t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,yt=v=>open('https://www.youtube.com/watch?v='+v,'_blank','noopener');

/* ---------- উৎসবের কাগজ, ঝালর ও সারস ---------- */
function confetti(x=innerWidth/2,y=innerHeight*.5,n=170){if(still)return;const c=$('fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;c.classList.add('on');
 const C=['#f7c843','#d8141c','#12603c','#fffaf0'],P=Array.from({length:n},(_,i)=>{const a=-Math.PI/2+(Math.random()-.5)*2.5,v=7+Math.random()*15;return{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6,s:5+Math.random()*8,c:C[i%4],w:.1+Math.random()*.25}});let t=0;
 (function f(){g.clearRect(0,0,c.width,c.height);t++;P.forEach(p=>{p.vy+=.24;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.w;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,Math.cos(p.r*1.7));g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()});t<230?requestAnimationFrame(f):c.classList.remove('on')})()}
function bunting(room){const C=['#d8141c','#f7c843','#12603c','#fffaf0'];let s='';for(let k=0;k<4;k++){const x0=k*400;s+=`<path d="M${x0} 0q200 74 400 0" fill="none" stroke="#7b4a1f" stroke-width="2.5"/>`;for(let i=0;i<9;i++){const t=(i+.5)/9,x=x0+400*t,y=74*2*t*(1-t);s+=`<path d="M${x-18} ${y-1}h36l-18 40z" fill="${C[(i+k)%4]}"/>`}}
 room.insertAdjacentHTML('afterbegin',`<svg class="bunt" viewBox="0 0 1600 84" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${s}</svg>`)}
function birds(n=50,from=0,host){const B=host?host.appendChild(el('div',{className:'birds'})):$('birds');B.innerHTML=Array.from({length:n},(_,i)=>`<img src="assets/crane.webp" alt="" style="left:${from+rnd(i,1)*(94-from)}%;--x:${Math.round((phone()?30:100)+rnd(i,2)*(phone()?150:420))}px;--s:${(.6+rnd(i,3)*.9).toFixed(2)};--t:${(3.4+rnd(i,4)*3).toFixed(1)}s;--w:${(rnd(i,5)*2).toFixed(2)}s">`).join('');setTimeout(()=>host?B.remove():B.innerHTML='',9500)}

/* ---------- ০. প্রবেশদ্বার ---------- */
INIT.dorja=()=>{const d=daysTo(2027,2,6);$('count').innerHTML=d>0?`৫০ বছর পূর্ণ হতে আর <b>${bn(d)}</b> দিন`:d===0?'আজ ৫০ বছর পূর্ণ হলো':'৬ ফেব্রুয়ারি ২০২৭, ৫০ বছর পূর্ণ হয়েছে';bunting($('dorja'));
 $('rays').innerHTML=Array.from({length:36},(_,i)=>{const a=i*Math.PI/18,r=i%2?560:540,R=i%2?610:660;return`<path d="M${800+Math.cos(a)*r} ${330+Math.sin(a)*r}L${800+Math.cos(a)*R} ${330+Math.sin(a)*R}"/>`}).join('');
 const w=`<path d="M100 800V404H560V800z" fill="url(#wl)" stroke="#12603c" stroke-width="7"/><path d="M84 404V372H560V404z" fill="#12603c"/><path d="M84 372H560" stroke="#f7c843" stroke-width="6"/>${[96,150,204,258,312,366,420,474,528].map(x=>`<path d="M${x-14} 369v-20q0-12 14-22 14 10 14 22v20z" fill="#12603c"/>`).join('')}${[140,246].map(x=>`<path d="M${x} 740V560q0-58 42-84 42 26 42 84V740z" fill="url(#win)" stroke="#f7c843" stroke-width="5"/><path d="M${x+42} 478V740M${x} 610h84" stroke="#f3e3bd" stroke-width="4"/>`).join('')}`;
 let wall='';for(let i=0;i<14;i++)wall+=`<g transform="translate(${100-(i+1)*92} 0)"><path d="M0 800V640H92V800z" fill="url(#wl)"/><path d="M20 800V716q0-34 26-50 26 16 26 50v84z" fill="#cfe3cf"/><path d="M0 640h92" stroke="#12603c" stroke-width="12"/><path d="M32 634v-16q0-10 14-20 14 10 14 20v16z" fill="#12603c"/></g>`;
 $('wings').innerHTML=`<g fill="#fff" fill-opacity=".72"><path d="M150 250a30 30 0 0 1 12-57 51 51 0 0 1 96-12 39 39 0 0 1 60 27 22 22 0 0 1 3 42zM1290 300a27 27 0 0 1 9-51 45 45 0 0 1 87-9 34 34 0 0 1 54 24 19 19 0 0 1 3 36z"/></g><path d="M-3000 800H4600V2000H-3000z" fill="url(#lawn)"/><g fill="#fff" fill-opacity=".045">${Array.from({length:13},(_,k)=>{const a=(k-6)*210,b=(k-6)*620;return`<path d="M${800+a} 800h105L${800+b+310} 2000H${800+b}z"/>`}).join('')}</g>${wall}<g transform="translate(1600 0) scale(-1 1)">${wall}</g>`+w+`<g transform="translate(1600 0) scale(-1 1)">${w}</g>`;
  $('cut').onclick=()=>{cut();setTimeout(()=>$('arcade').scrollIntoView({behavior:still?'auto':'smooth'}),still?0:1250)};$('bow').onclick=cut;
 SCR.push(d=>{if(d>0&&scrollY>30)cut()})};
// ফিতা নিজেই কাটা পড়ে: একটু পরে, অথবা কেউ স্ক্রল শুরু করলেই
ON.dorja=()=>{if(!still)setTimeout(cut,2600)};
function cut(){const d=$('dorja');if(d.classList.contains('cut'))return;d.classList.add('cut');const b=$('bow').getBoundingClientRect();if(b.bottom>0)confetti(b.x+b.width/2,b.y);setTimeout(()=>{d.classList.add('open');if(!still)birds(9,0,d)},still?0:420)}

/* ---------- খিলানের সারি ---------- */
FACTS.forEach(([n,t,id])=>{const a=el('a',{href:'#'+id},`<b data-n="${n}">${still?bn(n):'০'}</b><span>${t}</span>`);$('arcade').append(a)});
if(!still)new IntersectionObserver((r,o)=>r.forEach(x=>{if(!x.isIntersecting)return;o.disconnect();const t0=performance.now(),B=qa('#arcade b');(function f(t){const p=cl((t-t0)/1700),e=1-(1-p)**3;B.forEach(b=>b.textContent=bn(Math.round(b.dataset.n*e)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.5}).observe($('arcade'));

/* ---------- গোল দেয়াল (১ ও ৪ নম্বর কক্ষ) ---------- */
function pano(box,ring,{N,w,h,fill,drift=0,move}){const R=w/2/Math.tan(Math.PI/N),items=[];let yaw=0,v=0,tg=null,raf=0,P=900,fov=60,dr=null,wt=0,idle=!!drift&&!still;const rest=()=>{clearTimeout(wt);wt=setTimeout(()=>idle=!!drift&&!still,6000)};
 const add=(e,a,z=0)=>{e.style.transform=`rotateY(${-a}deg) translateZ(${-R+z}px)`;ring.append(e);items.push({e,a,on:null})};
 const draw=()=>{ring.style.transform=`translateZ(${P}px) rotateY(${yaw}deg)`;items.forEach(o=>{const on=Math.abs(((o.a-yaw)%360+540)%360-180)<fov;if(on!==o.on){o.on=on;o.e.style.visibility=on?'visible':'hidden';if(on)qa('img[data-u]',o.e).forEach(m=>{m.src=m.dataset.u;m.removeAttribute('data-u')})}});move?.(yaw)};
 const size=()=>{P=R*fill*box.clientHeight/h;box.style.perspective=P+'px';fov=Math.atan(box.clientWidth/2/P)*57.3+360/N*1.6;draw()};
 const f=()=>{raf=requestAnimationFrame(f);if(dr)return;if(tg!==null){const d=tg-yaw;yaw+=still?d:d*.075;if(Math.abs(d)<.03){yaw=tg;tg=null}}else if(idle)yaw+=drift;else if(Math.abs(v)>.004){yaw+=v;v*=.94}else return;draw()};
 box.onpointerdown=e=>{if(e.button)return;dr={x:e.clientX,y:yaw,m:0}};
 addEventListener('pointermove',e=>{if(!dr)return;const d=e.clientX-dr.x;if(!dr.m){if(Math.abs(d)<7)return;dr.m=1;idle=false;tg=null;v=0}const n=dr.y-d/P*57.3*1.15;v=cl(n-yaw,-2.4,2.4);yaw=n;draw()});
 const up=()=>{if(dr){box.dataset.m=dr.m?1:'';if(dr.m)rest();dr=null;setTimeout(()=>box.dataset.m='')}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 box.addEventListener('click',e=>{if(box.dataset.m){e.stopPropagation();e.preventDefault()}},true);
 // চাকার ওপর-নিচ ঘোরানো পাতার স্ক্রলেই যায়, শুধু পাশে ঠেললে দেয়াল ঘোরে
 box.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();idle=false;rest();tg=null;v=cl(v+e.deltaX*.0045,-2.6,2.6)},{passive:false});
 box.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();idle=false;rest();tg=(tg??yaw)+d*360/N*3}};
 return{add,size,push(d){if(!dr&&tg===null&&!still)v=cl(v+d,-.9,.9)},to(a,k){idle=false;if(!k)rest();else clearTimeout(wt);let d=((a-yaw)%360+540)%360-180;tg=yaw+d},set(a){yaw=a},on(){size();cancelAnimationFrame(raf);f()},off(){cancelAnimationFrame(raf)},N,R}}

/* ---------- ১. পথচলা ---------- */
let mur;const TOT=8800,MOSQ=8390;
INIT.pothchola=()=>{const w=160,h=720,N=TOT/w;let era=-1;
 mur=pano($('pano'),$('pring'),{N,w,h,fill:.86,drift:.05,move:y=>{const p=((y/360*TOT)%TOT+TOT)%TOT;let b=0;ERAS.forEach((e,i)=>{if(Math.abs(e.at-p)<Math.abs(ERAS[b].at-p))b=i});if(p>7300)b=0;if(b!==era)show(era=b)}});
 for(let i=0;i<N;i++){const e=el('div',{className:'sl'});e.style.cssText=`width:${w+3}px;height:${h}px;margin:${-h/2}px 0 0 ${-w/2}px;background-image:url(assets/michhil.webp),url(assets/mosque.webp),linear-gradient(#196d41,#196d41),linear-gradient(#a5daf5,#e3f1ea 40%,#fdeebf 72%,#fbd98a);background-position:${-i*w}px 100%,${MOSQ-214-i*w}px calc(100% - 8px),0 ${i>47||i<2?'100%':'900px'},0 0;background-size:7900px 531px,428px 500px,100% 14px,100% 100%`;mur.add(e,i*360/N)}
 const gate=el('div',{},`<svg viewBox="0 0 520 720" width="520" height="720" aria-hidden="true"><path d="M40 712V330Q40 170 260 84 480 170 480 330V712H400V350Q400 226 260 168 120 226 120 350V712z" fill="#12603c"/><path d="M58 712V334Q58 184 260 104 462 184 462 334V712" fill="none" stroke="#f7c843" stroke-width="7"/><path d="M104 712V346Q104 214 260 150 416 214 416 346V712" fill="none" stroke="#f7c843" stroke-width="4"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${124+i*34} ${[0,1,2,3,4,5,6,7,8].map(k=>[318,276,246,222,204,222,246,276,318][k])[i]-34}h32l-16 40z" fill="${['#d8141c','#f7c843','#fffaf0'][i%3]}"/>`).join('')}<path d="M24 712V640H136V712zM384 712V640H496V712z" fill="#0a3b26"/></svg>`);gate.style.cssText='width:520px;height:720px;margin:-360px 0 0 -260px';mur.add(gate,(7728-w/2)/TOT*360,26);
 STOPS.forEach(s=>{const e=el('div',{className:'cp3'},`<b>${s.t}</b><span>${s.p}</span>`);e.style.marginTop=-h/2+22+'px';mur.add(e,((s.at<0?MOSQ:s.at)-w/2)/TOT*360,16)});
 ERAS.forEach((e,i)=>{const b=el('button',{type:'button'},`${bn(e.from)}–${bn(String(e.to).slice(2))}`);b.onclick=()=>mur.to((e.at-w/2)/TOT*360);$('eras').append(b)});
 function show(i){const e=ERAS[i],c=inYears(e.from,e.to).length;press(qa('#eras button'),i);$('eratx').innerHTML=`<h3>${e.t}</h3><p>${e.p}</p><p class="cn">${c?`<b>${bn(c)}</b>জন শহীদ এই দশকে`:'<b>৩৬</b>দিনের জুলাই এই দশকে'}</p>`}
 mur.set((MOSQ-80)/TOT*360-360);SCR.push(d=>{if(isLive('pothchola'))mur.push(d*.0009)})};
PRE.pothchola=()=>mur.size();ON.pothchola=()=>mur.on();OFF.pothchola=()=>mur.off();

/* ---------- ২. খিলানের করিডর ---------- */
const TL={p:1976.2,t:1977,raf:0,play:0,shown:0,own:0};
INIT.timeline=()=>{$('tbars').innerHTML=Array.from({length:50},(_,i)=>{const c=inYears(1977+i,1977+i).length,h=c?5+Math.sqrt(c)*4.4:0;return`<rect x="${i*(500/49)-1.6}" y="${40-h}" width="3.2" height="${h}" fill="#d8141c"/>`}).join('');
 $('trange').oninput=e=>{TL.own=1;stopT();TL.t=+e.target.value;runT()};$('tplay').onclick=()=>{TL.own=1;if(TL.play)return stopT();playT()};
 let sx=null;const r=$('timeline');r.onpointerdown=e=>sx=e.target.closest('.tbar')?null:e.clientX;r.onpointercancel=()=>sx=null;r.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)stepT(e.clientX<sx?1:-1);sx=null};
 // স্ক্রল মানেই হাঁটা: পাতা নামলে বছর এগোয়, উঠলে পেছায়। কেউ নিজে বছর ধরলে আর নড়ে না
 let w=0;SCR.push(d=>{if(still||TL.own||!isLive('timeline'))return;TL.play=0;TL.t=cl(TL.t+d/52,1977,2026);runT();clearTimeout(w);w=setTimeout(()=>{TL.t=Math.round(TL.t);isLive('timeline')&&!TL.own?playT():runT()},700)})};
const playT=()=>{TL.t=Math.round(TL.t);if(TL.t>=2026)TL.t=1977;TL.play=1;$('tplay').textContent='থামুন';runT()};
const stepT=d=>{TL.own=1;stopT();TL.t=cl(Math.round(TL.t)+d,1977,2026);runT()},stopT=()=>{TL.play=0;$('tplay').textContent='চলতে থাকুক'};
$('timeline').addEventListener('keydown',e=>{if(e.target.id==='trange')return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();stepT(d)}});
function cardT(y){TL.shown=y;const[p,g]=LEAD[y],ev=EVENTS[y],sh=inYears(y,y),n=phone()?5:10;
 $('tl').innerHTML=ev?ev.map(e=>`<h3>${e[0]}</h3><p>${e[1]}</p>`).join(''):`<h3>এ বছরের গল্প আপনার কাছে</h3><p>বড় কোনো ঘটনার বিবরণ এখনো হাতে নেই। আপনি তখন থাকলে <a href="#chhad">খাতায় লিখে যান</a>।</p>`;
 $('tr').innerHTML=`<dl><div><dt>কেন্দ্রীয় সভাপতি</dt><dd>${p}</dd></div>${g?`<div><dt>সেক্রেটারি জেনারেল</dt><dd>${g}</dd></div>`:''}</dl>${sh.length?`<p><b>এ বছর শহীদ ${bn(sh.length)} জন</b></p><div class="mn">${sh.slice(0,n).map(s=>`<button type="button" data-s="${s[0]}" aria-label="শহীদ ${s[1]}" title="${s[1]}">${face(s)}</button>`).join('')}${sh.length>n?`<button type="button" class="lnk" data-ey="${y}">আরও ${bn(sh.length-n)} জন</button>`:''}</div>`:''}`;
 $('trange').value=y;$('trange').setAttribute('aria-valuetext',bn(y))}
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`;
function drawT(){const c=$('arc'),D=Math.min(devicePixelRatio||1,2),W=c.clientWidth,H=c.clientHeight;if(!W)return;if(c.width!==Math.round(W*D)){c.width=W*D;c.height=H*D}else if(c.height!==Math.round(H*D))c.height=H*D;
 const g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);const sm=W<=1000,cx=W/2,hy=H*(sm?.315:.475),hw=Math.min(W*(sm?.47:.415),H*.8),T=H*(sm?.15:.27),B=H-hy+(sm?-H*.0:0),K=.62,S=d=>1/(1+d*K),pos=TL.p;
 let G=g.createRadialGradient(cx,hy,0,cx,hy,W*.6);G.addColorStop(0,'#fffef4');G.addColorStop(.25,'#ffefb0');G.addColorStop(1,'#f3cd74');g.fillStyle=G;g.fillRect(0,0,W,H);
 const far=Math.min(2026,Math.floor(pos)+9),sf=S(2027.2-pos);
 // শেষ মাথায় সূর্য
 const left=2027-pos;if(left<10){g.save();g.translate(cx,hy-T*.1*S(left));const r=H*.3*S(left);g.fillStyle='#fff7d8';g.beginPath();g.arc(0,0,r,0,7);g.fill();g.strokeStyle='#f0a91f';g.lineWidth=Math.max(1,r*.05);g.lineCap='round';for(let i=0;i<24;i++){g.rotate(Math.PI/12);g.beginPath();g.moveTo(0,r*1.12);g.lineTo(0,r*(i%2?1.3:1.42));g.stroke()}g.fillStyle='#d8141c';g.textAlign='center';g.font=`900 ${r*.62}px Akhand`;g.fillText('২০২৭',0,r*.2);g.restore()}
 G=g.createLinearGradient(0,hy,0,H);G.addColorStop(0,'#ffeab0');G.addColorStop(1,'#c08e3e');const y0=hy+B*Math.max(.02,S(far+1-pos));g.fillStyle=G;g.fillRect(0,y0,W,H-y0);
 const cw=W*(sm?.2:.13);G=g.createLinearGradient(0,y0,0,H);G.addColorStop(0,'#ef6a62');G.addColorStop(.5,'#d8141c');G.addColorStop(1,'#a80d14');g.fillStyle=G;g.beginPath();const s1=S(far+1-pos);g.moveTo(cx-cw*s1,y0);g.lineTo(cx+cw*s1,y0);g.lineTo(cx+cw*1.02,H);g.lineTo(cx-cw*1.02,H);g.fill();
 const hole2=(s,b)=>{const w=hw*s,t=hy-T*s,sp=hy+T*.55*s;g.lineTo(cx-w,b);g.lineTo(cx-w,sp);g.bezierCurveTo(cx-w,sp-(sp-t)*.62,cx-w*.42,t+(sp-t)*.16,cx,t);g.bezierCurveTo(cx+w*.42,t+(sp-t)*.16,cx+w,sp-(sp-t)*.62,cx+w,sp);g.lineTo(cx+w,b)};
 const hole=(s)=>{const w=hw*s,b=hy+B*s,t=hy-T*s,sp=hy+T*.55*s;g.moveTo(cx-w,b);g.lineTo(cx-w,sp);g.bezierCurveTo(cx-w,sp-(sp-t)*.62,cx-w*.42,t+(sp-t)*.16,cx,t);g.bezierCurveTo(cx+w*.42,t+(sp-t)*.16,cx+w,sp-(sp-t)*.62,cx+w,sp);g.lineTo(cx+w,b)};
 for(let y=far;y>pos-1.02;y--){const d=y-pos;if(y<1977)continue;const s=S(d),s2=S(d+.16),f=cl(d/8),b=hy+B*s,al=cl((d+1)*2.2);g.globalAlpha=al;
  g.fillStyle=mix([196,138,52],[255,234,176],f);g.beginPath();hole(s);g.closePath();const b2=hy+B*s2;g.moveTo(cx-hw*s,b);hole2(s2,b2);g.lineTo(cx+hw*s,b);g.closePath();g.fill('evenodd');
  const c1=mix([250,224,158],[255,249,226],f),c2=mix([238,196,112],[255,240,196],f);G=g.createLinearGradient(0,0,0,b);G.addColorStop(0,c1);G.addColorStop(1,c2);g.fillStyle=G;g.beginPath();g.rect(-W,-H,W*3,H+b);hole(s);g.closePath();g.fill('evenodd');
  g.lineJoin='round';g.strokeStyle=mix([18,96,60],[214,196,120],f*.9);g.lineWidth=9*s;g.beginPath();hole(s);g.stroke();g.strokeStyle=mix([247,200,67],[255,236,170],f);g.lineWidth=3.4*s;g.beginPath();hole(s*1.035);g.stroke();
  const fs=H*(sm?.09:.122)*s;/* খিলানের কাঁধে তারার নকশা */if(d>-.6&&s>.12){g.save();g.strokeStyle='rgba(168,116,31,.34)';g.lineWidth=2.2*s;[-1,1].forEach(m=>{const X=cx+m*hw*s*.82,Y=hy-T*s*.9,R=hw*s*.12;for(let k=0;k<2;k++){g.beginPath();for(let c=0;c<4;c++){const a=c*Math.PI/2+k*Math.PI/4;g[c?'lineTo':'moveTo'](X+Math.cos(a)*R,Y+Math.sin(a)*R)}g.closePath();g.stroke()}g.beginPath();g.arc(X,Y,R*.42,0,7);g.stroke();for(let k=1;k<4;k++){g.beginPath();g.moveTo(cx+m*hw*s*1.13,hy+T*s*(.5+k*.42));g.lineTo(cx+m*hw*s*1.3,hy+T*s*(.5+k*.42));g.stroke()}});g.restore()}g.font=`900 ${fs}px Akhand`;g.textAlign='center';g.fillStyle=mix([216,20,28],[240,190,120],f);g.fillText(bn(y),cx,hy-T*s-fs*.2);g.globalAlpha=1}
 const yy=Math.round(cl(pos,1977,2026)),d=yy-pos;if(yy!==TL.shown)cardT(yy);const o=cl(1.35-Math.abs(d)*3.4),s=sm?1:S(d);[$('tl'),$('tr')].forEach(e=>{e.style.opacity=o;e.style.transform=sm?'none':`translateY(-50%) scale(${s})`;e.style.pointerEvents=o>.6?'auto':'none'})}
function runT(){cancelAnimationFrame(TL.raf);let hold=0;(function f(){const d=TL.t-TL.p;if(still)TL.p=TL.t;else TL.p+=cl(d*.075,-1.4,1.4);if(Math.abs(d)<.004){TL.p=TL.t;if(TL.play){const need=EVENTS[TL.t]?85:25;if(++hold>need){hold=0;if(TL.t>=2026)stopT();else TL.t++}}else{drawT();TL.raf=0;return}}drawT();TL.raf=requestAnimationFrame(f)})()}
PRE.timeline=()=>document.fonts.load('900 60px Akhand','২').then(()=>{if(still)TL.p=TL.t;runT()});
ON.timeline=()=>{if(!still&&!TL.own)setTimeout(()=>{if(isLive('timeline')&&!TL.own&&!TL.play)playT()},900);else runT()};OFF.timeline=()=>{stopT();cancelAnimationFrame(TL.raf);TL.t=Math.round(TL.t)};

/* ---------- ৩. স্লোগানের দেয়াল ---------- */
INIT.slogan=()=>{const J=$('sin'),W=$('swall'),N=SLOGAN.length;let sz='';
 SLOGAN.forEach((s,i)=>{J.append(el('article',{className:'sp'},`<div class="wr"></div>${s.n?`<p class="pap">${s.n}<br>${s.s.map(m=>`<button type="button" data-s="${m}">শহীদ ${byNo(m)[1]}</button>`).join('')}</p>`:''}`));const n=el('button',{type:'button','aria-label':bn(i+1)+' নম্বর স্লোগান'},bn(i+1));n.onclick=()=>{A.own();at(i)};$('sd2').append(n)});
 const pp=qa('.sp',J),g=document.createElement('canvas').getContext('2d'),wd=t=>g.measureText(t).width/100;
 // প্রতিটি স্লোগান দেয়াল ভরে লেখা: জায়গা মেপে সবচেয়ে বড় যে মাপে আঁটে
 const fit=()=>{const R=$('slogan'),k=R.clientWidth+'x'+R.clientHeight;if(k===sz)return;sz=k;g.font='900 100px Akhand';const ph=R.clientWidth<=1000,pt=(ph?76:132),pb=ph?R.clientHeight>520?168:140:180;J.style.setProperty('--pt2',pt+'px');J.style.setProperty('--pb2',pb+'px');
  SLOGAN.forEach((s,i)=>{const w=ph?R.clientWidth*.9-(R.clientWidth>600?60:22):Math.min(R.clientWidth*.6,820),h=(R.clientHeight-pt-pb-(s.n?190:0))*.94,cut=f=>{const o=[];o.f=f;for(const[li,l]of s.l.entries()){let r='';for(const x of l.split(' ')){const t=r?r+' '+x:x;if(r&&wd(t)*f>w){o.push([r,li]);r=x}else r=t;if(wd(x)*f>w)return null}o.push([r,li])}return o};
   let f,o=null,bs=0;for(f=ph?Math.min(100,R.clientWidth*.24):150;f>18;f-=1.5){const c=cut(f);if(!c||c.length*f*1.07>h)continue;const v=f*(1-(s.l.length<4?.11:.06)*(c.length-s.l.length));if(v>bs){bs=v;o=c}if(c.length===s.l.length)break}f=o.f;
   const ln=s.l.length,oth=l=>ln<=3?l%2:ln===4?(l>>1)%2:l%2;const mx=Math.max(...o.map(x=>wd(x[0])*f));pp[i].style.setProperty('--fs',f+'px');pp[i].style.setProperty('--pw',(ph?R.clientWidth*.9:Math.max(mx,s.n?460:0)+150)+'px');
   q('.wr',pp[i]).innerHTML=o.map(x=>`<span${oth(x[1])?' class="o"':''}>${x[0]}</span>`).join('')+[.12,.44,.8].map((x,j)=>`<i class="${oth(o.at(-1)[1])?'o':''}" style="left:${(x*wd(o.at(-1)[0])*f).toFixed()}px;--h:${Math.round(20+rnd(i,j+2)*44)}px"></i>`).join('')})};
 const pos=i=>Math.max(0,pp[i].offsetLeft-(W.clientWidth-pp[i].offsetWidth)/2),at=i=>W.scrollTo({left:pos(cl(i,0,N-1)),behavior:still?'auto':'smooth'});
 J.style.paddingLeft=J.style.paddingRight=phone()?'5vw':'9vw';
 const now=()=>{const m=W.scrollLeft+W.clientWidth/2;let b=0;pp.forEach((p,i)=>{if(p.offsetLeft<m)b=i});return b};let nw=-1;
 const upd=()=>{const n=now();if(n===nw)return;nw=n;qa('#sd2 button').forEach((x,i)=>i===n?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'));const b=$('sd2').children[n];$('sd2').scrollTo({left:b.offsetLeft-$('sd2').offsetLeft-$('sd2').clientWidth/2+16,behavior:'smooth'})};W.addEventListener('scroll',upd,{passive:true});
 const A=auto('slogan',3600,()=>now()>=N-1?at(0):at(now()+1));
 $('sn').onclick=()=>{A.own();at(now()+1)};$('sp').onclick=()=>{A.own();at(now()-1)};W.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();A.own();at(now()+d)}};
 W.addEventListener('touchstart',()=>x1=W.scrollLeft,{passive:true});let x1=0;W.addEventListener('touchend',()=>{if(Math.abs(W.scrollLeft-x1)>12)A.own()},{passive:true});W.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))A.own()},{passive:true});
 let x0=null,l0;W.onpointerdown=e=>{if(e.pointerType==='mouse'){x0=e.clientX;l0=W.scrollLeft;W.classList.add('drag')}};addEventListener('pointermove',e=>{if(x0!==null){if(Math.abs(e.clientX-x0)>8)A.own();W.scrollLeft=l0-(e.clientX-x0)}});addEventListener('pointerup',()=>{x0=null;W.classList.remove('drag')});
 const io=new IntersectionObserver(r=>r.forEach(x=>{if(x.isIntersecting)x.target.classList.add('on')}),{root:W,threshold:.3});
 PRE.slogan=()=>document.fonts.load('900 60px Akhand','শ').then(()=>{fit();upd()});let st=0;ON.slogan=()=>{if(!st){st=1;pp.forEach(p=>io.observe(p))}A.go()};OFF.slogan=()=>A.stop();SZ.push(()=>PRE.slogan())};

/* ---------- ৪. খালি বেঞ্চ ---------- */
const BENCH=(live)=>`<svg viewBox="0 0 128 92" aria-hidden="true"><path d="M8 12h112v9H8z" fill="#8a5324"/><path d="M14 21v24M114 21v24" stroke="#6b3e17" stroke-width="6"/><path class="dk" d="M2 40h124l2 10H0z" fill="#d89a53"/><path class="bk" d="M4 50h120v23H4z" fill="#c98743"/><path d="M12 73v19M116 73v19" stroke="#7b4a1f" stroke-width="7"/>${live?'':'<path d="M64 38q-13-9-30-4l-3-14q19-5 33 5 14-10 33-5l-3 14q-17-5-30 4z" fill="#fffdf4" stroke="#b9a77c" stroke-width="1.5"/><path d="M64 38V25M39 25q10-2 19 3M40 30q10-2 18 3M70 28q9-5 19-3M70 33q8-5 18-3" stroke="#7f9a8b" stroke-width="1.6" fill="none"/>'}</svg>`;
const EXTRA={4:[['আব্দুল মালেক',0],['আবরার ফাহাদ',1],['চার ছাত্র, বেঁচে ফিরেছেন',2]]};
let cst={i:0,e:0,L:[]};
INIT.campus=()=>{const A=auto('campus',5200,()=>{const n=CAMPUS[cst.i].i.length;cst.e+1<n?chalk(cst.e+1):setCampus((cst.i+1)%CAMPUS.length)});
 CAMPUS.forEach((c,i)=>{const n=c.i.reduce((a,x)=>a+x[2].length,0),b=el('button',{type:'button','aria-label':c.n},`${c.k}<span>${n?bn(n):''}</span>`);b.onclick=()=>{A.own();setCampus(i)};$('ctabs').append(b)});
 $('bens').addEventListener('click',e=>{const b=e.target.closest('.ben');if(b){A.own();chalk(+b.dataset.e)}});$('bb').addEventListener('click',e=>{const b=e.target.closest('.nxt');if(b){A.own();chalk(+b.dataset.e)}});
 setCampus(0);ON.campus=()=>A.go();OFF.campus=()=>A.stop()};
function setCampus(i){const c=CAMPUS[i],T=$('ctabs'),b=T.children[i];cst.i=i;cst.L=EXTRA[i]?EXTRA[i].map(x=>({n:x[0],e:x[1],live:x[1]===2})):c.i.flatMap((x,e)=>x[2].map(s=>({n:byNo(s)[1],s,e})));press(qa('#ctabs button'),i);if(phone())T.scrollTo({left:b.offsetLeft-T.offsetLeft-60,behavior:'smooth'});
 $('bens').classList.toggle('one',cst.L.length<5);$('bens').innerHTML='';cst.L.forEach(o=>{const b=el('button',{type:'button',className:'ben','aria-label':o.n},BENCH(o.live)+`<b>${o.n}</b>`);b.dataset.e=o.e;$('bens').append(b)});$('bens').scrollLeft=0;chalk(0)}
function chalk(e){const c=CAMPUS[cst.i],x=c.i[e],B=$('bens'),n=cst.L.filter(o=>o.s).length,I=c.i.length;cst.e=e;qa('.ben',B).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.e===e));const f=qa('.ben',B).find(b=>+b.dataset.e===e);if(f&&B.scrollWidth>B.clientWidth)B.scrollLeft=f.offsetLeft-B.offsetLeft-B.clientWidth/2+60;
 $('bb').innerHTML=`<h3>${c.n}</h3><p class="ct">${n?`${bn(I)}টি ঘটনায় শহীদ ${bn(n)} জন`:'শিবির সন্দেহে মার খেয়েছেন যাঁরা'}</p><div class="hr"></div><p class="dt2">${x[0]}</p><p class="wt">${x[1]}${x[3]?' '+src(x[4],x[3]):''}</p>${x[2].length?`<div class="fcs">${x[2].map(s=>`<button type="button" data-s="${s}">${face(byNo(s))}<span>${byNo(s)[1]}</span></button>`).join('')}</div>`:''}${I>1?`<p class="pgn">${c.i.map((y,k)=>`<button type="button" class="nxt" data-e="${k}" aria-label="${y[0]}" aria-pressed="${k===e}"></button>`).join('')}</p>`:''}`}

/* ---------- ৫. শহীদী ঈদগাহ ---------- */
let dua=new Set,hall,hit=[],hi=-1;try{dua=new Set(JSON.parse(localStorage.dua50||'[]'))}catch{}
const ROWS=4,NC=Math.ceil(SHAHEED.length/ROWS),tile=n=>q(`#ering [data-s="${n}"]`),turnTo=n=>hall.to(Math.floor((n-1)/ROWS)*360/(NC+2),1);
INIT.eidgah=()=>{hall=pano($('epano'),$('ering'),{N:NC+2,w:134,h:724,fill:.93,drift:.018});let ly='';
 for(let c=0;c<NC;c++){const L=SHAHEED.slice(c*ROWS,c*ROWS+ROWS),y=L.map(s=>s[2].slice(0,4)).find(v=>v!==ly&&v>ly);if(y)ly=L.at(-1)[2].slice(0,4);
  const e=el('div',{className:'co'},`<i>${y?bn(y):''}</i>`+L.map(s=>`<button type="button" data-s="${s[0]}" class="${dua.has(s[0])?'dua':''}" aria-label="শহীদ ${s[1]}"><span class="af"><img alt="" data-u="${photo(s)}" draggable="false"></span><b>${s[1]}</b></button>`).join(''));e.style.cssText='width:134px;height:724px;margin:-362px 0 0 -67px;align-content:start';hall.add(e,c*360/(NC+2))}
 const pl=el('div',{className:'plq'},`<b>${bn(SHAHEED.length)}</b><span>জন শহীদ</span><p>১৯৮২ থেকে ২০১৬</p><p class="sm">ডান দিকে ঘুরলে প্রথম শহীদ</p>`);hall.add(pl,(NC+.5)*360/(NC+2));hall.set((NC+.5)*360/(NC+2)-360);
 $('fy').add(new Option('সব বছর',''));[...new Set(SHAHEED.map(s=>s[2].slice(0,4)))].sort().forEach(y=>$('fy').add(new Option(`${bn(y)} (${bn(inYears(+y,+y).length)} জন)`,y)));
 const c={};SHAHEED.forEach(s=>c[s[4]]=(c[s[4]]||0)+1);$('fd').add(new Option('সব জেলা',''));Object.keys(c).sort((a,b)=>a.localeCompare(b,'bn')).forEach(d=>$('fd').add(new Option(`${d} (${bn(c[d])} জন)`,d)));
 $('fq').oninput=$('fy').onchange=$('fd').onchange=find;$('efind').onsubmit=e=>{e.preventDefault();nextHit()};find()};
function find(){const t=$('fq').value.trim().normalize('NFC'),y=$('fy').value,d=$('fd').value,all=!t&&!y&&!d;hit=SHAHEED.filter(s=>(!t||s[1].normalize('NFC').includes(t))&&(!y||s[2].startsWith(y))&&(!d||s[4]===d)).map(s=>s[0]);const on=new Set(hit);hi=-1;
 qa('#ering button').forEach(b=>{b.classList.toggle('dim',!on.has(+b.dataset.s));b.classList.remove('hot')});
 $('ehits').textContent=all?`১৯৮২ থেকে ২০১৬, মোট ${bn(hit.length)} জন। ছবিতে চাপ দিলে পরিচয় খুলবে।`:hit.length?`${bn(hit.length)} জন পাওয়া গেছে।`:'কাউকে পাওয়া যায়নি। বানান বদলে বা বাছাই তুলে আবার দেখুন।';$('enext').disabled=!hit.length;if(!all&&hit.length)nextHit()}
function nextHit(){if(!hit.length)return;hi=(hi+1)%hit.length;qa('#ering .hot').forEach(b=>b.classList.remove('hot'));tile(hit[hi]).classList.add('hot');turnTo(hit[hi])}
PRE.eidgah=()=>hall.size();ON.eidgah=()=>hall.on();OFF.eidgah=()=>hall.off();
let sno=1;
function openS(n){sno=+n;const s=byNo(sno);$('sdi').src=BLANK;delete $('sdi').dataset.r;$('sdi').src=photo(s,11);$('sdi').alt=`শহীদ ${s[1]}`;$('sdno').textContent=`${bn(s[0])}তম শহীদ`;$('sdn').textContent=`শহীদ ${s[1]}`;
 $('sdl').innerHTML=[['শাহাদাত',date(s)],['সাংগঠনিক মান',s[3]],['নিজ জেলা',s[4]],['শিক্ষাপ্রতিষ্ঠান',s[9]],['শাখা',s[8]]].filter(x=>x[1]).map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('');
 $('sdu').href=`https://shibir.org.bd/shaheeds/${s[7]||s[5]}`;const o=dua.has(sno);$('dua').textContent=o?'দোয়া করেছি':'তাঁর জন্য দোয়া করলাম';$('dua').setAttribute('aria-pressed',o);if(!$('sd').open)$('sd').showModal();if(isLive('eidgah'))turnTo(sno)}
$('dua').onclick=()=>{dua.has(sno)?dua.delete(sno):dua.add(sno);try{localStorage.dua50=JSON.stringify([...dua])}catch{}tile(sno)?.classList.toggle('dua',dua.has(sno));openS(sno)};
const stepS=d=>{const L=hit.includes(sno)?hit:SHAHEED.map(s=>s[0]),i=L.indexOf(sno);openS(L[(i+d+L.length)%L.length])};$('sdp').onclick=()=>stepS(-1);$('sdx').onclick=()=>stepS(1);
$('sd').onkeydown=e=>{if(e.key==='ArrowLeft')stepS(-1);if(e.key==='ArrowRight')stepS(1)};
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s)return openS(s.dataset.s);const y=e.target.closest('[data-ey]');if(y){goto(idx('eidgah'));setTimeout(()=>{$('fq').value='';$('fd').value='';$('fy').value=y.dataset.ey;find()},still?50:900)}});

/* ---------- ৬. আতশকাচ ---------- */
INIT.trial=()=>{const P=$('press'),A=$('la'),L=$('lb'),n=TRIAL.length;let pin=-1,own=0;TRIAL.forEach((t,i)=>{const b=el('button',{type:'button','aria-expanded':'false'},`<small>${t.d}</small><b>${t.c}</b>`);A.append(b);L.append(el('div',{},`<b>${t.k}</b><em>${t.z}</em><p>${t.a}</p>${src(t.s,t.u)}`));b.onclick=()=>{T.own();own=1;fix(i)};b.onfocus=()=>{if(b.matches(':focus-visible')){T.own();fix(i)}}});
 const set=(x,y,r)=>{P.style.setProperty('--x',x+'px');P.style.setProperty('--y',y+'px');P.style.setProperty('--r',r+'px')},cls=o=>[L,$('lens')].forEach(e=>e.classList.toggle('pin',o));
 const fix=i=>{pin=i;qa('button',A).forEach((b,j)=>b.setAttribute('aria-expanded',i===j));cls(true);if(i<0)return set(-300,0,0);const b=A.children[i],t=TRIAL[i];set(b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight/2,phone()?Math.max(b.offsetHeight,b.offsetWidth*.9)/2*1.06:Math.hypot(b.offsetWidth,b.offsetHeight)/2*.86);$('tans').innerHTML=`<b>${t.k}</b>${t.a}<br>${src(t.s,t.u)}`};
 const T=auto('trial',4200,()=>fix((pin+1)%n));
 P.onpointermove=e=>{if(e.pointerType!=='mouse'||phone())return;const r=P.getBoundingClientRect(),x=e.clientX-r.x,y=e.clientY-r.y;if(pin>=0){const b=A.children[pin];if(x>b.offsetLeft-12&&x<b.offsetLeft+b.offsetWidth+12&&y>b.offsetTop-12&&y<b.offsetTop+b.offsetHeight+12)return;pin=-1}T.stop();cls(false);set(x,y,118)};
 P.onpointerleave=()=>{if(pin<0){fix(0);T.go()}};L.onclick=e=>{if(e.target.closest('a'))return;const i=[...L.children].indexOf(e.target.closest('.lb>*'));if(i>=0){T.own();fix(i)}};
 $('tans').innerHTML=`<b>${TRIAL[0].k}</b>${TRIAL[0].a}`;ON.trial=()=>{setTimeout(()=>{if(pin<0)fix(0)},still?0:500);T.go()};OFF.trial=()=>T.stop();SZ.push(()=>{if(pin>=0)fix(pin)})};

/* ---------- ৭. জুলাই: ৩৬ ঘরের ক্যালেন্ডার ---------- */
const bar=y=>[0,1,2,3].map(i=>`M${8+i*50} ${y+36}l22-36h26l-22 36z`).join(''),man=(x,y,s)=>`M${x} ${y}a${15*s} ${15*s} 0 1 1-.1 0zM${x-24*s} ${y+36*s}h${48*s}v${120*s}h${-48*s}zM${x+18*s} ${y+40*s}l${22*s} ${-66*s}h${12*s}l${-18*s} ${84*s}z`;
const ST={1:'<path d="M22 96l116-60v140L22 122zM150 74q26 32 0 66zM44 132l16 66h30l-14-56z"/>',7:`<path d="${bar(70)}${bar(124)}M34 162l-14 62h16l14-62zM170 162l14 62h-16l-14-62z"/>`,14:'<path d="M52 104q-2-16 16-16h6V66q0-13 13-13t13 13v-8q0-13 13-13t13 13v8q0-12 12-12t12 12v10q0-11 11-11t11 11v46q0 34-26 48v66H78v-60q-24-20-26-52zM84 92h60v8H84z" fill-rule="evenodd"/>',15:'<path d="M74 36h54v56h56v54h-56v56H74v-56H18V92h56z"/>',
16:'<path d="M100 22a17 17 0 1 1-.1 0zM84 62h32l74-9 4 13-70 18 3 62-9 88h-15l-3-78-3 78H82l-9-88 3-62L6 66l4-13z"/><path d="M196 34l6 1-10 74-6-1z"/>',18:'<path d="M84 20h32v16H84zM88 42h24q2 18 16 30v138q0 12-12 12H84q-12 0-12-12V72q14-12 16-30zM80 104v44h40v-44z" fill-rule="evenodd"/>',19:'<path d="M100 26a92 92 0 1 0 .1 0zM100 48a70 70 0 1 1-.1 0zM93 66h14v58H93zM93 124h48v12H93z" fill-rule="evenodd"/>',21:'<path d="M94 24h12v180h40v14H54v-14h40zM22 50h156v11H22zM22 61l34 72q-34 24-68 0zM178 61l34 72q-34 24-68 0z" transform="translate(14 0) scale(.9 1)"/>',
26:'<path d="M66 40a50 50 0 1 0 .1 0zM66 60a30 30 0 1 1-.1 0zM146 124a50 50 0 1 0 .1 0zM146 144a30 30 0 1 1-.1 0zM94 128l14-12 12 14-14 12z" fill-rule="evenodd"/>',30:'<circle cx="100" cy="116" r="90"/>',31:'<path d="M14 30h180v104H14zM97 134h14v96H97z"/><text x="104" y="100">বিচার চাই</text>',32:'<path d="M100 24a94 94 0 1 0 .1 0zM100 48a70 70 0 0 1 54 114L56 64a70 70 0 0 1 44-16zM40 80l98 98A70 70 0 0 1 40 80z" fill-rule="evenodd"/>',33:`<path d="${man(40,70,.9)}${man(104,44,1.05)}${man(164,78,.85)}"/>`,34:'<path d="M78 24h48l12 34v152h-11V62l-9-24H86l-9 24v148H66V58zM98 40h9v170h-9zM22 84h32v126h-9V95H31v115h-9zM150 84h32v126h-9V95h-14v115h-9zM8 214h188v14H8z"/>',35:'<path d="M34 226V96q0-68 68-68t68 68v130z"/><text x="102" y="136" style="font-size:66px">ঢাকা</text>'};
INIT.july=()=>{const G=$('cg'),R=$('july'),K=Object.keys(JULY).map(Number);let d0=0,run=0,own=0,done=0;
 for(let d=1;d<=36;d++){const k=JULY[d],e=el(k?'button':'span',k?{type:'button','aria-label':`${bn(d)} জুলাই, ${k.h}`}:{},bn(d));if(d>31)e.classList.add('hw','d'+d);if(k)e.onclick=()=>{own=1;clearTimeout(run);upto(36);show(d)};G.append(e)}
 const c=[...G.children],J=$('jcr');
 // দিন যত এগোয় মিছিল তত এগোয়, আকাশ লাল থেকে ভোরের দিকে যায়
 const sky=d=>{const h=J.clientHeight,s=h/531,p=(d-1)/35,W=J.clientWidth,L=4530*s,far=cl(5950*s-W*.5,L,Math.max(L,7900*s-W));R.style.setProperty('--p',cl((d-14)/22).toFixed(3));R.style.setProperty('--up',((1-cl(d/20))*34).toFixed(1)+'%');R.style.setProperty('--cx',-(L+(far-L)*p).toFixed()+'px');R.classList.toggle('dawn',d>=30)};
 const upto=d=>{d0=d;c.forEach((e,i)=>e.classList.toggle('go',i<d));sky(d)};
 const show=d=>{const j=JULY[d];c.forEach((e,i)=>e.tagName==='BUTTON'&&e.setAttribute('aria-pressed',i===d-1));$('jday').innerHTML=`<div class="dh"><b>${bn(d)}</b><h3>${j.h}</h3>${ST[d]?`<svg viewBox="-4 0 212 240" aria-hidden="true">${ST[d]}</svg>`:''}</div><p class="dt3${j.s?'':' lg'}">${j.t}</p>${j.s?`<p class="sh"><b>ছাত্রশিবির:</b> ${j.s}</p>`:''}`};
 // প্রথমবার চোখে পড়লে দিনগুলো নিজে নিজে এগিয়ে ৩৬-এ পৌঁছায়, তারপর একেকটি দিনের কথা দেখায়
 const step=()=>{if(own)return;if(d0>=36){done=1;confetti(innerWidth*.5,innerHeight*.5,120);return loop()}upto(d0+1);if(JULY[d0])show(d0);run=setTimeout(step,JULY[d0]?430:120)};
 let li=-1;const loop=()=>{clearTimeout(run);run=setTimeout(()=>{if(own||!isLive('july'))return;li=(li+1)%K.length;show(K[li]);loop()},li<0?5200:4600)};
 PRE.july=()=>{if(still){upto(36);show(36)}else if(!d0){upto(1);show(1)}else sky(d0)};
 ON.july=()=>{if(still||own)return;done?loop():run=setTimeout(step,700)};OFF.july=()=>clearTimeout(run);SZ.push(()=>sky(d0||1))};

/* ---------- ৮. ব্যালট বাক্স ---------- */
const won=COUNCIL.reduce((a,c)=>a+c.won,0),seats=COUNCIL.reduce((a,c)=>a+c.of,0);
let vi=0,vd=0;const VA=auto('vote',4400,()=>setV((vi+1)%COUNCIL.length));
INIT.vote=()=>{$('vtx').innerHTML=`পদে জয়, ${bn(seats)} পদের মধ্যে।<br>পাঁচ বিশ্ববিদ্যালয়, শিবির-সমর্থিত প্যানেল।`;OLDWINS.forEach(o=>$('old').append(el('li',{},`<b>${o[0]}</b>${o[1]}<br>${o[2]}`)));
 COUNCIL.forEach((c,k)=>{const lose=new Set;let s=k*7+3;while(lose.size<c.of-c.won)lose.add(Math.floor(rnd(s++,5)*c.of));const b=el('button',{type:'button',className:'vb','aria-label':`${c.k}, ${bn(c.of)} পদে ${bn(c.won)}`},`<span class="lid"></span><span class="gl">${Array.from({length:c.of},(_,i)=>`<i class="${lose.has(i)?'':'w'}" style="--i:${i};--k:${k};--l:${3+(i%4)*24+(rnd(i,k+2)-.5)*7}%;--b:${1+Math.floor(i/4)*12.6+rnd(i,k+4)*3}%;--a:${Math.round((rnd(i,k+6)-.5)*38)}deg"></i>`).join('')}</span><b>${c.k}</b><small>${bn(c.of)} পদে ${bn(c.won)}</small>`);b.style.setProperty('--k',k);b.onclick=()=>{VA.own();setV(k)};$('boxes').append(b)});setV(0)};
function setV(i){const c=COUNCIL[i];vi=i;press(qa('.vb'),i);$('slip').innerHTML=`<h3>${c.n}</h3><p>${c.d}। ${c.p}</p><ul>${c.l.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]?x[2]+' ভোট':''}</span></li>`).join('')}</ul>${src(c.s,c.u)}`}
ON.vote=()=>{VA.go();if(vd)return;vd=1;const B=$('boxes');B.classList.add('go');if(still)return $('vtot').textContent=bn(won);const t0=performance.now(),f=t=>{const p=cl((t-t0)/2100);$('vtot').textContent=bn(Math.round(won*p));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};OFF.vote=()=>VA.stop();

/* ---------- ৯. প্রেক্ষাগৃহ ---------- */
let ctm=0;PRE.conf=()=>{const c=CONF[5];$('cinf').innerHTML=`<b>${c.y}, ${c.t}</b><p>${c.p}</p>`};INIT.conf=()=>{CONF.forEach((c,i)=>{const b=el('button',{type:'button','aria-label':`${c.y}, ${c.t}`},`<b>${c.y}</b>${c.t}`);b.onclick=()=>setC(i);$('tix').append(b)})};
function setC(i){cc=i;const c=CONF[i],h=q('.hall'),T=$('tix'),b=T.children[i];press(qa('#tix button'),i);T.scrollTo({left:b.offsetLeft-T.offsetLeft-(T.clientWidth-b.offsetWidth)/2,behavior:'smooth'});h.classList.remove('open');$('cinf').innerHTML=`<b>${c.y}, ${c.t}</b><p>${c.p}</p>`;clearTimeout(ctm);
 ctm=setTimeout(()=>{$('scr').innerHTML=c.v?`<img src="https://i.ytimg.com/vi/${c.v}/hqdefault.jpg" alt=""><button class="pl" type="button" aria-label="${c.t}, ভিডিও চালান"></button>`:`<div class="none"><b>পর্দাটি আপনার ছবির অপেক্ষায়</b><p>এই সময়ের পোস্টার, ছবি বা ভিডিও থাকলে <a href="#chhad">খাতায় লিখে জানান</a>।</p></div>`;if(c.v)q('.pl',$('scr')).onclick=()=>web?$('scr').innerHTML=frameOf(c.v,c.t):yt(c.v);h.classList.add('open')},still?0:900)}
let cc=5;ON.conf=()=>setC(cc);OFF.conf=()=>{clearTimeout(ctm);$('scr').innerHTML='';q('.hall').classList.remove('open')};

/* ---------- ১০. জানালা ---------- */
const left=d=>{if(!d.m)return null;const y=dhaka().getUTCFullYear(),n=daysTo(y,d.m,d.d);return n>=0?n:daysTo(y+1,d.m,d.d)},near=DAYS.map((d,i)=>[left(d),i]).filter(x=>x[0]!==null).sort((a,b)=>a[0]-b[0])[0][1];let day=0;
const crop=(k,b)=>SCENE[k].replace('viewBox="0 0 1600 900"',`viewBox="${b}"`);
INIT.days=()=>{DAYS.forEach((d,i)=>{const n=left(d),b=el('button',{type:'button',className:'wn','aria-label':`${d.t}, ${d.dt}`},`<span class="fr"><span class="vw">${crop(d.k,'770 110 700 790')}</span><i class="s s1"></i><i class="s s2"></i></span><span class="lb2"><b>${d.dt}</b>${d.t}${i===near?`<span class="nx"><br>${n?`আর ${bn(n)} দিন`:'আজ'}</span>`:''}</span>`);b.onclick=()=>{b.classList.add('op');setTimeout(()=>setD(i,true),still?0:480)};$('wins').append(b)});
 $('box3').onpointermove=e=>{if(still||e.pointerType!=='mouse')return;const r=$('box3').getBoundingClientRect(),x=(e.clientX-r.x)/r.width-.5,y=(e.clientY-r.y)/r.height-.5;qa('#box3 g[data-d]').forEach(g=>g.style.transform=`translate(${-x*110*g.dataset.d}px,${-y*46*g.dataset.d}px)`)};
 $('dd').addEventListener('close',()=>{qa('.wn.op').forEach(w=>{w.classList.remove('op');w.classList.add('seen')});$('box3').innerHTML=''});$('dd').onkeydown=e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s)setD((day+s+9)%9)}};
function setD(i,open){day=i;const d=DAYS[i],n=left(d);$('box3').innerHTML=crop(d.k,'650 60 940 840');$('ditx').innerHTML=`<p class="dd1">${d.dt}</p><h3 id="ddt">${d.t}</h3><div class="fc">${d.n.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>${d.p.map(x=>`<p class="bd">${x}</p>`).join('')}<p class="so">${n===null?'হিজরি তারিখ, তাই প্রতিবছর ইংরেজি তারিখ বদলায়।':n===0?'আজই সেই দিন।':`${i===near?'সামনের দিবস এটিই। ':''}আর ${bn(n)} দিন পর।`}</p><p class="nv"><button type="button" onclick="setD((day+8)%9)">আগের দিবস</button><button type="button" onclick="setD((day+1)%9)">পরের দিবস</button><button type="button" data-x>বন্ধ করুন</button></p>`;qa('.wn')[i].classList.add('seen');if(open&&!$('dd').open)$('dd').showModal()}
ON.days=()=>setTimeout(()=>qa('.wn')[near].classList.add('op'),still?0:900);

/* ---------- ১১. উক্তির পোস্টার ---------- */
INIT.quotes=()=>{const R=$('rail'),N=QUOTES.length;let G=0,dr=null,mv=0;
 const P=QUOTES.map((t,i)=>{const z=t.x.length,f=z>150?1.05:z>80?1.3:1.62,e=el('article',{className:`ps q${i%3}${t.img?'':' nop'}`},`<div class="pi">${t.img?`<div class="im"><img${t.z?' class="zz"':''} src="${t.img}" alt="${t.n}" loading="lazy" referrerpolicy="no-referrer" draggable="false" style="object-position:${t.pos}"></div>`:''}<div class="tx">${t.v?'':'<span class="sr">বক্তব্যের সারকথা</span>'}<blockquote${z>150?' class="lg"':''} style="--qs:${t.img?f:f*1.3}rem">${t.x}</blockquote><p class="by"><b>${t.n}</b>${t.r}<br>${t.o}। ${src(t.s,t.u)}</p></div></div>`);e.d=null;R.append(e);$('qd').append(el('i'));return e});
 $('crd').innerHTML=QUOTES.filter(t=>t.cr).map(t=>`${t.n}: ${t.cr}`).join('। ')+'।';
 const put=()=>{P.forEach((e,i)=>{const d=(((i-G+N/2)%N)+N)%N-N/2,jump=e.d!==null&&Math.abs(d-e.d)>N/2;if(jump||Math.abs(d)>2.6)e.dataset.h=1;else if(e.dataset.h){e.offsetWidth;delete e.dataset.h}e.d=d;e.style.setProperty('--d',d);e.inert=Math.abs(d)>.6});const k=((G%N)+N)%N;qa('#qd i').forEach((x,i)=>x.classList.toggle('on',i===k))};put();
 const A=auto('quotes',4600,()=>{G++;put()}),by=d=>{A.own();G+=d;put()};$('qx').onclick=()=>by(1);$('qp').onclick=()=>by(-1);
 R.onpointerdown=e=>{if(e.button||e.target.closest('a'))return;dr=e.clientX;mv=0;A.stop()};
 addEventListener('pointermove',e=>{if(dr===null)return;mv=e.clientX-dr;if(Math.abs(mv)>6){R.classList.add('dr');R.style.setProperty('--dr',mv+'px')}});
 const end=d=>{if(dr===null)return;dr=null;R.classList.remove('dr');R.style.setProperty('--dr','0px');d?by(d):A.go()};addEventListener('pointerup',()=>end(Math.abs(mv)>38?-Math.sign(mv):0));addEventListener('pointercancel',()=>end(0));
 ON.quotes=()=>A.go();OFF.quotes=()=>A.stop()};

/* ---------- ১২. রেডিও ---------- */
const en=y=>+y.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)),px=y=>Math.round(1000*(y<=2017?(y-1977)/40*.32:.32+(y-2017)/9*.68)),yr=v=>v<=320?Math.round(1977+v/320*40):Math.round(2017+(v-320)/680*9),BAND=[['s','সদস্য সম্মেলন'],['a','প্রতিষ্ঠাবার্ষিকী'],['m','শিবির সংগীত']];
let band='s',song=null;
INIT.songs=()=>{BAND.forEach(([g,t],i)=>{const b=el('button',{type:'button'},t);b.onclick=()=>{setBand(g);const s=SONGS.find(x=>x.g===g&&x.v);tuneTo(s)};$('bands').append(b)});
 SONGS.filter(s=>s.v).forEach(s=>{const b=el('button',{type:'button'},`<b>${s.y||'মূল'}</b><span>${s.t}</span><small>${{s:'সম্মেলন',a:'প্রতিষ্ঠাবার্ষিকী',m:''}[s.g]}</small>`);b.song=s;b.onclick=()=>{setBand(s.g);tuneTo(s)};const l=el('li');l.append(b);$('sched').append(l)});
 $('tune').oninput=()=>{if(band==='m')setBand('s');hear()};$('tune').onchange=()=>{if(song&&song.y)$('tune').value=px(en(song.y));hear()};$('rplay').onclick=()=>{if(!song)return;if(web){$('vid').innerHTML=frameOf(song.v,song.t);if(phone())$('vid').scrollIntoView({behavior:'smooth',block:'center'})}else yt(song.v)};setBand('s');$('tune').value=still?1000:0;still?tuneTo(SONGS.find(s=>s.g==='s')):hear()};
// রেডিও সামনে এলে কাঁটা নিজে ঘুরে প্রথম গানে গিয়ে থামে, আলো জ্বলে
let rd=0;ON.songs=()=>{if(rd||still)return;rd=1;setTimeout(()=>tuneTo(SONGS.find(s=>s.g==='s')),600)};
function setBand(g){band=g;press(qa('#bands button'),BAND.findIndex(b=>b[0]===g));const st=new Set(SONGS.filter(s=>s.g===g&&s.v&&s.y).map(s=>en(s.y)));$('scale').innerHTML=[1977,1995,2010,2018,2019,2020,2021,2022,2023,2024,2025,2026].map(y=>`<span class="${st.has(y)?'st':''}${y===1995||y>2017&&y%2?' od':''}" style="left:${px(y)/10}%">${y<2018?bn(y):'’'+bn(String(y).slice(2))}</span>`).join('')}
let ntm=0;function tuneTo(s){if(!s.y){song=s;return show()}const to=px(en(s.y)),r=$('tune');cancelAnimationFrame(ntm);if(still){r.value=to;return hear()}(function f(){const d=to-r.value;if(Math.abs(d)<9){r.value=to;return hear()}r.value=+r.value+d*.16+Math.sign(d)*4;hear();ntm=requestAnimationFrame(f)})()}
function hear(){const v=+$('tune').value;song=SONGS.filter(s=>s.g===band&&s.v&&s.y).map(s=>[Math.abs(px(en(s.y))-v),s]).filter(x=>x[0]<27).sort((a,b)=>a[0]-b[0])[0]?.[1]||null;show()}
function show(){$('radio').classList.toggle('on',!!song);const y=yr(+$('tune').value);$('rnow').innerHTML=song?`<b>${song.t}</b>${song.h}${song.y?', '+song.y:''}<br>${song.c||'কথা ও সুরের তথ্য এখনো পাওয়া যায়নি।'}`:`<b>${bn(y)}</b>এ বছরের গান এখনো পাওয়া যায়নি। আপনার কাছে ক্যাসেট থাকলে জানান।`;$('rplay').disabled=!song;$('tune').setAttribute('aria-valuetext',song?`${song.y} ${song.t}`:bn(y));qa('#sched button').forEach(b=>b.setAttribute('aria-pressed',b.song===song));if(phone()&&song){const b=qa('#sched button').find(b=>b.song===song),S=$('sched');if(b)S.scrollTo({left:b.parentNode.offsetLeft-S.offsetLeft-S.clientWidth/2+69,behavior:'smooth'})}}
OFF.songs=()=>$('vid').innerHTML='';

/* ---------- ১৩. ছাদ ---------- */
INIT.chhad=()=>{bunting($('chhad'));for(let y=2026;y>1976;y--)$('y').add(new Option(bn(y),y));$('y').value=2026;
 // নকশায় খাতার লেখা কোথাও জমা হয় না; সার্ভার যুক্ত হলে এখানে পাঠাতে হবে
 $('form').onsubmit=e=>{e.preventDefault();const m=$('m'),n=$('n'),bad=!m.value.trim()?[m,'খাতায় এখনো কিছু লেখা হয়নি। অন্তত একটি বাক্য লিখুন।']:!n.value.trim()?[n,'নাম লিখুন, যেন বোঝা যায় লেখাটি কার।']:0;$('err').textContent=bad?bad[1]:'';if(bad)return bad[0].focus();qa('.pg').forEach(p=>p.hidden=true);$('done').hidden=false;$('done').textContent='এটি ওয়েবসাইটের নকশা, তাই লেখাটি কোথাও জমা হয়নি। সাইট চালু হলে আপনার লেখা এই খাতায় থেকে যাবে।';$('done').focus();if(!still)birds(12)};
 $('fly50').onclick=()=>{birds();confetti(innerWidth/2,innerHeight*.6)};
 const cv=$('cv'),g=cv.getContext('2d'),B={x:83,y:265,w:914,h:914},fr=new Image;let ph=null,px=0,py=0,dr;
 const paint=()=>{g.clearRect(0,0,1080,1350);g.fillStyle='#d5e8e4';g.fillRect(B.x,B.y,B.w,B.h);if(ph){const z=Math.max(B.w/ph.width,B.h/ph.height)*$('zoom').value,w=ph.width*z,h=ph.height*z;px=cl(px,-(w-B.w)/2,(w-B.w)/2);py=cl(py,-(h-B.h)/2,(h-B.h)/2);g.save();g.beginPath();g.rect(B.x,B.y,B.w,B.h);g.clip();g.drawImage(ph,B.x+(B.w-w)/2+px,B.y+(B.h-h)/2+py,w,h);g.restore()}else{g.fillStyle='#12603c';g.font='600 64px Noirrit';g.textAlign='center';g.fillText('আপনার ছবি',540,735)}g.drawImage(fr,0,0,1080,1350)};
 fr.onload=()=>document.fonts.load('600 46px Noirrit','আ').then(paint);fr.src=window.FRAME_SRC;
 $('pick').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image;i.onload=()=>{ph=i;px=py=0;$('zoom').value=1;$('zoom').disabled=$('save').disabled=false;cv.classList.add('has');$('fmsg').textContent='ছবি টেনে জায়গামতো বসান।';paint()};i.onerror=()=>$('fmsg').textContent='এই ফাইলটি খোলা যায়নি। JPG বা PNG ছবি বাছুন।';i.src=URL.createObjectURL(f)};
 $('zoom').oninput=paint;cv.onpointerdown=e=>{if(!ph)return;dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!dr)return;const r=1080/cv.clientWidth;px+=(e.clientX-dr[0])*r;py+=(e.clientY-dr[1])*r;dr=[e.clientX,e.clientY];paint()};cv.onpointerup=cv.onpointercancel=()=>dr=null;
 $('save').onclick=()=>cv.toBlob(b=>{el('a',{href:URL.createObjectURL(b),download:'alor-pother-50-bochor.jpg'}).click();$('fmsg').textContent='ছবি নামানো হয়েছে।'},'image/jpeg',.93)};
let bd=0;ON.chhad=()=>{if(still||bd)return;bd=1;setTimeout(()=>birds(phone()?8:14,phone()?20:70,$('chhad')),600)};

/* ---------- শুরু ---------- */
// দূরের কক্ষ ঘুমিয়ে থাকে (sleep), যেন ফোনের মেমোরি না খায়
rooms.forEach(r=>INIT[r.id]?.());mark();
const once=new Set,far=new IntersectionObserver(r=>r.forEach(x=>{const id=x.target.id;x.target.classList.toggle('sleep',!x.isIntersecting);if(x.isIntersecting&&!once.has(id)){once.add(id);PRE[id]?.()}}),{rootMargin:'70% 0px 70% 0px'}),
 near2=new IntersectionObserver(r=>r.forEach(x=>{const t=x.target;if(x.isIntersecting===live.has(t))return;x.isIntersecting?(live.add(t),(once.has(t.id)||(once.add(t.id),PRE[t.id]?.())),ON[t.id]?.()):(live.delete(t),OFF[t.id]?.())}),{rootMargin:'-22% 0px -22% 0px'}),
 thr=new IntersectionObserver(r=>r.forEach(x=>{if(x.isIntersecting)x.target.classList.add('op')}),{rootMargin:'0px 0px -14% 0px'});
rooms.forEach(r=>{far.observe(r);near2.observe(r)});qa('.thr').forEach(t=>thr.observe(t));
let rw=innerWidth,rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{['pothchola','eidgah'].forEach(k=>once.has(k)&&PRE[k]());drawT();if(innerWidth!==rw){rw=innerWidth;SZ.forEach(f=>f())}},120)});
if(idx(location.hash.slice(1))>0)document.fonts.ready.then(()=>$(location.hash.slice(1)).scrollIntoView({block:'start',behavior:'instant'}));
