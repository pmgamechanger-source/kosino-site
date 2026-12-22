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
const sched=d=>SCHED[d]||null;
/* ---------- номери (ціни за добу, ДЕМО; Сімейний, Люкс за ТЗ/V2) ---------- */
const ROOMS=[
 {id:'romantic',n:'Мансарда Романтік',ph:'romantic',area:'19,5 м²',ad:2,ch:0,p:[13000,19500,16000],cap:'2 дорослих',d:'Затишна мансарда для пари.',am:['Двоспальне ліжко','Мансардна стеля з вагонки','Мінібар']},
 {id:'mdelux',n:'Мансарда Делюкс',ph:'mdelux',area:'50–70 м²',ad:2,ch:0,p:[15000,22500,18000],cap:'2 дорослих',d:'Просторий номер під дахом для двох.',am:['Двоспальне ліжко','Зона відпочинку','Мінібар']},
 {id:'family',n:'Сімейний',ph:'incl',area:'42 м²',ad:2,ch:2,p:[18000,27000,21600],cap:'2 дорослих і до 2 дітей до 14 років',d:'Номер для сімейного відпочинку.',am:['Двоспальне ліжко','Душ','Кондиціонер','Сейф'],note:'Прання та додаткове місце оплачуються окремо.'},
 {id:'fdelux',n:'Мансарда Сімейний Делюкс',ph:'fdelux',area:'62 м²',ad:2,ch:2,p:[20000,30000,24000],cap:'2 дорослих і 2 дітей',d:'Мансарда для сім’ї з двома дітьми.',am:['Двоспальне ліжко','Диван','Телевізор']},
 {id:'lux',n:'Люкс',ph:null,area:'',ad:2,ch:2,p:[22000,33000,26400],cap:'2 дорослих і 2 дітей',d:'Номер підвищеної комфортності.',am:[],nophoto:true},
 {id:'royal',n:'Королівський',ph:'royal',area:'150 м²',ad:2,ch:2,p:[25000,37500,30000],cap:'2 дорослих і 2 дітей',d:'Найбільший номер готелю.',am:['Окремі зони','Масажне крісло']}];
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
  const m=rs[0];o.total=m.tot;o.lines.push([`${m.r.n}: ${n} ${n==1?'ніч':n<5?'ночі':'ночей'} (мінімальна ціна серед підходящих номерів)`,m.tot]);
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
/* на окремому домені V3 адреси без префікса /v3 */
const CLEAN=/^kosino-site-v3\./.test(location.hostname)||new URLSearchParams(location.search).has('clean');
const url=p=>CLEAN?p.replace(/^\/v3(?=\/)/,''):p;
const fixLinks=r=>{if(!CLEAN)return;(r||document).querySelectorAll('a[href^="/v3/"]').forEach(a=>a.setAttribute('href',url(a.getAttribute('href'))))};
fixLinks();
document.addEventListener('click',e=>{if(!CLEAN||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;const a=e.target.closest('a[href^="/v3/"]');if(a){e.preventDefault();location.href=url(a.getAttribute('href'))}});
window.V3={url,fixLinks,KD,$,$$,img,fmt,iso,parse,addDays,diff,fdate,fshort,MON,sched,SCHED,ROOMS,period,split,roomTotal,fits,get S(){return S},set,on,save,syncKids,calc,toast,callDialog,pad};
})();
