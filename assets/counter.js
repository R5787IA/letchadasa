/* ביקורים וצפיות (GoatCounter), וסימון "קראתי" שנשמר רק בדפדפן של הקורא. */
(function(){
  var c=document.currentScript,GC='https://letchadasa-zohar.goatcounter.com',LIVE=location.hostname==='r5787ia.github.io';
  var P=location.pathname,L=(P.match(/\/(en|yi)\//)||[])[1]||'he',sfx=L==='he'?'':'/'+L;
  var W={
    he:{pa:function(a,b){return 'קראתם '+a+' מתוך '+b+' מאמרים: נושאים, פרקים ו"הידעת?"'},sh:'שיתוף המאמר',wa:'וואטסאפ',ml:'מייל',fb:'הצעות ותיקונים',fs:'הצעה או תיקון למאמר: ',one:'ביקור אחד',v:'ביקורים',w:'צפיות',s:'ביקורים',t:'נושאים',r:'✓ קראתי',m:'סימון כנקרא',all:'הכול',un:'לא קראתי',re:'קראתי',show:'להציג',p:function(a,b){return 'קראתם '+a+' מתוך '+b+' נושאים'},go:'לנושאים שעוד לא קראתם',none:'אין נושאים להצגה.',tag:'(עברית)'},
    en:{pa:function(a,b){return 'You have read '+a+' of '+b+' articles: topics and chapters'},sh:'Share this article',wa:'WhatsApp',ml:'Email',fb:'Suggestions and corrections',fs:'Suggestion or correction: ',one:'1 visit',v:'visits',w:'views',s:'visits',t:'topics',r:'✓ Read',m:'Mark as read',all:'All',un:'Unread',re:'Read',show:'Show',p:function(a,b){return 'You have read '+a+' of '+b+' topics'},go:'Topics you have not read yet',none:'No topics to show.',tag:'(אנגלית)'},
    yi:{sh:'טיילן דעם ארטיקל',wa:'וואטסאפ',ml:'אימעיל',fb:'הערות און תיקונים',fs:'הערה אדער תיקון צום ארטיקל: ',one:'איין באזוך',v:'באזוכן',w:'צוזען',s:'באזוכן',t:'נושאים',r:'✓ געליינט',m:'צייכענען ווי געליינט',all:'אלע',un:'נישט געליינט',re:'געליינט',show:'ווייזן',p:function(a,b){return 'איר האט געליינט '+a+' פון '+b+' נושאים'},go:'נושאים וואס איר האט נאך נישט געליינט',none:'נישטא קיין נושאים צו ווייזן.',tag:'(אידיש)'}
  }[L],N=L==='he'?110:108;
  function el(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!=null)e.textContent=x;return e}
  function vis(n){return n===1?W.one:fmt(n)+' '+W.v}
  function fmt(n){return n.toLocaleString('en-US')}
  function $(q,r){return (r||document).querySelector(q)}
  function $$(q,r){return [].slice.call((r||document).querySelectorAll(q))}

  /* --- ספירה --- */
  var q=[],ME=false;
  /* בעל האתר: כניסה עם #ani בסוף הכתובת מוציאה את הדפדפן הזה מהספירה, #ani-off מחזירה */
  function own(){var h=location.hash;if(h!=='#ani'&&h!=='#ani-off')return;
    try{if(h==='#ani')localStorage.setItem('skipgc','t');else localStorage.removeItem('skipgc')}catch(e){}
    ME=h==='#ani';
    var show=function(){var b=document.createElement('div');b.setAttribute('role','status');b.dir='rtl';b.textContent=h==='#ani'?'הדפדפן הזה לא ייספר יותר במונה הביקורים.':'הדפדפן הזה חזר להיספר במונה הביקורים.';
      b.style.cssText='position:fixed;z-index:99999;top:20px;left:50%;transform:translateX(-50%);max-width:90vw;padding:16px 24px;border-radius:10px;background:#1f5130;color:#fff;font:600 18px/1.5 sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)';document.body.appendChild(b);setTimeout(function(){b.remove()},12000)};
    if(document.body)show();else document.addEventListener('DOMContentLoaded',show)}
  try{ME=localStorage.getItem('skipgc')==='t'}catch(e){}
  own();window.addEventListener('hashchange',own);
  function send(path,title){if(!LIVE||ME)return;if(window.goatcounter&&goatcounter.count)goatcounter.count({path:path,title:title});else q.push([path,title])}
  if(LIVE){
    window.goatcounter={no_onload:true};
    var s=el('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=GC+'/count';
    s.onload=function(){
      function flush(){if(document.visibilityState==='hidden')return;document.removeEventListener('visibilitychange',flush);q.splice(0).forEach(function(x){send(x[0],x[1])})}
      document.addEventListener('visibilitychange',flush);flush()};
    document.body.appendChild(s);
  }
  try{if(!sessionStorage.getItem('lt-visit')){sessionStorage.setItem('lt-visit','1');send('/visit','ביקור באתר')}}catch(e){send('/visit','ביקור באתר')}

  /* --- קריאת מספרים, לאט ועם זיכרון של עשר דקות ---
     בלי תאריך התחלה השירות מחזיר מספר ישן במשך שעות. לכן שולחים תאריך שקדם לפתיחת המונה, ומחליפים אותו כל עשר דקות. */
  var ST=new Date(Date.UTC(2026,0,1)+Math.floor(Date.now()/6e5)%300*864e5).toISOString().slice(0,10);
  var busy=0,jobs=[];
  function get(path,cb){
    try{var m=JSON.parse(sessionStorage.getItem('lt-d'+path));if(m&&Date.now()-m[1]<6e5)return cb(m[0])}catch(e){}
    jobs.push([path,cb]);pump()}
  function pump(){
    if(busy>1||!jobs.length)return;busy++;var j=jobs.shift();
    fetch(GC+'/counter/'+encodeURIComponent(j[0])+'.json?start='+ST,{credentials:'omit'}).then(function(r){
      if(r.status===404)return 0;if(!r.ok)throw 0;return r.json().then(function(d){return parseInt(String(d.count).replace(/\D/g,''),10)||0})
    }).then(function(n){try{sessionStorage.setItem('lt-d'+j[0],JSON.stringify([n,Date.now()]))}catch(e){}j[1](n)}).catch(function(){})
      .then(function(){setTimeout(function(){busy--;pump()},220)})}

  /* --- קראתי --- */
  var R={};try{R=JSON.parse(localStorage.getItem('lt-read')||'{}')||{}}catch(e){}
  function setRead(k,on){if(on)R[k]=1;else delete R[k];try{localStorage.setItem('lt-read',JSON.stringify(R))}catch(e){}
    document.dispatchEvent(new Event('lt-read'))}
  function nRead(){return Object.keys(R).filter(function(k){return k.indexOf('t:')===0}).length}

  /* מאמר: מונה בכותרת, כפתור "קראתי", וסימון אוטומטי בהגעה לסוף */
  function article(root,path,key){
    var head=$('.phead',root),f=head&&$('.facts',head);if(!head)return;
    if(!f){f=el('p','facts');($('.wrap',head)||head).appendChild(f)}
    var vs=el('span','lt-v');f.appendChild(vs);
    get(path,function(n){vs.textContent=(f.firstChild===vs?'':' · ')+vis(Math.max(1,n))});
    var tl=$('.tools',root),art=$('article',root);
    if(art){var hd=$('h1,h2',head).cloneNode(true);$$('.badge,.pages',hd).forEach(function(x){x.remove()});
      var ti=hd.textContent.trim(),ln=$('link[rel=canonical]'),u=root===document?(ln?ln.href:location.href.split('#')[0]):location.href.split('#')[0]+'#'+root.id,E=encodeURIComponent;
      var bx=el('div','lt-share'),lk=function(t,h,k){var a=el('a','btn'+(k||''),t);a.href=h;if(/^https/.test(h)){a.target='_blank';a.rel='noopener'}bx.appendChild(a)};
      bx.appendChild(el('b',null,W.sh));lk(W.wa,'https://wa.me/?text='+E(ti+'\n'+u));lk(W.ml,'mailto:?subject='+E(ti)+'&body='+E(ti+'\n'+u));
      lk(W.fb,'mailto:kopolovi000@gmail.com?subject='+E(W.fs+ti)+'&body='+E('\n\n'+u),' lt-fb');/*ltq*/if(m[1]==='topics')more(bx);var pg=$('.ch-pager',root);if(pg)pg.before(bx);else art.after(bx)}
    if(tl){var b=el('button','lt-rb');b.type='button';
      var paint=function(){b.textContent=R[key]?W.r:W.m;b.setAttribute('aria-pressed',!!R[key])};
      b.onclick=function(){off=true;setRead(key,!R[key])};document.addEventListener('lt-read',paint);paint();tl.appendChild(b)}
    var off=false,t0=Date.now();
    if(art&&window.IntersectionObserver){var end=el('i');end.setAttribute('aria-hidden','true');end.style.cssText='display:block;height:1px';art.after(end);
      var seen=false,io=new IntersectionObserver(function(x){seen=x[0].isIntersecting;chk()});
      var chk=function(){if(!seen||off||R[key])return;var w=15000-(Date.now()-t0);if(w>0)return void setTimeout(chk,w+50);setRead(key,true)};io.observe(end)}
  }

  /* בסוף כל נושא: נושא בהפתעה וחידון */
  function more(bx){var up=L==='he'?'../':'../../',X={he:['נושא בהפתעה','לחידון'],en:['Surprise topic','Take the quiz'],yi:['אן ענין צום איבערראשן','צום קוויז']}[L];
    var a=el('a','btn lt-sp',X[0]),b=el('a','btn lt-qz',X[1]);a.href='index.html';b.href='../quiz/index.html';
    a.onclick=function(e){if(e.ctrlKey||e.metaKey)return;e.preventDefault();fetch(up+'assets/topics-'+L+'.json').then(function(r){return r.json()}).then(function(T){var U=T.filter(function(o){return!R['t:'+o[0]]&&o[0]!==m[2]});if(!U.length)U=T;location.href=U[Math.floor(Math.random()*U.length)][0]+'.html'}).catch(function(){location.href='index.html'})};
    var k=el('i');k.style.cssText='flex-basis:100%;height:0';bx.append(k,a,b)}

  /* שורת המספרים שבראש האתר */
  function stats(after){
    var d=el('div','lt-stats');
    function item(l){var x=el('span'),b=el('b',null,l===W.w?'':'–');x.append(b,' '+l);d.appendChild(x);return b}
    item(W.t).textContent=N;item(W.w).className='lt-wb';var v=item(W.s);after.after(d);
    get('/visit',function(n){n=Math.max(1,n);v.textContent=fmt(n)});
    return d}

  var m;
  if((m=P.match(/\/(topics|chapters|hayadata)\/([a-z0-9-]+)\.html$/))&&m[2]!=='index'){
    var path='/'+m[1]+'/'+m[2]+sfx;
    send(path,(c.dataset.t||document.title)+(m[1]==='topics'?' '+W.tag:''));
    article(document,path,m[1]==='chapters'?(/^(ch|dm)/.test(m[2])?'c:'+m[2]:m[2]==='intro-b'?'c:intro':'f:'+m[2]):{topics:'t:',hayadata:'h:'}[m[1]]+m[2]);
  }else if(/\/topics\/(index\.html)?$/.test(P)){
    send('/topics-index'+sfx,'כל הנושאים '+W.tag);
    var hub=$('.hub')||$('main'),inp=$('#tq');if(inp)stats(inp);
    var bar=el('div','lt-bar'),pr=el('p','lt-pr'),mt=el('span','lt-mt'),mi=el('i'),fl=el('div','lt-fl'),no=el('p','rfh',W.none),mode='all',cards=$$('.gate .tl a');
    mt.appendChild(mi);fl.appendChild(el('span',null,W.show));
    [['all',W.all],['un',W.un],['re',W.re]].forEach(function(o){var b=el('button',null,o[1]);b.type='button';b.dataset.m=o[0];b.onclick=function(){mode=o[0];draw()};fl.appendChild(b)});
    bar.append(pr,mt,fl);hub.prepend(bar);bar.after(no);
    var slug=function(a){return a.getAttribute('href').replace(/\.html.*$/,'')};
    var draw=function(){var n=nRead();pr.textContent=W.p(n,N);mi.style.width=n/N*100+'%';
      $$('button',fl).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===mode)});
      cards.forEach(function(a){var r=!!R['t:'+slug(a)];a.classList.toggle('lt-read',r);$('.lt-ck',a).textContent=r?W.r:'';a.classList.toggle('rfh',mode==='un'?r:mode==='re'?!r:false)});
      var any=false;$$('.gate').forEach(function(g){var k=$$('.tl a',g).some(function(a){return!a.hidden&&!a.classList.contains('rfh')});g.classList.toggle('rfh',!k&&mode!=='all');any=any||k});
      no.classList.toggle('rfh',any||mode==='all')};
    cards.forEach(function(a){var f=el('em','lt-cf');f.append(el('span','lt-n'),el('span','lt-ck'));a.appendChild(f)});
    if(location.hash==='#unread')mode='un';
    draw();document.addEventListener('lt-read',draw);if(inp)inp.addEventListener('input',function(){setTimeout(draw)});
    if(window.IntersectionObserver){var io=new IntersectionObserver(function(x){x.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
      get('/topics/'+slug(e.target)+sfx,function(n){$('.lt-n',e.target).textContent=vis(n)})})});cards.forEach(function(a){io.observe(a)})}
  }else if(/\/quiz\//.test(P)){send('/quiz'+sfx,'חידון '+W.tag);
  }else if($('.hero')){
    send('/home'+sfx,'דף הבית '+W.tag);
    var LS,by=$('.hero .by');if(by){var st=stats(by),me=el('p','lt-me'),a=el('a',null,W.go),tx=el('span');a.href='topics/index.html#unread';me.append(tx,' · ',a);st.after(me);
      var dm=function(){
        /* נושאים + פרקים + "הידעת?" (כל דף נספר פעם אחת) */
        var x={};(LS||[]).forEach(function(o){if(o.key.indexOf('t:'))x[o.key]=1});var ks=Object.keys(x),got=nRead()+ks.filter(function(k){return R[k]}).length;
        tx.textContent=(ks.length?W.pa:W.p)(got,N+ks.length)};dm();document.addEventListener('lt-read',dm)}
    /* מספרים וסימון "קראתי" ברשימת הפרקים ובטבלת "הידעת?" */
    LS=[];
    $$('button.row').forEach(function(b){var k=(b.getAttribute('onclick')||'').match(/'([\w-]+)'/);if(!k)return;
      var ps=['/ch/'+k[1]+sfx];$$('#'+k[1]+' .full[data-src]').forEach(function(d){var x=(d.dataset.src||'').match(/chapters\/([\w-]+)\.html/);if(x)ps.push('/chapters/'+x[1]+sfx)});
      LS.push({at:b,key:'c:'+k[1],ps:ps})});
    $$('#hayadata td a').forEach(function(x){var k=x.getAttribute('href').match(/(topics|hayadata|chapters)\/([a-z0-9-]+)\.html/);if(k)LS.push({at:x.parentNode,key:{topics:'t:',chapters:'f:',hayadata:'h:'}[k[1]]+k[2],ps:['/'+k[1]+'/'+k[2]+sfx]})});
    LS.forEach(function(o){var f=el('em','lt-cf lt-li');o.n=el('span','lt-n');o.c=el('span','lt-ck');f.append(o.n,o.c);o.at.appendChild(f)});
    document.dispatchEvent(new Event('lt-read'));
    var dl=function(){LS.forEach(function(o){o.c.textContent=R[o.key]?W.r:''})};dl();document.addEventListener('lt-read',dl);
    if(window.IntersectionObserver){var lo=new IntersectionObserver(function(x){x.forEach(function(e){if(!e.isIntersecting)return;lo.unobserve(e.target);
      LS.forEach(function(o){if(o.at!==e.target)return;var t=0,left=o.ps.length;o.ps.forEach(function(p){get(p,function(n){t+=n;if(!--left)o.n.textContent=vis(t)})})})})});LS.forEach(function(o){lo.observe(o.at)})}
    var last='home',done={},pan=function(){var p=$('.section-panel.active');if(!p||p.id===last)return;last=p.id;if(p.id==='home')return;
      var h=$('.phead h2,.phead h1,h2',p),path='/ch/'+p.id+sfx,t=h?h.textContent.trim().slice(0,90):p.id;send(path,t+' '+W.tag);
      if(!done[p.id]&&$('article',p)){done[p.id]=1;article(p,path,'c:'+p.id)}};
    pan();var mo=new MutationObserver(pan);$$('.section-panel').forEach(function(p){mo.observe(p,{attributes:true,attributeFilter:['class']})});
  }
  addEventListener('storage',function(e){if(e.key==='lt-read'){try{R=JSON.parse(e.newValue||'{}')||{}}catch(x){}document.dispatchEvent(new Event('lt-read'))}});
})();
/* "להמשיך מהמקום שבו הפסקתם": הנושא האחרון שנקרא לפחות 8 שניות, או הפרק האחרון, לפי המאוחר */
(function(){
  try{localStorage.removeItem('lt-last')}catch(e){}
  var a=document.querySelector('article.tart'),h=document.querySelector('.phead h1'),r=document.querySelector('.resume');
  if(a&&h&&/\/topics\//.test(location.pathname))setTimeout(function(){try{localStorage.setItem('lt-lastp',JSON.stringify({u:location.pathname,t:h.textContent.trim()}));localStorage.removeItem('lt-last2')}catch(e){}},8000);
  if(r){var d=null;try{d=JSON.parse(localStorage.getItem('lt-lastp')||'null')}catch(e){}
    if(d&&d.t&&/^\/letchadasa\/((en|yi)\/)?topics\/[\w-]+\.html$/.test(d.u)){var b=r.querySelector('button');b.textContent=d.t;b.onclick=function(){location.href=d.u};r.classList.add('on')}}
})();
