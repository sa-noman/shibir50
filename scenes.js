// নয়টি দিবসের আঁকা দৃশ্য। data-d = মাউস নড়লে স্তরটি কতটা সরবে
const SCENE=(()=>{
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rnd=(i,s=1)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)};
const L=(d,s)=>`<g data-d="${d}">${s}</g>`;
const G=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;
const svg=(id,sky,body)=>`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs>${G('s-'+id,...sky)}</defs><rect width="1600" height="900" fill="url(#s-${id})"/>${body}</svg>`;
const crane=(x,y,w,c='')=>`<image class="${c}" href="assets/crane.webp" x="${x}" y="${y}" width="${w}" height="${w*.57}"/>`;
const stars=(n,h=420)=>R(n,i=>`<circle class="tw" style="animation-delay:${-rnd(i,4)*4}s" cx="${rnd(i)*1600}" cy="${rnd(i,2)*h}" r="${.8+rnd(i,3)*1.8}" fill="#fff6d8"/>`);
const tree=(x,y,h,c)=>`<path d="M${x-h*.02} ${y}v${-h*.55}h${h*.04}v${h*.55}z" fill="#3a2a17"/><g fill="${c}"><ellipse cx="${x}" cy="${y-h*.72}" rx="${h*.3}" ry="${h*.26}"/><ellipse cx="${x-h*.2}" cy="${y-h*.56}" rx="${h*.2}" ry="${h*.16}"/><ellipse cx="${x+h*.22}" cy="${y-h*.58}" rx="${h*.2}" ry="${h*.17}"/></g>`;
const palm=(x,y,h,l=0)=>`<path d="M${x} ${y}q${l+h*.06} ${-h*.5} ${l} ${-h}" stroke="#04140f" stroke-width="${h*.05}" fill="none"/><g fill="none" stroke="#04140f" stroke-width="${h*.035}" stroke-linecap="round">${[[-.42,.06],[-.36,-.14],[-.16,-.24],[.16,-.24],[.36,-.14],[.42,.06]].map(([a,b])=>`<path d="M${x+l} ${y-h}q${h*a*.6} ${h*b*1.5-h*.06} ${h*a} ${h*(b+.12)}"/>`).join('')}</g>`;
return{
fnd:svg('fnd',['#8fd0ee','#fbeecb','#f9d98c'],
 L(.2,`<g stroke="#f7c843" stroke-width="9" stroke-linecap="round" class="spin" style="transform-origin:1080px 520px">${R(28,i=>{const a=i*Math.PI/14,r=i%2?318:340,q=i%2?352:400;return`<path d="M${1080+Math.cos(a)*r} ${520+Math.sin(a)*r}L${1080+Math.cos(a)*q} ${520+Math.sin(a)*q}"/>`})}</g><circle cx="1080" cy="520" r="290" fill="#fbdf9b"/><circle cx="1080" cy="520" r="225" fill="#fdf0cf"/>`)+
 L(.5,`<image href="assets/mosque.webp" x="860" y="330" width="440" height="514"/>`)+
 L(.9,R(6,i=>crane(770+i*122,400-i*42+(i%2)*26,92,'bob')))+
 L(1.1,`<path d="M0 820q400-70 800-14t800-26v120H0z" fill="#2f9a58"/><path d="M0 852q460-46 900-6t700-22v76H0z" fill="#12603c"/>`)),
shd:svg('shd',['#7c1015','#c9342b','#f0a35a'],
 L(.15,`<circle cx="1120" cy="560" r="170" fill="#fbd08a" opacity=".85"/>`)+
 L(.35,`<path d="M0 690h1600v210H0z" fill="#5b1613"/><path d="M1080 690h80l420 210H640z" fill="#e8c08a"/><path d="M1116 690h8l24 210h-60z" fill="#c9966055"/>`)+
 L(.7,R(6,i=>{const h=560-i*78,y=900-i*38;return tree(1010-(5-i)*92+0,y,h,'#2b0c0b')+tree(1235+(5-i)*88,y,h,'#2b0c0b')}))+
 L(1,`<g fill="#d8141c">${R(46,i=>`<path class="petal" style="animation-delay:${-rnd(i)*9}s;animation-duration:${7+rnd(i,3)*6}s" d="M${420+rnd(i,2)*1180} -30q14-10 26 0q-10 12-26 0"/>`)}</g>`)+
 L(1.2,[0,1,2,3].map(i=>crane(900+i*118,470-i*52,112,'bob')).join(''))),
blk:svg('blk',['#9fd4e8','#d9edec','#f5e6bd'],
 L(.15,`<path d="M300 620L620 250l120 130 210-250 190 260 130-110 330 340z" fill="#8fb7b4"/><path d="M620 250l120 130-52 26-60-52-70 46zM950 130l190 260-90-34-70 44-52-70-90 66z" fill="#fff"/>`)+
 L(.4,`<path d="M0 700L260 470l220 160 280-240 260 230 240-160 340 250v190H0z" fill="#3e7f63"/>`)+
 L(.75,`<path d="M0 790q300-150 620-60t560-40 420-20v230H0z" fill="#1c6a43"/><path class="flow" d="M1010 700q-120 60 20 96t-60 104h150q150-60 10-110t-50-90z" fill="#cdeaf2"/>`)+
 L(1.05,`<path d="M0 860q500-60 900-20t700-10v70H0z" fill="#0a3b26"/><path d="M1290 832V500" stroke="#3a2a17" stroke-width="10"/><path class="wave" d="M1295 505q70-34 130 0t130 0v100q-66 34-130 0t-130 0z" fill="#12603c"/>${tree(420,868,190,'#0f4a30')}${tree(560,872,130,'#0f4a30')}`)),
qur:svg('qur',['#04211a','#0d4a34','#12603c'],
 L(.15,`<g fill="none" stroke="#f7c843" opacity=".16" stroke-width="2">${R(60,i=>{const x=90+(i%12)*140,y=70+Math.floor(i/12)*140;return`<path d="M${x-48} ${y-48}h96v96h-96zM${x} ${y-68}l68 68-68 68-68-68z"/>`})}</g>`)+
 L(.35,`<g fill="#f7c843" opacity=".28" class="spin slow" style="transform-origin:1120px 600px">${R(18,i=>`<path d="M1120 600L${1120+Math.cos(i*.349)*1100} ${600+Math.sin(i*.349)*1100}L${1120+Math.cos(i*.349+.13)*1100} ${600+Math.sin(i*.349+.13)*1100}z"/>`)}</g><circle cx="1120" cy="600" r="230" fill="#fdf0cf" opacity=".22"/>`)+
 L(.7,`<path d="M900 840l240-190 40 30-220 190zM1340 840l-240-190-40 30 220 190z" fill="#7b4a1f"/><path d="M1120 640q-130-86-300-34v-40q170-52 300 34 130-86 300-34v40q-170-52-300 34z" fill="#f7c843"/><path d="M1120 612q-130-90-290-40V400q160-46 290 44z" fill="#fffaf0"/><path d="M1120 612q130-90 290-40V400q-160-46-290 44z" fill="#fff3d6"/><g stroke="#12603c" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round">${R(5,i=>`<path d="M862 ${440+i*28}q120-22 226 38M1378 ${440+i*28}q-120-22-226 38"/>`)}</g>`)+
 L(1,`<g fill="#fde9a8">${R(34,i=>`<circle class="rise" style="animation-delay:${-rnd(i)*8}s;animation-duration:${6+rnd(i,2)*6}s" cx="${860+rnd(i,3)*520}" cy="560" r="${2+rnd(i,4)*4}"/>`)}</g>`)),
pls:svg('pls',['#5b6f74','#a9b59f','#e8cf93'],
 L(.15,`<path d="M0 300q200-90 420-20t460-30 380 20 340-20V0H0z" fill="#48595e" opacity=".7"/>`)+
 L(.3,`<path d="M0 640h1600v90H0z" fill="#7d9aa0"/><path d="M0 660q400 20 800 0t800 6" stroke="#c9d8d6" stroke-width="5" fill="none"/>`)+
 L(.65,`<path d="M0 730q600-50 1600-10v180H0z" fill="#2f5a38"/>${R(9,i=>tree(640+i*122,760+(i%3)*22,250+(i%3)*46,i%2?'#1d4a2d':'#25573a'))}`)+
 L(1,`<path d="M0 850q700-50 1600-10v60H0z" fill="#12301f"/><g transform="translate(1080 770)"><path d="M-10 6L240-52l8 40L10 60z" fill="#1b1d1a"/><circle cx="38" cy="66" r="52" fill="none" stroke="#1b1d1a" stroke-width="13"/><path d="M38 14v104M-14 66h104M1 29l74 74M75 29L1 103" stroke="#1b1d1a" stroke-width="7"/><path d="M20 70l-150 48" stroke="#1b1d1a" stroke-width="15"/></g>`)+
 L(1.2,`<g stroke="#dfe8e4" stroke-width="2" opacity=".55">${R(70,i=>`<path class="rain" style="animation-delay:${-rnd(i)*1.4}s" d="M${rnd(i,2)*1700} -60l-14 52"/>`)}</g>`)),
edu:svg('edu',['#aedff7','#eaf3e4','#fbdf9b'],
 L(.2,`<circle cx="1120" cy="420" r="260" fill="#fdf0cf"/>`)+
 L(.5,`<g transform="translate(860 640)">${[['#d8141c',0,520],['#12603c',30,470],['#f7c843',10,500]].map(([c,x,w],i)=>`<path d="M${x} ${150-i*62}h${w}q-16 28 0 56h-${w}q-26-28 0-56z" fill="${c}"/><path d="M${x+14} ${160-i*62}h${w-22}v36H${x+14}q-12-18 0-36z" fill="#fffaf0"/>`).join('')}</g>`)+
 L(.75,`<path d="M1120 670q-120-70-270-24V480q150-44 270 26z" fill="#fffaf0"/><path d="M1120 670q120-70 270-24V480q-150-44-270 26z" fill="#fff3d6"/><g stroke="#12603c" stroke-width="5" opacity=".45" fill="none" stroke-linecap="round">${R(4,i=>`<path d="M884 ${522+i*28}q110-18 204 34M1356 ${522+i*28}q-110-18-204 34"/>`)}</g>`)+
 L(1.1,R(9,i=>crane(1040+Math.cos(i*.9)*(60+i*36),430-i*36,62+i*9,'bob')))+
 L(1.2,`<path d="M0 850q700-40 1600-8v58H0z" fill="#12603c"/>`)),
bdr:svg('bdr',['#030d18','#0c2f3a','#c99a55'],
 L(.08,stars(130))+
 L(.2,`<path d="M1200 130a92 92 0 1 0 74 146 74 74 0 1 1-74-146z" fill="#fde9a8"/>`)+
 L(.45,`<path d="M0 660q300-110 640-20t560-70 400 30v300H0z" fill="#8a6433"/>`)+
 L(.75,`<path d="M0 760q420-110 820-10t780-60v210H0z" fill="#5e4220"/>${palm(980,770,250,26)}${palm(1060,780,190,-20)}${palm(1330,764,230,-34)}`)+
 L(1.1,`<path d="M0 850q560-90 1000-10t600-40v100H0z" fill="#2a1c0c"/><g transform="translate(1160 796)"><path d="M-70 0h140v52h-140z" fill="#7a5a30"/><path d="M-70 18h140M-30 0v18M16 0v18M-46 18v34M0 18v34M44 18v34" stroke="#3c2a14" stroke-width="4"/><path d="M-56 0v-70M56 0v-70M-66-70h132" stroke="#3c2a14" stroke-width="8"/></g>`)),
plt:svg('plt',['#2b0d10','#7a1a1c','#d9884b'],
 L(.2,`<path d="M0 620V470h90v-60h110v90h80V380h120v110h70v-70h130v90h90v110zM1250 620V430h100v-60h90v110h160v140z" fill="#4a1215"/>`)+
 L(.5,`<path d="M800 700V330h420v370z" fill="#efe3c8"/><path d="M800 330h420v34H800zM800 660h420v40H800z" fill="#d8c79d"/><g fill="#7a1a1c">${R(7,i=>`<path d="M${826+i*56} 656V480q0-34 16-48 16 14 16 48v176z"/>`)}</g><path d="M960 330v-46h100v46z" fill="#d8c79d"/>`)+
 L(.8,`<path d="M0 700h1600v200H0z" fill="#2a1012"/><g stroke="#e8c08a" stroke-width="8" opacity=".7">${R(9,i=>`<path d="M${i*200-40} 800h110"/>`)}</g>${[1330].map(x=>`<path d="M${x} 740V420q0-40 46-40h30" stroke="#120506" stroke-width="10" fill="none"/>`).join('')}`)+
 L(1.1,`<g fill="#120506">${[[760,850,-12],[900,822,24],[1010,868,-30],[1130,836,8],[1270,862,40],[1390,828,-18],[1060,790,14]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-24" y="-9" width="48" height="18" rx="9"/><path d="M8-8L-2 0l10 8" stroke="#d9884b" stroke-width="4" fill="none"/></g>`).join('')}</g>`)),
bbr:svg('bbr',['#13233a','#57616c','#ecc080'],
 L(.2,`<circle cx="1110" cy="560" r="200" fill="#fbdf9b" opacity=".75"/>`)+
 L(.6,`<path d="M770 740V560h690v180z" fill="#2c2233"/><g fill="#f3c98b" opacity=".55">${[850,1040,1115,1190,1380].map((x,i)=>`<path d="M${x-28} 740v-84q0-34 28-54 28 20 28 54v84z"/>`).join('')}</g><g class="dash" fill="#fff" fill-opacity=".07" stroke="#fff8e6" stroke-width="5" stroke-dasharray="16 13"><path d="M790 560q-30-110 95-160 125 50 95 160z"/><path d="M990 560q-40-150 125-215 165 65 125 215z"/><path d="M1250 560q-30-110 95-160 125 50 95 160z"/><path d="M885 400v-34M1115 345v-44M1345 400v-34"/></g>`)+
 L(.9,`<path d="M0 760q500-80 900-30t700-20v190H0z" fill="#1a1522"/>`)+
 L(1.2,`<g fill="none" stroke="#1a1522" stroke-width="6" stroke-linecap="round">${R(11,i=>{const x=560+i*84,y=250+rnd(i)*120;return`<path class="bob" style="animation-delay:${-i*.4}s" d="M${x} ${y}q14-16 26 0q12-16 26 0"/>`})}</g>`))
}})();
