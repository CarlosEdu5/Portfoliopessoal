// Filtro e ficha de cada projeto.
const fs=[...document.querySelectorAll('.filtro button')],li=[...document.querySelectorAll('.grade li')],d=document.getElementById('ficha'),ar=[...d.querySelectorAll('article')];let k=0;
fs.forEach(b=>b.addEventListener('click',()=>{fs.forEach(x=>x.setAttribute('aria-pressed',x===b));li.forEach(l=>l.hidden=!!b.dataset.f&&l.dataset.t!==b.dataset.f)}));
function ve(i){k=(i+ar.length)%ar.length;ar.forEach((a,j)=>{a.hidden=j!==k;const h=a.querySelector('h2');j===k?h.id='f-n':h.removeAttribute('id')});if(!d.open)d.showModal();d.scrollTop=0}
document.querySelectorAll('.grade button').forEach(b=>b.addEventListener('click',()=>ve(+b.dataset.p)));
document.getElementById('f-ant').onclick=()=>ve(k-1);document.getElementById('f-prox').onclick=()=>ve(k+1);document.getElementById('f-x').onclick=()=>d.close();
