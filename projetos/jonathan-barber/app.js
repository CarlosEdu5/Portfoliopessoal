(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var im=$$('#lupa img'),bs=$$('.lupa button'),at=0;im[0].classList.add('on');
  bs.forEach(function(b){b.addEventListener('click',function(){var n=+b.dataset.n;if(n===at)return;im.forEach(function(i){i.classList.remove('foi')});im[at].classList.add('foi');im[at].classList.remove('on');im[n].classList.add('on');at=n;bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});
  var T={curto:'M90 204C66 108 130 34 226 32c98-2 150 66 144 150-30-28-70-40-120-40-60 0-110 12-160 62Z',
    cacheado:'M86 208c-22-8-20-34-6-44-12-22 4-42 22-46-2-26 22-42 42-36 6-26 34-38 54-26 14-24 46-26 60-6 20-16 50-8 54 14 24-6 44 14 40 38 22 8 28 36 12 52 8 14 6 30-4 38-30-34-66-48-112-48-60 0-116 14-162 64Z',
    'com franja':'M60 250c-6-50 6-110 40-150 40-50 96-70 146-66 84 8 134 72 124 150-32-30-74-42-122-42-50 0-86 14-108 44-24 32-52 42-80 64Z'};
  var F={baixo:[.72,.9],'médio':[.5,.76],alto:[.3,.56],sem:[.96,1]};
  var f=$('#f');
  function v(n){return f.querySelector('[name='+n+']:checked').value}
  function texto(){return 'Topo '+v('t')+', '+(v('d')==='sem'?'sem degradê':'degradê '+v('d'))+' e '+v('r')+' risco'}
  function pinta(){$('#topo').setAttribute('d',T[v('t')]);var g=F[v('d')];$('#f1').setAttribute('offset',g[0]);$('#f2').setAttribute('offset',g[1]);$('#risco').style.strokeDashoffset=v('r')==='com'?0:1;$('#resumo').textContent=texto()+'.'}
  f.addEventListener('change',pinta);pinta();
  f.addEventListener('submit',function(e){e.preventDefault();
    var b=f.b.value.trim(),m='Oi, Jonathan! Quero um corte em casa'+(b?', no bairro '+b:'')+'. '+texto()+'. Quais horários você tem?';
    var abre=function(ok){$('#ok').textContent=ok?'Pedido copiado. É só colar na conversa do Instagram.':'Copie este pedido: '+m};
    window.open('https://ig.me/m/01jonathan_barber','_blank','noopener');
    if(navigator.clipboard)navigator.clipboard.writeText(m).then(function(){abre(1)},function(){abre(0)});else abre(0)});
})();
