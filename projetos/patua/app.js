// Tabela de preços por porte e pelo.
const f=document.getElementById('calc'),v=document.getElementById('valores');
const P=[[72,980,118,[68,88]],[86,1140,136,[84,112]],[98,1290,158,[108,148]]];
function m(){const p=P[+f.elements.p.value],b=p[3][+f.elements.c.value],r=n=>'R$ '+n.toLocaleString('pt-BR');v.innerHTML=[['Creche, dia avulso',p[0]],['Creche, três dias por semana, por mês',p[1]],['Hotel, por diária',p[2]],['Banho',b],['Banho e tosa',Math.round(b*1.75)]].map(([a,n])=>`<div><dt>${a}</dt><dd>${r(n)}</dd></div>`).join('')}
f.addEventListener('change',m);m();
