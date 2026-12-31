// Appendages share a shoulder frame, with the ground (or ceiling) fixed in that frame.
function creatureGait(c,gait,p,t,walk,front){
 c.save();
 const {ink:I,deep:D,dark:K,mid:M,face:F,light:L,rim:W,shade:S,accent:A,bright:B,gold:G,glow:Y}=p;
 const sin=Math.sin,cos=Math.cos,PI=Math.PI,TAU=2*PI,R=Math.round;
 const lit=front?L:M,body=front?F:K,side=front?M:D,dust=front?G:S,flash=front?W:F;
 function P(color,...a){
   c.fillStyle=color;c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(R(a[j]),R(a[j+1]));c.closePath();c.fill();
 }
 function Rct(k,x,y,w=1,h=1){c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
 function line(k,w,...a){
   c.lineWidth=w;c.strokeStyle=k;c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(R(a[j])+.5,R(a[j+1])+.5);c.stroke()
 }
 function bead(x,y,r,accent=false){
   const f=(co,k)=>P(co,x-k,y-k*.5,x-k*.5,y-k,x+k*.55,y-k,x+k,y-.4*k,x+k,y+k*.42,x+k*.32,y+k,x-k*.56,y+k,x-k,y+.35*k)
   f(I,r);f(side,r-1);
   P(body,x-r+1,y-1,x-r*.4,y-r+1,x+r*.55,y-r+1,x+r-1,y,x+1,y+1,x-r+1,y+r*.3);
   Rct(flash,x-r*.45,y-r+1,Math.max(1,r*.7),1);
   if(accent&&r>=4){f(I,r*.45);f(dust,r*.3);Rct(front?Y:M,x-1,y-1)}
 }
 // Tapered ridged chitin plates in the local limb frame.
 function plate(X,Y,x,y,a,b,mark=0){
   const dx=x-X,dy=y-Y,H=Math.hypot(dx,dy),h=H*.37;
   c.save();c.translate(X,Y);c.rotate(Math.atan2(-dx,dy));
   P(I,-a*.6,-1,a*.64,-1,a,h*.76,b,H-1,0,H+1,-b,H,-a,h*.72);
   P(side,-a*.6,1,a*.49,1,a-1,h,b-1,H-1,-b+1,H-2,-a+1,h*.7);
   P(body,-a*.54,1,a*.36,1,a*.44,h-.7,0,H-1,-b+1,H-2,-a+1,h*.8);
   P(lit,-a*.55,1,a*.16,1,-a*.28,h,-b+1,H-4,-a+1,h*.8);
   if(front&&a>3){P(flash,-a*.55,2,-a*.70,h,-b+2,H-6,-a+1,h*.75);Rct(flash,-a+2,h*.85,1,2)}
   if(mark){
     P(I,-a+1,h-2,0,h,a-1,h-3,a-1,h+1,0,h+4,-a+1,h+1);
     P(front?A:S,-a+1,h-1,0,h+1,a-1,h-2,a-1,h,0,h+3,-a+1,h+1);
     Rct(dust,-a+2,h,2);
     if(mark>1){
       P(K,a*.2,h+6,a*.6,h+5,b*.35,H-3,0,H-4);
       Rct(flash,-1,h+5,1,3)
     }
   }
   c.restore()
 }
 // Solve the triangle with a fixed-length upper and lower bone, including the bent return stroke.
 function knee(x,y,X,Y,a,b,dir){
   let u=X-x,v=Y-y,d=Math.hypot(u,v)||.01;
   let h=Math.min(d,(a*a-b*b+d*d)/(2*d)),s=dir*Math.sqrt(Math.max(0,a*a-h*h));
   return [x+(u*h-v*s)/d,y+(v*h+u*s)/d]
 }
 function foot(cycle,stance,phase,lift){
   let u=(t/cycle+phase)%1;
   if(!walk)return [0,0,0];
   let stride=36*cycle*stance;
   if(u<stance)return [stride*.5-u*36*cycle,0,0];
   let q=(u-stance)/(1-stance),arc=sin(PI*q);
   return [-stride*.5+stride*(q*q*(3-2*q)),lift*arc*arc,arc]
 }
 if(gait==='wade'){
   // The feet translate backwards at the same speed as the ground while planted.
   let config=front?[[-28,-63,.0],[16,39,.72]]:[[-14,-28,.50],[25,67,.22]];
   for(let [x0,target,phase] of config){
     let s=x0<0?-1:1,[step,lift,swing]=foot(1.13,.64,phase,13);
     let x=target+step,y=85-lift;
     let X=x0+s*10, Y=(s>0?22:19)+(walk?sin((t/1.13+phase)*TAU)*1.5:sin(t*1.7+x0)*.68);
     let [kx,ky]=knee(X,Y,x,y,32,49,-s);
     if(s>0)ky=Math.max(31,ky);
     plate(x0,6,X,Y,8,5);bead(x0,8,7,true);
     plate(X,Y,kx,ky,6,3,1);bead(X,Y,5);
     plate(kx,ky,x,y,4.7,2);
     P(I,kx-5*s,ky+2,kx+3*s,ky-5,kx+8*s,ky-5,kx+s*3,ky+5,kx-s*2,ky+6);
     P(body,kx-s*4,ky+2,kx+3*s,ky-4,kx+6*s,ky-4,kx+s*2,ky+3,kx,ky+5);
     line(lit,1,kx-3*s,ky+2,kx+3*s,ky-4,kx+5*s,ky-4);
     Rct(side,kx,ky+1,2);
     P(I,x-2,y-2,x+2,y-1,x+6,y+2-swing*3,x-3,y+2);
     Rct(body,x-1,y,3)
   }
 }else if(gait==='cling'){
   const config=front?[[-35,-93,.05,-1],[-13,-34,.55,-1],[15,26,.05,1]]:[[-28,-66,.55,-1],[1,-5,.05,1],[24,64,.55,1]];
   for(let [x0,target,phase,s] of config){
     let [step,lift,swing]=foot(.91,.67,phase,12),x=target+step,y=-71+lift;
     let X=x0+s*11,Y=(x0===24?-36:x0===15?-27:-12)+(walk?sin((t/.91+phase)*TAU)*1.7:Math.cos(t*2+x0));
     let [kx,ky]=knee(X,Y,x,y,38,43,s);
     if(s>0&&kx>35)ky=Math.min(ky,-41);
     plate(x0,3,X,Y,8,6);
     bead(x0,3,7,true);
     plate(X,Y,kx,ky,8,5,2);
     plate(kx,ky,x,y,6,3,1);
     bead(X,Y,6);bead(kx,ky,6,true);
     // Fixed opposed talons open as load transfers to the next tripod.
     c.save();c.translate(x,y);c.scale(s,1);
     const z=4*swing;
     P(I,-1,3,-7,0,-10-z,-5,-11-z,-8,-3-z,-9,-6-z,-6,-3,-4,2,-4,5+z,-7,1+z,-9,10+z,-9,8+z,-3,3,2);
     P(body,-1,1,-6,-1,-9-z,-6,-7-z,-7,-4,-3,1,-3,7+z,-7,8+z,-7,4+z,-2);
     Rct(flash,6+z,-8,2);Rct(dust,-2,-3,4,2);
     c.restore()
   }
 }else if(gait==='fly'){
    const q=t*(walk?4.65:2.55),flap=sin(q),bend=cos(q);
    if(!front){
      // A paired tail acts as a rudder.
      for(let j=0;j<2;j++){
        const d=sin(q-.6+j)*7;
        const x=-137-j*11,y=7+j*19+d;
        P(I,-22,2,-77,5+d*.25,x-2,y-5,x+9,y+8,-103,20+d,-65,17,-28,20);
        P(S,-31,6,-82,8+d*.2,x+1,y-3,x+11,y+7,-96,18+d,-49,17);
        P(A,-41,8,x+4,y-2,-95,13+d,-72,13);
        line(K,2,-33,11,-99,12+d*.44,x+6,y-2);
        line(F,1,-33,10,-99,11+d*.44,x+6,y-3)
      }
    }
    const arr=[];
    // Far wing leads slightly on the upstroke. Vary projected chord near edge-on.
    for(let n=0;n<6;n++){
      const lag=q-n*.075+(front?0:.26),wave=sin(lag);
      let xx=front?[-57,-91,-123,-139,-129,-104][n]:[62,42,18,-6,-30,-49][n];
      let yBase=front?[-17,-14,-8,0,6,11][n]:[-36,-24,-20,-18,-9,-5][n];
      let amp=front?[79,81,75,60,46,22][n]:[59,62,54,49,38,35][n];
      let px=xx-(front?1:-1)*10*cos(lag);
      let py=yBase-wave*amp;
      if(!front&&n<2){
        // Fold the distant primaries behind the cranial shield on the downstroke.
        let fold=Math.max(0,Math.min(1,(py+67)/36));
        px=px*(1-fold)+(n?13:32)*fold
      }
      arr.push([px,py])
    }
    let X=front?-4:7,Y=front?0:-15;
    let EL=front?-29:15,EY=(front?-9:-22)-42*flap;
    let [tx,ty]=arr[0];
    for(let n=4;n>=0;n--){
      let [ax,ay]=arr[n],[bx,by]=arr[n+1];
      let k=.89,mx=EL+((ax+bx)/2-EL)*k,my=EY+((ay+by)/2-EY)*k;
      P(I,X,Y,EL,EY,ax,ay,mx,my,bx,by,X-10,Y+2);
      let hue=front?(flap>-.12?A:S):(flap>-.2?S:D);
      P(hue,X-5,Y,EL,EY,ax+(EL-ax)*.05,ay+(EY-ay)*.05,mx+(EL-mx)*.04,my+(EY-my)*.04,bx+(EL-bx)*.05,by+(EY-by)*.05);
      let ex=EL+(ax-EL)*.81,ey=EY+(ay-EY)*.81;
      P(front?B:A,EL,EY,ex,ey,ex+(bx-ax)*.28,ey+(by-ay)*.28);
      P(front?S:D,EL,EY,mx+(bx-mx)*.7,my+(by-my)*.7,bx,by);
      line(I,2,EL,EY,bx,by);
      line(front?G:M,1,EL,EY,bx+(EL-bx)*.09,by+(EY-by)*.09);
      Rct(flash,ex,ey,2,2);
      line(I,1,ax,ay,mx,my,bx,by);
    }
    plate(X,Y,EL,EY,7,5,1);plate(EL,EY,tx,ty,5,1.3);
    bead(EL,EY,4,true);bead(X,Y,6,true)
 }else if(gait==='coil'&&front){
    const T=[];
    // A travelling ventral wave rolls onto the substrate. Raised tip remains articulated.
    function sample(u){
      let x=-151+u*179;
      let phase=TAU*(x+(walk?t*36:0))/63;
      let a=Math.min(1,u*2.7),d=Math.max(0,(u-.72)/.28);
      const rad=1+11*Math.min(1,u*1.7),y=42-rad-(.5+.5*cos(phase))*(walk?10:4)-(1-a)*(24+sin(5*u+t*2)*8)-d*d*22;
      return [x,y,rad]
    }
    for(let v=0;v<=48;v++)T.push(sample(v/48));
    const side=(o,start=0,end=48)=>{
     let A=[];
     for(let v=start;v<=end;v++){let [x,y,r]=T[v];A.push(x,y+o*r)}
     return A
    };
    function band(k,hi,lo){
      let A=side(hi);
      for(let v=48;v>=0;v--){let [x,y,r]=T[v];A.push(x,y+lo*r)}
      P(k,...A)
    }
    band(I,-1,1);band(D,-.82,.88);band(M,.21,.56);band(K,-.8,.26);
    for(let v=0;v<48;v+=2){
      let [x,y,r]=T[v],[x1,y1,r1]=T[v+2],x2=x1+Math.min(3,r*.4);
      P(I,x,y-r,x1,y1-r1,x2,y1-r1*.41,x1-1,y1+2,x+1,y);
      P(F,x+1,y-r+1,x1-1,y1-r1+1,x2-1,y1-r1*.4,x1-2,y1,x+1,y-1);
      P(L,x+1,y-r+1,x1-2,y1-r1+1,x+1,y-r*.56);
      line(I,1,x,y+1,x+2,y+r*.5,x,y+r*.83);
      if(r>5){
        P(v%6===0?A:M,x+2,y-2,x1-1,y1-r1*.73,x1,y1-4,x1-2,y1);
        Rct(v%6===0?B:W,x+2,y-r+1,3);
        Rct(G,x+1,y+r*.45,3)
      }
    }
    const [x,y]=T[48];bead(x-1,y,8,true);
    for(let j=2;j<=9;j+=3){
      let [x,y,r]=T[j];
      P(I,x,y-r,x-5,y-r-7,x+3,y-r+2);
      P(A,x,y-r,x-3,y-r-5,x+2,y-r+1)
    }
 }
 c.restore()
}
