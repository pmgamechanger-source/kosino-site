(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const K=KD,uah=K.uah;
if(/[?&]embed=1/.test(location.search))document.body.classList.add('embed');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LS='kosino.escape.v1';
const D0={from:'',to:'',day:0,ad:2,ch:0,room:'',pools:[],pass:'h3',spa:[],wt:'h3',food:[],ny:0,note:'',name:''};
let S={...D0},step=0,maxS=0,fin=false,vm={y:0,m:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
const hh=location.hash.match(/^#e=(.+)$/);if(hh){try{Object.assign(S,JSON.parse(decodeURIComponent(escape(atob(hh[1])))));fin=true}catch(e){}}
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2800)};
/* ---------- dates ---------- */
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=s=>s?new Date(s+'T12:00:00'):null;
const today=()=>{const d=new Date();d.setHours(12,0,0,0);return d};
const MN=['січень','лютий','березень','квітень','травень','червень','липень','серпень','вересень','жовтень','листопад','грудень'];
const fd=(s,o)=>pd(s)?pd(s).toLocaleDateString('uk-UA',o||{day:'numeric',month:'long'}):'';
const nights=()=>S.day||!S.from||!S.to?0:Math.max(0,Math.round((pd(S.to)-pd(S.from))/864e5));
const nightList=()=>{const a=[],n=nights();for(let i=0;i<n;i++){const d=new Date(pd(S.from));d.setDate(d.getDate()+i);a.push(d)}return a};
const idx=d=>{const m=d.getMonth()+1,x=d.getDate();if((m==12&&x==31)||(m==1&&x==1))return 1;if(m==1&&(x==3||x==4))return 2;if(m==1&&x==2)return -1;return 0};
const isHol=d=>{const m=d.getMonth()+1,x=d.getDate();return(m==12&&x==31)||(m==1&&x<=5)};
const gTxt=()=>S.ad+' '+(S.ad==1?'дорослий':'дорослих')+(S.ch?`, ${S.ch} ${S.ch==1?'дитина':S.ch<5?'дитини':'дітей'}`:'');
/* ---------- pricing (same rules as the calculator on the website) ---------- */
const room=()=>K.ROOMS.find(r=>r.id==S.room);
const fits=r=>{const xa=Math.max(0,S.ad-r.ad),xc=Math.max(0,S.ch-r.ch);return xa<=r.xa&&xc<=r.xc?'':xa>r.xa?'Забагато дорослих для цього номера':'Забагато дітей для цього номера'};
function calc(){
 const L=[],warn=[];let sum=0;const n=nights(),r=room();
 if(n&&r){let t=0;const xa=Math.max(0,S.ad-r.ad),xc=Math.max(0,S.ch-r.ch);
  nightList().forEach(d=>{const i=idx(d);if(i<0){warn.push('Ніч 02.01 у прайсі не вказана: у суму не входить, уточніть телефоном.');return}t+=r.p[i]+xa*K.EXTRA.ad[i]+xc*K.EXTRA.ch[i]});
  sum+=t;L.push([`${r.n}, ${n} ${n==1?'доба':n<5?'доби':'діб'}`,t]);
  if(xa||xc)L.push([`Додаткові місця: ${xa?xa+' дорослих':''}${xa&&xc?', ':''}${xc?xc+' дітей':''}`,null]);
  L.push(['Басейни, SPA і повний пансіон включено',null]);warn.push('Туристичний збір '+String(K.TAX).replace('.',',')+' грн з особи за добу сплачується окремо.')}
 else if(!n&&S.from){ // day visit
  const hasPool=S.pools.length>0,hasW=S.spa.includes('wellness');
  if(hasPool){const a=S.pass=='h3'?K.TICKET.pool.h3.ad:K.TICKET.pool.free.ad,t=S.ad*a;sum+=t;L.push([`Квитки в басейни: ${S.ad} × ${uah(a)} грн`+(S.ch?` (діти до 150 см безкоштовно)`:''),t])}
  if(hasW){const T=S.wt=='h3'?K.TICKET.wellness.h3:K.TICKET.wellness.free,t=S.ad*T.ad+S.ch*T.ch;sum+=t;L.push([`Територія Wellness (${S.wt=='h3'?'3 години':'без обмежень'})`,t])}}
 S.spa.filter(x=>x!='wellness'||(n&&r)).forEach(id=>{const s=K.SPA.find(x=>x.id==id);if(id=='wellness'&&!(n&&r))return;L.push([s.n+(id=='wellness'?' (гостям готелю безкоштовно)':''),id=='wellness'?0:null,'ціну уточнюйте'])});
 S.food.forEach(id=>L.push([K.FOOD.find(x=>x.id==id).n,null,'ціну уточнюйте']));
 if(S.ny)L.push(['Новорічна вечеря',null,'оплачується при заселенні, вартість уточнюйте']);
 return{L,sum,warn}}
/* ---------- steps ---------- */
const ST=[['Візит','Ваш візит','garden'],['Проживання','Проживання','royal'],['Термальні води','Термальні води','tap'],['SPA','SPA & Wellness','massage'],['Їжа','Ресторани й бари','charda'],['Додатково','Особливий візит','terrace']];
const pg=$('#pg');pg.innerHTML='<b class="fl"></b>';ST.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<i>${i+1}</i><span>${s[0]}</span>`;b.onclick=()=>go(i);pg.append(b)});
const body=$('#body');
function valid(){
 if(step==0){if(!S.from)return'Оберіть дату приїзду';if(!S.day&&!S.to)return'Оберіть дату виїзду або «Без ночівлі»'}
 if(step==1&&nights()&&!S.room)return'Оберіть номер';
 return''}
function go(n){if(n>maxS&&n>step)return;step=n;fin=false;render()}
$('#nx').onclick=()=>{const v=valid();if(v){toast(v);return}if(step==5){fin=true;maxS=5;render();scrollTo({top:0});return}maxS=Math.max(maxS,step+1);step++;render();$('.pane').scrollIntoView({behavior:calm?'auto':'smooth'})};
$('#bk').onclick=()=>{if(step>0){step--;render()}};
/* views */
function vCal(){
 const mk=(y,m)=>{const f=new Date(y,m,1),ld=new Date(y,m+1,0).getDate(),off=(f.getDay()+6)%7;let h=`<div class="cal"><h4>${MN[m]} ${y}</h4><div class="gr">`+['пн','вт','ср','чт','пт','сб','нд'].map(d=>`<span class="wd">${d}</span>`).join('')+'<span></span>'.repeat(off);
  for(let d=1;d<=ld;d++){const dt=new Date(y,m,d,12),s=iso(dt),past=dt<today()&&iso(dt)!=iso(today());let c='cd';if(s==S.from)c+=' st1';if(s==S.to&&!S.day)c+=' en';if(S.from&&S.to&&!S.day&&s>S.from&&s<S.to)c+=' rg';if(isHol(dt))c+=' hol';
   h+=`<button type="button" class="${c}" data-d="${s}" ${past?'disabled':''} aria-label="${fd(s,{day:'numeric',month:'long',year:'numeric'})}">${d}</button>`}
  return h+'</div></div>'};
 const y2=vm.m==11?vm.y+1:vm.y,m2=(vm.m+1)%12,t=today();
 return`<div class="st"><p class="eb">Крок 1</p><h2>Коли ви приїдете?</h2><p class="lead">Оберіть дати: натисніть день приїзду, потім день виїзду. Або відвідайте Косино на один день.</p>
 <div class="cn"><button id="cpv" aria-label="Попередній місяць" ${vm.y==t.getFullYear()&&vm.m==t.getMonth()?'disabled':''}>←</button><span class="note">${S.from?fd(S.from)+(S.to&&!S.day?' → '+fd(S.to)+' · '+nights()+' ноч.':S.day?' · одноденний візит':''):'Дати не обрано'}</span><button id="cnx" aria-label="Наступний місяць">→</button></div>
 <div class="cals">${mk(vm.y,vm.m)}${innerWidth>900?mk(y2,m2):''}</div>
 <p class="legend"><i></i>Святкові дні 31.12–05.01: діють окремі тарифи</p>
 <label class="tgl"><input type="checkbox" id="day" ${S.day?'checked':''}> Без ночівлі: один день у Косино</label>
 <div class="guests"><div class="gb"><div><b>Дорослі</b><small>від 15 років</small></div><div class="stp" data-k="ad"><button aria-label="Менше дорослих">−</button><output>${S.ad}</output><button aria-label="Більше дорослих">+</button></div></div>
 <div class="gb"><div><b>Діти</b><small>до 14 років</small></div><div class="stp" data-k="ch"><button aria-label="Менше дітей">−</button><output>${S.ch}</output><button aria-label="Більше дітей">+</button></div></div></div></div>`}
function vRoom(){
 if(!nights())return`<div class="st"><p class="eb">Крок 2</p><h2>Без ночівлі</h2><p class="lead">Ви плануєте одноденний візит, тож проживання не потрібне. Якщо хочете залишитися, поверніться на крок 1 й оберіть дату виїзду.</p><button class="btn" id="bk1">Обрати дати</button></div>`;
 return`<div class="st"><p class="eb">Крок 2</p><h2>Де ви зупинитесь</h2><p class="lead">${gTxt()}, ${nights()} ${nights()==1?'ніч':'ночі'}. У вартості: ${K.INCLUDED.join(', ')}.</p><div class="cards">`+K.ROOMS.map(r=>{const bad=fits(r),i=nightList().length?Math.max(0,idx(nightList()[0])):0;return`<button class="cc" data-r="${r.id}" aria-pressed="${S.room==r.id}" ${bad?'disabled':''}><div class="im"><img src="${K.img(r.ph)}" alt="" loading="lazy"></div><span class="ck">✓</span><div class="tx"><b>${r.n}</b><p>${r.d}</p><div class="mt"><span>${r.area}</span><span>${r.ad} дорослих${r.ch?' + '+r.ch+' дітей':''}</span></div><div class="pr">від ${uah(r.p[i])} грн <small style="font:400 13px var(--fs);color:var(--soft)">за добу</small></div>${bad?`<span class="bad">${bad}</span>`:''}</div></button>`}).join('')+`</div><p class="note" style="margin-top:14px">Інші категорії номерів дивіться на kosino.ua/hotel.</p></div>`}
function vPools(){
 const day=!nights();
 return`<div class="st"><p class="eb">Крок 3</p><h2>Термальні води</h2><p class="lead">Сім басейнів із різним настроєм. Оберіть ті, які хочете спробувати.${nights()?' Для гостей готелю басейни вже у вартості.':''}</p>
 ${day?`<div class="seg" id="pas"><button data-v="h3" aria-pressed="${S.pass=='h3'}">3 години · ${uah(K.TICKET.pool.h3.ad)} грн</button><button data-v="free" aria-pressed="${S.pass=='free'}">Без обмежень · ${uah(K.TICKET.pool.free.ad)} грн</button></div>`:''}
 <div class="cards">`+K.POOLS.map(p=>`<button class="cc" data-p="${p.id}" aria-pressed="${S.pools.includes(p.id)}"><div class="im"><img src="${K.img(p.ph)}" alt="" loading="lazy"></div><span class="ck">✓</span><div class="tx"><b>${p.n}</b><p>${p.d}</p><div class="mt"><span>${p.t}</span><span>глибина ${p.dep}</span>${p.time?`<span>${p.time}</span>`:''}</div></div></button>`).join('')+'</div></div>'}
function vSpa(){
 const day=!nights();
 return`<div class="st"><p class="eb">Крок 4</p><h2>SPA &amp; Wellness</h2><p class="lead">Парні, сауни та масаж одразу після басейну.</p>
 ${day&&S.spa.includes('wellness')?`<div class="seg" id="wts"><button data-v="h3" aria-pressed="${S.wt=='h3'}">3 години</button><button data-v="free" aria-pressed="${S.wt=='free'}">Без обмежень</button></div>`:''}
 <div class="cards">`+K.SPA.map(s=>`<button class="cc" data-s="${s.id}" aria-pressed="${S.spa.includes(s.id)}"><div class="im"><img src="${K.img(s.ph)}" alt="" loading="lazy"></div><span class="ck">✓</span><div class="tx"><b>${s.n}</b><p>${s.d}</p><div class="mt"><span>${s.hs}</span></div><div class="pr" style="font-size:16px;color:var(--soft)">${s.id=='massage'||s.id=='sauna'?'Ціну уточнюйте':(day?'':'Безкоштовно для гостей готелю')}</div></div></button>`).join('')+'</div></div>'}
function vFood(){
 return`<div class="st"><p class="eb">Крок 5</p><h2>Де поїсти</h2><p class="lead">${nights()?'Повний пансіон входить у вартість проживання.':''} Додайте бари й ресторани, які хочете відвідати.</p><div class="cards">`+K.FOOD.map(f=>`<button class="cc" data-f="${f.id}" aria-pressed="${S.food.includes(f.id)}"><div class="im"><img src="${K.img(f.ph)}" alt="" loading="lazy"></div><span class="ck">✓</span>${f.seasonal?'<span class="tg">Улітку</span>':''}<div class="tx"><b>${f.n}</b><p>${f.d}</p><div class="mt"><span>${f.hs}</span></div></div></button>`).join('')+'</div></div>'}
function vExtra(){
 const ny=nightList().some(d=>idx(d)==1);
 return`<div class="st"><p class="eb">Крок 6</p><h2>Особливий візит</h2><p class="lead">Лише те, що справді є у Косино. Особливий привід просто напишіть нам: ми врахуємо побажання.</p>
 <div class="cards one">${ny?`<button class="cc" id="ny" aria-pressed="${!!S.ny}"><div class="tx"><b>Новорічна вечеря</b><p>Для заїзду на новорічні дати. Оплачується при заселенні, вартість уточнюйте.</p></div><span class="ck">✓</span></button>`:''}
 <div class="cc" style="cursor:default"><div class="tx"><b>Для родин</b><p>Дитячий басейн з гіркою-восьминогом, дитячий клуб (для гостей готелю включено). Діти до 150 см у басейнах безкоштовно.</p></div></div>
 <div class="cc" style="cursor:default"><div class="tx"><b>${K.AQUA.n}</b><p>${K.AQUA.d}</p></div></div></div>
 <label class="fld"><span>Ваше ім’я для запрошення</span><input class="in" id="nm" maxlength="30" value="${S.name.replace(/"/g,'&quot;')}" placeholder="Як вас звати"></label>
 <label class="fld"><span>Привід і побажання</span><textarea class="in" id="nt" rows="3" maxlength="300" placeholder="Наприклад, річниця або день народження">${S.note}</textarea></label>
 <p class="note" style="margin-top:14px">Побажання не є замовленням: бронювання підтверджується лише через бронювання на kosino.ua.</p></div>`}
const VIEWS=[vCal,vRoom,vPools,vSpa,vFood,vExtra];
function vFinal(){
 const r=room(),c=calc(),n=nights(),pl=S.pools.map(id=>K.POOLS.find(p=>p.id==id)),sp=S.spa.map(id=>K.SPA.find(p=>p.id==id)),fd_=S.food.map(id=>K.FOOD.find(p=>p.id==id));
 const hero=r?K.img(r.ph):K.img(pl[0]?pl[0].ph:'tap'),all=[...pl.map(x=>[x.n,x.t+', '+x.dep,x.ph]),...sp.map(x=>[x.n,x.hs,x.ph]),...fd_.map(x=>[x.n,x.hs,x.ph])];
 return`<div class="fin"><div class="fa noprint"><button class="btn" id="ed">← Змінити</button></div>
 <article class="inv"><div class="hd"><img src="${hero}" alt=""><div><p class="eb">Запрошення · Косино, Закарпаття</p><h1>Your Kosino Escape</h1></div></div>
 <div class="bd"><div class="meta"><div><small>Для</small><b>${S.name||'Вас'}</b></div><div><small>Дати</small><b>${S.from?fd(S.from)+(n?' — '+fd(S.to):''):'—'}</b></div><div><small>Гості</small><b>${gTxt()}</b></div></div>
 ${r?`<div class="rm"><img src="${K.img(r.ph)}" alt=""><div><p class="eb">Проживання · ${n} ${n==1?'ніч':'ночі'}</p><h3>${r.n}</h3><p class="lead">${r.d} ${r.area}. У вартості: ${K.INCLUDED.join(', ')}.</p></div></div>`:`<div><p class="eb">Формат</p><h3>Один день у Косино</h3></div>`}
 ${all.length?`<div><p class="eb" style="margin-bottom:12px">Ваш план</p><div class="ex">${all.map(a=>`<figure><img src="${K.img(a[2])}" alt=""><figcaption>${a[0]}<small>${a[1]}</small></figcaption></figure>`).join('')}</div></div>`:''}
 ${S.note?`<div><p class="eb">Побажання</p><p class="lead">${S.note.replace(/</g,'&lt;')}</p></div>`:''}
 <div><p class="eb" style="margin-bottom:8px">Розрахунок</p>${c.L.map(l=>`<div style="display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-bottom:1px solid var(--line);font-size:15px"><span>${l[0]}</span><b style="font-weight:500;white-space:nowrap">${l[1]==null?(l[2]||'включено'):l[1]===0?'безкоштовно':uah(l[1])+' грн'}</b></div>`).join('')}</div>
 <div class="tot"><div><p class="eb">Орієнтовна вартість</p><small class="note">Це оцінка за тарифами сайту, а не підтверджене бронювання</small></div><b>${uah(c.sum)} грн</b></div>
 ${c.warn.map(w=>`<p class="note">${w}</p>`).join('')}</div></article>
 <div class="fa noprint"><a class="btn p" ${nights()?`href="${K.BOOK}" target="_blank" rel="noopener"`:`href="tel:${K.TEL_POOL}"`}>${nights()?'Перейти до бронювання':'Зателефонувати: 067 903 55 00'}</a><button class="btn" id="shr">Поділитися</button><button class="btn" id="prt">Друк / PDF</button></div>
 <p class="note noprint">Ця сторінка нічого не резервує. Номер і дати потрібно підтвердити в системі бронювання або за телефоном 067 907 55 00.</p></div>`}
/* ---------- render ---------- */
function summary(){
 const c=calc(),r=room(),n=nights();
 const rows=[['Дати',S.from?fd(S.from)+(n?' — '+fd(S.to)+' · '+n+' ноч.':' · 1 день'):'ще не обрано'],['Гості',gTxt()],['Проживання',r?r.n:n?'не обрано':'без ночівлі']];
 if(S.pools.length)rows.push(['Басейни',S.pools.map(id=>K.POOLS.find(p=>p.id==id).n).join(', ')]);
 if(S.spa.length)rows.push(['SPA',S.spa.map(id=>K.SPA.find(p=>p.id==id).n).join(', ')]);
 if(S.food.length)rows.push(['Їжа',S.food.map(id=>K.FOOD.find(p=>p.id==id).n).join(', ')]);
 if(S.ny)rows.push(['Додатково','Новорічна вечеря']);
 $('#sum').innerHTML=`<h3>Ваш візит</h3><dl>${rows.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><div class="tt"><div><small>Орієнтовно, не бронювання</small></div><b id="tv">${uah(c.sum)} грн</b></div>`;
 $('#mtot').textContent=uah(c.sum)+' грн';tot(c.sum)}
let _t=0,_r=0;function tot(v){const el=$('#tv');if(!el)return;if(calm){_t=v;return}const from=_t;_t=v;cancelAnimationFrame(_r);const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/500),e=1-Math.pow(1-k,3);el.textContent=uah(from+(v-from)*e)+' грн';k<1&&(_r=requestAnimationFrame(f))};_r=requestAnimationFrame(f)}
function visual(){const im=$('#vimg'),src=K.img(ST[step][2]);if(im.dataset.s!=src){im.classList.add('sw');setTimeout(()=>{im.src=src;im.dataset.s=src;im.classList.remove('sw')},calm?0:300)}$('#vst').textContent='Крок '+(step+1);$('#vtt').textContent=ST[step][1]}
function render(){
 $('#app').style.display=fin?'none':'';$('.mbar').style.display=fin?'none':'';
 let f=$('.fin');f&&f.remove();
 if(fin){document.body.insertAdjacentHTML('beforeend',vFinal());$('#ed').onclick=()=>{fin=false;history.replaceState(null,'',location.pathname+location.search);render()};
  $('#prt').onclick=()=>print();
  $('#shr').onclick=async()=>{const l=location.origin+location.pathname+'#e='+btoa(unescape(encodeURIComponent(JSON.stringify(S))));try{if(navigator.share){await navigator.share({title:'Your Kosino Escape',url:l});return}}catch(e){if(e.name=='AbortError')return}try{await navigator.clipboard.writeText(l);toast('Посилання скопійовано')}catch(e){prompt('Скопіюйте посилання',l)}};save();return}
 body.innerHTML=VIEWS[step]();visual();summary();bind();
 $$('#pg button').forEach((b,i)=>{b.classList.toggle('on',i==step);b.classList.toggle('done',i<step);b.disabled=i>maxS});pg.style.setProperty('--p',step/5);
 $('#bk').disabled=step==0;$('#nx').textContent=step==5?'Створити запрошення':'Далі';$('#hint').textContent=valid();save()}
function bind(){
 $$('.cd').forEach(b=>b.onclick=()=>{const s=b.dataset.d;if(S.day){S.from=s;S.to=''}else if(!S.from||S.to){S.from=s;S.to=''}else if(s<=S.from){S.from=s}else{S.to=s}if(S.room&&!nights())S.room='';render()});
 const pv=$('#cpv');if(pv){pv.onclick=()=>{vm.m--;if(vm.m<0){vm.m=11;vm.y--}render()};$('#cnx').onclick=()=>{vm.m++;if(vm.m>11){vm.m=0;vm.y++}render()}}
 const dy=$('#day');if(dy)dy.onchange=()=>{S.day=dy.checked?1:0;if(S.day){S.to='';S.room=''}render()};
 $$('.stp').forEach(s=>{const k=s.dataset.k,[m,p]=s.querySelectorAll('button');m.onclick=()=>{S[k]=Math.max(k=='ad'?1:0,S[k]-1);if(S.room&&fits(room()))S.room='';render()};p.onclick=()=>{S[k]=Math.min(k=='ad'?8:6,S[k]+1);if(S.room&&fits(room()))S.room='';render()}});
 const tg=(a,v)=>{const i=a.indexOf(v);i<0?a.push(v):a.splice(i,1)};
 $$('[data-r]').forEach(b=>b.onclick=()=>{S.room=b.dataset.r;render()});
 $$('[data-p]').forEach(b=>b.onclick=()=>{tg(S.pools,b.dataset.p);render()});
 $$('[data-s]').forEach(b=>b.onclick=()=>{tg(S.spa,b.dataset.s);render()});
 $$('[data-f]').forEach(b=>b.onclick=()=>{tg(S.food,b.dataset.f);render()});
 $$('#pas button').forEach(b=>b.onclick=()=>{S.pass=b.dataset.v;render()});$$('#wts button').forEach(b=>b.onclick=()=>{S.wt=b.dataset.v;render()});
 const ny=$('#ny');if(ny)ny.onclick=()=>{S.ny=S.ny?0:1;render()};
 const nm=$('#nm');if(nm){nm.oninput=()=>{S.name=nm.value;save()};$('#nt').oninput=e=>{S.note=e.target.value;save()}}
 const b1=$('#bk1');if(b1)b1.onclick=()=>{step=0;render()}}
$('#mbar').onclick=()=>{const o=$('#sum').classList.toggle('open');$('#mbar').setAttribute('aria-expanded',o)};
$('#sum').addEventListener('click',e=>{if(innerWidth<=900&&e.target.closest('h3'))$('#sum').classList.remove('open')});
const t=today();vm={y:t.getFullYear(),m:t.getMonth()};if(S.from){const d=pd(S.from);vm={y:d.getFullYear(),m:d.getMonth()}}
if(S.from<iso(t)&&!hh){S.from='';S.to='';S.room=''}
maxS=fin?5:(S.from?1:0);render();
})();
