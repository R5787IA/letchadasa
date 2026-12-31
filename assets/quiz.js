/* החידון, הנושא של היום ו"הפתיעו אותי" */
(function(){
  function read(){try{return JSON.parse(localStorage.getItem('lt-read')||'{}')||{}}catch(e){return {}}}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  /* נושא אקראי שעוד לא נקרא */
  window.ltSurprise=function(list,skip){var R=read(),L=list.filter(function(o){return !R['t:'+o[0]]&&o[0]!==skip});if(!L.length)L=list;return L[Math.floor(Math.random()*L.length)][0]};
  var f=document.querySelector('[data-fun]');
  if(f)fetch(f.dataset.up+'assets/topics-'+f.dataset.fun+'.json').then(function(r){return r.json()}).then(function(L){
    var d=new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),o=L[n*37%L.length],a=f.querySelector('.fd');
    a.href='topics/'+o[0]+'.html';a.querySelector('b').textContent=o[1];a.querySelector('span').textContent=o[2];
    f.querySelector('.fs').onclick=function(e){if(e.ctrlKey||e.metaKey)return;e.preventDefault();location.href='topics/'+ltSurprise(L)+'.html'}
  }).catch(function(){});
  var box=document.getElementById('qz');if(!box)return;
  var C=JSON.parse(document.getElementById('qzd').textContent),N=8,seen=[],P,i,good;
  function start(){var fresh=mix(C.q.filter(function(q){return seen.indexOf(q[0])<0}));if(fresh.length<N){seen=[];fresh=mix(C.q)}
    P=fresh.slice(0,N);P.forEach(function(q){seen.push(q[0])});i=good=0;ask()}
  function fill(s,a){return s.replace('%a',a).replace('%b',P.length)}
  function ask(){var q=P[i];box.textContent='';var bar=el('div','qz-bar'),b=el('i');b.style.width=i/P.length*100+'%';bar.appendChild(b);
    var h=el('h2',null,q[1]),o=el('div','qz-o');box.append(bar,el('p','qz-n',fill(C.n,i+1)),h,o);
    mix(q[2]).forEach(function(t){var x=el('button',null,t);x.type='button';x.onclick=function(){pick(q,t,o)};o.appendChild(x)});
    if(i){h.tabIndex=-1;h.focus({preventScroll:true})}}
  function pick(q,t,o){var ok=t===q[2][0];if(ok)good++;
    [].forEach.call(o.children,function(x){x.disabled=true;if(x.textContent===q[2][0])x.className='y';else if(x.textContent===t)x.className='x'});
    var a=el('div','qz-a');a.appendChild(el('b',null,ok?C.ok:C.no+q[2][0]));a.appendChild(el('p',null,q[3]));
    var r=el('div','qz-r'),n=el('button','btn',i+1<P.length?C.next:C.end),m=el('a',null,C.more);n.type='button';m.href='../topics/'+q[0]+'.html';m.target='_blank';
    n.onclick=function(){i++;i<P.length?ask():done();var y=box.getBoundingClientRect().top;if(y<0)scrollBy({top:y-90,behavior:'smooth'})};r.append(n,m);a.appendChild(r);box.appendChild(a);n.focus({preventScroll:true})}
  function done(){box.textContent='';var p=good/P.length,s=el('div','qz-end');s.append(el('strong',null,good+'/'+P.length),el('h2',null,fill(C.sc,good)),el('p',null,C.r[p===1?3:p>=.7?2:p>=.4?1:0]));
    var r=el('div','qz-r'),g=el('button','btn',C.again),w=el('a','btn',C.share);g.type='button';g.onclick=start;w.href='https://wa.me/?text='+encodeURIComponent(fill(C.st,good)+'\n'+C.url);w.target='_blank';w.rel='noopener';r.append(g,w);s.appendChild(r);box.appendChild(s)}
  start();
})();
