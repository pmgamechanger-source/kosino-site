(()=>{
const {$,$$,S,set,on,fmt}=V3;
/* ---------- 01: А/Б ---------- */
const ab=v=>{$$('.hv').forEach(h=>{const a=h.dataset.v==v;h.classList.toggle('on',a);h.setAttribute('aria-hidden',!a);$$('a',h).forEach(l=>l.tabIndex=a?0:-1)});$$('[data-ab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ab==v));try{localStorage.setItem('kosino.v3.ab',v)}catch(e){}};
$$('[data-ab]').forEach(b=>b.onclick=()=>ab(b.dataset.ab));
let v0='a';try{v0=localStorage.getItem('kosino.v3.ab')||'a'}catch(e){}ab(v0=='b'?'b':'a');
/* ---------- формат: картки та кнопки data-fmt ---------- */
const markFmt=()=>$$('#fcards .fc').forEach(c=>c.setAttribute('aria-current',c.dataset.fmt==S.fmt));
document.addEventListener('click',e=>{const a=e.target.closest('[data-fmt]');if(!a)return;set({fmt:a.dataset.fmt,step:0});markFmt();if(a.dataset.fmt=='stay'&&S.out<=S.date)set({out:V3.addDays(S.date,1)},true)});
markFmt();
window.addEventListener('v3fmt',markFmt);on(markFmt);
})();
/* ---------- 03: графік і басейни ---------- */
(()=>{
const {$,$$,S,set,on,KD,img,fdate,sched,parse,iso,MON,addDays}=V3;
const WHO={emerald:'Для тих, хто хоче розслабити спину й ноги в гарячій воді',tap:'Для всієї родини: найбільший термальний басейн комплексу',h2o:'Для компаній, які люблять відпочивати з баром просто у воді',swim:'Для тих, кому лежати нудно: п’ять доріжок по 25 метрів',kids:'Для малечі: плавний спуск і гірка-восьминіг',yin:'Для тих, хто любить контраст гарячої й холодної води',kneipp:'Для любителів контрастних процедур і прогулянки по камінцях'};
const P=KD.POOLS,DOW=['Пн','Вт','Ср','Чт','Пт','Сб','Нд'],MN=['січень','лютий','березень','квітень','травень','червень','липень','серпень','вересень','жовтень','листопад','грудень'];
let cm={y:+S.date.slice(0,4),m:+S.date.slice(5,7)-1},pi=0;
const MIN={y:2026,m:11},MAX={y:2027,m:2};
const closedOn=(d)=>{const s=sched(d);return s?s.closed:null};
function status(id,d){const c=closedOn(d);if(!c)return'unk';return c.includes(id)?'cl':'ok'}
function renderCal(){
 const first=new Date(cm.y,cm.m,1),lead=(first.getDay()+6)%7,days=new Date(cm.y,cm.m+1,0).getDate();let h=`<div class="cm"><button id="cprev" aria-label="Попередній місяць" ${cm.y==MIN.y&&cm.m==MIN.m?'disabled':''}>←</button><b>${MN[cm.m]} ${cm.y}</b><button id="cnext2" aria-label="Наступний місяць" ${cm.y==MAX.y&&cm.m==MAX.m?'disabled':''}>→</button></div><div class="gr">`+DOW.map(x=>`<span>${x}</span>`).join('')+'<span></span>'.repeat(lead);
 for(let i=1;i<=days;i++){const d=cm.y+'-'+V3.pad(cm.m+1)+'-'+V3.pad(i),s=sched(d);h+=`<button class="d${s?' has':''}${s&&s.closed.length?' cl':''}" data-d="${d}" aria-pressed="${d==S.date}" aria-label="${i} ${MON[cm.m]}${s?(s.closed.length?', є профілактика':', працюють усі басейни'):', графік уточнюється'}">${i}</button>`}
 h+=`</div><p class="lg"><span><i></i>Усі басейни</span><span><i class="e"></i>Є профілактика</span><span>Без позначки: графік уточнюється</span></p>`;
 $('#cal').innerHTML=h;
 $('#cprev').onclick=()=>{cm.m--;if(cm.m<0){cm.m=11;cm.y--}renderCal()};$('#cnext2').onclick=()=>{cm.m++;if(cm.m>11){cm.m=0;cm.y++}renderCal()};
 $$('#cal .d').forEach(b=>b.onclick=()=>{const d=b.dataset.d;const p={date:d};if(S.out<=d)p.out=addDays(d,1);set(p)});
}
function renderStat(){
 const s=sched(S.date),dd=parse(S.date),title=dd.getDate()+' '+MON[dd.getMonth()]+' '+dd.getFullYear();let h=`<p class="eyebrow">Обрана дата <span class="demo">Демо</span></p><h3>${title}</h3>`;
 if(s){const n=P.length-s.closed.length;h+=`<p class="hr3">Басейни щодня ${s.hours}</p><span class="tag3${s.closed.length?' warn3':''}">${s.closed.length?'Доступні '+n+' із '+P.length:'Доступні всі '+P.length+' басейнів'}</span>`;
  if(s.closed.length){const names=s.closed.map(id=>P.find(p=>p.id==id).n);h+=`<p>${names.join(', ')} — профілактика. ${altText(s.closed[0])}</p>`}}
 else h+=`<span class="tag3 unk">Графік уточнюється</span><p>Для цієї дати розклад ще не підтверджено. Ми звіримо його з комплексом після показу. Попередньо можна розрахувати вартість.</p>`;
 $('#stat3').innerHTML=h}
function altText(id){const a=P.find(p=>p.id=='tap');return `Поруч відкритий «${a.n}»: ${a.t}.`}
function renderPools(){
 $('#ptabs').innerHTML=P.map((p,i)=>`<button role="tab" id="pt${i}" aria-selected="${i==pi}" class="${status(p.id,S.date)=='cl'?'cl':''}" data-i="${i}">${p.n}</button>`).join('');
 $('#ptrk').innerHTML=P.map((p,i)=>{const st=status(p.id,S.date);const lab=st=='ok'?'Доступний на обрану дату':st=='cl'?'Профілактика на обрану дату':'Графік уточнюється';
  const alt=st=='cl'?`<p class="alt">Відкритий поруч: <button data-alt="tap">Золотий кран здоровʼя</button> (${P.find(x=>x.id=='tap').t})</p>`:'';
  return `<article class="sl" aria-roledescription="слайд" aria-label="${p.n}"><div class="im"><img src="${img(p.ph)}" alt="${p.n}" loading="lazy" decoding="async"></div><div class="in3"><p class="eyebrow">${String(i+1).padStart(2,'0')} / ${P.length}</p><h3>${p.n}</h3><p class="who">${WHO[p.id]}</p><dl><div><dt>Вода</dt><dd>${p.t}</dd></div><div><dt>Глибина</dt><dd>${p.dep}</dd></div>${p.time?`<div><dt>Купатися</dt><dd>${p.time}</dd></div>`:''}</dl><span class="st3 ${st}">${lab}</span>${alt}<div class="acts"><a class="btn" href="#calc" data-fmt="day">Розрахувати вартість <i aria-hidden="true"></i></a><button class="lnk" type="button" data-map="${p.id}">Показати на плані</button></div></div></article>`}).join('');
 $$('#ptabs button').forEach(b=>b.onclick=()=>goTo(+b.dataset.i));
 $$('[data-alt]').forEach(b=>b.onclick=()=>goTo(P.findIndex(p=>p.id==b.dataset.alt)));
 $('#ptrk').scrollTo({left:pi*$('#ptrk').clientWidth,behavior:'auto'});
}
function goTo(i){pi=(i+P.length)%P.length;const t=$('#ptrk');t.scrollTo({left:pi*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});mark()}
function mark(){$$('#ptabs button').forEach((b,i)=>{b.setAttribute('aria-selected',i==pi);if(i==pi)b.scrollIntoView({block:'nearest',inline:'nearest'})})}
let st;$('#ptrk').addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const t=$('#ptrk'),i=Math.round(t.scrollLeft/t.clientWidth);if(i!=pi&&i>=0&&i<P.length){pi=i;mark()}},90)},{passive:true});
$('#pprev').onclick=()=>goTo(pi-1);$('#pnext').onclick=()=>goTo(pi+1);
$('#ptrk').addEventListener('keydown',e=>{if(e.key=='ArrowRight'){e.preventDefault();goTo(pi+1)}if(e.key=='ArrowLeft'){e.preventDefault();goTo(pi-1)}});
const all=()=>{renderCal();renderStat();const t=$('#ptrk').scrollLeft;renderPools();};
all();
let last=S.date;on((s,p)=>{if(p&&p.date&&p.date!=last){last=p.date;cm={y:+p.date.slice(0,4),m:+p.date.slice(5,7)-1};all()}});
$$('[data-sched]').forEach(a=>a.addEventListener('click',()=>{}));
window.addEventListener('resize',()=>{$('#ptrk').scrollTo({left:pi*$('#ptrk').clientWidth,behavior:'auto'})});
window.V3pools={goTo:id=>goTo(P.findIndex(p=>p.id==id))};
})();
