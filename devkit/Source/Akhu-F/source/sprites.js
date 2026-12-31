/* Into the Void • Expedition sprites. Build, height, face, mantle and fabric
   are independent. The assigned instrument controls reach and stance. */
(function(host){
'use strict';
const S=64, palette=words=>words.split(' ').map(v=>'#'+v);
const ink='#100F18',shadow='#211b28',
  cloth=palette('17151e 231e27 302832 403139 543e3b 725243 906347 c28a56 f4b96c'),
  cream=palette('4b3336 795340 9c6d50 be8b5a dba66c e9be86 f4d3a0 ffe6b4 fff3d3'),
  amber=palette('532632 732c1d 984322 b66421 d6852d f1a735 ffc95b ffe192 fff2b7'),
  dyed=[
   '181722 222337 2c3047 404565 545a79 717496 9898ab c6a787 fcc778',
   '271320 421d20 632521 893221 aa4523 c95b26 e68132 f5a549 ffd590',
   '24161d 39202a 523125 6e422b 895831 b77539 dd9952 f9bc72 ffdb9a',
   '15191f 21232a 323532 434934 62653f 7d8057 a6a474 d5bf89 f7d99d',
   '211521 311831 43213e 5d3150 804561 a56374 c58383 eaa37a ffd394',
   '111420 15202c 1a313b 23484d 356268 527f7c 82a293 bfb887 f7d99d',
   '24191d 442220 6b3924 995222 ba7121 da8c2c f8b645 ffc966 ffe394',
   '1b1321 2b1624 441d27 63242a 80312c a04631 c36940 e5965a f4bb81'
  ].map(palette);
const builds=[
 // Shoulder half-width, waist, hip, stance, limb radius, stride, lean.
 [6,5,6,3,2,9,0], [6,5,6,3,2,8,3], [11,10,11,6,3,8,0],
 [7,7,9,4,2,7,0], [10,7,8,4,3,10,0], [7,5,6,4,2,10,1]
];
const round=Math.round,abs=Math.abs,max=Math.max,min=Math.min;
const gaitX=[1,.52,0,-.55,-1,-.67,-.05,.66],gaitY=[0,0,0,0,1,4,5,2],sway=[0,1,2,1,0,-1,-2,-1];
function drawAkhuSprite(ctx,s,motion='idle',frame=0){
 const f=(Math.floor(frame)%8+8)%8,walk=motion==='walk';
 const {body=0,height=2,outfit=0,mask=0,tool=0,dye=0,seed=0}=s;
 const [sw,ww,hw,stance,lr,stride,lean]=builds[body];
 const H=[45,48,51,54,55][height];
 const A=dyed[dye],B=cloth,K=cream,F=amber;
 const cells=new Array(S*S).fill(null);
 function pix(x,y,c){x=round(x);y=round(y);if(x>=0&&x<S&&y>=0&&y<S)cells[y*S+x]=c}
 function rect(x,y,w,h,c){x=round(x);y=round(y);w=round(w);h=round(h);
  for(let i=0;i<h;i++)for(let j=0;j<w;j++)pix(x+j,y+i,c)
 }
 function line(x,y,a,b,c){
  x=round(x);y=round(y);a=round(a);b=round(b);let n=max(abs(a-x),abs(b-y));
  if(!n)return pix(x,y,c);
  for(let i=0;i<=n;i++)pix(x+(a-x)*i/n,y+(b-y)*i/n,c)
 }
 function path(c,...p){for(let i=2;i<p.length;i+=2)line(p[i-2],p[i-1],p[i],p[i+1],c)}
 function poly(c,...p){
  let y0=S,y1=-1,xs=[];
  for(let i=0;i<p.length;i+=2){p[i]=round(p[i]);p[i+1]=round(p[i+1]);y0=min(y0,p[i+1]);y1=max(y1,p[i+1])}
  for(let y=y0;y<y1;y++){
   xs.length=0;
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    let a=p[i+1],b=p[j+1];
    if((a<=y&&b>y)||(b<=y&&a>y))xs.push(p[i]+(y-a)*(p[j]-p[i])/(b-a))
   }
   xs.sort((a,b)=>a-b);
   for(let i=0;i<xs.length-1;i+=2)for(let x=round(xs[i]);x<=round(xs[i+1]);x++)pix(x,y,c)
  }
  path(c,...p,p[0],p[1])
 }
 // Distinct loading and passing poses for each leg, plus a quieter breath cycle.
 const bob=walk?[0,1,0,-1,0,1,0,-1][f]:[0,0,-1,-1,-1,0,0,0][f];
 const trail=walk?[-2,-1,0,0,-1,-2,-3,-3][f]:f>4?-1:0;
 const x=[26,25,26,27,25,26][tool], y=60-H+bob;
 const hx=x+lean+(walk?1:0), hy=y+1;
 const sy=y+15, waist=60-round(H*.49)+bob, hip=60-round(H*.37)+bob;
 const sh=x+round(lean*.65), chest=sh+round(sw*.45);
 const l=x-hw,r=x+hw,top=sh-sw,left=sh-sw-1,right=sh+sw;
 const bottom=hip+[11,5,8,11,9,12][outfit];
 const hem=l+trail-[4,1,2,2,3,2][outfit];
 function leg(near){
  const k=near?f:(f+4)%8,dir=near?-1:1,step=walk?round(stride*gaitX[k]):dir*(stance+1);
  const footX=x+step,footY=57-(walk?gaitY[k]:near?0:1);
  const sx=x+dir*round(stance*.65),sxY=hip-3;
  const kneeX=x+(walk?round(step*.48)+[2,2,1,0,0,2,5,4][k]:dir*stance);
  const kneeY=round((hip+footY)*.5)-round((57-footY)*.4);
  const u=lr+(outfit===1||outfit===2?1:0),v=lr,w=lr+1;
  const c=near?2:1;
  poly(ink,sx-u-1,sxY,sx+u+1,sxY,kneeX+w,kneeY,footX+v,footY,footX-v,footY,kneeX-w,kneeY+1);
  poly(B[c],sx-u,sxY,sx+u,sxY,kneeX+w-1,kneeY,footX+v-1,footY,footX-v,footY,kneeX-w,kneeY);
  poly(B[c+1],sx-u,sxY,sx+1,sxY,kneeX-1,kneeY+1,footX-v+1,footY-3,kneeX-w,kneeY);
  path(B[c+2],sx-u,sxY+1,kneeX-u,kneeY,kneeX-1,kneeY-1);
  path(B[0],kneeX+w-1,kneeY-1,kneeX+1,kneeY+1,footX-1,footY-2);
  if(near){
   line(kneeX-u,kneeY-1,kneeX-w+1,kneeY+1,B[6]);
   pix(kneeX-w,kneeY,B[7]);line(kneeX+1,kneeY+1,footX-v+1,footY-2,B[4]);
  }
  const b=footX,q=footY,tip=walk&&k===4?1:0;
  rect(b-v,q-3,v*2+1,4,B[0]);line(b-v,q-3,b+v-1,q-3,B[c+2]);pix(b-v,q-3,B[c+4]);
  poly(ink,b-v,q-1,b+v,q-1,b+v+2,q+1+tip,b+v+2,q+2+tip,b-v,q+2);
  poly(B[c],b-v,q,b+1,q-1,b+v+1,q+1+tip,b-v,q+1);
  line(b-v,q+1,b-1,q+1,B[c+1]);pix(b-v,q,B[c+3]);
  if(near){line(b+1,q,b+2,q,B[5]);pix(b+3,q+1,B[6]);pix(b-v,q,B[7]);line(b-v+1,q-2,b-1,q-2,B[5]);line(b-v,q+1,b+v,q+1,B[4])}
  else line(b+1,q,b+2,q,B[4]);
 }
 // Reach positions are driven by the instrument, independent of the outfit.
 const handBeat=walk?0:sway[f]>1?-1:0,carry=waist+handBeat;
 const high=tool===0||tool===5;
 const tx=x+max(sw,7)+[11,10,6,6,7,14][tool]+(high?lean:0),ty=carry+(high?[5,4,2,0,0][height]:0);
 const swing=walk?round(-gaitX[f]*6):0;
 let near=[left+swing-1,sy+16-round(abs(swing)/3)],far=[right+1-swing,sy+15-round(abs(swing)/3)];
 if(tool===0){near=[left-1+round(swing*.8),sy+16-round(abs(swing)/3)];far=[tx-1,ty+1]}
  if(tool===1){near=[left-2+round(swing*.7),sy+15-round(abs(swing)/3)];far=[tx+3,ty-5]}
 if(tool===2){near=[tx-6,ty+1];far=[tx+7,ty+1]}
 if(tool===3){near=[tx-7,ty-1];far=[tx+6,ty-1]}
 if(tool===4)far=[tx-1,ty+1];
 if(tool===5)far=[tx-1,ty-4];
 function arm(front){
  const [a,b]=front?near:far;
  const shoulder=front?left+1:right-1,reach=front?near[0]>x+1:true;
  const e=reach?round((shoulder+a)*.5)-(front?2:0):round((shoulder+a)*.5)-1;
  const j=reach?max(sy+6,min(sy+12,b+3)):sy+8;
  const u=lr+1,v=lr;
  const P=outfit===3?K:outfit===2||outfit===5?A:B;
  const d=outfit===3?4:front?2:1;
  function sleeve(x0,y0,x1,y1,w0,w1,d){
   const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy)||1;
   let nx=-dy/len,ny=dx/len;
   if(ny>0){nx=-nx;ny=-ny}
   function band(u,v,c){
    poly(c,x0+nx*w0*u,y0+ny*w0*u,x1+nx*w1*u,y1+ny*w1*u,x1+nx*w1*v,y1+ny*w1*v,x0+nx*w0*v,y0+ny*w0*v)
   }
   band(-1.15,1.15,ink);band(-.85,.85,P[d]);band(-.1,.85,P[d+1]);
   line(x0+nx*w0*.8,y0+ny*w0*.8,x1+nx*w1*.8,y1+ny*w1*.8,P[d+2]);
   if(front){
    line(x0+nx*w0,y0+ny*w0,x0+dx*.38+nx*w0,y0+dy*.38+ny*w0,P[d+3]);
    pix(x0+dx*.35+nx*w0,y0+dy*.35+ny*w0,A[7]);
   }
   const t=.69,m=x0+t*dx,n=y0+t*dy;
   line(m+nx*w1,n+ny*w1,m-nx*w1,n-ny*w1,P[d-1]);
   line(m+nx*w1-dx/len,n+ny*w1-dy/len,m-dx/len,n-dy/len,P[d+2]);
  }
  sleeve(shoulder,sy+1,e,j,u,u,d);
  rect(e-u+1,j-u+1,2*u-1,2*u-1,P[d]);
  sleeve(e,j,a,b,u+(outfit===3?1:0),v,d);
  if(front){pix(e-u,j,A[7]);pix(e-u,j-1,A[6]);if(!reach){line(e-u,j,e-u+1,j+3,A[6]);line(e-u+1,j+1,e,j,P[d+2])}}
 }
 function hand([a,b],front){
  const d=front?3:2;
  rect(a-2,b-1,4,4,ink);rect(a-1,b-1,3,3,B[d]);line(a-1,b-1,a+1,b-1,B[d+2]);
  pix(a-1,b,B[d+2]);pix(a+1,b+1,shadow);pix(a-1,b+2,B[d-1]);
  if(front){pix(a-1,b-1,B[d+3]);pix(a-1,b,B[d+2]);pix(a,b+1,B[4])}
 }
 arm(false);hand(far,false);
 if(outfit===0||outfit===4||outfit===5){
  poly(A[0],l,waist,r,waist,r+1,bottom+1,x,bottom-1,hem,bottom+3);
  poly(outfit===4?dyed[1][3]:K[3],hem+1,bottom-1,l+3,hip-5,l+2,bottom+1);
 }
 leg(false);leg(true);
 const gar={front:false,pix,rect,line,path,poly,ink,shadow,x,y,hx,hy,sy,waist,hip,sh,chest,l,r,top,left,right,bottom,hem,sw,ww,hw,lean,stance,lr,stride,H,f,walk,sway,trail,outfit,tool,A,B,K,F,near,far};
 host.drawGarment(gar);
 // Rear cowl with reflected light.
 const headX=hx+(walk&&f===2?1:0),headY=hy;
 poly(ink,headX-6,headY+3,headX-3,headY,headX+1,headY,headX+5,headY+2,headX+5,headY+9,headX+2,sy-1,headX-5,sy-4);
 poly(B[2],headX-6,headY+4,headX-3,headY,headX+2,headY,headX-1,headY+5,headX,sy-3,headX-4,sy-5);
 path(B[4],headX-5,headY+4,headX-2,headY+1,headX+1,headY);
 path(B[6],headX-6,headY+6,headX-6,headY+4,headX-4,headY+1,headX-2,headY);
 line(headX-4,headY+1,headX-2,headY,B[8]);
 line(headX-4,headY+4,headX-3,headY+8,B[3]);
 if(outfit===0||outfit===1){
  line(top,sy-3,chest-3,sy-1,outfit===0?K[4]:A[5]);line(top,sy-4,chest-3,sy-2,A[2]);
 }
 host.drawArchiveMask({pix,line,rect,path,poly,ink,headX,headY,mask,f,walk,seed});
 // Each item is drawn in the same tiny palette as its owner.
 function implement(){
  const X=tx,Y=ty;
  if(tool===0){
   // The pane stand nests into the raised palm. Light passes along each plate.
   for(let j=0;j<3;j++){
    const a=X-6+4*j,b=Y-12+j;
    poly(ink,a-1,b+3,a+5,b-2,a+5,b+6,a-1,b+11);
    poly(F[3],a,b+3,a+4,b-1,a+4,b+5,a,b+10);
    poly(F[4],a,b+3,a+4,b-1,a+3,b+4,a,b+7);
    path(F[7],a,b+9,a,b+3,a+4,b-1);
    line(a+1,b+7,a+4,b+4,F[6]);
    pix(a+3,b+4,F[8]);pix(a+2,b+6,F[7]);line(a+4,b-1,a+4,b+5,F[5]);
    if((f+j)%4===1)line(a+1,b+4,a+3,b+2,F[7]);
   }
   rect(X-7,Y,15,3,ink);rect(X-6,Y,13,2,B[4]);
   line(X-6,Y,X+6,Y,F[6]);hand(far,false);pix(X-1,Y,B[7]);
  }else if(tool===1){
   const b=Y-5,drift=walk?[1,0,-1,-3,-5,-6,-5,-2][f]:round(sway[f]*.57)-3;
   rect(X-2,b,14,4,ink);rect(X-1,b,12,3,K[4]);line(X-1,b,X+9,b,K[7]);
   for(let j=0;j<3;j++){
    const a=X+j*5,y1=b+9+3*j,x1=a+drift;
    pix(a,b+1,B[2]);line(a,b+3,x1,y1,B[6]);
    rect(x1-1,y1,3,3,B[1]);pix(x1,y1-1,B[3]);pix(x1-1,y1,B[7]);pix(x1,y1+1,B[5]);pix(x1,y1+2,F[6]);
   }
   line(X+1,b-1,X+4,b-1,B[5]);pix(X+3,b,shadow);
  }else if(tool===2){
   rect(X-8,Y-3,17,8,ink);
   for(let j=0;j<3;j++){
    const y=Y-2+j*3;
    line(X-4,y,X+4,y,F[6]);line(X-4,y+1,X+4,y+1,F[3]);pix(X+1,y,F[8])
   }
   for(let q of [-1,1]){
    const a=X+q*7;
    rect(a-1,Y-3,3,8,B[2]);line(a-1,Y-3,a+1,Y-3,B[5]);
    line(a-q*2,Y-4,a+q,Y-4,K[3]);line(a+q,Y-2,a+q,Y+2,B[4]);pix(a,Y-3,K[5]);
    line(a,Y-3,a-q*3,Y-3,K[5]);line(a-q*3,Y-3,a-q*3,Y+5,K[4]);
    line(a-q*2,Y-3,a-q*2,Y+4,K[6]);pix(a-q*3,Y-2,K[8]);line(a-q*2,Y+5,a,Y+5,B[2]);line(a-q*3,Y-3,a-q*3,Y+1,K[7]);
   }
  }else if(tool===3){
   poly(ink,X-7,Y-3,X,Y-1,X+6,Y-3,X+6,Y+3,X,Y+5,X-7,Y+3);
   poly(K[4],X-6,Y-2,X,Y,X+5,Y-2,X+5,Y+2,X,Y+4,X-6,Y+2);
   path(K[8],X-5,Y-2,X-1,Y,X+2,Y,X+5,Y-2);
   path(K[6],X-5,Y+2,X,Y+3,X+5,Y+2);path(K[7],X-3,Y,X-1,Y+2,X+3,Y);
   for(let a of [X-7,X+5]){
    rect(a,Y-3,2,7,K[4]);line(a,Y-3,a,Y+2,K[7]);pix(a,Y-3,K[8]);pix(a+1,Y+2,K[2]);
   }
  }else if(tool===4){
   const a=X-2,b=walk?Y+18:58;
   for(let j=0;j<5;j++){
    const u=a+3*j,v=Y+1+(walk?2:3)*j;
    rect(u-1,v,4,b-v,ink);rect(u,v+1,2,b-v-2,B[2]);
    line(u,v+1,u,b-2,j>0?F[3]:B[5]);line(u,v,u+1,v+1,K[5]);pix(u,v,K[7]);
    if(j>0)line(u,v+3,u,b-6,F[5]);pix(u+1,v+2,B[5]);
    if(v+8<b)line(u+1,v+4,u+1,v+7,B[3]);
   }
   rect(a-2,b-2,18,4,ink);
   for(let j=0;j<5;j++){
    rect(a-1+j*3,b-2,3,3,K[3]);rect(a-1+j*3,b-2,2,2,K[5]);line(a-1+j*3,b-2,a+j*3,b-2,K[7]);
   }
   hand(far,false)
  }else if(tool===5){
   // Separate sling lengths make the two resonators fall out of phase.
   const a=X-1,b=Y-7;
   for(let j=0;j<2;j++){
    const phase=(f+j)%8;
    const u=a+(j?5:-4),v=u+(walk?round(-3+1.6*sway[phase]):round(.58*sway[phase]));
    const yb=b+(j?11:16)-(walk&&f===1?1:0);
    line(u,b,v,yb,ink);line(u,b+1,v,yb-1,B[6]);pix(u,b+4,K[5]);
    rect(v-2,yb-1,5,3,ink);rect(v-1,yb-2,3,5,ink);
    rect(v-1,yb-1,3,2,B[3]);line(v-1,yb-1,v,yb-1,K[5]);pix(v+1,yb,B[5]);
    pix(v,yb+1,F[5]);pix(v,yb-3,F[6]);
   }
   poly(ink,a-6,b-5,a-3,b-2,a+2,b-2,a+6,b-5,a+5,b-1,a+2,b+2,a-3,b+2,a-6,b-1);
   poly(F[4],a-6,b-5,a-3,b-2,a+2,b-2,a+6,b-5,a+5,b-1,a+2,b+1,a-2,b+1,a-5,b-1);
   path(F[6],a-6,b-5,a-3,b-2,a+2,b-2,a+6,b-5);
   path(F[7],a-5,b-5,a-3,b-3,a+2,b-3,a+5,b-5);
   line(a-2,b,a+2,b,F[6]);rect(a-1,b+1,3,4,K[3]);
   hand(far,false);
  }
 }
 implement();arm(true);hand(near,true);
 gar.front=true;
 host.drawGarment(gar);
 // One native pixel of outline. Filling horizontal runs keeps output sharp
 // under integer transforms and works on browsers and Node canvases alike.
 for(let v=0;v<S;v++){
  let previous=null,start=0;
  for(let u=0;u<=S;u++){
   const j=v*S+u;
   const c=u===S?null:cells[j]||((u>0&&cells[j-1])||(u<S-1&&cells[j+1])||cells[j-S]||cells[j+S]?ink:null);
   if(c!==previous){
    if(previous){ctx.fillStyle=previous;ctx.fillRect(start,v,u-start,1)}
    previous=c;start=u
   }
  }
 }
}
host.drawAkhuSprite=drawAkhuSprite;
})(typeof window==='undefined'?globalThis:window);
