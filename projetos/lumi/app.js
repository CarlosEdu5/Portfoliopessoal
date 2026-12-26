(function(){
  var $=function(s){return document.querySelector(s)},NS='http://www.w3.org/2000/svg';
  var E=[[15,'Conversa'],[10,'Exame'],[25,'Cuidado'],[10,'Plano']],g=$('#fatias'),bs=[].slice.call(document.querySelectorAll('#et button')),ac=0;
  var ps=E.map(function(e,i){var a=(ac/60*360-90+1.6)*Math.PI/180,b=((ac+e[0])/60*360-90-1.6)*Math.PI/180;ac+=e[0];var p=document.createElementNS(NS,'path');
    p.setAttribute('d','M'+(200+140*Math.cos(a))+' '+(200+140*Math.sin(a))+'A140 140 0 '+(e[0]>30?1:0)+' 1 '+(200+140*Math.cos(b))+' '+(200+140*Math.sin(b)));p.addEventListener('click',function(){vai(i)});g.appendChild(p);return p});
  function vai(i){ps.forEach(function(p,k){p.setAttribute('class',k===i?'on':'')});bs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});$('#mn').textContent=E[i][0]+' min';$('#mt').textContent=E[i][1]}
  bs.forEach(function(b,i){b.addEventListener('click',function(){vai(i)})});vai(0);
  var D=$('#dias'),H=$('#horas'),hj=new Date(),n=0;
  function op(pai,nome,val,html,sel,des){var l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type='radio';i.name=nome;i.value=val;i.checked=!!sel;i.disabled=!!des;s.innerHTML=html;l.appendChild(i);l.appendChild(s);pai.appendChild(l)}
  for(var k=1;n<6;k++){var d=new Date(hj.getFullYear(),hj.getMonth(),hj.getDate()+k);if(d.getDay()===0||d.getDay()===6||(d.getDate()===1&&d.getMonth()===0))continue;op(D,'dia',d.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}),d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')+'<b>'+d.getDate()+'</b>',n===0);n++}
  ['9h','10h','11h','14h','15h','16h','17h','18h'].forEach(function(h,i){op(H,'hora',h,h,i===1,i===2||i===5)});
  $('#f').addEventListener('submit',function(e){e.preventDefault();var f=e.target;$('#ok').textContent=f.dia.value+', às '+f.hora.value+'. Este é um projeto conceito, então nada foi marcado de verdade.'});
})();
