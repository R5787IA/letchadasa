/* מונה כניסות לכל נושא (GoatCounter). כל שפה נספרת בנפרד. */
(function(){
  var c=document.currentScript,m=location.pathname.match(/\/(?:(en|yi)\/)?topics\/([a-z0-9-]+)\.html$/);
  if(!c||!m||m[2]==='index'||location.hostname!=='r5787ia.github.io')return;
  window.goatcounter={path:'/topics/'+m[2]+(m[1]?'/'+m[1]:''),title:(c.dataset.t||document.title)+({en:' (אנגלית)',yi:' (אידיש)'}[m[1]]||' (עברית)')};
  var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
  s.dataset.goatcounter='https://letchadasa-zohar.goatcounter.com/count';
  document.body.appendChild(s);
})();
