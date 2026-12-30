/* Origem da visita (ordem do William, 30/12/2026). Guarda a origem na sessão só com os cookies aceites; o endereço manda sempre.
   Ao abrir o WhatsApp, a mensagem começa pela frase que o sistema lê. As frases são exatas: não mudar sem mudar também no sistema. */
(function(){
  var NOME='da Hair Clinic',CHAVE='hc-origem',P=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','gbraid','wbraid'];
  function aceite(){try{return localStorage.getItem('hc-cookies-v2')==='aceitar'}catch(e){return false}}
  function doEndereco(){var q=new URLSearchParams(location.search),o={};P.forEach(function(k){var v=q.get(k);if(v)o[k]=v.slice(0,300)});return o}
  function guardar(){try{
    if(!aceite()){sessionStorage.removeItem(CHAVE);return}
    var o=doEndereco();if(Object.keys(o).length)sessionStorage.setItem(CHAVE,JSON.stringify(o))}catch(e){}}
  function ler(){var o=doEndereco();if(Object.keys(o).length||!aceite())return o;
    try{return JSON.parse(sessionStorage.getItem(CHAVE)||'{}')||{}}catch(e){return {}}}
  function frase(){var o=ler(),s=(o.utm_source||'').toLowerCase(),m=(o.utm_medium||'').toLowerCase(),pago=/paid|cpc|ppc/.test(m);
    if(o.gclid||o.gbraid||o.wbraid||(s==='google'&&pago))return 'Vim pelo anúncio do Google';
    if(s==='google')return 'Vim pela ficha do Google';
    if(pago&&/facebook|instagram|meta|^fb$|^ig$/.test(s))return 'Vim pelo anúncio '+NOME;
    if(s==='instagram'||/^\/bio(\/|$)/.test(location.pathname))return 'Vim pelo Instagram '+NOME;
    return 'Vim pelo site '+NOME}
  var WA=/^https:\/\/(wa\.me\/\d|api\.whatsapp\.com\/send\/?\?(.*&)?phone=)/;
  function whatsapp(url){if(!WA.test(url))return url;
    var u=new URL(url),t=u.searchParams.get('text')||'';
    t=t.replace(/^Olá(\s+[A-ZÀ-Ý][A-Za-zÀ-ÿ]+)?\s*[!,.]\s*|^Olá\s*/,'').replace(/^(vim pelo site|vi o vosso site|vim do Instagram)(\s+e\s+|[.,]\s*)/i,'');
    u.searchParams.set('text',('Olá! '+frase()+'. '+t.charAt(0).toUpperCase()+t.slice(1)).trim());
    return u.href.replace(/\+/g,'%20')}
  function clique(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
    var h=a.dataset.waOriginal||a.href;if(!WA.test(h))return;a.dataset.waOriginal=h;a.href=whatsapp(h)}
  document.addEventListener('click',clique,true);document.addEventListener('auxclick',clique,true);
  guardar();window.addEventListener('pagehide',guardar);
  window.origemVisita={ler:ler,frase:frase,whatsapp:whatsapp};
  /* O formulário do sistema pode ler daqui quando o endereço não traz a origem. */
  window.scOrigem=ler;
})();

/* O formulário do sistema é um iframe que só lê o endereço: junta-lhe a origem guardada, se o endereço não a trouxer. */
(function(){
  function passar(){var o=window.origemVisita.ler();
    document.querySelectorAll('iframe[data-sc-formulario]:not([data-origem])').forEach(function(f){
      f.setAttribute('data-origem','1');var u=new URL(f.src),mudou=false;
      Object.keys(o).forEach(function(k){if(!u.searchParams.get(k)){u.searchParams.set(k,o[k]);mudou=true}});if(mudou)f.src=u.href})}
  new MutationObserver(passar).observe(document.documentElement,{childList:true,subtree:true});passar();
})();
