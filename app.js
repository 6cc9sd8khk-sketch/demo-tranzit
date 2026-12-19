/* ТРАНЗИТ — «Маршрут» */
(()=>{
const {$,$$,reduce,fine}=Kit;
Kit.hold=!reduce;
const PAGE=document.body.dataset.page;
const fmt=n=>Math.round(n).toLocaleString('ru-RU');
const here=location.pathname.split('/').pop()||'index.html';
const PG=[['index.html','Главная'],['services.html','Услуги'],['tracking.html','Отследить груз'],['company.html','О компании']];
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

/* ---------- табло: буквы перелистываются ---------- */
const FL='АБВГДЕЖЗИКЛМНОПРСТУФХЧШЯ0123456789→·-';
function flap(el,txt,dur=.7){
  if(reduce){el.textContent=txt;return}
  const n=Math.max(txt.length,el.textContent.length),total=Math.max(6,Math.round(dur*30));let f=0;
  clearInterval(el._fl);el._fl=setInterval(()=>{f++;let s='';
    for(let i=0;i<n;i++){const c=txt[i]||'';const at=total*.35+total*.65*(i/n);s+=f>=at||c===' '?c:FL[Math.random()*FL.length|0]}
    el.textContent=s;if(f>=total){clearInterval(el._fl);el.textContent=txt}},33)}

/* ---------- оболочка ---------- */
document.body.insertAdjacentHTML('afterbegin',`<div class="hdw" id="hdw"><div class="w hd"><a class="logo" href="index.html"><i></i>ТРАНЗИТ</a>
<nav id="nv">${PG.map(([h,t])=>`<a href="${h}" class="${h===here?'on':''}">${t}</a>`).join('')}</nav><span class="phn"><b>●</b> 24/7 · +382 20 000 000</span><a class="btn" href="index.html#calc">Рассчитать перевозку</a><button class="burger" id="bg" aria-label="Меню" aria-expanded="false"><i></i><i></i></button></div></div>
<div class="mnu" id="mnu"><nav>${PG.map(([h,t],i)=>`<a href="${h}"><span>${t}</span><small>0${i+1}</small></a>`).join('')}</nav><p class="mono">Диспетчерская 24/7<br>+382 20 000 000</p></div>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="ft"><div class="w"><div class="ft-g"><div><a class="logo" href="index.html" style="color:#fff;margin-bottom:16px"><i></i>ТРАНЗИТ</a><p style="max-width:340px">Автомобильные, мультимодальные и складские услуги. Подгорица · Никшич · Бар · Салоники.</p></div>
<div><b>Компания</b>${PG.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</div><div><b>Услуги</b><a href="services.html#ftl">FTL</a><a href="services.html#ltl">Сборные грузы</a><a href="services.html#ware">Склад</a><a href="services.html#cust">Таможня</a></div>
<div><b>Диспетчерская</b><p>+382 20 000 000</p><p>dispatch@tranzit.example</p><p>Подгорица, Цетиньский пут 00</p></div></div>
<a class="ft-big" href="#top" aria-label="Наверх">${[...'ТРАНЗИТ'].map(c=>`<span>${c}</span>`).join('')}</a>
<div class="ft-d"><span>© 2026 ООО «Транзит Логистик»</span><span>Демо-проект студии noise. Компания вымышленная.</span></div></div></footer>`);

const hdw=$('#hdw');let y0=0,mOpen=false;
addEventListener('scroll',()=>{const y=scrollY;hdw.classList.toggle('off',y>y0&&y>300&&!mOpen);y0=y},{passive:true});
const mnu=$('#mnu'),bg=$('#bg');
function menu(o){mOpen=o;document.documentElement.classList.toggle('mnu-o',o);bg.setAttribute('aria-expanded',o);
  if(o){Kit.stop();gsap.set(mnu,{visibility:'visible'});gsap.to(mnu,{clipPath:'inset(0 0 0% 0)',duration:.7,ease:'expo.inOut'});gsap.fromTo($$('nav span',mnu),{yPercent:110},{yPercent:0,duration:.8,stagger:.05,delay:.25,ease:'expo.out'})}
  else{Kit.start();gsap.to(mnu,{clipPath:'inset(0 0 100% 0)',duration:.5,ease:'expo.inOut',onComplete:()=>gsap.set(mnu,{visibility:'hidden'})})}}
bg.addEventListener('click',()=>menu(!mOpen));

/* ---------- переходы между страницами ---------- */
const pt=$('#pt'),ptt=$('#ptt'),ptk=$('#ptk');
const pname=f=>(PG.find(p=>p[0]===f)||PG[0])[1].toUpperCase();
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented)return;const h=a.getAttribute('href');
  if(a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey||!/^[\w-]+\.html/.test(h))return;
  const [file,hash]=h.split('#');
  if(file===here){e.preventDefault();if(mOpen)menu(false);if(hash&&$('#'+hash))Kit.scrollTo($('#'+hash),{offset:-80});else Kit.scrollTo(0);return}
  if(reduce)return;
  e.preventDefault();
  pt.classList.remove('off');ptk.textContent='ТРАНЗИТ · СЛЕДУЮЩАЯ ОСТАНОВКА';ptt.textContent='';gsap.set('#ptl',{scaleX:0});gsap.set('#ptd',{left:0});
  gsap.timeline().fromTo(pt,{xPercent:-100},{xPercent:0,duration:.6,ease:'expo.inOut'})
    .add(()=>flap(ptt,pname(file),.45),.25).to('#ptl',{scaleX:.4,duration:.5,ease:'power2.in'},.3).to('#ptd',{left:'40%',duration:.5,ease:'power2.in'},.3)
    .add(()=>location.href=h,.8)});
addEventListener('pageshow',e=>{if(e.persisted){gsap.set(pt,{xPercent:100});pt.classList.add('off')}});

/* ---------- данные карты ---------- */
const CITY={'Подгорица':[258,330],'Никшич':[240,312],'Бар':[245,355],'Салоники':[365,410],'Будапешт':[275,130],'Вена':[215,95],'Мюнхен':[135,105],'Милан':[90,190],'Стамбул':[480,380],'София':[375,315],'Загреб':[200,180]};
const grid=(w,h,s)=>`<g class="grid">${[...Array(Math.ceil(w/s)+1)].map((_,i)=>`<line x1="${i*s}" y1="0" x2="${i*s}" y2="${h}"/>`).join('')}${[...Array(Math.ceil(h/s)+1)].map((_,i)=>`<line x1="0" y1="${i*s}" x2="${w}" y2="${i*s}"/>`).join('')}</g>`;
/* сглаженная кривая через точки (Catmull-Rom → Безье), по сегментам */
function curve(P){const seg=[];for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||P[i+1];
  const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
  seg.push(`C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`)}
  return{d:`M${P[0][0]} ${P[0][1]} `+seg.join(' '),seg}}
const NS='http://www.w3.org/2000/svg';
function segLen(P,seg){return seg.map((s,i)=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',`M${P[i][0]} ${P[i][1]} ${s}`);return p.getTotalLength()})}
const TRUCK='<g class="tk2"><defs><linearGradient id="tkBeam" x1="0" x2="1"><stop offset="0" stop-color="#FFE2A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE2A8" stop-opacity="0"/></linearGradient><radialGradient id="tkGlow"><stop offset="0" stop-color="#FF7A1A" stop-opacity=".35"/><stop offset="1" stop-color="#FF7A1A" stop-opacity="0"/></radialGradient></defs><ellipse rx="46" ry="24" fill="url(#tkGlow)"/><path d="M28 -5 L86 -24 L86 24 L28 5Z" fill="url(#tkBeam)"/><rect x="-31" y="-6" width="60" height="15.5" rx="3" fill="#000" opacity=".45" transform="translate(1.5 2.5)"/><rect x="-33" y="-7.6" width="43" height="15.2" rx="1.6" fill="#E8EBEE"/><g stroke="#C3C9CF" stroke-width=".6"><line x1="-27" y1="-6.6" x2="-27" y2="6.6"/><line x1="-23" y1="-6.6" x2="-23" y2="6.6"/><line x1="-19" y1="-6.6" x2="-19" y2="6.6"/><line x1="-15" y1="-6.6" x2="-15" y2="6.6"/><line x1="-11" y1="-6.6" x2="-11" y2="6.6"/><line x1="-7" y1="-6.6" x2="-7" y2="6.6"/><line x1="-3" y1="-6.6" x2="-3" y2="6.6"/><line x1="1" y1="-6.6" x2="1" y2="6.6"/><line x1="5" y1="-6.6" x2="5" y2="6.6"/><line x1="9" y1="-6.6" x2="9" y2="6.6"/></g><rect x="-33" y="-7.6" width="43" height="2.2" fill="#D5DADF"/><rect x="-14" y="-2.6" width="16" height="5.2" rx=".8" fill="#FF5A1F"/><rect x="-33.4" y="-6.6" width="1" height="2.6" fill="#FF2A2A"/><rect x="-33.4" y="4" width="1" height="2.6" fill="#FF2A2A"/><rect x="10" y="-3" width="3" height="6" fill="#2A2F35"/><path d="M12.5 -7 H24.5 Q28.6 -7 28.6 -3 V3 Q28.6 7 24.5 7 H12.5Z" fill="#FF5A1F"/><rect x="13.4" y="-6.1" width="5.6" height="12.2" rx="1.4" fill="#E54200"/><path d="M22.4 -6 H24.8 Q27.4 -6 27.4 -3 V3 Q27.4 6 24.8 6 H22.4 Q23.4 0 22.4 -6Z" fill="#1A2230"/><path d="M23.6 -4.6 Q25.6 -4.4 26 -2.4" stroke="#8FA6BF" stroke-width=".7" fill="none"/><rect x="20.6" y="-9.2" width="2.6" height="2" rx=".5" fill="#1E2328"/><rect x="20.6" y="7.2" width="2.6" height="2" rx=".5" fill="#1E2328"/><rect x="28.2" y="-5.6" width="1" height="2.4" fill="#FFF4D0"/><rect x="28.2" y="3.2" width="1" height="2.4" fill="#FFF4D0"/></g>';

/* ---------- ГЛАВНАЯ ---------- */
if(PAGE==='home'){
  /* табло отправлений */
  const ST=[['В ПУТИ','s'],['ГРАНИЦА','y'],['ТАМОЖНЯ','y'],['ПОГРУЗКА','w'],['ДОСТАВЛЕН','s'],['НА СКЛАДЕ','w']];
  const ROWS=[['TR-204518','ПОДГОРИЦА→МЮНХЕН',0],['TR-118027','САЛОНИКИ→НИКШИЧ',4],['TR-330904','СТАМБУЛ→ПОДГОРИЦА',3],['TR-412260','НИКШИЧ→ВЕНА',1],['TR-509114','БАР→БУДАПЕШТ',0],['TR-277301','ПОДГОРИЦА→МИЛАН',2],['TR-603318','СОФИЯ→ЗАГРЕБ',5]];
  $('#bdr').innerHTML=ROWS.map(([n,r,s])=>`<div class="bd-row"><span class="n">${n}</span><span class="r">${r}</span><span class="s ${ST[s][1]}">${ST[s][0]}</span></div>`).join('');
  const rows=$$('.bd-row');
  const clk=$('#clk');const tick=()=>clk.textContent='PODGORICA '+new Date().toLocaleTimeString('ru-RU',{timeZone:'Europe/Podgorica',hour:'2-digit',minute:'2-digit'});tick();setInterval(tick,15000);
  if(!reduce)setInterval(()=>{const r=rows[Math.random()*rows.length|0],s=$('.s',r);let k;do{k=Math.random()*ST.length|0}while(ST[k][0]===s.textContent);
    s.className='s '+ST[k][1];flap(s,ST[k][0],.6)},2400);
  $('#trk').addEventListener('submit',e=>{e.preventDefault();const v=$('#tc').value.trim()||'TR-204518';const a=document.createElement('a');a.href='tracking.html?n='+encodeURIComponent(v);document.body.append(a);a.click();a.remove()});

  /* калькулятор */
  const KM={'Вена':1000,'Мюнхен':1300,'Милан':1250,'Стамбул':1150,'Салоники':640,'Бар':55,'Будапешт':820,'София':560,'Загреб':700,'Никшич':55,'Подгорица':0};
  const C=Object.keys(KM);$('#cf').innerHTML=C.map(c=>`<option ${c==='Подгорица'?'selected':''}>${c}</option>`).join('');$('#ct').innerHTML=C.map(c=>`<option ${c==='Мюнхен'?'selected':''}>${c}</option>`).join('');
  let mode='ftl';const cp={v:0};
  function calc(){const a=$('#cf').value,b=$('#ct').value;const d=a===b?0:(a==='Подгорица'||b==='Подгорица')?KM[a]+KM[b]:Math.round((KM[a]+KM[b])*.85);
    const w=Math.max(+$('#cw').value||0,50),k=+$('#cg').value,eu=!['Подгорица','Никшич','Бар'].includes(b)||!['Подгорица','Никшич','Бар'].includes(a);
    const p=mode==='ftl'?d*1.45*k+180:Math.max(d*w/1000*.38*k+60,90);const cu=$('#cc').checked&&eu?(mode==='ftl'?150:70):0;
    if(d)gsap.to(cp,{v:p+cu,duration:reduce?0:.8,ease:'power3.out',overwrite:true,onUpdate:()=>$('#cp').textContent='€ '+fmt(cp.v)});else{cp.v=0;$('#cp').textContent='—'}
    $('#cd').textContent=d+' км';const dd=Math.ceil(d/650);$('#cdt').textContent=d?(mode==='ftl'?dd+'–'+(dd+1):(dd+2)+'–'+(dd+4))+' дн.':'—';$('#ccu').textContent=cu?'€ '+cu:'не требуется';
    $('#crf').textContent=a;$('#crt').textContent=b;gsap.to('#wl',{opacity:mode==='ftl'?.4:1,duration:.3})}
  ['#cf','#ct','#cw','#cg','#cc'].forEach(i=>$(i).addEventListener('input',calc));
  $('#mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('on'))return;mode=b.dataset.m;
    $$('#mode button').forEach(x=>x.classList.toggle('on',x===b));gsap.to('#segp',{xPercent:mode==='ltl'?100:0,duration:.6,ease:'expo.out'});calc()});
  calc();
  /* точка-грузовик бежит по маршруту калькулятора */
  const crt=$('.c-rt'),cpath=$('.c-rt path'),csvg=$('.c-rt svg'),CL=cpath.getTotalLength(),ctr=$('#ctr');
  const placeT=t=>{const p=cpath.getPointAtLength(t*CL),r=csvg.getBoundingClientRect(),c=crt.getBoundingClientRect();gsap.set(ctr,{x:r.left-c.left+p.x/300*r.width,y:r.top-c.top+p.y/40*r.height})};
  if(reduce)placeT(.5);else{const o={t:0},tw=gsap.to(o,{t:1,duration:2.6,repeat:-1,ease:'power1.inOut',onUpdate:()=>placeT(o.t)});new IntersectionObserver(e=>e[0].isIntersecting?tw.resume():tw.pause()).observe(crt)}

  /* сцена маршрута: строим карту */
  const svg=$('#rmap');
  const RP=[[960,590],[800,530],[560,450],[500,350],[470,300],[190,210]];
  const CPN=[['ПОДГОРИЦА',0],['ШЧЕПАН-ПОЛЕ',1],['ЗАГРЕБ',0],['МАРИБОР',0],['ШПИЛЬФЕЛЬД',1],['МЮНХЕН',0]];
  const {d,seg}=curve(RP);const SL=segLen(RP,seg);const CUM=SL.reduce((a,l)=>(a.push(a[a.length-1]+l),a),[0]);
  const CTX=[['ВЕНА',560,170],['БУДАПЕШТ',780,250],['СКОПЬЕ',900,500],['МИЛАН',110,520],['ЛЮБЛЯНА',400,370],['ЗАЛЬЦБУРГ',330,190],['САРАЕВО',780,700],['ГРАЦ',500,250]];
  svg.innerHTML=`<rect x="-2000" y="-2000" width="5200" height="4800" fill="#0F1215"/>${grid(1200,800,50)}
  <path class="sea" d="M0 560 C120 600 220 590 300 640 C380 690 470 700 560 800 L0 800Z"/>
  <path class="riv" d="M-40 140 C120 150 190 130 300 160 S480 180 560 170 S720 210 780 250 S860 420 880 480 S940 570 980 590 S1120 620 1240 640"/>
  <path class="riv" d="M380 400 C440 410 500 430 560 450 S720 520 800 535 S920 580 960 590"/>
  <path class="brd" d="M240 80 C300 160 330 230 420 280 S520 300 600 300 S700 330 720 380 S760 480 830 510 S880 640 900 800"/>
  <path class="brd" d="M420 280 C380 330 330 360 300 420"/>
  <g class="ct">${CTX.map(([n,x,y])=>`<g><circle cx="${x}" cy="${y}" r="4"/><text x="${x+10}" y="${y+4}">${n}</text></g>`).join('')}</g>
  <path class="ghost" d="${d}"/><path class="done" id="rdone" d="${d}"/>
  <g id="cps">${RP.map(([x,y],i)=>`<g class="cp" data-i="${i}">${CPN[i][1]?`<rect class="bx" x="${x-20}" y="${y-20}" width="40" height="40"/>`:''}<circle class="o" cx="${x}" cy="${y}" r="7"/><text x="${x+(i===5?-14:14)}" y="${y-14}" text-anchor="${i===5?'end':'start'}">${CPN[i][0]}</text></g>`).join('')}</g>
  <g id="tkg">${TRUCK}</g>`;
  window.__route={svg,RP,CUM,L:CUM[CUM.length-1]};
}

/* ---------- УСЛУГИ ---------- */
if(PAGE==='services'){
  const F=[['Тент 13,6 м','82 м³','24 т','33 паллеты',0],['Рефрижератор','86 м³','22 т','33 паллеты, −25…+25 °C',1],['Мега-трейлер','100 м³','24 т','высота 3 м',2],['Фургон 7 т','36 м³','7 т','15 паллет, город',3]];
  const veh=i=>{const L=i===3?260:430,col=i===1?'#E8E7E1':'#2F3A45',tall=i===2;
    const wh=[60,110,L-40,L-90,L+100].filter((x,j)=>i!==3||(j!==1&&j!==3));
    return `<g class="veh"><rect x="20" y="${tall?28:44}" width="${L}" height="${tall?120:104}" fill="${col}" stroke="#16191D" stroke-width="2"/>${i===1?'<rect x="30" y="54" width="40" height="30" fill="#9AA0A6"/>':''}
    <text x="${20+L/2}" y="110" text-anchor="middle" font-family="Roboto Slab" font-weight="800" font-size="26" fill="${i===1?'#16191D':'#EEEDE8'}">ТРАНЗИТ</text>
    <path d="M${L+28} 70 h70 l34 40 v50 h-104z" fill="#FF5A1F" stroke="#16191D" stroke-width="2"/><rect x="${L+38}" y="80" width="46" height="30" fill="#16191D"/>
    ${wh.map(x=>`<g class="wh"><circle cx="${x}" cy="164" r="16" fill="#16191D"/><circle cx="${x}" cy="164" r="6" fill="#C9C7BF"/><rect x="${x-1.5}" y="150" width="3" height="8" fill="#C9C7BF"/></g>`).join('')}</g>`};
  const tsv=$('#tsv'),tdl=$('#tdl');
  tsv.innerHTML='<line x1="-200" y1="180" x2="760" y2="180" stroke="#C9C7BF" stroke-width="2" stroke-dasharray="20 14" id="road"/>'+veh(0);
  const dl=i=>{const [n,v,t,p]=F[i];tdl.innerHTML=`<dt>Тип</dt><dd>${n}</dd><dt>Объём</dt><dd>${v}</dd><dt>Грузоподъёмность</dt><dd>${t}</dd><dt>Вместимость</dt><dd>${p}</dd>`};dl(0);
  const fleet=$('#fleet');fleet.insertAdjacentHTML('beforeend',F.map((f,i)=>`<button type="button" class="${i?'':'on'}" data-i="${i}">${f[0]}</button>`).join(''));
  const fp=$('#fleetp');const fpill=(b,d)=>gsap.to(fp,{x:b.offsetLeft,y:b.offsetTop,width:b.offsetWidth,height:b.offsetHeight,duration:d??.5,ease:'expo.out'});
  const fOn=()=>fpill($('button.on',fleet),0);document.fonts.ready.then(fOn);addEventListener('resize',fOn);
  let busy=false;
  fleet.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('on')||busy)return;
    $$('button',fleet).forEach(x=>x.classList.toggle('on',x===b));fpill(b);const i=+b.dataset.i;
    if(reduce){tsv.querySelector('.veh').outerHTML=veh(i);dl(i);return}
    busy=true;const old=tsv.querySelector('.veh');
    gsap.to($$('.wh',old),{rotation:360,transformOrigin:'50% 50%',duration:.5,ease:'power2.in'});
    gsap.to('#road',{strokeDashoffset:'-=170',duration:1.1,ease:'power2.inOut'});
    gsap.to(old,{x:760,duration:.5,ease:'power2.in',onComplete:()=>{old.remove();tsv.insertAdjacentHTML('beforeend',veh(i));const nv=tsv.querySelector('.veh');
      gsap.from(nv,{x:-720,duration:.8,ease:'power3.out',onComplete:()=>busy=false});gsap.from($$('.wh',nv),{rotation:-540,transformOrigin:'50% 50%',duration:.8,ease:'power3.out'});
      dl(i);gsap.from($$('dd',tdl),{x:20,opacity:0,duration:.5,stagger:.05,ease:'expo.out'})}})});
  $('#pal').innerHTML=[...Array(33)].map((_,i)=>`<i class="${[3,4,11,12].includes(i)?'on':''}"></i>`).join('');
  $$('#dst span').forEach((s,i)=>s.style.setProperty('--r',[-4,3,-2,5,-3][i]+'deg'));
}

/* ---------- ОТСЛЕЖИВАНИЕ ---------- */
const DB={'TR-204518':{from:'Подгорица',to:'Мюнхен',via:['Подгорица','Загреб','Мюнхен'],cargo:'Сантехника, 18 паллет, 11,4 т',truck:'Тент · PG 000-TR',p:62,ev:[['Груз принят на складе','Подгорица','07.12, 09:40'],['Выезд с терминала','Подгорица','07.12, 14:15'],['Граница Шчепан-Поле — Градишка','Пройдена','07.12, 19:30'],['В пути, Словения','Марибор','08.12, 11:05'],['Граница ЕС, таможенная очистка','Шпильфельд','—'],['Доставлено','Мюнхен','ожид. 09.12, 16:00']],cur:3},
'TR-118027':{from:'Салоники',to:'Никшич',via:['Салоники','София','Подгорица','Никшич'],cargo:'Фрукты, рефрижератор +4 °C, 20 т',truck:'Реф · NK 000-TR',p:100,ev:[['Груз принят','Салоники','05.12, 06:00'],['Граница Евзони — Богородица','Пройдена','05.12, 10:20'],['Граница Божай','Пройдена','05.12, 18:45'],['Доставлено','Никшич','06.12, 08:30']],cur:4},
'TR-330904':{from:'Стамбул',to:'Подгорица',via:['Стамбул','София','Подгорица'],cargo:'Текстиль, сборный груз, 4 паллеты',truck:'Сборный рейс №48',p:18,ev:[['Груз принят на консолидацию','Стамбул','08.12, 15:00'],['Выезд из Стамбула','Стамбул','ожид. 09.12'],['Граница Капитан Андреево','—','—'],['Таможня, терминал Подгорица','—','—'],['Доставлено','Подгорица','ожид. 12.12']],cur:1}};
if(PAGE==='tracking'){
  function show(n){n=n.trim().toUpperCase();$('#tn').value=n;const d=DB[n];$('#nf').hidden=!!d;$('#res').hidden=!d;
    if(!d){if(!reduce)gsap.fromTo('#nf',{x:-10},{x:0,duration:.5,ease:'elastic.out(1,.3)'});return}
    history.replaceState(0,'','?n='+n);const done=d.cur>=d.ev.length;
    $('#rl').innerHTML=`<span class="mono" style="color:var(--mut)">Отправление ${n}</span><h2>${d.from} → ${d.to}</h2><span class="stt${done?' done':''}">${done?'Доставлено':d.cur===1?'Ожидает отправки':'В пути'}</span>
      <div class="bar"><i id="pb"></i></div><span class="mono" style="color:var(--mut)"><b id="pp">0</b>% маршрута</span>
      <p style="margin-top:18px;font-size:15px"><b>Груз:</b> ${d.cargo}<br><b>Транспорт:</b> ${d.truck}</p>
      <ul class="tl"><i class="tl-f" id="tlf"></i>${d.ev.map((e,i)=>`<li class="${i<d.cur?'d':i===d.cur?'c':'f'}"><b>${e[0]}</b><span>${e[1]} · ${e[2]}</span></li>`).join('')}</ul>`;
    const P=d.via.map(c=>CITY[c]);const {d:path}=curve(P);
    const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),bx=[Math.min(...xs)-80,Math.min(...ys)-70,Math.max(...xs)-Math.min(...xs)+160,Math.max(...ys)-Math.min(...ys)+140];
    $('#tr').innerHTML=`<svg viewBox="${bx.join(' ')}" preserveAspectRatio="xMidYMid meet" class="rmap"><rect x="-500" y="-500" width="1600" height="1500" fill="#0F1215"/>${grid(560,460,20)}
      <path class="sea" d="M60 230 C90 260 150 260 200 300 C230 330 230 380 260 420 L0 460 L0 250Z M380 460 C390 430 420 420 440 430 C470 410 520 420 560 400 V460Z"/>
      ${Object.entries(CITY).map(([c,[x,y]])=>`<g class="ct"><circle cx="${x}" cy="${y}" r="2.5"/><text x="${x+6}" y="${y+3}" style="font-size:7px">${c.toUpperCase()}</text></g>`).join('')}
      <path class="ghost" d="${path}" style="stroke-width:1.5;stroke-dasharray:1 4"/><path class="done" id="trd" d="${path}" style="stroke-width:2.5"/>
      ${P.map(([x,y],i)=>`<g class="cp${i===0?' on':''}"><circle class="o" cx="${x}" cy="${y}" r="4" style="stroke-width:1.5"/></g>`).join('')}
      <g id="ttk"><g transform="scale(.45)">${TRUCK}</g></g></svg>`;
    const rp=$('#trd'),L=rp.getTotalLength(),tk=$('#ttk'),o={v:0};
    const place=v=>{const a=rp.getPointAtLength(v*L),b=rp.getPointAtLength(Math.min(L,v*L+1));const ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
      tk.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${v*L+1>L?0:ang})`);rp.style.strokeDashoffset=L-v*L;$('#pp').textContent=Math.round(v*100)};
    rp.style.strokeDasharray=L;
    const lis=$$('.tl li'),cur=Math.min(d.cur,lis.length-1),tlf=$('#tlf');
    gsap.set(tlf,{height:lis[cur].offsetTop+6});
    if(reduce){place(d.p/100);gsap.set('#pb',{scaleX:d.p/100});return}
    gsap.to(o,{v:d.p/100,duration:2.2,ease:'power2.inOut',onUpdate:()=>place(o.v),onComplete:()=>{if(done)$$('#tr .cp').forEach(c=>c.classList.add('on'))}});place(0);
    gsap.fromTo('#pb',{scaleX:0},{scaleX:d.p/100,duration:2.2,ease:'power2.inOut'});
    gsap.fromTo(tlf,{scaleY:0},{scaleY:1,duration:1.6,ease:'expo.inOut',delay:.2});
    gsap.from(lis,{x:-24,opacity:0,duration:.7,stagger:.08,ease:'expo.out',delay:.2});
    gsap.from('#rl>*:not(.tl)',{y:20,opacity:0,duration:.7,stagger:.05,ease:'expo.out'});
    gsap.fromTo('#res',{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1,ease:'expo.inOut'});
    ScrollTrigger.refresh()}
  $('#tf').addEventListener('submit',e=>{e.preventDefault();show($('#tn').value)});
  $('.ex').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.n)});
  const q=new URLSearchParams(location.search).get('n');
  if(q)Kit.ready(()=>setTimeout(()=>show(q),reduce?0:500));
}

/* ---------- О КОМПАНИИ ---------- */
if(PAGE==='company'){
  $$('.vc-h').forEach(h=>h.addEventListener('click',()=>{const v=h.parentElement,o=!v.classList.contains('op'),b=$('.vc-b',v);
    v.classList.toggle('op',o);h.setAttribute('aria-expanded',o);
    if(reduce){b.style.height=o?'auto':0;return}
    gsap.fromTo(b,{height:b.offsetHeight},{height:o?'auto':0,duration:.6,ease:'expo.inOut',onComplete:()=>ScrollTrigger.refresh()})}));
  $('#freq').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#freq button').forEach(x=>x.classList.toggle('on',x===b))});
  $('#f').addEventListener('submit',e=>{e.preventDefault();let ok=true;$$('#f [required]').forEach(i=>{const b=!i.value.trim();i.classList.toggle('err',b);if(b)ok=false});
    if(!ok){if(!reduce)gsap.fromTo('#f .err',{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.3)'});return}
    e.target.hidden=true;const o=$('#ok');o.hidden=false;ScrollTrigger.refresh();
    flap($('#okt'),'ЗАПРОС № '+(4000+Math.random()*5000|0)+' В РАБОТЕ',.9);
    if(!reduce)gsap.from(o.children,{y:30,opacity:0,duration:.8,stagger:.08,ease:'expo.out'})});
}

/* ---------- reduced motion ---------- */
if(reduce){pt.classList.add('off');
  if(PAGE==='home'){const R=window.__route;R.svg.setAttribute('viewBox','100 120 940 560');$$('#cps .cp').forEach(c=>c.classList.add('on'));const pd=$('#rdone');pd.style.strokeDasharray='none';const e=R.RP[5];$('#tkg').setAttribute('transform',`translate(${e[0]} ${e[1]}) rotate(200)`);$('#hkm').textContent='1 010';$('#hh').textContent='22';$('#hs').textContent='ДОСТАВЛЕНО · МЮНХЕН';gsap.set('#hbar',{scaleX:1});gsap.set('#stamp',{opacity:1,rotation:-8})}
  return}

/* ---------- вход на страницу ---------- */
const HOME=PAGE==='home';
let hs;
if(HOME){hs=new SplitText('#ht',{type:'lines,words',mask:'lines'});gsap.set(hs.words,{yPercent:110})}
else if($('#pht')){hs=new SplitText('#pht',{type:'lines,words',mask:'lines'});gsap.set(hs.words,{yPercent:110})}
gsap.set('.hu',{y:30,opacity:0});gsap.set('#hdw',{yPercent:-100});
Kit.stop();
const tl=gsap.timeline();
if(HOME){ptt.textContent='';gsap.set('#ptl',{scaleX:0});gsap.set('#ptd',{left:0});
  tl.add(()=>flap(ptt,'ТРАНЗИТ',1),.1).to('#ptl',{scaleX:1,duration:1.5,ease:'power2.inOut'},.1).to('#ptd',{left:'100%',duration:1.5,ease:'power2.inOut'},.1)
    .add(()=>{ptk.textContent='ПОДГОРИЦА → ЕВРОПА · ВЫЕЗД'},1.2).to({},{duration:.2})}
else{ptt.textContent=pname(here);ptk.textContent='ТРАНЗИТ · ПРИБЫТИЕ';gsap.set('#ptl',{scaleX:.4});gsap.set('#ptd',{left:'40%'});
  tl.to('#ptl',{scaleX:1,duration:.45,ease:'power2.out'}).to('#ptd',{left:'100%',duration:.45,ease:'power2.out'},0)}
tl.to(pt,{xPercent:100,duration:.8,ease:'expo.inOut'})
  .add(()=>{Kit.start();Kit.release();intro()},'-=.4')
  .add(()=>pt.classList.add('off'));
function intro(){const t=gsap.timeline();
  t.to('#hdw',{yPercent:0,duration:.9,ease:'expo.out'},0);
  if(hs)t.to(hs.words,{yPercent:0,duration:1.1,stagger:.04,ease:'expo.out'},.05);
  t.to('.hu',{y:0,opacity:1,duration:1,stagger:.08,ease:'expo.out'},.3);
  if(HOME)t.from('.bd-row',{opacity:0,x:30,duration:.6,stagger:.06,ease:'expo.out',onStart:()=>$$('.bd-row .r').forEach((r,i)=>setTimeout(()=>flap(r,r.textContent,.7),i*80))},.6);
}

Kit.ready(()=>{
if($('.hbg'))gsap.to('.hbg',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

if(HOME){
/* ---------- СИГНАТУРА: грузовик по маршруту, камера следует ---------- */
const R=window.__route,svg=R.svg,done=$('#rdone'),tkg=$('#tkg'),cps=$$('#cps .cp');
const L=R.L,D=R.CUM;
done.style.strokeDasharray=L;done.style.strokeDashoffset=L;
const KMS=[0,110,390,500,520,1010];
/* ключевые кадры: [прогресс, дистанция, часы] */
const K=[[.12,D[0],0],[.22,D[1],2],[.30,D[1],3.5],[.46,D[2],8],[.56,D[3],10.5],[.60,D[4],11],[.68,D[4],13],[.88,D[5],22]];
const at=p=>{if(p<=K[0][0])return[K[0][1],K[0][2]];for(let i=1;i<K.length;i++)if(p<=K[i][0]){const t=(p-K[i-1][0])/(K[i][0]-K[i-1][0]);return[lerp(K[i-1][1],K[i][1],t),lerp(K[i-1][2],K[i][2],t)]}return[K[K.length-1][1],K[K.length-1][2]]};
const kmAt=dd=>{for(let i=1;i<D.length;i++)if(dd<=D[i]+.01)return lerp(KMS[i-1],KMS[i],(dd-D[i-1])/(D[i]-D[i-1]||1));return 1010};
const STS=[[.12,'ПОГРУЗКА · ПОДГОРИЦА'],[.22,'В ПУТИ · E762 → ШЧЕПАН-ПОЛЕ'],[.30,'ГРАНИЦА RS/HR · ОФОРМЛЕНИЕ'],[.46,'В ПУТИ · A3 → ЗАГРЕБ'],[.56,'В ПУТИ · A2 → МАРИБОР'],[.60,'В ПУТИ → ШПИЛЬФЕЛЬД'],[.68,'ГРАНИЦА ЕС · ТАМОЖНЯ T1'],[.88,'В ПУТИ · A9 → МЮНХЕН'],[1.01,'ДОСТАВЛЕНО · МЮНХЕН']];
let stNow='',stampOn=false;
const hkm=$('#hkm'),hh=$('#hh'),hsEl=$('#hs'),pin=$('#rtp');
function cams(){const w=pin.clientWidth,h=pin.clientHeight,a=w/h,mob=a<1;
  let ow=1000,oh=560;if(ow/oh>a)oh=ow/a;else ow=oh*a;
  const zh=mob?620:440,zw=zh*a;return{O:[575,400,ow,oh],zw,zh,mob}}
let CAM=cams();addEventListener('resize',()=>{CAM=cams()});
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function follow(pt){const {zw,zh,mob}=CAM;return[pt.x-(mob?0:zw*.14),pt.y+(mob?zh*.16:zh*.06),zw,zh]}
function render(p){const [dd,hrs]=at(p);const a=done.getPointAtLength(dd),b=done.getPointAtLength(Math.min(L,dd+2));
  const ang=dd>=L-2?200:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
  tkg.setAttribute('transform',`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
  done.style.strokeDashoffset=L-dd;
  cps.forEach((c,i)=>c.classList.toggle('on',dd>=D[i]-1));
  hkm.textContent=fmt(kmAt(dd));hh.textContent=Math.round(hrs);gsap.set('#hbar',{scaleX:dd/L});
  const s=STS.find(x=>p<x[0])[1];if(s!==stNow){stNow=s;flap(hsEl,s,.5);hsEl.style.color=/ГРАНИЦА/.test(s)?'#FFC233':/ДОСТАВЛЕНО/.test(s)?'#1FD17A':'#fff'}
  /* камера */
  const {O}=CAM;let c;
  const F0=follow(done.getPointAtLength(0)),F1=follow(done.getPointAtLength(L));
  if(p<.05)c=O;else if(p<.12){const t=ease((p-.05)/.07);c=O.map((v,i)=>lerp(v,F0[i],t))}
  else if(p<.88)c=follow(a);else if(p<.96){const t=ease((p-.88)/.08);c=F1.map((v,i)=>lerp(v,O[i],t))}else c=O;
  svg.setAttribute('viewBox',`${(c[0]-c[2]/2).toFixed(1)} ${(c[1]-c[3]/2).toFixed(1)} ${c[2].toFixed(1)} ${c[3].toFixed(1)}`);
  const so=p>=.95;if(so!==stampOn){stampOn=so;gsap.to('#stamp',so?{opacity:1,scale:1,rotation:-8,duration:.5,ease:'back.out(3)'}:{opacity:0,scale:1.6,duration:.25})}}
gsap.set('#stamp',{scale:1.6,rotation:-8});
render(0);
ScrollTrigger.create({trigger:'#rtp',start:'top top',end:()=>'+='+innerHeight*5,pin:true,scrub:true,
  onUpdate:s=>render(s.progress),onRefresh:s=>render(s.progress)});
gsap.to('#rth',{opacity:0,scrollTrigger:{trigger:'#rtp',start:'top top',end:'+=300',scrub:true}});
gsap.from('#hud',{y:60,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:'#route',start:'top 60%'}});

/* услуги, калькулятор, CTA */
gsap.from('.svc',{y:80,opacity:0,duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'.svg4',start:'top 85%'}});
gsap.from('.svc .im',{clipPath:'inset(0 0 100% 0)',duration:1.3,stagger:.1,ease:'expo.inOut',scrollTrigger:{trigger:'.svg4',start:'top 85%'}});
gsap.from('.calc',{y:80,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.calc',start:'top 85%'}});
}

/* дорога в CTA едет */
if($('.cta-rd'))gsap.fromTo('.cta-rd i',{xPercent:0},{xPercent:-50,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'bottom top',scrub:true}});

if(PAGE==='services'){
  const side=$('#side'),links=$$('a',side),sp=$('#sidep');
  const on=(a,d)=>{links.forEach(x=>x.classList.toggle('on',x===a));gsap.to(sp,{y:a.offsetTop,height:a.offsetHeight,duration:d??.5,ease:'expo.out'})};
  on(links[0],0);
  $$('.sx').forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 40%',end:'bottom 40%',onToggle:e=>e.isActive&&on(links[i])}));
  gsap.from('.truck',{y:60,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.truck',start:'top 85%'}});
  gsap.from('#tsv .veh',{x:-700,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:'.truck',start:'top 80%'}});
  gsap.from('#tsv .wh',{rotation:-720,transformOrigin:'50% 50%',duration:1.4,ease:'power3.out',scrollTrigger:{trigger:'.truck',start:'top 80%'}});
  $$('.spec').forEach(s=>gsap.from(s.children,{y:40,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:s,start:'top 88%'}}));
  gsap.from('#pal i',{y:-30,opacity:0,duration:.5,stagger:.02,ease:'back.out(2)',scrollTrigger:{trigger:'#pal',start:'top 88%'}});
  gsap.from('#pal i.on',{backgroundColor:'#C9C7BF',duration:.4,stagger:.15,delay:1,scrollTrigger:{trigger:'#pal',start:'top 88%'}});
  gsap.from('#dst span',{scale:2.2,opacity:0,duration:.5,stagger:.12,ease:'power4.in',scrollTrigger:{trigger:'#dst',start:'top 88%'}});
  $$('#mm i').forEach(i=>gsap.fromTo(i,{scaleX:0},{scaleX:+getComputedStyle(i).getPropertyValue('--w'),duration:1.4,ease:'expo.inOut',scrollTrigger:{trigger:'#mm',start:'top 85%'}}));
}
if(PAGE==='tracking')gsap.from('.res-r',{opacity:0});

if(PAGE==='company'){
  const tr=$('#hst'),tk=$('#hstk'),yrs=$$('.yr');
  const dist=()=>Math.max(0,tr.scrollWidth-innerWidth+innerWidth*.1);
  ScrollTrigger.create({trigger:'#hsp',start:'top top',end:()=>'+='+(dist()+innerHeight*.5),pin:true,scrub:.6,invalidateOnRefresh:true,animation:
    gsap.timeline().to(tr,{x:()=>-dist(),ease:'none'}).fromTo(tk,{x:0},{x:()=>dist()+innerWidth*.45,ease:'none'},0),
    onUpdate:s=>{const tx=s.progress*(dist()+innerWidth*.45);yrs.forEach(y=>y.classList.toggle('on',tx+60>=y.offsetLeft-30))}});
  gsap.from('.vc',{y:40,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'#vacl',start:'top 85%'}});
  gsap.from('.cf-w',{y:60,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.cf-w',start:'top 85%'}});
}

/* подвал */
gsap.from('.ft-big span',{yPercent:100,opacity:0,duration:1.1,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:'.ft-big',start:'top 95%'}});
if(fine)$$('.ft-big span').forEach(c=>c.addEventListener('mouseenter',()=>gsap.fromTo(c,{color:'#FF5A1F',y:-14},{color:'#fff',y:0,duration:.8,ease:'expo.out'})));

ScrollTrigger.sort();ScrollTrigger.refresh();
const hsh=location.hash&&$(location.hash);if(hsh)setTimeout(()=>Kit.scrollTo(hsh,{offset:-80}),350);
});
})();
