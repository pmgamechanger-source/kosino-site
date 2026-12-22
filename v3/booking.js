(()=>{
const {$,$$,S,set,fmt,fdate,diff,ROOMS,img,roomTotal,period,addDays}=V3;
const g=$('#bkg'),room=ROOMS.find(r=>r.id==S.room);
const nn=n=>n%10==1&&n%100!=11?'ніч':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'ночі':'ночей';
const ag=a=>a==1?'рік':a>1&&a<5?'роки':'років';
const STEPS=['Номер','Гість','Перевірка','Готово'];
const steps=n=>{$('#steps').innerHTML=STEPS.map((s,i)=>`<li class="${i<n?'done':i==n?'cur':''}" ${i==n?'aria-current="step"':''}><i>${i<n?'✓':i+1}</i><span>${s}</span></li>`).join('')};
if(!room||!S.out||S.out<=S.date){steps(0);g.innerHTML=`<div class="empty"><h2>Спочатку оберіть номер</h2><p>Номер, дати й гості ще не вибрані.</p><a class="btn" href="/v3/hotel/">Обрати номер <i aria-hidden="true"></i></a></div>`;return}
const n=diff(S.date,S.out),tot=roomTotal(room,S.date,S.out),per=Math.round(tot/n);
const kids=S.kids.slice(0,S.ch),G=()=>Object.assign({n:'',s:'',p:'',extra:[]},S.guest||{});
const guests=`${S.ad} ${S.ad==1?'дорослий':'дорослих'}${S.ch?', '+S.ch+' '+(S.ch==1?'дитина':S.ch<5?'дитини':'дітей')+(kids.some(k=>k.age!=null)?' ('+kids.map(k=>k.age!=null?k.age+' '+ag(k.age):'вік не вказано').join(', ')+')':''):''}`;
const sum=`<aside class="bsum"><div class="rim">${room.nophoto?'<div class="nop"><span>Фото номера уточнюється</span></div>':`<img src="${img(room.ph)}" alt="${room.n}">`}</div>
<div class="bs-b"><h2>${room.n}</h2><p class="cap">${room.cap}${room.area?' · '+room.area:''}</p>
<dl><div><dt>Заїзд</dt><dd>${fdate(S.date)}</dd></div><div><dt>Виїзд</dt><dd>${fdate(S.out)}</dd></div><div><dt>Тривалість</dt><dd>${n} ${nn(n)}</dd></div><div><dt>Гості</dt><dd>${guests}</dd></div><div><dt>За ніч</dt><dd>${fmt(per)} грн</dd></div></dl>
<p class="tt"><small>Разом за весь період <span class="demo">Демо</span></small>${fmt(tot)}&nbsp;грн</p>
<p class="note">Входить: басейни, SPA &amp; Wellness, повний пансіон, дитячий клуб, спортзал, паркінг. Туристичний збір 43,24 грн з особи за добу сплачується окремо.</p>
<a class="btn ghost" href="/v3/hotel/" id="chg">Змінити</a></div></aside>`;
const phoneOk=v=>{const d=v.replace(/\D/g,'');if(/^[^\d+]/.test(v.trim()))return false;if(/^\+?380\d{9}$/.test(v.replace(/[\s()-]/g,'')))return true;if(/^0\d{9}$/.test(d))return true;return v.trim().startsWith('+')&&d.length>=10&&d.length<=15&&!d.startsWith('380')};
const nameOk=v=>/^[A-Za-zА-Яа-яЇїІіЄєҐґʼ’'\- ]{2,}$/.test(v.trim());
function form(){steps(1);const v=G();
 g.innerHTML=sum+`<form class="bform" id="bf" novalidate><h2>Дані гостя</h2><p class="note">Поля з * обов’язкові.</p>
 <div class="fr2"><label for="bn">Ім’я *<input id="bn" autocomplete="given-name" value="${v.n}" placeholder="Олена"><em class="fe" id="bne"></em></label><label for="bs">Прізвище *<input id="bs" autocomplete="family-name" value="${v.s}" placeholder="Коваль"><em class="fe" id="bse"></em></label></div>
 <label for="bp">Телефон *<input id="bp" type="tel" inputmode="tel" autocomplete="tel" value="${v.p}" placeholder="+380 67 000 00 00"><em class="fe" id="bpe"></em></label>
 <div id="ex"></div><button class="addg" type="button" id="addg"><i aria-hidden="true">+</i><span>Додати гостя</span></button>
 <div class="acts"><button class="btn" type="submit">Далі: перевірка <i aria-hidden="true"></i></button><button class="btn ghost" type="button" data-call>Замовити дзвінок</button></div>
 <p class="note">Демо: дані нікуди не надсилаються.</p></form>`;
 const maxEx=Math.max(5,S.ad+S.ch-1),exBox=$('#ex');
 const drawEx=()=>{const e=G().extra||[];exBox.innerHTML=e.map((x,i)=>`<fieldset class="exr"><legend>Гість ${i+2}</legend><button type="button" class="rm" data-rm="${i}" aria-label="Прибрати гостя ${i+2}">×</button><div class="fr2"><label>Ім’я<input data-x="n" data-i="${i}" autocomplete="off" value="${x.n||''}" placeholder="Ім’я"></label><label>Прізвище<input data-x="s" data-i="${i}" autocomplete="off" value="${x.s||''}" placeholder="Прізвище"></label></div><label>Телефон<input data-x="p" data-i="${i}" type="tel" inputmode="tel" value="${x.p||''}" placeholder="+380 67 000 00 00"><em class="fe" data-xe="${i}"></em></label></fieldset>`).join('');
  $$('[data-x]',exBox).forEach(x=>x.oninput=()=>{const gg=G();gg.extra[+x.dataset.i][x.dataset.x]=x.value;set({guest:gg},true)});
  $$('[data-rm]',exBox).forEach(b=>b.onclick=()=>{const gg=G();gg.extra.splice(+b.dataset.rm,1);set({guest:gg},true);drawEx()});
  $('#addg').hidden=e.length>=maxEx||!maxEx};
 const keep=()=>{const gg=G();gg.n=$('#bn').value;gg.s=$('#bs').value;gg.p=$('#bp').value;set({guest:gg},true)};
 ['#bn','#bs','#bp'].forEach(s=>$(s).addEventListener('input',keep));
 $('#addg').onclick=()=>{keep();const gg=G();gg.extra.push({n:'',s:'',p:''});set({guest:gg},true);drawEx();$$('[data-x]',exBox).pop().focus()};
 drawEx();
 $('#bf').onsubmit=e=>{e.preventDefault();keep();const nm=$('#bn').value.trim(),sn=$('#bs').value.trim(),ph=$('#bp').value.trim();let bad=null;
  const err=(id,m,el)=>{$('#'+id).textContent=m;$('#'+el).setAttribute('aria-invalid',!!m);if(m&&!bad)bad=el};
  err('bne',!nm?'Вкажіть ім’я':!nameOk(nm)?'Ім’я має містити лише літери':'','bn');err('bse',!sn?'Вкажіть прізвище':!nameOk(sn)?'Прізвище має містити лише літери':'','bs');err('bpe',!ph?'Вкажіть номер телефону':!phoneOk(ph)?'Некоректний номер. Приклад: +380 67 000 00 00':'','bp');
  const ex=(G().extra||[]);$$('[data-xe]').forEach(x=>x.textContent='');
  ex.forEach((x,i)=>{if(!(x.n||x.s||x.p))return;const el=$$('[data-x][data-i="'+i+'"]');const pe=$('[data-xe="'+i+'"]');
   if(!nameOk(x.n||'')){if(!bad)bad=el[0];}else if(!nameOk(x.s||'')){if(!bad)bad=el[1];}else if(x.p&&!phoneOk(x.p)){pe.textContent='Некоректний номер';if(!bad)bad=el[2]}});
  if(bad){(typeof bad=='string'?$('#'+bad):bad).focus();return}check()}}
function check(){steps(2);const v=G(),ex=(v.extra||[]).filter(x=>x.n||x.s||x.p);
 g.innerHTML=sum+`<div class="bform"><h2>Перевірте дані</h2><dl class="chk"><div><dt>Номер</dt><dd>${room.n}</dd></div><div><dt>Дати</dt><dd>${fdate(S.date)} → ${fdate(S.out)}</dd></div><div><dt>Гості</dt><dd>${guests}</dd></div><div><dt>Гість</dt><dd id="c1"></dd></div><div><dt>Телефон</dt><dd id="c2"></dd></div>${ex.length?'<div><dt>Додаткові гості</dt><dd id="c3"></dd></div>':''}<div><dt>Сума</dt><dd>${fmt(tot)} грн <span class="demo">Демо</span></dd></div></dl>
 <div class="acts"><button class="btn" id="bok" type="button">Підтвердити <i aria-hidden="true"></i></button><button class="btn ghost" id="bed" type="button">Редагувати дані</button></div><p class="note">Демо: після підтвердження нічого не буде створено чи списано.</p></div>`;
 $('#c1').textContent=v.n.trim()+' '+v.s.trim();$('#c2').textContent=v.p.trim();if(ex.length)$('#c3').textContent=ex.map(x=>((x.n+' '+x.s).trim()+(x.p?' · '+x.p:''))).join('; ');
 $('#bed').onclick=form;$('#bok').onclick=done}
function done(){steps(4);const v=G();
 g.innerHTML=sum+`<div class="bform done" role="status" aria-live="polite"><p class="ok">✓</p><h2>Демо-сценарій пройдено</h2><p class="big">Демо. Бронювання не створено, кошти не списано.</p><p id="dn2"></p><div class="acts"><a class="btn" href="/v3/hotel/">До вибору номера <i aria-hidden="true"></i></a><a class="btn ghost" href="/v3/#top">На головну</a></div></div>`;
 $('#dn2').textContent=`${v.n.trim()}, так виглядатиме підтвердження після підключення системи бронювання. Введені дані ніде не збережено й нікуди не надіслано.`;
 const gg=G();set({guest:null},true);$('.bform').focus?.()}
form();
})();
