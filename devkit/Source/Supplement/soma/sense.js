// Neck and grip use distinct local origins so that either can change independently.
function creatureHead(c,head,p,t=0,walk=false){
  c.save();
  const {ink:I,deep:D,dark:K,mid:M,face:F,light:L,rim:W,shade:S,accent:A,bright:B,gold:G,glow:Y}=p;
  const R=Math.round,s=Math.sin;
  const poly=(f,...v)=>{c.fillStyle=f;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(R(v[j]),R(v[j+1]));c.closePath();c.fill()};
  const line=(f,w,...v)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(R(v[j])+.5,R(v[j+1])+.5);c.stroke()};
  const pixel=(f,x,y,w=1,h=1)=>{c.fillStyle=f;c.fillRect(R(x),R(y),w,h)};
  const disc=(f,x,y,r)=>{c.fillStyle=f;c.beginPath();c.arc(R(x),R(y),r,0,Math.PI*2);c.fill()};
  const blink=(d=0)=>Math.max(0,1-Math.abs((t+d)%4.4-3.85)/.115);
  const a=s(1.71*t),breath=s(t*2.35)+(walk?.75*s(6*t):0);
  c.translate(0,R(breath*.65));
  // Flexible collar enclosed by cheek scales.
  poly(I,-9,-8,3,-11,15,-8,19,6,6,13,-8,9);
  poly(K,-8,-6,3,-9,10,-7,7,9,-7,7);
  for(let n=-7;n<5;n+=4){poly(M,n,-6,n+3,-6,n+2,7,n,6);pixel(L,n,-5,2,2)}
  if(head==='lens'){
    poly(I,-8,-7,1,-16,12,-20,22,-18,31,-12,39,-4,40,1,29,1,24,7,16,12,4,13,-6,9,-9,3);
    poly(M,-6,-6,3,-14,19,-14,31,-10,38,-1,26,0,23,5,14,10,5,11,-6,7);
    poly(F,-6,4,8,-2,23,-4,30,-1,20,5,10,9,3,7);
    poly(K,-7,3,4,7,14,9,8,11,-5,8);
    disc(K,13,-1,10);disc(L,13,-1,8.75);disc(G,13,-1,8);disc(I,13,-1,7.15);
    c.save();c.translate(13,-1);
    c.beginPath();c.arc(0,0,6.85,0,6.29);c.clip();c.fillStyle=D;c.fillRect(-8,-8,16,16);
    c.translate(R(1.5+1.05*s(1.5*t)),R(.65*s(1.3*t)));
    disc(I,0,0,6);pixel(W,1,-4,3,2);pixel(Y,0,-3,2,2);pixel(W,-2,-1);pixel(M,3,3,2);c.restore();
    // Sliding translucent lower eyelid.
    const shut=R(14*blink());
    if(shut>0){c.save();c.beginPath();c.arc(13,-1,7.5,0,6.3);c.clip();pixel(M,5,6-shut,16,15);pixel(I,5,6-shut,16);c.restore()}
    poly(I,-8,-7,1,-16,12,-20,22,-18,31,-12,39,-4,40,0,28,-1,22,-3,17,-8,11,-9,5,-6,1,-3,-5,-3);
    poly(F,-6,-8,1,-14,12,-18,22,-16,30,-11,38,-2,27,-3,22,-5,17,-10,10,-11,5,-8,0,-5,-5,-5);
    poly(L,-6,-8,2,-14,12,-18,21,-16,30,-10,13,-14,6,-13);
    poly(W,-1,-12,11,-18,20,-16,11,-16,4,-13);poly(M,15,-14,22,-13,36,-4,30,-4,20,-10);
    line(W,1,-4,-6,4,-7,11,-12,17,-11,24,-5,35,-3);
    pixel(A,4,-13,3,2);pixel(A,9,-15,2,2);pixel(S,1,-11,2);pixel(A,8,-12);pixel(B,12,-16,2);
    line(F,1,2,6,6,8,13,9,17,7);pixel(W,5,7,3);
  }else if(head==='stalks'){
    // Separate vergence and lid phases avoid a rigid telescope effect.
    for(let j=0;j<2;j++){
      const sign=j?1:-1,x0=14+sign*7,X=R(x0+7+sign*9+4*s(t*1.35+j*2.9)),y=R(-34+sign*4+3*s(t*1.4+j));
      let mid=R((X+x0)*.5)-3;
      poly(I,x0-5,-6,mid-3,-20,X-3,y,X+3,y+1,mid+4,-19,x0+4,0);
      poly(j?M:K,x0-3,-7,mid-1,-20,X-2,y+2,X+1,y+1,mid+2,-19,x0+2,-5);
      line(j?L:F,1,x0-2,-7,mid-1,-20,X-1,y+4);
      pixel(I,mid-3,-20,7,3);pixel(G,mid-2,-20,4,2);pixel(L,mid-2,-20,2);
      disc(I,X,y,8.5);disc(j?F:M,X,y,7.3);disc(S,X+1,y+1,6.1);
      const ox=X+1+R(1.5*s(t*2.1+j)),oy=y+R(s(t*2+j*.81)),e=1-.93*blink(j*.25);
      c.save();c.translate(ox,oy);c.scale(1,e);disc(B,0,0,5);disc(G,1,0,4);disc(I,1,0,3.3);pixel(W,1,-2,2);pixel(Y,-1,-1);c.restore();
      line(W,1,X-6,y-3,X-2,y-6,X+2,y-6);pixel(A,X-8,y,3)
    }
    poly(I,-8,-5,6,-11,17,-10,21,-14,29,-11,35,-4,32,5,17,12,2,12,-5,8);
    poly(M,-6,-4,7,-9,16,-7,23,-11,29,-9,33,-4,30,4,17,10,3,10,-4,6);
    poly(F,-6,-4,6,-9,15,-7,24,-11,30,-8,32,-4,20,1,8,2);
    poly(L,2,-6,6,-9,16,-7,24,-11,30,-8,24,-8,15,-5);
    poly(K,15,4,32,-2,30,3,20,6);pixel(W,24,-10,4);
    for(let n=0;n<3;n++)line(n===1?S:A,2,1+n*4,-2,4+n*4,4);
    line(W,1,18,0,26,-4,31,-4);
  }else if(head==='veil'){
    // Three independently moving, fluted pinnae around a dark acoustic meatus.
    poly(I,-8,-8,1,-14,17,-12,25,-5,25,5,19,11,7,14,-8,6);
    poly(F,-6,-7,2,-12,17,-10,23,-4,17,8,7,11,-6,5);
    for(let j=0;j<3;j++){
      c.save();c.translate(13,1);c.rotate([-.98,-.45,.16][j]+s(t*2.6+j)*.06);
      let h=[38,40,31][j], k=j===0?S:A;
      poly(I,-5,-6,h*.5,-12,h-7,-11,h,-8,h,3,h-6,9,h*.5,10,5,7,-5,4);
      poly(j===2?F:M,0,-6,h*.5,-10,h-6,-10,h-2,-6,h-2,2,h-7,7,h*.6,8,0,4);
      poly(k,3,-4,h*.58,-8,h-8,-7,h-4,-3,h-4,2,h-7,6,h*.62,6,1,4);
      for(let m=-1;m<=1;m++){line(m?B:G,1,6,0,h*.61,m*4,h-6,m*5);pixel(Y,h-7,m*5)}
      for(let n=0;n<3;n++){const q=R(h*.4+6*n);line(S,1,q,-6,q+2,-3,q+2,3,q,6)}
      line(L,1,6,-8,h*.5,-10,h-6,-10,h-3,-7);c.restore()
    }
    poly(I,-8,-7,2,-11,13,-8,18,-2,17,6,11,11,1,11,-6,7);
    poly(F,-6,-6,3,-9,11,-7,16,-2,14,6,10,9,4,9,-5,4);
    poly(L,-5,-6,3,-9,11,-7,5,-6,-6,0);
    for(let j=0;j<3;j++){line(K,2,1+4*j,-4+j,5+3*j,3,4+3*j,6);pixel(G,3+j*3,-3)}
  }else{
    // Feathered feelers with illuminated sensilla.
    for(let j=0;j<2;j++){
      const x0=j?17:5,X=R((j?42:-3)+a*4),end=j?-39:-43,tip=R(end+s(t*1.8+j)*2);
      let prev;
      for(let n=0;n<=9;n++){
        const f=n/9,x=R(x0+(X-x0)*f-(j?-1:1)*4*Math.sin(f*3.14)),y=R(-11+(tip+11)*f),len=R(2+7*Math.sin(f*3));
        if(prev)line(I,3,...prev,x,y);
        if(n>0&&n<9){
          for(let sign of [-1,1]){
            const ex=x+sign*len,ey=y-4+(j?sign*3:0);
            line(I,2,x,y,ex,ey);line(j?G:A,1,x,y,ex,ey);pixel(n%2?Y:B,ex,ey,2,1)
          }
        }
        pixel(G,x,y);prev=[x,y]
      }
      disc(I,X,tip,3.5);disc(B,X,tip,2.4);pixel(Y,X-1,tip-1,2,2);
    }
    poly(I,-9,-8,-4,-15,9,-19,20,-16,29,-11,36,0,31,9,25,9,19,14,5,13,-6,6);
    poly(K,-7,-8,-3,-13,10,-17,21,-14,29,-9,34,0,29,7,23,7,19,12,5,10);
    poly(I,4,-4,23,-10,33,-2,29,6,18,8);
    poly(M,-9,-6,-4,-14,10,-18,23,-13,33,-4,18,-5,10,1,2,3);
    poly(F,-7,-8,-2,-14,10,-17,21,-13,30,-6,16,-10,9,-6);
    line(W,1,-4,-11,5,-16,11,-16,20,-12);line(D,1,10,-17,15,-13,16,-10,13,-7);
    poly(S,-6,1,4,2,13,0,19,8,16,12,5,10);poly(A,-3,2,3,3,12,1,16,7,7,7);
    for(let j=0;j<5;j++){let x=[18,24,30,21,27][j],y=j<3?-2:3;disc(j%2?B:G,x,y,j===2?1.6:2.1);pixel(Y,x,y-1,1,2)}
    line(L,1,14,-2,19,-6,29,-5);pixel(W,16,-5,4)
  }
  c.restore()
}

function creatureGrip(c,grip,p,t=0,walk=false){
  c.save();
  const {ink:I,deep:D,dark:K,mid:M,face:F,light:L,rim:W,shade:S,accent:A,bright:B,gold:G,glow:Y}=p;
  const R=Math.round,s=Math.sin;
  const poly=(f,...v)=>{c.fillStyle=f;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(R(v[j]),R(v[j+1]));c.closePath();c.fill()};
  const line=(f,w,...v)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(R(v[j])+.5,R(v[j+1])+.5);c.stroke()};
  const pixel=(f,x,y,w=1,h=1)=>{c.fillStyle=f;c.fillRect(R(x),R(y),w,h)};
  const disc=(f,x,y,r)=>{c.fillStyle=f;c.beginPath();c.arc(R(x),R(y),r,0,6.284);c.fill()};
  c.lineCap='round';c.lineJoin='round';
  for(let j=0;j<2;j++){
    const far=j===0,phase=t*1.65+j*2.5,T=s(phase),U=s(phase*1.72),swing=walk?2*s(t*6.2+j*3):0;
    const face=far?M:F,lit=far?F:L,edge=far?M:W,shadow=far?D:K;
    const joint=(x,y,n=5)=>{disc(I,x,y,n);disc(shadow,x,y,n-1);disc(j?A:S,x,y,n-2);pixel(far?G:W,x-1,y-1,2,1)};
    const limb=(x,y,X,Y,r)=>{
      line(I,r+2,x,y,X,Y);line(shadow,r,x,y,X,Y);
      line(face,r*.66,x,y-1,X,Y-1);line(lit,1,x,y-2,X,Y-2)
    };
    if(grip==='tendril'){
      let nodes=[];
      const curl=(a,b,d,f,r0,r1)=>{
        for(let n=0;n<16;n++){
          let k=n/16,q=1-k,v=[0,1].map(m=>q*q*q*a[m]+3*q*q*k*b[m]+3*q*k*k*d[m]+k*k*k*f[m]);
          nodes.push([...v,r0*(1-k)+r1*k])
        }
      };
      if(far){
        const lift=R(4*T+swing);
        curl([3,5],[21,0],[34,32+lift],[53,20+lift],9,5);
        curl([53,20+lift],[72,8+lift],[76,3+lift],[86,10+lift],5,3);
        curl([86,10+lift],[96+U*4,19+lift],[79,24+lift],[81+U*4,15+lift],3,1.3)
      }else{
        const y=42+T*3+swing;
        curl([0,2],[20,3],[21,y],[43,y],10,5);
        curl([43,y],[63,y],[61+U*4,y-15],[54+U*3,y-14],5,2.8);
        curl([54+U*3,y-14],[47+U*3,y-13],[48+U*3,y-4],[53+U*3,y-7],2.8,1)
      }
      // Vary the width continuously along the arc, even through the tip.
      for(let [k,clr] of [[0,I],[1,shadow],[2,face],[3,lit]]){
        let xy=[];
        for(let n=0;n<nodes.length;n++){
          let [x,y,r]=nodes[n];if(k===3&&r<3)break;
          const radius=[(r+2.7)/2,(r+.15)/2,r*.37,Math.max(.5,r*.1)][k];
          const delta=[0,0,-r*.09,-r*.23][k];xy.push([x,y+delta,radius])
        }
        c.beginPath();for(let [x,y,r] of xy){c.moveTo(x+r,y);c.arc(x,y,r,0,6.284)}
        c.fillStyle=clr;c.fill()
      }
      for(let n=6;n<24;n+=4){let [x,y,r]=nodes[n];disc(S,x,y+r*.35,1.6);pixel(B,x,y+r*.35)}
    }else if(grip==='pincer'){
      const x=far?48:30,y=far?15+T*2:36+T*2;
      limb(2,5,x-16,y+5,9);limb(x-16,y+5,x+6,y,8);joint(x-16,y+4,6);
      c.save();c.translate(x,R(y+swing*.5));c.scale(far?.98:1,far?.76:1);
      c.rotate(far?-.09:.045);
      // The lower blade moves independently around the fulcrum.
      c.save();c.translate(9,4);c.rotate(.06+.13*U);
      poly(I,-5,1,3,-5,22,3,31,4,40,0,35,7,26,11,10,12,0,9);
      poly(shadow,-2,1,4,-3,22,5,31,6,35,4,29,8,15,10,3,8);
      poly(face,2,0,23,5,33,5,25,8,14,8,7,5);
      for(let n=0;n<3;n++)poly(I,12+n*6,3+n,16+n*6,3+n,15+n*6,n);
      c.restore();
      poly(I,-6,-2,0,-12,12,-16,28,-13,41,-7,48,-1,32,-3,21,0,15,7,1,10,-6,7);
      poly(shadow,-4,-2,1,-10,14,-14,28,-11,42,-3,31,-5,19,-2,13,5,2,8,-4,6);
      poly(face,-3,-3,1,-10,12,-14,27,-12,39,-6,30,-7,12,-1,4,4);
      poly(lit,1,-9,12,-14,27,-12,34,-8,15,-11,7,-7);
      line(edge,1,5,-10,12,-13,23,-12);
      line(j?A:S,3,2,-4,12,-8,21,-8);
      line(shadow,1,21,-11,25,-7,24,-5);
      line(G,1,16,0,24,-4,33,-5);joint(5,3,5);c.restore()
    }else if(grip==='digits'){
      const x=far?68+U*4:46+T*4,y=far?14+T*3+swing:36+U*3+swing;
      const ex=far?27:16,ey=far?20+T*4:37+T*3;
      limb(0,4,ex,ey,7);limb(ex,ey,x-8,y-3,5);joint(ex,ey);
      line(shadow,2,ex+3,ey+4,x-9,y+1);
      joint(x-8,y-3,4);
      for(let f=-1;f<=1;f++){
        let dx=x+12+(1-Math.abs(f))*6,dy=y+f*(9+2*U)+f;
        const tipX=dx+5+3*s(phase*1.23+f),tipY=dy+4-f*4;
        line(I,4,x,y,dx,dy,tipX,tipY);line(face,2,x,y,dx,dy,tipX,tipY);
        disc(shadow,dx,dy,2.4);pixel(G,dx,dy-1,2,2);pixel(lit,tipX,tipY,2,2)
      }
      poly(I,x-10,y-5,x+2,y-6,x+8,y,x+1,y+5,x-8,y+2);
      poly(face,x-8,y-4,x+2,y-4,x+5,y,x,y+3,x-7,y+1);
      line(lit,1,x-5,y-3,x+1,y-3);pixel(A,x,y,3,2)
    }else{
      const x=far?74+T*3:36+U*4,y=far?20+U*3+swing:38+T*3+swing;
      limb(0,4,x*.49,y-5,10);limb(x*.49,y-5,x,y-8,8);joint(x*.49,y-5);
      c.save();c.translate(R(x),R(y));c.rotate(far?-.23+.1*T:.11+.09*U);
      poly(I,-22,4,-17,-3,-10,-6,-5,-11,6,-12,13,-5,20,-3,23,4,19,9,8,11,-12,10,-20,7);
      poly(face,-19,3,-14,-3,-8,-4,-3,-10,6,-10,10,-4,19,-1,20,4,5,7,-15,5);
      poly(lit,-18,1,-7,-4,-2,-9,4,-9,1,-3,-9,0);
      for(let k=-1;k<=1;k++){line(shadow,2,k*4,-6,k*13,1);line(j?A:S,1,k*4-1,-6,k*13-1,1)}
      poly(I,-21,3,-9,-1,12,-1,21,3,18,8,8,11,-12,9,-19,7);
      poly(j?A:S,-19,4,-10,1,11,1,18,4,15,7,8,9,-12,8);
      for(let n=-2;n<=2;n++){
        disc(S,n*7,5,3);disc(G,n*7,5,2);pixel(s(t*3+n)>.1?Y:B,n*7-1,4,3,2)
      }
      c.restore()
    }
  }
  jointBase();
  function jointBase(){
    poly(I,-6,0,-2,-3,7,-2,13,3,8,12,1,10,-4,6);
    poly(K,-4,1,-1,-2,7,0,10,3,7,10,2,8);
    poly(F,-4,1,1,-2,8,1,6,7,0,5);line(L,1,-2,0,1,-1,6,1)
  }
  c.restore()
}
