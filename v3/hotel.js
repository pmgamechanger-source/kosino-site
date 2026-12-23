(()=>{
const {$,$$,S,set,fmt,syncKids,fdate,fshort,addDays,diff,ROOMS,img,rimg,fits,roomTotal,period,KD}=V3;
const HERO='https://kosino.ua/wp-content/uploads/2026/05/room-royal-bedroom-05-grand-hotel-kosino.jpg.webp';
const nn=n=>n%10==1&&n%100!=11?'ніч':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'ночі':'ночей';
const age=a=>a==1?'рік':a>1&&a<5?'роки':'років';
if(S.fmt!='stay'||!S.out||S.out<=S.date){const p={out:addDays(S.date,1)};if(S.fmt!='stay')p.fmt='stay';set(p,true)}
/* галерея: фото номера + підписані фото готелю (окремих фото кожного номера в демо немає) */
const CTX=[['terrace','Тераса готелю'],['table','Ресторан готелю'],['garden','Територія Косино']];
const slides=r=>(r.g||[]).slice(0,6).map((u,i)=>[u,'Номер «'+r.n+'» · фото '+(i+1)]);
function summary(){const k=S.kids.slice(0,S.ch).filter(x=>x.age!=null);return `${fshort(S.date)} – ${fshort(S.out)} · ${diff(S.date,S.out)} ${nn(diff(S.date,S.out))} · ${S.ad} дор.${S.ch?' + '+S.ch+' діт.':''}`}
function ctrl(){syncKids();$('#h1').value=S.date;$('#h2').value=S.out;$('#h2').min=addDays(S.date,1);$('#vad').textContent=S.ad;$('#vch').textContent=S.ch;$('#hsmt').textContent=summary();
 $('#hkids').innerHTML=S.kids.slice(0,S.ch).map((k,i)=>`<label class="${k.age==null?'miss':''}">Вік дитини ${i+1}<select data-age="${i}"><option value="">Оберіть</option>${Array.from({length:18},(_,a)=>`<option value="${a}" ${k.age===a?'selected':''}>${a} ${age(a)}</option>`).join('')}</select></label>`).join('');
 $$('[data-age]').forEach(x=>x.onchange=()=>{S.kids[+x.dataset.age].age=x.value===''?null:+x.value;set({touched:true},true);ctrl();list()})}
const card=(r,n,i)=>{const tot=roomTotal(r,S.date,S.out),per=tot/n,hol=[...Array(n)].some((_,j)=>period(addDays(S.date,j))!=0),sl=slides(r),sel=S.room==r.id;
 const ex=r.ch>0?`<li>Додаткове місце: дорослий ${fmt(KD.EXTRA.ad[0])} грн, дитина ${fmt(KD.EXTRA.ch[0])} грн за ніч <span class="demo">Демо</span></li>`:'';
 return `<article class="room${sel?' sel':''}" id="r-${r.id}" data-id="${r.id}"><div class="gal" role="group" aria-roledescription="галерея" aria-label="Фото: ${r.n}"><div class="gtr" tabindex="0">${sl.map((s,j)=>`<figure>${s[0]?`<img src="${s[0]}" onerror="this.onerror=null;this.src='${img(r.ph)}'" alt="${s[1]}" loading="${i<1&&j<1?'eager':'lazy'}" decoding="async">`:'<div class="nop"><span>Фото номера уточнюється</span></div>'}<figcaption>${s[1].split(' · ')[0]}</figcaption></figure>`).join('')}</div><button class="ga l" type="button" aria-label="Попереднє фото">←</button><button class="ga r" type="button" aria-label="Наступне фото">→</button><div class="gd">${sl.map((_,j)=>`<i${j==0?' class="on"':''}></i>`).join('')}</div></div>
 <div class="rin"><div class="rt"><h3>${r.n}</h3>${sel?'<span class="chosen">Ваш вибір</span>':''}</div>
 <dl class="rs"><div><dt>Вмістимість</dt><dd>${r.cap}</dd></div><div><dt>Площа</dt><dd>${r.area||'уточнюється'}</dd></div></dl>
 <p class="rdesc">${r.d}</p>${r.am.length?`<ul class="am pre">${r.am.slice(0,4).map(a=>`<li>${a}</li>`).join('')}</ul>`:''}<p class="rinc"><b>Входить:</b> басейни, SPA &amp; Wellness, повний пансіон, дитячий клуб</p>
 <div class="rp"><p class="pn"><b>${fmt(per)}&nbsp;грн</b><span> за ніч ${hol?'(середня, є святкові дати)':''}</span></p><p class="ptot"><span class="pl">Разом</span> ${fmt(tot)}&nbsp;грн <span>за ${n}&nbsp;${nn(n)}</span> <span class="demo">Демо</span></p></div>
 <div class="acts"><button class="btn ghost" type="button" data-more="${r.id}" aria-expanded="false" aria-controls="m-${r.id}">Детальніше</button><button class="btn" type="button" data-book="${r.id}">Забронювати <i aria-hidden="true"></i></button></div>
 <div class="more" id="m-${r.id}"><div class="mi"><p>${r.d}</p>${r.am.length?`<p class="mh">У номері</p><ul class="am">${r.am.map(a=>`<li>${a}</li>`).join('')}</ul>`:'<p class="note">Комплектація уточнюється.</p>'}<p class="mh">Входить у вартість</p><ul class="am">${KD.INCLUDED.map(a=>`<li>${a}</li>`).join('')}</ul><ul class="ex"><li>${r.note||'Прання оплачується окремо'}</li>${ex}<li>Туристичний збір 43,24 грн з особи за добу сплачується окремо</li></ul></div></div></div></article>`};
function list(){
 const n=diff(S.date,S.out),box=$('#rooms'),miss=S.kids.slice(0,S.ch).some(k=>k.age==null);
 $('#hsmt').textContent=summary();$('#herr').textContent=miss?'Вкажіть вік кожної дитини, щоб показати підходящі номери':'';
 if(miss){box.innerHTML='';$('#hcount').textContent='';$('#hnote').textContent='';return}
 const suit=ROOMS.filter(r=>fits(r,S)).sort((a,b)=>roomTotal(b,S.date,S.out)-roomTotal(a,S.date,S.out)),hid=ROOMS.length-suit.length;
 $('#hcount').textContent=suit.length?`Підходить номерів: ${suit.length}. ${n} ${nn(n)}, ${S.ad} дор.${S.ch?' + '+S.ch+' діт.':''}`:'';
 box.innerHTML=suit.length?suit.map((r,i)=>card(r,n,i)).join(''):'<div class="empty"><h3>Для такої кількості гостей у демо немає номера</h3><p>Зменште кількість гостей або зателефонуйте нам.</p><button class="btn" data-call type="button">Замовити дзвінок <i aria-hidden="true"></i></button></div>';
 $('#hnote').textContent=(hid?`Не показано номерів, які не вміщують обраних гостей: ${hid}. `:'')+'Ціни демонстраційні. Новорічні та січневі дати тарифікуються вище.';
 $$('.more').forEach(m=>m.classList.remove('on'));
 $$('[data-more]').forEach(b=>b.onclick=()=>{const m=$('#m-'+b.dataset.more),o=!m.classList.contains('on');m.classList.toggle('on',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Згорнути':'Детальніше'});
 $$('[data-book]').forEach(b=>b.onclick=()=>{set({room:b.dataset.book},true);location.href='/v3/booking/'});
 $$('.gal').forEach(g=>{const t=$('.gtr',g),d=$$('.gd i',g),go=k=>{const w=t.clientWidth,c=Math.round(t.scrollLeft/w),x=Math.max(0,Math.min(d.length-1,c+k));t.scrollTo({left:x*w,behavior:'smooth'})};$('.ga.l',g).onclick=()=>go(-1);$('.ga.r',g).onclick=()=>go(1);
  t.addEventListener('scroll',()=>{const c=Math.round(t.scrollLeft/t.clientWidth);d.forEach((x,i)=>x.classList.toggle('on',i==c))},{passive:true});
  t.addEventListener('keydown',e=>{if(e.key=='ArrowRight'){e.preventDefault();go(1)}if(e.key=='ArrowLeft'){e.preventDefault();go(-1)}})});
 const f=suit[0]||ROOMS[0];$('#hhimg').src=HERO;
}
const sm=$('#hsm');sm.onclick=()=>{const o=!$('#hsb').classList.contains('open');$('#hsb').classList.toggle('open',o);sm.setAttribute('aria-expanded',o)};
$('#h1').onchange=e=>{if(!e.target.value)return;const p={date:e.target.value};if(S.out<=p.date)p.out=addDays(p.date,1);set(p,true);ctrl();list()};
$('#h2').onchange=e=>{if(!e.target.value||e.target.value<=S.date){ctrl();return}set({out:e.target.value},true);ctrl();list()};
$$('[data-g]').forEach(x=>x.onclick=()=>{const k=x.dataset.g,p={touched:true};if(k=='ad-')p.ad=Math.max(1,S.ad-1);if(k=='ad+')p.ad=Math.min(10,S.ad+1);if(k=='ch-')p.ch=Math.max(0,S.ch-1);if(k=='ch+')p.ch=Math.min(8,S.ch+1);set(p,true);ctrl();list()});
ctrl();list();
if(location.hash.startsWith('#r-')||S.room){const t=$('#r-'+(S.room||''));if(t&&document.referrer.includes('/booking'))setTimeout(()=>t.scrollIntoView({block:'center'}),300)}
/* панель внизу екрана: з потоку плавно «з'їжджає» вниз і стискається; місце в потоці зберігається (без стрибків) */
(()=>{const V2=/hotel-2|[?&]v=2/.test(location.href);if(V2)document.documentElement.classList.add('sv2');const hs=$('.hs'),ftr=document.querySelector('footer');let h0=0,tick=false,sx=0,tgt=0,raf2=0;const step=()=>{raf2=0;sx+=(tgt-sx)*.14;if(Math.abs(tgt-sx)<.5)sx=tgt;hsb.style.setProperty('--sx',sx.toFixed(1)+'px');if(sx!==tgt)raf2=requestAnimationFrame(step)};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),R=300;
 const upd=()=>{tick=false;const vh=innerHeight,safe=0,p=clamp(scrollY/R,0,1);
  const cs=getComputedStyle(hs),w0=hs.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  hsb.style.setProperty('--w0',w0+'px');hsb.style.setProperty('--p',p.toFixed(3));
  if(p===0){hs.style.removeProperty('--hsh');hsb.style.setProperty('--dy','0px');const hh=hsb.offsetHeight;h0=hh;hs.style.setProperty('--hsh',hh+'px')}else if(h0)hs.style.setProperty('--hsh',h0+'px');
  const hc=hsb.offsetHeight,nb=hs.getBoundingClientRect().top+hc,tb=vh-14,dy=(1-p)*(nb-tb);hsb.style.setProperty('--dy',dy.toFixed(1)+'px');
  hsb.classList.toggle('stuck',p>=.98);hsb.classList.toggle('side',V2&&p>=.6);
  const rooms=[...document.querySelectorAll('.room')];let best=null,bd=1e9;rooms.forEach((r,i)=>{const b=r.getBoundingClientRect(),d=Math.abs(b.top+b.height/2-vh/2);if(d<bd){bd=d;best={r,i}}});
  if(V2&&best&&innerWidth>860){const rin=best.r.querySelector('.rin');if(rin){const q=rin.getBoundingClientRect(),wc=clamp(q.width,360,460),right=best.i%2===0,cx=right?q.right-wc/2:q.left+wc/2;hsb.style.setProperty('--wc',wc+'px');tgt=p*(cx-innerWidth/2)}}else tgt=0;
  if(Math.abs(sx-tgt)>.5&&!raf2){raf2=1;requestAnimationFrame(step)}
  if(ftr){const fr=ftr.getBoundingClientRect();hsb.classList.toggle('away',fr.top<vh-40)}};
 const req=()=>{if(!tick){tick=true;requestAnimationFrame(upd)}};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{h0=0;hs.style.removeProperty('--hsh');req()});addEventListener('load',req);
 if('ResizeObserver' in window)new ResizeObserver(()=>{if(scrollY<2)req()}).observe(hsb);
 upd()})();
})();
