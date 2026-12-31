function workshop(c,world,style,time,zoom=1){
 const ink=style===2,big=style===0,fine=style===1,scale=TIMES[style]*zoom;
 const snap=n=>ink?n:Math.round(n*scale)/scale;
 const R=(col,x,y,w,h)=>{
   if(w<=0||h<=0)return;
   c.fillStyle=col;
   if(ink)c.fillRect(x,y,w,h);
   else c.fillRect(snap(x),snap(y),Math.max(1/scale,snap(x+w)-snap(x)),Math.max(1/scale,snap(y+h)-snap(y)));
 };
 const P=(col,...v)=>{
  c.fillStyle=col;c.beginPath();c.moveTo(snap(v[0]),snap(v[1]));
  for(let n=2;n<v.length;n+=2)c.lineTo(snap(v[n]),snap(v[n+1]));
  c.closePath();c.fill()
 };
 const L=(col,size,...v)=>{
  c.strokeStyle=col;c.lineWidth=ink?size:Math.max(1/scale,snap(size));c.beginPath();
  for(let j=0;j<v.length;j+=2){
    let u=ink?v[j]:snap(v[j])+0.5/scale,o=ink?v[j+1]:snap(v[j+1])+0.5/scale;
    if(j)c.lineTo(u,o);else c.moveTo(u,o)
  }
  c.stroke()
 };
 const D=(col,x,y,r)=>{c.fillStyle=col;c.beginPath();c.arc(snap(x),snap(y),r,0,Math.PI*2);c.fill()};
 const light=(col,x,y,r,slim=1)=>{
   if(big)return;c.save();c.translate(x,y);c.scale(1,slim);const g=c.createRadialGradient(0,0,0,0,0,r);
   g.addColorStop(0,col+'89');g.addColorStop(.44,col+'32');g.addColorStop(1,col+'00');c.globalCompositeOperation='lighter';R(g,-r,-r,r*2,r*2);c.restore()
 };
 let i,u,d,m,a,b,h,g,z,l,red,glow,phase=0;
 function tint(val){
  [i,u,d,m,a,b,h,g,z,l,red,glow]=stone[val];
  if(big){u=i;d=stone[val][2];m=d;a=stone[val][4];b=a;g=z}
  if(ink)u=i;
 }
 function scar(x,y,w,n=4){if(big||w<=3)return;
   if(ink){for(let j=0;j<n;j++){let ex=x+j*1.65;if(ex+2.6>x+w)break;L(i,.38,ex,y+2.9,ex+2.1,y-.2)}}
   else for(let j=0;j<n+1;j++){let ex=x+rand(x+j+y)*w;R(j%3?d:b,ex,y+rand(ex)*3,1,1)}
 }
 function beam(x,y,w,H=7){
   R(i,x,y,w,H);R(m,x+1,y+1,w-2,H-3);
   P(d,x+w*.55,y+1,x+w-1,y+1,x+w-1,y+H-2,x+w*.55-3,y+H-2);
   R(a,x+1,y+1,Math.max(2,w*.16),H-3);R(a,x+1,y+1,w-2,1.3);R(h,x+1,y+.5,w*.38,.7);
   if(big)return;
   let n=Math.max(1,Math.round(w/14));
   for(let j=0;j<=n;j++){let xp=x+1+(w-2)*j/n;L(u,.65,xp,y+1,xp,y+H-2);if(j<n){R(b,xp+1,y+2,.85,1);if(H>=6.5){R(d,xp+2,y+H-3,1,.6);if(j%2)scar(xp+3,y+2.1,7,3)}}}
   R(d,x+1,y+H-2,w*.55,.6)
 }
 function rail(x,y,w,H=4){
   let count=Math.max(1,Math.round(w/7));if(big){for(let n=0;n<=count;n+=2)R(i,x+w*n/count,y-3,1.6,3);return}
   L(i,.85,x,y-H,x+w,y-H);
   for(let n=0;n<=count;n++){let px=x+w*n/count;R(i,px,y-H-.8,n%3?.7:1.55,H+.8);if(n%3===0)R(b,px,y-H-.7,1.1,1.1)}
 }
 function flag(x,y,size=1){
   c.save();c.translate(x,y);c.scale(size,size);
   R(i,0,-18,1,18);R(z,0,-19,1,2);
   let v=Math.sin(time*2.7+phase)*1.3;
   P(i,1,-17,8,-17+v,15,-15,21,-16-v,18,-13,21,-11-v,14,-10,7,-12+v,1,-11);
   P(red,1,-16.3,8,-16+v,15,-14.5,20,-15.5-v,16,-12.5,19,-11.5-v,14,-11,8,-13+v,1,-12);
   L(z,.6,1,-16.2,7,-16+v,12,-14.6);
   c.restore()
 }
 function post(x,y,w,H){
   R(i,x,y,w,H);R(d,x+1,y+1,w-2,H-2);
   R(m,x+1,y+2,w*.45,H-3);R(a,x+1,y+2,1.2,H-4);R(u,x+w*.74,y+1,w*.26-1,H-2);
   if(ink&&w>6){for(let v=0;v<4;v++)L(i,.38,x+1,y+H*.75-v*1.72,x+w*.55,y+H*.66-v*1.72)}
   if(!big){for(let j=12;j<H-3;j+=15){L(u,.6,x+1,y+j,x+w-1,y+j);R(a,x+1,y+j+1,2,.6)}
    if(w>6)R(u,x+w*.42,y+5,1,H-11)}
   R(u,x,y,w,Math.min(3,H*.3))
 }
 function pillar(W,H){
   let k=Math.min(W*.15,3.8);
   R(i,k,1,W-2*k,H-2);post(k,1,W*.36,H-2);post(W*.58,1,W*.28,H-2);
   beam(0,0,W,5.6);beam(0,H-6,W,6);
   if(!big){R(z,k+2,H-11,1.2,3);R(a,k+2,6,1,2.1)}
 }
 function truss(W,H){
   P(i,0,0,W,0,W,5,5,H,0,H);
   P(d,2,2,W-3,2,3,H-4);
   L(a,1,2,H-4,W-4,2);
   P(i,3,5,W-10,5,3,H-9);
   if(!big){L(a,.8,2,2,2,H-6);R(b,1,2,2,1);R(b,1,8,1,1)}
 }
 function house(W,H,seed){
   let n=W<=30?1:W<=48?3:W<=76?3:5;
   if(big)n=W<=48?1:2;
   let bottom=H-6, high=H-12, slot=(W-8)/n;
   R(i,1,.6,W-2,H-1);R(d,2,1,W-4,H-4);
   for(let j=0;j<n;j++){
    let x=4+j*slot,mid=x+slot*.5,r=Math.min(slot*.43,high*.5),cy=5+r*.92;
    D(a,mid,cy,r+1.5);D(i,mid,cy,r+.4);R(i,mid-r-.4,cy,2*r+.8,bottom-cy+1);
    D(u,mid+1,cy+1,r-1.6);R(u,mid-r+2.5,cy+1,2*r-3.1,bottom-cy);
    P(i,mid-r,cy,mid-r+4,cy-3,mid-r+3,bottom,mid-r,bottom);
    if(!big){
     L(a,.68,mid-r+2,cy-1,mid-r+2,bottom);
     R(d,mid+2,cy+1,1.1,bottom-cy-1);R(d,mid+r-2,cy+1,1,bottom-cy-1);
     if(ink&&slot>13){for(let k=-2;k<3;k++){let rad=k*.54;L(i,.48,mid+Math.sin(rad)*(r+.7),cy-Math.cos(rad)*(r+.7),mid+Math.sin(rad)*(r+2.3),cy-Math.cos(rad)*(r+2.3))}}
    }
    if(ink){
     for(let v=0;v<6;v++)L(d,.43,x+3.5,bottom-13-v*2.15,x+slot*.54,bottom-19-v*2.15);
    }
    const type=(Math.abs(seed)+j)%3;
    if(big&&H>=40){for(let q=0;q<3;q++){R(Math.sin(time*2+phase+q*1.7+j)>.45?l:z,mid-7+q*6,bottom-10,3.8,7)}R(d,mid-9,bottom-2,20,2)}else if(type!==0&&H>=40){
     for(let q=0;q<2;q++){
      let wx=x+slot*.13+slot*.32*q,wy=bottom-7-rand(seed+j+q)*9;
      R(i,wx,wy,slot*.37,bottom-wy);R(m,wx,wy,slot*.36,1.1);R(d,wx,wy+1,slot*.26,bottom-wy-1);
      for(let xx=wx+1;xx<wx+slot*.33;xx+=3)
       for(let py=wy+3;py<bottom-1;py+=4.2)R(rand(xx+py)>.46?z:g,xx,py,1,1.7)
     }
    }else{
      R(g,mid-slot*.18,bottom-7,slot*.36,7);R(z,mid-slot*.12,bottom-6,slot*.24,6);R(l,mid-slot*.08,bottom-4,slot*.14,4);
      R(b,mid-slot*.18,bottom-8,slot*.36,.8);
      if(H>36){R(m,mid,cy,1,6);R(z,mid-1,cy+5,2,2)}
    }
    if(!big)light(glow,mid,bottom-4,slot*.59,1.18+Math.sin(phase+time*2+j)*.11);
    if(j>0){R(m,x-1,cy,2,bottom-cy);R(a,x-1,cy,1,bottom-cy);R(i,x-2,cy,4,2);R(b,x-1,cy,2,.7)}
   }
   for(let x of [1,W-5]){post(x,3,4,H-7);R(a,x-1,H*.4,6,2)}
   beam(-.4,0,W+.8,5);beam(-1,H-6,W+2,6);
   rail(4,H-6,W-9,3);
   if(!big&&H>26){R(g,3,H-10,2,4);R(l,3,H-10,1,2);R(z,W-6,H-10,1,3)}
 }
 function floor(W,H,above){
   if(above){
    R(i,2,0,W-4,H*.6+1);R(u,4,1,W-8,H*.5);
    for(let x=3;x<W-5;x+=9){R(d,x,0,3,H*.57);R(m,x,0,1,H*.55);R(g,x+4,H*.42,2,H*.16);R(z,x+4,H*.39,1.2,1.7)}
   }else{
    rail(3,H*.45,W-7,Math.min(5,H*.33));
    if(W>29){R(i,W*.22,H*.45-4,6,4);R(a,W*.22,H*.45-4,6,1);if(W>70)R(i,W*.63,H*.45-6,4,6)}
   }
   let y=H*.44;
   P(i,1,y+3,W-1,y+3,W-7,H,6,H);
   R(u,6,y+4,W-12,H-y-5);
   for(let x=7;x<W-7;x+=15){R(i,x,H-6,5,6);R(m,x+1,H-5,2,3)}
   beam(-1,y,W+2,7)
 }
 function pulley(W,H,seed){
   let x=W/2,y=H/2,r=Math.min(W,H)/2-.8;
   if(world===2&&H>=40){
    P(i,W*.1,0,W*.9,0,W*.81,y,W*.18,y);P(d,W*.2,1,W*.79,1,W*.73,y,W*.27,y)
   }else if(world===0){
    R(i,2,0,W-4,H);post(2,0,6,H);post(W-8,0,6,H);L(d,3,5,4,W-9,H-8);L(d,4,W-6,6,9,H-8)
   }else{
    L(i,4,x,y,4,0);L(i,4,x,y,W-5,0);
   }
   c.save();c.translate(x,y);
   let angle=time*[.32,-.57,.82][world]+seed*.35;
   c.rotate(angle);
   const spokes=r>16?8:6;
   for(let j=0;j<spokes;j++){
    c.rotate(Math.PI*2/spokes);
    R(i,-2.4,-r+1,4.8,r);R(g,-1.7,-r+1,3.2,r);R(z,-1.7,-r+1,1.95,r);if(!big)R(h,-1.65,-r+2,.65,r-5)
   }
   function ring(C,r,s){c.strokeStyle=C;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.lineWidth=s;c.stroke()}
   const weight=r*.13+1.05;
   ring(i,r-weight*.5,weight+1.6);ring(g,r-weight*.5,weight);ring(z,r-weight*.56,weight*.62);
   if(!big)ring(h,r-.9,.7);
   if(r>14)for(let j=0;j<16;j++){
     c.rotate(Math.PI/8);
     if(world===1||world===2){R(i,-2.6,-r-.6,5.2,2.5);R(a,-2,-r,4,1)}
     if(!big){R(g,-.9,-r+1,1.8,2.5);R(h,-.7,-r+1,1,1)}
   }
   D(i,0,0,r*.27);D(z,0,0,r*.22);D(g,0,0,r*.158);D(i,0,0,r*.114);D(b,0,0,r*.066);c.restore();
   if(world!==2&&r>18){L(i,3,1,H-6,x,y,W-1,H-6);L(a,1,1,H-6,x,y,W-1,H-6);D(i,x,y,r*.115);D(z,x,y,r*.071)}
 }
 function flue(W,H){
   const x=W/2;
   let bot=H-7;
   P(i,x-6,4,x+6,4,x+9,bot,x-9,bot);P(m,x-5,4,x+4,4,x+7,bot,x-7,bot);
   P(d,x,6,x+5,6,x+8,bot,x+1,bot);P(a,x-5,8,x-3,8,x-4,bot,x-7,bot);
   for(let y=13;y<bot-3;y+=10){let w=10+6*y/H;R(u,x-w/2,y,w,1.3);R(a,x-w/2+1,y+1,3,.8);if(!big&&H>37)scar(x-1,y+2,6,3)}
   beam(3,bot,18,4.5);beam(1,H-4,W-2,4.5);
   beam(x-8,0,16,5.3);R(i,x-7,4,14,4.5);R(z,x-5,5,9,1.4);R(l,x-4,5,5,1);
   R(i,x-8,8,16,2);R(a,x-7,8,13,.9)
 }
 function lift(W,H){
   let y=(H-19)*(.62+.28*Math.sin(time*.82+phase))+3,x=W/2;
   R(i,x-2,0,4,4);R(i,x-1.1,0,2.2,y);
   if(!big)for(let p=y-1;p>2;p-=4){R(i,x-1.6,p-2,3.2,2.8);R(b,x-1,p-2,1,1.2)}
   R(i,x-5,y,10,16);R(m,x-4,y+1,8,13);R(d,x,y+1,4,13);
   R(b,x-4,y+1,1,12);R(a,x-4,y+1,8,1);R(u,x-4,y+11,8,1.3);R(g,x-4,y+4,8,2);R(z,x-4,y+4,4,1);
   if(!big)scar(x-3,y+7,6,2)
 }
 function roof(W,H){
   let y=H-8;
   P(i,-1,y,W*.19,y-4,W*.33,3,W*.67,3,W*.81,y-4,W+1,y,W-1,y+4,1,y+4);
   P(d,1,y,W*.22,y-4,W*.34,4,W*.63,4,W*.74,y,2,y);
   P(a,1,y,W*.25,y-4,W*.34,4,W*.46,4,W*.32,y);
   let n=Math.round(W/5);
   if(!big)for(let j=1;j<n;j++){let x=j/n;L(i,.7,W*(.33+.34*x),5,W*(.05+.9*x),y)}
   beam(W*.3,0,W*.4,5);beam(-1,y,W+2,6);
   R(u,1,H-2,W-2,2)
 }
 function part(q,pal,above=false,person=false){
   let [X,Y,W,H]=loc(q);tint(q.p<0?pal:q.p);
   phase=(q.x*23+q.y*11)%21;
   c.save();c.translate(X,Y);
   if(q.f){c.translate(W,0);c.scale(-1,1)}
   switch(q.k){
    case 'hall':house(W,H,phase);break;
    case 'deck':floor(W,H,above);break;
    case 'lift':lift(W,H);break;
    case 'wheel':pulley(W,H,phase);break;
    case 'pier':pillar(W,H);break;
    case 'flue':flue(W,H);break;
    case 'roof':roof(W,H);break;
    case 'truss':truss(W,H);break
   }
   if(person&&q.k==='deck'&&!above&&W>=42){
    let along=time*.69+phase*.6;
    drawFolk(c,W*(.52+.37*Math.sin(along)),H*.44,7.3,world,time,true,Math.sign(Math.cos(along)),style,0);
    if(W>61)flag(6,H*.44,.84)
   }
   c.restore()
 }
 return {part,tint,R,P,L,D,light,flag,post,scar,beam,rail}
}
