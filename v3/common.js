/* Косино V3: спільні дані, стан і розрахунки (демо). Усі ціни й графіки в цій версії позначені «Демо». */
(()=>{
const KD=window.KD;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const img=k=>'/assets/'+KD.PH[k][0]+'.webp';
const fmt=n=>Math.round(n).toLocaleString('uk-UA').replace(/\s/g,'\u00a0');
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>s?new Date(s+'T12:00:00'):null;
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const MON=['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
const fdate=s=>{const d=parse(s);return d?d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear():''};
const fshort=s=>{const d=parse(s);return d?d.getDate()+' '+MON[d.getMonth()]:''};
/* ---------- розклад на дату (ДЕМО) ---------- */
const SCHED={'2027-01-18':{hours:'09:00–20:00',closed:['emerald']},'2027-01-19':{hours:'09:00–20:00',closed:[]}};
(()=>{const t=new Date();for(let i=0;i<7;i++){const x=new Date(t.getFullYear(),t.getMonth(),t.getDate()+i),k=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');if(!SCHED[k])SCHED[k]={hours:'09:00–18:00',closed:[]}}})();
const todayIso=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const sched=d=>SCHED[d]||null;
/* ---------- номери (ціни за добу, ДЕМО; Сімейний, Люкс за ТЗ/V2) ---------- */
const RB='https://kosino.ua/wp-content/uploads/2026/05/room-';
const rp=(n,e)=>RB+n+'-grand-hotel-kosino.'+(e=='j'?'jpg':'jpg.webp');
const G=(k,e,ns)=>ns.map(n=>rp(k+'-bedroom-'+String(n).padStart(2,'0'),e));
/* Фото номерів — з офіційного сайту kosino.ua/hotel (підключені напряму); місцеве фото ph — запасне */
const ROOMS=[
 {id:'romantic',n:'Мансарда Романтік',ph:'romantic',g:G('mansardromantic','w',[1,2,3,4]),area:'19,5 м²',ad:2,ch:1,p:[13000,19500,16000],cap:'2 дорослих і 1 дитина',d:'Затишна мансарда для пари.',am:['Двоспальне ліжко','Мансардна стеля з вагонки','Мінібар']},
 {id:'std',n:'Стандарт',ph:'romantic',g:G('standart','w',[1,2,3,4,5,6]),area:'23 м²',ad:2,ch:1,p:[14000,21000,16800],cap:'2 дорослих і 1 дитина',d:'Компактний номер для двох гостей і дитини.',am:[]},
 {id:'mdelux',n:'Мансарда Делюкс',ph:'mdelux',g:G('mansarddeluxe','w',[1,2]),area:'50–70 м²',ad:2,ch:2,p:[15000,22500,18000],cap:'2 дорослих і 2 дітей',d:'Просторий номер під дахом для двох.',am:['Двоспальне ліжко','Зона відпочинку','Мінібар']},
 {id:'incl',n:'Сімейний (для гостей з обмеженими можливостями)',ph:'incl',g:G('inklyuzyvnyj','w',[1,2,3,4]),area:'46 м²',ad:3,ch:2,p:[17000,25500,20400],cap:'2 дорослих і 2 дітей або 3 дорослих і 1 дитина',d:'Номер, облаштований для гостей з обмеженими можливостями.',am:[]},
 {id:'family',n:'Сімейний',ph:'incl',g:G('family','w',[1,2,3,4,5]),area:'42 м²',ad:3,ch:2,p:[18000,27000,21600],cap:'2 дорослих і 2 дітей або 3 дорослих і 1 дитина',d:'Номер для сімейного відпочинку.',am:['Двоспальне ліжко','Душ','Кондиціонер','Сейф'],note:'Прання та додаткове місце оплачуються окремо.'},
 {id:'fdelux',n:'Мансарда Сімейний Делюкс',ph:'fdelux',g:G('familymansarddeluxe','w',[1,2,3]),area:'62 м²',ad:3,ch:4,p:[20000,30000,24000],cap:'3 дорослих і 2 дітей або 2 дорослих і 4 дітей',d:'Мансарда для сім’ї з дітьми.',am:['Двоспальне ліжко','Диван','Телевізор']},
 {id:'fdx',n:'Сімейний Делюкс',ph:'fdelux',g:G('familydeluxe','w',[1,2,3,4,5,6,7]),area:'50–65 м²',ad:3,ch:3,p:[20000,30000,24000],cap:'2 дорослих і 3 дітей або 3 дорослих і 2 дітей',d:'Просторий сімейний номер.',am:[]},
 {id:'fd2',n:'Сімейний Делюкс двокімнатний',ph:'fdelux',g:G('familydeluxe2room','w',[3,4]),area:'62–69 м²',ad:4,ch:4,p:[21000,31500,25200],cap:'4 дорослих і 2 дітей або 2 дорослих і 4 дітей',d:'Двокімнатний сімейний номер.',am:[]},
 {id:'md2',n:'Мансарда Делюкс двокімнатний',ph:'mdelux',g:G('mansarddeluxe2room','j',[1,2,3,4]),area:'99 м²',ad:6,ch:6,p:[21000,31500,25200],cap:'6 дорослих і 2 дітей або 2 дорослих і 6 дітей',d:'Двокімнатна мансарда для великої родини чи компанії.',am:[]},
 {id:'lux',n:'Люкс',ph:'garden',g:[...G('lux','w',[1,2]),rp('lux-attic-01','w')],area:'93 м²',ad:3,ch:4,p:[22000,33000,26400],cap:'2 дорослих і 4 дітей або 3 дорослих і 3 дітей',d:'Номер підвищеної комфортності.',am:[]},
 {id:'royal',n:'Королівський',ph:'royal',g:G('royal','w',[1,2,3,4,5,6,7,8]),area:'150 м²',ad:2,ch:2,p:[25000,37500,30000],cap:'2 дорослих і 2 дітей',d:'Найбільший номер готелю.',am:['Окремі зони','Масажне крісло']}];
const rimg=r=>r.g&&r.g[0]||img(r.ph);
const period=d=>{const x=parse(d),m=x.getMonth()+1,dd=x.getDate();if((m==12&&dd==31)||(m==1&&dd<=2))return 1;if(m==1&&dd>=3&&dd<=5)return 2;return 0};
/* гості: дітям від 14 років як дорослим */
const split=(S)=>{const kids=S.kids.slice(0,S.ch);const older=kids.filter(k=>k.age!=null&&k.age>=14).length;return{ad:S.ad+older,ch:kids.length-older}};
const roomTotal=(r,from,to)=>{let t=0;for(let d=from;d<to;d=addDays(d,1))t+=r.p[period(d)];return t};
const fits=(r,S)=>{const g=split(S);return g.ad<=r.ad&&g.ch<=r.ch};
/* ---------- стан ---------- */
const KEY='kosino.v3';
const def=()=>({fmt:'day',date:'2027-01-18',out:'2027-01-19',dur:'3',ad:2,ch:0,kids:[],prog:'kids',room:null,touched:false,step:0,edits:{}});
let S;try{S=Object.assign(def(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=def()}
const listeners=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const set=(p,quiet)=>{Object.assign(S,p);save();if(!quiet)listeners.forEach(f=>f(S,p))};
const on=f=>listeners.push(f);
/* діти: масив довжини S.ch */
const syncKids=()=>{while(S.kids.length<S.ch)S.kids.push({h:null,age:null});S.kids.length=Math.max(S.kids.length,0)};
/* ---------- розрахунки ---------- */
const T=KD.TICKET;
function calc(S){
 const o={lines:[],total:0,ok:true,missing:[],rooms:[]};const kids=S.kids.slice(0,S.ch);
 if(S.fmt=='day'){
  const ad=S.dur=='3'?T.pool.h3.ad:T.pool.free.ad,lab=S.dur=='3'?'3 години':'без обмежень';
  let pay=S.ad,free=0;kids.forEach((k,i)=>{if(k.h==null){o.missing.push('Ріст дитини '+(i+1));return}if(k.h<T.pool.kidsFreeBelowCm)free++;else pay++});
  o.lines.push([`${pay} × ${fmt(ad)} грн (${S.ad} дор.${pay>S.ad?' + '+(pay-S.ad)+' діт. від 150 см':''}, ${lab})`,pay*ad]);
  if(free)o.lines.push([`${free} діт. до 150 см`,0,'безкоштовно']);
  o.total=pay*ad;o.sub='Вхід до басейнів Косино';
 }else if(S.fmt=='wellness'){
  const a=S.dur=='3'?T.wellness.h3:T.wellness.free,lab=S.dur=='3'?'3 години':'без обмежень';
  o.lines.push([`${S.ad} дор. × ${fmt(a.ad)} грн (${lab})`,S.ad*a.ad]);
  if(S.ch)o.lines.push([`${S.ch} діт. × ${fmt(a.ch)} грн`,S.ch*a.ch]);
  o.total=S.ad*a.ad+S.ch*a.ch;o.sub='Територія Wellness';
 }else{
  const n=(S.out&&S.date)?diff(S.date,S.out):0;
  if(!(n>0)){o.ok=false;o.missing.push(S.out?'Дата виїзду має бути після заїзду':'Оберіть дату виїзду');return o}
  kids.forEach((k,i)=>{if(k.age==null)o.missing.push('Вік дитини '+(i+1))});
  if(o.missing.length)return o;
  const rs=ROOMS.filter(r=>fits(r,S)).map(r=>({r,tot:roomTotal(r,S.date,S.out)}));rs.sort((a,b)=>a.tot-b.tot);o.rooms=rs;o.nights=n;
  if(!rs.length){o.ok=false;o.missing.push('Для такої кількості гостей немає підходящого номера в демо: зателефонуйте нам');return o}
  const pick=S.room&&rs.find(x=>x.r.id==S.room),m=pick||rs[0];o.picked=!!pick;o.total=m.tot;o.lines.push([`${m.r.n}: ${n} ${n==1?'ніч':n<5?'ночі':'ночей'}${pick?' (ваш вибір)':' (мінімальна ціна серед підходящих номерів)'}`,m.tot]);
  o.lines.push(['Басейни, SPA & Wellness, повний пансіон, дитячий клуб, спортзал, паркінг',0,'включено']);
  o.sub='Проживання';o.note='Туристичний збір 43,24 грн з особи за добу сплачується окремо. Додаткове місце та прання оплачуються окремо.';
 }
 if(o.missing.length)o.ok=false;
 return o;
}
/* ---------- інтерфейс: тост, діалог дзвінка ---------- */
const toast=m=>{let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),3200)};
function callDialog(){
 let d=$('#calld');if(!d){d=document.createElement('dialog');d.id='calld';d.className='dlg';d.innerHTML=`<form method="dialog" id="callf" novalidate><button class="x" type="button" aria-label="Закрити" data-x>×</button><p class="eyebrow">Демо</p><h2>Замовити дзвінок</h2><p class="m">Ми передзвонимо та відповімо на запитання. Це не бронювання.</p><label>Ім’я<input id="cn" autocomplete="given-name"></label><label>Телефон<input id="cp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380"></label><p class="err" id="ce" role="alert"></p><button class="btn" type="submit">Надіслати запит <i></i></button><p class="ok" id="co" role="status" hidden>Демо. Запит не надіслано.</p></form>`;document.body.append(d);
  d.querySelector('[data-x]').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target==d)d.close()});
  d.querySelector('#callf').onsubmit=e=>{e.preventDefault();const n=$('#cn').value.trim(),p=$('#cp').value.replace(/[^\d+]/g,'');const er=$('#ce');if(n.length<2){er.textContent='Вкажіть ім’я';return}if(p.replace(/\D/g,'').length<10){er.textContent='Вкажіть коректний телефон';return}er.textContent='';$('#co').hidden=false;$('#callf').querySelector('button[type=submit]').hidden=true}}
 $('#co').hidden=true;$('#callf').querySelector('button[type=submit]').hidden=false;$('#ce').textContent='';d.showModal();
}
document.addEventListener('click',e=>{const a=e.target.closest('[data-call]');if(a){e.preventDefault();callDialog()}});
window.V3={KD,$,$$,img,fmt,iso,parse,addDays,diff,fdate,fshort,MON,sched,SCHED,todayIso,ROOMS,rimg,period,split,roomTotal,fits,get S(){return S},set,on,save,syncKids,calc,toast,callDialog,pad};
})();
