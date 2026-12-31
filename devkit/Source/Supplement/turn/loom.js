// Nomads of the Loom. All dimensions are local to the joint.
function kitLoom(c,part,p,t=0,v=0){
  c.save();
  const {ink:I,deep:D,dark:K,mid:M,face:F,light:L,rim:W,trim:G,shade:S,accent:A,bright:B,glow:Y}=p;
  const R=Math.round, sin=Math.sin, q=t*2+v*1.73, wave=sin(q);
  const rec=(k,x,y,w=1,h=1)=>{c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))};
  const line=(k,...a)=>{
    c.strokeStyle=k;c.lineWidth=1;c.beginPath();c.moveTo(R(a[0])+.5,R(a[1])+.5);
    for(let i=2;i<a.length;i+=2)c.lineTo(R(a[i])+.5,R(a[i+1])+.5);
    c.stroke()
  };
  const poly=(k,...a)=>{
    c.beginPath();c.moveTo(R(a[0]),R(a[1]));
    for(let i=2;i<a.length;i+=2)c.lineTo(R(a[i]),R(a[i+1]));
    c.closePath();c.fillStyle=k;c.fill()
  };
  const mirror=fn=>{for(let dir of [-1,1]){c.save();c.scale(dir,1);fn(dir);c.restore()}};
  const cuff=(x,y,n)=>{
    rec(I,x-n,y,2*n,4);rec(G,x-n+1,y+1,2*n-2,2);
    rec(L,x-n+1,y+1,n-1);rec(K,x+n-2,y+2,1);rec(W,x-n+2,y+1)
  };
  const silk=(x,y,n,angle,k)=>{
    const dx=R(2.2*sin(q+angle));
    line(I,x,y,x,y+2,x+dx,y+n);
    line(k,x-1,y+1,x-1,y+3,x-1+dx,y+n-1);
    rec(G,x-1,y,2);rec(Y,x-1,y)
  };
  c.lineCap='square';c.lineJoin='round';
  if(part==='post'){
    // A hollow central spindle inside a pair of crossed wicker arms.
    mirror(s=>{
      line(I,26,-64,21,-53,13,-44,5,-39);
      line(I,21,-64,17,-53,10,-45,5,-43);
      line(I,19,-1,15,-11,11,-18,4,-24);
      if(v%2===1)line(D,23,-1,19,-12,10,-21,5,-25);
      poly(I,0,-29,3,-36,10,-48,14,-58,17,-61,18,-57,13,-45,5,-32);
      poly(s<0?F:M,2,-32,7,-44,15,-58,12,-46,6,-36);
      poly(I,0,-33,6,-28,13,-16,17,-5,13,-7,8,-17);
      poly(s<0?L:M,2,-30,6,-26,13,-13,15,-8,12,-11);
      line(G,13,-54,16,-53);line(G,11,-15,14,-16);
      rec(I,19,-62,3,4);rec(G,20,-61,1,2)
    });
    rec(I,-2,-62,4,58);rec(M,-1,-60,2,54);rec(L,-1,-55,1,44);
    // Straight faceted braids interrupted by gold bindings.
    for(let cy of [-47,-17]){
      mirror(s=>{
        poly(I,0,cy-14,4,cy-12,9,cy-3,9,cy+3,4,cy+12,0,cy+14,5,cy+3,5,cy-3);
        poly(s<0?L:F,2,cy-12,8,cy-3,8,cy+2,2,cy+12,6,cy+2,6,cy-3);
        line(K,2,cy-8,6,cy-3,1,cy+4);
        line(G,5,cy-4,9,cy-4);line(G,5,cy+4,9,cy+4)
      });
    }
    rec(I,-22,-64,44,3);rec(F,-20,-64,40);rec(K,-14,-61,28,2);
    rec(I,-17,-4,34,4);rec(M,-15,-3,30,2);rec(L,-11,-3,17);
    for(let y of [-61,-7])cuff(0,y,8);
    cuff(0,-36,6);cuff(0,-30,5);
    poly(I,0,-43,6,-33,0,-21,-6,-33);poly(S,0,-41,4,-33,0,-23,-4,-33);
    poly(A,0,-40,1,-29,0,-25,-4,-33);poly(G,0,-36,2,-33,0,-30,-2,-33);rec(W,-1,-34,1,2)
  }else if(part==='home'){
    // A basket body, with a different weaving rhythm in each bay.
    poly(I,-26,-25,26,-25,23,-11,18,-5,10,-2,-10,-2,-18,-5,-23,-11);
    poly(K,-24,-23,24,-23,21,-11,16,-6,-16,-6,-21,-11);
    poly(F,-23,-22,5,-22,9,-7,-15,-7,-20,-11);
    poly(M,-21,-19,18,-20,17,-11,-17,-11);
    for(let j=0;j<4;j++){
      const y=-18+j*3,w=21-j;
      rec(j%2?K:M,-w,y,w*2,2);rec(j%2?M:F,-w,y,w,1);
      for(let x=-w+(j%2)*2;x<w-2;x+=4)rec(x<-9?L:x<2?F:K,x,y,2)
    }
    rec(I,-18,-7,36,3);rec(G,-17,-7,34);
    for(let x of [-14,-5,3,12]){rec(I,x,-5,3,5);rec(M,x+1,-4,1,3)}
    rec(I,-20,-2,40,2);rec(G,-17,-2,34);rec(W,-17,-2,10);
    mirror(s=>{
      line(D,23,-22,20,-12,16,-6);
      line(I,10,-21,8,-6);line(s<0?L:M,11,-21,9,-7);
      // Tall windows with lit transoms.
      poly(I,10,-10,11,-17,14,-20,18,-18,18,-10);
      rec(S,12,-16,5,5);rec(G,12,-16,4,5);rec(Y,13,-14,2,3);
      if(v===2||v===0)rec(I,14,-16,1,6);
      rec(I,10,-10,9,2);rec(s<0?L:M,11,-10,7);
      rec(D,19,-20,1,7)
    });
    const rise=v%2===0?0:2;
    poly(I,-9,-5,-8,-16,0,-23+rise,8,-16,9,-5);
    poly(S,-6,-6,-6,-15,0,-20+rise,6,-15,6,-6);
    rec(v===1?M:G,-4,-15,8,9);rec(v===1?K:Y,-3,-13,6,7);
    rec(I,0,-16,1,10);rec(D,-5,-12,10);
    if(v===1)rec(G,2,-11,1,4);
    rec(G,-8,-6,16);rec(L,-9,-4,18);rec(W,-6,-2,12);
    // The conical roof alternates fabric gores and projecting bamboo ribs.
    const hems=[-24,-26,-22,-25],e=hems[v%4];
    mirror(s=>{
      const dx=s*wave;
      line(I,1,-44,17,-33,30,e-2,30,e+3);
      rec(G,17,-34,2,2);
      line(I,28,e,25,-13,19,-5);
      if(v!==2)line(K,29,e,30,-14,25,-8);
      silk(29,e+3,7,1+s,A);
      if(v===1||v===3)silk(25,e+2,6,2+s,L)
    });
    const pale=v===1||v===3;
    poly(I,-33,e-4,-28,e-2,-19,-30,-10,-35,-3,-42,-2,-45,2,-45,4,-41,11,-34,22,-29,29,e-2,33,e-4,31,e+3,23,e+6,10,e+7,-10,e+7,-24,e+6,-31,e+3);
    mirror(s=>{
      const roof=s<0?(pale?L:A):(pale?M:S),edge=s<0?(pale?W:B):(pale?F:A);
      poly(roof,0,-43,10,-34,19,-29,28,e-1,31,e-2,29,e+1,20,e+4,0,e+4);
      poly(edge,1,-41,7,-34,17,-28,22,e+1,16,e+2,9,-28);
      poly(s<0?(pale?F:S):D,1,-40,6,-31,10,e+3,6,e+4);
      line(s<0?G:K,3,-40,13,-31,25,e);
      line(I,0,-41,9,-30,15,e+3);
      line(I,0,e+2,12,e+2,23,e+1,30,e-1);
      line(s<0?W:G,0,e+3,13,e+3,25,e+1);
      for(let x of [3,9,15,21,26]){
        let y=e+(x<19?4:2);rec(G,x,y,2,1);rec(x%3?A:L,x,y+1,1,2)
      }
      rec(I,30,e-5,2,4);rec(G,30,e-5)
    });
    rec(G,-1,-40,1,7);rec(I,-1,-48,2,8);cuff(0,-44,4);
    rec(G,-1,-47,2,3);rec(Y,-1,-47)
  }else if(part==='device'){
    // Swallowtail kite on a copper swivel.
    rec(I,-1,-30,2,30);rec(G,0,-28,1,26);
    mirror(s=>{
      const flap=R(s*wave);
      const n=v===3?18:22,y=-17+flap;
      line(I,0,-3,n-3,y+1,0,-28);
      const ribbon=R(sin(q+1)*s*2);
      poly(S,n-2,y,n,y+1,n-3+ribbon,-8,n+ribbon,-5,n-3+ribbon,-6,n-5+ribbon,-9);
      line(B,n-2,y+2,n-4+ribbon,-9,n-2+ribbon,-7);
      poly(I,0,-31,11,-23,n+1,y,10,-9,0,-3);
      poly(s<0?A:S,0,-29,11,-21,n-1,y,0,-15);
      poly(s<0?B:A,0,-29,9,-21,0,-16);
      poly(s<0?S:D,0,-15,n-1,y,9,-10,0,-5);
      poly(s<0?L:F,0,-15,9,-22,5,-16,0,-9);
      poly(s<0?A:S,4,-16,15,y,6,-12);
      line(G,0,-15,n-2,y);rec(I,n-1,y-1,2,3);rec(G,n-1,y)
    });
    line(I,0,-29,0,-3);rec(L,-1,-27,1,17);
    poly(I,0,-21,5,-15,0,-9,-5,-15);poly(G,0,-19,3,-15,0,-11,-3,-15);
    rec(Y,-1,-16,2,2);cuff(0,-4,4)
  }else if(part==='drop'){
    const swing=sin(q*.68)*.055;
    c.rotate(swing);rec(I,-1,0,2,23);rec(L,0,1,1,17);
    rec(I,-10,5,20,2);rec(G,-9,5,18);
    for(const s of [-1,1,0]){
      const x=s*8,y=s===0?22:(s<0?12:14)+(v%2===1?2:0),w=s===0?5:3;
      rec(I,x,6,1,y-6);rec(I,x,y+4,1,6);
      poly(I,x,y-6,x+w+1,y-3,x+w+1,y+3,x,y+7,x-w-1,y+3,x-w-1,y-3);
      poly(s===0?A:G,x,y-5,x+w,y-2,x+w,y+2,x,y+6,x-w,y+2,x-w,y-2);
      rec(s?L:B,x-w+1,y-2,w*2-2,5);rec(Y,x-1,y-2,2,4);
      rec(I,x-w,y+3,w*2);rec(I,x-w,y-3,w*2);rec(G,x-1,y+4,2,2);
      silk(x,y+6,s?4:8,s,A)
    }
  }
  c.restore()
}
