const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
for(const s of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(s[1]);
const extract=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i);return html.slice(i,j)};
let NC=4;const T0=Date.UTC(2026,0,1),SCN2={};
const {rle,validate,act}=eval('(()=>{'+extract('function rle(a) {','const FLAGS =')+extract('function pr164Record','function pr164SaveReady')+extract('function pr201SaveBusy','function pr201ExportName')+'return {rle,validate:pr164ValidateSave,act:pr201SaveAction}})()');
const d={v:5,t:0,side:'ua',units:{},owner:rle([1,1,2,3])};
assert.equal(validate(d),d);
for (const k of ['forts','pen','psd','mines','nets','dmg','owner']){
  assert.throws(()=>validate({...d,[k]:rle([1,2,3])}));
  assert.throws(()=>validate({...d,[k]:rle([1,2,3,1,2])}));
  assert.throws(()=>validate({...d,[k]:'!!!!'}));
  validate({...d,[k]:d.owner,psd:d.owner});
}
assert.throws(()=>validate({...d,t:Number.MAX_SAFE_INTEGER}));
assert.throws(()=>validate({...d,pen:d.owner}));
const document={querySelector:()=>null,body:{setAttribute(){}}},FL_VECTOR_MAPS={omap:{},osat:{under:'sat'},oadv:{under:'sat'}};
let flVecSeq=0,flVecLayer=null,mapOverlayLayer=null,baseTileLayer={_url:'sat'},mode,removed=0;
const map={hasLayer:()=>true,removeLayer:()=>removed++},osMarkSeg=()=>{},toast=()=>{},setMapMode=m=>{mode=m;flVecSeq++;drop()},flLoadMapLibre=()=>Promise.resolve();
const L={maplibreGL:()=>({addTo(){throw Error('WebGL unavailable')}})};
const [show,drop]=eval('(()=>{'+extract('function flVecDrop()', 'function drawTactical(')+';return [flVecShow,flVecDrop]})()');
(async()=>{
 const s={busy:false};await assert.rejects(act(s,null,async()=>{assert.equal(await act(s,null,()=>{}),false);throw Error('quota')}));assert.equal(s.busy,false);
 for(const m of Object.keys(FL_VECTOR_MAPS)){
   await show(m);assert.equal(mode,m==='omap'?'night':'uyduhibrit');assert.equal(flVecLayer,null);
 }
 assert.equal(removed,3);
 const old=show('omap');setMapMode('paper');await old;assert.equal(mode,'paper');
 const callbacks={};L.maplibreGL=()=>({addTo(){},getMaplibreMap:()=>({on:(e,f)=>callbacks[e]=f,once:(e,f)=>callbacks[e]=f,getStyle:()=>null})});
 await show('omap');callbacks.error();callbacks.load();assert.equal(mode,'night');assert.equal(flVecLayer,null);
 console.log('PASS syntax, saves, concurrency, layer startup, stale requests and style failure');
})().catch(e=>{console.error(e);process.exitCode=1});
assert.throws(()=>validate({...d,owner:rle([1,2,3,5])}));
const grid=JSON.parse(html.split('const SEED = ')[1].split('\n')[0].replace(/;\s*$/,'')).grid;
NC=grid.nx*grid.ny;
validate({...d,owner:grid.owner});
console.log('PASS real bundled owner grid',NC);
const saved={...d,owner:grid.owner,pcx:{v:2,today:[[1,1,1,3,0,7]],intents:[[1,2,7,2,12]]}};
validate(saved);
for(const bad of [{today:[[1,1,1,3,66,7]]},{intents:[[1,2,7,2,999]]},{intents:[[1,2,7,2,12],[1,3,7,2,14]]}])assert.throws(()=>validate({...saved,pcx:{...saved.pcx,...bad}}));
