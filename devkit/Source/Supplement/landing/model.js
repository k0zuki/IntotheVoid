const CW=960,CH=540;
const pick=(s,k,n)=>Math.floor(rng(s.seed,k)*n);
const travel=['Stilt legs','Ceiling hooks','Membrane wings','Muscular coil'];
const biomes=['Tidal reach','Basalt vault','Cloud shelf','Salt flats'];
const gestures=['pull loop','clamp','key bank','pressure dish'];
const beacons=['sight markers','paired beacons','scent vanes','resonant pipes'];
const userRoles=[['Reader','Ilo'],['Scout','Kes'],['Mason','Orra'],['Medic','Ven'],['Warden','Tal']];
const envNames=[['Tide harp','Ember lung','Cloud lotus','The salt eye'],['Drowned tide clock','Bell of the deep','Wind archive','Spiral well']];
const siteTitle=s=>envNames[+(s.kind==='ruin')][s.m];
const speciesTitle=s=>isPure(s)?species[s.m]:['Shell','Armored','Fin','Bladder'][s.b]+' '+['strider','clinger','glider','coil'][s.m];
const syll1='Or Vey Kess Sal Nhar Kha Lio Fen Ush Sai Ro Is Kan El Om Var Kyr Io Mor An Sel Osh Ir Lu Nel Tha Ki Ar Ra Al Mer Sio'.split(' ');
const syll2='ara eth or an ua in esh ei us ali yn i ith on eia at ir aen as en'.split(' ');
function worldName(s){return syll1[pick(s,'n1',syll1.length)]+syll2[pick(s,'n2',syll2.length)]}
const minor=s=>({...s,kind:pick(s,'scatter',2)?'wild':'ruin'});
function roll(seed,kind='any',age=1){
 if(seed===2578&&(kind==='city'||kind==='any'))return {...preset(0,age),seed,kind:'city'};
 const n={seed,age},r=(k,z)=>pick(n,k,z),m=r('moving',4),u=(k)=>r(k+'same',3)?r(k,4):m;
 return {...n,m,b:u('body'),g:u('grip'),h:u('head'),p:r('shade',3)?m:r('pigment',6),kind:kind==='any'?['city','city','city','ruin','wild'][r('presence',5)]:kind}
}
function dye(a,b,v){
 return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-v)+parseInt(b.slice(i,i+2),16)*v).toString(16).padStart(2,'0')).join('')
}
function culture(s){
 let p={...palettes[[0,2,1,3,5,4][s.p]]},tone=themes[s.p];
 const tint=['#bf7845','#cc924b','#6c93a8','#a6cde3'][s.age];
 for(let k of ['dark','mid','face','light','rim'])p[k]=dye(p[k],tint,[.27,.05,.22,.38][s.age]);
 p.trim=['#c57649','#e4a048','#dcc99d','#83edde'][s.age];
 for(let k of ['shade','accent','bright'])p[k]=tone[k];
 if(s.age===3){p.glow='#a4ffff';p.light=dye(p.light,'#efffff',.45);p.rim='#fff9de'}
 return p
}
const at=(c,x,y,sx,sy,fn)=>{c.save();c.translate(x,y);c.scale(sx,sy);fn();c.restore()};
const stage=(w=CW,h=CH)=>{let cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv};
const invertY=(s,y)=>s.m===1?CH-y:y;
const familiesByM=[kitBone,kitKiln,kitLoom,kitBone];
const byGrip=[kitBone,kitKiln,kitLoom,kitKiln];
const footings=['Stilt quays','Ceiling rails','Perch islands','Spiral ramps'];
const sky=['Reed craft','Ore baskets','Kite ferries','Sand sleds'];
function surveyPlan(s){
 const {m,b,h,g,age:a}=s,r=(k,n)=>pick(s,k,n);
 const clusters=[],lots=[];
 const width=[64,58,53,62][b],floor=[50,54,49,56][b],centers=[181+r('west',30),420+r('heart',34),648+r('east',45)];
 // A site's founding ledge and its neighbours never reroll as time advances.
 const bases=[[370,347,371],[386,363,394],[349,315,346],[404,376,405]][m];
 const high=r('high',2)*2;
 const heart=s.seed===2578?1:r('seat',3),massing=s.seed===2578?0:r('layout',3);
 const K=[28,37,48,29][m];
 const z=r('form',3);
 for(let i=0;i<3;i++){
  const y=bases[i]+r('ledge'+i,K)-(i===high?K:0),x=centers[i],col=[];
  const cluster={x,y,i,col,end:m===0?440:m===1?516:m===2?y+55:451};
  for(let d=-1;d<=1;d++){
    const code=i+'_'+d,core=d===0;
    let born=core?0:(d===(r('side'+i,2)?1:-1)?r('wing'+i,2):1+r('annex'+i,2));
    if(i===1&&core)born=0;
    if(a<born)continue;
    let max=Math.floor((y-119)/floor)+1;
    let floors=core?1+(i===heart?1:0)+(a>=1?1:0)+(a>=2?1:0)+(a===3?1:0)+(i===high&&z===1?1:0):
     1+Math.min(a-born,1+r('mass'+code,3));
    if(!core&&r('shed'+code,4)===0)floors=Math.min(2,floors);
    if(!core&&massing===1&&i===heart&&a>=2)floors++;
    if(core&&massing===2&&i===high&&a>=1)floors++;
    floors=Math.min(max,Math.max(1,floors));
    let lot={x:x+d*width,y,i,d,core,floors,born,code,top:y-(floors-1)*floor,signal:core||(a>=2&&r(code+'tip',3)===0),v:r(code+'base',8)};
    col.push(lot);lots.push(lot)
  }
  cluster.l=x-width*(.55-(col[0].d));cluster.r=x+width*(.55+col[col.length-1].d);
  clusters.push(cluster)
 }
 const minorSite={x:850+r('sidearch',18),y:[448,448,388,449][m],ratio:.58};
 const main={x:548+r('lonely',100),y:[437,436,385,432][m],ratio:1.28};
 return {clusters,lots,width,floor,minorSite,main,z,units:lots.reduce((a,x)=>a+x.floors,0)}
}
