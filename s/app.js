(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,H=document.documentElement;
const hd=$('#hd'),ruler=$('#ruler');
/* ---------- smooth scroll ---------- */
let lenis=null;
if(!reduce&&window.Lenis&&window.gsap){gsap.registerPlugin(ScrollTrigger);lenis=new Lenis({lerp:.1,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
else if(window.gsap&&window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
const go=(id,instant)=>{const e=$(id);if(!e)return;const y=e.getBoundingClientRect().top+scrollY-(id=='#top'?0:70);if(lenis)lenis.scrollTo(y,{duration:instant?0:1.4,easing:t=>1-Math.pow(1-t,4)});else scrollTo({top:y,behavior:reduce?'auto':'smooth'})};
/* ---------- menu + anchors ---------- */
const burger=$('#burger'),setMenu=o=>{H.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);lenis&&(o?lenis.stop():lenis.start());if(!lenis)document.body.style.overflow=o?'hidden':''};
burger&&(burger.onclick=()=>setMenu(!H.classList.contains('menu-open')));
addEventListener('keydown',e=>{if(e.key=='Escape')setMenu(false)});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2||!$(id))return;e.preventDefault();setMenu(false);setTimeout(()=>{go(id);history.replaceState(null,'',id)},H.classList.contains('menu-open')?0:0)}));
/* ---------- header, ruler, current section ---------- */
const bar=$('#bar');let ly=0;const secs=$$('main>section[id]'),links=$$('.hd nav a');
const onScroll=()=>{const y=scrollY;bar&&bar.classList.toggle('on',y>innerHeight*.8&&y<document.documentElement.scrollHeight-innerHeight*1.6);hd.classList.toggle('solid',y>40);hd.classList.toggle('up',y>ly&&y>innerHeight*.9&&!H.classList.contains('menu-open'));ly=y;
 const max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.min(1,Math.max(0,y/max)):0;ruler.style.setProperty('--p',p);ruler.firstElementChild.nextElementSibling.textContent=Math.round(p*1200).toLocaleString('uk-UA').replace(/\s/g,' ')+' м';ruler.classList.toggle('on',y>innerHeight*.4);
 let cur='';secs.forEach(s=>{const r=s.getBoundingClientRect();if(r.top<innerHeight*.45&&r.bottom>innerHeight*.45)cur='#'+s.id});links.forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==cur))};
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* ---------- pools: active row drives the picture ---------- */
const rows=$$('#plist li'),pics=$$('#pst img');
const SH=['999px 999px 24px 24px','50%','999px 24px 999px 24px','44px','24px 24px 999px 999px','999px 999px 999px 24px','999px 24px 24px 999px'],pa=$('#pst'),pcap=$('.pcap'),pcn=$('#pcn'),pct=$('#pct');let cur=-1;
const act=i=>{rows.forEach((r,k)=>r.classList.toggle('on',k==i));pics.forEach((p,k)=>p.classList.toggle('on',k==i));if(i===cur)return;cur=i;if(pa)pa.style.borderRadius=SH[i%SH.length];if(pcap&&rows[i]){pcap.classList.add('sw');setTimeout(()=>{pcn.textContent=rows[i].dataset.n;pct.textContent=rows[i].dataset.t;pcap.classList.remove('sw')},260)}};
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)act(+e.target.dataset.i)}),{rootMargin:'-42% 0px -42% 0px'});rows.forEach(r=>io.observe(r));rows.forEach(r=>r.addEventListener('mouseenter',()=>matchMedia('(hover:hover)').matches&&act(+r.dataset.i)))}
act(0);
/* ---------- route form ---------- */
const D='Термальні води Косино, Косонь',rf=$('#rf'),from=$('#from'),rst=$('#rst');
const open=o=>{const u='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(D)+(o?'&origin='+encodeURIComponent(o):'');window.open(u,'_blank','noopener');rst.textContent=o?'Відкрили маршрут з «'+o+'» у Google Maps.':'Відкрили Google Maps: маршрут буде від вашого місця.'};
rf&&window.KRoute&&KRoute({form:rf,input:from,status:rst,map:$('#vmap'),result:$('#rres'),chips:$$('.chips button'),geo:$('#geo'),colors:{paper:'#f3efe6',accent:'#b04e1d'}});
$('#copy')&&($('#copy').onclick=async()=>{const t='Закарпатська область, Берегівський район, село Косонь, Урочище 1',b=$('#copy');try{await navigator.clipboard.writeText(t);b.textContent='Адресу скопійовано'}catch(e){b.textContent=t}setTimeout(()=>b.textContent='Скопіювати адресу',2800)});
/* ---------- idle image warm-up: nothing pops in while scrolling ---------- */
addEventListener('load',()=>{const q=$$('img[loading=lazy]');const run=()=>{const i=q.shift();if(!i)return;i.loading='eager';(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>setTimeout(run,80))};setTimeout(()=>{run();run()},600)});
window.KS={lenis,go,setMenu};document.dispatchEvent(new Event('ks:ready'));if(reduce||!window.gsap||!window.ScrollTrigger){H.classList.remove('anim');return}
/* ---------- motion ---------- */
const split=el=>{if(!el)return[];const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/([ \t\n]+)/).forEach(t=>{if(!t)return;if(/^[ \t\n]+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=t;w.append(s);f.append(w)});c.replaceWith(f)}else if(c.nodeType==1)walk(c)})};walk(el);return $$('.w>span',el)};
const init=(ready)=>{
 /* hero intro */
 const h1=split($('.hero h1'));if(h1.length){gsap.set(h1,{yPercent:112});gsap.set('.hero h1',{visibility:'visible'});
 const tl=gsap.timeline({defaults:{ease:'expo.out'},paused:true});Promise.resolve(ready).then(()=>tl.play());
 tl.to(h1,{yPercent:0,duration:1.4,stagger:.07},0)
   .fromTo('#harch',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.7,clearProps:'clipPath'},.1)
   .fromTo('#harch img',{scale:1.3},{scale:1,duration:2.2},.1)
   .from('[data-fade]',{y:26,opacity:0,duration:1.1,stagger:.1},.55);}
 /* headings */
 $$('[data-split]:not(.hero h1)').forEach(el=>{const w=split(el);gsap.set(w,{yPercent:112});gsap.set(el,{visibility:'visible'});gsap.to(w,{yPercent:0,duration:1.2,ease:'expo.out',stagger:.045,scrollTrigger:{trigger:el,start:'top 88%',once:true}})});
 /* manifest: words light up as you read */
 const mw=split($('[data-words]'));gsap.fromTo(mw,{opacity:.14},{opacity:1,ease:'none',stagger:.15,scrollTrigger:{trigger:'.manifest p',start:'top 78%',end:'bottom 52%',scrub:true}});
 /* picture reveals: a frame opens, the photo settles */
 $$('[data-mask]').forEach(el=>{const im=$('img',el);gsap.fromTo(el,{clipPath:'inset(10% 10% 10% 10% round 36px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',clearProps:'clipPath',scrollTrigger:{trigger:el,start:'top 96%',end:'top 52%',scrub:true}});
  if(im&&!im.hasAttribute('data-par'))gsap.fromTo(im,{scale:1.22},{scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top 96%',end:'bottom 30%',scrub:true}})});
 $$('img[data-par]').forEach(im=>{im.style.transform='scale(1.14)';gsap.fromTo(im,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:im.parentElement,start:'top bottom',end:'bottom top',scrub:true}})});
 /* aqua frame: photo drifts inside, frame rises */
 gsap.fromTo('.aqua .fr>img',{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:'.aqua .fr',start:'top bottom',end:'bottom top',scrub:true}});
 gsap.from('.aq3 div',{y:34,opacity:0,duration:1,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:'.aq3',start:'top 88%',once:true}});
 /* lists glide in */
 [['.rt li','.rt'],['.spl li','.spl'],['.led li','.pr3'],['.stat','.water .r'],['.ph3 a','.ph3'],['.fgrid article','.fgrid']].forEach(([a,t])=>{gsap.from(a,{y:38,opacity:0,duration:1.1,ease:'expo.out',stagger:.07,scrollTrigger:{trigger:t,start:'top 86%',once:true}})});
 /* page tone follows the section */
 $$('[data-bg]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:x=>{if(x.isActive)H.style.setProperty('--bg',s.dataset.bg=='mist'?'var(--mist)':'var(--paper)')}}));
};

/* ---------- extras: steam, cursor, magnets, descent, marquee, counters ---------- */
const fmt=n=>Math.round(n).toLocaleString('uk-UA').replace(/\s/g,' ');
function extras(){
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 /* hero steam */
 const cv=$('#hsteam');if(cv){const g=cv.getContext('2d'),sp=document.createElement('canvas');sp.width=sp.height=128;{const s=sp.getContext('2d'),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(190,96,44,.5)');r.addColorStop(.5,'rgba(190,96,44,.16)');r.addColorStop(1,'rgba(190,96,44,0)');s.fillStyle=r;s.fillRect(0,0,128,128)}
  let W=0,Hh=0;const size=()=>{const r=cv.parentElement.getBoundingClientRect();W=cv.width=Math.round(r.width/2);Hh=cv.height=Math.round(r.height/2)};size();addEventListener('resize',size);
  const P=Array.from({length:innerWidth<860?9:16},()=>({x:Math.random(),t:Math.random(),s:.6+Math.random()*.9,v:.018+Math.random()*.03,a:.45+Math.random()*.5}));let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv.parentElement);let last=0;
  gsap.ticker.add(t=>{if(!on||document.hidden)return;const dt=Math.min(.05,t-last);last=t;g.clearRect(0,0,W,Hh);for(const p of P){p.t+=p.v*dt*8;if(p.t>1){p.t=0;p.x=Math.random()}const z=(.18+p.t*.42)*p.s*Math.max(W,Hh)*.7;g.globalAlpha=Math.sin(p.t*Math.PI)*.34*p.a;g.drawImage(sp,p.x*W+Math.sin(p.t*5+p.s*7)*22-z/2,Hh*(1.02-p.t*.8)-z/2,z,z)}})}
 if(!fine)return setupScroll();
 /* cursor ring */
 const cur=$('#cur');if(cur){let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;cur.classList.add('on')},{passive:true});document.addEventListener('mouseleave',()=>cur.classList.remove('on'));
  gsap.ticker.add(()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;cur.style.transform=`translate(${x}px,${y}px)`});
  document.addEventListener('mouseover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,input,.plist li,.arch,.im')))}
 /* magnetic buttons */
 $$('.btn,.burger').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.22,y:(e.clientY-r.top-r.height/2)*.32,duration:.45,ease:'power3.out'})});b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.9,ease:'elastic.out(1,.4)'}))});
 /* hero: picture follows the hand */
 const hero=$('.hero'),hi=$('#harch img'),dsc=$('.disc');if(hero&&hi){const qx=gsap.quickTo(hi,'x',{duration:1.2,ease:'power3'}),qy=gsap.quickTo(hi,'y',{duration:1.2,ease:'power3'}),dx=gsap.quickTo(dsc,'x',{duration:1.4,ease:'power3'}),dy=gsap.quickTo(dsc,'y',{duration:1.4,ease:'power3'});
  hero.addEventListener('mousemove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;qx(-nx*26);qy(-ny*22);dx(nx*44);dy(ny*36)})}
 setupScroll();
}
function setupScroll(){
 /* the descent: scroll goes 1 200 metres down */
 const DS=$('#descent'),D=DS&&$('.dst',DS);if(D){const st=$('#dstr'),dn=$('#dn'),say=$('#dsay'),mob=innerWidth<860;
  gsap.set(st,{y:0});gsap.set(D,{color:'#14201b'});gsap.set(D,{'--g':0});D.style.setProperty('--p',0);D.style.setProperty('--g',0);D.style.setProperty('--w',0);dn.textContent='0';say.textContent='Усе починається на поверхні';let st_=0;
  const tl=gsap.timeline({defaults:{ease:'none'}});
  tl.to(st,{y:()=>-(st.offsetHeight-innerHeight),duration:.7},0).to({},{duration:.3},.7).to(D,{color:'#fff7ee',duration:.12},.32);
  ScrollTrigger.create({trigger:DS,start:'top top',end:'bottom bottom',scrub:.6,animation:tl,invalidateOnRefresh:true,onUpdate:s=>{const p=s.progress;D.style.setProperty('--p',p.toFixed(4));D.style.setProperty('--g',Math.max(0,Math.min(1,(p-.45)/.4)).toFixed(3));D.style.setProperty('--w',p<.72?0:Math.min(1,(p-.72)/.16).toFixed(3));const e=p<.06?0:Math.min(1,(p-.06)/.62);dn.textContent=fmt(1200*(e*e*(3-2*e)));const ed=e*e*(3-2*e),m=1200*ed;D.style.setProperty('--d',ed.toFixed(4));D.style.setProperty('--pool',Math.max(0,Math.min(1,(p-.86)/.12)).toFixed(3));D.classList.toggle('pe',m>=330);D.style.setProperty('--dd',ed.toFixed(3));D.querySelectorAll('.dfacts li').forEach(l=>l.classList.toggle('on',ed>=+l.style.getPropertyValue('--t')));D.classList.toggle('pb',m>=828);const k=m<330?0:m<828?1:m<1199?2:3;if(k!=st_){st_=k;say.textContent=['Усе починається на поверхні','Уже глибше, ніж висота Ейфелевої вежі','Глибше, ніж Бурдж-Халіфа','1 200 метрів: звідси вода піднімається гарячою'][k]}}})}
 /* marquee rows ride the scroll */
 $$('.mqr').forEach(r=>{const d=+r.dataset.dir;gsap.fromTo(r,{xPercent:d<0?0:-40},{xPercent:d<0?-40:0,ease:'none',scrollTrigger:{trigger:'.mq',start:'top bottom',end:'bottom top',scrub:.5}})});
 /* hotel: the small arch drifts against the big photo; prices count up */
 gsap.fromTo('.hcol .sm',{yPercent:18},{yPercent:-14,ease:'none',scrollTrigger:{trigger:'.hcol',start:'top bottom',end:'bottom top',scrub:.6}});
 $$('[data-num]').forEach(el=>{const v=+el.dataset.num,o={n:0};ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>gsap.to(o,{n:v,duration:1.6,ease:'expo.out',onUpdate:()=>el.textContent=fmt(o.n),onComplete:()=>el.textContent=fmt(v)})})});
 /* aqua: a small pill opens to the full frame */
 gsap.fromTo('.aqua .fr',{clipPath:'inset(14% 16% 14% 16% round 220px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',clearProps:'clipPath',scrollTrigger:{trigger:'.aqua .fr',start:'top 92%',end:'top 8%',scrub:.6}});
 /* price leaders draw */
 ScrollTrigger.batch('.led li',{start:'top 94%',once:true,onEnter:b=>b.forEach((e,i)=>setTimeout(()=>e.classList.add('in'),i*80))});
 /* food arches float at different speeds */
 $$('.fgrid article').forEach((a,i)=>gsap.fromTo(a,{y:0},{y:-(i*34),ease:'none',scrollTrigger:{trigger:'.fgrid',start:'top bottom',end:'bottom top',scrub:.6}}));
 /* spa mosaic */
 $$('.mos>div').forEach((m,i)=>gsap.fromTo(m,{y:i==1?40:i==2?-30:0},{y:i==1?-40:i==2?30:-20,ease:'none',scrollTrigger:{trigger:'.mos',start:'top bottom',end:'bottom top',scrub:.6}}));
 /* wordmark: letters rise one by one */
 const g=$('.giant');if(g){const t=g.textContent;g.textContent='';const sp=[...t].map(ch=>{const l=document.createElement('span');l.className='l';const s=document.createElement('span');s.textContent=ch;l.append(s);g.append(l);return s});g.setAttribute('aria-label',t);gsap.set(sp,{yPercent:105});gsap.to(sp,{yPercent:0,duration:1.3,ease:'expo.out',stagger:.07,scrollTrigger:{trigger:g,start:'top 92%',once:true}})}
}

const intro=$('#intro');
const runIntro=()=>new Promise(res=>{if(!intro){res();return}lenis&&lenis.stop();const n=$('#inum'),o={v:0};let done=false;const fin=()=>{if(done)return;done=true;intro.style.clipPath='inset(0 0 100% 0)';setTimeout(()=>{intro.remove();lenis&&lenis.start()},1100);res()};
 gsap.to(o,{v:1200,duration:1.5,ease:'power2.inOut',onUpdate:()=>n.textContent=Math.round(o.v).toLocaleString('uk-UA').replace(/\s/g,'\u00a0'),onComplete:()=>setTimeout(fin,150)});setTimeout(fin,3800)});
const start=()=>{const intro_=runIntro();init(intro_);extras();addEventListener('load',()=>{ScrollTrigger.refresh();try{if(location.hash.length>1&&$(location.hash))setTimeout(()=>go(location.hash,true),60)}catch(e){}})};
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
})();
