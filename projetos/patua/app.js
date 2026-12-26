(function(){
  var $=function(s){return document.querySelector(s)},NS='http://www.w3.org/2000/svg',sv=$('#cena'),L=$('#lama'),E=$('#espuma'),esp=$('#esp'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var M=[[352,116,46],[424,98,22],[508,150,20],[250,186,30],[566,206,15],[312,256,15],[498,262,26],[318,398,52],[372,352,17],[492,446,40],[446,372,18],[262,452,24],[402,300,9]],S=[],pronto=false;
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
  function gota(x,y,r,s){var d='',n=11;for(var i=0;i<=n;i++){var a=i/n*6.283,q=r*(.82+.3*Math.abs(Math.sin(a*2.5+s))),a2=a-3.1416/n,q2=r*1.12*(.86+.3*Math.abs(Math.cos(a*1.7+s)));d+=i?'Q'+(x+Math.cos(a2)*q2).toFixed(1)+' '+(y+Math.sin(a2)*q2).toFixed(1)+' '+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1):'M'+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return d+'Z'}
  function suja(){L.innerHTML='';E.innerHTML='';pronto=false;sv.classList.remove('limpo');S=M.map(function(m,i){return{x:m[0],y:m[1],v:1,e:el('path',{d:gota(m[0],m[1],m[2],i)},L)}})}
  function bolha(x,y){if(E.children.length>70)E.removeChild(E.firstChild);var c=el('circle',{cx:x+(Math.random()-.5)*60,cy:y+(Math.random()-.5)*44,r:6+Math.random()*17,opacity:.93},E);if(!calmo&&c.animate)c.animate([{transform:'translateY(0)',opacity:.95},{transform:'translateY(46px)',opacity:0}],{duration:1500+Math.random()*900,easing:'ease-in',fill:'forwards'}).onfinish=function(){c.remove()};else setTimeout(function(){c.remove()},900)}
  function esfrega(x,y){esp.setAttribute('transform','translate('+x+' '+y+') rotate('+(Math.sin(x*.05)*12)+')');if(pronto)return;var pegou=false;S.forEach(function(s){if(s.v>0&&Math.hypot(s.x-x,s.y-y)<62){s.v-=.12;s.e.style.opacity=Math.max(0,s.v);pegou=true}});if(pegou)bolha(x,y);
    var f=S.filter(function(s){return s.v>0}).length;if(!f){pronto=true;sv.classList.add('limpo');$('#fala').textContent='Caramelo limpo! Agora é a vez do seu.';$('#auto').textContent='Sujar de novo';sv.setAttribute('aria-label','Caramelo limpo e feliz, abanando o rabo na banheira')}else if(f<7)$('#fala').textContent='Quase lá, falta pouca lama.'}
  sv.addEventListener('pointermove',function(e){var m=sv.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);esfrega(p.x,p.y)});
  $('#auto').addEventListener('click',function(){if(pronto){suja();$('#fala').textContent='Passe a esponja nele até a lama sumir.';this.textContent='Dar banho sozinho';return}
    var i=0,t0=0;(function anda(){if(pronto)return;var s=S.filter(function(q){return q.v>0})[0];if(s)esfrega(s.x+Math.sin(++i)*24,s.y+Math.cos(i*1.3)*14);calmo?anda():requestAnimationFrame(anda)})()});
  suja();
  // olha para a esponja
  sv.addEventListener('pointermove',function(e){if(pronto)return;var r=sv.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.5)*12,y=((e.clientY-r.top)/r.height-.35)*9;$('#olhos').setAttribute('transform','translate('+x+' '+y+')')});
  var f=$('#f');f.n.addEventListener('input',function(){$('#placa').textContent=f.n.value.trim()||'seu pet aqui'});
  f.addEventListener('submit',function(e){e.preventDefault();$('#placa').textContent=f.n.value.trim()+' vem aí! (só de exemplo)'});
})();
