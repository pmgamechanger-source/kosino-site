(()=>{
const {$,$$,S,set,on,fmt}=V3;
/* ---------- 01: А/Б ---------- */
const ab=v=>{$$('.hv').forEach(h=>{const a=h.dataset.v==v;h.classList.toggle('on',a);h.setAttribute('aria-hidden',!a);$$('a',h).forEach(l=>l.tabIndex=a?0:-1)});$$('[data-ab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ab==v));try{localStorage.setItem('kosino.v3.ab',v)}catch(e){}};
$$('[data-ab]').forEach(b=>b.onclick=()=>ab(b.dataset.ab));
let v0='a';try{v0=localStorage.getItem('kosino.v3.ab')||'a'}catch(e){}ab(v0=='b'?'b':'a');
/* ---------- формат: картки та кнопки data-fmt ---------- */
const markFmt=()=>$$('#fcards .fc').forEach(c=>c.setAttribute('aria-current',c.dataset.fmt==S.fmt));
document.addEventListener('click',e=>{const a=e.target.closest('[data-fmt]');if(!a)return;set({fmt:a.dataset.fmt,step:0});markFmt();if(a.dataset.fmt=='stay'&&S.out&&S.out<=S.date)set({out:V3.addDays(S.date,1)},true)});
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
 const days=new Date(cm.y,cm.m+1,0).getDate();
 let h=`<div class="dr-h"><button type="button" id="cprev" aria-label="Попередній місяць" ${cm.y==MIN.y&&cm.m==MIN.m?'disabled':''}>←</button><b>${MN[cm.m]} ${cm.y}</b><button type="button" class="ctod" id="ctoday">Сьогодні</button><button type="button" id="cnext2" aria-label="Наступний місяць" ${cm.y==MAX.y&&cm.m==MAX.m?'disabled':''}>→</button></div><div class="dr-t" role="group" aria-label="Оберіть дату">`;
 for(let i=1;i<=days;i++){const d=cm.y+'-'+V3.pad(cm.m+1)+'-'+V3.pad(i),s=sched(d),w=DOW[(new Date(cm.y,cm.m,i).getDay()+6)%7];
  h+=`<button type="button" class="d${s?' has':''}${s&&s.closed.length?' cl':''}${d==V3.todayIso()?' today':''}" data-d="${d}" aria-pressed="${d==S.date}" aria-label="${d==V3.todayIso()?'Сьогодні, ':''}${i} ${MON[cm.m]}${s?(s.closed.length?', є профілактика':', працюють усі басейни'):', графік уточнюється'}"><i>${w}</i><b>${i}</b><u></u></button>`}
 h+=`</div><p class="lg"><span><em class="g"></em>Усі басейни</span><span><em class="e"></em>Є профілактика</span><span>Без крапки: графік уточнюється</span></p>`;
 $('#cal').innerHTML=h;
 $('#ctoday').onclick=()=>{const d=V3.todayIso(),p={date:d};if(S.out&&S.out<=d)p.out=addDays(d,1);cm={y:+d.slice(0,4),m:+d.slice(5,7)-1};set(p)};
 $('#cprev').onclick=()=>{cm.m--;if(cm.m<0){cm.m=11;cm.y--}renderCal()};$('#cnext2').onclick=()=>{cm.m++;if(cm.m>11){cm.m=0;cm.y++}renderCal()};
 $$('#cal .d').forEach(b=>b.onclick=()=>{const d=b.dataset.d;const p={date:d};if(S.out&&S.out<=d)p.out=addDays(d,1);set(p)});
 const sel=$('#cal .d[aria-pressed=true]'),tr=$('#cal .dr-t');if(sel&&tr)tr.scrollLeft=Math.max(0,sel.offsetLeft-tr.clientWidth/2+sel.clientWidth/2);
}
function renderStat(){
 const s=sched(S.date),dd=parse(S.date),wd=['неділя','понеділок','вівторок','середа','четвер',"пʼятниця",'субота'][dd.getDay()];
 let h=`<p class="eyebrow">Обрана дата <span class="demo">Демо</span></p><div class="bigd"><b>${dd.getDate()}</b><span>${MON[dd.getMonth()]} ${dd.getFullYear()}<br>${wd}</span></div>`;
 if(s){const n=P.length-s.closed.length;h+=`<p class="hr3">Басейни щодня ${s.hours}</p><div class="dots7" aria-hidden="true">${P.map(p=>`<i class="${s.closed.includes(p.id)?'cl':'ok'}" title="${p.n}"></i>`).join('')}</div><span class="tag3${s.closed.length?' warn3':''}">${s.closed.length?'Доступні '+n+' із '+P.length:'Доступні всі '+P.length+' басейнів'}</span>`;
  if(s.closed.length){const names=s.closed.map(id=>P.find(p=>p.id==id).n);h+=`<p class="nt3">${names.join(', ')} — профілактика. ${altText(s.closed[0])}</p>`}}
 else h+=`<div class="dots7" aria-hidden="true">${P.map(()=>'<i class="un"></i>').join('')}</div><span class="tag3 unk">Графік уточнюється</span><p class="nt3">Для цієї дати розклад ще не підтверджено. Ми звіримо його з комплексом після показу. Попередньо можна розрахувати вартість.</p>`;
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
function mark(){window.dispatchEvent(new CustomEvent('v3pool',{detail:P[pi].id}));$$('#ptabs button').forEach((b,i)=>{b.setAttribute('aria-selected',i==pi);if(i==pi)b.scrollIntoView({block:'nearest',inline:'nearest'})})}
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
/* ---------- 05: калькулятор ---------- */
(()=>{
const {$,$$,S,set,on,fmt,calc,syncKids,fdate,addDays,diff,toast}=V3;
const FM=[['day','На один день','Басейни Косино'],['stay','З проживанням','Номер, повний пансіон, басейни, SPA'],['wellness','Wellness','Територія Wellness']];
const pl=(n,a,b,c)=>n%10==1&&n%100!=11?a:[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?b:c;
let step=Math.min(2,S.step||0);
const needDur=()=>S.fmt!='stay';
function valid0(){if(!S.date)return 'Оберіть дату';if(S.fmt=='stay'){if(!S.out)return 'Оберіть дату виїзду';if(diff(S.date,S.out)<1)return 'Виїзд має бути після заїзду'}return ''}
function roomSel(){
 const box=$('#rsel');if(!box)return;const n=(S.out&&S.date)?V3.diff(S.date,S.out):1,to=S.out||addDays(S.date,1);
 const rs=V3.ROOMS.filter(r=>V3.fits(r,S));const cur=rs.find(r=>r.id==S.room);
 const row=r=>{const per=Math.round(V3.roomTotal(r,S.date,to)/Math.max(n,1));return `<span class="ro-n">${r.n}</span><span class="ro-p">${r.cap}${r.area?' · '+r.area:''}</span><span class="ro-c">${fmt(per)} грн<small> / ніч</small></span>`};
 box.innerHTML=`<span class="rlab">Номер</span><button type="button" class="rbtn" id="rbtn" aria-haspopup="listbox" aria-expanded="false">${cur?`<span class="rb-i">${row(cur)}</span>`:`<span class="rb-i"><span class="ro-n">Будь-який підходящий номер</span><span class="ro-p">Покажемо мінімальну ціну</span><span class="ro-c">${rs.length?'від '+fmt(Math.round(Math.min(...rs.map(r=>V3.roomTotal(r,S.date,to)))/Math.max(n,1)))+' грн<small> / ніч</small>':''}</span></span>`}<i aria-hidden="true">⌄</i></button>
 <ul class="rlist" id="rlist" role="listbox" data-lenis-prevent hidden><li role="option" data-r="" aria-selected="${!cur}"><span class="rb-i"><span class="ro-n">Будь-який підходящий номер</span><span class="ro-p">Мінімальна ціна серед підходящих</span></span></li>${rs.map(r=>`<li role="option" data-r="${r.id}" aria-selected="${cur&&cur.id==r.id}"><span class="rb-i">${row(r)}</span></li>`).join('')}</ul>`;
 const bt=$('#rbtn'),ls=$('#rlist'),close=()=>{ls.hidden=true;bt.setAttribute('aria-expanded','false')};
 bt.onclick=e=>{e.stopPropagation();ls.hidden=!ls.hidden;bt.setAttribute('aria-expanded',String(!ls.hidden))};
 $$('li',ls).forEach(li=>li.onclick=()=>{set({room:li.dataset.r},true);roomSel();upd()});
 document.addEventListener('click',function f(e){if(!document.body.contains(box)){document.removeEventListener('click',f);return}if(!box.contains(e.target))close()});
 box.onkeydown=e=>{if(e.key=='Escape'){close();bt.focus()}};
}
function render(){
 syncKids();step=Math.max(0,Math.min(2,step));set({step},true);
 $('#cstep').textContent='Крок '+(step+1)+' з 3';$('#cbar').style.width=((step+1)/3*100)+'%';
 const b=$('#cbody');
 if(step==0){
  b.innerHTML=`<h3>Формат і дати</h3><div class="fopts" role="group" aria-label="Формат">${FM.map(f=>`<button type="button" class="fopt" data-f="${f[0]}" aria-pressed="${S.fmt==f[0]}"><b>${f[1]}</b><span>${f[2]}</span></button>`).join('')}</div>
  <div class="cf">${S.fmt=='stay'?`<label>Заїзд<input type="date" id="cd1" value="${S.date}"></label><label>Виїзд<input type="date" id="cd2" value="${S.out||''}" min="${S.date?addDays(S.date,1):''}"></label>`:`<label>Дата візиту<input type="date" id="cd1" value="${S.date}"></label><div class="lab">Тривалість<div class="opts" id="cdur"><button type="button" data-dur="3" aria-pressed="${S.dur=='3'}">3 години</button><button type="button" data-dur="u" aria-pressed="${S.dur!='3'}">Без обмежень</button></div></div>`}</div>${S.fmt=='stay'?'<div class="rsel" id="rsel"></div>':''}<p class="cerr" id="cerr" role="alert"></p>`;
  if(S.fmt=='stay')roomSel();
  $$('.fopt',b).forEach(x=>x.onclick=()=>{const f=x.dataset.f;const p={fmt:f};if(f=='stay'&&S.out&&S.out<=S.date)p.out=addDays(S.date,1);set(p);render()});
  $('#cd1').onchange=e=>{const p={date:e.target.value};if(S.out&&p.date&&S.out<=p.date)p.out=addDays(p.date,1);set(p);render()};
  const d2=$('#cd2');if(d2)d2.onchange=e=>{set({out:e.target.value},true);upd()};
  $$('[data-dur]',b).forEach(x=>x.onclick=()=>{set({dur:x.dataset.dur},true);$$('[data-dur]',b).forEach(y=>y.setAttribute('aria-pressed',y==x));upd()});
 }else if(step==1){
  const kidsHtml=S.ch?S.kids.slice(0,S.ch).map((k,i)=>{
   if(S.fmt=='day')return `<label class="${k.h==null?'miss':''}">Ріст дитини ${i+1}, см<input type="number" inputmode="numeric" min="40" max="210" data-h="${i}" value="${k.h??''}" placeholder="наприклад, 120"></label>`;
   if(S.fmt=='stay')return `<label class="${k.age==null?'miss':''}">Вік дитини ${i+1}<select data-age="${i}"><option value="">Оберіть</option>${Array.from({length:18},(_,a)=>`<option value="${a}" ${k.age===a?'selected':''}>${a} ${pl(a,'рік','роки','років')}</option>`).join('')}</select></label>`;return ''}).join(''):'';
  b.innerHTML=`<h3>Гості</h3><div class="cf"><div class="lab">Дорослі<div class="stp3"><button type="button" data-g="ad-" aria-label="Менше дорослих">−</button><b id="vad">${S.ad}</b><button type="button" data-g="ad+" aria-label="Більше дорослих">+</button></div></div><div class="lab">Діти<div class="stp3"><button type="button" data-g="ch-" aria-label="Менше дітей">−</button><b id="vch">${S.ch}</b><button type="button" data-g="ch+" aria-label="Більше дітей">+</button></div></div>${kidsHtml?`<div class="kid">${kidsHtml}</div>`:''}</div>${S.ch&&S.fmt=='wellness'?'<p class="note" style="margin-top:14px">Для Wellness діє дитячий тариф, зріст і вік не потрібні.</p>':''}${S.fmt=='day'&&S.ch?'<p class="note" style="margin-top:14px">Діти до 150 см входять безкоштовно.</p>':''}${S.fmt=='stay'?'<p class="note" style="margin-top:14px">Діти від 14 років у демо рахуються як дорослі.</p>':''}<p class="cerr" id="cerr" role="alert"></p>`;
  $$('[data-g]',b).forEach(x=>x.onclick=()=>{const k=x.dataset.g;let p={};if(k=='ad-')p.ad=Math.max(1,S.ad-1);if(k=='ad+')p.ad=Math.min(10,S.ad+1);if(k=='ch-')p.ch=Math.max(0,S.ch-1);if(k=='ch+')p.ch=Math.min(8,S.ch+1);p.touched=true;set(p);syncKids();render()});
  $$('[data-h]',b).forEach(x=>x.oninput=()=>{S.kids[+x.dataset.h].h=x.value===''?null:+x.value;set({},true);x.parentElement.classList.toggle('miss',x.value==='');upd()});
  $$('[data-age]',b).forEach(x=>x.onchange=()=>{S.kids[+x.dataset.age].age=x.value===''?null:+x.value;set({},true);x.parentElement.classList.toggle('miss',x.value==='');upd()});
 }else{
  const c=calc(S);
  if(!c.ok){b.innerHTML=`<h3>Підсумок</h3><p class="cerr">${c.missing.join('. ')}.</p><p class="note">Поверніться назад і доповніть дані.</p>`}
  else{
   const n=c.nights;const sub=S.fmt=='stay'?`${fdate(S.date)} → ${fdate(S.out)}, ${n} ${pl(n,'ніч','ночі','ночей')}, ${S.ad} дор.${S.ch?' + '+S.ch+' діт.':''}`:`${fdate(S.date)}, ${S.dur=='3'?'3 години':'без обмежень'}, ${S.ad} дор.${S.ch?' + '+S.ch+' діт.':''}`;
   b.innerHTML=`<div class="res"><p class="eyebrow">${c.sub} <span class="demo">Демо</span></p><div class="big3" id="tot">${fmt(c.total)}<small>грн</small></div><p class="sub">${sub}</p>${S.fmt=='stay'&&c.rooms.length?`<p class="sub"><b style="color:var(--ink);font-weight:500">Номер «${(c.rooms.find(x=>x.r.id==S.room)||c.rooms[0]).r.n}»</b>${c.picked?': ваш вибір':': мінімальна ціна серед підходящих ('+c.rooms.length+')'}</p>`:''}<details ${innerWidth>860?'open':''}><summary>Розрахунок</summary><ul class="ln">${c.lines.map(l=>`<li><span>${l[0]}</span><b>${l[2]||fmt(l[1])+' грн'}</b></li>`).join('')}</ul>${c.note?`<p class="nt">${c.note}</p>`:''}${c.rooms.length>1?`<div class="rl"><span><b style="color:var(--ink);font-weight:500">Підходящі номери</b></span>${c.rooms.map(x=>`<span>${x.r.n}<b>${fmt(x.tot)} грн</b></span>`).join('')}</div>`:''}</details>
   <div class="ra">${S.fmt=='day'?`<a class="btn" href="#visit">Як доїхати <i></i></a><button class="btn ghost" id="rstay" type="button">А якщо залишитися?</button><a class="btn ghost" href="#myday">Програма дня</a>`:S.fmt=='wellness'?`<button class="btn" type="button" data-call>Замовити дзвінок <i></i></button><a class="btn ghost" href="#visit">Як доїхати</a>`:`<a class="btn" href="/v3/hotel/" id="rpick">Обрати номер <i></i></a><a class="btn ghost" href="#myday">Програма дня</a>`}</div></div>`;
   const rs=$('#rstay');if(rs)rs.onclick=()=>{set({fmt:'stay',out:'',step:0});step=0;render();markFmtGlobal();$('#calc').scrollIntoView({behavior:'smooth'});toast('Дата візиту стала датою заїзду. Оберіть виїзд і вік дітей')}}
 }
 upd();
}
function markFmtGlobal(){window.dispatchEvent(new Event('v3fmt'))}
function upd(){
 const c=calc(S),e=$('#cerr');
 $('#cback').style.visibility=step==0?'hidden':'visible';
 $('#cnext').hidden=step==2;
 let err='';if(step==0)err=valid0();if(step==1&&!c.ok&&S.fmt!='stay'||step==1&&S.fmt=='stay'&&c.missing.some(m=>/^Вік/.test(m)))err='Заповніть: '+c.missing.filter(m=>/^(Ріст|Вік)/.test(m)).join(', ');
 if(e)e.textContent=step==0&&err&&(S.fmt=='stay'&&!S.out)?err:(step==1?err:'');
 $('#cnext').disabled=!!err;
 const tot=c.ok?`${fmt(c.total)}<small>грн</small>`:'—';$('#csum').innerHTML=tot;$('#csum2').innerHTML=c.ok?`<small>Орієнтовно</small>${fmt(c.total)} грн`:`<small>Орієнтовно</small>—`;
 const FN={day:'На один день',stay:'З проживанням',wellness:'Wellness'},nn=S.out&&S.date?diff(S.date,S.out):0;
 const L=[['Формат',FN[S.fmt]],[S.fmt=='stay'?'Заїзд':'Дата',fdate(S.date)]];if(S.fmt=='stay')L.push(['Виїзд',S.out?fdate(S.out)+' · '+nn+' '+pl(nn,'ніч','ночі','ночей'):'оберіть']);else L.push(['Тривалість',S.dur=='3'?'3 години':'без обмежень']);L.push(['Гості',S.ad+' дор.'+(S.ch?' + '+S.ch+' діт.':'')]);
 const dt=$('#cdet');if(dt)dt.innerHTML=L.map(x=>`<li><span>${x[0]}</span><b>${x[1]}</b></li>`).join('');
}
$('#cnext').onclick=()=>{const e=step==0?valid0():'';if(e)return;step++;render();$('#cbox').scrollIntoView({block:'nearest',behavior:'smooth'})};
$('#cback').onclick=()=>{step--;render()};
on((s,p)=>{if(!p)return;if(('date' in p||'out' in p||'fmt' in p)&&step==0&&!(document.activeElement&&document.activeElement.closest('#cbody')))render();else if('fmt' in p||'date' in p){if(step!=2)render();else{step=Math.min(step,2);render()}}});
render();
window.V3calc={render:()=>{step=S.step||0;render()},goStep:n=>{step=n;render()}};
})();
/* ---------- 06: Мій день ---------- */
(()=>{
const {$,$$,S,set,on,KD,img,sched,fdate,addDays,toast}=V3;
const PR={
 kids:{t:'День із дітьми',fmt:'day',ph:['kids','tap','garden'],h:'День із дітьми',n:'Приїзд, діти у воді, перерва, сімейний відпочинок біля води. Один день без поспіху.',st:[
  ['10:00','Приїзд'],['10:15','Дитячий басейн','kids',['Дитячий басейн','Золотий кран здоровʼя']],['11:00','Перерва',,['Перерва','Прогулянка територією']],['11:30','Сімейний відпочинок біля води',,['Сімейний відпочинок біля води','Басейн H₂O з аквабаром']],['12:30','Переодягання'],['13:00','Виїзд']]},
 weekend:{t:'Вихідні удвох',fmt:'stay',ph:['romantic','emerald','charda'],h:'Вихідні удвох',n:'Заселення, термальна вода, Wellness і вечеря в готелі. Наступного ранку спокійний сніданок.',st:[
  ['15:00','Заселення'],['15:30','Термальні басейни','emerald',['Смарагдовий','Золотий кран здоровʼя','Інь-Ян']],['17:00','Wellness',,['Wellness','Королівські сауни']],['19:00','Вечеря в готелі'],['08:30','Сніданок','',null,1],['10:00','Прогулянка дубовим гаєм',,['Прогулянка дубовим гаєм','Ще година в басейні'],1],['11:30','Виїзд',,,1]]},
 me:{t:'Час для себе',fmt:'wellness',ph:['sauna','indoor','massage'],h:'Час для себе',n:'Тиха програма в Wellness: вхід, критий басейн, зона відпочинку й джакузі.',st:[
  ['14:00','Вхід до Wellness'],['14:15','Критий басейн'],['15:00','Зона відпочинку',,['Зона відпочинку','Масаж за записом']],['16:00','Джакузі'],['17:00','Виїзд']]}};
const ORD=['kids','weekend','me'],AUTO={day:'kids',stay:'weekend',wellness:'me'};
let cur=S.prog&&PR[S.prog]?S.prog:'kids';
const poolName=id=>(KD.POOLS.find(p=>p.id==id)||{}).n;
let edit=false;
function stepsOf(k){const sc=sched(S.date),closed=sc?sc.closed:[];const ed=S.edits[k]||{};
 return PR[k].st.map((s,i)=>{let name=s[1],sub='',rp=false;const alts=s[3];if(ed[i]!=null&&alts)name=alts[ed[i]]||name;
  if(s[2]&&(!ed[i])){const pid=s[2];const nm=poolName(pid);if(pid=='kids'){name=nm==name?name:name}
   if(closed.includes(pid)){const rep=KD.POOLS.find(p=>!closed.includes(p.id)&&p.id=='tap');if(k=='weekend'){name='Термальні басейни: '+rep.n;sub=nm+' на профілактиці в цю дату. Замінено на відкритий басейн.';rp=true}else{name=rep.n;sub=nm+' на профілактиці, замінено.';rp=true}}
   else if(k=='weekend'&&!ed[i])name='Термальні басейни: '+nm}
  return {t:s[0],name,sub,rp,alts,day2:!!s[4],i}})}
let act=0;
function render(){
 $$('#dtabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p==cur));
 const P=PR[cur],st=stepsOf(cur);if(act>=st.length)act=0;
 $('#dph').innerHTML=P.ph.map((k,i)=>`<img src="${img(k)}" alt="" loading="lazy" decoding="async" data-i="${i}">`).join('')+`<div class="dchip" aria-live="polite"><b id="dct"></b><span id="dcn"></span></div>`;
 let h=`<h3>${P.h}</h3><p class="dn">${P.n} <span class="demo">Демо</span></p><div class="tl">`,d2=false;
 st.forEach(s=>{if(s.day2&&!d2){d2=true;h+=`<p class="dy eyebrow">Наступного дня</p>`}else if(!s.day2&&s.i==0&&cur=='weekend')h+=`<p class="dy eyebrow">День заїзду</p>`;
  h+=`<div class="st" tabindex="0" data-i="${s.i}"><time>${s.t}</time><span class="nm">${s.name}${s.sub?`<span class="sb ${s.rp?'rp':''}">${s.sub}</span>`:''}</span>${edit&&s.alts?`<select data-e="${s.i}" aria-label="Замінити: ${s.t}">${s.alts.map((a,j)=>`<option value="${j}" ${(S.edits[cur]||{})[s.i]==j||(S.edits[cur]||{})[s.i]==null&&j==0?'selected':''}>${a}</option>`).join('')}</select>`:''}</div>`});
 $('#dpl').innerHTML=h+'</div>';
 const setAct=i=>{act=i;const s=st[i]||st[0];$$('#dpl .st').forEach(x=>x.classList.toggle('on',+x.dataset.i==s.i));const k=Math.min(P.ph.length-1,Math.floor(i*P.ph.length/st.length));$$('#dph img').forEach((im,j)=>im.classList.toggle('on',j==k));$('#dct').textContent=s.t;$('#dcn').textContent=s.name.replace(/^Термальні басейни: /,'')};
 $$('#dpl .st').forEach((x,i)=>{['mouseenter','focus','click'].forEach(ev=>x.addEventListener(ev,()=>setAct(i)))});
 setAct(act);
 $$('#dpl select').forEach(x=>{x.onclick=e=>e.stopPropagation();x.onchange=()=>{const e={...S.edits};e[cur]={...(e[cur]||{}),[x.dataset.e]:+x.value};set({edits:e},true);render()}});
 $('#dedit').textContent=edit?'Готово':'Змінити програму';$('#dedit').setAttribute('aria-pressed',edit);
 $('#dnote').textContent='Час і склад програми орієнтовні. Рекомендація «'+P.t+'» розраховується у форматі «'+({day:'На один день',stay:'З проживанням',wellness:'Wellness'})[P.fmt]+'».'}
$('#dtabs').innerHTML=ORD.map(k=>`<button type="button" role="tab" data-p="${k}" aria-selected="false"><b>${PR[k].t}</b><span>${({day:'На один день · 3 години',stay:'З проживанням · вихідні',wellness:'Wellness · для себе'})[PR[k].fmt]}</span></button>`).join('');
$$('#dtabs button').forEach(b=>b.onclick=()=>{cur=b.dataset.p;edit=false;act=0;set({prog:cur},true);render()});
$('#dedit').onclick=()=>{edit=!edit;render()};
$('#dcalc').onclick=()=>{const P=PR[cur];const p={fmt:P.fmt,prog:cur,step:0};
 if(P.fmt=='stay'){if(!S.out||S.out<=S.date)p.out=addDays(S.date,1)}else{p.dur='3'}
 if(!S.touched){p.ad=cur=='me'?1:2;p.ch=cur=='kids'?1:0;if(!p.ch)p.kids=[]}
 set(p);V3calc.goStep(0);document.querySelector('#calc').scrollIntoView({behavior:'smooth'});toast('Програму «'+P.t+'» перенесено в калькулятор')};
on((s,p)=>{if(!p)return;if('fmt' in p&&AUTO[p.fmt]&&!('prog' in p)&&cur!=AUTO[p.fmt]){cur=AUTO[p.fmt];set({prog:cur},true);edit=false;render()}else if('date' in p)render()});
render();
})();
/* ---------- 07-12 ---------- */
(()=>{
const {$,$$,S,set,on,KD,fdate,parse,MON}=V3;
const summer=d=>{const m=parse(d).getMonth()+1;return m>=6&&m<=8};
function aqua(){const ok=summer(S.date),c=$('#aqchip');c.textContent=ok?'Відкрито':'Працює влітку';c.classList.toggle('open',ok);
 $('#aqs').textContent=ok?`На обрану дату (${fdate(S.date)}) аквапарк відкритий. Перевірте години в день візиту. Демо.`:`На обрану дату (${fdate(S.date)}) аквапарк не працює: сезон триває влітку. Відкриття влітку 2027.`}
function food(){const ok=summer(S.date),stay=S.fmt=='stay';
 $('#fnote').textContent=stay?'У форматі «З проживанням» харчування за повним пансіоном проходить в Iváncsó Birtok («Чарда»). Бари й літні заклади працюють за сезоном.':'Iváncsó Birtok («Чарда») працює для гостей готелю. Лобі-бар відкритий для всіх, а літні заклади працюють лише влітку.';
 $('#fgrid').innerHTML=KD.FOOD.slice(0,3).concat(KD.FOOD.slice(3)).filter((x,i)=>i<3||x.seasonal).slice(0,3).map(f=>{
  let tag='',off=false;if(f.id=='ivan'){tag=stay?'<span class="tag">У повному пансіоні</span>':'<span class="tag no">Лише для гостей готелю</span>';off=!stay}
  else if(f.seasonal&&!ok){tag='<span class="tag no">Працює влітку</span>';off=true}else if(f.seasonal)tag='<span class="tag">Відкрито в сезон</span>';
  return `<article class="${off?'off':''}"><div class="im"><img src="${V3.img(f.ph)}" alt="${f.n}" loading="lazy"></div>${tag}<h3>${f.n}</h3><p class="tm">${f.hs}</p><p>${f.d}</p></article>`}).join('')}
/* вода: автозапуск при появі в екрані */
(()=>{const sh=$('#shaft'),rb=$('#wgo');if(!sh)return;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fm=n=>Math.round(n).toLocaleString('uk-UA').replace(/\u00a0/g,' ');
 const el=id=>document.getElementById(id),D=el('sdep'),T=el('stmp'),SN=el('sn');let tl=null,started=false;
 const fin=()=>{gsap&&gsap.killTweensOf('#wsvg *');el('cpr').setAttribute('height',520);el('wat').setAttribute('y',70);el('wat').setAttribute('height',520);el('glow').style.opacity=1;el('bit').style.opacity=0;el('jet').style.opacity=1;el('gut').style.opacity=1;el('steam').style.opacity=.5;D.textContent='1 200';T.textContent='38';SN.textContent='Вода піднялась гарячою: 37–38 °C.'};
 function reset(){gsap.killTweensOf('#wsvg *');gsap.set('#cpr',{attr:{height:0}});gsap.set('#wat',{attr:{y:590,height:0}});gsap.set('#glow,#jet,#gut,#steam,#bub',{opacity:0});gsap.set('#bit',{y:0,opacity:1});D.textContent='0';T.textContent='0';gsap.set('#pool',{attr:{y:56,height:12}})}
 function play(){if(rm||!window.gsap){fin();return}reset();rb.hidden=true;const o={d:0,t:0};SN.textContent='Буріння: свердловина йде вниз…';
  const SC=innerWidth>860&&window.ScrollTrigger;tl=gsap.timeline(SC?{paused:true}:{onComplete:()=>{rb.hidden=false}});
  tl.to(o,{d:1200,duration:4.2,ease:'power1.inOut',onUpdate:()=>{D.textContent=fm(o.d)}},0)
   .to('#bit',{y:520,duration:4.2,ease:'power1.inOut'},0).to('#cpr',{attr:{height:520},duration:4.2,ease:'power1.inOut'},0)
   .to('#teeth',{scaleX:-1,transformOrigin:'0px 0px',duration:.07,repeat:59,yoyo:true,ease:'none'},0)
   .to('#spk circle',{scale:1.9,opacity:.1,transformOrigin:'center',duration:.3,repeat:13,stagger:.05,ease:'none'},0)
   .to('#glow',{opacity:1,duration:1.4,ease:'power2.in'},2.8)
   .add(()=>{SN.textContent='Знайшли термальний горизонт. Вода йде вгору…'},4.2)
   .to('#bit',{opacity:0,duration:.4},4.2)
   .to('#wat',{attr:{y:70,height:520},duration:3.2,ease:'power2.inOut'},4.4)
   .to('#bub',{opacity:1,duration:.4},4.5)
   .to(o,{t:38,duration:3.2,ease:'power2.inOut',onUpdate:()=>{T.textContent=Math.round(o.t)}},4.4)
   .to('#glow',{opacity:.7,duration:.8,ease:'sine.inOut'},7.6)
   .add(()=>{SN.textContent='Вода піднялась гарячою: 37–38 °C.'},7.6)
   .to('#gut',{opacity:1,duration:.5},7.4).to('#jet',{opacity:1,duration:.4},7.4).to('#pool',{attr:{y:52,height:16},duration:1.2,ease:'power2.out'},7.6)
   .to('#steam',{opacity:.6,duration:1},7.6);
  if(SC){window.V3wst&&window.V3wst.kill();const sec=document.getElementById('water');let loops=false;
   window.V3wst=ScrollTrigger.create({trigger:sec,start:'top top',end:'+=170%',pin:true,scrub:.6,animation:tl,anticipatePin:1,onUpdate:s=>{if(s.progress>.55&&!loops){loops=true;gsap.to('#glow',{opacity:.45,duration:1.2,yoyo:true,repeat:-1,ease:'sine.inOut'})}if(s.progress>.97)rb.hidden=true}});
   rb.hidden=true}
  gsap.utils.toArray('#bub circle').forEach((c,i)=>gsap.fromTo(c,{attr:{cy:590}},{attr:{cy:70},duration:2.2+i*.35,repeat:-1,ease:'none',delay:4.5+i*.4}));
  gsap.utils.toArray('#jet circle').forEach((c,i)=>gsap.to(c,{y:-10-i*2,opacity:.2,duration:.9,repeat:-1,yoyo:true,delay:7.4+i*.1,ease:'sine.inOut'}));
  gsap.utils.toArray('#steam circle').forEach((c,i)=>gsap.fromTo(c,{y:0,scale:.7},{y:-38,scale:1.6,duration:3+i*.4,repeat:-1,ease:'sine.out',delay:i*.5}))}
 rb.onclick=play;
 if(innerWidth>860&&window.ScrollTrigger&&!rm){started=true;play();addEventListener('load',()=>ScrollTrigger.refresh())}else if('IntersectionObserver' in window){new IntersectionObserver((e,io)=>{if(e[0].isIntersecting&&!started){started=true;play();io.disconnect()}},{threshold:.35}).observe(sh)}else{started=true;play()}
 window.V3water={play,fin};
})();
/* карта */
const PIN=[['hotel','Grand Hotel',370,215,'П’ятизірковий готель серед дубового гаю. Басейни й SPA входять у проживання.'],['yin','Інь-Ян',285,395,'Дві ванни поруч: +40 і +10 °C.'],['h2o','H₂O з аквабаром',450,300,'Басейн з аквабаром, коктейлі прямо у воді (улітку).'],['kids','Дитячий басейн',573,238,'+31 °C, глибина 40 см, гірка-восьминіг.'],['tap','Золотий кран здоровʼя',668,330,'+38 °C, найбільший термальний басейн.'],['swim','Плавальний',1235,470,'Пʼять доріжок по 25 метрів.']];
let msel=null;const PINSVG='<svg viewBox="0 0 40 50" aria-hidden="true"><path d="M20 48S3 30 3 18a17 17 0 0 1 34 0c0 12-17 30-17 30Z"/><circle cx="20" cy="18" r="6"/></svg>';
$('#mw').insertAdjacentHTML('beforeend',PIN.map(p=>`<button type="button" class="pin" data-id="${p[0]}" aria-label="${p[1]}" aria-pressed="false" style="left:${p[2]/14.48}%;top:${p[3]/8.17}%">${PINSVG}</button>`).join(''));
$('#mchips').innerHTML=PIN.map(p=>`<button type="button" data-id="${p[0]}" aria-pressed="false">${p[1]}</button>`).join('');
function pick(id,scroll){const i=PIN.findIndex(p=>p[0]==id);const h=$('#mhint');
 if(i<0){msel=null;$$('#mchips button,.pin').forEach(x=>x.setAttribute('aria-pressed',false));$('#tip').classList.remove('on');const p=KD.POOLS.find(x=>x.id==id);h.textContent=(p?p.n:'Цей об’єкт')+': точку на плані буде додано після уточнення розташування. Демо.';return}
 msel=id;$$('#mchips button,.pin').forEach(x=>x.setAttribute('aria-pressed',x.dataset.id==id));const t=PIN[i],T=$('#tip'),w=$('#mw').offsetWidth,hw=T.offsetWidth/2+12,x=t[2]/14.48/100*w;
 T.innerHTML=`<h3>${t[1]}</h3><p>${t[4]}</p>`;T.style.left=Math.max(hw,Math.min(w-hw,x))+'px';T.style.top=t[3]/8.17+'%';T.classList.add('on');h.textContent=t[1]+': '+t[4];
 const mv=$('#mv');if(mv.scrollWidth>mv.clientWidth+4)mv.scrollTo({left:x-mv.clientWidth/2,behavior:'smooth'});
 if(scroll)document.querySelector('#map').scrollIntoView({behavior:'smooth'})}
document.addEventListener('click',e=>{const a=e.target.closest('.pin,#mchips button');if(a){pick(a.dataset.id);return}const m=e.target.closest('[data-map]');if(m)pick(m.dataset.map,true)});
window.addEventListener('v3pool',e=>{if(!msel||PIN.some(p=>p[0]==e.detail))pick(e.detail)});
on((s,p)=>{if(!p)return;if('date' in p){aqua();food()}if('fmt' in p){food();if(p.fmt=='stay')pick('hotel')}});
aqua();food();
})();
