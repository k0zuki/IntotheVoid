// A field specimen uses the same ground anchor at all three scales.
function landmark(c,s,p,t=0){
 const broken=s.condition==='scar'||s.condition==='returned',repaired=s.condition==='repair';
 c.save();c.beginPath();c.rect(-130,-210,260,210);c.clip();c.lineJoin='round';c.lineCap='round';
 const {R,P,L,D,shine}=paint(c),{sin,cos,PI}=Math;
 const m=s.m|0,ruin=s.kind==='ruin',rand=j=>rng(s.seed,'feat'+j);
 const {ink:I,deep:U,dark:K,mid:M,face:F,light:H,rim:W,trim:B}=p;
 const stone=[I,U,K,M,F,H,W],bronze=[I,'#432330','#774137','#ae6334','#ea9941','#ffd378','#fff4ba'],copper=[I,'#16303b','#27545a','#3e8174','#63bda0','#a4edc1','#ecffce'],ember=[I,'#421d2c','#872634','#d83827','#ff752c','#ffbe52','#fff9bd'],coral=[I,'#661f3b','#a02d44','#e94642','#ff7b5d','#ffbf86','#fff3c9'],blue=[I,'#252449','#384884','#427eb0','#58cbde','#adefef','#fffed9'],salt=[I,'#75445b','#a9665a','#d8945d','#ecb574','#ffdb86','#fff7cb'];
 const gold=bronze[4],pale=bronze[6],pulse=sin(t*2.7),g=m===1?ember:m===3?salt:m===2?blue:copper;
 const at=(x,y,a,f)=>{c.save();c.translate(x,y);c.rotate(a);f();c.restore()};
 const bead=(x,y,r,pal)=>{D(I,x,y,r);D(pal[2],x,y,r*.82);D(pal[4],x-r*.12,y-r*.18,r*.63);D(pal[6],x-r*.24,y-r*.28,r*.29);if(r>5)R(pal[5],x+r*.34,y+r*.4,2,1)};
 const flash=(x,y,w,col)=>{P(col,x,y-w,x+1,y-1,x+w*.68,y,x+1,y+1,x,y+w,x-1,y+1,x-w*.68,y,x-1,y-1)};
 function band(x,y,w,h,q=bronze){
  R(I,x,y,w,h);R(q[2],x+1,y+1,w-2,h-2);R(q[4],x+2,y+1,w-5,h-3);R(q[3],x+w*.64,y+2,w*.31,h-4);R(q[6],x+2,y+1,w*.6,1);
  R(q[5],x+4,y+2,2,h-4);for(let n=9;n<w-3;n+=17){R(q[1],x+n,y+3,2,2);R(q[6],x+n,y+3)}
 }
 function slab(x,y,w,h,q=stone){
  P(I,x,y+3,x+4,y,x+w-5,y,x+w,y+3,x+w-1,y+h,x+2,y+h);
  P(q[2],x+2,y+4,x+5,y+1,x+w-5,y+1,x+w-2,y+3,x+w-3,y+h-1,x+3,y+h-1);
  P(q[4],x+2,y+4,x+4,y+2,x+w-7,y+2,x+w-12,y+h-4,x+5,y+h-3);
  P(q[3],x+w*.57,y+2,x+w-6,y+2,x+w-10,y+h-2,x+w*.55,y+h-3,x+w*.61,y+h*.54);
  L(q[6],1,x+2,y+5,x+6,y+2,x+w*.61,y+2);R(q[5],x+5,y+5,2,h*.33);
  for(let j=0;j<w/9;j++){let sx=x+5+rand(x+j)*(w-11),sy=y+4+rand(y+j)*(h-7);R(j%2?q[1]:q[2],sx,sy,1+j%3,1);R(q[5],sx,sy+1,1)}
 }
 function shard(x,y,h,w,a,q,gleam=false){
  at(x,y,a,()=>{
   P(I,-w*.8,1,-w,-h*.78,-w*.25,-h,w*.89,-h*.87,w,0);
   P(q[2],-w*.68,0,1-w,-h*.77,-w*.22,2-h,w*.86-1,2-h*.88,w-1,0);
   P(q[4],-w*.68,-2,2-w,-h*.77,-w*.24,2-h,w*.1,-h*.64,w*.26,-2);
   P(q[5],2-w,-h*.77,-w*.24,2-h,w*.83-1,2-h*.88,w*.09,-h*.65);
   L(q[6],1,2-w,-h*.77,-w*.22,2-h,w*.73,2-h*.88);
   L(q[3],1,w*.09,-h*.65,w*.6,-h*.78,w*.76,-h*.33);
   P(q[3],-w*.68,-1,2-w,-h*.34,w*.02,-h*.12,w*.3,-1);
   L(q[5],1,-w*.56,-h*.55,-w*.43,-h*.25);
   L(q[1],1,w*.15,-h*.61,w*.21,-h*.37,w*.3,-h*.22);
   P(q[5],2-w,-h*.77,-w*.35,-h*.67,-w*.65,-h*.38);
   R(q[6],-w*.48,-h*.8,3,2);R(q[5],w*.45,-h*.46,1,h*.14);
   if(gleam){flash(1-w,-h*.77,4+2*pulse,q[6]);shine(q[5],1-w,-h*.77,10+3*pulse)}
  })
 }
 function stonepile(n,q=stone){
  for(let j=0;j<n;j++){
   let x=(rand('x'+j)-.5)*211,w=6+rand('s'+j)*17,y=-6-rand('y'+j)*12;
   P(I,x-w,-1,x-w*.68,y+3,x+w*.2,y,x+w*.82,y*.47,x+w,-1);
   P(q[2],x-w+2,-2,x-w*.58,y+4,x+w*.1,y+1,x+w*.78,y*.44,x+w-3,-2);
   P(q[4],x-w+3,-2,x-w*.6,y+4,x+w*.1,y+1,x-w*.05,y*.54);
   L(q[5],1,x-w*.59,y+4,x+w*.19,y+1);
  }
 }
 function sparks(x,y,w,h,q){
  for(let j=0;j<20;j++){
   let a=(t*(.1+rand('speed'+j)*.16)+rand('idx'+j))%1;
   let xx=x+w*(rand('sx'+j)-.5)+sin(t+j+a*4)*6,yy=y-h*a;
   c.save();c.globalAlpha=.93-.7*a;R(I,xx-1,yy-1,3,4);R(q[6],xx,yy,1,2);if(j%6===0)flash(xx,yy,4*(1-a),q[5]);c.restore()
  }
 }
 function brassglyph(x,y,q,a,n){
  at(x,y,a,()=>{
   L(I,3,-4,-1,0,4,4,-1);L(q,1,-4,-1,0,4,4,-1);
   if(n%2)R(q,-1,-5,2,5);if(n%3)R(q,-4,-5,3);
  })
 }
 // A dark broken sill keeps all specimens seated on the terrain.
 P(I,-117,-1,-89,-20,-62,-22,-48,-30,42,-30,69,-18,100,-13,120,-1);
 P(K,-101,-3,-86,-18,-47,-22,2,-25,64,-15,87,-6,82,-3);
 P(M,-92,-10,-87,-17,-46,-22,-63,-13,-71,-12);
 if(!ruin&&m===0){
  // A coral fan bends in the current. Side branches cradle pearl strings.
  const organ=(w,q,path)=>{
   L(I,w+3,...path);L(q[2],w,...path);
   L(q[3],w*.68,...path.map((n,j)=>j%2?n:n-w*.13));
   L(q[4],w*.24,...path.map((n,j)=>j%2?n:n-w*.32));
  };
  for(let d of [-1,1]){
   c.save();c.scale(d,1);
   organ(18,coral,[4,-16,11,-41,42,-70,81,-86,97,-119,97,-143]);
   organ(11,coral,[12,-40,34,-93,54,-109,65,-147,64,-168]);
   organ(7,coral,[49,-106,42,-131,44,-148]);
   organ(8,coral,[77,-83,111,-95,117,-119]);
   organ(7,coral,[91,-108,82,-133,83,-154]);
   organ(6,coral,[65,-142,76,-162,73,-179]);
   organ(5,coral,[65,-159,57,-177,59,-182]);
   organ(7,coral,[20,-54,49,-49,64,-60,69,-73]);
   organ(5,coral,[45,-51,72,-40,93,-48,107,-70]);
   organ(6,coral,[6,-79,19,-115,18,-150,34,-163,39,-177]);
   organ(5,coral,[19,-148,13,-173,19,-191]);
   for(let [x,y] of [[97,-143],[44,-148],[83,-154],[117,-119],[73,-179],[59,-182],[39,-177],[107,-70],[19,-191]]){
    bead(x,y,4.6,coral);R('#ffdca0',x-2,y-2,3);
   }
   for(let j=0;j<5;j++){
    let x=[18,42,64,83,98][j],a=[-150,-145,-166,-155,-143][j],b=[-63,-80,-92,-90,-118][j],u=sin(t*2.2+j*4)*4;
    L(I,2,x,a,x+u,(b+a)/2,x,b);L('#ffcd8b',1,x,a,x+u,(b+a)/2,x,b);
    for(let n=1;n<5;n++){
     let xx=x+u*sin(n*PI/5),yy=a+(b-a)*n/5;
     bead(xx,yy,n===2?5:3.3,blue);
     if(n===2){shine('#57eaf6',xx,yy,9+4*sin(t*3+j));if(sin(t*3+j)>.5)flash(xx-1,yy-2,7,W)}
    }
   }
   for(let j=0;j<15;j++){
    let x=18+rand(j)*71,y=-38-x*.60;
    R(coral[1],x,y,3,2);R(coral[5],x,y+2,2,1);
   }
   c.restore()
  }
  organ(22,coral,[0,-17,-4,-42,2,-73,0,-103]);
  organ(10,coral,[1,-91,-5,-127,3,-153,0,-185]);
  for(let j=0;j<8;j++)bead(2*sin(j*1.3),-50-j*13,j%2?3:6,coral);
  if(!broken){bead(0,-191,10,blue);shine('#55e7ed',0,-191,15+2*pulse)}
  for(let j=-4;j<=4;j++)shard(j*10,-6,23+25*rand(j),9,j*.27,copper);
 }else if(!ruin&&m===1){
  const vent=(x,h,w,a)=>{
   at(x,-14,a,()=>{
    P(I,-w*1.4,4,-w*.9,-h*.4,-w,-h+6,w,-h+5,w*.8,-h*.5,w*1.52,4);
    P('#412332',-w*1.2,0,-w*.7,-h*.4,-w+2,-h+6,w-2,-h+6,w*.6,-h*.5,w*1.35,0);
    P('#7c4044',-w*.77,-4,-w*.66,-h+10,1,-h+12,-w*.1,-h*.45,-w*.26,-10);
    P('#a8624b',-w*.6,-h*.35,-w*.74,-h*.82,-w*.34,-h*.89,-w*.3,-h*.58);
    for(let j=0;j<4;j++){
     let yy=-h+18+13*j;L('#271928',2,-w*.78,yy,-3,yy+3,8,yy+1,w*.64,yy-1);
     R('#fd7837',-w*.72,yy-1,6,1)
    }
    D(I,0,-h+4,w+3,9);D('#f47534',0,-h+3,w,7);D('#7d2428',0,-h+2,w-3,5);D('#ffe495',0,-h+4,w*.61,3);
    shine('#ea4928',0,-h+4,w+7+4*pulse);
   })
  };
  for(let [x,h,w,a] of [[-60,97,18,-.34],[62,123,18,.27],[-30,145,21,-.18],[20,108,18,.1]]){
   vent(x,h,w,a);sparks(x+sin(a)*h,-h-9,24,31,ember)
  }
  for(let i=-3;i<=3;i++)shard(i*21,-10,105-7*Math.abs(i)+rand(i)*20,22,i*.11,ember);
  D(I,0,-75,42,53);D('#8c242d',0,-72,37,48);D('#fc4c1d',0,-71,34,41);
  P('#ffad38',-26,-76,-8,-112,17,-100,30,-67,6,-34,-19,-44);
  P('#fff4ab',-18,-66,-7,-96,9,-91,20,-72,0,-48,-10,-54);
  for(let d of [-1,1]){
   c.save();c.scale(d,1);
   for(let j=0;j<5;j++){
    let y=-127+j*21;
    P(I,69,y+8,40,y+3,23,y+7,10,y+20,29,y+14,55,y+25);
    P('#683642',66,y+10,40,y+4,24,y+8,14,y+17,28,y+12,49,y+19);
    L('#fe8842',2,14,y+17,26,y+11,35,y+11);
   }
   for(let j=0;j<3;j++)shard(46+j*19,-6,46+rand(j)*38,17,.15*j,stone);
   c.restore()
  }
  for(let n=0;n<6;n++){
   let y=-103+n*11;P(ember[4],-3,y,9,y+7,1,y+4,-13,y+11,-9,y+4);
   R(ember[6],-2,y+2,4,2)
  }
  if(broken){P(I,-9,-105,7,-112,2,-75,13,-51,-7,-24,-2,-67);L(K,3,-5,-100,0,-76,-5,-30)}else shine('#ff5428',0,-75,55+8*pulse);
  sparks(0,-95,58,98,ember);
 }else if(!ruin&&m===2){
  // Floating seed sacs attach to separate pistils.
  function petal(x,y,h,w,a,q){
   at(x,y,a,()=>{
    P(I,-5,3,-w*.8,-h*.34,-w,-h*.69,0,-h,w*.82,-h*.8,w,-h*.36,4,0);
    P(q[2],-4,2,2-w*.8,-h*.34,2-w,-h*.69,0,3-h,w*.82-2,-h*.8,w-2,-h*.36,4,-1);
    P(q[4],-4,0,2-w*.8,-h*.35,2-w,-h*.68,0,3-h,2,-h*.49);
    P(q[5],2-w,-h*.68,0,3-h,w*.75-1,-h*.78,1,-h*.65,-w*.61,-h*.45);
    L(q[6],1,3-w,-h*.67,0,3-h,w*.72,-h*.79);L(q[5],1,0,-5,2,-h*.56,0,6-h);
    L(q[3],1,2,-h*.3,w*.66,-h*.5,w*.54,-h*.67);
    P(q[3],0,-h*.25,-w*.67,-h*.56,0,-h*.37);
    P(q[6],2-w,-h*.67,-w*.25,-h*.84,-w*.47,-h*.72);
    L(q[1],1,0,-h*.17,1,-h*.48,w*.32,-h*.7);
    L(q[4],1,w*.26,-h*.47,w*.68,-h*.65);
    R(q[6],-w*.46,-h*.57,2,2);
   })
  }
  for(let j=-3;j<=3;j++)petal(0,-21,68+21*rand('f'+j),19,j*.46,copper);
  for(let j=-2;j<=2;j++){
   if(broken&&j===0)continue;let xx=j*39+5*sin(t*.71+j),yy=-175+Math.abs(j)*23+5*cos(t*1.13+j),r=18-Math.abs(j)*2;
   L(I,3,0,-55,j*11,-89,xx-8,-99,xx,yy+16);
   L(blue[5],1,0,-55,j*11,-89,xx-8,-99,xx,yy+16);
   at(xx,yy,sin(t*.71+j)*.11,()=>{
    D(I,0,0,r,r*1.39);D(blue[2],0,0,r-2,r*1.39-2);D(blue[3],-1,-4,r*.86,r);
    D(blue[4],-3,-6,r*.67,r*.76);D(blue[5],-4,-9,r*.46,r*.45);D(blue[6],-5,-10,3);
    for(let d of [-1,1]){L(blue[1],1,d*3,-r*1.24,d*r*.68,-5,d*r*.55,9,d*3,r*1.27);L(blue[5],1,d*3,-r*1.24,d*r*.63,-5,d*3,r*1.21)}
    bead(0,8,6,bronze);P(I,-6,r,0,r*1.65,7,r);P(blue[4],-4,r+1,0,r*1.46,4,r+1)
   })
  }
  for(let j=-3;j<=3;j++)petal(0,-32,68+rand('lotus'+j)*37,21,j*.39+sin(j+t)*.025,blue);
  for(let j=-3;j<=3;j++)petal(0,-30,51+rand(j)*25,17,j*.44,coral);
  D(I,0,-49,29,17);D(bronze[4],0,-50,27,15);
  for(let j=0;j<18;j++)bead(cos(j*2.4)*Math.sqrt(j)*5,-52+sin(j*2.4)*Math.sqrt(j)*2.8,4,bronze);
  for(let j=-3;j<=3;j++)petal(j*6,-15,26+rand(j)*21,11,j*.41,copper);
  sparks(0,-67,118,54,bronze);
 }else if(!ruin&&m===3){
  for(let j=-4;j<=4;j++)shard(j*13,-17,172-25*Math.abs(j)+18*rand(j),22,j*.18,salt,j%3===0);
  const geode=(sz,sy,q,ox,oy)=>{
   let a=[];for(let j=0;j<15;j++){let k=j*2*PI/15,r=1+rand('edge'+j)*.095;a.push(ox+cos(k)*sz*r,oy+sin(k)*sy*r)}P(q,...a)
  };
  for(let [w,h,q] of [[84,83,I],[81,81,salt[2]],[75,78,salt[4]],[69,69,salt[6]],[65,67,salt[3]],[61,64,salt[1]],[55,59,I]])geode(w,h,q,0,-94);
  for(let j=0;j<34;j++){
    let a=j*PI/17,r=71+rand(j)*7,x=r*cos(a),y=-94+sin(a)*r*.99;
    R(salt[j%2?1:6],x,y,3,3);R(salt[4],x+1,y+1,2,2)
  }
  for(let j=0;j<28;j++){
   let a=j*PI/14;
   shard(62*cos(a),-94+67*sin(a),15+15*rand(j),9,a-PI/2,salt,j%8===1)
  }
  for(let d of [-1,1])for(let n=0;n<4;n++)shard(d*(48+11*n),-9,36+37*rand(n),11,d*.5,salt);
  if(!broken)at(0,-92+4*pulse,0,()=>{
   P('#392939',-20,1,-5,-24,0,-35,19,-1,16,19,3,25,-12,21);
   P(blue[3],-18,2,0,-31,17,-1,15,17,3,23,-11,19);
   P(blue[4],-18,2,0,-31,6,-5,-4,12,-13,14);
   L(blue[6],2,-17,2,-6,-16,0,-30);D(blue[6],-8,1,4,6);
   P(blue[5],-8,18,4,20,12,9,13,16,4,22);
   shine('#42bcd5',0,1,33+4*pulse);flash(-10,-5,4+2*pulse,W)
  })
 }else if(m===0){
  // The missing sector exposes the stopped ratchet behind the tide dial.
  for(let d of [-1,1]){
   let x=d*66;
   slab(x-17,-57,35,46);slab(x-23,-61,47,17);slab(x-14,-115,29,55);
   band(x-16,-80,32,8);slab(x-20,-121,40,16);
  }
  at(0,-95,0,()=>{
   D(I,0,0,75);D(K,0,0,73);D(I,0,0,62);D(copper[2],0,0,58);D(copper[1],0,0,48);
   for(let j=0;j<40;j++)at(0,0,j*PI/20,()=>{
    R(I,-4,-74,8,13);R(bronze[3],-3,-73,6,9);R(bronze[5],-3,-73,3,7);
    if(!(j%2))R(copper[3],0,-46,1,29);
   });
   for(let j=0;j<24;j++){
    if([2,3,4,9,16].includes(j))continue;
    at(0,0,j*PI/12,()=>{
     P(I,-12,-86,12,-86,8,-51,-7,-51);
     P(M,-10,-84,10,-84,6,-53,-6,-53);
     P(F,-10,-84,8,-84,6,-58,-5,-59);
     L(H,2,-9,-82,8,-82);L(W,1,-9,-82,-6,-63);
     R(K,-7,-61,14,2);R(B,-7,-60,14,1);
     if(j%2)brassglyph(0,-71,pale,0,j);else {R(I,-2,-79,4,15);R(gold,-1,-78,2,12)}
    })
   }
   for(let r of [14,39,52]){
    c.strokeStyle=gold;c.lineWidth=1;c.beginPath();c.arc(0,0,r,0,PI*2);c.stroke()
   }
   if(!broken)at(0,0,repaired?t*.55:-.55-rand('hand')*.83+.015*pulse,()=>{
    P(I,0,-78,10,-51,4,-43,7,23,0,35,-7,23,-4,-43,-10,-51);
    P(bronze[2],0,-73,8,-50,2,-42,5,23,0,31,-5,23,-2,-42,-8,-50);
    P(gold,0,-72,0,30,-5,22,-2,-42,-8,-50);L(pale,1,-6,-49,0,-70,0,20);bead(0,21,5,blue)
   });
   bead(0,0,14,bronze);bead(0,0,6,blue);
  });
  for(let j=0;j<8;j++){
    let x=-97+j*23;slab(x,-27,22,18)
  }
  for(let j=0;j<19;j++){
   let x=rand(j)*191-98,y=-5-12*rand(j),h=19+46*rand('leaf'+j),dx=4*sin(t+j);
   L(I,5,x,y,x+dx*2,y-h*.5,x+dx-2,y-h);
   L(copper[3],3,x,y,x+dx*2,y-h*.5,x+dx-2,y-h);
   P(copper[4],x+dx*2,y-h*.5,x+11,y-h*.82,x+7,y-h*.44);
   R(copper[5],x+dx-3,y-h,3,3)
  }
  for(let j=0;j<6;j++){
   let x=-54+j*5,y=-155-(j%3)*3;L(copper[1],4,x,y,x+sin(t+j)*2,y+22+29*rand(j));R(copper[4],x-1,y,1,20)
  }
 }else if(m===1){
  for(let d of [-1,1]){
    let x=d*80;
    for(let n=0;n<6;n++)slab(x-15,-40-n*19,31,20);
    slab(x-23,-39,47,19);slab(x-23,-128,47,21);band(x-16,-91,32,7);band(x-16,-50,32,7);
    for(let n=0;n<6;n++){
     let a=d*(PI*.5-n*.25);
     if(d===1&&n===3)continue;
     at(0,-104,a,()=>{slab(-12,-99,25,33);brassglyph(0,-85,gold,0,n)})
    }
    for(let j=0;j<7;j++){
     let xx=d*(34-3*j),yy=-175+j*7;
     D(I,xx,yy,j%2?3:5,7);D(bronze[3],xx,yy,j%2?2:4,6);if(j%2===0)D(I,xx,yy,2,4);R(pale,xx-2,yy-5,2,2);
    }
  }
  slab(-28,-200,56,28);band(-22,-179,44,9);bead(0,-188,8,ember);
  D(I,0,-26,63,18);D(ember[2],0,-25,59,14);D(ember[4],0,-25,51,9);
  for(let j=0;j<24;j++){let a=2*PI*j/24;R(ember[j%2?6:1],cos(a)*44,-26+sin(a)*6,6,2)}
  sparks(0,-23,86,52,ember);
  if(!broken)at(0,-133,(repaired?.28:.026)*sin(t*1.14),()=>{
   bead(0,0,12,bronze);R(I,-4,40,8,56);R(bronze[3],-2,45,4,51);bead(0,89,8,ember);
   P(I,-51,75,-40,63,-29,21,-24,14,-10,5,11,5,24,14,30,24,40,61,51,74,48,81,-49,81);
   P(bronze[2],-48,74,-38,63,-27,22,-22,15,-9,7,10,7,23,15,28,25,38,62,48,74);
   P(bronze[4],-46,73,-36,62,-25,22,-15,11,0,8,-5,35,-1,65,21,73);
   P(bronze[5],-34,64,-22,22,-13,15,-21,61);
   P(bronze[3],4,8,21,16,24,24,30,62,17,60);
   band(-31,19,62,7);band(-41,61,82,8);band(-51,72,102,9);
   for(let x=-2;x<=2;x++)brassglyph(x*10,44,pale,0,x);
   P(I,14,80,5,57,15,53,8,32,25,51,17,59,32,81);L(ember[4],1,13,44,19,52,10,58,19,77);
   shine('#ed4a1b',13,69,18+3*pulse)
  });
  shine('#ef4116',0,-32,45+5*pulse)
 }else if(m===2){
  // The wind pulled the woven skin from its battens.
  slab(-42,-40,84,29);slab(-32,-73,65,34);slab(-21,-98,43,26);band(-39,-45,78,7);
  for(let j=0;j<5;j++)slab(-14,-111-j*16,29,17);
  shard(-4,-169,27,9,-.4,stone);
  for(let d of [-1,1]){
    c.save();c.scale(d,1);
    let len=d===1?101:75;
    L(I,5,0,-162,len,-119);L(bronze[4],2,0,-163,len,-120);
    L(I,2,0,-95,len,-119,79,-71,0,-74);
    if(!broken)for(let j=0;j<7;j++){
     let x=12+j*(len-12)/7,y=-159+43*x/len,w=(len-12)/7;
     let h=(j===3?5:19+rand(j+d*33)*35),dx=4*sin(t*2+j)*h/47+4;
     P(I,x,y,x+w,y+4,x+w+dx,y+h*.76,x+dx,y+h);
     P(coral[2],x+1,y+2,x+w-1,y+5,x+w+dx-2,y+h*.75,x+dx,y+h-3);
     P(coral[3],x+2,y+3,x+w-2,y+5,x+w+dx-2,y+h*.45,x+dx,y+h-4);
     L(coral[5],1,x+1,y+4,x+dx,y+h-5);L(gold,1,x+1,y+7,x+w,y+12)
    }
    L(I,4,17,-101,len,-119);L(bronze[4],1,17,-102,len,-120);
    for(let j=0;j<3;j++)bead(21+j*19,-104-j*4,4,blue);
    bead(len,-119,5,bronze);c.restore();
  }
  bead(0,-164,13,bronze);bead(0,-164,8,blue);
  for(let j=0;j<4;j++)at(-30,-28-j*11,.06*sin(j*3),()=>{slab(-38,-6,72,12,bronze);for(let n=0;n<6;n++)brassglyph(-27+n*9,0,pale,0,n)});
  if(!broken)at(39,-38,.32,()=>{slab(-20,-31,39,56,bronze);for(let j=0;j<4;j++)for(let n=0;n<3;n++)brassglyph(-11+n*9,-21+j*12,pale,0,n+j)});
  sparks(0,-25,148,60,bronze);
 }else{
  slab(-78,-50,154,32);band(-84,-29,165,11);
  at(0,-94,0,()=>{
   D(I,0,0,85);D(salt[2],0,0,82);D(salt[4],-3,-4,77);D(I,0,0,73);
   for(let i=0;i<27;i++)at(0,0,i*PI*2/27,()=>{
    if(i===2||i===3||i===7||i===19)return;
    slab(-10,-94,21,24,stone);R(I,-7,-78,14,4);R(gold,-6,-77,11,2);R(H,-5,-90,9)
   });
   let spiral=[];
   for(let i=0;i<=100;i++){let a=i*.142+.6,r=4+i*.69;spiral.push(cos(a)*r,sin(a)*r)}
   L(salt[1],25,...spiral);L(salt[3],20,...spiral);L(salt[5],14,...spiral);L(copper[1],10,...spiral);
   if(!broken)for(let j=7;j<100;j+=j<40?5:3){
    brassglyph(spiral[2*j],spiral[2*j+1],blue[5],j*.142+PI,j);
    if(sin(t*1.3-j*.17)>.68)shine('#2be1dd',spiral[2*j],spiral[2*j+1],11)
   }
   bead(0,0,10,bronze);if(!broken){bead(0,0,6,blue);shine('#1eddce',0,0,14+4*pulse)}
  });
  P(I,-12,-41,16,-41,43,-5,-42,-5);P(salt[5],-11,-40,15,-40,39,-6,-38,-6);P(salt[1],-6,-37,10,-37,29,-5,-27,-5);P(salt[3],-5,-35,7,-35,16,-6,-20,-6)
 }
 if(repaired&&ruin)for(let j=0;j<15;j++){
   let x=Math.sin(5.41*j+t*.47)*92,y=-23-(j*31+t*24)%170;
   flash(x,y,2.4+sin(j+t*3)*1.6,pale);shine('#ffd177',x,y,6)
 }
 stonepile(ruin?15:11,ruin?stone:g);
 c.restore()
}
