function art(c,scene,world,style,time,cam,preview=null){
 const {blocks,pal}=scene;
 const {R,P,L,D,light,tint,part,beam,scar,post,flag,rail}=workshop(c,world,style,time,cam.z);
 const [i,u,d,m,a,b,h,g,z,l,red,glow]=stone[pal];
 const big=style===0,fine=style===1,ink=style===2;
 const left=Math.floor((0-cam.x)/cam.z),right=Math.ceil((640-cam.x)/cam.z),low=(360-cam.y)/cam.z;
 c.save();c.translate(cam.x,cam.y);c.scale(cam.z,cam.z);tint(pal);
 function smoke(x,y,n){
  c.save();
  for(let q=0;q<15;q++){
   const k=((q/15+time*.225+n)%1+1)%1;
   let cx=x+Math.pow(k,1.8)*33+Math.sin(k*13+2*time+n)*3*k,cy=y-1-51*k;
   let r=(3+k*7)*(.73+.24*Math.cos(k*11+time*2));
   c.globalAlpha=.46*(1-k);
   P(world===2?'#46202a':world===1?'#eec986':'#55404a',cx-r,cy,cx-r*.55,cy-r,cx+r*.5,cy-r,cx+r,cy-r*.33,cx+r*.42,cy+r*.8,cx-r*.8,cy+r);
  }
  c.restore()
 }
 // Contact surface and the deep foundations visible below it.
 if(world===0){
   const spans=[[-42,42]];
   for(let q of blocks)if(q.y===0&&q.k!=='lift'){let [x,,w]=loc(q);spans.push([x-320,x-320+w])}
   for(let [x0,x1] of spans){
    let x=x0+320,w=x1-x0;
    R(i,x,base,w,Math.max(124,low-base));
    for(let n=0;n<w;n+=10){
     let ww=Math.min(w-n,10),r=rand(n+x);
     R(r>.6?u:d,x+n,base+2,ww-1,75+r*27);R(r>.3?d:m,x+n,base+2,1.5,31+r*29);
     R(i,x+n,base+7,ww,4+r*10);
     if(!big){R(a,x+n,base+20,1,7);scar(x+n,base+30,9,3)}
    }
    beam(x-1,base,w+2,8)
   }
   for(let s of [-1,1]){
    c.save();c.translate(320,base+5);c.scale(s,1);
    P(i,0,2,63,2,88,27,118,36,128,63,160,91,165,Math.max(200,low),0,Math.max(200,low));
    P(d,60,8,66,8,93,42,99,81,73,54);
    for(let j=0;j<7;j++){
     let x=43+j*14,y=j*11+3;
     P(j%2?d:u,x,y,x+11,y-3,x+21,y+12,x+16,y+47,x+7,y+48);
     P(j%2?m:a,x,y,x+11,y-3,x+16,y+5,x+4,y+6);
     L(b,.7,x,y,x+10,y-3);
    }
    c.restore()
   }
 }else if(world===2){
   R('#af5638',left-3,base+1,right-left+6,Math.max(130,low-base+10));
   for(let j=0;j<112;j++){
    let yy=base+2+rand(j+233)*90,x=left+((rand(j)*905-time*24)%(right-left+120)+right-left+120)%(right-left+120)-60;
    R(['#e69055','#7f372c','#ce643b','#f2ac6c'][j%4],x,yy,rand(j+23)*53+3,j%3?1:2.5);
   }
   P('#71312b',80,base+2,169,base-2,469,base-2,503,base+3,458,base+8,137,base+7)
 }else{
    R('#24474c',left-4,base+1,right-left+8,Math.max(130,low-base+10))
 }
 for(let q of blocks)if(q.k==='flue'){
   let [X,Y,W]=loc(q);
   if(!blocks.some(v=>q!==v&&q.y+q.h===v.y&&q.x>=v.x&&q.x<v.x+v.w))smoke(X+W/2,Y,rand(q.x)*5)
 }
 if(!world){
   // The two load-bearing jambs frame a narrow, uninterrupted seam of light.
   R('#ffdb85',308,44,24,229);R('#fff3bf',313,48,14,226);
   for(let sign of [1,-1]){
    c.save();c.translate(320,0);c.scale(sign,1);
    let top=sign<0?35:43;
    P(i,4,top,10,top-5,24,top-5,24,top+7,36,top+7,36,273,6,273);
    R(m,6,top,14,270-top);R(d,17,top+1,4,266-top);
    R(u,23,top+9,12,250-top);R(a,5,top,2,269-top);R(h,5,top,1,264-top);
    P(d,8,top,19,top+2,18,162,9,189);
    P(a,5,top,10,top-5,24,top-5,19,top);
    R(i,19,top+2,3,200);R(m,23,top+9,4,166);R(a,23,top+8,1,163);
    R(d,27,top+9,7,164);R(i,28,top+14,3,110);
    R(m,9,top+12,1,136);
    for(let y=top+26;y<240;y+=24){
     if(!big){L(u,.65,6,y,18,y);R(a,7,y+1,4,.65);scar(10,y+6,7,3);R(g,30,y,2,1.5)}
    }
    P(i,21,166,35,147,35,272,18,272);
    P(u,21,167,29,157,29,234,21,247);
    P(i,12,235,23,217,27,218,30,272,10,272);P(a,12,235,17,229,17,272,11,272);
    R(d,18,230,4,42);
    L(b,1,14,234,27,214,27,184);
    R(g,29,178,1.8,24);
    if(!big){for(let j=1;j<10;j++){L(i,.6,8,214+j*2.7,14,206+j*2.7)}}
    c.restore()
   }
   if(!big){light('#ffb344',320,186,12,10);light('#ffc259',320,261,40,1.25)}
   for(let y=247;y<278;y+=3){
    let w=6+(y-247)*.85;R(b,320-w,y,2*w,3);R(l,320-w,y,w*2,1.25)
   }
 }
 const sorted=blocks.slice().sort((a,b)=>a.y-b.y);
 for(let q of sorted){
   let [X,Y,W,H]=loc(q);
   if(X+W<left-10||X>right+10||Y>low+30||Y+H< -cam.y/cam.z-10)continue;
   let above=['deck','lift'].includes(q.k)&&blocks.some(v=>v.y===q.y+q.h&&q.x<v.x+v.w&&v.x<q.x+q.w);
   part(q,pal,above,true)
   if(q.k==='lift'&&!above){
     tint(q.p<0?pal:q.p);
     beam(X,Y,W,5);
     if(!q.y){post(X+1,Y+4,3,H-4);post(X+W-4,Y+4,3,H-4)}
   }
 }
 tint(pal);
 if(world===0){
  // Broad steps give a true sense of scale at the feet of the city.
  let k=0;
  for(let y=272;y<=Math.max(366,Math.min(low,460));){
   let w=23+(y-272)*1.12,hh=2.3+(y-272)*.038;
   R(i,320-w,y-1,w*2,hh+1.4);
   R(k%3?d:m,320-w+1,y,2*w-2,hh*.68);
   R(k%4?b:a,320-w,y,w*2,1);
   R(h,320-w+rand(k)*w,y,w*.55,.72);
   for(let sign of [1,-1]){
    c.save();c.translate(320,y);c.scale(sign,1);
    let e=hh*2.3;
    P(i,w-1,-e,w+e*1.6,-e,w+e*1.6,hh+4,w-2,hh+2);
    P(m,w-1,-e,w+e*1.6,-e,w+e*2.1,-e+hh*.72,w+2,-e+hh*.72);
    L(b,1,w-1,-e,w+e*1.6,-e);
    R(d,w+1,-e+hh,e*.58,hh*1.3);
    c.restore()
   }
   y+=hh;k++
  }
  light(glow,320,267,30,1);
  for(let j of [-2,-1,0,1,2]){
    let x=320+j*24,y=334+Math.abs(j)*5+(j<0?3:0);
    P('#16151d',x-3,y,x+3,y,x+9*j+5,y+22,x+9*j-6,y+22);
    drawFolk(c,x,y,20+Math.abs(j)*1.4,0,time+j*.34,false,j===0?1:Math.sign(-j),style,j===0?3:(Math.abs(j)+1)%3)
  }
 }else if(world===1){
  // A low tide masks the ends of the piers and reflects the lights.
  R('#264a51',left-2,264,right-left+4,15);
  for(let n=0;n<Math.max(230,235/cam.z);n++){
    let x=left+rand(n+361)*(right-left+44)-22+Math.sin(time*1.4+n*.4)*3,y=264+rand(530+n)*94;
    R(['#46696a','#365962','#6c9391','#223f49','#1b3c44'][n%5],x,y,5+rand(n)*29,n%4?1:2.1)
  }
  for(let q of sorted){
    if(q.y>3)continue;
    let [x,y,w]=loc(q);
    if(q.k==='wheel'&&q.y===0){
     for(let j=0;j<18;j++){
      let sp=(j*.28+time*.92)%1;
      R(j%2?h:'#aec6aa',x+w*.15-sp*14,264-6*Math.sin(sp*3.14)*(rand(j)+.5),j%3?2:1,1.2)
     }
    }
    for(let j=0;j<9;j++){
     let rx=x+w*.34+Math.sin(time*1.9+j+q.x)*5;
     R((j%3||q.k==='pier')?'#172f36':'#b58e62',rx,267+rand(q.x+j)*37,5+rand(j)*w*.36,1.1)
    }
  }
  for(let flip of [1,-1]){
   c.save();c.translate(flip===1?0:640,0);c.scale(flip,1);
   P(i,-4500,316,10,311,31,314,63,329,119,330,197,362,193,685,-4500,685);
   P(d,0,315,38,317,62,329,31,326,0,321);
   for(let n=0;n<38;n++){let x=rand(n)*84;L(n%3?i:m,1.5,x,323+x/6,x-5+Math.cos(time+n),316+x/6-rand(233+n)*38)}
   c.restore()
  }
  for(let j=0;j<3;j++){let x=[114,153,518][j],y=316+j%2*13;R('#102b35',x-15,y,30,1.8);drawFolk(c,x,y,24+j*3,1,time+.32*j,false,j===2?-1:1,style,j)}
 }else{
   for(let q of sorted){
    if(q.k!=='wheel'||q.y)continue;
    let [x,y,w]=loc(q);
    for(let n=0;n<15;n++){
     let r=(time*.9+rand(n))%1;
     R(n%3?'#e88d52':'#ffc688',x+w*.4-48*r,275-16*(r-r*r)*rand(n)*2.1,8*r+2,1.6)
    }
   }
   P('#562836',left-5,318,78,308,148,331,264,346,430,344,570,317,right+8,328,right+8,low+201,left-5,low+201);
   P('#924732',left,315,82,306,191,337,109,325,41,330,left,321);
   P('#241824',left-5,323,81,315,153,344,293,360,451,347,541,324,585,329,619,313,right+2,315,right+2,low+172,left-6,low+178);
   for(let n=0;n<30;n++){let x=rand(n)*133;R('#bc6341',x,316+rand(n+101)*13+x*.095,rand(n+18)*16,1.2)}
   for(let j=0;j<3;j++)drawFolk(c,[88,120,556][j],[318,333,327][j],j===2?27:20,j===2?0:2,time+j,false,j===2?-1:1,style,j===2?3:j)
 }
 if(preview)preview(c,part);
 c.restore()
}
