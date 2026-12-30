/* מונה כניסות לכל נושא (Abacus). אותו נושא בעברית, באנגלית ובאידיש נספר יחד. */
(function(){
  var m=location.pathname.match(/\/topics\/([a-z0-9-]+)\.html$/);
  if(!m||m[1]==='index'||location.hostname!=='r5787ia.github.io')return;
  if(navigator.webdriver||/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent))return;
  var k='lt-hit-'+m[1];
  try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(e){}
  fetch('https://abacus.jasoncameron.dev/hit/r5787ia-letchadasa/'+m[1],{referrerPolicy:'no-referrer',credentials:'omit',keepalive:true}).catch(function(){});
})();
