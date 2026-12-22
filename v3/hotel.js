(()=>{
const {$,$$,S,set,fmt,calc,syncKids,fdate,addDays,diff,ROOMS,img,fits,roomTotal,split}=V3;
const pl=(n)=>n%10==1&&n%100!=11?'ніч':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'ночі':'ночей';
if(S.fmt!='stay'||!S.out||S.out<=S.date){const p={out:addDays(S.date,1)};if(S.fmt!='stay')p.fmt='stay';set(p,true)}
function ctrl(){syncKids();$('#h1').value=S.date;$('#h2').value=S.out;$('#h2').min=addDays(S.date,1);$('#vad').textContent=S.ad;$('#vch').textContent=S.ch;
 $('#hkids').innerHTML=S.kids.slice(0,S.ch).map((k,i)=>`<label class="${k.age==null?'miss':''}">Вік дитини ${i+1}<select data-age="${i}"><option value="">Оберіть</option>${Array.from({length:18},(_,a)=>`<option value="${a}" ${k.age===a?'selected':''}>${a} ${a==1?'рік':a>1&&a<5?'роки':'років'}</option>`).join('')}</select></label>`).join('');
 $$('[data-age]').forEach(x=>x.onchange=()=>{S.kids[+x.dataset.age].age=x.value===''?null:+x.value;set({touched:true},true);ctrl();list()})}
function list(){
 const n=diff(S.date,S.out),box=$('#rooms'),miss=S.kids.slice(0,S.ch).some(k=>k.age==null);
 $('#herr').textContent=miss?'Вкажіть вік кожної дитини, щоб показати підходящі номери':'';
 if(miss){box.innerHTML='';$('#hnote').textContent='';return}
 const suit=ROOMS.filter(r=>fits(r,S)),oth=ROOMS.filter(r=>!fits(r,S));
 const card=r=>{const tot=roomTotal(r,S.date,S.out),per=tot/n,sel=S.room==r.id;
  return `<article class="room" data-id="${r.id}"><div class="rim">${r.nophoto?'<div class="nop"><span>Фото номера уточнюється</span></div>':`<img src="${img(r.ph)}" alt="${r.n}" loading="lazy" decoding="async">`}</div>
  <div class="rin"><h3>${r.n}</h3><p class="cap">${r.cap}${r.area?' · '+r.area:''}</p><p class="pr"><b>${fmt(per)}&nbsp;грн</b> за ніч <span class="demo">Демо</span></p><p class="pt">${fmt(tot)}&nbsp;грн за ${n}&nbsp;${pl(n)}</p>
  <div class="acts"><button class="btn ghost" type="button" data-more="${r.id}" aria-expanded="false">Детальніше</button><button class="btn" type="button" data-book="${r.id}">Забронювати <i aria-hidden="true"></i></button></div>
  <div class="more" id="m-${r.id}" hidden><p>${r.d}</p>${r.am.length?`<ul>${r.am.map(a=>`<li>${a}</li>`).join('')}</ul>`:'<p class="note">Перелік зручностей уточнюється.</p>'}<p class="note">Входить: басейни, SPA &amp; Wellness, повний пансіон, дитячий клуб, спортзал, паркінг. ${r.note||'Додаткове місце та прання оплачуються окремо.'}</p></div></div></article>`};
 box.innerHTML=suit.length?suit.map(card).join(''):'<p class="cerr">Для такої кількості гостей у демо немає номера. <button class="lnk" data-call type="button">Замовити дзвінок</button></p>';
 $('#hnote').textContent=oth.length?'Інші номери не вміщують обраних гостей, тому їх не показано. Туристичний збір 43,24 грн з особи за добу сплачується окремо. Ціни демонстраційні.':'Туристичний збір 43,24 грн з особи за добу сплачується окремо. Ціни демонстраційні.';
 $$('[data-more]').forEach(b=>b.onclick=()=>{const m=$('#m-'+b.dataset.more),o=m.hidden;m.hidden=!o;b.setAttribute('aria-expanded',o);b.textContent=o?'Згорнути':'Детальніше'});
 $$('[data-book]').forEach(b=>b.onclick=()=>{set({room:b.dataset.book},true);location.href='/v3/booking/'});
 const f=suit[0]||ROOMS[0];$('#hhimg').src=img(f.nophoto?'romantic':f.ph);
}
$('#h1').onchange=e=>{if(!e.target.value)return;const p={date:e.target.value};if(S.out<=p.date)p.out=addDays(p.date,1);set(p,true);ctrl();list()};
$('#h2').onchange=e=>{if(!e.target.value||e.target.value<=S.date){ctrl();return}set({out:e.target.value},true);list()};
$$('[data-g]').forEach(x=>x.onclick=()=>{const k=x.dataset.g,p={touched:true};if(k=='ad-')p.ad=Math.max(1,S.ad-1);if(k=='ad+')p.ad=Math.min(10,S.ad+1);if(k=='ch-')p.ch=Math.max(0,S.ch-1);if(k=='ch+')p.ch=Math.min(8,S.ch+1);set(p,true);ctrl();list()});
ctrl();list();
})();
