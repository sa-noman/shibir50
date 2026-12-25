// লেখা বদলাতে data.js দেখুন। এই ফাইলে জাদুঘরের দরজা, কক্ষ আর নড়াচড়া।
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
const INIT={},ON={},OFF={};

/* ---------- শহীদের ছবি ---------- */
const BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const photo=(s,i=6)=>`https://static.shibir.org.bd/uploads/store/shaheed/${s[5]}/image/${s[i]}`,byNo=n=>SHAHEED[n-1];
const date=s=>{const[y,m,d]=s[2].split('-');return`${bn(+d)} ${MONTH[m-1]} ${bn(y)}`};
const face=(s,i)=>`<span class="af"><img src="${photo(s,i)}" alt="" loading="lazy"></span>`;
document.addEventListener('error',e=>{const t=e.target;if(t.tagName!=='IMG'||!/^https/.test(t.src))return;const u=t.src;if(!t.dataset.r){t.dataset.r=1;setTimeout(()=>{if(t.src===u){t.src=BLANK;t.src=u}},2500)}else t.src=BLANK},true);

/* ---------- কক্ষ থেকে কক্ষে ---------- */
const rooms=qa('.room'),DC={dorja:'#a9dcf6',pothchola:'#0f4a31',timeline:'#efcf86',campus:'#e8cd84',eidgah:'#fff',trial:'#cfcfc6',july:'#c0101a',vote:'#cfeaf6',conf:'#6d0c12',days:'#f1e2bd',quotes:'#c48a2a',songs:'#2c7a57',chhad:'#fbe3a8'};
let cur=-1,busy=false,wait=null;const seen=new Set,made=new Set;
const label=i=>i?`${bn(i)}. ${rooms[i].dataset.n}`:rooms[i].dataset.n;
rooms.forEach((r,i)=>{const a=el('a',{href:'#'+r.id},`<span>${label(i)}</span>`);a.setAttribute('aria-label',label(i));$('tiny').append(a);
 const b=el('a',{href:'#'+r.id},`<b>${i?bn(i):''}</b>${r.dataset.n}`);b.style.gridArea='r'+i;const li=el('li');li.append(b);$('fl').append(li)});
function mark(){seen.add(cur);[$('tiny'),$('fl')].forEach(n=>qa('a',n).forEach((a,i)=>{a.classList.toggle('seen',seen.has(i));i===cur?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')}));
 $('doors').hidden=cur===0;const set=(b,n,i)=>{b.style.visibility=i>=0&&i<rooms.length?'visible':'hidden';if(!rooms[i])return;$(n).textContent=rooms[i].dataset.n;b.style.setProperty('--dc',DC[rooms[i].id])};set($('prev'),'prevn',cur-1);set($('next'),'nextn',cur+1);$('where').textContent=cur?label(cur):'';document.title=(cur?rooms[cur].dataset.n+' | ':'')+'৫০ বছরের জাদুঘর'}
function enter(i,dir=0,how='out'){if(i===cur)return;if(busy){wait=i;return}
 const a=rooms[cur],b=rooms[i];b.hidden=false;b.scrollTop=0;if(a)OFF[a.id]?.();cur=i;if(!made.has(i)){made.add(i);INIT[b.id]?.()}ON[b.id]?.();mark();
 const end=()=>{if(a){a.hidden=true;a.classList.remove('out','go')}b.classList.remove('come');busy=false;if(wait!==null){const w=wait;wait=null;enter(w)}};
 if(!a||still){end();if(a)$('ghar').focus({preventScroll:true});return}
 busy=true;const dx=dir>0?'95%':dir<0?'5%':'50%';[a,b].forEach(r=>{r.style.setProperty('--dx',dx);r.style.setProperty('--dy',how==='go'?'60%':'88%')});a.classList.add(how);b.classList.add('come');setTimeout(end,1060);$('ghar').focus({preventScroll:true})}
let gdir=null;
function goto(i,dir){if(!rooms[i])return;gdir=dir;const h='#'+rooms[i].id;location.hash===h?enter(i,dir):location.hash=h}
const byHash=()=>Math.max(0,rooms.findIndex(r=>'#'+r.id===location.hash));
addEventListener('hashchange',()=>{const i=byHash(),d=gdir??Math.sign(i-cur);gdir=null;qa('dialog[open]').forEach(x=>x.close());i===1&&cur===0?enter(i,0,'go'):enter(i,Math.abs(i-cur)===1?d:0)});
$('next').onclick=()=>goto(cur+1,1);$('prev').onclick=()=>goto(cur-1,-1);
qa('[data-plan],#planbtn').forEach(b=>b.onclick=()=>$('plan').showModal());$('fl').onclick=e=>{if(e.target.closest('a'))$('plan').close()};
qa('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()}));
addEventListener('keydown',e=>{if(q('dialog[open]')||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='PageDown'&&cur<12){e.preventDefault();cur?goto(cur+1,1):cut()}if(e.key==='PageUp'&&cur){e.preventDefault();goto(cur-1,-1)}});
addEventListener('pointermove',e=>{if(rooms[cur])rooms[cur].style.setProperty('--mx',e.clientX/innerWidth*100+'%')},{passive:true});
const web=/^http/.test(location.protocol),frameOf=(v,t)=>`<iframe src="https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0" title="${t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,yt=v=>open('https://www.youtube.com/watch?v='+v,'_blank','noopener');

/* ---------- উৎসবের কাগজ, ঝালর ও সারস ---------- */
function confetti(x=innerWidth/2,y=innerHeight*.5,n=170){if(still)return;const c=$('fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;c.classList.add('on');
 const C=['#f7c843','#d8141c','#12603c','#fffaf0'],P=Array.from({length:n},(_,i)=>{const a=-Math.PI/2+(Math.random()-.5)*2.5,v=7+Math.random()*15;return{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6,s:5+Math.random()*8,c:C[i%4],w:.1+Math.random()*.25}});let t=0;
 (function f(){g.clearRect(0,0,c.width,c.height);t++;P.forEach(p=>{p.vy+=.24;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.w;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,Math.cos(p.r*1.7));g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()});t<230?requestAnimationFrame(f):c.classList.remove('on')})()}
function bunting(room){const C=['#d8141c','#f7c843','#12603c','#fffaf0'];let s='';for(let k=0;k<4;k++){const x0=k*400;s+=`<path d="M${x0} 0q200 74 400 0" fill="none" stroke="#7b4a1f" stroke-width="2.5"/>`;for(let i=0;i<9;i++){const t=(i+.5)/9,x=x0+400*t,y=74*2*t*(1-t);s+=`<path d="M${x-18} ${y-1}h36l-18 40z" fill="${C[(i+k)%4]}"/>`}}
 room.insertAdjacentHTML('afterbegin',`<svg class="bunt" viewBox="0 0 1600 84" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${s}</svg>`)}
function birds(n=50,from=0){$('birds').innerHTML=Array.from({length:n},(_,i)=>`<img src="assets/crane.webp" alt="" style="left:${from+rnd(i,1)*(94-from)}%;--x:${Math.round(100+rnd(i,2)*420)}px;--s:${(.6+rnd(i,3)*.9).toFixed(2)};--t:${(3.4+rnd(i,4)*3).toFixed(1)}s;--w:${(rnd(i,5)*2).toFixed(2)}s">`).join('');setTimeout(()=>$('birds').innerHTML='',9500)}

/* ---------- ০. প্রবেশদ্বার ---------- */
INIT.dorja=()=>{const d=daysTo(2027,2,6);$('count').innerHTML=d>0?`৫০ বছর পূর্ণ হতে আর <b>${bn(d)}</b> দিন`:d===0?'আজ ৫০ বছর পূর্ণ হলো':'৬ ফেব্রুয়ারি ২০২৭, ৫০ বছর পূর্ণ হয়েছে';bunting($('dorja'));
 $('rays').innerHTML=Array.from({length:36},(_,i)=>{const a=i*Math.PI/18,r=i%2?560:540,R=i%2?610:660;return`<path d="M${800+Math.cos(a)*r} ${330+Math.sin(a)*r}L${800+Math.cos(a)*R} ${330+Math.sin(a)*R}"/>`}).join('');
 const w=`<path d="M100 800V404H560V800z" fill="url(#wl)" stroke="#12603c" stroke-width="7"/><path d="M84 404V372H560V404z" fill="#12603c"/><path d="M84 372H560" stroke="#f7c843" stroke-width="6"/>${[96,150,204,258,312,366,420,474,528].map(x=>`<path d="M${x-14} 369v-20q0-12 14-22 14 10 14 22v20z" fill="#12603c"/>`).join('')}${[140,246].map(x=>`<path d="M${x} 740V560q0-58 42-84 42 26 42 84V740z" fill="url(#win)" stroke="#f7c843" stroke-width="5"/><path d="M${x+42} 478V740M${x} 610h84" stroke="#f3e3bd" stroke-width="4"/>`).join('')}`;
 let wall='';for(let i=0;i<14;i++)wall+=`<g transform="translate(${100-(i+1)*92} 0)"><path d="M0 800V640H92V800z" fill="url(#wl)"/><path d="M20 800V716q0-34 26-50 26 16 26 50v84z" fill="#cfe3cf"/><path d="M0 640h92" stroke="#12603c" stroke-width="12"/><path d="M32 634v-16q0-10 14-20 14 10 14 20v16z" fill="#12603c"/></g>`;
 $('wings').innerHTML=`<path d="M-3000 800H4600V2000H-3000z" fill="url(#lawn)"/>${wall}<g transform="translate(1600 0) scale(-1 1)">${wall}</g>`+w+`<g transform="translate(1600 0) scale(-1 1)">${w}</g>`;
  $('cut').onclick=$('bow').onclick=cut};
ON.dorja=()=>$('dorja').classList.remove('cut','open');
function cut(){const d=$('dorja');if(d.classList.contains('cut'))return;d.classList.add('cut');const b=$('bow').getBoundingClientRect();confetti(b.x+b.width/2,b.y);if(still)return goto(1,0);setTimeout(()=>d.classList.add('open'),420);setTimeout(()=>goto(1,0),1500)}

/* ---------- গোল দেয়াল (১ ও ৪ নম্বর কক্ষ) ---------- */
function pano(box,ring,{N,w,h,fill,drift=0,move}){const R=w/2/Math.tan(Math.PI/N),items=[];let yaw=0,v=0,tg=null,raf=0,P=900,fov=60,dr=null,idle=!!drift&&!still;
 const add=(e,a,z=0)=>{e.style.transform=`rotateY(${-a}deg) translateZ(${-R+z}px)`;ring.append(e);items.push({e,a,on:null})};
 const draw=()=>{ring.style.transform=`translateZ(${P}px) rotateY(${yaw}deg)`;items.forEach(o=>{const on=Math.abs(((o.a-yaw)%360+540)%360-180)<fov;if(on!==o.on){o.on=on;o.e.style.visibility=on?'visible':'hidden';if(on)qa('img[data-u]',o.e).forEach(m=>{m.src=m.dataset.u;m.removeAttribute('data-u')})}});move?.(yaw)};
 const size=()=>{P=R*fill*box.clientHeight/h;box.style.perspective=P+'px';fov=Math.atan(box.clientWidth/2/P)*57.3+360/N*1.6;draw()};
 const f=()=>{raf=requestAnimationFrame(f);if(dr)return;if(tg!==null){const d=tg-yaw;yaw+=still?d:d*.075;if(Math.abs(d)<.03){yaw=tg;tg=null}}else if(idle)yaw+=drift;else if(Math.abs(v)>.004){yaw+=v;v*=.94}else return;draw()};
 box.onpointerdown=e=>{if(e.button)return;dr={x:e.clientX,y:yaw,m:0};idle=false;tg=null;v=0};
 addEventListener('pointermove',e=>{if(!dr)return;const d=e.clientX-dr.x;if(Math.abs(d)>6)dr.m=1;const n=dr.y-d/P*57.3*1.15;v=cl(n-yaw,-2.4,2.4);yaw=n;draw()});
 const up=()=>{if(dr){box.dataset.m=dr.m?1:'';dr=null;setTimeout(()=>box.dataset.m='')}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 box.addEventListener('click',e=>{if(box.dataset.m){e.stopPropagation();e.preventDefault()}},true);
 box.addEventListener('wheel',e=>{e.preventDefault();idle=false;tg=null;v=cl(v+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*.0045,-2.6,2.6)},{passive:false});
 box.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();idle=false;tg=(tg??yaw)+d*360/N*3}};
 return{add,size,to(a){idle=false;let d=((a-yaw)%360+540)%360-180;tg=yaw+d},set(a){yaw=a;draw()},on(){size();cancelAnimationFrame(raf);f()},off(){cancelAnimationFrame(raf)},N,R}}

/* ---------- ১. পথচলা ---------- */
let mur;const TOT=8800,MOSQ=8390;
INIT.pothchola=()=>{const w=160,h=720,N=TOT/w;let era=-1;
 mur=pano($('pano'),$('pring'),{N,w,h,fill:.86,drift:.035,move:y=>{const p=((y/360*TOT)%TOT+TOT)%TOT;let b=0;ERAS.forEach((e,i)=>{if(Math.abs(e.at-p)<Math.abs(ERAS[b].at-p))b=i});if(p>7300)b=0;if(b!==era)show(era=b)}});
 for(let i=0;i<N;i++){const e=el('div',{className:'sl'});e.style.cssText=`width:${w+3}px;height:${h}px;margin:${-h/2}px 0 0 ${-w/2}px;background-image:url(assets/michhil.webp),url(assets/mosque.webp),linear-gradient(#196d41,#196d41),linear-gradient(#a5daf5,#e3f1ea 40%,#fdeebf 72%,#fbd98a);background-position:${-i*w}px 100%,${MOSQ-214-i*w}px calc(100% - 8px),0 ${i>47||i<2?'100%':'900px'},0 0;background-size:7900px 531px,428px 500px,100% 14px,100% 100%`;mur.add(e,i*360/N)}
 const gate=el('div',{},`<svg viewBox="0 0 520 720" width="520" height="720" aria-hidden="true"><path d="M40 712V330Q40 170 260 84 480 170 480 330V712H400V350Q400 226 260 168 120 226 120 350V712z" fill="#12603c"/><path d="M58 712V334Q58 184 260 104 462 184 462 334V712" fill="none" stroke="#f7c843" stroke-width="7"/><path d="M104 712V346Q104 214 260 150 416 214 416 346V712" fill="none" stroke="#f7c843" stroke-width="4"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${124+i*34} ${[0,1,2,3,4,5,6,7,8].map(k=>[318,276,246,222,204,222,246,276,318][k])[i]-34}h32l-16 40z" fill="${['#d8141c','#f7c843','#fffaf0'][i%3]}"/>`).join('')}<path d="M24 712V640H136V712zM384 712V640H496V712z" fill="#0a3b26"/></svg>`);gate.style.cssText='width:520px;height:720px;margin:-360px 0 0 -260px';mur.add(gate,(7728-w/2)/TOT*360,26);
 STOPS.forEach(s=>{const e=el('div',{className:'cp3'},`<b>${s.t}</b><span>${s.p}</span>`);e.style.marginTop=-h/2+22+'px';mur.add(e,((s.at<0?MOSQ:s.at)-w/2)/TOT*360,16)});
 ERAS.forEach((e,i)=>{const b=el('button',{type:'button'},`${bn(e.from)}–${bn(String(e.to).slice(2))}`);b.onclick=()=>mur.to((e.at-w/2)/TOT*360);$('eras').append(b)});
 function show(i){const e=ERAS[i],c=inYears(e.from,e.to).length;press(qa('#eras button'),i);$('eratx').innerHTML=`<h3>${e.t}</h3><p>${e.p}</p><p class="cn">${c?`<b>${bn(c)}</b>জন শহীদ এই দশকে`:'<b>৩৬</b>দিনের জুলাই এই দশকে'}</p>`}
 mur.set((MOSQ-80)/TOT*360-360)};
ON.pothchola=()=>mur.on();OFF.pothchola=()=>mur.off();

/* ---------- ২. খিলানের করিডর ---------- */
const TL={p:1976.2,t:1977,raf:0,play:0,shown:0};
INIT.timeline=()=>{$('tbars').innerHTML=Array.from({length:50},(_,i)=>{const c=inYears(1977+i,1977+i).length,h=c?5+Math.sqrt(c)*4.4:0;return`<rect x="${i*(500/49)-1.6}" y="${40-h}" width="3.2" height="${h}" fill="#d8141c"/>`}).join('');
 $('trange').oninput=e=>{stopT();TL.t=+e.target.value;runT()};$('tplay').onclick=()=>{if(TL.play)return stopT();if(TL.t>=2026)TL.t=1977;TL.play=1;$('tplay').textContent='থামুন';runT()};
 let acc=0,last=0;const r=$('timeline');r.addEventListener('wheel',e=>{if(e.target.closest('.tc')&&e.target.closest('.tc').scrollHeight>e.target.closest('.tc').clientHeight+4)return;acc+=e.deltaY;const n=performance.now();if(Math.abs(acc)>50&&n-last>150){stepT(Math.sign(acc));acc=0;last=n}},{passive:true});
 let sx=null;r.onpointerdown=e=>sx=e.target.closest('.tbar')?null:e.clientX;r.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)stepT(e.clientX<sx?1:-1);sx=null}};
const stepT=d=>{stopT();TL.t=cl(TL.t+d,1977,2026);runT()},stopT=()=>{TL.play=0;$('tplay').textContent='হাঁটা শুরু করুন'};
addEventListener('keydown',e=>{if(rooms[cur]?.id!=='timeline'||q('dialog[open]')||e.target.id==='trange')return;const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();stepT(d)}});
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
  const fs=H*(sm?.09:.122)*s;g.font=`900 ${fs}px Akhand`;g.textAlign='center';g.fillStyle=mix([216,20,28],[240,190,120],f);g.fillText(bn(y),cx,hy-T*s-fs*.2);g.globalAlpha=1}
 const yy=Math.round(cl(pos,1977,2026)),d=yy-pos;if(yy!==TL.shown)cardT(yy);const o=cl(1.35-Math.abs(d)*3.4),s=sm?1:S(d);[$('tl'),$('tr')].forEach(e=>{e.style.opacity=o;e.style.transform=sm?'none':`translateY(-50%) scale(${s})`;e.style.pointerEvents=o>.6?'auto':'none'})}
function runT(){cancelAnimationFrame(TL.raf);let hold=0;(function f(){const d=TL.t-TL.p;if(still)TL.p=TL.t;else TL.p+=cl(d*.075,-1.4,1.4);if(Math.abs(d)<.004){TL.p=TL.t;if(TL.play){const need=EVENTS[TL.t]?85:25;if(++hold>need){hold=0;if(TL.t>=2026)stopT();else TL.t++}}else{drawT();TL.raf=0;return}}drawT();TL.raf=requestAnimationFrame(f)})()}
ON.timeline=()=>{document.fonts.load('900 60px Akhand','২').then(()=>{if(TL.p<1977&&still)TL.p=1977;runT()})};OFF.timeline=()=>{cancelAnimationFrame(TL.raf);stopT()};

/* ---------- ৩. খালি বেঞ্চ ---------- */
const BENCH=(live)=>`<svg viewBox="0 0 128 92" aria-hidden="true"><path d="M8 12h112v9H8z" fill="#8a5324"/><path d="M14 21v24M114 21v24" stroke="#6b3e17" stroke-width="6"/><path class="dk" d="M2 40h124l2 10H0z" fill="#d89a53"/><path class="bk" d="M4 50h120v23H4z" fill="#c98743"/><path d="M12 73v19M116 73v19" stroke="#7b4a1f" stroke-width="7"/>${live?'':'<path d="M64 38q-13-9-30-4l-3-14q19-5 33 5 14-10 33-5l-3 14q-17-5-30 4z" fill="#fffdf4" stroke="#b9a77c" stroke-width="1.5"/><path d="M64 38V25M39 25q10-2 19 3M40 30q10-2 18 3M70 28q9-5 19-3M70 33q8-5 18-3" stroke="#7f9a8b" stroke-width="1.6" fill="none"/>'}</svg>`;
const EXTRA={4:[['আব্দুল মালেক',0],['আবরার ফাহাদ',1],['চার ছাত্র, বেঁচে ফিরেছেন',2]]};
INIT.campus=()=>{CAMPUS.forEach((c,i)=>{const n=c.i.reduce((a,x)=>a+x[2].length,0),b=el('button',{type:'button','aria-label':c.n},`${c.k}<span>${n?bn(n):''}</span>`);b.onclick=()=>setCampus(i);$('ctabs').append(b)});setCampus(0)};
function setCampus(i){const c=CAMPUS[i],L=EXTRA[i]?EXTRA[i].map(x=>({n:x[0],e:x[1],live:x[1]===2})):c.i.flatMap((x,e)=>x[2].map(s=>({n:byNo(s)[1],s,e})));press(qa('#ctabs button'),i);$('bens').innerHTML='';
 L.forEach((o,j)=>{const b=el('button',{type:'button',className:'ben','aria-label':o.n},BENCH(o.live)+`<b>${o.n}</b>`);b.onclick=()=>chalk(o,j);$('bens').append(b)});
 const chalk=(o,j)=>{const x=c.i[o.e];press(qa('#bens button'),j);$('bb').innerHTML=`<h3>${c.n}</h3><div class="hr"></div><p class="dt2">${x[0]}</p><p class="wt">${x[1]}${x[3]?' '+src(x[4],x[3]):''}</p>${o.s?`<div class="pp">${face(byNo(o.s),10)}<div><b>শহীদ ${o.n}</b><button type="button" data-s="${o.s}">পুরো পরিচয় দেখুন</button></div></div>`:''}`};
 const n=L.filter(x=>x.s).length;$('bb').innerHTML=`<h3>${c.n}</h3><div class="hr"></div><p class="wt" style="font-size:1.3rem">${n?`${bn(c.i.length)}টি ঘটনায় শহীদ ${bn(n)} জন।`:'শিবির সন্দেহে মার খেয়েছেন যাঁরা।'} তারিখে বা সামনের বেঞ্চে চাপ দিলে সেদিনের কথা এখানে লেখা হবে।</p><div class="dts">${c.i.map((x,e)=>`<button type="button" data-e="${e}">${x[0]}</button>`).join('')}</div>`;
 qa('.dts button').forEach(b=>b.onclick=()=>{const j=L.findIndex(o=>o.e===+b.dataset.e);chalk(L[j],j)})}

/* ---------- ৪. শহীদী ঈদগাহ ---------- */
let dua=new Set,hall,hit=[],hi=-1;try{dua=new Set(JSON.parse(localStorage.dua50||'[]'))}catch{}
const ROWS=4,NC=Math.ceil(SHAHEED.length/ROWS),tile=n=>q(`#ering [data-s="${n}"]`),turnTo=n=>hall.to(Math.floor((n-1)/ROWS)*360/(NC+2));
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
ON.eidgah=()=>hall.on();OFF.eidgah=()=>hall.off();
let sno=1;
function openS(n){sno=+n;const s=byNo(sno);$('sdi').src=BLANK;delete $('sdi').dataset.r;$('sdi').src=photo(s,11);$('sdi').alt=`শহীদ ${s[1]}`;$('sdno').textContent=`${bn(s[0])}তম শহীদ`;$('sdn').textContent=`শহীদ ${s[1]}`;
 $('sdl').innerHTML=[['শাহাদাত',date(s)],['সাংগঠনিক মান',s[3]],['নিজ জেলা',s[4]],['শিক্ষাপ্রতিষ্ঠান',s[9]],['শাখা',s[8]]].filter(x=>x[1]).map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('');
 $('sdu').href=`https://shibir.org.bd/shaheeds/${s[7]||s[5]}`;const o=dua.has(sno);$('dua').textContent=o?'দোয়া করেছি':'তাঁর জন্য দোয়া করলাম';$('dua').setAttribute('aria-pressed',o);if(!$('sd').open)$('sd').showModal();if(rooms[cur].id==='eidgah')turnTo(sno)}
$('dua').onclick=()=>{dua.has(sno)?dua.delete(sno):dua.add(sno);try{localStorage.dua50=JSON.stringify([...dua])}catch{}tile(sno)?.classList.toggle('dua',dua.has(sno));openS(sno)};
const stepS=d=>{const L=hit.includes(sno)?hit:SHAHEED.map(s=>s[0]),i=L.indexOf(sno);openS(L[(i+d+L.length)%L.length])};$('sdp').onclick=()=>stepS(-1);$('sdx').onclick=()=>stepS(1);$('sd').onkeydown=e=>{if(e.key==='ArrowLeft')stepS(-1);if(e.key==='ArrowRight')stepS(1)};
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s)return openS(s.dataset.s);const y=e.target.closest('[data-ey]');if(y){goto(4,0);setTimeout(()=>{$('fq').value='';$('fd').value='';$('fy').value=y.dataset.ey;find()},still?50:1100)}});

/* ---------- ৫. আতশকাচ ---------- */
INIT.trial=()=>{const P=$('press'),A=$('la'),L=$('lb');let pin=-1;TRIAL.forEach((t,i)=>{const b=el('button',{type:'button','aria-expanded':'false'},`<small>${t.d}</small><b>${t.c}</b>`);A.append(b);L.append(el('div',{},`<b>${t.k}</b><p>${t.a}</p>${src(t.s,t.u)}`));b.onclick=()=>fix(pin===i?-1:i);b.onfocus=()=>{if(b.matches(':focus-visible'))fix(i)}});
 const set=(x,y,r)=>{P.style.setProperty('--x',x+'px');P.style.setProperty('--y',y+'px');P.style.setProperty('--r',r+'px')},cls=o=>[L,$('lens')].forEach(e=>e.classList.toggle('pin',o));
 const fix=i=>{pin=i;qa('button',A).forEach((b,j)=>b.setAttribute('aria-expanded',i===j));cls(true);if(i<0)return set(-300,0,0);const b=A.children[i];set(b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight/2,Math.hypot(b.offsetWidth,b.offsetHeight)/2*.86)};
 P.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=P.getBoundingClientRect(),x=e.clientX-r.x,y=e.clientY-r.y;if(pin>=0){const b=A.children[pin];if(x>b.offsetLeft-12&&x<b.offsetLeft+b.offsetWidth+12&&y>b.offsetTop-12&&y<b.offsetTop+b.offsetHeight+12)return;fix(-1)}cls(false);set(x,y,118)};
 P.onpointerleave=()=>{if(pin<0){cls(true);set(-300,0,0)}};L.onclick=e=>{if(!e.target.closest('a')&&pin>=0)fix(-1);else if(!e.target.closest('a')){const i=[...L.children].indexOf(e.target.closest('.lb>*'));if(i>=0)fix(i)}};
 ON.trial=()=>fix(-1);setTimeout(()=>{if(pin<0&&rooms[cur].id==='trial'&&!P.matches(':hover'))fix(0)},1700)};

/* ---------- ৬. জুলাইয়ের দেয়াল ---------- */
const bar=y=>[0,1,2,3].map(i=>`M${8+i*50} ${y+36}l22-36h26l-22 36z`).join(''),man=(x,y,s)=>`M${x} ${y}a${15*s} ${15*s} 0 1 1-.1 0zM${x-24*s} ${y+36*s}h${48*s}v${120*s}h${-48*s}zM${x+18*s} ${y+40*s}l${22*s} ${-66*s}h${12*s}l${-18*s} ${84*s}z`;
const ST={1:'<path d="M22 96l116-60v140L22 122zM150 74q26 32 0 66zM44 132l16 66h30l-14-56z"/>',7:`<path d="${bar(70)}${bar(124)}M34 162l-14 62h16l14-62zM170 162l14 62h-16l-14-62z"/>`,14:'<path d="M52 104q-2-16 16-16h6V66q0-13 13-13t13 13v-8q0-13 13-13t13 13v8q0-12 12-12t12 12v10q0-11 11-11t11 11v46q0 34-26 48v66H78v-60q-24-20-26-52zM84 92h60v8H84z" fill-rule="evenodd"/>',15:'<path d="M74 36h54v56h56v54h-56v56H74v-56H18V92h56z"/>',
16:'<path d="M100 22a17 17 0 1 1-.1 0zM84 62h32l74-9 4 13-70 18 3 62-9 88h-15l-3-78-3 78H82l-9-88 3-62L6 66l4-13z"/><path d="M196 34l6 1-10 74-6-1z"/>',18:'<path d="M84 20h32v16H84zM88 42h24q2 18 16 30v138q0 12-12 12H84q-12 0-12-12V72q14-12 16-30zM80 104v44h40v-44z" fill-rule="evenodd"/>',19:'<path d="M100 26a92 92 0 1 0 .1 0zM100 48a70 70 0 1 1-.1 0zM93 66h14v58H93zM93 124h48v12H93z" fill-rule="evenodd"/>',21:'<path d="M94 24h12v180h40v14H54v-14h40zM22 50h156v11H22zM22 61l34 72q-34 24-68 0zM178 61l34 72q-34 24-68 0z" transform="translate(14 0) scale(.9 1)"/>',
26:'<path d="M66 40a50 50 0 1 0 .1 0zM66 60a30 30 0 1 1-.1 0zM146 124a50 50 0 1 0 .1 0zM146 144a30 30 0 1 1-.1 0zM94 128l14-12 12 14-14 12z" fill-rule="evenodd"/>',30:'<circle cx="100" cy="116" r="90"/>',31:'<path d="M14 30h180v104H14zM97 134h14v96H97z"/><text x="104" y="100">বিচার চাই</text>',32:'<path d="M100 24a94 94 0 1 0 .1 0zM100 48a70 70 0 0 1 54 114L56 64a70 70 0 0 1 44-16zM40 80l98 98A70 70 0 0 1 40 80z" fill-rule="evenodd"/>',33:`<path d="${man(40,70,.9)}${man(104,44,1.05)}${man(164,78,.85)}"/>`,34:'<path d="M78 24h48l12 34v152h-11V62l-9-24H86l-9 24v148H66V58zM98 40h9v170h-9zM22 84h32v126h-9V95H31v115h-9zM150 84h32v126h-9V95h-14v115h-9zM8 214h188v14H8z"/>',35:'<path d="M34 226V96q0-68 68-68t68 68v130z"/><text x="102" y="136" style="font-size:66px">ঢাকা</text>'};
INIT.july=()=>{const J=$('jin'),K=Object.keys(JULY).map(Number),W=$('jwall');J.append(el('h2',{},'জুলাই গণঅভ্যুত্থানে ছাত্রশিবির<span>সেবার জুলাই ৩১ দিনে শেষ হয়নি। দেয়াল ধরে হাঁটুন, ৩৬ জুলাই পর্যন্ত।</span>'));
 K.forEach(d=>{const j=JULY[d],b=el('div',{className:'jp'+(d===36?' jend':'')},`<div class="nr"><div class="num">${bn(d)}${[.16,.38,.71].map((x,i)=>`<i style="left:${x*100}%;--h:${50+rnd(d,i+2)*46}px"></i>`).join('')}</div>${ST[d]?`<svg viewBox="-4 0 212 240" aria-hidden="true"${d===30?' style="fill:#c0101a"':''}>${ST[d]}</svg>`:''}</div><h3>${j.h}</h3><p class="pap">${j.t}</p>${j.s?`<p class="pap sh"><b>ছাত্রশিবির:</b> ${j.s}</p>`:''}${d===36?'<i class="fig"></i>':''}`);if(d===36)J.append(el('p',{className:'jnote'},'সংগঠনের ভূমিকার কথাগুলো ছাত্রশিবিরের নিজের বিবরণ থেকে নেওয়া। আন্দোলনের সমন্বয়কদের কেউ কেউ বলেছেন, শিবিরের ভূমিকা ছিল, তবে আন্দোলন কোনো এক সংগঠনের নির্দেশে চলেনি।'));J.append(b);
  const n=el('button',{type:'button','aria-label':bn(d)+' জুলাই'},bn(d));n.onclick=()=>at(K.indexOf(d));$('jd').append(n)});
 const F=q('.fig',J),fig=()=>{const h=$('july').clientHeight*(phone()?.24:.42),k=h/531;F.style.cssText=`height:${h}px;width:${Math.min(1960*k,q('.jend',J).clientWidth-(phone()?0:460))}px;background-size:auto ${h}px;background-position:${-5180*k}px 0`};
 const pp=qa('.jp',J),pos=i=>pp[i].offsetLeft-Math.max(0,(W.clientWidth-pp[i].offsetWidth)/2),at=i=>W.scrollTo({left:pos(cl(i,0,pp.length-1)),behavior:still?'auto':'smooth'});
 const now=()=>{const m=W.scrollLeft+W.clientWidth/2;let b=-1;pp.forEach((p,i)=>{if(p.offsetLeft<m)b=i});qa('#jd button').forEach((x,i)=>i===b?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'));return b};let nw=-1;
 W.onscroll=()=>{const n=now();if(n!==nw){nw=n;const b=$('jd').children[n];if(b)$('jd').scrollTo({left:b.offsetLeft-$('jd').clientWidth/2,behavior:'smooth'})}};
 $('jn').onclick=()=>at(now()+1);$('jp').onclick=()=>now()<=0?W.scrollTo({left:0,behavior:'smooth'}):at(now()-1);W.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();d>0?$('jn').click():$('jp').click()}};
 W.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();W.scrollLeft+=e.deltaY}},{passive:false});
 let x0=null,l0;W.onpointerdown=e=>{if(e.pointerType==='mouse'){x0=e.clientX;l0=W.scrollLeft;W.classList.add('drag')}};addEventListener('pointermove',e=>{if(x0!==null)W.scrollLeft=l0-(e.clientX-x0)});addEventListener('pointerup',()=>{x0=null;W.classList.remove('drag')});
 const io=new IntersectionObserver(r=>r.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');if(x.target.classList.contains('jend')){confetti(innerWidth*.6,innerHeight*.45,130);io.unobserve(x.target)}}}),{root:W,threshold:.35});pp.forEach(p=>io.observe(p));ON.july=()=>{fig();now()}};

/* ---------- ৭. ব্যালট বাক্স ---------- */
const won=COUNCIL.reduce((a,c)=>a+c.won,0),seats=COUNCIL.reduce((a,c)=>a+c.of,0);
INIT.vote=()=>{$('vtx').innerHTML=`পদে জয়, ${bn(seats)} পদের মধ্যে।<br>পাঁচ বিশ্ববিদ্যালয়, শিবির-সমর্থিত প্যানেল।`;OLDWINS.forEach(o=>$('old').append(el('li',{},`<b>${o[0]}</b>${o[1]}<br>${o[2]}`)));
 COUNCIL.forEach((c,k)=>{const lose=new Set;let s=k*7+3;while(lose.size<c.of-c.won)lose.add(Math.floor(rnd(s++,5)*c.of));const b=el('button',{type:'button',className:'vb','aria-label':`${c.k}, ${bn(c.of)} পদে ${bn(c.won)}`},`<span class="lid"></span><span class="gl">${Array.from({length:c.of},(_,i)=>`<i class="${lose.has(i)?'':'w'}" style="--i:${i};--k:${k};--l:${3+(i%4)*24+(rnd(i,k+2)-.5)*7}%;--b:${1+Math.floor(i/4)*12.6+rnd(i,k+4)*3}%;--a:${Math.round((rnd(i,k+6)-.5)*38)}deg"></i>`).join('')}</span><b>${c.k}</b><small>${bn(c.of)} পদে ${bn(c.won)}</small>`);b.style.setProperty('--k',k);b.onclick=()=>setV(k);$('boxes').append(b)});setV(0)};
function setV(i){const c=COUNCIL[i];press(qa('.vb'),i);$('slip').innerHTML=`<h3>${c.n}</h3><p>${c.d}। ${c.p}</p><ul>${c.l.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]?x[2]+' ভোট':''}</span></li>`).join('')}</ul>${src(c.s,c.u)}`}
ON.vote=()=>{const B=$('boxes');B.classList.remove('go');if(still){B.classList.add('go');$('vtot').textContent=bn(won);return}setTimeout(()=>{B.classList.add('go');const t0=performance.now(),f=t=>{const p=cl((t-t0)/2100);$('vtot').textContent=bn(Math.round(won*p));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},900)};

/* ---------- ৮. প্রেক্ষাগৃহ ---------- */
let ctm=0;INIT.conf=()=>{CONF.forEach((c,i)=>{const b=el('button',{type:'button','aria-label':`${c.y}, ${c.t}`},`<b>${c.y}</b>${c.t}`);b.onclick=()=>setC(i);$('tix').append(b)})};
function setC(i){const c=CONF[i],h=q('.hall'),T=$('tix'),b=T.children[i];press(qa('#tix button'),i);T.scrollTo({left:b.offsetLeft-T.offsetLeft-(T.clientWidth-b.offsetWidth)/2,behavior:'smooth'});h.classList.remove('open');$('cinf').innerHTML=`<b>${c.y}, ${c.t}</b><p>${c.p}</p>`;clearTimeout(ctm);
 ctm=setTimeout(()=>{$('scr').innerHTML=c.v?`<img src="https://i.ytimg.com/vi/${c.v}/hqdefault.jpg" alt=""><button class="pl" type="button" aria-label="${c.t}, ভিডিও চালান"></button>`:`<div class="none"><b>পর্দাটি আপনার ছবির অপেক্ষায়</b><p>এই সময়ের পোস্টার, ছবি বা ভিডিও থাকলে <a href="#chhad">খাতায় লিখে জানান</a>।</p></div>`;if(c.v)q('.pl',$('scr')).onclick=()=>web?$('scr').innerHTML=frameOf(c.v,c.t):yt(c.v);h.classList.add('open')},still?0:900)}
ON.conf=()=>setC(5);OFF.conf=()=>$('scr').innerHTML='';

/* ---------- ৯. জানালা ---------- */
const left=d=>{if(!d.m)return null;const y=dhaka().getUTCFullYear(),n=daysTo(y,d.m,d.d);return n>=0?n:daysTo(y+1,d.m,d.d)},near=DAYS.map((d,i)=>[left(d),i]).filter(x=>x[0]!==null).sort((a,b)=>a[0]-b[0])[0][1];let day=0;
const crop=(k,b)=>SCENE[k].replace('viewBox="0 0 1600 900"',`viewBox="${b}"`);
INIT.days=()=>{DAYS.forEach((d,i)=>{const n=left(d),b=el('button',{type:'button',className:'wn','aria-label':`${d.t}, ${d.dt}`},`<span class="fr"><span class="vw">${crop(d.k,'770 110 700 790')}</span><i class="s s1"></i><i class="s s2"></i></span><span class="lb2"><b>${d.dt}</b>${d.t}${i===near?`<span class="nx"><br>${n?`আর ${bn(n)} দিন`:'আজ'}</span>`:''}</span>`);b.onclick=()=>{b.classList.add('op');setTimeout(()=>setD(i,true),still?0:480)};$('wins').append(b)});
 $('box3').onpointermove=e=>{if(still||e.pointerType!=='mouse')return;const r=$('box3').getBoundingClientRect(),x=(e.clientX-r.x)/r.width-.5,y=(e.clientY-r.y)/r.height-.5;qa('#box3 g[data-d]').forEach(g=>g.style.transform=`translate(${-x*110*g.dataset.d}px,${-y*46*g.dataset.d}px)`)};
 $('dd').addEventListener('close',()=>{qa('.wn.op').forEach(w=>{w.classList.remove('op');w.classList.add('seen')});$('box3').innerHTML=''});$('dd').onkeydown=e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s)setD((day+s+9)%9)}};
function setD(i,open){day=i;const d=DAYS[i],n=left(d);$('box3').innerHTML=crop(d.k,'650 60 940 840');$('ditx').innerHTML=`<p class="dd1">${d.dt}</p><h3 id="ddt">${d.t}</h3><div class="fc">${d.n.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>${d.p.map(x=>`<p class="bd">${x}</p>`).join('')}<p class="so">${n===null?'হিজরি তারিখ, তাই প্রতিবছর ইংরেজি তারিখ বদলায়।':n===0?'আজই সেই দিন।':`${i===near?'সামনের দিবস এটিই। ':''}আর ${bn(n)} দিন পর।`}</p><p class="nv"><button type="button" onclick="setD((day+8)%9)">আগের দিবস</button><button type="button" onclick="setD((day+1)%9)">পরের দিবস</button><button type="button" data-x>বন্ধ করুন</button></p>`;qa('.wn')[i].classList.add('seen');if(open&&rooms[cur].id==='days')$('dd').showModal()}
ON.days=()=>setTimeout(()=>qa('.wn')[near].classList.add('op'),still?0:1300);

/* ---------- ১০. আলো-ছায়া ---------- */
let qraf=0,qm=0;INIT.quotes=()=>{QUOTES.forEach((t,i)=>{const b=el('button',{type:'button'},t.n);b.onclick=()=>setQ(i);$('plates').append(b)});setQ(0);$('quotes').onpointermove=e=>{qm=performance.now();lamp(e.clientX,e.clientY)}};
function setQ(i){const t=QUOTES[i];press(qa('#plates button'),i);$('rel').innerHTML=`<span>${t.x}</span>`;$('qby').innerHTML=`<b>${t.n}</b>, ${t.r}। ${t.o}। ${src(t.s,t.u)}`}
function lamp(x,y){const R=$('quotes'),r=$('rel').getBoundingClientRect(),dx=r.x+r.width/2-x,dy=r.y+r.height/2-y,m=Math.max(1,Math.hypot(dx,dy)),l=cl(m/420,.35,1.5),ux=dx/m*l,uy=dy/m*l;R.style.setProperty('--qx',x/innerWidth*100+'%');R.style.setProperty('--qy',y/innerHeight*100+'%');
 let s='0 0 2px #5a3a06';for(let k=1;k<=12;k++)s+=`,${(ux*k*1.7).toFixed(1)}px ${(uy*k*1.7).toFixed(1)}px ${(k*.45).toFixed(1)}px rgba(58,34,2,${(.5-k*.034).toFixed(2)})`;R.style.setProperty('--sd',s)}
ON.quotes=()=>{cancelAnimationFrame(qraf);if(still)return lamp(innerWidth*.2,innerHeight*.15);(function f(t=0){qraf=requestAnimationFrame(f);if(performance.now()-qm>2500)lamp(innerWidth*(.5+.42*Math.cos(t/2600)),innerHeight*(.34+.24*Math.sin(t/1900)))})()};OFF.quotes=()=>cancelAnimationFrame(qraf);

/* ---------- ১১. রেডিও ---------- */
const en=y=>+y.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)),px=y=>Math.round(1000*(y<=2017?(y-1977)/40*.32:.32+(y-2017)/9*.68)),yr=v=>v<=320?Math.round(1977+v/320*40):Math.round(2017+(v-320)/680*9),BAND=[['s','সদস্য সম্মেলন'],['a','প্রতিষ্ঠাবার্ষিকী'],['m','শিবির সংগীত']];
let band='s',song=null;
INIT.songs=()=>{BAND.forEach(([g,t],i)=>{const b=el('button',{type:'button'},t);b.onclick=()=>{setBand(g);const s=SONGS.find(x=>x.g===g&&x.v);tuneTo(s)};$('bands').append(b)});
 SONGS.filter(s=>s.v).forEach(s=>{const b=el('button',{type:'button'},`<b>${s.y||'মূল'}</b><span>${s.t}</span><small>${{s:'সম্মেলন',a:'প্রতিষ্ঠাবার্ষিকী',m:''}[s.g]}</small>`);b.song=s;b.onclick=()=>{setBand(s.g);tuneTo(s)};const l=el('li');l.append(b);$('sched').append(l)});
 $('tune').oninput=()=>{if(band==='m')setBand('s');hear()};$('tune').onchange=()=>{if(song&&song.y)$('tune').value=px(en(song.y));hear()};$('rplay').onclick=()=>{if(!song)return;if(web){$('vid').innerHTML=frameOf(song.v,song.t);if(phone())$('vid').scrollIntoView({behavior:'smooth',block:'center'})}else yt(song.v)};setBand('s');tuneTo(SONGS.find(s=>s.g==='s'))};
function setBand(g){band=g;press(qa('#bands button'),BAND.findIndex(b=>b[0]===g));const st=new Set(SONGS.filter(s=>s.g===g&&s.v&&s.y).map(s=>en(s.y)));$('scale').innerHTML=[1977,1995,2010,2018,2019,2020,2021,2022,2023,2024,2025,2026].map(y=>`<span class="${st.has(y)?'st':''}${y===1995||y>2017&&y%2?' od':''}" style="left:${px(y)/10}%">${y<2018?bn(y):'’'+bn(String(y).slice(2))}</span>`).join('')}
let ntm=0;function tuneTo(s){if(!s.y){song=s;return show()}const to=px(en(s.y)),r=$('tune');cancelAnimationFrame(ntm);if(still){r.value=to;return hear()}(function f(){const d=to-r.value;if(Math.abs(d)<9){r.value=to;return hear()}r.value=+r.value+d*.16+Math.sign(d)*4;hear();ntm=requestAnimationFrame(f)})()}
function hear(){const v=+$('tune').value;song=SONGS.filter(s=>s.g===band&&s.v&&s.y).map(s=>[Math.abs(px(en(s.y))-v),s]).filter(x=>x[0]<27).sort((a,b)=>a[0]-b[0])[0]?.[1]||null;show()}
function show(){$('radio').classList.toggle('on',!!song);const y=yr(+$('tune').value);$('rnow').innerHTML=song?`<b>${song.t}</b>${song.h}${song.y?', '+song.y:''}<br>${song.c||'কথা ও সুরের তথ্য এখনো পাওয়া যায়নি।'}`:`<b>${bn(y)}</b>এ বছরের গান এখনো পাওয়া যায়নি। আপনার কাছে ক্যাসেট থাকলে জানান।`;$('rplay').disabled=!song;$('tune').setAttribute('aria-valuetext',song?`${song.y} ${song.t}`:bn(y));qa('#sched button').forEach(b=>b.setAttribute('aria-pressed',b.song===song))}
OFF.songs=()=>$('vid').innerHTML='';

/* ---------- ১২. ছাদ ---------- */
INIT.chhad=()=>{bunting($('chhad'));for(let y=2026;y>1976;y--)$('y').add(new Option(bn(y),y));$('y').value=TL.shown||2026;
 // নকশায় খাতার লেখা কোথাও জমা হয় না; সার্ভার যুক্ত হলে এখানে পাঠাতে হবে
 $('form').onsubmit=e=>{e.preventDefault();const m=$('m'),n=$('n'),bad=!m.value.trim()?[m,'খাতায় এখনো কিছু লেখা হয়নি। অন্তত একটি বাক্য লিখুন।']:!n.value.trim()?[n,'নাম লিখুন, যেন বোঝা যায় লেখাটি কার।']:0;$('err').textContent=bad?bad[1]:'';if(bad)return bad[0].focus();qa('.pg').forEach(p=>p.hidden=true);$('done').hidden=false;$('done').textContent='এটি ওয়েবসাইটের নকশা, তাই লেখাটি কোথাও জমা হয়নি। সাইট চালু হলে আপনার লেখা এই খাতায় থেকে যাবে।';$('done').focus();if(!still)birds(12)};
 $('fly50').onclick=()=>{birds();confetti(innerWidth/2,innerHeight*.6)};
 const cv=$('cv'),g=cv.getContext('2d'),B={x:83,y:265,w:914,h:914},fr=new Image;let ph=null,px=0,py=0,dr;
 const paint=()=>{g.clearRect(0,0,1080,1350);g.fillStyle='#d5e8e4';g.fillRect(B.x,B.y,B.w,B.h);if(ph){const z=Math.max(B.w/ph.width,B.h/ph.height)*$('zoom').value,w=ph.width*z,h=ph.height*z;px=cl(px,-(w-B.w)/2,(w-B.w)/2);py=cl(py,-(h-B.h)/2,(h-B.h)/2);g.save();g.beginPath();g.rect(B.x,B.y,B.w,B.h);g.clip();g.drawImage(ph,B.x+(B.w-w)/2+px,B.y+(B.h-h)/2+py,w,h);g.restore()}else{g.fillStyle='#12603c';g.font='600 64px Noirrit';g.textAlign='center';g.fillText('আপনার ছবি',540,735)}g.drawImage(fr,0,0,1080,1350)};
 fr.onload=()=>document.fonts.load('600 46px Noirrit','আ').then(paint);fr.src=window.FRAME_SRC;
 $('pick').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image;i.onload=()=>{ph=i;px=py=0;$('zoom').value=1;$('zoom').disabled=$('save').disabled=false;cv.classList.add('has');$('fmsg').textContent='ছবি টেনে জায়গামতো বসান।';paint()};i.onerror=()=>$('fmsg').textContent='এই ফাইলটি খোলা যায়নি। JPG বা PNG ছবি বাছুন।';i.src=URL.createObjectURL(f)};
 $('zoom').oninput=paint;cv.onpointerdown=e=>{if(!ph)return;dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!dr)return;const r=1080/cv.clientWidth;px+=(e.clientX-dr[0])*r;py+=(e.clientY-dr[1])*r;dr=[e.clientX,e.clientY];paint()};cv.onpointerup=cv.onpointercancel=()=>dr=null;
 $('save').onclick=()=>cv.toBlob(b=>{el('a',{href:URL.createObjectURL(b),download:'alor-pother-50-bochor.jpg'}).click();$('fmsg').textContent='ছবি নামানো হয়েছে।'},'image/jpeg',.93)};
ON.chhad=()=>{if(!still&&!phone())setTimeout(()=>birds(14,86),900)};

/* ---------- শুরু ---------- */
addEventListener('resize',()=>{const id=rooms[cur]?.id;if(['pothchola','eidgah','july'].includes(id))ON[id]();if(id==='timeline')drawT()});
rooms[0].hidden=true;enter(byHash());
