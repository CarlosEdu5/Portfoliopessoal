// Menu do celular e formulários de demonstração, comuns aos projetos conceito.
(()=>{const b=document.querySelector('.menu-bt'),n=document.querySelector('.nav');
if(b&&n){const f=a=>{n.classList.toggle('aberta',a);b.setAttribute('aria-expanded',a);b.textContent=a?'Fechar':'Menu'};b.addEventListener('click',()=>f(!n.classList.contains('aberta')));n.addEventListener('click',e=>{if(e.target.closest('a'))f(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('aberta')){f(false);b.focus()}})}
const hoje=new Date();const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
document.querySelectorAll('input[type=date]').forEach(i=>{i.min=iso(hoje)});
window.diaBR=v=>{const[a,m,d]=v.split('-').map(Number);return new Date(a,m-1,d).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})};
document.querySelectorAll('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const t=f.dataset.demo.replace(/\{(\w+)(:dia)?\}/g,(m,k,dia)=>dia&&d[k]?diaBR(d[k]):(d[k]||''));const r=f.querySelector('.retorno');r.textContent=t+' Esta página é uma demonstração, então nada foi enviado.'}));
})();
