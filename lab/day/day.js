(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],K=KD,app=$('#app');
if(/[?&]embed=1/.test(location.search))document.body.classList.add('embed');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,LS='kosino.day.v1';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)};
const hm=m=>{m=Math.max(0,Math.round(m));return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const pm=s=>{const [a,b]=(s||'09:00').split(':').map(Number);return a*60+(b||0)};
const dur=m=>m<60?m+' хв':Math.floor(m/60)+' год'+(m%60?' '+m%60+' хв':'');
const img=k=>'/assets/'+K.PH[k][0]+'.webp';
/* ---------- library: only real services from the site ---------- */
const GR=[['all','Усе'],['pool','Басейни'],['spa','SPA'],['food','Їжа й бари'],['aqua','Аквапарк'],['free','Вільний час']];
const LIB=[
 ...K.POOLS.map(p=>({k:'pool:'+p.id,g:'pool',n:p.n,ph:p.ph,d:p.d.split('. ')[0].replace(/\.$/,'')+'.',dur:p.time?20:60,soak:p.time?20:0,meta:p.t})),
 ...K.SPA.map(s=>({k:'spa:'+s.id,g:'spa',n:s.n,ph:s.ph,d:s.d,dur:s.id=='wellness'?120:60,hours:s.hours,hs:s.hs,book:s.id=='massage'})),
 ...K.FOOD.filter(f=>!/реконструк/i.test(f.n+f.d)).map(f=>({k:'food:'+f.id,g:'food',n:f.n,ph:f.ph,d:f.d,dur:f.id=='rock'?90:60,hours:f.hours,hs:f.hs,season:f.seasonal,wk:/Пт і сб/.test(f.hs)})),
 {k:'aqua',g:'aqua',n:K.AQUA.n,ph:K.AQUA.ph,d:K.AQUA.d,dur:180,off:1},
 {k:'free',g:'free',n:'Вільний час',ph:'garden',d:'Прогулянка територією, відпочинок на терасі, фото.',dur:30}];
const L=k=>LIB.find(x=>x.k==k);
/* ---------- state ---------- */
const blank=()=>({date:'',ad:2,ch:0,start:'09:00',notes:'',hotel:false,items:[],view:'tl',stage:'start'});
let S;try{S=JSON.parse(localStorage.getItem(LS))}catch(e){}if(!S||!Array.isArray(S.items))S=blank();
const hash=(location.hash.match(/#d=(.+)/)||[])[1];let guest=0;if(hash){try{S=JSON.parse(decodeURIComponent(escape(atob(hash))));guest=1;S.stage='final'}catch(e){}}
let flt='all',mob='lib',uid=1;S.items.forEach(i=>{i.id=i.id||('i'+uid++)});
const save=()=>{if(guest)return;try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
const sorted=()=>[...S.items].sort((a,b)=>a.s-b.s);
/* ---------- logic ---------- */
function warns(it,list){const o=[],l=L(it.k),e=it.s+it.d,i=list.indexOf(it),nx=list[i+1],dt=S.date?new Date(S.date+'T12:00:00'):null;
 if(nx&&e>nx.s)o.push(`Накладається на «${esc(title(nx))}» (${hm(nx.s)})`);
 if(e>1440)o.push('Виходить за межі доби: перенесіть на раніше або скоротіть');
 if(l&&l.hours){const[a,b]=l.hours;if(it.s<a*60||e>b*60)o.push(`За даними сайту «${esc(l.n)}» працює ${esc(l.hs)}. Частина цього часу поза графіком`)}
 if(l&&l.season&&dt&&![5,6,7].includes(dt.getMonth()))o.push('Сезонний заклад: працює влітку, а обрана дата поза сезоном');
 if(l&&l.wk&&dt&&![5,6].includes(dt.getDay()))o.push('Працює лише у пʼятницю та суботу, а обрана дата в інший день');
 if(l&&l.soak&&it.d>l.soak)o.push(`У термальній воді рекомендовано до ${l.soak} хв за раз (дані сайту). Додайте перерву`);
 if(l&&l.book)o.push('Масаж лише за записом: час потрібно підтвердити з курортом');
 return o}
const title=it=>it.tt||(L(it.k)||{}).n||'Пункт';
function est(){const poolMin=sum(i=>i.k.startsWith('pool:')),wel=S.items.some(i=>i.k=='spa:wellness'),wm=sum(i=>i.k=='spa:wellness'),T=K.TICKET,lines=[];let tot=0,any=false;
 if(S.hotel){return{tot:0,lines:[],hotel:1}}
 if(poolMin||S.items.some(i=>i.k=='spa:sauna')){const unl=poolMin>180,p=unl?T.pool.free.ad:T.pool.h3.ad;if(poolMin){lines.push(`Басейни, ${S.ad} дор. × ${K.uah(p)} грн (${unl?'без обмежень':'3 години'})`);tot+=p*S.ad;any=true}}
 if(wel){const unl=wm>180,a=unl?T.wellness.free.ad:T.wellness.h3.ad,c=unl?T.wellness.free.ch:T.wellness.h3.ch;lines.push(`Territory Wellness, ${S.ad} дор. × ${K.uah(a)} грн`+(S.ch?` + ${S.ch} діт. × ${K.uah(c)} грн`:''));tot+=a*S.ad+c*S.ch;any=true}
 return{tot,lines,any}}
const sum=f=>S.items.filter(f).reduce((a,i)=>a+i.d,0);
function span(){if(!S.items.length)return{a:0,b:0,t:0};const l=sorted();return{a:l[0].s,b:Math.max(...l.map(i=>i.s+i.d)),t:S.items.reduce((a,i)=>a+i.d,0)}}
function add(k,tt){const l=L(k);if(!l||l.off)return;const end=S.items.length?Math.max(...S.items.map(i=>i.s+i.d)):pm(S.start);S.items.push({id:'i'+uid++,k,s:Math.min(1380,Math.ceil(end/5)*5),d:l.dur,tt:tt||''});save();draw();toast('Додано: '+(tt||l.n))}
function move(id,dir){const l=sorted(),i=l.findIndex(x=>x.id==id),j=i+dir;if(j<0||j>=l.length)return;const a=l[i],b=l[j],first=dir<0?b:a,sec=dir<0?a:b,t0=first.s;
 // the later one goes first: swap order and re-flow the pair from the earlier start
 sec.s=t0;first.s=t0+sec.d;save();draw()}
/* ---------- views ---------- */
function ctl(it,list){const i=list.indexOf(it);return `<div class="ctl"><button class="mini" data-a="up" data-id="${it.id}" aria-label="Вище" ${i==0?'disabled':''}>↑</button><button class="mini" data-a="dn" data-id="${it.id}" aria-label="Нижче" ${i==list.length-1?'disabled':''}>↓</button><input type="time" step="300" value="${hm(it.s)}" data-a="t" data-id="${it.id}" aria-label="Початок"><span class="du"><button data-a="m" data-id="${it.id}" aria-label="Менше">−</button><span>${dur(it.d)}</span><button data-a="p" data-id="${it.id}" aria-label="Більше">+</button></span><button class="mini rmv" data-a="x" data-id="${it.id}" aria-label="Прибрати">×</button></div>`}
const wr=(it,list)=>warns(it,list).map(w=>`<div class="wr" role="note">${w}</div>`).join('');
function vTl(list){let h='<div class="tlv">',prev=null;list.forEach(it=>{const l=L(it.k)||{};if(prev!=null&&it.s>prev)h+=`<div class="row"><span></span><div class="gap">вільний час ${dur(it.s-prev)}</div></div>`;prev=Math.max(prev??0,it.s+it.d);
 h+=`<div class="row"><div class="tm">${hm(it.s)}<small>до ${hm(it.s+it.d)}</small></div><div class="cd2"><img src="${img(l.ph||'garden')}" alt=""><div><b>${esc(title(it))}</b><p>${esc(l.d||'Ваш власний пункт плану')}</p>${ctl(it,list)}${wr(it,list)}</div></div></div>`});return h+'</div>'}
function vSty(list){return '<div class="sty">'+list.map(it=>{const l=L(it.k)||{};return `<article class="sc"><img src="${img(l.ph||'garden')}" alt=""><div class="t">${hm(it.s)}</div><b>${esc(title(it))}</b><p>${esc(l.d||'Ваш власний пункт плану')} · ${dur(it.d)}</p>${wr(it,list)}${ctl(it,list)}</article>`}).join('')+'</div>'}
function vCp(list){return `<div class="cpw"><table class="cp"><thead><tr><th>Час</th><th>Що</th><th>Керування</th></tr></thead><tbody>`+list.map(it=>`<tr><td>${hm(it.s)}–${hm(it.s+it.d)}</td><td><b>${esc(title(it))}</b>${wr(it,list)}</td><td>${ctl(it,list)}</td></tr>`).join('')+'</tbody></table></div>'}
/* ---------- screens ---------- */
function draw(){S.stage=='start'?vStart():S.stage=='final'?vFinal():vBuild()}
function vStart(){app.innerHTML=`<section class="start"><img src="${img('drone')}" alt=""><div class="in2"><p class="eb">Мій ідеальний день</p><h1>Ваш день.<br><em>Ваше</em> Косино.</h1><p>Складіть власний план відпочинку з реальних послуг курорту: басейни, SPA, ресторани. Розставте за часом, перегляньте як історію, збережіть чи поділіться.</p><button class="btn p" id="go">Створити мій день</button>${S.items.length?'<button class="btn rs" id="rs">Продовжити мій план ('+S.items.length+')</button>':''}</div></section>`;
 $('#go').onclick=()=>{S.stage='build';save();draw();scrollTo(0,0)};const r=$('#rs');if(r)r.onclick=$('#go').onclick}
function vBuild(){const list=sorted(),sp=span(),e=est();
 const cats=GR.map(([k,n])=>`<button class="chip" data-f="${k}" aria-pressed="${flt==k}">${n}</button>`).join('');
 const lib=LIB.filter(x=>flt=='all'||x.g==flt).map(x=>`<div class="ai ${x.off?'off':''}"><img src="${img(x.ph)}" alt="" loading="lazy"><div><b>${esc(x.n)}</b><small>${x.off?'Сезон завершено · відкриття влітку 2027':esc(x.hs||x.meta||x.d)}</small></div><button data-add="${x.k}" aria-label="Додати: ${esc(x.n)}" ${x.off?'disabled':''}>+</button></div>`).join('');
 const view=!list.length?`<div class="empty"><b>Ваш день поки порожній</b>Додайте перший пункт зі списку. Час і тривалість можна змінювати.</div>`:S.view=='st'?vSty(list):S.view=='cp'?vCp(list):vTl(list);
 const lines=e.hotel?'<span>Для гостей готелю басейни та Wellness входять у проживання</span>':e.any?`<span>Орієнтовно: <b>${K.uah(e.tot)} грн</b></span>`:'';
 app.innerHTML=`<div class="bld" data-m="${mob}"><div class="mtab"><div class="seg"><button data-m="lib" aria-pressed="${mob=='lib'}">Що додати</button><button data-m="mine" aria-pressed="${mob=='mine'}">Мій день (${S.items.length})</button></div></div>
 <aside class="lib" aria-label="Послуги"><p class="eb">Бібліотека</p><h2>З чого скласти день</h2><p class="note">Лише справжні послуги курорту. Тривалість і час ви визначаєте самі.</p><div class="chips">${cats}</div>${lib}<div class="own"><input id="own" placeholder="Власний пункт, наприклад «обід у номері»" maxlength="40"><button class="btn" id="ownb">+</button></div></aside>
 <section class="mine"><div class="cfg"><label>Дата візиту<input type="date" id="dt" value="${esc(S.date)}"></label><label>Початок дня<input type="time" id="st" value="${esc(S.start)}" step="300"></label><label>Дорослі<span class="stp"><button data-g="ad-" aria-label="Менше дорослих">−</button><span>${S.ad}</span><button data-g="ad+" aria-label="Більше дорослих">+</button></span></label><label>Діти<span class="stp"><button data-g="ch-" aria-label="Менше дітей">−</button><span>${S.ch}</span><button data-g="ch+" aria-label="Більше дітей">+</button></span></label><label class="hotel wide"><input type="checkbox" id="ht" ${S.hotel?'checked':''}> Я гість готелю Grand Hotel Косино (басейни й Wellness у проживанні)</label><label class="wide">Нотатки до дня<textarea id="nt" rows="2" placeholder="Побажання, алергії, на що звернути увагу">${esc(S.notes)}</textarea></label></div>
 <div class="bar"><div class="seg" role="group" aria-label="Вигляд">${[['tl','Таймлайн'],['st','Історія'],['cp','Компактно']].map(([k,n])=>`<button data-v="${k}" aria-pressed="${S.view==k}">${n}</button>`).join('')}</div><div class="tot">${S.items.length?`<span>Разом <b>${dur(sp.t)}</b></span><span>${hm(sp.a)}–${hm(sp.b)}</span>`:''}${lines}</div></div>
 ${view}
 <div class="cta"><button class="btn p" id="fin" ${S.items.length?'':'disabled'}>Показати мій день</button><button class="btn" id="clr" ${S.items.length?'':'disabled'}>Очистити</button><span class="note">Зберігається у вашому браузері</span></div></section></div>`;
 wire()}
function wire(){
 $$('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;const y=$('.lib').scrollTop;draw();$('.lib').scrollTop=y});
 $$('[data-add]').forEach(b=>b.onclick=()=>{const y=$('.lib').scrollTop,w=scrollY;add(b.dataset.add);$('.lib').scrollTop=y;scrollTo(0,w)});
 $('#ownb').onclick=()=>{const v=$('#own').value.trim();if(!v)return;add('free',v)};$('#own').onkeydown=e=>{if(e.key=='Enter')$('#ownb').click()};
 $$('.mtab [data-m]').forEach(b=>b.onclick=()=>{mob=b.dataset.m;$('.bld').dataset.m=mob;$$('.mtab [data-m]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.m==mob));scrollTo(0,0)});
 $$('[data-v]').forEach(b=>b.onclick=()=>{S.view=b.dataset.v;save();draw()});
 $('#dt').onchange=e=>{S.date=e.target.value;save();draw()};$('#st').onchange=e=>{S.start=e.target.value||'09:00';save()};$('#nt').oninput=e=>{S.notes=e.target.value;save()};$('#ht').onchange=e=>{S.hotel=e.target.checked;save();draw()};
 $$('[data-g]').forEach(b=>b.onclick=()=>{const k=b.dataset.g;if(k=='ad-')S.ad=Math.max(1,S.ad-1);if(k=='ad+')S.ad=Math.min(12,S.ad+1);if(k=='ch-')S.ch=Math.max(0,S.ch-1);if(k=='ch+')S.ch=Math.min(10,S.ch+1);save();draw()});
 $$('[data-a]').forEach(el=>{const it=S.items.find(i=>i.id==el.dataset.id),a=el.dataset.a;if(!it)return;
  if(a=='t')el.onchange=()=>{if(el.value){it.s=pm(el.value);save();draw()}};
  else el.onclick=()=>{if(a=='x')S.items=S.items.filter(i=>i!=it);if(a=='m')it.d=Math.max(15,it.d-15);if(a=='p')it.d=Math.min(480,it.d+15);if(a=='up')return move(it.id,-1);if(a=='dn')return move(it.id,1);save();draw()}});
 const f=$('#fin');if(f)f.onclick=()=>{S.stage='final';save();draw();scrollTo(0,0)};const c=$('#clr');if(c)c.onclick=()=>{if(S.items.length&&confirm('Очистити весь план дня?')){S.items=[];save();draw()}}}
const fdt=s=>s?new Date(s+'T12:00:00').toLocaleDateString('uk-UA',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'Дату ще не обрано';
function textPlan(){const l=sorted(),e=est();return ['Мій ідеальний день у Косино · '+fdt(S.date),`Гості: ${S.ad} дор.${S.ch?', '+S.ch+' діт.':''}`,'',...l.map(i=>`${hm(i.s)}–${hm(i.s+i.d)}  ${title(i)}`),'',e.any?`Орієнтовно: ${K.uah(e.tot)} грн (лише вхідні квитки, без підтвердження)`:'',S.notes?'Нотатки: '+S.notes:'','Це план-ідея, не бронювання. Актуальні години й ціни: kosino.ua'].filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n')}
function vFinal(){const list=sorted(),sp=span(),e=est(),cover=L((list[0]||{}).k)?.ph||'drone';
 app.innerHTML=`<div class="fin"><article class="inv" id="inv"><div class="hd"><img src="${img('drone')}" alt=""><div><p class="eb">Мій ідеальний день</p><h1>Мій ідеальний день у Косино</h1></div></div><div class="bd"><div class="meta"><div><small>Дата</small><b>${esc(fdt(S.date))}</b></div><div><small>Гості</small><b>${S.ad} дор.${S.ch?' · '+S.ch+' діт.':''}</b></div><div><small>У ритмі</small><b>${hm(sp.a)}–${hm(sp.b)}</b></div></div>
 ${list.map(it=>{const l=L(it.k)||{};return `<div class="it"><div class="t">${hm(it.s)}<small>${dur(it.d)}</small></div><img src="${img(l.ph||'garden')}" alt=""><div><b>${esc(title(it))}</b><p>${esc(l.d||'Власний пункт плану')}</p></div></div>`}).join('')}
 ${S.notes?`<div class="nt"><b>Нотатки:</b> ${esc(S.notes)}</div>`:''}
 <div class="est"><small class="eb">Орієнтовна вартість</small>${e.hotel?'<span>Для гостей готелю басейни та Wellness входять у проживання. Інші послуги — за прайсом курорту.</span>':e.any?`<b class="n">≈ ${K.uah(e.tot)} грн</b>${e.lines.map(x=>`<span class="note">${esc(x)}</span>`).join('')}`:'<span class="note">Ціну неможливо порахувати з підтверджених даних для цього плану.</span>'}<span class="note">Це лише оцінка вхідних квитків за тарифами сайту. Харчування, масаж та інші послуги не враховані. Це не бронювання, і доступність не підтверджена.</span></div></div></article>
 <div class="fa"><button class="btn p" id="img">Завантажити картинку</button><button class="btn" id="prt">Друк / PDF</button><button class="btn" id="shr">Поділитися</button><button class="btn" id="cpy">Копіювати текст</button><a class="btn" href="${S.hotel?K.BOOK:'tel:'+K.TEL_POOL}" ${S.hotel?'target="_blank" rel="noopener"':''}>${S.hotel?'Перейти до бронювання':'Зателефонувати: '+K.TEL_POOL.replace(/(\+38)(\d{3})(\d{3})(\d{4})/,'$1 $2 $3 $4')}</a><button class="btn noprint" id="ed">${guest?'Створити свій день':'Редагувати'}</button></div></div>`;
 $('#ed').onclick=()=>{if(guest){guest=0;S=blank();history.replaceState(null,'',location.pathname+location.search)}S.stage=S.items.length?'build':'start';save();draw();scrollTo(0,0)};
 $('#prt').onclick=()=>window.print();$('#cpy').onclick=()=>navigator.clipboard.writeText(textPlan()).then(()=>toast('План скопійовано'),()=>toast('Не вдалося скопіювати'));
 $('#shr').onclick=async()=>{const u=location.origin+location.pathname+'#d='+btoa(unescape(encodeURIComponent(JSON.stringify({...S,stage:'final'}))));try{if(navigator.share){await navigator.share({title:'Мій ідеальний день у Косино',url:u});return}await navigator.clipboard.writeText(u);toast('Посилання на план скопійовано')}catch(x){if(x&&x.name!='AbortError')toast('Не вдалося поділитися')}};
 $('#img').onclick=poster}
/* ---------- PNG poster ---------- */
const ld=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function poster(){await Promise.all([document.fonts.load('60px Forum','Вікенд'),document.fonts.load('600 20px Onest','Для')]);const e=est();return drawOnce(530+S.items.length*150+20+(e.any?80:0)+130)}
async function drawOnce(H){const list=sorted(),e=est(),W=1080,rowH=150;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle='#f4efe6';g.fillRect(0,0,W,H);
 const hero=await ld(img('drone'));if(hero){const s=Math.max(W/hero.width,440/hero.height);g.save();g.beginPath();g.rect(0,0,W,440);g.clip();g.drawImage(hero,(W-hero.width*s)/2,(440-hero.height*s)/2,hero.width*s,hero.height*s);const gr=g.createLinearGradient(0,0,0,440);gr.addColorStop(.3,'rgba(4,20,13,0)');gr.addColorStop(1,'rgba(4,20,13,.9)');g.fillStyle=gr;g.fillRect(0,0,W,440);g.restore()}
 g.fillStyle='#e6b23a';g.font='600 22px Onest, sans-serif';g.letterSpacing='6px';g.fillText('КОСИНО · МІЙ ІДЕАЛЬНИЙ ДЕНЬ',60,340);g.letterSpacing='0px';g.fillStyle='#fff';g.font='86px Forum, serif';g.fillText('Мій день у Косино',60,420);
 g.fillStyle='#5d6f65';g.font='400 26px Onest, sans-serif';g.fillText(fdt(S.date)+' · '+S.ad+' дор.'+(S.ch?', '+S.ch+' діт.':''),60,490);
 let y=530;for(const it of list){const l=L(it.k)||{},im=await ld(img(l.ph||'garden'));g.fillStyle='#fff';g.beginPath();g.roundRect(40,y,W-80,rowH-14,22);g.fill();
  if(im){g.save();g.beginPath();g.roundRect(56,y+14,150,rowH-42,14);g.clip();const s=Math.max(150/im.width,(rowH-42)/im.height);g.drawImage(im,56+(150-im.width*s)/2,y+14+((rowH-42)-im.height*s)/2,im.width*s,im.height*s);g.restore()}
  g.fillStyle='#082318';g.font='44px Forum, serif';g.fillText(hm(it.s),236,y+62);g.font='400 22px Onest, sans-serif';g.fillStyle='#5d6f65';g.fillText(dur(it.d),236,y+98);
  g.fillStyle='#082318';let t=title(it),fs=40;g.font=fs+'px Forum, serif';while(g.measureText(t).width>W-520&&fs>22){fs-=2;g.font=fs+'px Forum, serif'}g.fillText(t,400,y+78);y+=rowH}
 y+=20;if(e.any){g.fillStyle='#082318';g.font='56px Forum, serif';g.fillText('≈ '+K.uah(e.tot)+' грн',60,y+50);y+=80}
 g.fillStyle='#5d6f65';g.font='400 22px Onest, sans-serif';['Орієнтовна оцінка вхідних квитків за тарифами сайту. Це не бронювання,','доступність не підтверджена. Актуальні години й ціни: kosino.ua'].forEach((t,i)=>g.fillText(t,60,y+30+i*32));
 cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='kosino-my-day.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Картинку збережено')},'image/png')}
draw();
})();
