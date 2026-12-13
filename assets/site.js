(function(){
  var d=document, b=d.body, cur=b.getAttribute('data-lang'), alts={};
  try{ alts=JSON.parse(b.getAttribute('data-alts')||'{}'); }catch(e){}
  // remember a language the visitor picked by hand
  d.addEventListener('click',function(ev){
    var a=ev.target.closest&&ev.target.closest('a[data-lang],.chips a[hreflang]');
    if(a){ try{ localStorage.setItem('ros-lang',a.getAttribute('data-lang')||a.getAttribute('hreflang')); }catch(e){} }
  });
  // close the language menu when clicking elsewhere or pressing Escape
  var menu=d.querySelector('details.lang');
  d.addEventListener('click',function(ev){ if(menu&&menu.open&&!menu.contains(ev.target)) menu.open=false; });
  d.addEventListener('keydown',function(ev){ if(ev.key==='Escape'&&menu&&menu.open){ menu.open=false; menu.querySelector('summary').focus(); } });
  // gentle suggestion: offer the page in the browser's language (never redirects)
  function match(tag){
    tag=(tag||'').toLowerCase();
    if(tag==='pt-pt') return 'pt-PT';
    if(tag.indexOf('pt')===0) return 'pt-BR';
    var p=tag.slice(0,2), map={en:'en',es:'es',it:'it',pl:'pl',fr:'fr',de:'de',vi:'vi',ko:'ko'};
    return map[p]||null;
  }
  var pref=null; try{ pref=localStorage.getItem('ros-lang'); }catch(e){}
  if(pref) return;
  var langs=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];
  var want=null; for(var i=0;i<langs.length&&!want;i++){ want=match(langs[i]); }
  if(!want||want===cur||!alts[want]) return;
  var bar=d.getElementById('suggest'), link=d.getElementById('suggest-link');
  if(!bar||!link) return;
  link.textContent=alts[want][0]; link.href=alts[want][1]; bar.hidden=false;
  d.getElementById('suggest-x').addEventListener('click',function(){ bar.hidden=true; try{ localStorage.setItem('ros-lang',cur); }catch(e){} });
})();
