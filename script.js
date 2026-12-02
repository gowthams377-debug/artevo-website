
const menu=document.querySelector('.menu');
const links=document.querySelector('.navlinks');
if(menu&&links){menu.addEventListener('click',()=>links.classList.toggle('open'))}
const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
document.querySelectorAll('[data-enquiry]').forEach(form=>form.addEventListener('submit',e=>{
 e.preventDefault();
 const d=new FormData(form);const msg=`Hello Artevo Multimedia,%0AName: ${d.get('name')}%0APhone: ${d.get('phone')}%0ACourse: ${d.get('course')}%0AMessage: ${d.get('message')||''}`;
 window.open(`https://wa.me/916379870377?text=${msg}`,'_blank');
}));
