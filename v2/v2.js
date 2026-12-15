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
burger.onclick=()=>setMenu(!H.classList.contains('menu-open'));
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
const act=i=>{rows.forEach((r,k)=>r.classList.toggle('on',k==i));pics.forEach((p,k)=>p.classList.toggle('on',k==i))};
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)act(+e.target.dataset.i)}),{rootMargin:'-42% 0px -42% 0px'});rows.forEach(r=>io.observe(r));rows.forEach(r=>r.addEventListener('mouseenter',()=>matchMedia('(hover:hover)').matches&&act(+r.dataset.i)))}
act(0);
/* ---------- route form ---------- */
const D='Термальні води Косино, Косонь',rf=$('#rf'),from=$('#from'),rst=$('#rst');
const open=o=>{const u='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(D)+(o?'&origin='+encodeURIComponent(o):'');window.open(u,'_blank','noopener');rst.textContent=o?'Відкрили маршрут з «'+o+'» у Google Maps.':'Відкрили Google Maps: маршрут буде від вашого місця.'};
rf.onsubmit=e=>{e.preventDefault();open(from.value.trim())};
$$('.chips [data-c]').forEach(b=>b.onclick=()=>{from.value=b.dataset.c;open(b.dataset.c)});
$('#copy').onclick=async()=>{const t='Закарпатська область, Берегівський район, село Косонь, Урочище 1',b=$('#copy');try{await navigator.clipboard.writeText(t);b.textContent='Адресу скопійовано'}catch(e){b.textContent=t}setTimeout(()=>b.textContent='Скопіювати адресу',2800)};
/* ---------- idle image warm-up: nothing pops in while scrolling ---------- */
addEventListener('load',()=>{const q=$$('img[loading=lazy]');const run=()=>{const i=q.shift();if(!i)return;i.loading='eager';(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>setTimeout(run,80))};setTimeout(()=>{run();run()},600)});
if(reduce||!window.gsap||!window.ScrollTrigger){H.classList.remove('anim');return}
/* ---------- motion ---------- */
const split=el=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/([ \t\n]+)/).forEach(t=>{if(!t)return;if(/^[ \t\n]+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=t;w.append(s);f.append(w)});c.replaceWith(f)}else if(c.nodeType==1)walk(c)})};walk(el);return $$('.w>span',el)};
const init=()=>{
 /* hero intro */
 const h1=split($('.hero h1'));gsap.set(h1,{yPercent:112});gsap.set('.hero h1',{visibility:'visible'});
 const tl=gsap.timeline({defaults:{ease:'expo.out'},delay:.1});
 tl.to(h1,{yPercent:0,duration:1.4,stagger:.07},0)
   .fromTo('#harch',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.7,clearProps:'clipPath'},.1)
   .fromTo('#harch img',{scale:1.3},{scale:1,duration:2.2},.1)
   .from('[data-fade]',{y:26,opacity:0,duration:1.1,stagger:.1},.55);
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
 /* giant wordmark rises into place */
 gsap.from('.giant',{yPercent:30,opacity:0,ease:'none',scrollTrigger:{trigger:'.ft',start:'top bottom',end:'bottom bottom',scrub:true}});
};
const start=()=>{init();addEventListener('load',()=>ScrollTrigger.refresh())};
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
})();
