/* спільне для підсторінок: меню, шапка */
(()=>{const hd=document.getElementById('hd'),b=document.getElementById('burger');
const on=()=>hd.classList.toggle('solid',scrollY>20);addEventListener('scroll',on,{passive:true});on();
b.onclick=()=>{const o=!hd.classList.contains('menu-open');hd.classList.toggle('menu-open',o);document.body.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{hd.classList.remove('menu-open');document.body.style.overflow=''}));
document.querySelector('a[data-sched]')?.addEventListener('click',()=>{});
})();
