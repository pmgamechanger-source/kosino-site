(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],K=KD;
if(/[?&]embed=1/.test(location.search))document.body.classList.add('embed');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const readImg=(file,max)=>new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const i=new Image();i.onerror=rej;i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};i.src=fr.result};fr.readAsDataURL(file)});
const TPL=[['Мінімальна класика','min'],['Luxury-плакат','lux'],['Літні спогади','sum'],['Зимова втеча','win'],['Термальний досвід','thm'],['Особистий щоденник','jrn']];
const FMT=[['Story 9:16',1080,1920],['Пост 1:1',1080,1080],['Пост 4:5',1080,1350],['Листівка',1500,1000],['Шпалери',1080,2340]];
const FNT=[['Forum','Forum, serif','Onest, sans-serif'],['Onest','Onest, sans-serif','Onest, sans-serif'],['Мікс','Forum, serif','Onest, sans-serif']];
const CMP=['Текст унизу','Текст угорі','По центру'];
const LIB=['tap','h2o','aqua','rocks','drone','garden','emerald','royal'];
const M={tpl:0,fmt:0,lib:'tap',up:null,name:'',date:'',msg:'Нехай буде тепло: і у воді, і на душі.',fnt:0,cmp:0,st:[],brand:true,url:false};
const chip=(host,items,key,get)=>{const h=$(host);h.innerHTML='';items.forEach((it,i)=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=get(it);b.setAttribute('aria-pressed',get2(key,i,it));b.onclick=()=>{set(key,i,it);chips();drawMk()};h.append(b)})};
const get2=(k,i,it)=>k=='lib'?M.lib==it:k=='st'?M.st.includes(it.id):M[k]==i;const set=(k,i,it)=>{if(k=='lib'){M.lib=it;M.up=null}else if(k=='st'){const x=M.st.indexOf(it.id);x<0?M.st.push(it.id):M.st.splice(x,1)}else M[k]=i};
function chips(){chip('#tpl',TPL,'tpl',x=>x[0]);chip('#fmt',FMT,'fmt',x=>x[0]);chip('#lib',LIB,'lib',x=>({tap:'Золотий кран',h2o:'H₂O',aqua:'Аквапарк',rocks:'Скелі',drone:'З висоти',garden:'Гай',emerald:'Смарагдовий',royal:'Готель'})[x]);chip('#fnt',FNT,'fnt',x=>x[0]);chip('#cmp',CMP,'cmp',x=>x);}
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
 /* brand */
 if(M.brand||M.url){g.fillStyle=t.ink;g.globalAlpha=.6;g.font=`500 ${20*u}px ${fb}`;g.textAlign='left';g.letterSpacing=4*u+'px';const s=[M.brand?'KOSINO':'',M.url?'kosino.ua':''].filter(Boolean).join('  ·  ');g.fillText(s,60*u,H-50*u);g.letterSpacing='0px';g.globalAlpha=1}
 return Promise.resolve()}
const dl=async()=>{await drawMk();return new Promise(r=>$('#cv').toBlob(r,'image/png'))};
const save_=async()=>{const b=await dl(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`kosino-memory-${FMT[M.fmt][1]}x${FMT[M.fmt][2]}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Збережено')};
$('#kdl').onclick=save_;$('#rvd').onclick=save_;
$('#kgo').onclick=async()=>{await drawMk();$('#rvi').src=$('#cv').toDataURL('image/png');$('#rvt').textContent=(M.name.trim()?M.name.trim()+': ':'')+'ваш спогад проявлено';const r=$('#rvl');r.classList.remove('go');r.classList.add('on');if(calm){r.classList.add('go');return}void r.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.add('go')))};
$('#rvx').onclick=()=>$('#rvl').classList.remove('on','go');addEventListener('keydown',e=>{if(e.key=='Escape')$('#rvl').classList.remove('on','go')});

$('#kig').onclick=async()=>{await drawMk();const b=await new Promise(r=>$('#cv').toBlob(r,'image/png')),f=new File([b],'kosino-story.png',{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Мій спогад про Косино'});return}}catch(e){if(e&&e.name=='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='kosino-story.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Збережено. Відкрийте Instagram і додайте картинку зі стрічки як Story чи пост')};
/* boot */
M.date=new Date().toISOString().slice(0,10);$('#kd').value=M.date;$('#km').value=M.msg;
chips();document.fonts.ready.then(drawMk);drawMk();
})();
