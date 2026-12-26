/* Cordas da capa: vibram quando o ponteiro cruza. O som só existe se a pessoa ligar.
   E a rolagem automática das telas dos projetos. */
(function(){
  var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.getElementById('cordas');
  if(c&&c.getContext){
    var x=c.getContext('2d'),W,H,C=[],raf=0,vis=true,px=null,py=0,ac=null,som=false;
    // escala pentatônica, do grave para o agudo
    var N=[130.8,146.8,164.8,196,220,261.6,293.7,329.6,392,440,523.3,587.3,659.3,784,880,1046.5];
    function tam(){var d=Math.min(devicePixelRatio||1,1.75);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
      var n=W<700?9:16;C=[];for(var i=0;i<n;i++){var k=i/(n-1);C.push({x:W*(.04+.92*k),a:0,t:0,f:.011+.012*k,l:3.4-2.5*k,y:.5,n:N[Math.round(k*15)]})}pinta(performance.now())}
    function pinta(t){raf=0;x.clearRect(0,0,W,H);var viva=false;C.forEach(function(s){var dt=t-s.t,a=s.a*Math.exp(-dt/950);if(a>.25)viva=true;
      x.beginPath();for(var i=0;i<=44;i++){var v=i/44,env=Math.sin(v*Math.PI),d=a*Math.cos(dt*s.f)*(env*.75+.25*Math.sin(v*Math.PI*2)*(s.y>.5?-1:1));if(i)x.lineTo(s.x+d,v*H);else x.moveTo(s.x+d,0)}
      x.lineWidth=s.l;x.strokeStyle='rgba(240,201,196,'+(.2+Math.min(.65,a/34))+')';x.stroke()});if(viva&&vis&&!calmo)raf=requestAnimationFrame(pinta)}
    function toca(s,forca,y){s.a=Math.min(46,10+forca);s.t=performance.now();s.y=y;if(!raf&&!calmo)raf=requestAnimationFrame(pinta);if(!som||!ac)return;
      var o=ac.createOscillator(),p=ac.createOscillator(),g=ac.createGain(),h=ac.createGain(),q=ac.currentTime;o.type='triangle';o.frequency.value=s.n;p.frequency.value=s.n*2;h.gain.value=.25;g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.09,q+.006);g.gain.exponentialRampToValueAtTime(.0008,q+1.5);o.connect(g);p.connect(h).connect(g);g.connect(ac.destination);o.start();p.start();o.stop(q+1.6);p.stop(q+1.6)}
    var capa=c.parentNode;
    capa.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),nx=e.clientX-r.left;py=(e.clientY-r.top)/H;if(px!==null)C.forEach(function(s){if((s.x-px)*(s.x-nx)<=0&&nx!==px)toca(s,Math.abs(nx-px)*1.3,py)});px=nx},{passive:true});
    capa.addEventListener('pointerleave',function(){px=null});
    capa.addEventListener('pointerdown',function(e){var r=c.getBoundingClientRect(),nx=e.clientX-r.left,m=C[0];C.forEach(function(s){if(Math.abs(s.x-nx)<Math.abs(m.x-nx))m=s});if(e.target.closest('a,button'))return;toca(m,28,(e.clientY-r.top)/H);px=nx},{passive:true});
    function arpejo(){C.forEach(function(s,i){setTimeout(function(){toca(s,22,.4)},i*70)})}
    var b=document.getElementById('som');
    if(b)b.addEventListener('click',function(){som=!som;if(som){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}b.setAttribute('aria-pressed',som);b.textContent=som?'Desligar o som':'Ligar o som das cordas';if(som)arpejo()});
    new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf&&!calmo)raf=requestAnimationFrame(pinta)}).observe(c);
    var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(tam,120)});tam();if(!calmo)setTimeout(arpejo,350);
  }
  // telas dos projetos: descem com o mouse em cima; no toque, a que está no meio da tela
  var L=[].slice.call(document.querySelectorAll('.proj a'));if(calmo||!L.length)return;
  function liga(a){var t=a.querySelector('.tela'),i=t.firstElementChild,d=Math.max(0,i.offsetHeight-t.offsetHeight);if(d<20)return;a.style.setProperty('--desce',d+'px');a.style.setProperty('--dur',Math.max(3,d/230)+'s');a.classList.add('rola')}
  function solta(a){a.classList.remove('rola')}
  if(matchMedia('(hover:hover)').matches)L.forEach(function(a){a.addEventListener('pointerenter',function(){liga(a)});a.addEventListener('pointerleave',function(){solta(a)});a.addEventListener('focus',function(){if(a.matches(':focus-visible'))liga(a)});a.addEventListener('blur',function(){solta(a)})});
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?liga(e.target):solta(e.target)})},{rootMargin:'-42% 0px -42% 0px'});L.forEach(function(a){io.observe(a)})}
})();
