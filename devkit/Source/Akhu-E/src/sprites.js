/* Into the Void • Akhu colony figures
   The costume, person, two face plates, and carried instrument all meet at
   animated joints. Draw at native 64 × 64 with integer-pixel edges. */
(function(host){
'use strict';
const S=64, palette=words=>words.split(' ').map(v=>'#'+v);
const ink='#100F18',shadow='#211b28',
  cloth=palette('17151e 231e27 302832 403139 543e3b 725243 906347 c28a56 f4b96c'),
  cream=palette('4b3336 795340 9c6d50 be8b5a dba66c e9be86 f4d3a0 ffe6b4 fff3d3'),
  amber=palette('532632 732c1d 984322 b66421 d6852d f1a735 ffc95b ffe192 fff2b7'),
  fabric=[
   '181823 1f1f2c 2b2b3a 38384a 484b5d 5e6578 85899a b39d83 ecc27c',
   '271320 421d20 632521 893221 aa4523 c95b26 e68132 f5a549 ffd590',
   '211821 34212a 452b29 5c382c 704732 925631 b9723c d8974b f9c078',
   '1b1821 27242a 393539 494539 5e5c46 767455 98916a b6a478 eacf95',
   '1c1622 291b2a 3e2631 54303a 6e403d 874e40 a56849 c98c56 f3b574'
  ].map(palette);
// Independent dye ramps keep the weave of each original outfit distinct from
// the corresponding dye. The brightest step retains the amber terrace light.
const dyed=[
 '111826 152235 23344c 2f4662 425d7d 597496 7790ae aab0ba e7c493',
 '24141f 401c24 612527 85332a a9462b c55731 df7544 f49b5b ffc984',
 '241921 3c2723 573727 78502e 9a6836 b77f44 d49c55 eaba76 ffdaa0',
 '15191f 1d2525 29392f 394d3e 4b624b 687f5e 8e9b71 b9b582 e3d299',
 '1c1425 301c32 472640 633656 81486b 995b7f b37789 d4938f f3bf90'
].map(palette);
const builds=[
 // Height, shoulder half-width, waist, hip, stance, limb radius, stride, lean.
 [55,6,5,6,3,2,9,0],
 [47,6,5,6,3,2,8,2],
 [49,10,10,11,6,3,7,0],
 [50,7,7,9,4,2,7,0],
 [56,10,7,8,4,3,10,0]
];
const facePaint={w:'#fff4d0',h:'#ffe2ae',p:'#f3ca96',c:'#e3ae7e',t:'#c48c65',d:'#915d44',
 b:'#5c3833',r:'#bd673a',u:'#efa02d',a:'#ffce64',z:'#ffebaa',s:'#301c27'};
/* One-pixel-wide vertical join. The alert side of a mask can move without
   changing the contour of its other half. */
const masks=[
 ['   whww','  whhhp|h',' hhhppp|pc',' hppppp|pc','hppppcp|ct','hpppccc|ct','hpppccc|t','cppcccc|t',' cccct|t',' ccttt|d','  ttt|d','   td|','    d'],
 ['       whh','   whh|hhph',' whhhh|pppc','hhpppp|pcrc','hppppp|pcrt','hpppcc|crt',' cpccc|tt',' ccttt|','  tttd'],
 ['  whhhhh|hh',' whhpppp|hpp','hppppppp|ppc','hppppppc|ppct','cpppcccc|ccct','cpcccccc|ccra','ccccccct|dauu',' ctccctt|uuur','  tttttd|rrr','     dd'],
 ['   whhh|h','  whhpp|hh',' hhhppp|hpp',' hppppp|ppct','hppppcp|pcct','hpppccc|ccct','cppcccc|cctt',' cccccc|ctd',' ccttt   td','  ttd    d','   d'],
 ['   whhhhhh|hh',' whhhhhhpp|hpp','hhpppppppp|pp',' chppppppc|pc','  chpppccc|ct','   cppcccc|ct','    cccccc|t','     ccctt|t','      tctt|t','       ttt|','        tt|','         d|']
];
const round=Math.round,abs=Math.abs,max=Math.max,min=Math.min;
const gaitX=[1,.52,0,-.55,-1,-.67,-.05,.66],gaitY=[0,0,0,0,1,4,5,2],sway=[0,1,2,1,0,-1,-2,-1];
function drawAkhuSprite(ctx,s,motion='idle',frame=0){
 const f=(Math.floor(frame)%8+8)%8,walk=motion==='walk';
 const {body=0,outfit=0,mask=0,tool=5,dye=0,mood=0}=s;
 const [H,sw,ww,hw,stance,lr,stride,lean]=builds[body];
 const A=dye?dyed[dye-1]:fabric[outfit],B=cloth,K=cream,F=amber;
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
 const x=tool===5?31:tool===0||tool===2||tool===3?27:26, y=60-H+bob;
 const hx=x+lean+(walk?1:0), hy=y+1;
 const sy=y+15, waist=60-round(H*.49)+bob, hip=60-round(H*.37)+bob;
 const sh=x+round(lean*.65), chest=sh+round(sw*.45);
 const l=x-hw,r=x+hw,top=sh-sw,left=sh-sw-1,right=sh+sw;
 const bottom=hip+(outfit===1?2:outfit===2?5:12);
 const hem=l+trail-(outfit===0?4:outfit===1?0:2);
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
 const tx=x+max(sw,7)+(tool===1?10:7),ty=carry;
 const swing=walk?round(-gaitX[f]*6):0;
 let near=[left+swing-1,sy+16-round(abs(swing)/3)],far=[right+1-swing,sy+15-round(abs(swing)/3)];
 if(tool===0){near=[tx-5,ty-3];far=[tx+2,ty+3]}
 if(tool===1){near=[left-2+round(swing*.7),sy+15-round(abs(swing)/3)];far=[tx+3,ty-5]}
 if(tool===2){near=[tx-6,ty+1];far=[tx+7,ty+1]}
 if(tool===3){near=[tx-7,ty-1];far=[tx+6,ty-1]}
 if(tool===4)far=[tx-1,ty+1];
 function arm(front){
  const [a,b]=front?near:far;
  const shoulder=front?left+1:right-1,reach=front?near[0]>x+1:tool!==5;
  const e=reach?round((shoulder+a)*.5)-(front?2:0):round((shoulder+a)*.5)-1;
  const j=reach?max(sy+6,min(sy+12,b+3)):sy+8;
  const u=lr+1,v=lr;
  const P=outfit===3?K:outfit===2||outfit===4?A:B;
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
 if(outfit===0||outfit===4){
  poly(A[0],l,waist,r,waist,r+1,bottom+1,x,bottom-1,hem,bottom+3);
  poly(outfit===4?fabric[1][3]:K[3],hem+1,bottom-1,l+3,hip-5,l+2,bottom+1);
 }
 leg(false);leg(true);
 // Inner fabric. A visible narrow inner fold separates the two front panels.
 poly(A[0],left,sy,sh,sy-3,right,sy,r+1,hip+1,x+1,hip-1,l-1,hip+2);
 poly(A[2],left,sy,sh+3,sy-1,x+3,waist,l,hip);
 const seam=x+round(hw*.44);
 const folds=(Y,X)=>{line(X-3,waist,X-4,Y-2,A[1]);line(X-5,waist+1,X-6,Y-3,A[3])};
 switch(outfit){
 case 0:{
  const tail=bottom+2;
  poly(A[1],left,sy,x+3,sy+1,seam,bottom-3,hem,tail-2,hem-1,tail-5,l-1,hip-1);
  poly(A[2],left,sy,x+2,sy+1,l+1,bottom-2,hem,tail-4);
  poly(A[3],left,sy,x-4,sy+5,hem+2,tail-6,hem,tail-5);
  line(left,sy+3,hem,tail-5,A[6]);line(l-1,hip+1,hem,tail-5,A[7]);line(hem+1,tail-6,hem+1,tail-3,A[6]);
  poly(A[0],hem,tail-5,hem+5,tail-8,hem+2,tail);
  poly(K[3],hem+1,tail-4,hem+4,tail-6,hem+2,tail-1);
  path(K[5],hem,tail-5,hem+2,tail-6,seam-1,bottom-6);
  folds(bottom-4,seam);
  poly(A[4],chest,sy,right,sy+3,r+1,hip+5,seam,hip+9);
  poly(A[5],chest,sy+1,right-2,sy+4,r-2,hip+6,seam+1,hip+7);
  path(K[4],r+1,hip+5,seam,hip+9,chest,sy+2);
  line(chest-1,sy+3,seam-1,bottom-6,A[1]);
  rect(seam-1,hip,3,2,K[3]);line(seam-1,hip,seam+1,hip,K[6]);break
 }
 case 1:{
  poly(A[1],left,sy,x+1,sy-1,right,sy,r+1,hip+1,seam-1,hip-1,l-1,hip+3,l+1,waist);
  poly(A[3],left,sy+1,chest+1,sy-1,seam-1,hip-1,l-2+trail,hip+2,l,hip-4);
  poly(A[4],left,sy+1,chest+1,sy-1,seam-1,hip-3,l-1+trail,hip,l,hip-5);
  for(let i=0;i<3;i++){
   const j=hip-7+i*3;
   line(l+1,j+1,seam-1,waist-5+i*4,A[2]);
   line(l,j,seam-1,waist-6+i*4,A[6]);
  }
  poly(A[4],chest+2,sy,right,sy+1,r+1,hip,seam+1,hip-2);
  line(l-2+trail,hip+1,seam-1,hip-1,A[6]);
  line(seam,sy+3,seam,hip-2,A[1]);rect(seam,waist+1,2,1,K[5]);break
 }
 case 2:{
  poly(A[2],top,sy,sh,sy-3,right,sy,r+1,bottom,x,bottom-2,l-1,bottom,l,waist);
  poly(A[3],top,sy,x,sy-3,seam-1,waist,l,hip+1);
  poly(A[3],l,hip-1,seam-3,waist-1,seam-3,bottom-1,l,bottom);
  path(A[5],l-1,bottom,seam-3,bottom-1,seam-3,waist-2);
  line(l,hip-1,seam-1,waist-3,A[1]);line(l,hip-2,seam-1,waist-4,A[4]);
  rect(seam-2,hip-5,r-seam+2,8,ink);rect(seam-1,hip-4,r-seam,6,F[3]);
  line(seam-1,hip+1,r-2,hip+1,F[5]);
  poly(A[4],chest-2,sy-2,right-1,sy,r+1,hip-4,seam-2,hip-3);
  poly(A[3],right-1,sy,r+1,hip-4,r-2,hip-4);
  path(A[6],chest-2,sy,seam-2,hip-3,r+1,hip-4);
  line(seam-3,sy+4,seam-3,hip-3,A[0]);line(l,hip-1,l,bottom-1,A[5]);line(l+1,hip,l+1,bottom-2,A[4]);break
 }
 case 3:{
  const q=bottom+1;
  poly(A[2],left,sy,x,sy-3,right,sy,r-1,waist,r+2,hip+4,r,q-2,x-1,q,l,q-1,l-2,hip+3,l+2,waist);
  for(let i=l+2;i<r;i+=3)line(i,hip,i-1,q-1,A[1]);
  poly(A[4],left,sy,chest,sy-1,seam-1,q-6,l,q-1,l-3+trail,hip+3,l+1,waist);
  poly(A[5],l-3+trail,hip+3,seam-1,waist-3,x-1,q-8,l+1,q-3);
  poly(A[2],l+2,waist,l-2,hip+3,x-3,hip+1,seam-1,waist-3,l+2,waist-4);
  path(A[7],l-3+trail,hip+3,l,hip+4,x-2,hip,chest,waist-2);
  line(l-3+trail,hip+4,l+1,q-3,A[6]);line(l-2+trail,hip+4,l-1,q-6,A[7]);
  poly(K[3],chest-2,sy-3,right,sy,r-1,waist,r+2,hip+4,r-1,hip+10,seam-3,q+1);
  poly(K[5],chest-2,sy-3,chest+1,sy,r-1,hip+9,seam-3,q+1);
  path(K[7],chest-2,sy-2,seam-3,q+1,r-1,hip+10);
  line(chest-3,sy+2,seam-4,q+1,A[1]);line(chest-1,waist,seam,q-2,K[4]);line(chest+1,waist+1,seam+3,hip+6,K[6]);rect(seam-4,hip+4,3,2,K[2]);
  line(seam-4,hip+4,seam-2,hip+4,K[7]);break
 }
 case 4:{
  const q=bottom;
  poly(A[1],left,sy,chest,sy-2,right,sy,r+1,q-6,seam+1,q-7,seam,q-2,l-1,q);
  poly(A[2],left,sy,chest,sy-2,seam-2,q-3,l,q-1,x-ww,waist);
  poly(A[3],left,sy,chest,sy+2,seam-1,hip+1,hem,q-5,x-ww,waist);
  poly(A[2],x-2,sy+2,seam-2,hip,hem+3,q-7);
  poly(fabric[1][3],hem+2,q-6,l+2,hip+4,l+2,q-2,hem+2,q);
  line(hem,q-5,seam-1,hip+1,A[5]);line(l+1,hip+5,l+1,q-3,fabric[1][5]);
  poly(A[3],chest+1,sy,right,sy,r+1,hip+5,seam+1,hip+1);
  line(seam-1,sy+3,seam-1,q-3,A[5]);line(seam,sy+2,seam,q-6,ink);
  line(seam-4,hip+3,seam-4,q-3,A[3]);break
 }
 }
 // Flexible outer shoulders, collar, and ceramic clasp.
 const z=outfit===1?2:outfit===4?3:1;
 poly(A[1],left-z,sy+4,top,sy-2,hx,sy-5,right,sy-2,right+1,sy+4,chest,sy+3,top+2,sy+7);
 poly(A[4],left-z,sy+3,top-1,sy-2,hx,sy-5,chest,sy+1,top+2,sy+5);
 poly(A[5],top-1,sy-2,hx,sy-5,chest-1,sy,top+1,sy+1);
 line(top-1,sy-2,hx-2,sy-5,A[7]);
 path(A[6],left-z,sy+3,top-1,sy-2,top+2,sy-3);
 if(outfit===1||outfit===0){
  poly(A[4],top-1,sy-4,hx-1,sy-6,hx+4,sy-4,chest,sy+1);
  path(A[6],top-1,sy-3,hx,sy-6,hx+4,sy-4);
  line(top-1,sy-2,chest,sy+1,A[2]);
 }
 if(outfit===2||outfit===4){
  poly(A[3],top+2,sy-6,hx-1,sy-3,hx+4,sy-6,right-2,sy-4,chest+1,sy+1,top+2,sy-3);
  line(top+2,sy-6,hx-1,sy-3,A[6]);line(top+2,sy-6,top+2,sy-3,A[7]);
 }
 rect(chest-2,sy,4,4,A[1]);rect(chest-1,sy+1,3,1,K[6]);rect(chest-1,sy+3,3,1,K[4]);pix(chest-1,sy+1,K[8]);
 // Rear cowl with reflected light.
 const headX=hx+(walk&&f===2?1:0),headY=hy+(mask===0||mask===4?0:1);
 poly(ink,headX-6,headY+3,headX-3,headY,headX+1,headY,headX+5,headY+2,headX+5,headY+9,headX+2,sy-1,headX-5,sy-4);
 poly(B[2],headX-6,headY+4,headX-3,headY,headX+2,headY,headX-1,headY+5,headX,sy-3,headX-4,sy-5);
 path(B[4],headX-5,headY+4,headX-2,headY+1,headX+1,headY);
 path(B[6],headX-6,headY+6,headX-6,headY+4,headX-4,headY+1,headX-2,headY);
 line(headX-4,headY+1,headX-2,headY,B[8]);
 line(headX-4,headY+4,headX-3,headY+8,B[3]);
 if(outfit===0||outfit===1){
  line(top,sy-3,chest-3,sy-1,outfit===0?K[4]:A[5]);line(top,sy-4,chest-3,sy-2,A[2]);
 }
 // The halves overlap differently on the five masks. Their join, never an eye,
 // is dark at rest and bright when the wearer opens it to sense a disturbance.
 const maskX=headX+[0,-1,-2,-1,-2][mask],maskY=headY+(mask===1?1:0);
 const moved=mood===1?1:0;
 const parts=[];
 masks[mask].forEach((row,j)=>{
  let rightHalf=false;
  for(let i=0;i<row.length;i++){
   let c=row[i];if(c===' ')continue;
   let dx=maskX+i,dy=maskY+j;
   if(c==='|'){
    rightHalf=true;
    const seam=mood===2?'#492e32':mood===1?(j<3?'#ffc14b':'#fff4be'):mask===4?'#ffd367':'#20151c';
    parts.push([dx,dy,seam]);if(moved&&j>2&&j<7)parts.push([dx-1,dy,F[5]]);continue
   }
   if(rightHalf){
    if(mask===1)dy-=moved*2;
    if(mask===3&&j>5)dx+=moved;
    if(mask===0&&j<5)dx+=moved;
    if(mood===2)dx--;
   }
   parts.push([dx,dy,facePaint[c]])
  }
 });
 for(const [a,b] of parts){pix(a-1,b,ink);pix(a+1,b,ink);pix(a,b-1,ink);pix(a,b+1,ink)}
 for(const [a,b,col] of parts)pix(a,b,col);
 if(mask===3&&moved)rect(maskX+6,maskY+8,3,1,F[6]);
 if(mask===1&&moved)pix(maskX+7,maskY+4,F[7]);
 // Each item is drawn in the same tiny palette as its owner.
 function implement(){
  const X=tx,Y=ty;
  if(tool===0){
   for(let j=0;j<3;j++){
    const a=X-4+3*j,b=Y-10+j;
    poly(ink,a-1,b+3,a+5,b-2,a+5,b+8,a-1,b+12);
    poly(F[2],a,b+3,a+4,b-1,a+4,b+7,a,b+11);
    poly(F[4],a,b+3,a+4,b-1,a+3,b+5,a,b+8);
    path(F[7],a,b+10,a,b+3,a+4,b-1);
    line(a+1,b+7,a+4,b+4,F[5]);
    pix(a+3,b+4,F[8]);pix(a+2,b+6,F[7]);line(a+4,b-1,a+4,b+6,F[5]);
   }
   rect(X-5,Y+2,13,3,ink);rect(X-4,Y+2,11,2,B[4]);
   line(X-4,Y+2,X+6,Y+2,F[6]);rect(X,Y+2,2,2,B[2]);pix(X,Y+2,B[7]);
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
  }
 }
 implement();arm(true);hand(near,true);
 // Rim the nearer sleeve with a folded shoulder. The garment can go over any arm.
 if(outfit!==3){
  const outer=left-z;
  poly(A[1],outer,sy+4,left,sy-1,top+4,sy-3,chest-2,sy+1,top+3,sy+5,left+1,sy+4);
  poly(A[4],outer,sy+3,left,sy-2,top+4,sy-3,chest-2,sy+1,top+3,sy+4,left,sy+3);
  poly(A[5],left,sy-2,top+4,sy-3,sh-1,sy,top+1,sy+1);
  path(A[7],outer,sy+3,left,sy-2,top+3,sy-3);
  path(A[6],left,sy-1,top+2,sy-2,top+4,sy-2);pix(left+1,sy-2,A[8]);
  path(A[6],outer,sy+3,left+1,sy+3,top+3,sy+4);
  if(outfit===4){
    path(A[5],left+1,sy,top+2,sy,top+5,sy+3);line(top+2,sy+5,chest-1,sy+1,A[4]);line(l+1,waist+4,l+1,hip,A[5]);
  }
  if(outfit===1){
   path(A[3],top+2,sy+5,chest-2,sy+1,sh-1,sy-1);
   path(A[6],top,sy+3,top+2,sy+3,sh-2,sy);pix(outer,sy+3,A[8])
  }
 }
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
