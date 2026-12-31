function beam(c,p,x,y,w,a,lit=1){
 const {R,P,L}=paint(c);
 const {ink:I,deep:U,dark:K,face:F,light:H,trim:G,glow:E}=p;
 P(I,x,y,x+w,y,x+w-5,y+11,x+4,y+11);
 R(U,x+4,y+2,w-9,6);R(F,x+2,y+1,w-4,4);R(H,x+2,y+1,w-5);
 R(a===3?E:K,x+4,y+4,w-8);
 for(let j=7;j<w-3;j+=15){R(I,x+j-1,y,4,8);R(G,x+j,y+1,2,6);R(H,x+j,y+1);if(lit&&a>1)R(E,x+j+4,y+6,3,1)}
}
function arc(c,color,x,y,X,Y,b,d=1){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+X)/2,(y+Y)/2+b*2,X,Y);c.strokeStyle=color;c.lineWidth=d;c.stroke()
}
function farCity(c,s,p,z){
 const {R,P,L,D}=paint(c);
 const {ink:I,deep:U,dark:K,face:F,light:H,trim:G,glow:E,accent:A}=p;
 let r=(k,n)=>pick(s,k,n),a=s.age,m=s.m;
 c.save();
 c.globalAlpha=.46;
 const farGround=[413,475,328,408][m];
 for(let d=0;d<13;d++){
  if(r('vacant'+d,7)>a+2||m===2&&d%2===0)continue;
  const x=22+73*d+r('dist'+d,24),y=farGround-r('foothills'+d,m===2?128:20);
  if(m===1){
    R(U,x-16,y,75,551-y);for(let n=0;n<6;n++){R(K,x+n*12-16,y+3,8,545-y);R(G,x+n*12-15,y,1,535-y)}
  }
  if(m===2){P(U,x-30,y,x+30,y,x+15,y+41,x-9,y+65);R(K,x-30,y,60,8)}
  for(let n=0;n<3;n++){
   const j=x+n*18-19,v=r('back'+n+'_'+d,4),h=14+(n===1?10:4)*v+a*(11+v*5);
   R(K,j-11,y-h,21,h);R(F,j-10,y-h,7,h);R(H,j-10,y-h,1,h);
   for(let b=7;b<h;b+=8){R(U,j-11,y-b,21,3);R(G,j-6,y-b,6,2);R(E,j+3,y-b,4,2)}
   if(a<2){D(U,j,y-h,12,7);R(F,j-11,y-h,22,3);R(I,j,y-h-15,1,16);R(A,j,y-h-15,5,4)}
   else {R(U,j-11,y-h,21,4);R(G,j+3,y-h-8,2,10);R(U,j+4,y-h-16,1,15);R(E,j+3,y-h-17,3,3)}
  }
 }
 if(a===3){
  const x=m===2?768:r('star',2)?256:741;
  P(U,x-4,farGround,x-2,-30,x+3,-30,x+8,farGround);R(H,x-2,-1,2,farGround);
  if(m===1) R(K,x-6,farGround-8,16,104);
  if(m===2) P(U,x-42,farGround-21,x+46,farGround-21,x+12,farGround+26,x-12,farGround+24);
  for(let j of [0,1,2]){
   const w=95-j*22,y=103+j*28;
   for(let [k,d] of [[I,13],[F,10],[E,3]]){
    c.strokeStyle=k;c.lineWidth=d;c.beginPath();c.ellipse(x,y,w,w*.24,-.12,0,Math.PI*2);c.stroke()
   }
   for(let f=-3;f<=3;f++){R(I,x+f*7-2,y-14,4,28);R(H,x+f*7-1,y-12,2,20)}
  }
 }
 c.restore()
}
function span(c,s,p,u,v,a,delta=0){
 const {R,P,L,D}=paint(c),{ink:I,deep:U,dark:K,face:F,light:H,trim:G,glow:E,accent:A}=p,m=s.m;
 let x=u.x,X=v.x,y=u.y+delta,Y=v.y+delta;
 const bend=m===3?-21:m===2?29:m===1?17:8;
 if(m===2&&a<2){
  x+=14;X-=14;
  for(let j of [0,6]){
   arc(c,I,x,y+j,X,Y+j,bend,2);arc(c,G,x,y+j,X,Y+j,bend,1);
  }
  for(let j=1;j<11;j++){let i=j/11,F=x+(X-x)*i,Q=y+(Y-y)*i+4*bend*i*(1-i);P(j%2?A:G,F,Q,F+7,Q,F+3,Q+9)}
  return
 }
 if(m===3){
  for(let [col,n] of [[I,23],[F,20],[U,12],[a>=2?E:H,4]])arc(c,col,x,y+1,X,Y+1,bend,n);
  for(let f=0;f<=20;f++){let i=f/20,k=x+(X-x)*i,h=y+(Y-y)*i+4*bend*i*(1-i);R(I,k,h-8,2,18);R(G,k,h-8,2,3)}
  return
 }
 if(a<2){
  let sag=bend+23;
  for(let j of [0,5])arc(c,I,x,y-50+j,X,Y-50+j,sag,1.3);
  for(let j=0;j<=16;j++){
   let i=j/16,B=x+(X-x)*i,Y0=y+(Y-y)*i,Q=Y0+4*bend*i*(1-i),r=Y0-50+4*sag*i*(1-i);
   R(U,B,r,2,Q-r);R(j%2?A:H,B,r+1,3,4)
  }
  for(let j of [-7,-2])arc(c,I,x,y+j,X,Y+j,bend,1);
 }
 for(let [k,n] of [[I,10],[K,7],[a===3?E:F,4],[H,1]])arc(c,k,x,y+4,X,Y+4,bend,n);
 if(a>=2)for(let f=0;f<18;f++){let i=f/18;R(E,x+(X-x)*i,y+4+(Y-y)*i+4*bend*i*(1-i),5,1)}
}
function drawCluster(c,s,z,p,q){
 const {R,P,L,D,shine}=paint(c),{ink:I,deep:U,dark:K,mid:M,face:F,light:H,trim:G,glow:E,accent:A}=p;
 const {x,y,l,r,end,col}=q,{m,age:a}=s;
 const kit=familiesByM[m];
 if(m===2)crag(c,s,x,end,z.width*2.85,72+pick(s,'depth'+q.i,45),q.i,true,true);
 if(m===3){
  crag(c,s,x,y+10,z.width*3.1,end-y+4,q.i,false,false);
  for(let n=-1;n<=1;n++){
   let f=x+n*51;
   D(I,f,y+28,21,15);R(I,f-21,y+28,42,end-y-24);D(M,f,y+28,18,14);D(U,f,y+30,14,12);R(U,f-14,y+30,28,end-y-27);
   for(let j=-1;j<2;j++)R(E,f+j*5,y+26,2,6);
  }
 }
 for(let lot of col){
  let X=lot.x,dx=z.width*.49;
  if(m!==3)at(c,X,end,.89,(end-y-6)/64,()=>kit(c,'post',p,0,lot.v%4));
  if(a>=2&&m!==3){
   for(let j of [-1,1]){
    let k=X+j*(dx-5);L(I,5,k,y+5,X+j*12,end-9);L(G,2,k,y+5,X+j*12,end-9);if(a===3)L(E,1,k+2,y+5,X+j*12,end-9)
   }
  }
  if(m!==3&&a>0&&lot.d===0)at(c,X+dx-1,y+8,.68,.79,()=>byGrip[s.g](c,'drop',p,0,lot.v%4));
  for(let j=0;j<lot.floors;j++){
   let by=y-j*z.floor,top=j===lot.floors-1,cv=lot.core&&top,variant=pick(s,'f'+lot.code+'_'+j,8);
   if(!top){
    R(U,X-dx+2,by-z.floor,dx*2-4,z.floor);
    for(let k of [-1,1]){R(I,X+k*(dx-2)-2,by-z.floor,6,z.floor);R(M,X+k*(dx-2)-1,by-z.floor,3,z.floor);R(G,X+k*(dx-2)-1,by-17,2,7)}
   }
   at(c,X,by,z.width/68,z.floor/54,()=>facade(c,s,p,0,variant,cv));
   beam(c,p,X-dx-2,by,dx*2+4,a);
   if(top&&lot.signal){R(I,X-3,by-z.floor-4,7,17);R(G,X-2,by-z.floor-3,4,14)}
   if(top&&!lot.signal&&a>0){R(I,X-1,by-z.floor-6,2,18);R(A,X,by-z.floor-6,8,4);R(G,X,by-z.floor-6,7,1)}
   if(!top){for(let j of [-1,1]){let u=X+j*dx;R(I,u-1,by-11,3,11);R(H,u,by-10,1,6)}}
  }
 }
 beam(c,p,l-4,y,r-l+8,a);
 if(m===2){
  for(let i of [-1,1]){
   let k=i===-1?l:r;
   P(I,k,y+1,k+i*23,y-20,k+i*13,y+4,k,y+8);L(G,2,k,y+2,k+i*19,y-15);
   L(I,2,k,y,k,y-28);R(A,k,y-26,3,11);R(E,k-1,y-30,4,4)
  }
 }
 if(m===3){
  // A helical road climbs the outside of each original court.
  for(let u of [l,r]){R(I,u-3,y-(Math.min(3,lotHeight(q))-1)*z.floor,6,(Math.min(3,lotHeight(q))-1)*z.floor+46);R(M,u-2,y-(Math.min(3,lotHeight(q))-1)*z.floor,3,(Math.min(3,lotHeight(q))-1)*z.floor+42)}
  for(let k=0;k<Math.min(3,lotHeight(q));k++){
   let yy=y+19-z.floor*k;
   for(let [col,n] of [[I,10],[M,7],[a>=2?E:H,3]])arc(c,col,l+3,yy-3,r-4,yy-26,8,n);
   for(let k of [l,r]){R(I,k-2,yy-27,4,40);R(H,k-1,yy-26,1,39)}
  }
 }
 if(m===1)for(let k of [l+2,r-2]){
   L(I,2,k,y,k,end);for(let n=y+2;n<end-4;n+=7){R(F,k-1,n,4,5);R(U,k,n+1,2,4)}
 }
}
function lotHeight(q){return q.col.find(a=>a.core).floors}
function mount(c,s,z,p){
 const {R,P,L,D}=paint(c);
 c.save();if(s.m===1){c.translate(0,540);c.scale(1,-1)}
 farCity(c,s,p,z);
 for(let j=0;j<2;j++){
  const u=z.clusters[j],v=z.clusters[j+1];
  span(c,s,p,u,v,s.age);
  if(s.age>=2)span(c,s,p,u,v,s.age,-z.floor*(s.age-1));
 }
 for(let cl of z.clusters)drawCluster(c,s,z,p,cl);
 c.restore()
}
function skyLife(c,s,t,p,z){
 const {R,P,L,D,shine}=paint(c);
 const {ink:I,deep:U,dark:K,face:F,light:H,trim:G,glow:E,accent:A}=p,m=s.m,a=s.age;
 c.save();if(m===1){c.translate(0,540);c.scale(1,-1)}
 for(let lot of z.lots)if(lot.signal){
  const sz=lot.core?(lot.i===1?1.12:.9):.62;
  at(c,lot.x,lot.top-z.floor+3,sz,sz,()=>crest(c,s,p,t+lot.v*.25,lot.v));
 }
 // Traffic on the two ancestral crossings, still in service centuries later.
 for(let j=0;j<2;j++){
  let u=z.clusters[j],v=z.clusters[j+1],rate=[.25,.4,.59,.87][a],i=.5+.48*Math.sin(t*rate+j*1.6),x=u.x+(v.x-u.x)*i,
  bend=[8,17,29,-21][m],y=u.y+(v.y-u.y)*i+4*bend*i*(1-i)-(a>=2?z.floor*(a-1):0),dir=Math.sign(Math.cos(t*rate+j*1.6))||1;
  if(a>=2){
   at(c,x,y,dir,1,()=>{
    P(I,-31,-2,-29,-14,19,-14,32,-5,32,1,-29,1);P(F,-29,-2,-28,-12,18,-12,29,-5,29,-2);R(U,-27,-10,47,5);
    for(let n=-24;n<20;n+=7)R(E,n,-9,4,3);
    P(I,19,-11,27,-6,20,-6);R(A,-26,-3,52,2);R(H,-28,-12,43,1);if(a===3){L(E,1,-26,-1,-50,-1);shine(E,-29,-3,8)}
   })
  }else if(m===2||m===1){
   L(I,1,x,y+2,x,y+17);at(c,x,y+16,.47,.54,()=>byGrip[s.g](c,'drop',p,t,j+1));
  }else{
   at(c,x,y-(m===3?10:8),dir*.086,.086,()=>animal(c,s,t+j,true))
  }
 }
 c.restore();
 if(m===2){
  for(let j=0;j<3;j++){let x=.5+.46*Math.sin(t*.23+j*2.3),y=220+74*Math.sin(t*.43+j*7.9);
   at(c,960*x,y,.14*Math.sign(Math.cos(t*.23+j*2.3)),.14,()=>animal(c,s,t+j*.57,true))}
 }
 if(m===0){
  let x=447+301*Math.sin(t*.15),y=431;
  at(c,x,y,Math.sign(Math.cos(t*.15)),1,()=>{
   P(I,-35,-6,39,-7,26,4,-28,4);R(F,-29,-5,60,4);R(G,-24,0,49,1);
   if(a<2){R(I,-1,-46,2,41);P(I,1,-45,23,-14,1,-10);P(A,2,-42,21,-15,2,-14);L(H,1,3,-39,18,-16)}
   else {P(U,-23,-5,-16,-18,8,-18,23,-5);R(E,-15,-15,24,5)}
   at(c,-15,-13,.073,.073,()=>animal(c,s,t,false))
  })
 }
 if(a===3||a===2&&m===2){
  for(let j=0;j<3;j++){
   const x=(t*(22+j*9)+j*420+pick(s,'lane',455))%1140-80,y=[67,145,112][j]+(m===1?293:0);
   at(c,x,y,.92-j*.14,.92-j*.14,()=>{
    L('#efffec66',1,-11,0,-103,0);P(I,-21,-5,9,-5,28,0,2,6,-23,4,-12,0);
    P(H,-20,-4,9,-4,21,0,-5,0);P(G,-10,0,12,2,-20,3);R(A,-12,-7,5,3);
    R(E,-36,-1,22,2);shine(E,-22,0,7)
   })
  }
 }
}
