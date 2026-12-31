const rockPal=[
 ['#152034','#333047','#61404a','#965854','#d38561','#fac48a','#822e35','#fd6034','#fdd470'],
 ['#150f20','#311a2c','#583042','#943843','#dd5831','#f99942','#ad3922','#ed6c20','#ffe89c'],
 ['#161a32','#313454','#604b69','#966165','#d89368','#f5cd9b','#297569','#6bc99a','#fcda87'],
 ['#271c3c','#4d2c53','#814265','#b15e78','#de9388','#ffe0b0','#993956','#ed7979','#ffdfa0']
];
function landscape(c,s,images){
 const {R,P,L,D,shine}=paint(c);
 const {seed,m}=s;
 let r=(k,n)=>pick(s,k,n);
 const i=m===0&&r('sky',3)===2?1:0,id=i?[0,1,3][r('bay',3)]:m,im=images[i],w=im.width/2,h=im.height/2;
 const dx=r('offset',33),dy=r('offsetY',11);
 c.save();c.imageSmoothingEnabled=false;
 const flip=r('mirror',2);if(flip){c.translate(CW,0);c.scale(-1,1)}
 c.drawImage(im,(id%2)*w+4+dx,(id>>1)*h+4+dy,w-44,h-23,0,0,CW,CH);
 c.restore();
 const tint=['#ffaf84','#b7c8fa','#83ffcb','#f5879f','#413471'][r('weather',5)];
 R(tint+'15',0,0,CW,CH);
 for(let j=0;j<20;j++){
  const x=r('wind'+j,CW),y=r('air'+j,210)+35;
  R('#ffefdb35',x,y,1+r(j+'streak',26),1)
 }
}
// Layered, faceted strata. Use the same stone at the landing and at the close view.
function crag(c,s,x,y,w,height,seed=1,island=false,growth=false){
 const {R,P,L,D}=paint(c),[I,U,K,M,F,H,G,A,B]=rockPal[s.m];
 const rand=(k,n)=>pick(s,'bed'+seed+'_'+k,n);
 c.save();c.translate(Math.round(x),Math.round(y));
 let l=-w*.5,r=w*.5,points=[l,0,r,0],step=Math.max(9,Math.floor(w/11)),v=0;
 const depth=(a)=>island?.15+.85*(1-Math.abs(a/w*2)):.94;
 for(let a=r;a>l;a-=step)points.push(a+rand(v++,6),height*depth(a)+rand(v++,14));
 points.push(l,12);
 P(I,...points);
 let k=0;
 for(let a=l+1;a<r-1;){
  let span=9+rand('s'+k,20);span=Math.min(r-a,span);
  let dy=rand(k,8)-3,deep=(height-6)*depth(a)+rand(k+5,9),u=rand(k+7,4),j=span*.43;
  P(U,a,dy+1,a+span,dy+2,a+span-3,deep*.62,a+j,deep,a-3,deep*.48);
  P(u===0?U:K,a,dy+5,a+j,dy+6,a+j+3,deep*.48,a+3,deep*.61,a-2,deep*.32);
  P(M,a-1,dy+2,a+j,dy,a+j+4,10+u*2,a,5+u*2);
  R(F,a-1,dy+1,span,2);R(H,a+1,dy+1,span*.7,1);
  if(deep>29){
   L(I,1,a+span*.71,dy+12,a+span*.71,deep*.5,a+span*.55,deep*.7);
   R(M,a+2,dy+14,2,deep*.13);R(U,a+5,dy+20,4,3);
  }
  a+=span;k++
 }
 R(I,l-1,-1,w+1,3);R(F,l+1,-2,w-1,2);R(H,l+2,-2,w*.78,1);
 if(growth)for(let f=0;f<Math.floor(w*.12);f++){
  let a=(rand('root'+f,2)?1:-1)*(w*.26+rand('rootj'+f,Math.floor(w*.23))),j=rand('stem'+f,19)+7,lean=rand('bend'+f,14)-7;
  if(s.m===3||s.m===1){
   P(G,a-4,-2,a+lean,-j,a+lean+4,-j+3,a+3,0);
   P(A,a-3,-2,a+lean,-j+1,a+1,-3);L(B,1,a-4,-1,a+lean,-j)
  }else{
   L(G,4,a,0,a+lean*.7,-j*.6,a+lean,-j);L(A,2,a-1,-1,a+lean*.7-1,-j*.6,a+lean-1,-j);
   L(A,2,a+lean*.6,-j*.52,a+lean+6,-j*.75,a+lean+6,-j+3);
   R(B,a+lean-2,-j-2,3,3);R(B,a+lean+5,-j+2,2,2)
  }
 }
 c.restore()
}
function farHills(c,s,plan){
 const {R,P,L,D}=paint(c),{m}=s;
 let r=(k,n)=>pick(s,k,n);
 if(m===1){
   at(c,0,0,1,-1,()=>{crag(c,s,480,-31,966,48,1);for(let n=0;n<40;n++){
    let x=n*25,h=r(n,42);P('#201322',x,-17,x+29,-20,x+19,-30-h);P('#6d313a',x+14,-26,x+27,-21,x+19,-28-h)
   }});
 }
 if(m===2)for(let j=0;j<4;j++){
  c.save();c.globalAlpha=.4;crag(c,s,104+213*j,131+r(j,173),44+r(j+'is',87),38,j,true,true);c.restore()
 }
 if(m===3){
  for(let j=0;j<5;j++){
   let x=r('salt'+j,CW),y=390+r('drift'+j,30),w=38+r('dune'+j,165);
   P('#d38086',x-w,y,x-9,y-22,x+w,y);P('#f6c391',x-w,y,x-9,y-24,x+18,y-8);R('#ffe9ce',x-w,y,2*w,1)
  }
 }
}
function specks(c,s,t){
 const {R,D,L,shine}=paint(c);
 const {m}=s;
 for(let j=0;j<38;j++){
  let x=(pick(s,'x'+j,1000)+t*(m===1?5:12+j%12))%1000-20,
   y=m===1?530-((pick(s,'mote'+j,435)+t*(14+j%14))%426):pick(s,'air'+j,394)+49+Math.sin(j+t*.9)*4;
  R(m===1?'#ffc989bb':'#fff3c799',x,y,m===2?5+j%21:j%3+1,1);
  if(m===1&&j%6===0)shine('#ff7b32',x,y,6)
 }
}
function surface(c,s,t,source){
 const {R,P,L,D}=paint(c);
 if(s.m===0){
  c.save();
  if(source)for(let y=1;y<94;y+=2){
    c.globalAlpha=(1-y/96)*(.22+.39*rng(58,y));
    c.drawImage(source,0,440-y,CW,2,Math.round((1+y/9)*Math.sin(y*2+t*1.25)+Math.cos(y*.5-t)*4),440+y,CW,2)
  }
  c.restore();
  for(let j=0;j<110;j++)R(j%3?'#ffeecc88':'#19556591',pick(s,j,CW)+Math.sin(t*1.3+j)*4,429+pick(s,'Y'+j,97),3+pick(s,'W'+j,32),1)
 }else if(s.m===3){
  for(let j=0;j<64;j++)R(j%2?'#fff5cd99':'#b1587e88',pick(s,j,CW),454+pick(s,'S'+j,79),5+pick(s,'W'+j,30),1)
 }
}
function visitors(c,s,t,y=463,x=85,sz=37,offset=0){
 const {D,L}=paint(c);
 for(let j of [0,2,1]){
  const X=x+(j-1)*sz*.85-offset,hh=sz*[.91,.96,1.04][j];
  D('#0e12269c',X,y,hh*.31,hh*.045);
  drawFolk(c,X,y,hh,0,t+j*.73,offset>.5,1,hh>50?2:1,[3,1,2][j])
 }
}
function shore(c,s,t){
 const {R,P,L,D}=paint(c),[I,U,K,M,F,H]=rockPal[s.m];
 P(I,0,458,161,458,210,487,236,503,302,540,0,540);
 crag(c,s,70,463,188,142,87,false,false);crag(c,s,195,498,79,75,92,false,true);
 crag(c,s,244,526,51,44,5,false,true);
 crag(c,s,4,454,71,126,33,false,true);crag(c,s,947,506,152,69,34,false,true);
 visitors(c,s,t)
}
