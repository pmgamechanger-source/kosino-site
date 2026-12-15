/* Kosino home v5: a few deliberate moves. Reuses the page globals: $, $$, cl, mob, calm. */
(()=>{
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
const reduce=calm,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const secs=[...$('main').children].filter(e=>e.matches('section,footer'));
const top=e=>e.getBoundingClientRect().top+scrollY;
const natTop=e=>{const p=e.style.position,t=e.style.top;e.style.position='relative';e.style.top='0px';const y=e.getBoundingClientRect().top+scrollY;e.style.position=p;e.style.top=t;return y};

/* smooth scroll */
const lenis=reduce?null:new Lenis({lerp:.1,wheelMultiplier:.95});
if(lenis){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
 const mn=$('#menu');mn.setAttribute('data-lenis-prevent','');new MutationObserver(()=>mn.classList.contains('open')?lenis.stop():lenis.start()).observe(mn,{attributes:true,attributeFilter:['class']})}
const go=(y,now)=>lenis?lenis.scrollTo(y,{immediate:!!now,duration:cl(Math.abs(y-scrollY)/5000,1,2.4),easing:x=>x<.5?8*x**4:1-(-2*x+2)**4/2}):scrollTo({top:y,behavior:now||reduce?'auto':'smooth'});
const target=id=>{const el=id&&document.getElementById(id);if(!el)return null;if(!el.matches('main>*'))return top(el)-90;return natTop(el)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const y=target(a.getAttribute('href').slice(1));if(y==null)return;e.preventDefault();lenis&&lenis.start();go(Math.max(0,y))});
const jump=()=>{if(!location.hash)return;const y=target(decodeURIComponent(location.hash.slice(1)));if(y!=null)go(Math.max(0,y),true)};

/* every scene stays pinned (at its bottom edge if taller than the screen) while the next one slides over it */
const pins=secs.filter((e,i)=>i<secs.length-1&&!e.matches('#hero,.depth,.tour'));
const ruler=document.createElement('div');ruler.setAttribute('aria-hidden','true');ruler.style.cssText='position:fixed;left:-9px;top:0;width:1px;height:100svh;visibility:hidden;pointer-events:none';document.body.append(ruler);
const setPins=()=>{const vh=ruler.offsetHeight||innerHeight;pins.forEach(e=>{e.style.position='sticky';e.style.top=Math.min(0,vh-e.offsetHeight)+'px'})};
if(!reduce){document.documentElement.classList.add('pin');setPins();if(window.ResizeObserver){const ro=new ResizeObserver(()=>{setPins()});pins.forEach(e=>ro.observe(e))}let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=lw||!mob()){lw=innerWidth;setPins()}})}

if(!reduce){
/* 1. the next scene rides over the previous one: it recedes (dims) and is held back a little */
secs.forEach((s,i)=>{const n=secs[i+1];if(!n||!n.matches('.lay,.depth,.wvm,.tour'))return;
 const d=document.createElement('div');d.className='dim';d.setAttribute('aria-hidden','true');s.append(d);
 const st={trigger:n,start:'top bottom',end:'top top',scrub:true,invalidateOnRefresh:true};
 gsap.fromTo(d,{opacity:0},{opacity:.5,ease:'none',scrollTrigger:st})});

/* 2. hero: wordmark and line dissolve as the first scene arrives */
const hr={trigger:'#hero',start:'bottom bottom',end:'bottom top',scrub:true};
gsap.to('#word',{opacity:0,ease:'none',scrollTrigger:hr});gsap.to('.say',{opacity:0,y:-30,ease:'none',scrollTrigger:hr});
ScrollTrigger.create({trigger:'#rest',start:'top top',onToggle:x=>$('#hero').classList.toggle('off',x.isActive||scrollY>innerHeight*3)});

/* 3. one typographic move: headlines and index titles rise word by word from a mask */
$$('main h2,.idx b').filter(h=>!h.children.length&&!h.closest('.surf,.dtitle')&&!h.matches('.pools>h2,.days>h2')).forEach(h=>{const t=h.textContent.trim();h.setAttribute('aria-label',t);
 h.innerHTML=t.split(/ +/).map(w=>`<span class="wm" aria-hidden="true"><span>${w}</span></span>`).join(' ');const w=h.querySelectorAll('.wm>span');gsap.set(w,{yPercent:118});let done=0;
 const play=()=>{if(done)return;done=1;gsap.to(w,{yPercent:0,duration:1.1,ease:'power4.out',stagger:.07})};
 ScrollTrigger.create({trigger:h,start:'top 92%',onEnter:play,onLeave:play,onEnterBack:play})});

/* 4. depth: photographs move slower than the page (spa arch, aquapark) */
$$('[data-par]').forEach(im=>gsap.fromTo(im,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:im.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
}

/* 5. the day index: a photograph follows the cursor */
if(fine&&!reduce){const pk=$('#peek');pk.innerHTML=$$('#idx a').map(a=>`<img src="${IMG[a.dataset.img]}" alt="" decoding="async">`).join('');
 const ims=[...pk.children],mx=gsap.quickTo(pk,'x',{duration:.7,ease:'power3'}),my=gsap.quickTo(pk,'y',{duration:.7,ease:'power3'});
 addEventListener('pointermove',e=>{if(pk.classList.contains('on')){const w=pk.offsetWidth;mx(e.clientX+40);my(e.clientY-w*.66)}},{passive:true});
 $$('#idx a').forEach((a,i)=>{a.addEventListener('pointerenter',e=>{ims.forEach((m,k)=>m.classList.toggle('on',k==i));const w=pk.offsetWidth;gsap.set(pk,{x:e.clientX+40,y:e.clientY-w*.66});pk.classList.add('on')});a.addEventListener('pointerleave',()=>pk.classList.remove('on'))})}

/* keep it measured */
let rt;const re=()=>{clearTimeout(rt);rt=setTimeout(()=>ScrollTrigger.refresh(),200)};
addEventListener('resize',re);addEventListener('load',()=>{re();setTimeout(jump,300)});document.fonts&&document.fonts.ready.then(re);
})();
