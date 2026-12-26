// Filtro do cardápio e passagem da reserva rápida para o formulário completo.
const itens=[...document.querySelectorAll('.carta li')],cx=[...document.querySelectorAll('.filtro input')];
cx.forEach(c=>c.addEventListener('change',()=>{const q=cx.filter(x=>x.checked).map(x=>x.value);let n=0;itens.forEach(i=>{const ok=q.every(v=>i.dataset.t.split(' ').includes(v));i.classList.toggle('fora',!ok);n+=ok});document.getElementById('aviso').textContent=q.length?`${n} pratos destacados`:'Cardápio completo'}));
const f=document.querySelector('.reserva form');
document.getElementById('rapida').addEventListener('submit',e=>{e.preventDefault();for(const[k,v]of new FormData(e.target))f.elements[k].value=v;document.getElementById('reserva').scrollIntoView();f.elements.nome.focus({preventScroll:true})});
document.querySelector('[data-evento]').addEventListener('click',()=>{f.elements.assunto.value='Evento';f.elements.pessoas.value=20});
