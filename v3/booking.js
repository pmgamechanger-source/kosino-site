(()=>{
const {$,$$,S,set,fmt,fdate,diff,ROOMS,img,roomTotal,fits,addDays}=V3;
const g=$('#bkg'),room=ROOMS.find(r=>r.id==S.room);
const pl=n=>n%10==1&&n%100!=11?'ніч':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'ночі':'ночей';
if(!room||!S.out||S.out<=S.date){g.innerHTML=`<div class="empty"><h2>Спочатку оберіть номер</h2><p>Номер, дати й гості ще не вибрані.</p><a class="btn" href="/v3/hotel/">Обрати номер <i aria-hidden="true"></i></a></div>`;return}
const n=diff(S.date,S.out),tot=roomTotal(room,S.date,S.out),guests=`${S.ad} дор.${S.ch?' + '+S.ch+' діт.':''}`;
const sum=`<aside class="bsum"><div class="rim">${room.nophoto?'<div class="nop"><span>Фото номера уточнюється</span></div>':`<img src="${img(room.ph)}" alt="${room.n}">`}</div><h2>${room.n}</h2><dl><div><dt>Заїзд</dt><dd>${fdate(S.date)}</dd></div><div><dt>Виїзд</dt><dd>${fdate(S.out)}</dd></div><div><dt>Ночей</dt><dd>${n}</dd></div><div><dt>Гості</dt><dd>${guests}</dd></div></dl><p class="tt"><small>Сума з каталогу <span class="demo">Демо</span></small>${fmt(tot)}&nbsp;грн</p><p class="note">Проживання з повним пансіоном, басейнами й SPA. Туристичний збір 43,24 грн з особи за добу сплачується окремо.</p><a class="lnk" href="/v3/hotel/" id="chg">Змінити номер чи дати</a></aside>`;
function form(v={}){g.innerHTML=sum+`<form class="bform" id="bf" novalidate><h2>Контактні дані</h2><label>Ім’я та прізвище<input id="bn" autocomplete="name" value="${v.n||''}" placeholder="Наприклад, Олена Коваль"></label><label>Телефон<input id="bp" type="tel" inputmode="tel" autocomplete="tel" value="${v.p||''}" placeholder="+380…"></label><p class="cerr" id="be" role="alert"></p><button class="btn" type="submit">Перевірити дані <i aria-hidden="true"></i></button><button class="btn ghost" type="button" data-call>Замовити дзвінок</button><p class="note">Демо: дані нікуди не надсилаються.</p></form>`;
 $('#bf').onsubmit=e=>{e.preventDefault();const nm=$('#bn').value.trim(),ph=$('#bp').value.trim(),d=ph.replace(/\D/g,'');const er=$('#be');
  if(nm.length<2||!/\s/.test(nm)&&nm.length<3){er.textContent='Вкажіть ім’я';$('#bn').focus();return}
  if(d.length<10||d.length>13){er.textContent='Вкажіть коректний номер телефону';$('#bp').focus();return}
  check({n:nm,p:ph})}}
function check(v){g.innerHTML=sum+`<div class="bform"><h2>Перевірте дані</h2><dl class="chk"><div><dt>Номер</dt><dd>${room.n}</dd></div><div><dt>Дати</dt><dd>${fdate(S.date)} → ${fdate(S.out)}, ${n} ${pl(n)}</dd></div><div><dt>Гості</dt><dd>${guests}</dd></div><div><dt>Ім’я</dt><dd></dd></div><div><dt>Телефон</dt><dd></dd></div><div><dt>Сума</dt><dd>${fmt(tot)} грн <span class="demo">Демо</span></dd></div></dl><div class="acts"><button class="btn" id="bok" type="button">Підтвердити <i aria-hidden="true"></i></button><button class="btn ghost" id="bed" type="button">Змінити</button></div></div>`;
 const dd=$$('.chk dd');dd[3].textContent=v.n;dd[4].textContent=v.p;
 $('#bed').onclick=()=>form(v);
 $('#bok').onclick=()=>{g.innerHTML=sum+`<div class="bform done" role="status"><p class="eyebrow">Демо</p><h2>Бронювання не створено</h2><p class="big">Демо. Бронювання не створено, кошти не списано.</p><p>Так виглядатиме підтвердження після підключення системи бронювання. ${v.n}, ми не збережемо ці дані.</p><div class="acts"><a class="btn" href="/v3/#top">На головну <i aria-hidden="true"></i></a><a class="btn ghost" href="/v3/hotel/">До номерів</a></div></div>`}}
form();
})();
