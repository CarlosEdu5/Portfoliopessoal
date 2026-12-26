/* Retrato em gravura: cada linha é uma corda, com a espessura vinda da foto. Ela vibra perto do ponteiro. */
(function(){
  var D=window.RETRATO,b=document.getElementById('retrato');if(!D||!b||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var c=document.createElement('canvas'),x=c.getContext('2d');if(!x)return;c.setAttribute('aria-hidden','true');b.appendChild(c);
  var s=atob(D.d),n=D.N,m=D.L1-D.L0,w=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)w[i]=s.charCodeAt(i);
  var a=new Float32Array(m),t0=new Float64Array(m),X=new Float32Array(m),e=1,raf=0,vis=true,ini=performance.now(),mx=0,my=-999,tinta=getComputedStyle(b).color,Y=new Float32Array(m*n);
  for(var L=0;L<m;L++)for(i=0;i<n;i++){var u=(i*D.passo-D.cx)/520,y=(L+D.L0)*D.P;Y[L*n+i]=y+u*u*62*(y<D.cy?1:-.35)}
  function tam(){var d=Math.min(devicePixelRatio||1,2),l=b.clientWidth;c.width=l*d;c.height=b.clientHeight*d;e=l*d/D.W;pede()}
  function pinta(t){raf=0;x.setTransform(e,0,0,e,0,0);x.clearRect(0,0,D.W,D.H);x.fillStyle=tinta;var viva=false,abre=Math.min(1,(t-ini)/1500);if(abre<1)viva=true;x.beginPath();
    for(var L=0;L<m;L++){var am=a[L]*Math.exp(-(t-t0[L])/620),fase=(t-t0[L])*.024;if(am>.15)viva=true;else am=0;
      var k=Math.max(0,Math.min(1,abre*2.2-L/m*1.2)),ini0=-1;
      for(var i=0;i<=n;i++){var v=i<n?w[L*n+i]:0;if(v&&ini0<0)ini0=i;if(!v&&ini0>=0){if(i-ini0>1)faixa(L,ini0,i,am,fase,k);ini0=-1}}}
    x.fill();if(viva&&vis)pede()}
  function faixa(L,p,q,am,fase,k){var i,h,y,d;function dy(i){if(!am)return 0;var z=(i*D.passo-X[L])/170;return am*Math.exp(-z*z)*Math.cos(fase-Math.abs(z)*2.2)}
    for(i=p;i<q;i++){h=w[L*n+i]/255*D.P*.54*k;y=Y[L*n+i]+dy(i);i===p?x.moveTo(i*D.passo,y-h):x.lineTo(i*D.passo,y-h)}
    for(i=q-1;i>=p;i--){h=w[L*n+i]/255*D.P*.54*k;x.lineTo(i*D.passo,Y[L*n+i]+dy(i)+h)}x.closePath()}
  function pede(){if(!raf)raf=requestAnimationFrame(pinta)}
  b.addEventListener('pointermove',function(ev){var r=b.getBoundingClientRect(),nx=(ev.clientX-r.left)/r.width*D.W,ny=(ev.clientY-r.top)/r.height*D.H,f=Math.min(15,2+Math.hypot(nx-mx,ny-my)*.35),lo=Math.min(ny,my<0?ny:my)-22,hi=Math.max(ny,my<0?ny:my)+22,ag=performance.now();
    for(var L=0;L<m;L++){var y=(L+D.L0)*D.P;if(y>lo&&y<hi){a[L]=f;t0[L]=ag;X[L]=nx}}mx=nx;my=ny;pede()},{passive:true});
  b.addEventListener('pointerleave',function(){my=-999});
  new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)pede()}).observe(b);addEventListener('resize',tam);tam();b.classList.add('vivo');
})();
