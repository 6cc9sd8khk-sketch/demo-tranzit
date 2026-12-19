(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAGE=document.body.dataset.page;
const eur=v=>'€ '+Math.round(v).toLocaleString('ru-RU').replace(/ /g,' ');

/* ---------- меню ---------- */
const bg=$('#burger');
if(bg){bg.addEventListener('click',()=>{const o=!document.documentElement.classList.contains('mnu-o');document.documentElement.classList.toggle('mnu-o',o);bg.setAttribute('aria-expanded',String(o));});
  $$('#nav a').forEach(a=>a.addEventListener('click',()=>{document.documentElement.classList.remove('mnu-o');bg.setAttribute('aria-expanded','false');}));}

/* ---------- штампы: рисуются кодом, синие чернила ---------- */
if(!$('#ink'))document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.9 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="c"/><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="8" result="w"/><feDisplacementMap in="c" in2="w" scale="2.5"/></filter></svg>');
const TF=(w,wd)=>`font-family:'Roboto Flex',sans-serif;font-variation-settings:'wdth' ${wd},'wght' ${w}`;
let sid=0;
function stamp(o){
  const L=o.lines||[];sid++;
  if(o.type==='round'||o.type==='gps'){
    const gps=o.type==='gps';
    const ring=o.ring?`<path id="rg${sid}" d="M100 100m-71 0a71 71 0 1 1 142 0a71 71 0 1 1-142 0" fill="none"/><text style="${TF(800,60)}" font-size="16" letter-spacing="2.4" fill="currentColor"><textPath href="#rg${sid}">${esc(o.ring)}</textPath></text>`:'';
    const n=L.length,y0=100-(n-1)*14;
    return `<svg viewBox="0 0 200 200" aria-hidden="true"><g filter="url(#ink)" fill="none" stroke="currentColor">
      <circle cx="100" cy="100" r="94" stroke-width="${gps?3:6}" ${gps?'stroke-dasharray="9 7"':''}/>${gps?'<path d="M100 2v18M100 180v18M2 100h18M180 100h18" stroke-width="3"/>':'<circle cx="100" cy="100" r="84" stroke-width="2"/><circle cx="100" cy="100" r="56" stroke-width="2"/>'}
      <g stroke="none">${ring}${L.map((t,i)=>`<text x="100" y="${y0+i*28+8}" text-anchor="middle" fill="currentColor" style="${TF(i===0?900:700,i===0?40:60)}" font-size="${i===0?(t.length>6?22:30):17}">${esc(t)}</text>`).join('')}</g></g></svg>`;
  }
  if(o.type==='doc'){
    return `<svg viewBox="0 0 160 110" aria-hidden="true"><g filter="url(#ink)" fill="none" stroke="currentColor"><rect x="4" y="4" width="152" height="102" rx="6" stroke-width="5"/><rect x="12" y="12" width="136" height="86" rx="3" stroke-width="1.6"/>
      <text x="80" y="68" text-anchor="middle" fill="currentColor" stroke="none" style="${TF(900,30)}" font-size="50">${esc(L[0])}</text><text x="80" y="88" text-anchor="middle" fill="currentColor" stroke="none" style="${TF(700,70)}" font-size="12">${esc(L[1]||'')}</text></g></svg>`;
  }
  const n=L.length,h=36+n*30,W=o.type==='arrow'?330:300;
  const frame=o.type==='arrow'?`<path d="M6 6H${W-46}L${W-6} ${h/2}L${W-46} ${h-6}H6Z" stroke-width="5"/><path d="M15 14H${W-50}L${W-18} ${h/2}L${W-50} ${h-14}H15Z" stroke-width="1.6"/>`:`<rect x="5" y="5" width="${W-10}" height="${h-10}" stroke-width="5"/><rect x="13" y="13" width="${W-26}" height="${h-26}" stroke-width="1.6"/>`;
  return `<svg viewBox="0 0 ${W} ${h}" aria-hidden="true"><g filter="url(#ink)" fill="none" stroke="currentColor">${frame}<g stroke="none" fill="currentColor">${L.map((t,i)=>`<text x="${o.type==='arrow'?28:W/2}" y="${42+i*30}" text-anchor="${o.type==='arrow'?'start':'middle'}" style="${TF(i===0?900:700,i===0?40:70)}" font-size="${i===0?28:19}" letter-spacing=".5">${esc(t)}</text>`).join('')}</g></g></svg>`;
}
const SEAL={type:'round',ring:'ТРАНЗИТ ЛОГИСТИК • ПОДГОРИЦА • С 2009 • ',lines:['ГАРАНТИЯ','СРОКА','★']};
$$('[data-seal]').forEach(el=>el.innerHTML=stamp(SEAL));

/* ---------- даты относительно сегодняшнего дня ---------- */
const D=(off,hm)=>{const d=new Date();d.setDate(d.getDate()+off);return `${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}${hm?', '+hm:''}`;};

/* ---------- отслеживание: данные ---------- */
const DB={
 'TR-204518':{from:'Подгорица',to:'Мюнхен',cargo:'Сантехника, 18 паллет, 11,4 т',truck:'Тент 13,6 м, PG 000-TR',eta:D(1,'до 16:00'),p:58,now:'Трасса A3, 40 км до Загреба. Водитель на плановой стоянке до '+D(0,'06:40').split(', ')[1]+'.',cur:3,ev:[
   ['Погрузка','Склад ТРАНЗИТ, Подгорица',D(-1,'09:40'),{type:'rect',lines:['ТРАНЗИТ ЛОГИСТИК','СКЛАД ПОДГОРИЦА','ПРИНЯТО',D(-1,' 09:40').replace(',','')]}],
   ['Выпуск','Таможня Подгорица, открыт транзит T1',D(-1,'13:50'),{type:'round',ring:'ТАМОЖНЯ • ПОДГОРИЦА • ЭКСПОРТ • ',lines:['ВЫПУСК','РАЗРЕШЁН',D(-1)]}],
   ['Шчепан-Поле','Граница Черногория → Босния, 40 минут',D(-1,'19:30'),{type:'arrow',lines:['ШЧЕПАН-ПОЛЕ','ME → BA',D(-1,' 19:30').replace(',','')]}],
   ['Стара-Градишка','Въезд в ЕС, T1 и пломба проверены',D(0,'05:10'),{type:'arrow',lines:['СТАРА-ГРАДИШКА','BA → HR  ВЪЕЗД В ЕС',D(0,' 05:10').replace(',','')]}],
   ['Шпильфельд','Словения → Австрия, отметка GPS','ожид. '+D(0,'13:00'),null],
   ['Таможня Мюнхен','Закрытие транзита T1','ожид. '+D(1,'11:30'),null],
   ['Груз получен','Мюнхен, склад покупателя','ожид. '+D(1,'до 16:00'),null]]},
 'TR-118027':{from:'Салоники',to:'Никшич',cargo:'Фрукты, рефрижератор +4 °C, 20 т',truck:'Рефрижератор, NK 000-TR',eta:D(-2,'08:30'),p:100,now:'Доставлено и подписано в графе 24 — на 1 ч 30 мин раньше срока.',cur:5,ev:[
   ['Погрузка','Салоники, термописец включён',D(-3,'06:00'),{type:'rect',lines:['ТРАНЗИТ ЛОГИСТИК','САЛОНИКИ','ПРИНЯТО  +4 °C',D(-3,' 06:00').replace(',','')]}],
   ['Евзони','Граница Греция → Северная Македония',D(-3,'10:20'),{type:'arrow',lines:['ЕВЗОНИ','GR → MK',D(-3,' 10:20').replace(',','')]}],
   ['Табановце','Граница Северная Македония → Сербия',D(-3,'15:05'),{type:'arrow',lines:['ТАБАНОВЦЕ','MK → RS',D(-3,' 15:05').replace(',','')]}],
   ['Доброково','Граница Сербия → Черногория',D(-2,'01:40'),{type:'arrow',lines:['ДОБРОКОВО','RS → ME',D(-2,' 01:40').replace(',','')]}],
   ['Таможня Никшич','Импорт, фитосанитарный контроль',D(-2,'06:10'),{type:'round',ring:'ТАМОЖНЯ • НИКШИЧ • ИМПОРТ • ',lines:['ВЫПУСК','ФИТО OK',D(-2)]}],
   ['Груз получен','Никшич, склад получателя',D(-2,'08:30'),null]]},
 'TR-330904':{from:'Стамбул',to:'Подгорица',cargo:'Текстиль, сборный груз, 4 паллеты',truck:'Сборный рейс № 48',eta:D(4,'до 18:00'),p:6,now:'Груз на складе консолидации в Стамбуле. Машина выезжает, когда соберём все паллеты рейса.',cur:0,ev:[
   ['Принят на консолидацию','Склад партнёра, Стамбул',D(0,'15:00'),{type:'rect',lines:['ТРАНЗИТ ЛОГИСТИК','СТАМБУЛ','ПРИНЯТО  4 ПАЛ.',D(0,' 15:00').replace(',','')]}],
   ['Выезд из Стамбула','Сборный рейс № 48','ожид. '+D(1,'09:00'),null],
   ['Капитан-Андреево','Граница Турция → Болгария','ожид. '+D(1),null],
   ['Калотина','Граница Болгария → Сербия','ожид. '+D(2),null],
   ['Таможня Подгорица','Растаможка, наш брокер','ожид. '+D(3),null],
   ['Груз получен','Подгорица','ожид. '+D(4,'до 18:00'),null]]}};
const goTrack=n=>{location.href='tracking.html?n='+encodeURIComponent((n||'TR-204518').trim().toUpperCase());};

/* ============ ГЛАВНАЯ ============ */
if(PAGE==='home'){
  // накладная заполняется, печать ложится на гарантию
  const seal=$('#seal');seal.innerHTML=stamp(SEAL);
  const ty=$$('.ty'),sigP=$('#sigP');
  const sigL=sigP.getTotalLength();
  function finish(){ty.forEach(e=>e.textContent=e.dataset.t);sigP.style.strokeDasharray='none';seal.classList.add('on');}
  if(RM)finish();else{
    sigP.style.strokeDasharray=sigL;sigP.style.strokeDashoffset=sigL;
    ty.forEach((el,i)=>{const t=el.dataset.t;let k=0;setTimeout(function tick(){k+=2;el.textContent=t.slice(0,k);if(k<t.length)setTimeout(tick,16);},160+i*110);});
    setTimeout(()=>{sigP.style.transition='stroke-dashoffset .7s ease-out';sigP.style.strokeDashoffset=0;},1250);
    setTimeout(()=>{seal.classList.add('on');$('#cmr').classList.add('shake');},1900);
  }
  $('#trk').addEventListener('submit',e=>{e.preventDefault();goTrack($('#tc').value);});
  $$('.demo [data-n]').forEach(b=>b.addEventListener('click',()=>goTrack(b.dataset.n)));

  // оборот: штампы границ по прокрутке
  const STEPS=[
   {k:'Погрузка',pl:'Подгорица, склад',t:'07.12, 09:40',n:'18 паллет приняты и опломбированы. Фото погрузки ушло вам в Telegram в 09:52.',s:{type:'rect',lines:['ТРАНЗИТ ЛОГИСТИК','СКЛАД ПОДГОРИЦА','ПРИНЯТО','07.12  09:40']},x:5,y:7,w:38,r:-4},
   {k:'Выпуск',pl:'таможня Подгорица',t:'07.12, 13:50',n:'Экспортную декларацию и транзит T1 наш брокер оформил за 1 ч 50 мин.',s:{type:'round',ring:'ТАМОЖНЯ • ПОДГОРИЦА • ЭКСПОРТ • ',lines:['ВЫПУСК','РАЗРЕШЁН','07.12']},x:46,y:3,w:23,r:9},
   {k:'Шчепан-Поле',pl:'Черногория → Босния',t:'07.12, 19:30',n:'Граница за 40 минут: документы подали в систему заранее, пока машина была в пути.',s:{type:'arrow',lines:['ШЧЕПАН-ПОЛЕ','ME → BA','07.12  19:30']},x:6,y:33,w:36,r:3},
   {k:'Стара-Градишка',pl:'въезд в ЕС',t:'08.12, 05:10',n:'Проверили T1 и пломбу — всё цело. 55 минут. Ночью очередь короче, поэтому границы проходим ночью.',s:{type:'arrow',lines:['СТАРА-ГРАДИШКА','BA → HR  ВЪЕЗД В ЕС','08.12  05:10']},x:45,y:31,w:40,r:-5},
   {k:'Шпильфельд',pl:'Словения → Австрия',t:'08.12, 13:20',n:'Внутри ЕС границ нет — и штампа нет. Только отметка GPS, а вам сообщение: «Австрия, идём по графику».',s:{type:'gps',lines:['GPS','ШПИЛЬФЕЛЬД','08.12']},x:12,y:57,w:19,r:0,gps:1},
   {k:'Таможня Мюнхен',pl:'закрытие T1',t:'09.12, 11:30',n:'Растаможка на месте назначения — 1 ч 10 мин. Брокер встретил машину на терминале.',s:{type:'round',ring:'ТАМОЖНЯ • МЮНХЕН • ИМПОРТ • ',lines:['T1','ЗАКРЫТ','09.12']},x:42,y:55,w:22,r:-11},
   {k:'Груз получен',pl:'Мюнхен',t:'09.12, 14:02',n:'Разгрузка и подпись в графе 24. Срок был до 16:00 — приехали на 1 ч 58 мин раньше.',fin:1}];
  const sts=$('#sts'),route=$('#route'),rpg=$('#rpg'),nowT=$('#nowT'),sheet=$('#sheet'),ph=$('#ph'),rcv=$('#rcv'),rsig=$('#rsig');
  sts.innerHTML=STEPS.filter(s=>s.s).map((s,i)=>`<div class="st stamp${s.gps?' gps':''}" style="left:${s.x}%;top:calc(44px + ${s.y}% );width:${s.w}%;--r:${s.r}deg">${stamp(s.s)}</div>`).join('');
  route.insertAdjacentHTML('beforeend',STEPS.map(s=>`<li><b>${s.k}</b>, ${s.pl}<time>${s.t}</time></li>`).join(''));
  const stEls=$$('.st',sts),liEls=$$('li',route);
  let cur=-2,lastP=-1;
  function bkUpdate(){
    const sec=$('#stamps'),r=sec.getBoundingClientRect(),tot=sec.offsetHeight-innerHeight,p=clamp(-r.top/tot,0,1);
    if(Math.abs(p-lastP)<.0005&&cur!==-2)return;lastP=p;
    const c=p<.03?-1:Math.min(STEPS.length-1,Math.floor((p-.03)/.135));
    if(c===cur)return;const up=c>cur;cur=c;
    stEls.forEach((e,i)=>e.classList.toggle('on',i<=c));
    liEls.forEach((e,i)=>{e.classList.toggle('on',i<=c);e.classList.toggle('now',i===c);});
    const li=liEls[Math.max(0,c)];rpg.style.height=c<0?'0px':(li.offsetTop+li.offsetHeight/2-8)+'px';
    ph.classList.toggle('on',c>=0);rcv.classList.toggle('on',c>=6);rsig.classList.toggle('on',c>=6);
    const s=STEPS[Math.max(0,c)];nowT.innerHTML=c<0?'<b>Листайте</b>Машина ещё на складе — начнём с погрузки.':`<b>${s.t} — ${s.k}</b>${s.n}`;
    if(up&&c>=0&&!RM){sheet.classList.remove('shake');void sheet.offsetWidth;sheet.classList.add('shake');}
  }

  // ставка
  const KM={'Подгорица':0,'Никшич':55,'Бар':55,'Салоники':640,'София':560,'Загреб':700,'Будапешт':820,'Вена':1000,'Стамбул':1150,'Милан':1250,'Мюнхен':1300};
  const ME=['Подгорица','Никшич','Бар'];const C=Object.keys(KM);
  $('#cf').innerHTML=C.map(c=>`<option${c==='Подгорица'?' selected':''}>${c}</option>`).join('');
  $('#ct').innerHTML=C.map(c=>`<option${c==='Мюнхен'?' selected':''}>${c}</option>`).join('');
  let mode='ftl';
  function calc(){const a=$('#cf').value,b=$('#ct').value;const d=a===b?0:(a==='Подгорица'||b==='Подгорица')?KM[a]+KM[b]:Math.round((KM[a]+KM[b])*.85);
    const w=clamp(+$('#cw').value||0,50,24000),k=+$('#cg').value,eu=!(ME.includes(a)&&ME.includes(b));
    const base=!d?0:mode==='ftl'?d*1.45+180:Math.max(d*w/1000*.38+60,90);const sup=base*(k-1);const cu=d&&$('#cc').checked&&eu?(mode==='ftl'?150:70):0;
    $('#pC').textContent=d?eur(base):'—';$('#pS').textContent=d?(sup?eur(sup):'нет'):'—';$('#pU').textContent=d?(cu?eur(cu):'не нужно'):'—';$('#pT').textContent=d?eur(base+sup+cu):'—';
    $('#pD').textContent=d?d.toLocaleString('ru-RU').replace(/ /g,' ')+' км':'—';const dd=Math.max(1,Math.ceil(d/650));const dn=n=>n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'дня':n%10===1&&n%100!==11?'день':'дней';const lo=mode==='ftl'?dd:dd+2,hi=mode==='ftl'?dd+1:dd+4;$('#pDt').textContent=d?`${lo}–${hi} ${dn(hi)}`:'—';
    $('#wBox').style.opacity=mode==='ftl'?.45:1;
    $('#pGo').href=`company.html?r=${encodeURIComponent(a+' → '+b)}&w=${w}#contact`;}
  ['#cf','#ct','#cw','#cg','#cc'].forEach(s=>$(s).addEventListener('input',calc));
  $('#mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;$$('#mode button').forEach(x=>x.setAttribute('aria-checked',String(x===b)));calc();});
  calc();

  let tk=false;const onS=()=>{bkUpdate();};
  addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;onS();});}},{passive:true});
  addEventListener('resize',()=>{lastP=-1;cur=-2;onS();});onS();
}

/* ============ ОТСЛЕЖИВАНИЕ ============ */
if(PAGE==='tracking'){
  const POS=[[4,3,34,-4],[54,2,23,8],[5,29,36,3],[46,31,40,-5],[8,55,36,4],[58,54,23,-9]];
  function show(n){n=(n||'').trim().toUpperCase();$('#tn').value=n;const d=DB[n];$('#nf').hidden=!!d||!n;$('#res').hidden=!d;if(!d)return;
    history.replaceState(null,'','?n='+encodeURIComponent(n));const done=d.cur>=d.ev.length-1&&d.p>=100;
    $('#rN').textContent=n;$('#rR').textContent=`${d.from} → ${d.to}`;$('#rC').textContent=d.cargo;$('#rT').textContent=d.truck;$('#rE').textContent=d.eta;
    $('#rS').textContent=done?'Доставлено':d.cur===0?'Ждёт отправки':'В пути';$('#rS').classList.toggle('done',done);$('#rNow').textContent=d.now;
    $('#rP').textContent=d.p+' %';requestAnimationFrame(()=>$('#rB').style.width=d.p+'%');
    $('#ev').innerHTML=d.ev.map((e,i)=>`<li class="${i<=d.cur||done?'on':''}${i===d.cur&&!done?' cur':''}"><span><b>${esc(e[0])}</b><small>${esc(e[1])}</small></span><time>${esc(e[2])}</time></li>`).join('');
    let k=0;$('#trS').innerHTML=d.ev.map((e,i)=>{if(!e[3]||i>d.cur)return '';const p=POS[k++]||POS[0];return `<div class="st stamp" style="left:${p[0]}%;top:calc(44px + ${p[1]}%);width:${p[2]}%;--r:${p[3]}deg">${stamp(e[3])}</div>`;}).join('');
    $('#trRcv').innerHTML=done?`${esc(d.ev[d.ev.length-1][2])}<em>Получено, подпись в графе 24</em>`:'<em style="color:var(--mute)">пока пусто — груз в пути</em>';
  }
  $('#trF').addEventListener('submit',e=>{e.preventDefault();show($('#tn').value);});
  $$('.demo [data-n]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.n)));
  const q=new URLSearchParams(location.search).get('n');show(q||'TR-204518');
}

/* ============ УСЛУГИ ============ */
if(PAGE==='services'){
  $$('[data-doc]').forEach(el=>{const [a,b]=el.dataset.doc.split('|');el.innerHTML=stamp({type:'doc',lines:[a,b]});});
}

/* ============ О КОМПАНИИ ============ */
if(PAGE==='company'){
  const q=new URLSearchParams(location.search);if(q.get('r'))$('#cR').value=q.get('r');if(q.get('w'))$('#cD').value=`Вес около ${q.get('w')} кг`;
  const seg=$('#freq');seg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',seg).forEach(x=>x.setAttribute('aria-checked',String(x===b)));});
  const f=$('#cfm'),ok=$('#ok');
  f.addEventListener('submit',e=>{e.preventDefault();const need=[['cCo','Напишите название компании.'],['cP','Как к вам обращаться?'],['cT','Оставьте телефон — логист перезвонит.']];
    let bad=null;need.forEach(([id])=>{const el=$('#'+id);const b=!el.value.trim()||(id==='cT'&&el.value.replace(/\D/g,'').length<6);el.classList.toggle('bad',b);if(b&&!bad)bad=id;});
    if(bad){$('#cE').textContent=need.find(x=>x[0]===bad)[1];$('#'+bad).focus();return;}
    $('#cE').textContent='';const r=$('#cR').value.trim(),fr=$('#freq [aria-checked=true]').textContent;
    $('#okT').textContent=`${$('#cP').value.trim().split(/\s+/)[0]}, запрос принят. Логист перезвонит в течение 30 минут в рабочее время${r?` и посчитает рейс ${r}`:''}. Частота: ${fr.toLowerCase()}.`;
    $('#okS').innerHTML=stamp({type:'rect',lines:['ПРИНЯТО',D(0,new Date().toTimeString().slice(0,5)).replace(',','')]});
    f.hidden=true;ok.hidden=false;ok.focus();});
  $('#okR').addEventListener('click',()=>{f.reset();ok.hidden=true;f.hidden=false;$('#cCo').focus();});
}
})();
