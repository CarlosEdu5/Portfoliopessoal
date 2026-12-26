(function(){
  var $=function(s){return document.querySelector(s)},calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
  // janelas da planta: dois pontos e a normal para fora
  var J=[[170,90,250,90,0,-1],[400,90,490,90,0,-1],[540,150,540,250,1,0],[540,330,540,390,1,0],[330,430,430,430,0,1],[100,240,100,340,-1,0]];
  var g=$('#raios'),sol=$('#sol'),hr=$('#hr'),r=$('#hora'),P=J.map(function(){var p=document.createElementNS(NS,'polygon');g.appendChild(p);return p}),mexeu=false;
  function pinta(h){var a=(h-6)/12*Math.PI,sx=Math.cos(a),sy=-Math.sin(a)*.86; // leste à direita, norte em cima
    sol.setAttribute('cx',320+sx*285);sol.setAttribute('cy',250+sy*225);
    var forte=.25+.45*Math.sin(a),alc=430-210*Math.sin(a);
    J.forEach(function(j,i){var luz=j[4]*sx+j[5]*sy;if(luz<=.04){P[i].setAttribute('opacity',0);return}
      P[i].setAttribute('points',[j[0],j[1],j[2],j[3],j[2]-sx*alc,j[3]-sy*alc,j[0]-sx*alc,j[1]-sy*alc].join(' '));P[i].setAttribute('opacity',Math.min(.7,luz*forte*1.4))});
    var hh=Math.floor(h),m=Math.round((h-hh)*60);hr.textContent=hh+'h'+(m?String(m).padStart(2,'0'):'')}
  r.addEventListener('input',function(){mexeu=true;pinta(+r.value)});pinta(9);
  if(!calmo&&'IntersectionObserver' in window)new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function anda(t){if(mexeu)return;var k=Math.min(1,Math.max(0,(t-t0)/3200)),h=6.5+9*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);r.value=h;pinta(h);if(k<1)requestAnimationFrame(anda)})(t0)},{threshold:.5}).observe($('#planta'));
  var t=$('#trilho'),A=$('#ant'),B=$('#pro');function vai(s){t.scrollBy({left:s*(t.children[0].offsetWidth+24),behavior:calmo?'auto':'smooth'})}
  function est(){A.disabled=t.scrollLeft<8;B.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-8}
  A.addEventListener('click',function(){vai(-1)});B.addEventListener('click',function(){vai(1)});t.addEventListener('scroll',est,{passive:true});est();
})();
