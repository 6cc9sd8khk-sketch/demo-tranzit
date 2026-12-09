const $=id=>document.getElementById(id);
const PG=[['index.html','Главная'],['services.html','Услуги'],['tracking.html','Отследить груз'],['company.html','О компании']];
const here=location.pathname.split('/').pop()||'index.html';
document.body.insertAdjacentHTML('afterbegin',`<div class="top"><div class="w"><span class="hide">Международные перевозки Балканы — ЕС — Турция с 2009 года</span><span><a href="tel:+381110000000">+381 11 000 00 00</a> · 24/7</span></div></div>
<header><div class="w hd"><a class="logo" href="index.html"><i></i>ТРАНЗИТ</a><nav id="nv">${PG.map(([h,t])=>`<a href="${h}" class="${h===here?'on':''}">${t}</a>`).join('')}</nav><a class="btn" href="index.html#calc">Рассчитать перевозку</a><button class="burger" id="bg" aria-label="Меню">☰</button></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="w"><div class="ft"><div><a class="logo" href="index.html" style="color:#fff;margin-bottom:16px"><i></i>ТРАНЗИТ</a><p style="max-width:340px">Автомобильные, мультимодальные и складские услуги. Белград · Нови-Сад · Бар · Салоники.</p></div>
<div><b>Компания</b>${PG.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</div><div><b>Услуги</b><a href="services.html#ftl">FTL</a><a href="services.html#ltl">Сборные грузы</a><a href="services.html#ware">Склад</a><a href="services.html#cust">Таможня</a></div>
<div><b>Диспетчерская</b><p>+381 11 000 00 00</p><p>dispatch@tranzit.example</p><p>Белград, Нови Београд, Аутопут 00</p></div></div>
<div class="demo"><span>© 2026 ООО «Транзит Логистик»</span><span>Демо-проект студии noise. Компания вымышленная.</span></div></div></footer>`);
$('bg').onclick=()=>$('nv').classList.toggle('op');
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))}
function form(f,ok){f.onsubmit=e=>{e.preventDefault();let g=true;f.querySelectorAll('[required]').forEach(i=>{const b=!i.value.trim();i.classList.toggle('err',b);if(b)g=false});if(g){f.style.display='none';ok.style.display='block'}}}
