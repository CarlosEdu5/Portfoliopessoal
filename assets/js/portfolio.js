// PREÇOS: troque "preco" pelo valor que você quer cobrar. "periodo" aparece depois do preço (ex.: "/mês").
// Os nomes também estão na lista do formulário (index.html) e em functions/api/contato.js: se mudar um nome, mude nos três.
// Os projetos e os recursos avançados ficam direto no index.html.
window.PLANOS = [
  { nome:"Essencial", preco:"500", periodo:"", desc:"Uma página profissional para começar a receber contatos.", destaque:false,
    itens:["1 landing page, feita para o celular","Design na sua identidade visual","Botão de WhatsApp e formulário","Publicação com HTTPS","2 rodadas de revisão"] },
  { nome:"Completo", preco:"800", periodo:"", desc:"A página pronta e a base para acharem você no Google.", destaque:false,
    itens:["Tudo do Essencial","Domínio e e-mail profissional configurados","SEO básico e Google Search Console","Política de Privacidade, Termos e cookies","Medição de visitas","3 rodadas de revisão"] },
  { nome:"Avançado", preco:"1.500", periodo:"", desc:"Um site que também trabalha: agenda, vende ou organiza.", destaque:false,
    itens:["Tudo do Completo","Até 5 páginas","1 recurso avançado à sua escolha","Treinamento para você usar","30 dias de ajustes depois de publicar","4 rodadas de revisão"] }
];
window.MANUTENCAO = [
  { nome:"Básica", preco:"80", periodo:"/mês", desc:"Site no ar, atualizado e com cópia de segurança. Inclui 1 alteração por mês." },
  { nome:"Padrão", preco:"150", periodo:"/mês", desc:"Tudo da Básica, até 3 alterações de texto e imagem por mês e suporte pelo WhatsApp." },
  { nome:"Completa", preco:"290", periodo:"/mês", desc:"Tudo da Padrão, até 8 alterações por mês, relatório mensal de visitas e prioridade no atendimento." }
];
