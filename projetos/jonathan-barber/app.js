// Monta a mensagem conforme a pessoa responde, copia e abre a conversa no Instagram.
const f=document.getElementById('f'),pv=document.getElementById('previa'),ok=document.getElementById('ok');
const texto=()=>{const d=Object.fromEntries(new FormData(f)),b=d.bairro.trim(),i=d.ideia.trim().replace(/[.\s]+$/,'');return `Oi, Jonathan! Quero um corte em casa para ${d.quem}. `+(b?`Bairro: ${b}. `:'')+(d.cab?`O cabelo é ${d.cab}. `:'')+(i?`A ideia é: ${i}. `:'')+`O melhor período é ${d.per}. Vou mandar uma foto do cabelo.`};
const m=()=>{pv.textContent=texto()};f.addEventListener('input',m);m();
f.addEventListener('submit',e=>{e.preventDefault();const t=texto();const falha=()=>{ok.textContent='Não deu para copiar sozinho. Selecione o texto em "Sua mensagem", copie e cole na conversa.'};
try{navigator.clipboard.writeText(t).then(()=>{ok.textContent='Mensagem copiada. Agora é só colar na conversa.'},falha)}catch{falha()}
window.open('https://ig.me/m/01jonathan_barber','_blank','noopener')});
