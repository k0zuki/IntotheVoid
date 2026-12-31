const W=640,H=360,TAU=2*Math.PI;
function animal(c,s,t,walk){
 const p=themes[s.p],motion=gait[s.m],n=t*1.6;
 c.save();
 if(s.m===2)c.translate(0,Math.sin(t*2.7)*3);
 creatureGait(c,motion,p,t,walk,false);
 creatureBody(c,body[s.b],p,t,walk);
 creatureGait(c,motion,p,t,walk,true);
 c.save();c.translate(46,-5+Math.sin(n)*1.3);
 if(s.m===1)c.rotate(.10);
 creatureHead(c,head[s.h],p,t,walk);
 c.restore();
 c.save();c.translate(34,s.m===3?8:13);
 if(s.m===3)c.rotate(-.30);else if(s.m===2)c.rotate(.12);
 creatureGrip(c,grip[s.g],p,t,walk);
 c.restore();c.restore()
}
function paint(c){
 const R=(col,x,y,w=1,h=1)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const P=(col,...v)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(Math.round(v[j]),Math.round(v[j+1]));c.closePath();c.fill()};
 const L=(col,n,...v)=>{c.strokeStyle=col;c.lineWidth=n;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(Math.round(v[j])+.5,Math.round(v[j+1])+.5);c.stroke()};
 const D=(col,x,y,r,s=r)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,s,0,0,TAU);c.fill()};
 const shine=(col,x,y,r)=>{c.save();let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'ad');g.addColorStop(1,col+'00');c.globalCompositeOperation='lighter';R(g,x-r,y-r,2*r,2*r);c.restore()}
 return {R,P,L,D,shine}
}
const mt=[
 ['#211825','#47313a','#835948','#c89361','#f7be79','#e75133','#fff1b1'],
 ['#161324','#383042','#72534b','#b17d49','#ffcb71','#f06332','#ffec99'],
 ['#131725','#293141','#526379','#b9bec2','#f7e6cb','#e45536','#fff6ae'],
 ['#0f1422','#243253','#42607b','#adc9dd','#fff3db','#57ebe7','#b2ffff']
];
function station(c,s,t){
 const {R,P,L,D,shine}=paint(c);
 const {age:k,g,h:head,m,b:body}=s;
 let [I,K,M,F,H,A,O]=mt[k],pulse=Math.sin(t*2.4),high=k>=2,off=k===3;
 function spar(x,y,w,h){
  R(I,x,y,w,h);R(M,x+1,y+1,w-2,h-2);R(F,x+2,y+2,w*.45,h-4);R(K,x+w*.7,y+1,w*.25-1,h-2);R(H,x+1,y+1,Math.max(1,w*.65),1);
  if(w>12)for(let q of [3,w-5]){R(I,x+q,y+3,2,2);R(F,x+q,y+3)}
 }
 function ring(x,y,r){
  for(let [a,n] of [[I,r],[F,r-1],[O,r-2],[I,r-4]]){
   c.lineWidth=1.45;c.strokeStyle=a;c.beginPath();c.arc(x,y,n,0,TAU);c.stroke()
  }
 }
 // The mounting follows the species' route. The control itself follows the grip.
 if(m===1){
  for(let x of [-16,21]){
   L(I,3,x,-120,x,28);
   for(let j=-116;j<21;j+=8){R(M,x-1,j,3,6);R(F,x,j,1,3)}
  }
  spar(-20,25,48,9)
 }else if(m===2){
  P(I,-7,103,-7,54,-34,18,-22,19,0,43,23,17,29,20,8,56,9,119,1,160);
  P(M,1,138,-4,52,-24,24,1,48,23,22,4,52);R(F,-3,60,2,48);
  spar(-35,18,66,8)
 }else{
  let floor=m===3?32:53;
  spar(-12,10,24,floor);spar(-19,floor-7,38,10);
  if(high&&m!==3){R(A,-9,24,3,floor-30);R(H,6,25,2,floor-32)}
 }
 if(k===0){
   P(I,-23,18,-27,-2,-20,-16,10,-21,23,-12,29,22,12,30,-19,28);
   P(M,-21,16,-23,-2,-17,-14,8,-18,20,-11,25,19,12,27,-16,26);
   P(F,-21,-1,-17,-14,9,-18,19,-12,11,-7,-13,1);L(H,1,-17,-14,9,-18,19,-12);
   for(let j=0;j<4;j++)L(K,1,5+j*4,5,4+j*4,16)
 }else if(k===1){
   spar(-23,-13,43,39);spar(-29,-18,57,9);spar(-26,18,53,8);
   for(let a of [-20,13])spar(a,-16,7,40);
   D(I,9,3,12);D(F,9,3,10);D(K,9,3,8);
   for(let j=0;j<10;j++){let v=TAU*j/10+Math.sin(t*.83)*.6;L(F,2,9+4*Math.cos(v),3+4*Math.sin(v),9+11*Math.cos(v),3+11*Math.sin(v))}
 }else{
   P(I,-30,18,-24,-12,-15,-21,16,-21,29,-10,28,21,17,27,-23,27);
   P(F,-28,16,-22,-12,-15,-19,14,-19,27,-9,26,19,16,24,-22,24);
   P(K,-27,17,-20,-8,24,-8,24,16,17,21,-21,21);
   R(I,-14,-17,30,7);R(A,-12,-15,12+6*pulse,3);R(O,11,-15,3,3);
   for(let q=0;q<5;q++)R(q<3?A:M,9+q*3,11,2,6)
 }
 // Four different feedback systems: visible, elevated, field and sound.
 c.save();c.translate(12,-18);
 if(head===0){
  if(!k){spar(-5,-33,10,34);P(I,-10,-39,8,-39,11,-18,-9,-18);P(F,-9,-38,7,-38,9,-20,-8,-20);L(A,3,-4,-34,3,-29,-4,-24)}
  else if(high){spar(-2,-18,4,19);spar(-8,-28,17,17);D(I,0,-20,6);D(A,0,-20,4.7);shine(A,0,-20,11)}
  else{L(I,3,0,-36,0,4);let r=pulse*3;P(I,1,-36,25,-31+r,20,-26+r,24,-20+r,1,-22);P(A,1,-35,23,-30+r,17,-26+r,22,-21+r,1,-23);L(O,1,4,-32,7,-28,4,-25)}
 }else if(head===1){
  spar(-2,-46,5,48);spar(-15,-46,30,5);
  for(let v of [-10,10]){if(high){D(I,v,-46,6);D(v*pulse>0?A:F,v,-46,4);D(O,v-1,-47,2)}
   else if(k){P(I,v,-47,v+12,-44+pulse,v+11,-32,v,-35);P(A,v+1,-46,v+11,-43+pulse,v+10,-34,v+1,-36)}
   else {spar(v-4,-54,8,11)}
  }
 }else if(head===2){
  spar(-2,-20,4,22);
  for(let j=-1;j<2;j++){L(K,3,0,-15,j*10,-28-Math.cos(j)*5);D(I,j*10,-28-Math.cos(j)*5,4);D(A,j*10,-28-Math.cos(j)*5,2.4)}
  for(let j=0;j<7;j++){let v=(t*.61+j*.77)%1;R(O,12+v*16,-29-v*13+Math.sin(v*TAU+j)*3,2,2)}
 }else{
  for(let j=0;j<3;j++){let x=-9+j*9,y=-28+j*5;spar(x,y,7,30-j*5);R(I,x+2,y+2,3,5);R(A,x+2,y+6,3,1)}
  for(let j=0;j<3;j++){let r=5+((t*12+j*4)%12);c.strokeStyle=O;c.beginPath();c.arc(-6,-19,r,Math.PI*.78,Math.PI*1.2);c.stroke()}
 }
 c.restore();
 c.save();c.translate(-22,2);
 if(g===0){L(I,5,20,1,-7,1);L(H,2,20,0,-7,0);ring(-15,0,11);R(A,-7,-3,4,8)}
 else if(g===1){
   for(let v of [-1,1]){P(I,17,v*1,-16,v*5,-22,v*13,8,v*9,19,v*5);P(F,14,v*3,-14,v*6,-18,v*11,8,v*7);L(O,1,-15,v*7,8,v*4)}
   D(I,10,0,6);D(A,10,0,4)
 }else if(g===2){
   spar(-19,-8,36,19);
   for(let j=0;j<4;j++){let x=-16+j*8;R(I,x,-10,6,13);R(j===1?A:H,x+1,-9,4,9)}
 }else{
   D(I,-4,5,24,11);D(F,-4,4,22,9);D(K,-4,2,18,7);D(A,-4,1,15,5);D(O,-4,0,10,2)
 }
 if(off){shine(A,-7,0,26);c.globalAlpha=.72;for(let j=0;j<3;j++){c.strokeStyle=A;c.beginPath();c.ellipse(-4,-9-j*7,19-j*3+pulse,6,0,0,TAU);c.stroke()}}
 c.restore()
}
function backdrop(c,img,m,age){
 const sw=img.width/2,sh=img.height/4;
 c.drawImage(img,sw*(m%2)+3,sh*age+3,sw-6,sh-6,0,0,W,H)
}
function scene(c,imgs,s,t,moving,scenery=false){
 const {R,P,L,D,shine}=paint(c);
 const {m,b,h,g,age}=s;
 const p=themes[s.p];
 c.save();c.imageSmoothingEnabled=false;
 backdrop(c,imgs[m>>1],m,age);
 if(scenery){c.restore();return}
 const [I,K,M,F,H,A,O]=mt[age];
 const pace=moving?36*t:0,walk=(j,size)=>Math.round((j*size-(pace%size)));
 const pos=[201,172,174,238][m];
 let floor=[288,92,0,280][m];
 let X=m===2?176:158;
 const point=X+(g===0?153:g===1?150:143),py=pos+(m===3?4:m===2?40:32);
 // Integrate an intimate foreground lane with a full-depth city view.
 if(m===0){
   const sea=['#0f4659','#1a717a','#45acac','#82deda','#ffe6ab'];
   c.save();c.beginPath();c.moveTo(0,262);c.lineTo(298,275);c.lineTo(392,291);c.lineTo(497,343);c.lineTo(517,360);c.lineTo(0,360);c.closePath();c.clip();
   const water=c.createLinearGradient(0,264,0,365);
   water.addColorStop(0,'#a8e9df44');water.addColorStop(.21,'#309faabd');water.addColorStop(.44,'#1d798add');water.addColorStop(1,'#0d3d59');
   R(water,0,261,534,100);
   for(let j=0;j<525;j++){
    let yy=269+(j*27.37)%95,xx=(((j*123.22-pace+Math.sin(j/3+t*2)*4)%544)+544)%544;
    c.globalAlpha=.35+Math.cos(j*2.35+t*1.8)*.21;
    R(sea[j%5],xx,yy,3+j%19,1+(j%4===0));
    if((xx<50||xx>365||Math.abs(xx-310)<18)&&j%2)R(j%3?sea[4]:sea[0],xx,yy,4+j%21,2);
   }
   c.restore();
   for(let n=0;n<10;n++){let x=walk(n,52);R(sea[4],x,283+Math.sin(n)*2+Math.sin(t*2+n),17,1)}
   D('#112b3699',X,floor+5,91,9);
   if(!moving){P(I,point-33,290,point+28,290,point+47,301,point-31,302);P(M,point-30,290,point+25,290,point+36,296,point-27,297)}
 }else if(m===1){
   P('#191322',0,0,382,0,358,37,310,47,302,66,280,72,280,85,0,85);
   for(let j=0;j<11;j++){let x=walk(j,34),y=13+(j%3)*15;if(x>279)continue;
    P(K,x,0,x+30,0,x+31,y+16,x+14,y+28,x,y+18);P(M,x,y,x+8,y+7,x+8,y+22,x,y+17);R(F,x+9,y+8,1,13)
   }
   for(let j=0;j<33;j++){
     let x=walk(j,10),y=8+((j*37)%57);if(x>278)continue;R('#11101c99',x,y,4,50);R('#99818d69',x+4,y+2,1,39);
   }
   for(let j=0;j<9;j++){let x=walk(j,36);if(x>265)continue;
     R(M,x,63,29,22);R(I,x+1,65,27,17);R(K,x+3,66,21,14);L(M,3,x+3,79,x+23,66);L(F,1,x+2,77,x+22,65);R(A,x+16,75,7,2)
   }
   R(I,0,79,329,15);R(M,0,84,329,6);R(F,0,89,329,1);
   for(let j=0;j<18;j++){let x=walk(j,21);if(x>318)continue;R(K,x,79,12,15);R(F,x,83,12,1);R(A,x+2,83,4,3);R(I,x+2,91,14,5)}
   for(let j=0;j<55;j++){let x=(j*173+Math.sin(t+j)*8)%640,y=360-(j*73+t*18)%233;R(j%2?O:A,x,y,1,2)}
 }else if(m===2){
   for(let j=0;j<24;j++){
    let x=640-((j*313+t*(moving?75:13))%672),y=80+j*31%241;
    R('#fffae595',x,y,j%6+3,1)
   }
   if(!moving){P(I,point-2,315,point+7,309,point+24,281,point+87,261,point+94,360,point-5,360);P(M,point+7,314,point+24,283,point+51,273,point+34,309,point+18,317);P(K,point+50,271,point+87,260,point+102,358,point+38,358);L(F,2,point+25,282,point+83,261);
    for(let n=0;n<9;n++){
     let x=point+16+n*9,y=311-Math.min(n*8,44);
     P(K,x,y,x+8,y-5,x+12,y+54,x+3,y+75);L(M,2,x+2,y,x+5,y+46);L(F,1,x+1,y+1,x+8,y-4);
     R(I,x+5,y+8+n*2,2,25);R(A,x+2,y+2,3,3)
    }
    for(let n=0;n<4;n++){let x=point-6+n*4;R(K,x,275,2,70);R(M,x,291,1,30)}
    for(let y of [281,304,319,333]){R(I,point-9,y,20,7);R(M,point-8,y+1,18,4);R(H,point-7,y+1,10,1)}
   }
 }else{
   P('#35233b',0,270,352,270,441,318,640,343,640,360,0,360);
   P('#84536a',0,273,352,273,421,318,610,350,641,360,0,360);
   R('#d89d91',0,274,358,18);
   for(let j=0;j<10;j++){let x=walk(j,44);if(x>353)continue;L('#a26470',2,x,273,x-18,291);L('#f5c69c',1,x+1,275,x-13,291);R('#eab99f',x,284,14,2)}
   for(let j=0;j<45;j++){let x=(j*57)%475,y=294+(j*43)%60;R(j%2?'#a56b76':'#60455f',x,y,6+j%20,1+j%2)}
   for(let j=0;j<14;j++){let x=walk(j,32);if(x>338)continue;
     L('#583048',2,x,297,x+30,297,x+14,325,x+8,345);
     L('#c68178',1,x,299,x+27,299,x+13,324);R('#af6e72',x+9,301,7,3);R('#f9c099',x+10,301,6,1)
   }
   D('#39233a92',X-49,floor+2,102,5)
 }
 if(!moving){c.save();c.translate(point,py);station(c,s,t);c.restore()}
 c.save();c.translate(X,pos);
 animal(c,s,t,moving);
 c.restore();
 if(m===0)for(let j of [-63,-28,39,67]){
   for(let n=0;n<3;n++)R(n%2?O:'#77dadd',X+j-11+n*3+Math.sin(t*2+j)*4,floor+n*3,20-n*3,1);
 }
 // Natural side framing remains outside the foot path.
 if(m!==1&&m!==2){
  for(let n=0;n<13;n++){
    let x=n*12,y=304+Math.floor(n*4)+Math.sin(n*2)*4;
    P(I,x-13,y+11,x,y,x+16,y-3,x+29,y+24,x+12,y+39,x-19,y+68);
    P(K,x-3,y+3,x+15,y-2,x+18,y+13,x+3,y+18);
    P(M,x-1,y,x+17,y-4,x+21,y+5,x+6,y+7);L(F,1,x+2,y,x+15,y-4)
  }
  for(let n=0;n<7;n++){
   let x=4+n*4,y=319+Math.cos(n)*5,v=n*1.6-4;
   L(K,5,x,y,x-v,y-17,x+v,y-29);L(A,3,x,y,x-v,y-17,x+v,y-29);R(H,x+v-1,y-31,2,3)
  }
 }
 c.restore()
}
