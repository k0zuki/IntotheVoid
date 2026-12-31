function drawTown(c,S,plan,t,bg,highlight=''){
 const {cells,bridge,ships}=plan,W=832,H=468;
 const p=color(S),{ink:i,deep:u,dark:d,mid:m,face:f,light:l,rim:w,trim:g,shade:h,accent:a,bright:b,glow:e}=p;
 const key=(k,n)=>Math.floor(rng(S.seed,k)*n);
 const round=Math.round;
 const hits=[];
 const R=(col,x,y,ww=1,hh=1)=>{c.fillStyle=col;c.fillRect(round(x),round(y),round(ww),round(hh))};
 const P=(col,...v)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(round(v[j]),round(v[j+1]));c.closePath();c.fill()};
 const line=(col,width,...v)=>{c.beginPath();c.strokeStyle=col;c.lineWidth=width;for(let j=0;j<v.length;j+=2)c.lineTo(round(v[j])+.5,round(v[j+1])+.5);c.stroke()};
 const cord=(x,y,X,Y,sag=8)=>{
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+X)/2,(y+Y)/2+sag*2,X,Y);c.strokeStyle=i;c.lineWidth=1.35;c.stroke()
 };
 const glint=(x,y,r,pow=.5)=>{
  c.save();c.globalAlpha=pow;c.globalCompositeOperation='lighter';
  let q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,e);q.addColorStop(.45,g+'8a');q.addColorStop(1,g+'00');R(q,x-r,y-r,2*r,2*r);c.restore()
 };
 function draw(k,uid,x,y,v,flip=false,sy=1,ang=0,sx=1){
  const id=k+uid,o=S.override[id]||{};
  let band=0;
  if(S.split&&k!==0){
    if(bridge)band=x<130+39*(bridge.a+bridge.g)?0:1+key('trade',2);
    else if(ships.length)band=x<130+78*ships[1][0]-39?0:x>130+78*ships[1][1]+39?2:1;
    else band=x<290?0:x<545?1:2;
  }
  const family=o.family??((S.sets[k]+band)%3);
  let mat=p;
  if(band&&!S.frozen){
    const shift=palettes[(S.accent+band*2+3)%6];
    mat={...p,shade:shift.shade,accent:shift.accent,bright:shift.bright}
  }
  let inv=k===0?S.invert!==!!o.inv:false;
  if(k===1)flip=flip!==S.mirror;
  if(k===1)flip=flip!==!!o.inv;
  if(k===2)ang=axis[((ang+S.angle+(o.step||0))%5+5)%5];
  const [dx,dy,hw,hh]=k===0?[0,-32*sy,15*sx,30*sy]:k===1?[0,-21,31,22]:k===2?[Math.sin(ang*Math.PI/180)*14,-Math.cos(ang*Math.PI/180)*14,22,18]:[0,17,13,19];
  let box={id,k,family,baseSet:(S.sets[k]+band)%3,angle:ang,x:x+dx-hw,y:y+dy-hh,w:hw*2,h:hh*2};hits.push(box);
  c.save();c.translate(x,y);
  if(k===2)c.rotate(ang*Math.PI/180);
  if(inv){c.translate(0,-64*sy);c.scale(1,-1)}
  c.scale(flip?-sx:sx,sy);actors[family](c,roles[k],mat,t+(v*.34),v);c.restore();
  return family
 }
 function platform(x,y,width,balcony=true){
  P(i,x,y+1,x+width,y+1,x+width-6,y+11,x+5,y+11);
  R(u,x+6,y+6,width-12,4);R(i,x,y,width,7);R(m,x+1,y+1,width-2,4);R(f,x+1,y+1,width-2,2);
  R(l,x+2,y+1,width-4);R(d,x+1,y+5,width-2);
  for(let n=5;n<width-1;n+=20){
   R(i,x+n-2,y-1,5,9);R(g,x+n-1,y,3,7);R(w,x+n,y+1);R(d,x+n,y+5);
   if(balcony){R(i,x+n,y-6,1,6);R(g,x+n,y-6,1,1)}
  }
  if(balcony)R(i,x+4,y-5,width-8,1);
 }
 function lantern(x,y){
  R(i,x-3,y-3,6,8);R(g,x-2,y-2,4,6);R(e,x-1,y,2,3);
  glint(x,y+1,8,.35)
 }
 function sail(x,y,width,hh=17){
  for(let j of [0,width]){R(i,x+j,y-hh,2,hh);R(g,x+j,y-hh,1,hh)}
  for(let j=0;j<width;j++){
    const dip=round(4*Math.sin(j/width*Math.PI)),u=y-hh+dip;
    R(i,x+j,u-2,1,7);R(j%8<4?a:h,x+j,u-1,1,5);R(j%8<4?b:g,x+j,u,1,1)
  }
  for(let j=4;j<width;j+=9){R(i,x+j-1,y-6,9,6);R(g,x+j,y-5,7,5);R(u,x+j+4,y-4,2,3);R(l,x+j,y-5,4,1)}
 }
 function hull(x,X,y){
  let ww=X-x;
  for(let j=0;j<ww;j++){
    let bend=Math.pow(Math.abs(2*j/ww-1),5),rise=Math.floor(24*bend);
    R(i,x+j,y-12-rise,1,12+Math.floor(bend*9));
    R(d,x+j,y-10-rise,1,7+Math.floor(bend*9));
    R(f,x+j,y-9-rise,1,Math.floor(bend*7)+3);R(l,x+j,y-10-rise,1,1);
    if(j%18<=1)R(g,x+j,y-10-rise,1,9+Math.floor(bend*9))
  }
  for(let s of [1,-1]){
   c.save();c.translate(s===1?x:X,y-36);c.scale(s,1);
   P(i,0,9,-3,-9,4,-3,15,12);P(f,1,1,-1,-5,4,0,7,6);c.restore()
  }
 }
 c.save();
 c.imageSmoothingEnabled=false;
 const sw=bg.width/2,sh=bg.height/2;
 c.drawImage(bg,(S.world%2)*sw+2,(S.world>>1)*sh+2,sw-4,sh-4,0,0,W,H);
 // Distant craft follow the current on the horizon.
 for(let j=0;j<5;j++){
   let x=(key('sail'+j,820)+t*(.9+j*.21))%890-25,y=335+key('height'+j,20);
   c.save();c.globalAlpha=.72;P(u,x-13,y-4,x+11,y-4,x+8,y,x-9,y);R(d,x,y-18,1,15);P(j%2?a:f,x+1,y-17,x+8,y-6,x+1,y-6);R(l,x-7,y+2,19);c.restore()
 }
 // Depth comes from the repeating joints, and the braces behind occupied rooms.
 for(let q of cells){
  let {x,y,j,row,ship,id}=q;
  let variant=key('v'+id,4);
  if(row===1){
    if(ship<0)draw(0,id,x,y+70,variant,false,1);
    else{
      draw(0,id,x,370,variant,false,(370-y-6)/64,0,.96);
    }
    if(q.edgeR||ship>=0)continue;
    cord(x+9,y+8,x+68,y+8,15);
    if(key('hung'+j,3)!==0)draw(3,id,x+39,y+8,variant);
    continue
  }
  for(let s of [-1,1]){
   let xx=x+s*33;
   R(i,xx-3,y+4,6,70);R(d,xx-2,y+7,4,65);R(m,xx-2,y+8,2,62);R(g,xx-1,y+14,2,6);
   P(i,xx-2,y+7,xx+3,y+7,xx-s*11,y+7,xx,y+22)
  }
  let below=cells.find(z=>z.j===j&&z.row===row-1);
  if(!below.home&&!below.booth){
   draw(0,id,x,y+70,variant,false,1)
  }else{
    if(key('facade'+id,3)!==0){
      P(u,x-34,y+8,x+34,y+8,x+34,y+66,x+23,y+66,x+23,y+31,x+13,y+20,x-17,y+20,x-26,y+34,x-26,y+65,x-34,y+65);
      for(let j=0;j<4;j++)for(let sign of [-1,1]){R(d,x+sign*29-2,y+20+j*10,5,8);R(j%2?g:f,x+sign*29-1,y+22+j*10,2,4)}
    }else{
      cord(x-32,y+6,x+32,y+6,10);
      for(let k=0;k<8;k++){let xx=x-30+k*8,yy=y+8+Math.sin(k/7*3.14)*8;P(k%2?a:g,xx,yy,xx+5,yy,xx+2,yy+5)}
    }
    R(u,x-28,y+5,56,6);R(i,x-28,y+11,56,3);
    for(let n=0;n<6;n++){R(g,x-25+n*9,y+7,4,3);R(e,x-25+n*9,y+7,2,2)}
  }
 }
 if(ships.length){
   ships.forEach(([lo,hi],n)=>{
    let dx=n===0?-16:n===2?16:0;let x=130+lo*78-34+dx,X=130+hi*78+34+dx;
    hull(x,X,381);
    if(hi>lo){for(let j=lo;j<hi;j++){
     let xx=130+j*78+dx;
     platform(xx-12,364,103,false);
     if((j+lo)%2===0)sail(xx+13,364,49,26);else draw(3,'ship'+j,xx+39,318+(n===0?9:n===2?16:0),j%4)
    }}
   })
 }
 if(bridge){
   let {a:L,g:G,h:height}=bridge,Y=381-height*70,x=130+L*78+37,X=130+G*78-37,span=X-x;
   for(let j=0;j<2;j++) {
    let extra=11*j;cord(x,Y-34+extra,X,Y-34+extra,25);
    for(let n=9;n<span;n+=14){let q=n/span;R(i,x+n,Y-34+100*q*(1-q),1,34-100*q*(1-q))}
   }
   for(let j of [x,X]){R(i,j-2,Y-39,5,43);R(f,j-1,Y-39,2,43);R(g,j-4,Y-39,9,3);R(b,j-2,Y-41,5,2)}
   cord(x,Y+7,X,Y+7,22);
   platform(x-3,Y,span+6);
   for(let j=0;j<3;j++){
    let v=t*.33+j*1.65;
    drawFolk(c,x+span*(.5+.43*Math.cos(v)),Y,9,0,t+j,true,-Math.sign(Math.sin(v)),1,j)
   }
   for(let sign of [1,-1]){
     draw(3,'tie'+sign,(x+X)*.5+sign*span*.3,Y+6,sign+1);
   }
   let cx=(x+X)/2,cy=Y+(height===3?99:68)+(height===3?49:20)*Math.sin(t*.59);
   R(i,cx-13,Y+7,1,cy-Y-7);R(i,cx+13,Y+7,1,cy-Y-7);
   R(i,cx-16,cy,32,14);R(f,cx-15,cy+1,30,11);R(d,cx-15,cy+6,30,3);
   for(let j=-13;j<14;j+=6){R(u,cx+j,cy+1,2,11);R(l,cx+j+1,cy+1,1,9)}
   lantern(cx,cy+3);
   let X0=cx-5+Math.sin(t*.7)*3;hull(X0-37,X0+45,381);
   sail(X0-22,370,43,17);drawFolk(c,X0+23,369,13,0,t,false,1,1,1);
   for(let j of [1,-1]){let xx=j===1?x:X;cord(xx,Y-32,xx+12*j,Y+24,2);lantern(xx+12*j,Y+25)}
   
 }
 for(let q of cells){
   let {id,x,y,j,row,home,top,cap,ship}=q,variant=key('home'+id,4);
   let L=q.edgeL,Rt=q.edgeR;
   if(!top&&key('drops'+id,3)===0&&L&&x>108){
    R(i,x-49,y-46,14,2);line(i,2,x-34,y-35,x-44,y-46);draw(3,'extra'+id,x-48,y-44,variant)
   }
   if(ship>=0){L=ships[ship][0]===j||L;Rt=ships[ship][1]===j||Rt}
   const bw=78+(L?4:0)+(Rt?4:0);
   platform(x-39-(L?4:0),y,bw,false);
   if(home){
     let fam=draw(1,id,x,y,variant,key('flip'+id,2)===1);
     if(fam===2&&top){
       for(let n=0;n<10;n++){
        let dx=(t*.34+(n/10)+j*.17)%1,xx=x+22+dx*22+3*Math.sin(dx*12+t),yy=y-37-dx*42;
        c.save();c.globalAlpha=.32*(1-dx);R(u,xx-4*dx,yy,5+dx*9,4+dx*7);c.restore()
       }
     }
     glint(x,y-13,20,.32)
   }else if(top||q.booth){
     sail(x-27,y,54,top?23:33);
     if(!top){
      for(let n=0;n<3;n++)lantern(x-15+n*15,y-19);
      drawFolk(c,x-21+Math.sin(t)*6,y,12,0,t,false,1,1,0)
     }
   }
   if(cap){
     let yy=y-(home?50:29);
     R(i,x-3,yy,6,10);R(g,x-1,yy+1,2,8);
     draw(2,id,x,yy,variant,false,1,key('angle'+id,3)+1);
     R(i,x-2,yy-2,4,4);R(g,x-1,yy-1,2,2)
   }
   if(L||Rt){
     for(let s of [-1,1]){
       if(s<0?!L:!Rt)continue;
       if(bridge&&q.row===bridge.h&&((j===bridge.a&&s===1)||(j===bridge.g&&s===-1)))continue;
       if((top&&q.row>1)||(!q.home&&top)){
         let xx=x+s*40;
         R(i,xx-1,y-14,2,15);R(g,xx,y-14,1,14);lantern(xx,y-14);
         if(!cells.some(k=>k.j===j+s&&k.row===row-1))draw(3,'edge'+id+'_'+s,xx,y+6,variant)
       }
     }
   }
   if(home){
     let sign=variant%2?1:-1;R(i,x+sign*29-5,y-5,11,1);
     for(let n of [-4,0,4])R(i,x+sign*29+n,y-5,1,5);
     if(key(id+'man',4))drawFolk(c,x+sign*28+Math.sin(j+t*.71)*3,y,9+variant%2,0,t+j,false,sign,1,variant%3)
   }
 }
 // Reflection strips only sample the current scene above the waterline.
 let source=c.canvas;
 c.save();
 for(let n=1;n<80;n++){
  let off=round((1+n/10)*Math.sin(n*2+t*1.25)+Math.cos(n*.5-t)*4);
  c.globalAlpha=(1-n/80)*(.15+.3*rng(58,n));
  c.drawImage(source,0,381-n,W,1,off,381+n,W,1)
 }
 c.restore();
 for(let j=0;j<116;j++){
   let x=key('foam'+j,830)+Math.sin(t+j)*3,y=380+key('surface'+j,77);
   c.save();c.globalAlpha=.14+.26*rng(j,'x');R(j%2?w:u,x,y,6+key(j,21));c.restore()
 }
 for(let q of cells)if(q.row===1){
  for(let n=0;n<7;n++)R(n%2?l:u,q.x-19+key(q.id+n,28)+Math.sin(t+n)*2,381+n%3*2,3+key(n+'s',15));
 }
 // Shoreline and the pair of visiting Vey.
 function shore(sign){
  const [i,d,m,l,f,a,b,h]=[
   ['#1a1d2c','#3c3041','#715050','#e0a37a','#aa7262','#e9482d','#ff9460','#91242d'],
   ['#181635','#302551','#524078','#b598d2','#8967a4','#7482d7','#9df1e8','#343462'],
   ['#211724','#43212c','#7f3834','#f19356','#be5630','#ed8637','#ffcf69','#a2472b'],
   ['#112129','#163637','#295041','#a3ac64','#57724f','#6c9f39','#bacc68','#31533d']
  ][S.world];
  c.save();c.translate(sign>0?0:832,0);c.scale(sign,1);
  if(sign<0)c.translate(-55,33);
  P(i,0,371,26,374,53,383,101,382,115,399,130,401,144,419,180,422,204,443,238,449,263,468,0,468);
  P(d,0,380,32,380,56,386,102,384,110,400,91,399,72,418,34,410,0,424);
  P(m,0,375,18,376,49,382,103,382,93,391,40,393,35,388,0,394);P(l,0,374,24,374,59,382,103,382,90,386,59,385,29,381);
  for(let j=0;j<14;j++){
    let x=j*14,y=392+round(j*3.65)+key(j,12);
    P(d,x,y,x+12,y-3,x+25,y+6,x+19,y+18,x+2,y+20);
    P(m,x,y,x+10,y-4,x+17,y+2,x+7,y+7);
    R(f,x+3,y,8)
  }
  for(let j=0;j<9;j++){
    let x=round(rng(12,j)*33),y=375+key(j,5),V=key(j,18)-11;
    line(h,4,x,y,x+V*.62,y-10,x+V,y-12-key(j,17));line(a,2,x,y,x+V*.62,y-10,x+V,y-12-key(j,17));R(b,x+V,y-14-key(j,17),2,3);line(a,2,x+V*.62,y-10,x+V*.6+3,y-13,x+V*.45+3,y-16);R(b,x+V*.45+3,y-17,2,2)
  }
  c.restore()
 }
 shore(1);shore(-1);
 drawFolk(c,51,383,29,0,t,false,1,1,1);
 drawFolk(c,77,383,32,0,t+.65,false,-1,1,3);
 let hit=hits.find(z=>z.id===highlight);
 if(hit){
  c.strokeStyle='#15141b';c.lineWidth=3;c.strokeRect(hit.x,hit.y,hit.w,hit.h);
  c.strokeStyle='#ffdc8c';c.lineWidth=1.4;c.strokeRect(hit.x,hit.y,hit.w,hit.h)
 }
 c.restore();
 return hits
}
