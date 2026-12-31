/* Into the Void • backgrounds at the same native resolution as the party.
   Cached layer tiles let us move the near causeway without moving the peaks. */
globalThis.Passages=(()=>{
 const width=384,height=87,foot=77;
 const {abs,round,min,max,sqrt,floor,sin}=Math;
 function surroundings(night,make){
  const blank=()=>make(width,height);
  const sky=blank(),fore=blank(),pave=blank();
  let ctx=sky.getContext('2d');
  const rand=Parties.random(night?11693:46),rn=n=>floor(rand()*n);
  function paint(x,y,w,h,col){
   ctx.fillStyle=col; ctx.fillRect(round(x),round(y),round(w),round(h))
  }
  function dot(x,y,c){paint(x,y,1,1,c)}
  function mix(a,b,bias){
   const f=[0,2,4].map(i=>round(parseInt(a.slice(i+1,i+3),16)*(1-bias)+parseInt(b.slice(i+1,i+3),16)*bias));
   return 'rgb('+f.join(',')+')'
  }
  const bank=night?['#676ca6','#9c91c5','#f5c0ba']:['#f5a570','#ffcf98','#ffe9b8'];
  const veil=night?'#ffd9cb':'#ffedbc';
  const xc=night?274:193,yc=night?12:19;
  const atmos=night?
   ['#cdabc4','#bc9ec0','#a491b7','#9687af','#837ca9','#66669a','#a49bc3','#e5b47c']:
   ['#ffd5ac','#f2bf9e','#e7ac91','#d99580','#ba7675','#a36768','#f8be8b','#ffe3aa'];
  for(let y=0;y<height;y++){
   const k=y/30;
   paint(0,y,width,1,k<1?mix(bank[0],bank[1],floor(k*19)/19):mix(bank[1],bank[2],min(1,(k-1)/1.2)));
  }
  const haze=night?'#e7cbff':'#fff7b2';
  for(let k=0;k<8;k++){
   const r=(night?19:45)-k*(night?2:4);
   ctx.globalAlpha=night?.035:.065;
   for(let j=-r;j<=r;j++){
    const dx=floor(sqrt(r*r-j*j));paint(xc-dx,yc+j,dx*2+1,1,haze)
   }
  }
  ctx.globalAlpha=1;
  if(night)for(let k=0;k<140;k++){
   const x=rn(width),y=rn(34);
   ctx.globalAlpha=.2+rand()*.65;dot(x,y,'#fff0c9');
   if(k%34===0){ctx.globalAlpha=.27;paint(x-1,y,3,1,haze);paint(x,y-1,1,3,haze)}
  }
  ctx.globalAlpha=1;
  const radius=night?6:9;
  for(let y=-radius;y<=radius;y++)for(let x=-radius;x<=radius;x++){
   if(x*x+y*y>radius*radius+2||night&&((x+3)**2+(y+2)**2<45))continue;
   dot(xc+x,yc+y,night?'#fff1c8':'#fff6b8')
  }
  for(let i=0;i<32;i++){
   const x=rn(width),y=rn(32)+3;
   ctx.globalAlpha=.115+rand()*.175;
   const shade=night?'#dbabd2':i%3===0?'#eb8d80':veil;
   for(let j=0;j<7;j++)paint(x+rn(35)-17,y+rn(3),rn(19)+2,1,shade);
   paint(x-10,y+3,rn(75),1,shade)
  }
  ctx.globalAlpha=1;
  function mountain(i,level,b){
   let ridge=level;
   for(let x=0;x<width;x++){
    let slope=level+3*sin(.033*x+i*2)+7*sin(.071*x+i*1.6)+2.5*sin(.25*x+i)+1.2*sin(x*.53);
    ridge+=.41*(slope-ridge)+rand()*2-1;
    const h=round(ridge);
    paint(x,h,1,height-h,atmos[b]);if(rand()<.42)paint(x,h,1,rn(5)+1,atmos[b-1]);
   }
  }
  mountain(1,37,1);mountain(2,47,2);
  function cluster(x,y,n,base,shade){
   for(let k=0;k<n;k++){
    const w=rn(7)+2,u=x+rn(30)-15,h=rn(12)+3,v=y-h;
    paint(u,v,w,h+2,base);
    if(k%4===0)paint(u+1,v-3,1,5,base);
    paint(u+w-1,v+2,1,h-2,shade);
    if(k%2===0)paint(u,v,w,1,shade);
    if(k%3===0)for(let j=2;j<h;j+=3)dot(u+1,v+j,shade)
   }
   paint(x-13,y-1,27,17,base);
  }
  function arch(x,y,size,n,long,base,shade){
   paint(x,y,size*n+1,4,base);paint(x,y+1,size*n,1,shade);
   for(let k=0;k<n;k++)for(let j=0;j<size;j++){
    const u=x+size*k+j,dx=j-size/2;
    const h=abs(dx)>size/2-2?long:round(size/2-sqrt((size/2-2)**2-dx**2))+1;
    paint(u,y+4,1,h,base);
    if(j===0)paint(u,y+2,1,long+2,shade);
    if(j===0||j===1)paint(u,y-1,1,2,base);
    if(j===0)dot(u,y-1,shade)
   }
  }
  const [v0,v1,v2,v3,v4,v5,v6,v7]=atmos;
  if(!night){
   arch(-4,35,16,25,48,v2,v1);
   for(const [x,y] of [[5,35],[74,36],[129,33],[247,35],[319,34],[383,36]])cluster(x,y,17,v2,v1);
   for(let x of [130]){
    const y=3;
    for(let i=0;i<2;i++){
     const a=x-2+i*4;
     for(let j=0;j<10;j++){
      const t=y+floor(j*.78)+(j>6?4:0);
      paint(a+(i?j:-j),t,1,36-t,j>6?v2:v3)
     }
     paint(a,y+2,1,18,v6);
     for(let j=0;j<3;j++)paint(a+(i?1:-2),y+9+4*j,2,1,v2)
    }
    paint(x,y+3,1,20,'#fff8cb');paint(x-1,y+11,3,4,'#ffe68b')
   }
   arch(218,27,17,9,25,v2,v1);cluster(267,27,14,v2,v1);cluster(69,29,14,v2,v1);cluster(323,32,12,v3,v6);
  }else{
   for(let x of [16,59,110,195,231,342,385]){
    const y=30+rn(15);cluster(x,y,7,v3,v2);
    paint(x-1,y-18,3,26,v3);paint(x+1,y-13,1,17,v2)
   }
   arch(-5,47,18,23,37,v3,v2);
   for(let x of [3,128,321,377]){
    const y=rn(8)+15,half=6+rn(2);
    paint(x-half,y+2,half*2,53,v4);paint(x-half+1,y,half*2-2,4,v4);paint(x+half-2,y+2,2,50,v5);
    paint(x-half,y+4,1,35,v6);paint(x-half,y+19,2,1,v7);
    for(let j=0;j<4;j++){dot(x-3+j,y+6+j,v7);dot(x+3-j,y+6+j,v7)}
    paint(x,y+9,1,7,v7);paint(x-1,y+12,3,1,v7)
   }
  }
  for(let j=0;j<24;j++){
   ctx.globalAlpha=.04+j/80; paint(0,30+2*j,width,2,veil);
  }
  ctx.globalAlpha=1;
  ctx=fore.getContext('2d');
  for(let i=-1;i<13;i++)cluster(i*32+4,rn(11)+61,10,v3,v2);
  arch(-2,59,24,17,16,v4,v3);
  for(let i=0;i<180;i++)paint(rn(width),rn(9)+60,1,1,i%4?v3:v7);
  for(let j=0;j<18;j++){ctx.globalAlpha=.06+j/37;paint(0,60+j,width,1,veil)}
  ctx.globalAlpha=.23;
  for(let j=0;j<60;j++)paint(rn(width),rn(20)+48,rn(45)+1,1,veil);
  ctx.globalAlpha=1;
  ctx=pave.getContext('2d');
  const stone=night?['#d09268','#ffd591','#835365','#46334d','#302944','#181826']:['#ffa64d','#ffdc91','#9f5d48','#543747','#392839','#1f1825'];
  const y=foot;paint(0,y,width,10,stone[5]);paint(0,y,width,1,stone[1]);paint(0,y+1,width,1,stone[0]);
  for(let x=0;x<width;x+=16){
   paint(x,y,1,2,stone[3]);paint(x+1,y+2,15,4,stone[4]);paint(x+1,y+3,14,2,stone[3]);
   paint(x+1,y+2,15,1,stone[2]);paint(x+2+rn(3),y+3,1,3,stone[4]);paint(x+1,y+4,rn(4),1,stone[4]);
   paint(x+8,y+7,15,1,stone[4]);paint(x+rn(8),y+1,rn(6),1,stone[1]);dot(x+rn(16),y+3,stone[2]);
   if(x%64===0){paint(x-1,y+2,3,5,stone[5]);paint(x,y+2,1,3,stone[2]);dot(x,y+2,stone[1])}
  }
  return {sky,fore,pave,night}
 }
 function pose(party,make){
  return party.map(s=>{
   const strip=make(512,128),c=strip.getContext('2d');
   for(let r=0;r<2;r++)for(let i=0;i<8;i++){
    c.setTransform(1,0,0,1,64*i,64*r);drawAkhuSprite(c,s,r?'walk':'idle',i);
   }
   c.resetTransform();return strip
  })
 }
 function show(g,bg,actors,t,walk=false,distance=0){
  g.imageSmoothingEnabled=false;
  g.drawImage(bg.sky,0,0);
  function along(tile,f){
   const off=floor(distance*f)%width;
   g.drawImage(tile,-off,0);if(off)g.drawImage(tile,width-off,0)
  }
  along(bg.fore,.19);along(bg.pave,1);
  for(let j=0;j<6;j++){
    const sx=64*j;
    g.fillStyle=bg.night?'#472c4e':'#8a484c';g.fillRect(sx+7,foot,41,1);
    g.fillStyle='#321e31';g.fillRect(sx+13,foot,27,1);
    const frame=(floor(t*(walk?10:4))+(walk?[1,4,0,6,3,5]:[0,2,6,4,3,7])[j])%8;
    g.drawImage(actors[j],frame*64,walk?64:0,64,64,sx,foot-60,64,64)
  }
 }
 return {width,height,foot,surroundings,pose,show}
})();
