window.BL=window.BL||(function(){
function get(){try{return JSON.parse(localStorage.getItem('bmeLib')||'{}')}catch(e){return{}}}
function set(o){try{localStorage.setItem('bmeLib',JSON.stringify(o))}catch(e){}}
function did(u){var s=String(u||''),m=s.match(/\/d\/([\w-]{10,})/)||s.match(/[?&]id=([\w-]{10,})/);return m?m[1]:''}
return{get:get,set:set,did:did,
 mark:function(id,info){var o=get(),t=Date.now();o.read=o.read||{};o.read[id]=Object.assign({},o.read[id]||{},info,{ts:t});o.last=Object.assign({id:id},info,{ts:t});
  var ks=Object.keys(o.read);if(ks.length>600){ks.sort(function(a,b){return o.read[a].ts-o.read[b].ts}).slice(0,ks.length-600).forEach(function(k){delete o.read[k]})}set(o)},
 isSaved:function(id){var o=get();return !!(o.saved&&o.saved[id])},
 toggle:function(id,info){var o=get();o.saved=o.saved||{};if(o.saved[id])delete o.saved[id];else o.saved[id]=Object.assign({},info,{ts:Date.now()});set(o);return !!o.saved[id]},
 setOff:function(id,info){var o=get();o.off=o.off||{};if(info)o.off[id]=info;else delete o.off[id];set(o)},
 clear:function(){try{localStorage.removeItem('bmeLib')}catch(e){}}}})();
