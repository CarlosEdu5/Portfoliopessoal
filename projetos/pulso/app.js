(function(){
  var $=function(s){return document.querySelector(s)},L=['Agachamento','Prancha','Polichinelo'],li=[].slice.call(document.querySelectorAll('#lista li')),b=$('#vai'),T=$('.timer'),raf=0,som;
  function dur(){return +document.querySelector('[name=r]:checked').value}
  function bip(f,t){try{som=som||new (window.AudioContext||window.webkitAudioContext)();var o=som.createOscillator(),g=som.createGain();o.frequency.value=f;g.gain.setValueAtTime(.12,som.currentTime);g.gain.exponentialRampToValueAtTime(.001,som.currentTime+t);o.connect(g).connect(som.destination);o.start();o.stop(som.currentTime+t)}catch(e){}}
  function zera(){cancelAnimationFrame(raf);raf=0;T.classList.remove('desc');$('#seg').textContent=dur();$('#ex').textContent=L[0];$('#arco').style.strokeDashoffset=0;li.forEach(function(l,i){l.className=i?'':'on'});b.textContent='Começar'}
  function roda(){var F=[];L.forEach(function(n,i){F.push([dur(),n,i,0]);if(i<L.length-1)F.push([10,'Descanso',i+1,1])});var k=-1,fim=0,ult=-1;
    function prox(t){k++;if(k>=F.length){raf=0;$('#seg').textContent='0';$('#ex').textContent='Feito!';li.forEach(function(l){l.className='ok'});$('#avisa').textContent='Circuito completo';b.textContent='De novo';bip(880,.7);return false}
      fim=t+F[k][0]*1000;$('#ex').textContent=F[k][1];$('#avisa').textContent=F[k][1];T.classList.toggle('desc',!!F[k][3]);li.forEach(function(l,i){l.className=i<F[k][2]?'ok':i===F[k][2]?'on':''});bip(F[k][3]?440:760,.35);return true}
    function q(t){if(k<0||t>=fim)if(!prox(t))return;var r=Math.max(0,fim-t),s=Math.ceil(r/1000);if(s!==ult){ult=s;$('#seg').textContent=s;if(s<4&&s>0)bip(600,.08)}$('#arco').style.strokeDashoffset=1-r/(F[k][0]*1000);raf=requestAnimationFrame(q)}
    raf=requestAnimationFrame(q);b.textContent='Parar'}
  b.addEventListener('click',function(){if(raf)zera();else{zera();roda()}});document.querySelectorAll('[name=r]').forEach(function(r){r.addEventListener('change',zera)});zera();
  var G={Segunda:['6h30','12h15','19h'],'Terça':['7h','18h','20h'],Quarta:['6h30','12h15','19h'],Quinta:['7h','18h','20h'],Sexta:['6h30','12h15','18h']},V=[3,1,5,2,4,2,6,3,1,4,2,5,3,1,4],i=0,tab=$('#tab');
  Object.keys(G).forEach(function(d){var c=document.createElement('div');c.innerHTML='<b>'+d+'</b>';G[d].forEach(function(h){var v=V[i++],x=document.createElement('button');x.type='button';x.textContent=h;x.setAttribute('aria-label',d+' às '+h);x.setAttribute('aria-pressed','false');x.addEventListener('click',function(){tab.querySelectorAll('button').forEach(function(y){y.setAttribute('aria-pressed',y===x)});$('#esc').textContent=d+' às '+h+': '+(v===1?'última vaga':v+' vagas de 8');$('#quero').disabled=false});c.appendChild(x)});tab.appendChild(c)});
  $('#quero').addEventListener('click',function(){$('#esc').textContent='Este é um projeto conceito, então a aula não foi marcada de verdade.'});
})();
