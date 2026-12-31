function kitKiln(c,part,p,t,v){
  c.save();
  const {ink:I,deep:D,dark:K,mid:M,face:F,light:L,rim:R,trim:G,shade:S,accent:A,bright:B,glow:W}=p;
  const r=Math.round, sin=Math.sin;
  const b=(C,x,y,w=1,h=1)=>{c.fillStyle=C;c.fillRect(r(x),r(y),r(w),r(h))};
  const poly=(C,...xy)=>{
    c.fillStyle=C;c.beginPath();c.moveTo(xy[0],xy[1]);
    for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);
    c.closePath();c.fill();
  };
  const disc=(C,x,y,a)=>{c.fillStyle=C;c.beginPath();c.arc(x,y,a,0,6.284);c.fill()};
  const bar=(x,y,w,h,top=F)=>{
    b(I,x,y,w,h);b(K,x+1,y+1,w-2,h-2);b(top,x+1,y+1,w-2);b(M,x+1,y+2,Math.floor(w*.4),h-3);
    b(L,x+1,y+1,Math.floor(w*.36));if(h>=5){for(let j=2;j<w-2;j+=7)b(j%2?I:G,x+j,y+3)}
  };
  const pipe=(x,y,w,h)=>{
    b(I,x,y,w,h);b(K,x+1,y+1,w-2,h-2);b(M,x+1,y+1,Math.ceil(w/3),h-2);b(L,x+1,y+1,1,h-2)
  };
  if(part==='post'){
    // Hydraulic press, with the brighter metal stroking through its sleeve.
    const lift=r(3*sin(t*1.35+v*1.8));
    b(I,-10,-61,20,60);
    for(let sign of [1,-1]){
      c.save();c.scale(sign,1);
      pipe(9,-60,5,55);
      poly(I,8,-61,23,-61,21,-53,12,-44,8,-44);
      poly(K,11,-59,21,-59,18,-54,11,-47);
      poly(F,13,-57,19,-57,13,-50);
      poly(I,6,-18,12,-18,20,-7,21,-4,5,-4);
      poly(M,11,-16,18,-6,9,-6);
      if(v===2||v===3){pipe(15,-49,4,36);b(G,16,-44,1,6);b(I,14,-27,6,3);b(M,14,-27,5)}
      for(let y=-46;y<=-14;y+=14){b(I,9,y,6,3);b(G,10,y+1,2)}
      c.restore()
    }
    pipe(-7,-57,14,39);b(F,-6,-55,6,32);b(R,-5,-55,1,33);b(G,2,-54,1,31);
    pipe(-9,-54,18,11+lift);bar(-11,-45+lift,22,6);
    b(I,-10,-36+lift,20,8);b(D,-8,-35+lift,16,5);
    for(let j=0;j<3;j++){b(j===1?B:A,-6+5*j,-34+lift,3,3);b(W,-6+j*5,-34+lift,2)}
    pipe(-10,-27,20,23);bar(-12,-27,24,5);
    b(I,-5,-20,11,11);b(K,-4,-19,8,9);
    for(let j=0;j<3;j++){b(I,-4,-18+3*j,8);b(M,-4,-17+3*j,7)}
    bar(-16,-10,32,5);bar(-22,-6,44,6);bar(-24,-64,48,6);bar(-16,-59,32,5);
  }else if(part==='home'){
    function stack(x,y,w,smoking){
      if(smoking){
        c.save();const alpha=c.globalAlpha;
        for(let q=0;q<7;q++){
          const a=(q/7+t*.61+v*.22)%1;
          const cx=x+w/2+6*a*a+sin(t*3+a*11)*a*1.5;
          const cy=y-(48+y)*a;
          c.globalAlpha=alpha*(1-a)*.64;
          b(D,cx-1-a*2,cy,3+4*a,2+1.5*a);
        }
        c.restore();
      }
      pipe(x,y,w,-y-14);
      b(S,x+2,y+2,w-4,2);b(B,x+2,y+2,w-5);
      bar(x-1,y-1,w+2,3);
      if(y<-34){b(I,x-1,y+6,w+2,2);b(M,x,y+6,w)}
    }
    // Capped flues and a raised central socket.
    if(v&1)c.scale(-1,1);
    stack(-25,v===3?-45:-38,7,v!==3);
    stack(-16,v===3?-39:-43,6,v===3);
    if(v!==2)stack(19,v===1?-42:-36,8,true);
    pipe(-8,-43,16,19);bar(-7,-45,14,5,G);
    b(I,-5,-39,10,7);b(S,-4,-38,8,5);for(let n=0;n<3;n++)b(B,-3+3*n,-37,1,4);
    if(v===2){pipe(11,-36,12,16);bar(10,-36,14,4)}
    // Squared hull with chamfered shoulders.
    const top=v===3?-28:-30;
    poly(I,-32,-3,-32,-18,-27,-25,-14,-25,-11,top,10,top,15,-26,25,-26,31,-18,31,-4,27,-1,-27,-1);
    poly(M,-30,-16,-26,-23,-13,-23,-10,top+2,10,top+2,14,-24,24,-24,29,-17,29,-5,-30,-5);
    poly(K,-12,top+4,11,top+4,16,-21,29,-18,29,-4,-18,-4);
    bar(-13,top-2,26,5);
    bar(-29,-25,16,4);bar(13,-26,14,4);
    b(I,-31,-20,61,17);
    b(D,-29,-19,57,15);
    function fire(x,y,w,H,n){
      b(I,x,y,w,H);
      b(K,x+1,y+1,w-2,H-1);b(G,x+1,y+1,w-2);
      poly(I,x+2,y+H,x+2,y+5,x+5,y+2,x+w-5,y+2,x+w-2,y+5,x+w-2,y+H);
      const Wd=w-6;
      b(S,x+3,y+5,Wd,H-6);b(D,x+4,y+4,Wd-2,4);
      for(let k=0;k<Wd;k++){
        let shape=sin(k/Wd*3.14),f=1+shape*(H*.53+1.9*sin(t*6+k*2.7+n));
        let height=Math.max(2,r(f));
        b(A,x+3+k,y+H-height-1,1,height);b(B,x+3+k,y+H-r(height*.52)-1,1,r(height*.52));
      }
      b(W,x+4,y+H-3,Wd-2,2);b(G,x+1,y+H-1,w-2);
      for(let k=0;k<3;k++){
        let h=(t*.92+k*.32+n*.3)%1;
        b(k===1?B:W,x+4+(k*3+n)%(Wd-2),y+H-5-h*7)
      }
      b(M,x+1,y+4,1,H-6);b(F,x+1,y+5,1,3)
    }
    function grille(x,y,w,H){
      pipe(x,y,w,H);b(I,x+2,y+2,w-4,H-4);
      for(let k=3;k<H-2;k+=3){b(k===3?A:M,x+3,y+k,w-6);b(G,x+3,y+k,2)}
    }
    if(v===0){
      grille(-29,-19,13,16);
      fire(-14,-24,27,21,0);
      grille(15,-19,13,16)
    }else if(v===1){
      fire(-29,-18,14,15,1);fire(-13,-23,18,20,2);fire(7,-20,21,17,3)
    }else if(v===2){
      grille(-29,-19,10,16);fire(-18,-23,16,20,1);fire(-1,-23,16,20,2);grille(16,-19,12,16)
    }else{
      fire(-28,-20,21,17,0);grille(-5,-23,13,20);fire(10,-20,18,17,2)
    }
    for(let x of [-32,28]){
      pipe(x,-19,5,15);b(G,x+1,-16,3);b(I,x,-10,5);b(A,x+2,-9,2,3)
    }
    bar(-33,-5,66,5);b(D,-23,-2,15);b(D,7,-2,16);
    for(let x=-28;x<28;x+=7)b(x%2?G:K,x,-4,2,2)
  }else if(part==='device'){
    // The torque arm stays fixed while the exposed drive wheel turns.
    poly(I,-3,1,-9,-18,8,-18,4,1);poly(M,-2,0,-6,-16,5,-16,2,0);
    b(G,-2,-9,1,9);
    disc(I,0,0,3.8);disc(G,0,0,2.4);disc(D,0,0,1.3);
    c.translate(0,-17);
    c.rotate(t*(.42+.069*v)*(v%2?-1:1)+v);
    const count=v%2?8:10;
    for(let q=0;q<count;q++){
      c.rotate(2*Math.PI/count);
      b(I,-2,-13,4,5);b(G,-1,-12,2,4);b(L,-1,-12,2)
    }
    disc(I,0,0,11.3);disc(G,0,0,10.1);disc(L,0,0,8.9);disc(D,0,0,8);
    for(let q=0;q<6;q++){
      c.rotate(Math.PI/3);b(G,-1,-9,2,9);b(R,-1,-9,1,6);b(I,0,-10)
    }
    disc(I,0,0,4.6);disc(F,0,0,3.7);disc(S,0,0,2.5);disc(B,0,0,1.6);b(W,-1,-1)
  }else if(part==='drop'){
    const y=16+r(4*sin(t*.9+v)),ch=(x,n)=>{
      b(I,x-1,0,2,n);
      for(let j=n-2;j>1;j-=4){b(I,x-2,j-1,4,3);b(G,x-1,j-1,1,2);b(M,x,j)}
    };
    if(v%2){
      ch(0,y);
      poly(I,-4,y-2,4,y-2,8,y+5,6,y+12,1,y+16,-3,y+16,-8,y+9,-8,y+5);
      poly(M,-3,y,3,y,5,y+5,4,y+11,0,y+14,-5,y+10,-6,y+5);
      poly(K,1,y,4,y+2,6,y+6,3,y+12,0,y+14);
      b(L,-3,y+2,1,6);bar(-7,y+6,14,4,G);b(B,-1,y+10,2,3)
    }else{
      ch(-8,y+4);ch(8,y+4);b(I,-10,0,20,2);b(G,-8,0,16);
      poly(I,-11,y+4,-5,y-2,4,y-2,11,y+4);
      poly(F,-9,y+3,-5,y,3,y,5,y+3);
      bar(-12,y+3,24,5,G);bar(-10,y+8,20,6);b(I,-6,y+13,12,2);
      b(A,-3,y+8,6,4);b(B,-2,y+8,4,2)
    }
  }
  c.restore()
}
