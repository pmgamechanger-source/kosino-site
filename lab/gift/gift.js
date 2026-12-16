(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- data ---------- */
const PH={tap:'9e260c37db',massage:'a7517e1760',kids:'6148eb3a9f',royal:'8804297782',romantic:'f2c3a49b34',rocks:'96322dc374',drone:'35a2df8784'};
const KINDS=[
 {id:'amount',t:'Сертифікат на суму',sub:'На будь-які послуги Косино: басейни, SPA, готель і ресторани',img:'drone'},
 {id:'romantic',t:'Романтичний вікенд',sub:'Мансарда Романтік для двох. Басейни, SPA & Wellness і повний пансіон уже у вартості',img:'romantic'},
 {id:'spa',t:'SPA-досвід',sub:'SPA & Wellness: сауни та масаж у спокійному ритмі',img:'massage'},
 {id:'thermal',t:'Термальний день',sub:'Сім басейнів із гарячою водою, що піднімається з 1 200 метрів',img:'tap'},
 {id:'family',t:'Сімейний відпочинок',sub:'Сімейний інклюзивний номер, дитячий басейн із гіркою та дитячий клуб',img:'kids'},
 {id:'hotel',t:'Ночі в Grand Hotel',sub:'Басейни, SPA & Wellness, повний пансіон і паркінг уже у вартості',img:'royal'},
 {id:'custom',t:'Власний подарунок',sub:'Опишіть свій унікальний досвід у Косино',img:'rocks'}];
const THEMES=[
 {n:'Мінімалізм',d:'Світло й тиша',bg:'#f6f2ea',ink:'#14201b',acc:'#8a7a5c',mut:'rgba(20,32,27,.62)',lay:'arch'},
 {n:'Чорне й золото',d:'Вечірній, стриманий',bg:'#0b0e0c',ink:'#f2ece0',acc:'#c8a45e',mut:'rgba(242,236,224,.66)',lay:'full'},
 {n:'Тепла природа',d:'Земля, дерево, тепло',bg:'#e3d3bb',ink:'#1d2e22',acc:'#8a4b24',mut:'rgba(29,46,34,.7)',lay:'arch'},
 {n:'Романтичний',d:'Для двох',bg:'#3a1822',ink:'#fbeeea',acc:'#e8a6a0',mut:'rgba(251,238,234,.74)',lay:'arch'},
 {n:'Зимова колекція',d:'Сезонний випуск',bg:'#0f2236',ink:'#eef6fb',acc:'#bcdcf0',mut:'rgba(238,246,251,.74)',lay:'full'}];
const AMTS=[2000,3000,5000,10000];
const MSG=['З днем народження! Нехай буде тепло: і у воді, і на душі.','Дякую, що ти поруч. Зупинімося разом на кілька днів.','З Новим роком! Нехай він почнеться з тиші й гарячої води.','Просто так. Бо ти заслуговуєш на відпочинок.'];
const MSGL=['День народження','Дякую','Новий рік','Просто так'];
const STEPS=['Подарунок','Дизайн','Слова','Розкрити','Вручити'];
const S={k:-1,t:0,to:'',fr:'',m:'',a:3000,d:'',ct:'',cs:''};
let step=0,maxS=0;
const IM={},load=id=>IM[id]||(IM[id]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='/assets/'+PH[id]+'.webp'}));
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const dFmt=v=>{if(!v)return'';const d=new Date(v+'T12:00:00');return isNaN(d)?'':d.toLocaleDateString('uk-UA',{day:'numeric',month:'long',year:'numeric'})};
const gift=()=>{const K=KINDS[S.k];if(!K)return{title:'Ваш подарунок',sub:'Оберіть, що подарувати',img:'tap',ph:1};
 if(K.id=='amount')return{title:S.a?fmt(S.a)+' грн':'Сума',sub:K.sub,img:K.img};
 if(K.id=='custom')return{title:S.ct||'Ваш подарунок',sub:S.cs||K.sub,img:K.img};
 return{title:K.t,sub:K.sub,img:K.img}};
/* ---------- renderer (1600x1000) ---------- */
function rnd(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
async function render(cv,st,gi){
 const Gf=gift.call(null),T=THEMES[st.t],img=await load(Gf.img),g=cv.getContext('2d'),k=cv.width/1600;
 g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,1600,1000);g.textBaseline='alphabetic';g.textAlign='left';g.letterSpacing='0px';
 const W=1600,H=1000,rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
 const cover=(x,y,w,h)=>{if(!img){g.fillStyle=T.acc;g.fillRect(x,y,w,h);return}const s=Math.max(w/img.width,h/img.height);g.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s)};
 const wrap=(t,w,max)=>{const o=[];let l='';t.split(/\s+/).filter(Boolean).forEach(wd=>{const x=l?l+' '+wd:wd;if(g.measureText(x).width>w&&l){o.push(l);l=wd}else l=x});if(l)o.push(l);return o.slice(0,max)};
 g.fillStyle=T.bg;rr(0,0,W,H,42);g.fill();
 let X,CW;
 if(T.lay=='arch'){
  const ax=104,ay=104,aw=520,ah=792;
  g.save();g.beginPath();g.roundRect(ax,ay,aw,ah,[aw/2,aw/2,22,22]);g.clip();cover(ax,ay,aw,ah);
  const sh=g.createLinearGradient(0,ay+ah*.6,0,ay+ah);sh.addColorStop(0,'transparent');sh.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=sh;g.fillRect(ax,ay,aw,ah);g.restore();
  g.strokeStyle=T.acc;g.lineWidth=2;g.globalAlpha=.8;g.beginPath();g.roundRect(ax-16,ay-16,aw+32,ah+32,[aw/2+16,aw/2+16,34,34]);g.stroke();g.globalAlpha=1;
  X=720;CW=770;
 }else{
  g.save();rr(0,0,W,H,42);g.clip();cover(0,0,W,H);
  const lg=g.createLinearGradient(0,0,W,0);lg.addColorStop(0,T.bg+'f2');lg.addColorStop(.52,T.bg+'d9');lg.addColorStop(1,T.bg+'33');g.fillStyle=lg;g.fillRect(0,0,W,H);
  if(st.t==4){const r=rnd(11);g.fillStyle='#fff';for(let i=0;i<90;i++){g.globalAlpha=.25+r()*.6;g.beginPath();g.arc(r()*W,r()*H,.8+r()*2.6,0,7);g.fill()}g.globalAlpha=1}
  g.restore();X=120;CW=780;
 }
 /* frame */
 g.strokeStyle=T.acc;g.lineWidth=1.6;g.globalAlpha=.55;rr(34,34,W-68,H-68,26);g.stroke();g.globalAlpha=1;
 const R=W-120;
 g.fillStyle=T.acc;g.font='600 21px Onest, sans-serif';g.letterSpacing='6px';g.fillText('ПОДАРУНКОВИЙ СЕРТИФІКАТ',X,170);g.letterSpacing='0px';
 g.fillStyle=T.ink;g.font='62px Forum, serif';g.fillText('Косино',X,246);
 g.fillStyle=T.mut;g.font='400 21px Onest, sans-serif';g.fillText('Термальний курорт · Закарпаття',X,282);
 let fs=112;g.font=fs+'px Forum, serif';while(g.measureText(Gf.title).width>CW&&fs>56){fs-=4;g.font=fs+'px Forum, serif'}
 g.fillStyle=Gf.ph?T.mut:T.acc;g.fillText(Gf.title,X,408+(112-fs)*.2);
 g.fillStyle=T.ink;g.globalAlpha=Gf.ph?.6:1;g.font='400 26px Onest, sans-serif';let y=458;wrap(Gf.sub,CW,2).forEach(l=>{g.fillText(l,X,y);y+=36});g.globalAlpha=1;
 /* message */
 const has=!!st.m.trim();let ms=has?st.m.trim():'Тут з’являться ваші слова';
 let f=42,ls;for(;f>=28;f-=2){g.font='400 '+f+'px Forum, serif';ls=wrap('«'+ms+'»',CW,4);const t=wrap('«'+ms+'»',CW,99);if(t.length<=4)break}
 g.fillStyle=T.ink;g.globalAlpha=has?1:.38;let ly=y+58;ls.forEach(l=>{g.fillText(l,X,ly);ly+=f*1.3});g.globalAlpha=1;
 /* footer */
 g.strokeStyle=T.acc;g.globalAlpha=.4;g.lineWidth=1.4;g.beginPath();g.moveTo(X,H-246);g.lineTo(R,H-246);g.stroke();g.globalAlpha=1;
 const lab=(t,x,al)=>{g.textAlign=al;g.fillStyle=T.acc;g.font='600 17px Onest, sans-serif';g.letterSpacing='4px';g.fillText(t,x,H-200);g.letterSpacing='0px'};
 const val=(t,ph,x,al)=>{g.textAlign=al;const has=!!t.trim();g.fillStyle=T.ink;g.globalAlpha=has?1:.35;g.font='400 46px Forum, serif';g.fillText(has?t:ph,x,H-148);g.globalAlpha=1};
 lab('ДЛЯ',X,'left');val(st.to,'Ім’я одержувача',X,'left');
 const mid=X+CW*.52;
 if(st.d){lab('ВРУЧАЄТЬСЯ',mid,'left');g.textAlign='left';g.fillStyle=T.ink;g.font='400 30px Forum, serif';g.fillText(dFmt(st.d),mid,H-152)}
 lab('ВІД',R,'right');val(st.fr,'Ваше ім’я',R,'right');
 g.textAlign='left';g.fillStyle=T.mut;g.font='400 18px Onest, sans-serif';g.fillText('kosino.ua · 067 907 55 00 · Закарпатська область, село Косонь',X,H-90);
 g.textAlign='right';g.fillText('Попередній макет',R,H-90);g.textAlign='left';
}
/* ---------- live stage ---------- */
const cv=$('#cv'),old=$('#old'),stage=$('#stage'),ct=$('#ct');
let raf=0,tk=0;
const draw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(async()=>{const my=++tk;await fonts();if(my!=tk)return;await render(cv,S);if(my==tk){stage.style.setProperty('--t1',THEMES[S.t].bg);stage.style.setProperty('--t2',THEMES[S.t].ink);step==1&&thumbs()}})};
let fp;const fonts=()=>fp||(fp=Promise.all([document.fonts.load('96px Forum','Вікенд'),document.fonts.load('600 20px Onest','Для'),document.fonts.load('46px Forum','Олени')]));
function swap(){ // cross-fade old frame into new
 if(calm){draw();return}
 old.getContext('2d').clearRect(0,0,1600,1000);old.getContext('2d').drawImage(cv,0,0);old.classList.remove('go');void old.offsetWidth;draw();requestAnimationFrame(()=>requestAnimationFrame(()=>old.classList.add('go')))}
/* tilt */
if(matchMedia('(hover:hover)').matches&&!calm){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ct.style.transform=`rotateY(${x*9}deg) rotateX(${-y*7}deg)`;ct.parentElement.parentElement.querySelector('.shine').style.setProperty('--sx',(x*120+10)+'%')});stage.addEventListener('pointerleave',()=>{ct.style.transform=''})}
/* ---------- UI build ---------- */
const pg=$('#pg');STEPS.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<i>${i+1}</i><span>${s}</span>`;b.onclick=()=>go(i);pg.append(b)});
const gifts=$('#gifts');KINDS.forEach((K,i)=>{const b=document.createElement('button');b.type='button';b.className='gc';b.innerHTML=`<img src="/assets/${PH[K.img]}.webp" alt="" loading="lazy" decoding="async"><span>${K.t}</span><em>✓</em>`;b.onclick=()=>{S.k=i;if(i==0&&!S.a)S.a=3000;sync();swap();msg()};gifts.append(b)});
const des=$('#des');THEMES.forEach((T,i)=>{const b=document.createElement('button');b.type='button';b.className='dc';b.innerHTML=`<canvas width="480" height="300"></canvas><b>${T.n}</b><small>${T.d}</small>`;b.onclick=()=>{S.t=i;sync();swap()};des.append(b)});
const thumbs=()=>$$('.dc').forEach((b,i)=>render(b.firstChild,{...S,t:i}));
AMTS.forEach(a=>{const b=document.createElement('button');b.type='button';b.textContent=fmt(a)+' грн';b.onclick=()=>{S.a=a;$('#amt').value=a;sync();draw()};$('#apre').append(b)});
MSG.forEach((m,i)=>{const b=document.createElement('button');b.type='button';b.textContent=MSGL[i];b.onclick=()=>{S.m=m;$('#msg').value=m;sync();draw()};$('#mpre').append(b)});
const bind=(id,key,fn)=>$(id).addEventListener('input',e=>{let v=e.target.value;if(fn)v=fn(v,e.target);S[key]=v;sync(true);draw()});
bind('#to','to');bind('#fr','fr');bind('#msg','m');bind('#dt','d');bind('#ct_','ct');bind('#cs_','cs');
bind('#amt','a',(v,el)=>{const n=v.replace(/\D/g,'');el.value=n;return+n||0});
const msg=()=>{const K=KINDS[S.k];$('#gdesc').textContent=K?K.sub:'Торкніться картки, щоб обрати подарунок.'};
function sync(light){
 $$('.gc').forEach((b,i)=>b.setAttribute('aria-pressed',i==S.k));$$('.dc').forEach((b,i)=>b.setAttribute('aria-pressed',i==S.t));
 $$('#apre button').forEach(b=>b.setAttribute('aria-pressed',b.textContent.replace(/\D/g,'')==S.a));$$('#mpre button').forEach((b,i)=>b.setAttribute('aria-pressed',S.m==MSG[i]));
 const K=KINDS[S.k]||{};$('#fa').hidden=K.id!='amount';$('#fc').hidden=K.id!='custom';$('#cn').textContent=S.m.length+'/200';
 const ok=valid();$('#nx').disabled=!ok.v;$('#hint').textContent=ok.v?'':ok.h;
 const gi=gift();$('#sum').innerHTML=[['Подарунок',gi.title],['Кому',S.to||'—'],['Від кого',S.fr||'—'],['Дизайн',THEMES[S.t].n],['Вручення',dFmt(S.d)||'одразу']].map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('');
 const pn=$('#gdesc');if(!pn.textContent)msg();
}
function valid(){
 if(step==0&&S.k<0)return{v:0,h:'Оберіть подарунок'};
 if(step==2){const K=KINDS[S.k];if(K.id=='amount'&&!S.a)return{v:0,h:'Вкажіть суму'};if(K.id=='custom'&&!S.ct.trim())return{v:0,h:'Дайте подарунку назву'};if(!S.to.trim())return{v:0,h:'Вкажіть, кому подарунок'}}
 return{v:1,h:''}}
/* ---------- steps ---------- */
function go(n,first){
 if(n>maxS)return;const cur=$('.sp.on'),nx=$$('.sp')[n];if(cur===nx&&!first)return;
 const show=()=>{$$('.sp').forEach(e=>e.classList.remove('on','in','out'));nx.classList.add('on','in');step=n;ui();if(!first)(innerWidth<900?$('#panel'):$('#sw')).scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});if(n==1)thumbs();if(n==3)sync()};
 if(cur&&!first&&!calm){cur.classList.add('out');setTimeout(show,220)}else show()}
function ui(){
 $$('#pg button').forEach((b,i)=>{b.classList.toggle('on',i==step);b.classList.toggle('done',i<step);b.disabled=i>maxS});
 pg.style.setProperty('--p',step/(STEPS.length-1));
 $('#bk').disabled=step==0;$('#nx').textContent=step==4?'Створити ще':step==3?'Далі: вручити':'Далі';
 $('#nv').style.display=step==3?'':'';const ok=valid();$('#nx').disabled=!ok.v;$('#hint').textContent=ok.h;
 $('#cap').textContent=step==4?'Готово до вручення':'Оновлюється наживо'}
$('#nx').onclick=()=>{if(step==4){location.href='/lab/gift/';return}if(!valid().v)return;maxS=Math.max(maxS,step+1);go(step+1)};
$('#bk').onclick=()=>go(step-1);
$('#rev').onclick=()=>reveal();
/* ---------- reveal ---------- */
const rv=$('#rv');let tl;
async function reveal(){
 await fonts();await render(cv,S);
 const T=THEMES[S.t];rv.style.setProperty('--t1',T.bg);rv.style.setProperty('--t2',T.ink);
 const mix=(c,a)=>`color-mix(in srgb,${c} ${a}%,${T.ink==THEMES[0].ink?'#000':'#000'})`;
 const dark=T.bg.length&&parseInt(T.bg.slice(1,3),16)<90;
 rv.style.setProperty('--e1',dark?'#e9e1d2':'#2a3a30');rv.style.setProperty('--e2',dark?'#cfc5b2':'#16251d');rv.style.setProperty('--e3',dark?'#f3ecdd':'#35493d');
 $('#seal').style.cssText='';$('#seal').style.background=T.acc;$('#seal').style.color=dark?'#14201b':'#fff';
 $('#ecard img').src=cv.toDataURL('image/png');
 const rc=$('#rvcv');rc.getContext('2d').drawImage(cv,0,0);
 $('#rf').textContent=S.to.trim()?'Для '+S.to.trim():'Вам подарунок';
 const p=$('#rp');p.innerHTML='';(S.m.trim()?S.m.trim():gift().sub).split(/\s+/).forEach(w=>{const s=document.createElement('span');s.textContent=w+' ';p.append(s)});
 $('#rfr').textContent=S.fr.trim()?'З любов’ю, '+S.fr.trim():'';
 rv.classList.add('on');document.body.style.overflow='hidden';play();
}
function play(){
 tl&&tl.kill();
 const env=$('#env'),card=$('#ecard'),fl=$('#efl'),seal=$('#seal'),rvc=$('#rvc'),rvm=$('#rvm'),rvb=$('#rvb'),ws=$$('#rp span');
 const G=window.gsap;
 gsap.set([env],{clearProps:'all'});gsap.set(card,{clearProps:'all'});gsap.set(fl,{clearProps:'all'});gsap.set(seal,{clearProps:'all'});
 $('#seal').style.background=THEMES[S.t].acc;
 gsap.set([rvc,rvm,rvb],{opacity:0});gsap.set(ws,{opacity:0,y:10});gsap.set(rvc,{xPercent:-50,yPercent:-50,left:'50%',top:'42%',scale:.9});
 gsap.set(rvm,{xPercent:-50,left:'50%'});gsap.set(rvb,{xPercent:-50,left:'50%'});
 sparks();
 const fin=()=>{gsap.set(env,{opacity:0,display:'none'});gsap.set(rvc,{opacity:1,scale:1,top:'42%'});gsap.set(rvm,{opacity:1});gsap.set(ws,{opacity:1,y:0});gsap.set(rvb,{opacity:1});rvb.style.pointerEvents='auto';rvm.style.pointerEvents='auto'};
 if(calm||!G){fin();return}
 tl=gsap.timeline({defaults:{ease:'power3.out'}});
 tl.from(env,{y:90,opacity:0,scale:.9,duration:1.1})
  .to(seal,{scale:1.25,opacity:0,duration:.5,ease:'power2.in'},'+=.35')
  .to(fl,{rotationX:-180,duration:.9,ease:'power2.inOut'},'<.1').set(fl,{zIndex:0},'<.45')
  .to(card,{y:()=>-env.offsetHeight*.62,duration:1.1,ease:'power2.inOut'},'+=.1')
  .set(card,{zIndex:6})
  .to(card,{scale:1.1,duration:.5},'<.3')
  .to(env,{y:'+=300',opacity:0,duration:.9,ease:'power2.in'},'+=.1')
  .to(card,{opacity:0,duration:.4},'<.55')
  .to(rvc,{opacity:1,scale:1,duration:1.1,ease:'power3.out'},'<.1')
  .to(rvm,{opacity:1,duration:.6},'-=.2')
  .to(ws,{opacity:1,y:0,duration:.6,stagger:.06},'<.1')
  .to(rvb,{opacity:1,duration:.6,onStart:()=>{rvb.style.pointerEvents='auto'}},'-=.2');
 rvm.style.pointerEvents='none';
}
function sparks(){ $$('.sp_').forEach(e=>e.remove());if(calm||!window.gsap)return;
 for(let i=0;i<22;i++){const e=document.createElement('i');e.className='sp_';e.style.left=Math.random()*100+'%';e.style.top=60+Math.random()*40+'%';rv.querySelector('.rvs').append(e);gsap.to(e,{opacity:.5,y:-(160+Math.random()*320),duration:4+Math.random()*4,delay:1.2+Math.random()*5,repeat:-1,ease:'sine.inOut',yoyo:false,onRepeat:()=>gsap.set(e,{opacity:0,y:0})})}}
function closeRv(){tl&&tl.kill();rv.classList.remove('on');document.body.style.overflow='';$$('.sp_').forEach(e=>e.remove());$('#rvb').style.pointerEvents='none'}
$('#rx').onclick=closeRv;$('#rrep').onclick=play;
$('#rgo').onclick=()=>{closeRv();if(guest){location.href='/lab/gift/';return}maxS=4;go(4)};
addEventListener('keydown',e=>{if(e.key=='Escape'&&rv.classList.contains('on'))closeRv()});
/* ---------- delivery ---------- */
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)};
const link=()=>location.origin+'/lab/gift/#gift='+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
const blob=async()=>{await fonts();const c=document.createElement('canvas');c.width=1600;c.height=1000;await render(c,S);return[c,await new Promise(r=>c.toBlob(r,'image/png'))]};
$('#dpng').onclick=async()=>{const[,b]=await blob(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='kosino-certificate.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Зображення збережено')};
$('#dpdf').onclick=async()=>{const[c]=await blob(),u=c.toDataURL('image/png');
 const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.append(f);
 f.srcdoc=`<!doctype html><title>Подарунковий сертифікат Косино</title><style>@page{size:A4 landscape;margin:0}html,body{margin:0;height:100%}body{display:grid;place-items:center}img{width:92%;height:auto}</style><img src="${u}" onload="setTimeout(()=>{focus();print()},200)">`;
 setTimeout(()=>f.remove(),60000);toast('Відкриваю вікно друку')};
$('#dlk').onclick=async()=>{const l=link();try{await navigator.clipboard.writeText(l);toast('Посилання скопійовано')}catch(e){prompt('Скопіюйте посилання',l)}};
const mail=()=>{const to=S.to.trim()||'';const sub=encodeURIComponent('Подарунок від Косино'+(S.fr.trim()?' · від '+S.fr.trim():''));const body=encodeURIComponent((to?to+', для вас подарунок!\n\n':'Для вас подарунок!\n\n')+'Розкрийте його за посиланням:\n'+link()+'\n\nКосино · Закарпаття · kosino.ua');$('#dml').href=`mailto:?subject=${sub}&body=${body}`};
$('#dml').addEventListener('click',mail);
const order=()=>{const gi=gift();return['Замовлення подарункового сертифіката Косино','Подарунок: '+gi.title,gi.sub,'Для: '+(S.to||'—'),'Від: '+(S.fr||'—'),'Повідомлення: '+(S.m||'—'),'Дизайн: '+THEMES[S.t].n,'Вручення: '+(dFmt(S.d)||'одразу'),'Макет: '+link()].join('\n')};
$('#dbuy').onclick=()=>{$('#ordt').textContent=order();$('#ord').classList.toggle('on')};
$('#dcp').onclick=async()=>{try{await navigator.clipboard.writeText(order());toast('Замовлення скопійовано')}catch(e){toast('Виділіть текст і скопіюйте вручну')}};
if(/[?&]embed=1/.test(location.search))document.body.classList.add('embed');
/* ---------- boot / guest ---------- */
let guest=false;
const h=location.hash.match(/^#gift=(.+)$/);
if(h){try{Object.assign(S,JSON.parse(decodeURIComponent(escape(atob(h[1])))));guest=true}catch(e){}}
if(guest){document.body.classList.add('guest');$('#gh').textContent=S.to.trim()?S.to.trim()+', вам подарунок':'Вам подарунок';$('#gopen').onclick=reveal;$('#cap').textContent=S.fr.trim()?'Від '+S.fr.trim():''}
else{$('#amt').value=S.a;}
const msh=()=>document.documentElement.style.setProperty('--sh',stage.offsetHeight+'px');msh();addEventListener('resize',msh);new ResizeObserver(msh).observe(stage);sync();go(0,true);ui();draw();document.fonts.ready.then(()=>{fp=null;draw()});
})();
