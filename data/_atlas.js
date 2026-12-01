/* Registry for the course content in data/*.js. ATLAS.get(name) returns a fresh copy,
   exactly like the literal that used to sit in index.html. */
window.ATLAS={d:{},get:function(k){var v=this.d[k];if(v===undefined)throw new Error('ATLAS: missing data '+k);
 return typeof structuredClone==='function'?structuredClone(v):JSON.parse(JSON.stringify(v))}};
/* Puts each chapter's text (ATLAS.d.HTML_<id>) into its empty <section id="v-<id>">. */
ATLAS.fillPages=function(){for(var k in this.d){if(k.indexOf('HTML_')!==0)continue;var el=document.getElementById('v-'+k.slice(5));if(!el)throw new Error('ATLAS: no section for '+k);el.innerHTML=this.d[k]}};
