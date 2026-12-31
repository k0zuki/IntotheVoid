const U=24, base=272, TIMES=[0.5,1,3], worlds=['The Weighhouse','Reedwater','Iron crawler'];
const stone=[
 // ink, deepest, shade, surface, edge, light, glint, metal shadow, metal, lamp, flag, glow
 ['#14141b','#232128','#393339','#565055','#857569','#bd9c75','#f4d398','#8f4924','#e89d40','#ffdf89','#b33e26','#ffb748'],
 ['#0d1d25','#182e33','#264345','#3f5d5a','#669181','#a5bba0','#ffe3aa','#976338','#efa857','#ffebac','#e67440','#ffc365'],
 ['#21151b','#36212a','#5a3431','#7e493a','#b26744','#d69965','#ffd99a','#973f20','#eb8d3c','#ffda7c','#da4e2d','#ffac49'],
 ['#131b25','#293342','#4b5864','#6f7980','#a0a39d','#d5c9aa','#fff0c1','#875b4b','#dc9256','#ffdb95','#b64b2c','#ffc56b'],
 ['#101222','#222437','#343650','#484a6d','#726f93','#a29eb6','#e7e1eb','#456477','#7bbcb4','#aeffed','#df6436','#60e6cf']
];
const tints=['Basalt','Verdigris','Oxide','Limestone','Indigo'];
const def={hall:['Arcade',2,2],deck:['Beam',2,1],pier:['Pier',1,2],wheel:['Wheel',2,2],flue:['Flue',1,2],lift:['Weight',1,2],roof:['Canopy',2,1],truss:['Brace',1,1]};
const recipes={
 quarter:['Tenement',4,4,[['hall',0,0,2,2],['hall',2,0,2,2],['hall',1,2,2,2],['deck',0,2,1,1],['deck',3,2,1,1]]],
 drive:['Mill',4,4,[['wheel',0,0,3,3],['pier',3,0,1,3],['deck',0,3,4,1]]],
 furnace:['Foundry',3,4,[['hall',0,0,3,2],['flue',0,2,1,2],['flue',1,2,1,2],['deck',2,2,1,1]]],
 yard:['Hoist',4,4,[['pier',0,0,1,3],['truss',1,2,1,1],['deck',0,3,4,1],['lift',3,0,1,3]]],
 pagoda:['Belfry',3,5,[['hall',0,0,3,2],['pier',0,2,1,2],['lift',1,2,1,2],['pier',2,2,1,2],['roof',0,4,3,1]]],
 span:['Viaduct',5,3,[['pier',0,0,1,2],['pier',4,0,1,2],['deck',0,2,5,1],['truss',1,1,1,1],['truss',3,1,1,1,true]]]
};
const specs={...def,...recipes};
function block(k,x,y,w=def[k][1],h=def[k][2],f=false,p=-1){
 return {k,x,y,w,h,f,p}
}
function assembly(k,x,y,flip=false,paint=-1,small=false){
 if(!recipes[k]){
  let [,w,h]=def[k];
  if(small)w=h=1;
  return [block(k,x,y,w,h,flip,paint)];
 }
 const [,width,,parts]=recipes[k];
 return parts.map(([a,b,d,w,h,mir])=>block(a,x+(flip?width-b-w:b),y+d,w,h,!!mir!==flip,paint))
}
function initial(world,empty=false){
 const blocks=[];
 const put=(...v)=>blocks.push(block(...v));
 if(!empty){
 if(world===0){
 // west wing
 put('pier',-5,0,1,2);put('hall',-4,0,3,2);put('deck',-6,2,5,1);
 put('hall',-4,3,3,2);put('wheel',-7,3,3,3);put('deck',-7,6,3,1);
 put('hall',-4,5,3,2);put('hall',-3,7,2,2);put('deck',-4,7,1,1);
 put('lift',-8,3,1,3);put('deck',-8,6,1,1);
 put('truss',-6,1,1,1,true);
 // east wing
 put('hall',2,0,3,2);put('pier',5,0,1,2);put('deck',2,2,6,1);put('truss',6,1);
 put('pier',2,3,1,3);put('hall',3,3,3,2);put('deck',3,5,3,1);
 put('flue',4,6,1,2);put('flue',5,6,1,2);put('flue',3,6,1,1);
 put('pier',2,6,1,2);
 put('pier',6,3,1,2);put('truss',7,4);put('deck',6,5,4,1);put('lift',9,2,1,3);
 put('deck',7,3,1,1)
 }else if(world===1){
 for(let x of [-10,-8,-6,-2,2,4,8,10])put('pier',x,0,1,x===-2||x===2?3:2);
 for(let x of [-10,3])put('deck',x,2,x<0?8:8,1);
 put('wheel',-6+1,0,3,2);
 put('wheel',5,0,3,2);
 put('hall',-9,3,3,2);put('roof',-10,5,5,1);
 put('hall',-6,3,3,2);put('hall',-5,5,2,2);put('roof',-5,7,3,1);
 put('pier',-3,5,1,2);put('deck',-3,3,1,1);put('pier',-2,3,1,2);
 put('pier',2,3,1,2);put('hall',3,3,4,2);put('deck',7,3,2,1);
 put('roof',3,5,4,1);put('hall',4,6,2,2);put('roof',3,8,4,1);
 put('hall',8,4,2,2);put('roof',7,6,4,1);put('lift',10,3,1,3);
 put('deck',-2,5,5,1);put('truss',-1,4);put('truss',1,4,1,1,true);
 put('pier',-1,6,1,2);put('lift',0,6,1,2);put('pier',1,6,1,2);put('roof',-1,8,3,1);
 }else{
 put('wheel',-7,0,3,3);put('wheel',-4,0,3,3);put('wheel',2,0,3,3);
 put('deck',-1,2,3,1);put('truss',-1,1);put('truss',1,1,1,1,true);
 put('deck',-8,3,7,1);put('deck',-1,3,7,1);
 put('hall',-6,4,3,2);put('deck',-8,4,2,1);put('hall',-3,4,4,2);
 put('pier',1,4,1,2);put('hall',2,4,3,2);put('deck',-7,6,6,1);
 put('flue',-6,7,1,3);put('flue',-5,7,1,3);put('flue',-4,7,1,2);
 put('deck',-1,6,6,1);put('hall',0,7,3,2);
 put('deck',5,6,4,1);put('truss',5,5);put('lift',8,2,1,4)
 }
 }
 return {blocks,pal:world}
}
function intersect(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
const central={x:-1,y:0,w:3,h:10};
function canBuild(list,world,items){
 const existing=world===0?[...list,central]:list;
 for(let a of items){
  if(a.y<0)return 'Build above the ground';
  if(world===0&&a.x<=0&&a.x+a.w>0)return 'Keep the Stair open';
  for(let b of existing)if(intersect(a,b))return 'Space occupied'
 }
 for(let a of items)if(!a.y||existing.some(b=>intersect({...a,x:a.x-1,w:a.w+2},b)||intersect({...a,y:a.y-1,h:a.h+2},b)))return '';
 return 'Touch a structure or the ground'
}
const loc=q=>[320+(q.x-.5)*U,base-(q.y+q.h)*U,q.w*U,q.h*U];
function rand(a){let b=Math.sin(a*62.713+4.235)*8317.542;return b-Math.floor(b)}
