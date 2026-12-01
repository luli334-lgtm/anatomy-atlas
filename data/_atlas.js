/* Registry for the course content in data/*.js. ATLAS.get(name) returns a fresh copy,
   exactly like the literal that used to sit in index.html. */
window.ATLAS={d:{},get:function(k){var v=this.d[k];if(v===undefined)throw new Error('ATLAS: missing data '+k);
 return typeof structuredClone==='function'?structuredClone(v):JSON.parse(JSON.stringify(v))}};
