(function(){
  var $=function(s){return document.querySelector(s)},calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
  // faíscas
  var c=$('#brasa'),x=c.getContext('2d'),W,H,P=[],on=true;
  function tam(){var d=Math.min(devicePixelRatio||1,1.5);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
  function nova(p){p=p||{};p.x=W*(.22+Math.random()*.56);p.y=H+10;p.v=.6+Math.random()*1.9;p.r=.7+Math.random()*2.1;p.f=Math.random()*6;p.t=0;p.m=160+Math.random()*240;return p}
  if(!calmo){tam();addEventListener('resize',tam);for(var i=0;i<60;i++){var q=nova();q.y=H*Math.random();q.t=Math.random()*200;P.push(q)}
    new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;roda()}on=v}).observe(c);
    var roda=function(){if(!on)return;x.clearRect(0,0,W,H);P.forEach(function(p){p.t++;p.y-=p.v;p.x+=Math.sin(p.t*.03+p.f)*.7;var a=1-p.t/p.m;if(a<=0||p.y<0){nova(p);return}x.globalAlpha=a;x.fillStyle=a>.55?'#ffe0a0':'#ff9b3d';x.beginPath();x.arc(p.x,p.y,p.r*(.5+a*.5),0,7);x.fill()});requestAnimationFrame(roda)};roda()}
  // cardápio troca a foto
  var foto=$('#foto'),bs=[].slice.call(document.querySelectorAll('#lista button'));
  function troca(b){if(b.getAttribute('aria-pressed')==='true')return;bs.forEach(function(o){o.setAttribute('aria-pressed',o===b)});var i=new Image();i.alt='';i.src=b.parentNode.dataset.f+'.webp';i.onload=function(){foto.appendChild(i);while(foto.children.length>2)foto.removeChild(foto.firstChild)}}
  bs.forEach(function(b){b.addEventListener('click',function(){troca(b)});b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')troca(b)})});
  // próximos dias abertos (terça a sábado)
  var s=$('[name=d]'),h=new Date(),n=0;for(var k=1;n<7;k++){var d=new Date(h.getFullYear(),h.getMonth(),h.getDate()+k),w=d.getDay();if(w<2)continue;var o=document.createElement('option');o.textContent=d.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});s.appendChild(o);n++}
  $('#f').addEventListener('submit',function(e){e.preventDefault();$('#ok').textContent='Este é um projeto conceito, então nenhuma reserva foi feita. No site real, o pedido chegaria no WhatsApp da casa.'});
})();
