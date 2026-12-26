/* Vitrine da capa: troca o site mostrado conforme o tipo de negócio. */
(function(){
  var j=document.getElementById('janela');if(!j)return;
  var img=j.querySelector('img'),src=j.querySelector('source'),b=[].slice.call(document.querySelectorAll('.ramos button')),vez=0;
  function url(n,c){return 'assets/img/projetos/'+n+(c?'-celular':'')+'.webp'}
  b.forEach(function(x){
    function pre(){new Image().src=url(x.dataset.n,matchMedia('(max-width:700px)').matches)}
    x.addEventListener('pointerenter',pre);x.addEventListener('focus',pre);
    x.addEventListener('click',function(){
      if(x.getAttribute('aria-pressed')==='true')return;var eu=++vez;
      b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});j.classList.add('troca');j.href='projetos/'+x.dataset.n+'/';
      setTimeout(function(){if(eu!==vez)return;src.srcset=url(x.dataset.n,1);img.src=url(x.dataset.n);img.alt='Página inicial do site '+x.dataset.nome;
        (img.decode?img.decode():Promise.resolve()).catch(function(){}).then(function(){if(eu===vez)j.classList.remove('troca')})},200)})});
})();
