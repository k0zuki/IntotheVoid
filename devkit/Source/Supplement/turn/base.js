const palettes=[
 ['Coral ivory','171927 362331 69453b ad7960 e5c09b f8dfb2 fff5d5 d58b41 812436 dd4939 ff8a55 ffe89e'],
 ['Kingfisher','111b31 17263b 1c3c4b 246062 42968a 98c9a7 fce4ac e9a647 86441d efa320 ffdf72 ffecac'],
 ['Cinder','141623 282437 39333d 535058 8e7370 c09472 fad698 d88d43 7d2525 ec5226 ff9831 fff0a2'],
 ['Wisteria','161628 261d39 443156 67538c a689bc d7b5d3 fff6d8 d69460 73294c dc538b ff9db0 fff6b0'],
 ['Verdigris','101b24 182835 283c47 3b5965 6f9090 aec0af e9e4b7 c68e58 0d4c50 17ac98 8aebce fff5a9'],
 ['Saffron','28192c 412432 693638 965131 ce7835 ffbf64 ffe2a6 d99756 243453 34659c 85becd fff1a8']
].map(([name,s])=>Object.fromEntries([['name',name],...('ink deep dark mid face light rim trim shade accent bright glow'.split(' ').map((k,j)=>[k,'#'+s.split(' ')[j]]))]));
const families=['Tidebone','Loom','Kiln'],actors=[kitBone,kitLoom,kitKiln];
const roles=['post','home','device','drop'],names=['Supports','Dwellings','Roof fittings','Hanging parts'];
const parts=[['Fork','Pod','Fan','Ballast'],['Spindle','Canopy','Kite','Lanterns'],['Piston','Furnace','Cog','Cargo']];
const worlds=['Sunlit strait','Moon lake','Caldera','Green delta'];
const layouts=['High bridge','Market quay','Flotilla'];
function rng(n,k){
 let v=Math.imul(n+31,2654435761);
 for(let c of ''+k)v=Math.imul(v^c.charCodeAt(0),16777619);
 v=Math.imul(v^(v>>>13),0x85ebca6b);return ((v^(v>>>16))>>>0)/4294967296
}
function plan({seed,layout}){
 const R=(x,n)=>Math.floor(rng(seed,x)*n);
 let deck=[],bridge=null,ships=[],layoutName=layouts[layout];
 if(layout===0){
   let a=R('gap',2)+1,g=a+3+R('span',2),h=2+R('deck',2);
   for(let j=0;j<9;j++){
     let d=j<=a?a-j:j-g;
     deck[j]=d<0?0:d===0?h:d===1?3+R('height'+j,2):1+R('bank'+j,3)
   }
   if(a===1)deck[0]=3;else deck[0]=1+R('corner',2);
   let main=a===1?g+1:a-1;deck[main]=4;
   if(g===6&&R('shoal',2)===1)deck[8]=1;
   bridge={a,g,h};
 }else if(layout===1){
   let centre=2+R('tower',5),b=R('second',2)?7:1;
   for(let j=0;j<9;j++)deck.push(1+R(j+'lo',2));
   deck[centre]=4;deck[centre-1]=2+R(-2,2);deck[b]=3;
   if(Math.abs(b-centre)>2)deck[b+(b>centre?-1:1)]=2;
 }else{
   let a=1+R('small',2);
   ships=[[0,a],[a+1,7],[8,8]];
   if(a===2)ships=[[0,1],[2,5],[6,8]];
   if(R('flip',2))ships=ships.reverse().map(([lo,hi])=>[8-hi,8-lo]);
   deck=new Array(9).fill(1);
   ships.forEach(([lo,hi])=>{
      let n=hi-lo;
      if(n>0)deck[lo+R('peak'+lo,n+1)]=2;
      if(n>2){let peak=lo+1+R('pilot',n-1);deck[peak]=3+R('spire',2);deck[peak-1]=2;deck[peak+1]=2}
   })
 }
 const cells=[],joints=[];
 for(let [j,tall] of deck.entries()){
   for(let row=1;row<=tall;row++){
    const id=j+'_'+row,top=row===tall,ship=ships.findIndex(([lo,hi])=>j>=lo&&j<=hi);
    const edge=(x)=>deck[x]>=row?false:true;
    let open=!top&&row>1&&R('open'+id,4)===0;
    let booth=!top&&!open&&R('booth'+id,6)===1;
    let home=(!booth&&!open&&(!top||row>1||R('house'+id,4)!==0));
    let lift=ship<0?0:ship===1?0:ship===2?16:9;
    const pod={id,x:130+j*78+(ship===0?-16:ship===2?16:0),y:381-row*70+lift,row,j,top,ship,home,booth,edgeL:edge(j-1),edgeR:edge(j+1),tall};
    if(top&&(R('cap'+id,4)!==0||row===4))pod.cap=true;
    if(layout===2&&home&&top&&row>=2)pod.cap=true;
    cells.push(pod)
   }
 }
 return {cells,bridge,ships,deck,layoutName}
}
const starter=()=>({seed:752,layout:0,world:0,sets:[0,0,0,0],pal:0,accent:0,angle:0,invert:false,mirror:false,override:{},split:false});
const axis=[-55,-26,0,26,55];
const sNarr=['Forks lift the floors above the tide. Turn them over to cradle a lower deck.','Crossed spars carry woven rooms. Suspended lamps mark the way across.','Pistons carry the upper works. Geared arms and hanging cargo keep the quay moving.'];
function color(S){
 const p={...palettes[S.pal]};
 for(let k of ['shade','accent','bright'])p[k]=palettes[S.accent][k];
 return p
}
