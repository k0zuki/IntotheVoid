// The same approach signals grow from pigments and reeds to powered beacons.
// Each crest shares the x=0 roof socket and an unchanging 60 × 50 footprint.
function crest(c,s,p,t=0,v=0){
 const {R,P,L,D,shine}=paint(c);
 const {ink:i,deep:u,dark:d,mid:m,face:f,light:l,rim:w,trim:g,shade:k,accent:a,bright:b,glow:e}=p;
 const {age,h}=s, q=t*2+v*1.72, sin=Math.sin, cos=Math.cos, wave=sin(q);
 const cool=['#6cfff7','#b8e3ff','#61f6ff','#82fff6'][h], z=age===3?cool:b;
 const pair=fn=>{for(let dir of [-1,1]){c.save();c.scale(dir,1);fn(dir);c.restore()}};
 const lamp=(x,y,n,col=z)=>{
  D(i,x,y,n+2);D(g,x,y,n+1);D(u,x,y,n);D(col,x,y,n-.8);R(w,x-1,y-1,2,2);
  if(n>2){c.save();c.globalAlpha*=age===3?.67:.51;shine(col,x,y,n*2.2);c.restore()}
 };
 const band=(x,y,n,col=g)=>{
  R(i,x-n,y,2*n,5);R(d,x-n+1,y+1,2*n-2,3);R(col,x-n+1,y+1,2*n-4,2);R(l,x-n+2,y+1,n-1);R(w,x-n+1,y+1);
 };
 const post=(x,top,end,n=3)=>{
  R(i,x-n,top,n*2,end-top);R(m,x-n+1,top+1,n*2-2,end-top-2);R(l,x-n+1,top+1,1,end-top-2);
  R(d,x+n-2,top+1,1,end-top-2);
 };
 const beam=(x,y,X,Y)=>{
  L(i,6,x,y,X,Y);L(m,4,x,y,X,Y);L(l,1,x-1,y-1,X-1,Y-1)
 };
 const arc=(x,y,rx,ry,angle,start,end,col,n=1)=>{
  c.beginPath();c.ellipse(x,y,rx,ry,angle,start,end);c.lineWidth=n;c.strokeStyle=col;c.stroke()
 };
 const flag=(x,y,n)=>{
  post(x,y-2,-4,2);
  for(let j=0;j<n;j++){
   let yy=y+Math.round(1.7*sin(q-5*j/n)),ht=j>n*.65?12-2*Math.min(j-n*.65,n-j):12;
   R(i,x+j,yy,1,ht);R(j>n*.58?k:a,x+j,yy+1,1,ht-2);R(b,x+j,yy+1);
   if(j===4||j===5||j===7)R(e,x+j,yy+3,1,6)
  }
  band(x,y-3,3)
 };
 c.save();c.lineJoin='round';
 if(age===3){
  pair(()=>{
   P(i,1,-1,3,-10,11,-16,17,-16,9,-3,7,-1);P(f,4,-3,5,-10,11,-14,14,-14,8,-4);
   L(w,1,5,-10,10,-14,14,-14);L(z,1,4,-5,9,-11);
  });
  R(i,-5,-9,10,7);R(d,-4,-8,8,4);R(z,-3,-9,6,2);shine(z,0,-10,8)
 }else if(age===2){
  pair(()=>beam(1,-16,10,-2));post(0,-21,-1,5);band(0,-11,6)
 }else if(age===1){
  post(0,-18,-3,4);band(0,-15,5);L(i,2,-13,-3,-1,-15,13,-3)
 }else{
  P(i,-8,-2,-5,-17,4,-17,9,-2);P(m,-6,-2,-4,-16,3,-16,7,-2);P(l,-6,-3,-4,-16,-2,-16,-3,-3);
 }
 if(h===0){
  if(age===0){
   // A painted waystone with an ochre arrowhead.
   P(i,-11,-10,-14,-32,-6,-40,4,-39,13,-34,11,-11,5,-8,-6,-8);
   P(f,-10,-11,-12,-32,-5,-38,3,-38,11,-33,9,-12,4,-10,-6,-10);
   P(m,11,-33,6,-34,5,-13,-3,-10,8,-10);P(l,-11,-32,-6,-38,5,-37,8,-34,-6,-35,-8,-13);
   L(w,1,-10,-32,-5,-37,3,-37);L(i,6,-4,-30,3,-23,-4,-16);L(a,4,-4,-30,3,-23,-4,-16);
   L(b,1,-5,-30,1,-23,-5,-17);band(0,-11,10);
   for(let j=0;j<2;j++){let y=-10+3*j;L(k,2,8,y,13,y+wave*2,16,y+3*wave);R(b,15,y+3*wave)}
  }else if(age===1){
   c.save();c.translate(0,-11);c.rotate(.06*sin(q*.65));kitBone(c,'device',p,t,v%4);c.restore();band(0,-12,8)
  }else if(age===2){
   // A directional searchlamp sits on a tilting cradle.
   pair(()=>{beam(6,-11,16,-24);lamp(16,-24,2)});
   c.save();c.translate(0,-27);c.rotate(.07*wave);
   P(i,-21,-3,-16,-11,13,-11,21,-4,21,5,12,10,-13,10,-21,4);
   R(m,-17,-7,34,13);R(l,-15,-9,29,3);R(w,-10,-9,17);
   for(let x of [-15,-12,11,14])R(i,x,-5,2,10);
   lamp(0,0,9,a);D(u,0,0,6);D(e,3*sin(q*.7),0,3.8);shine(b,3*sin(q*.7),0,9);
   c.restore()
  }else{
   const y=-29+wave*1.5;
   pair(()=>{
    P(i,0,y-15,12,y-11,28,y,12,y+9,0,y+13,0,y+7,17,y,0,y-8);
    P(f,0,y-13,11,y-10,25,y,9,y+8,0,y+11,0,y+9,20,y,0,y-10);
    L(w,1,0,y-13,11,y-10,24,y);
    L(z,1,8,y+5,18,y);R(a,21,y-1,4,3);
   });
   lamp(0,y,10,z);D(i,0,y,7);D(z,2*sin(q*.6),y,3,6);R(w,-1+2*sin(q*.6),y-3,2,5);
   shine(z,0,y,13);R(w,-28,y,56)
  }
 }else if(h===1){
  if(age===0){
   pair((dir)=>{
    const y=dir===1?-31:-40;
    P(i,0,-6,7,y,12,y-3,17,y,14,-4,5,-3);P(m,2,-7,8,y+1,12,y-1,15,y+1,13,-5,6,-5);
    P(l,2,-7,8,y+1,12,y-1,10,y+6,5,-6);band(10,y+4,7);R(k,8,y+9,4,6);R(a,8,y+10,3,4);R(e,9,y+9,2,2);R(d,9,y+16,2,6);R(l,9,y+18,2);
    L(i,2,11,y+17,19,y+15);R(a,18,y+14+wave,3,3)
   })
  }else if(age===1){
   beam(0,-12,9,-22);beam(0,-12,-9,-22);
   pair((dir)=>flag(9,dir<0?-42:-36,18));
   band(0,-23,14);
  }else if(age===2){
   pair((dir)=>{
    beam(0,-12,13,-28);post(13,-36,-20,4);
    P(i,3,-37,13,-45,23,-37,22,-34,4,-34);P(a,6,-37,13,-42,20,-37);R(b,10,-39,4);
    band(13,-30,9);R(i,6,-36,14,9);R(g,7,-36,12,7);R(dir*wave>0?e:a,9,-35,8,5);
    R(m,12,-36,2,7);if(dir*wave>0)shine(z,13,-32,12)
   })
  }else{
   let y=-25+2*wave,theta=sin(q*.6)*.61;
   arc(0,y,26,8,theta,0,6.284,i,3);arc(0,y,26,8,theta,0,6.284,z);
   for(let dir of [-1,1]){
    let x=dir*17*cos(theta),yy=y+dir*17*sin(theta);
    L(i,5,0,-8,x,yy);L(z,2,0,-8,x,yy);lamp(x,yy,8);D(u,x,yy,5);D(w,x+dir,yy,3,1.3);R(z,x-1,yy-3,2,7);
   }
   lamp(0,-9,4)
  }
 }else if(h===2){
  if(age===0){
   // Resin burner. The off-axis stems keep the stop visible through the vapor.
   pair(()=>{P(i,1,-10,11,-30,20,-35,16,-20,5,-9);P(a,5,-12,12,-28,18,-32,14,-20);L(b,1,6,-14,15,-28)});
   P(i,-5,-10,-13,-24,13,-24,5,-10);P(g,-4,-12,-11,-23,11,-23,4,-12);
   band(0,-25,14);R(a,-5,-26,10,3);R(e,-3,-26,6);
   for(let j=0;j<8;j++){let n=(j/8+t*.46)%1;R(j%2?b:e,-1+n*9+3*sin(n*6+q),-26-18*n,3-n*2,3-n*2)}
  }else if(age===1){
   post(0,-27,-3);
   c.save();c.translate(0,-25);c.rotate(q*.54);
   for(let j=0;j<4;j++){
    c.rotate(Math.PI/2);
    P(i,0,0,-6,-17,-3,-22,5,-21,4,-11);P(a,0,-2,-4,-17,-2,-20,4,-20,3,-11);
    P(b,-3,-17,0,-20,3,-20,0,-7);R(g,-4,-16,8,2);R(w,-3,-16,4)
   }
   lamp(0,0,4,e);c.restore()
  }else if(age===2){
   post(0,-41,-5);lamp(0,-42,3);
   for(let j=0;j<4;j++){
    let y=-35+j*6,n=8+j*4;
    band(0,y,n,j===Math.floor((t*3+v)%4)?e:f);
    for(let dir of [-1,1])R(a,dir*n-1,y+1,3,3)
   }
  }else{
   let y=-26+wave;
   for(let j=-1;j<2;j++){
    let theta=j*.97+sin(q*.5)*.49;
    arc(0,y,20,7,theta,0,6.284,u,3);
    arc(0,y,20,7,theta,0,6.284,j===0?e:z,1.3);
    let r=q*.9+2*j,x=20*cos(r),Y=7*sin(r);
    lamp(x*cos(theta)-Y*sin(theta),y+x*sin(theta)+Y*cos(theta),2,e)
   }
   lamp(0,y,6,z);shine(z,0,y,9)
  }
 }else{
  if(age<2){
   let count=age===0?1:2;
   for(let j=-count;j<=count;j++){
    let x=j*(age?9:12),y=-41+Math.abs(j)*8+2*((j+v)%3);
    post(x,y,-4,age?4:6);band(x,y,age?5:7);R(i,x-2,y+5,4,6);R(k,x-2,y+9,4,2);
    R(g,x-3,y+12,6);R(l,x-3,y+12,2);R(d,x-1,y+13,2,Math.max(1,-26-y));if(sin(q*1.5+j)>.6){R(e,x-1,y+8,2,2);L(g,1,x,y-2,x+1,y-5)}
   }
   band(0,-13,count===1?18:24);R(a,-6,-12,12,2);
  }else if(age===2){
   post(0,-39,-7,5);band(0,-41,7);
   for(let y of [-36,-23])pair(()=>{
    P(i,3,y,10,y,22,y-6,23,y+12,11,y+7,3,y+7);
    P(f,4,y+1,11,y+1,20,y-4,20,y+10,11,y+6,4,y+6);
    P(l,7,y+1,11,y+1,19,y-3,19,y,12,y+3,7,y+3);
    D(i,21,y+3,4,10);D(g,21,y+3,3,8);D(u,21,y+3,2,6);R(a,21,y+1,1,4);
    if(sin(q+y)>0)arc(23,y+3,5,9,0,-1,1,e)
   })
  }else{
   for(let j=0;j<4;j++){
    let y=-15-j*8+sin(q-j),n=14+6*sin(1.8*q-j);
    D(i,0,y,n+2,5);D(d,0,y,n+1,4);D(j%2?z:w,0,y-1,n,2.4);D(i,0,y-2,n-4,1.8);
    R(z,-2,y-2,4,4);shine(z,0,y,8)
   }
   pair(()=>{for(let j=0;j<2;j++)arc(18,-27,6+j*4,11+3*j,0,-1.05,1.05,j?z:i,1.3)})
  }
 }
 band(0,-5,age===0?10:13);R(i,-3,-5,6,5);R(age===3?z:a,-2,-4,4,3);R(e,-2,-4,2);
 c.restore()
}
