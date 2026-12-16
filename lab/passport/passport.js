(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],K=KD;
if(/[?&]embed=1/.test(location.search))document.body.classList.add('embed');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LS='kosino.passport.v1';
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)};
/* ---------- stamps ---------- */
const IC={
 door:'M6 21V10a6 6 0 0 1 12 0v11M3 21h18M12 14v2',drop:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z M9 14a3 3 0 0 0 3 3',
 wave:'M3 8c3-3 5 3 9 0s6 3 9 0M3 13c3-3 5 3 9 0s6 3 9 0M3 18c3-3 5 3 9 0s6 3 9 0',leaf:'M12 21c-5-3-8-7-8-12 4 0 7 2 8 5 1-3 4-5 8-5 0 5-3 9-8 12zM12 21v-8',
 slide:'M4 4c9 0 9 7 4 8s-2 7 12 7M17 17l3 2-3 2',hotel:'M5 21V10l7-6 7 6v11M9 21v-6h6v6M12 4V1',sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',
 snow:'M12 2v20M3.5 7l17 10M3.5 17l17-10M9 3l3 2 3-2M9 21l3-2 3 2',back:'M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5',compass:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM15.5 8.5l-2 5-5 2 2-5z'};
const STAMPS=[
 {id:'first',n:'Перший візит',d:'Початок вашої колекції',ic:'door',c:'#0d3324',g:'all'},
 {id:'thermal',n:'Термальна вода',d:'Гаряча вода з 1 200 метрів',ic:'drop',c:'#9a3b12',g:'all'},
 {id:'pools',n:'Колекція басейнів',d:'Спробувати кілька з семи басейнів',ic:'wave',c:'#16596b',g:'all'},
 {id:'spa',n:'SPA-досвід',d:'Сауни, парні чи масаж',ic:'leaf',c:'#3f6a2f',g:'all'},
 {id:'aqua',n:'Аквапарк',d:'Гірки та «Анаконда»',ic:'slide',c:'#b04e1d',g:'all'},
 {id:'hotel',n:'Гість Grand Hotel',d:'Ніч у готелі',ic:'hotel',c:'#5a2d3a',g:'all'},
 {id:'summer',n:'Літні спогади',d:'Сезонна колекція',ic:'sun',c:'#b8741a',g:'season'},
 {id:'winter',n:'Зимові спогади',d:'Сезонна колекція',ic:'snow',c:'#2c5876',g:'season'},
 {id:'return',n:'Гість, що повернувся',d:'Другий візит і далі',ic:'back',c:'#0d3324',g:'all'},
 {id:'explorer',n:'Дослідник Косино',d:'Відкрийте більшість штампів',ic:'compass',c:'#4a3a24',g:'all'}];
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function stamp(g,x,y,r,st,o={}){
 g.save();g.translate(x,y);g.rotate(o.rot||0);const col=o.locked?'#8a948d':st.c;g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';g.lineJoin='round';g.globalAlpha=o.alpha==null?1:o.alpha;
 g.lineWidth=r*.035;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.lineWidth=r*.012;g.beginPath();g.arc(0,0,r*.93,0,7);g.stroke();g.beginPath();g.arc(0,0,r*.58,0,7);g.stroke();
 // top text (reading left to right along the top), bottom text
 const top=st.n.toUpperCase(),bot=o.locked?'ЗАБЛОКОВАНО · ДЕМО':'КОСИНО · ДЕМО';
 g.save();g.font=`600 ${r*.1}px Onest, sans-serif`;g.textAlign='center';g.textBaseline='middle';
 const ring=(t,rad,top_)=>{const L=t.length,span=Math.min(Math.PI*1.5,L*.15),step=L>1?span/(L-1):0;for(let i=0;i<L;i++){const a=(i-(L-1)/2)*step;g.save();g.rotate(top_?a:-a);g.translate(0,top_?-rad:rad);g.fillText(t[i],0,0);g.restore()}};
 ring(top,r*.76,true);ring(bot,r*.76,false);g.restore();
 // icon
 g.save();g.translate(-r*.34,-r*.34);g.scale(r*.68/24,r*.68/24);g.lineWidth=1.7*(24/(r*.68))*r*.035*1.2;g.stroke(new Path2D(IC[st.ic]));g.restore();
 // ink texture
 if(!o.clean){const R=rng(st.id.length*977+7);g.globalCompositeOperation='destination-out';for(let i=0;i<Math.floor(r*1.4);i++){g.globalAlpha=.35+R()*.5;const a=R()*6.283,d=Math.sqrt(R())*r*1.02;g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,.6+R()*r*.014,0,7);g.fill()}}
 g.restore()}
/* ---------- state ---------- */
const PROF={
 a:{name:'Олена (демо)',first:'2025-07-12',visits:2,av:'garden',stamps:['first','thermal','pools','summer'],mem:[{t:'Вечір біля Золотого крана',d:'2025-07-12',s:'Літо',l:'Золотий кран здоровʼя',n:'Тепла вода й довгі розмови.',st:'thermal',ph:'tap',demo:1},{t:'Зима в мансарді',d:'2026-01-04',s:'Зима',l:'Grand Hotel',n:'Сніг за вікном і гарячі басейни зранку.',st:'hotel',ph:'mdelux',demo:1}]},
 b:{name:'Андрій (демо)',first:'2026-01-03',visits:1,av:'drone',stamps:['first'],mem:[]},
 c:{name:'Сім’я Коваленків (демо)',first:'2024-08-02',visits:5,av:'kids',stamps:['first','thermal','pools','spa','aqua','hotel','summer','return'],mem:[{t:'Гірки без кінця',d:'2024-08-02',s:'Літо',l:'Аквапарк',n:'Діти не хотіли йти додому.',st:'aqua',ph:'aqua',demo:1}]}};
let ST;const load=()=>{try{ST=JSON.parse(localStorage.getItem(LS))}catch(e){}if(!ST||!ST.p)ST=fresh('a')};
function fresh(k){const p=PROF[k];return{k,p:{name:p.name,first:p.first,visits:p.visits,av:'/assets/'+K.PH[p.av][0]+'.webp',no:'KS-DEMO-'+(100000+Math.floor(Math.random()*899999))},stamps:[...p.stamps],mem:p.mem.map(m=>({...m,id:Math.random().toString(36).slice(2),img:'/assets/'+K.PH[m.ph][0]+'.webp'}))}}
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(ST))}catch(e){toast('Не вдалося зберегти: можливо, закінчилося місце у браузері')}};
load();
const prof=$('#prof');[['a','Олена · 2 візити'],['b','Андрій · новий гість'],['c','Родина · 5 візитів']].forEach(([k,t])=>{const o=document.createElement('option');o.value=k;o.textContent=t;prof.append(o)});prof.value=ST.k||'a';
prof.onchange=()=>{ST=fresh(prof.value);save();renderAll();toast('Демо-профіль змінено')};
$('#rst').onclick=()=>{ST=fresh(prof.value);save();renderAll();toast('Демо скинуто')};
/* tabs */
const ink=$('#ink');function tab(id){$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t==id));$$('.pn').forEach(p=>p.classList.toggle('on',p.id=='p-'+id));const b=$(`#tabs button[data-t=${id}]`);ink.style.width=b.offsetWidth+'px';ink.style.transform=`translateX(${b.offsetLeft}px)`;if(id=='mk')drawMk()}
$$('#tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));$('#tabs').style.position='sticky';
/* ---------- passport ---------- */
const mrz=()=>('P<UKR'+ST.p.name.replace(/\(демо\)/i,'').trim().toUpperCase().replace(/[^A-ZА-ЯІЇЄҐ ]/g,'').replace(/ +/g,'<')+'<<<<<<<<<<<<').slice(0,36)+'<br>'+ST.p.no.replace(/-/g,'<')+'<<'+String(ST.stamps.length).padStart(2,'0')+'<<DEMO<<<<<<';
function renderPass(){
 $('#pn').value=ST.p.name;$('#pno').textContent=ST.p.no;$('#pf').value=ST.p.first;$('#vc').textContent=ST.p.visits;$('#avi').src=ST.p.av;$('#mrz').innerHTML=mrz().replace(/<(?!br>)/g,'&lt;');
 $('#pc').textContent=ST.stamps.length;$('#pt').textContent=STAMPS.length;$('#pb').style.width=ST.stamps.length/STAMPS.length*100+'%';
 const sg=$('#sg');sg.innerHTML='';STAMPS.forEach((s,i)=>{const on=ST.stamps.includes(s.id),b=document.createElement('button');b.className='sb'+(on?'':' lk');b.type='button';b.setAttribute('aria-label',s.n+(on?', відкрито':', заблоковано. Відкрити в демо'));
  b.innerHTML=`<canvas width="300" height="300"></canvas><b>${s.n}</b><small>${s.d}</small><span class="sn">${on?'Відкрито':'Демо: відкрити'}</span>`;
  stamp(b.firstChild.getContext('2d'),150,150,132,s,{locked:!on,rot:(i%3-1)*.07,alpha:on?.92:.7});
  b.onclick=()=>unlock(s.id,b);sg.append(b)})}
function unlock(id,b){if(ST.stamps.includes(id)){toast('Штамп уже у вашому паспорті');return}ST.stamps.push(id);if(ST.stamps.length>=8&&!ST.stamps.includes('explorer')&&id!='explorer'){}save();renderPass();const nb=$$('.sb')[STAMPS.findIndex(s=>s.id==id)];if(!calm){nb.classList.add('pop');setTimeout(()=>nb.classList.remove('pop'),1000)}toast('Новий штамп (демо): '+STAMPS.find(s=>s.id==id).n)}
$('#pn').oninput=e=>{ST.p.name=e.target.value;save();$('#mrz').innerHTML=mrz().replace(/<(?!br>)/g,'&lt;')};$('#pf').onchange=e=>{ST.p.first=e.target.value;save()};
$('#vm').onclick=()=>{ST.p.visits=Math.max(0,ST.p.visits-1);save();$('#vc').textContent=ST.p.visits};$('#vp').onclick=()=>{ST.p.visits=Math.min(99,ST.p.visits+1);save();$('#vc').textContent=ST.p.visits};
/* image helpers */
const readImg=(file,max)=>new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const i=new Image();i.onerror=rej;i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};i.src=fr.result};fr.readAsDataURL(file)});
$('#avf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{ST.p.av=await readImg(f,500);save();$('#avi').src=ST.p.av}catch(x){toast('Не вдалося прочитати це зображення')}};
/* ---------- memories ---------- */
const LOC=[...K.POOLS.map(p=>p.n),'Grand Hotel','SPA & Wellness','Аквапарк','Ресторани й бари','Територія Косино'];
LOC.forEach(l=>{const o=document.createElement('option');o.textContent=l;$('#ml').append(o)});
const so=document.createElement('option');so.value='';so.textContent='Без штампа';$('#mst').append(so);STAMPS.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.n;$('#mst').append(o)});
let memImg='';$('#md').value=new Date().toISOString().slice(0,10);
$('#mph').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{memImg=await readImg(f,900);$('#mpn').textContent='Фото додано: '+f.name}catch(x){toast('Не вдалося прочитати це зображення')}};
$('#mf').onsubmit=e=>{e.preventDefault();const m={id:Math.random().toString(36).slice(2),t:$('#mt').value.trim(),d:$('#md').value,s:$('#ms').value,l:$('#ml').value,n:$('#mn').value.trim(),st:$('#mst').value,img:memImg||'/assets/'+K.PH.garden[0]+'.webp'};ST.mem.unshift(m);save();memImg='';$('#mpn').textContent='Фото лишається у вашому браузері';$('#mph').value='';$('#mf').reset();$('#md').value=new Date().toISOString().slice(0,10);renderMem();toast('Спогад додано');const c=$('.mc');c&&!calm&&c.animate([{opacity:0,transform:'translateY(30px) scale(.94)'},{opacity:1,transform:''}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'})};
const fdt=s=>s?new Date(s+'T12:00:00').toLocaleDateString('uk-UA',{day:'numeric',month:'long',year:'numeric'}):'';
function renderMem(){const tl=$('#tl');tl.innerHTML='';[...ST.mem].sort((a,b)=>b.d.localeCompare(a.d)).forEach((m,i)=>{const c=document.createElement('article');c.className='mc';c.style.setProperty('--r',((i%3)-1)*1.2+'deg');
 c.innerHTML=`${m.demo?'<span class="dm">демо</span>':''}<button class="rm" aria-label="Видалити спогад">×</button><div class="im"><img src="${m.img}" alt=""></div>${m.st?'<canvas class="st" width="168" height="168"></canvas>':''}<small>${fdt(m.d)} · ${m.s} · ${m.l}</small><b>${m.t.replace(/</g,'&lt;')}</b><p>${(m.n||'').replace(/</g,'&lt;')}</p>`;
 if(m.st){const s=STAMPS.find(x=>x.id==m.st);stamp(c.querySelector('.st').getContext('2d'),84,84,76,s,{rot:.12,alpha:.9})}
 c.querySelector('.rm').onclick=()=>{ST.mem=ST.mem.filter(x=>x.id!=m.id);save();renderMem()};tl.append(c)})}
/* ---------- memory maker ---------- */
const TPL=[['Мінімальна класика','min'],['Luxury-плакат','lux'],['Літні спогади','sum'],['Зимова втеча','win'],['Термальний досвід','thm'],['Особистий щоденник','jrn']];
const FMT=[['Story 9:16',1080,1920],['Пост 1:1',1080,1080],['Пост 4:5',1080,1350],['Листівка',1500,1000],['Шпалери',1080,2340]];
const FNT=[['Forum','Forum, serif','Onest, sans-serif'],['Onest','Onest, sans-serif','Onest, sans-serif'],['Мікс','Forum, serif','Onest, sans-serif']];
const CMP=['Текст унизу','Текст угорі','По центру'];
const LIB=['tap','h2o','aqua','rocks','drone','garden','emerald','royal'];
const M={tpl:0,fmt:3,lib:'tap',up:null,name:'',date:'',msg:'Нехай буде тепло: і у воді, і на душі.',fnt:0,cmp:0,st:[],brand:true,url:false};
const chip=(host,items,key,get)=>{const h=$(host);h.innerHTML='';items.forEach((it,i)=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=get(it);b.setAttribute('aria-pressed',get2(key,i,it));b.onclick=()=>{set(key,i,it);chips();drawMk()};h.append(b)})};
const get2=(k,i,it)=>k=='lib'?M.lib==it:k=='st'?M.st.includes(it.id):M[k]==i;const set=(k,i,it)=>{if(k=='lib'){M.lib=it;M.up=null}else if(k=='st'){const x=M.st.indexOf(it.id);x<0?M.st.push(it.id):M.st.splice(x,1)}else M[k]=i};
function chips(){chip('#tpl',TPL,'tpl',x=>x[0]);chip('#fmt',FMT,'fmt',x=>x[0]);chip('#lib',LIB,'lib',x=>({tap:'Золотий кран',h2o:'H₂O',aqua:'Аквапарк',rocks:'Скелі',drone:'З висоти',garden:'Гай',emerald:'Смарагдовий',royal:'Готель'})[x]);chip('#fnt',FNT,'fnt',x=>x[0]);chip('#cmp',CMP,'cmp',x=>x);chip('#kst',STAMPS.filter(s=>ST.stamps.includes(s.id)),'st',x=>x.n);if(!ST.stamps.length)$('#kst').innerHTML='<span class="note">Відкрийте штампи в паспорті, щоб додати їх на листівку.</span>'}
const imgs={};const getImg=src=>imgs[src]||(imgs[src]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src}));
$('#kph').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{M.up=await readImg(f,1800);M.lib=null;chips();drawMk()}catch(x){toast('Не вдалося прочитати це зображення')}};
['kn','kd','km'].forEach(id=>$('#'+id).addEventListener('input',e=>{M[{kn:'name',kd:'date',km:'msg'}[id]]=e.target.value;drawMk()}));
$('#kb').onchange=e=>{M.brand=e.target.checked;drawMk()};$('#ku').onchange=e=>{M.url=e.target.checked;drawMk()};
const T={min:{bg:'#f4efe6',ink:'#14201b',ac:'#8a7a5c'},lux:{bg:'#0b0e0c',ink:'#f2ece0',ac:'#c8a45e'},sum:{bg:'#fbefd9',ink:'#3a2410',ac:'#d9611f'},win:{bg:'#0f2236',ink:'#eef6fb',ac:'#bcdcf0'},thm:{bg:'#0d3f3b',ink:'#f0fffb',ac:'#9fe3d8'},jrn:{bg:'#d9c9a6',ink:'#2a2418',ac:'#7a4a22'}};
let mkTk=0;
async function drawMk(){
 const my=++mkTk;await Promise.all([document.fonts.load('60px Forum','Вікенд'),document.fonts.load('600 20px Onest','Для')]);
 const cv=$('#cv'),[,W,H]=FMT[M.fmt],id=TPL[M.tpl][1],t=T[id],[,fh,fb]=FNT[M.fnt];
 const photo=await getImg(M.up||('/assets/'+K.PH[M.lib||'tap'][0]+'.webp'));if(my!=mkTk)return;
 await renderPoster(cv,W,H,id,t,fh,fb,photo,M);$('#cap').textContent=`${W} × ${H} · ${TPL[M.tpl][0]}`}
function renderPoster(cv,W,H,id,t,fh,fb,img,M){
 cv.width=W;cv.height=H;const g=cv.getContext('2d');g.textBaseline='alphabetic';const u=Math.min(W,H)/1080,tall=H>W*1.2,wide=W>H;
 const cover=(x,y,w,h,r=0)=>{g.save();if(r){g.beginPath();g.roundRect(x,y,w,h,r);g.clip()}if(img){const s=Math.max(w/img.width,h/img.height);g.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s)}else{g.fillStyle=t.ac;g.fillRect(x,y,w,h)}g.restore()};
 const wrap=(txt,w,max)=>{const o=[];let l='';txt.split(/\s+/).filter(Boolean).forEach(wd=>{const x=l?l+' '+wd:wd;if(g.measureText(x).width>w&&l){o.push(l);l=wd}else l=x});if(l)o.push(l);return o.slice(0,max)};
 g.fillStyle=t.bg;g.fillRect(0,0,W,H);
 const name=M.name.trim(),dt=M.date?new Date(M.date+'T12:00:00').toLocaleDateString('uk-UA',{day:'numeric',month:'long',year:'numeric'}):'',msg=M.msg.trim();
 let box={x:0,y:0,w:W,h:H}; // text area
 const full=['lux','win','thm'].includes(id);
 if(id=='min'){const m=70*u;cover(m,m,W-2*m,(M.cmp==1?H*.46:H*.62),wide?16*u:[(W-2*m)/2,(W-2*m)/2,16*u,16*u]);box={x:m,y:M.cmp==1?m:m+H*.62+30*u,w:W-2*m,h:0};if(M.cmp==1)box.y=m+H*.46+40*u}
 else if(id=='sum'){g.fillStyle='#f6a44a';g.beginPath();g.arc(W*(wide?.93:.82),H*(wide?.1:.14),Math.min(W,H)*(wide?.11:.2),0,7);g.fill();g.save();g.translate(wide?W*.27:W/2,wide?H*.5:H*(M.cmp==1?.58:.4));g.rotate(-.045);const pw=Math.min(W,H)*(wide?.5:.78),ph_=pw*1.12;g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=30*u;g.fillStyle='#fff';g.fillRect(-pw/2,-ph_/2,pw,ph_);g.shadowColor='transparent';g.save();g.beginPath();g.rect(-pw/2+22*u,-ph_/2+22*u,pw-44*u,ph_-110*u);g.clip();if(img){const s=Math.max((pw-44*u)/img.width,(ph_-110*u)/img.height);g.drawImage(img,-img.width*s/2,-ph_/2+22*u+((ph_-110*u)-img.height*s)/2,img.width*s,img.height*s)}g.restore();g.restore();box={x:70*u,y:M.cmp==1?70*u:H*(wide?.1:.4)+Math.min(W,H)*(wide?.3:.43),w:W-140*u,h:0};if(wide){box={x:W*.56,y:H*.28,w:W*.38,h:0}}}
 else if(id=='jrn'){g.fillStyle='rgba(0,0,0,.05)';for(let i=0;i<H;i+=34*u)g.fillRect(0,i,W,1);g.save();g.translate(wide?W*.3:W/2,H*(wide?.5:.36));g.rotate(.035);const pw=Math.min(W,H)*(wide?.64:.8),ph_=pw*.78;g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=24*u;g.fillStyle='#fff';g.fillRect(-pw/2,-ph_/2,pw,ph_);g.shadowColor='transparent';g.save();g.beginPath();g.rect(-pw/2+16*u,-ph_/2+16*u,pw-32*u,ph_-32*u);g.clip();if(img){const s=Math.max((pw-32*u)/img.width,(ph_-32*u)/img.height);g.drawImage(img,-img.width*s/2,-img.height*s/2,img.width*s,img.height*s)}g.restore();g.fillStyle='rgba(240,225,170,.85)';g.fillRect(-60*u,-ph_/2-18*u,120*u,40*u);g.restore();box={x:wide?W*.64:70*u,y:wide?H*.22:H*(M.cmp==1?.74:.64),w:wide?W*.3:W-140*u,h:0};if(wide){box={x:W*.62,y:H*.26,w:W*.32,h:0}}}
 else{ // full-bleed: lux / win / thm
  cover(0,0,W,H);const gr=g.createLinearGradient(0,M.cmp==1?0:H,0,M.cmp==1?H:0);gr.addColorStop(0,t.bg+'f2');gr.addColorStop(.55,t.bg+'88');gr.addColorStop(1,t.bg+'00');g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(id=='win'){const r=rng(5);g.fillStyle='#fff';for(let i=0;i<Math.floor(W*H/9000);i++){g.globalAlpha=.25+r()*.6;g.beginPath();g.arc(r()*W,r()*H,.8*u+r()*2.8*u,0,7);g.fill()}g.globalAlpha=1}
  if(id=='thm'){g.strokeStyle=t.ac;g.globalAlpha=.35;g.lineWidth=2*u;for(let i=0;i<4;i++){g.beginPath();g.arc(W/2,H*.3,(Math.min(W,H)*.22)+i*46*u,0,7);g.stroke()}g.globalAlpha=1}
  g.strokeStyle=t.ac;g.globalAlpha=.6;g.lineWidth=2*u;g.strokeRect(40*u,40*u,W-80*u,H-80*u);g.globalAlpha=1;
  box={x:90*u,y:M.cmp==1?110*u:(M.cmp==2?H*.42:H-Math.min(H*.42,520*u)),w:W-180*u,h:0}}
 /* text */
 const cx=M.cmp==2&&full?W/2:box.x;g.textAlign=(M.cmp==2&&full)?'center':'left';
 let y=box.y+(id=='min'||id=='sum'||id=='jrn'?40*u:60*u);
 g.fillStyle=t.ac;g.font=`600 ${22*u}px ${fb}`;g.letterSpacing=6*u+'px';g.fillText(id=='jrn'?'ЩОДЕННИК ПОДОРОЖЕЙ':'КОСИНО · ЗАКАРПАТТЯ',cx,y);g.letterSpacing='0px';y+=(wide?66:90)*u;
 const title=name?name:'Спогад про тепло';g.fillStyle=t.ink;let fs=(wide?96:120)*u;g.font=`${fs}px ${fh}`;while(g.measureText(title).width>box.w&&fs>40*u){fs-=4*u;g.font=`${fs}px ${fh}`}g.fillText(title,cx,y);y+=fs*.28+30*u;
 if(dt){g.fillStyle=t.ac;g.font=`400 ${30*u}px ${fb}`;g.fillText(dt,cx,y);y+=50*u}
 g.fillStyle=t.ink;g.globalAlpha=.9;g.font=`400 ${(wide?36:44)*u}px ${fh}`;wrap('«'+msg+'»',box.w,wide?4:3).forEach(l=>{g.fillText(l,cx,y);y+=(wide?48:58)*u});g.globalAlpha=1;
 /* stamps */
 const ss=STAMPS.filter(s=>M.st.includes(s.id));ss.forEach((s,i)=>{const r=(wide?80:96)*u,sx=W-r-70*u-(i%3)*(r*1.7),sy=(full&&M.cmp!=1||id=='min'&&M.cmp==1?H-r-110*u:H*.5)-Math.floor(i/3)*(r*1.7);stamp(g,Math.max(r+20*u,sx),sy,r,{...s,c:full?t.ac:s.c},{rot:(i%2?.18:-.14),alpha:.9})});
 /* brand */
 if(M.brand||M.url){g.fillStyle=t.ink;g.globalAlpha=.6;g.font=`500 ${20*u}px ${fb}`;g.textAlign='left';g.letterSpacing=4*u+'px';const s=[M.brand?'KOSINO':'',M.url?'kosino.ua':''].filter(Boolean).join('  ·  ');g.fillText(s,60*u,H-50*u);g.letterSpacing='0px';g.globalAlpha=1}
 return Promise.resolve()}
const dl=async()=>{await drawMk();return new Promise(r=>$('#cv').toBlob(r,'image/png'))};
const save_=async()=>{const b=await dl(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`kosino-memory-${FMT[M.fmt][1]}x${FMT[M.fmt][2]}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Збережено')};
$('#kdl').onclick=save_;$('#rvd').onclick=save_;
$('#kgo').onclick=async()=>{await drawMk();$('#rvi').src=$('#cv').toDataURL('image/png');$('#rvt').textContent=(M.name.trim()?M.name.trim()+': ':'')+'ваш спогад проявлено';const r=$('#rvl');r.classList.remove('go');r.classList.add('on');if(calm){r.classList.add('go');return}void r.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.add('go')))};
$('#rvx').onclick=()=>$('#rvl').classList.remove('on','go');addEventListener('keydown',e=>{if(e.key=='Escape')$('#rvl').classList.remove('on','go')});
/* boot */
function renderAll(){renderPass();renderMem();chips();M.name=M.name||'';drawMk()}
M.date=new Date().toISOString().slice(0,10);$('#kd').value=M.date;$('#km').value=M.msg;
renderAll();document.fonts.ready.then(()=>{renderPass();renderMem();drawMk()});tab('pass');addEventListener('resize',()=>tab($('#tabs [aria-selected=true]').dataset.t));
})();
