/* מונה כניסות לכל נושא (GoatCounter). אותו נושא בעברית, באנגלית ובאידיש נספר יחד. */
(function(){
  var c=document.currentScript,m=location.pathname.match(/\/topics\/([a-z0-9-]+)\.html$/);
  if(!c||!m||m[1]==='index'||location.hostname!=='r5787ia.github.io')return;
  window.goatcounter={path:'/topics/'+m[1],title:c.dataset.t||document.title};
  var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
  s.dataset.goatcounter='https://letchadasa-zohar.goatcounter.com/count';
  document.body.appendChild(s);
})();
