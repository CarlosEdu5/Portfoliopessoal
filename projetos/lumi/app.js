// Pedido de encaixe já abre o formulário como urgência.
document.querySelector('[data-urg]').addEventListener('click',()=>{const f=document.querySelector('.horario form');f.elements.motivo.value='urgência';const h=new Date();f.elements.dia.value=f.elements.dia.min});
