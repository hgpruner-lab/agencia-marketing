// Modo (enviar | trabalho), numeração de páginas e bloco de contato.
(function(){
  var q=new URLSearchParams(location.search), modo=q.get('modo')==='trabalho'?'trabalho':'enviar';
  document.body.classList.add(modo);
  var C=window.CFG||{}, n=(q.get('whats')||C.whatsapp||'').replace(/\D/g,''), ig=C.instagram||'whdrinks';
  var WA='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 34l2.2-7.4A14.5 14.5 0 1 1 13.6 32z"/><path d="M15 13.5c-1 1-1.3 2.6 0 5.200s4 5.2 6.8 6.300c2 .8 3.6.300 4.7-1.200l-3.3-2.3-1.8 1.300c-1.5-.800-3-2.3-3.8-3.900l1.3-1.700z"/></svg>';
  var IG='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="28" height="28" rx="8"/><circle cx="20" cy="20" r="6.5"/><circle cx="28.3" cy="11.7" r=".8" fill="currentColor"/></svg>';
  function fmt(d){var m=d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);return m?'('+m[1]+') '+m[2]+'-'+m[3]:d;}
  document.querySelectorAll('.contato').forEach(function(el){
    var msg=encodeURIComponent(el.dataset.msg||'Oi! Recebi a apresentação da WH Drinks e quero marcar uma degustação.');
    var igBtn=function(cls,txt){return '<a class="btn '+cls+'" href="https://www.instagram.com/'+ig+'/">'+IG+txt+'</a>';};
    var h='';
    var pl=el.dataset.pl==='1';
    if(n){ h='<a class="btn" href="https://wa.me/'+n+'?text='+msg+'">'+WA+(pl?'Chamem':'Chame')+' no WhatsApp</a>'+igBtn('ghost','@'+ig)+'<p class="sub">WhatsApp '+fmt(n)+' · Instagram @'+ig+'</p>'; }
    else if(modo==='trabalho'){ h='<span class="btn">'+WA+'WhatsApp [WHATSAPP]</span>'+igBtn('ghost','@'+ig)+'<p class="sub">Falta o número do WhatsApp comercial (preencher em fonte/config.js).</p>'; }
    else { h=igBtn('',(pl?'Chamem':'Chame')+' no direct · @'+ig)+'<p class="sub">Ou '+(pl?'respondam':'responda')+' a mensagem em que esta apresentação chegou.</p>'; }
    el.innerHTML=h;
  });
  var pgs=[].slice.call(document.querySelectorAll('.page')).filter(function(p){return getComputedStyle(p).display!=='none';});
  pgs.forEach(function(p,i){var f=p.querySelector('.foot .n'); if(f) f.textContent=String(i+1).padStart(2,'0')+' / '+String(pgs.length).padStart(2,'0');});
  window.FONT_CHECKS=["700 40px 'Playfair Display'","italic 400 40px 'Playfair Display'","400 40px 'Inter Tight'","600 40px 'Inter Tight'","700 40px 'Inter Tight'"];
})();
