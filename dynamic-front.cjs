// Exercise production control functions on a small deterministic parcel graph in each scenario mask.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync('index.html','utf8');
function between(a,b){const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)}
const line=a=>between(a,'\n');
const G=JSON.parse(line('const SEED = ').slice(13,-1)).grid;
const SCN2={};
for(const name of ['chasiv26','pokrovsk25','vostok26']){
 const area=src.split('SCN2.'+name+' = {')[1].match(/area: (\[\[.*?\]\])/)[1];SCN2[name]={area:JSON.parse(area)};
}
const engine=[
 between('const TEMPO = {','const sideAdv ='),line('const cellLL = i =>'),line('function pcHash('),
 between('function scenarioContains(ll)','function scenarioGridArea('),
 between('const PK = { HOLD','function pcAfterMesh()'),between('function pcIntent(c','// capture():'),
 between('function pcNeed(k','function pcConnect()'),between('function pcGovernor()', 'function pcRemeshCheck('),
 between('function pr168Capture(', 'function pcSave()'),line('function pr166Recent('),
 between('function dfWindow()', 'function pr166Recent(')
].join('\n');
function run(){
 const NX=G.nx,NC=G.nx*G.ny,SCNX={},O_GRAY=3,O_RU=2,O_UA=1,AXES=[],FORT=null,PCVW={ver:'hq'},S={t:0,ops:{},pcx:{days:[]},side:'ua',sys:{fog:true}};
 const scnD=()=>SCN2[S.scn],season=()=>({k:'SUMMER'}),isNight=()=>false,pcNb=k=>1-k,pcLinked=()=>true,pcKZblock=()=>false,gameDate=()=>new Date(0);
 const PCL={n:2,CS:new Int32Array(NC+1),CL:[0],FR:[1,1],P0:[1,2],PO:[1,2],KO:[1,2],LF:[0,0],LT:[-999,-999],AC:new Float32Array(2),TG:[0,0],AR:[.9,.9],TY:[1,1],PC:[0,0],NS:[0,1,2],NBE:[0,0],EF:[0],EL:[0,0],XY:[1,2,3,4]};
 const pcFlip=(k,v)=>{PCL.LF[k]=PCL.PO[k];PCL.LT[k]=S.t;PCL.PO[k]=v;PCL.AC[k]=PCL.TG[k]=0;return true};
 for(const scn of Object.keys(SCN2)){
   S.scn=scn;scenarioCell(0);const c=SCNX.cells[0];assert(c>0);PCL.CS.fill(0);PCL.CS[c+1]=1;PCL.PC[0]=c;
   const first=[];
   for(const tempo of Object.keys(TEMPO)){
     S.t=0;S.ops.tempo=tempo;PCX=pcFreshX();PCL.PO[0]=1;PCL.AC[0]=PCL.TG[0]=0;
     dfRestoreIntents([]);assert.equal(PIX.list.length,0);pcIntent(0,2,PK.ASSAULT,18,2);assert.equal(PIX.list.length,0);
     pcIntent(c,2,PK.ASSAULT,18,2);pcIntent(c,2,PK.HOLD,3,2);assert.equal(PIX.K[c],7);
     let completed=0;
     for(S.t=1;S.t<=2160;S.t++){
       if(S.t%12===0)pcIntent(c,2,PK.ASSAULT,18,2);
       pcProgress();
       if(PCL.PO[0]===2&&!completed)completed=S.t;
       assert(PCL.AC[0]>=0&&PCL.AC[0]<1);
       if(S.t%24===0){S.pcx.days.push({ru:100,ua:100});pcGovernor();if(!dfCalibrated())assert.equal(PCX.cal.ru,1)}
       if([168,720,2160].includes(S.t))assert.equal(PCL.PO[0],2);
     }
     assert(completed>0);first.push(completed);S.pcx.days=[];
   }
   assert(first.every((x,i)=>!i||x<=first[i-1]));assert(first[0]>first[4]);
   console.log(scn,SCNX.cells.length,'cells, 7/30/90d PASS, fixture hours',first);
 }
 dfRestoreIntents([]);PCL.PO[0]=1;PCL.TG[0]=3;PCL.AC[0]=.8;PCX.acl.add(0);
 for(let i=0;i<24;i++)pcProgress();assert(Math.abs(PCL.AC[0]-.4)<1e-5);
 const rows=pr168Capture(PCL);PCL.AC.fill(0);assert.equal(pr168Restore(PCL,rows,new Set()),1);assert(Math.abs(PCL.AC[0]-.4)<1e-5);
 PCL.PO[0]=2;PCL.LF[0]=3;PCL.KO[0]=1;assert(!dfKnown(PCL,0));PCL.LT[0]=0;
 for(const limit of [24,168,720]){assert.equal(pr166Recent(PCL,0,limit,limit),null);assert.equal(pr166Recent(PCL,0,limit-1,limit),limit-1)}
 console.log('PASS decay, restore, visibility, windows');
}
vm.runInNewContext(engine+'\n'+run.toString().slice(15,-1), {G,SCN2,assert,console},{timeout:15000});
// A continuing order must renew the timer even when the coarse grid stays gray.
const captureCode=between('// capture():','/* ── the hour');
const dailyCode=between('function pcCount(k','function pcIntent(c')+between('function pcMidnight()', 'function pcSummary(')+between('function dfGrayReport','function pcPeriods(');
const mocks=`
const S={t:10,units:[{st:'active'}],pcx:{days:[]}},PCX={booted:true,day:{ru:0,ua:0,gr:0,grayNet:0,rl:0,ul:0,ig:0,iu:0,inru:0,ax:[],ev:[]},logs:new Map(),log:[]};
const NX=1,NY=1,O_UA=1,O_RU=2,O_GRAY=3,AXES=[],PCSET=[],PIX={},PCL={AR:[.5],TY:[0],PC:[0]};
const OWN=[3],OWNP=[3],FLAGS=[0],F_RU=2,pcCapSet=new Set(),PK={ASSAULT:7},T=[{w:1}],INFO=[{s:'ru',t:0}];
let renewed=0;
const cellX=()=>0,cellY=()=>0,pcSideO=()=>1,near=(p,r,cb)=>cb(0),pcIntent=(c,v,k,h,s)=>{renewed=S.t+h},axisCell=()=>-1,pcGovernor=()=>{},pcSummary=()=>[];
let capture=()=>{};
`;
vm.runInNewContext(mocks+captureCode+dailyCode+`
capture([0,0],1,'ua');assert.equal(renewed,22);S.t=17;capture([0,0],1,'ua');assert.equal(renewed,29);
assert.equal(OWN[0],3);
pcCount(0,2,3);pcCount(0,1,3);pcCount(0,3,2);
assert.equal(PCX.day.grayNet,.5);
S.t=24;pcMidnight();assert.equal(S.pcx.days[0].grayNet,.5);assert.equal(PCX.day.grayNet,0);assert.equal(renewed,29);
pcCount(0,3,1);assert.equal(PCX.day.grayNet,-.5);
PCL.TY[0]=64;pcCount(0,2,3);assert.equal(PCX.day.inru,0);pcCount(0,3,1);assert.equal(PCX.day.inru,.5);pcCount(0,1,3);assert.equal(PCX.day.inru,0);
assert.match(dfGrayReport({gr:1}),/unavailable/);
console.log('PASS gray renewal, midnight rollover, net change, old reports');
`,{assert,console});
