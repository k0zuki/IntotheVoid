function creatureBody(c,body,p,t=0,walk=false){
  c.save();
  const {ink:I,deep:D,dark:K,mid:M,face:F,light:L,rim:W,shade:S,accent:A,bright:B,gold:G,glow:Y}=p;
  const r=Math.round, sin=Math.sin;
  const rate=t*(walk?3.5:2.1), breath=sin(rate), sway=sin(rate+.93);
  function path(a){
    c.beginPath();c.moveTo(r(a[0]),r(a[1]));
    for(let i=2;i<a.length;i+=2)c.lineTo(r(a[i]),r(a[i+1]));
  }
  function poly(color,...a){
    path(a);c.closePath();c.fillStyle=color;c.fill()
  }
  function line(color,...a){
    path(a);c.strokeStyle=color;c.stroke()
  }
  function dot(color,x,y,w=1,h=1){c.fillStyle=color;c.fillRect(r(x),r(y),w,h)}
  function glaze(alpha,f){c.save();c.globalAlpha*=alpha;f();c.restore()}
  c.lineWidth=1;c.lineJoin='round';
  // The ribbed underside joins each interchangeable carapace to the sockets.
  poly(I,-60,-5,-49,-14,-13,-18,27,-19,42,-14,46,-7,46,5,39,13,31,17,21,18,8,22,-9,21,-24,18,-34,14,-45,10,-55,9);
  poly(D,-58,-4,-27,-14,38,-11,44,-7,43,5,36,13,28,15,12,16,5,20,-11,19,-37,11,-53,7);
  for(let n=0;n<6;n++){
    const x=-42+14*n,h=r(14+4*sin(n*.78)),b=2-.6*n;
    poly(I,x-5,-2,x+10,-5,x+9,h-7,x+5+b,h,x-3+b,h-2,x-6,h-8);
    poly(K,x-3,1,x+8,-2,x+7,h-8,x+4+b,h-2,x-2+b,h-4,x-4,h-9);
    poly(M,x-3,2,x+6,1,x+5,h-10,x+1,h-6,x-3,h-10);
    line(D,x-3,h-9,x+3,h-6,x+6,h-9);
    dot(F,x-1,h-7,1,2)
  }
  if(body==='shell'){
    // Mantle folds. The outer lip drifts a fraction behind the crown.
    let f=sway*1.6;
    poly(I,-66,-1,-50,0,-23,10,-39,16+f,-54,16+f,-64,12+f,-76,11+f);
    poly(M,-72,9+f,-60,2,-31,10,-45,14+f,-57,13+f);
    poly(F,-73,10+f,-54,4,-43,12+f,-61,9+f);
    for(let j=0;j<4;j++)line(K,-62+5*j,7,-60+6*j,11+f+j*.7);
    c.save();c.translate(0,r(-.65*breath));
    poly(I,-75,5,-69,-3,-56,-14,-40,-23,-24,-29,-10,-33,6,-34,18,-32,30,-26,40,-18,45,-10,46,-4,40,-3,31,-6,20,-6,9,-3,-3,4,-13,7,-27,4,-36,8,-54,5,-63,3);
    poly(K,-70,2,-56,-12,-30,-24,-8,-31,8,-31,25,-25,40,-14,44,-6,29,-9,15,-7,6,-3,-5,2,-13,5,-26,2,-36,6,-54,3,-64,1);
    poly(M,-68,0,-46,-17,-22,-27,3,-31,19,-28,36,-18,42,-10,29,-12,16,-9,7,-5,-7,-1,-15,3,-30,-1,-41,3,-57,-1);
    poly(F,-69,1,-57,-11,-42,-20,-25,-26,-10,-30,4,-31,18,-29,27,-24,35,-17,22,-17,3,-12,-18,-3,-29,-5,-45,0,-46,-4,-59,0);
    poly(L,-65,-3,-51,-15,-38,-20,-19,-27,-2,-30,13,-29,26,-24,11,-24,-4,-21,-21,-16,-35,-6,-37,-11,-57,-2,-53,-6);
    poly(W,-56,-11,-42,-20,-24,-26,-10,-30,6,-31,16,-29,-7,-28,-25,-23,-44,-16);
    poly(M,-43,-1,-34,-16,-36,-8,-33,-9,-35,1);
    line(K,-47,3,-40,-6,-36,-14);
    line(W,-62,-3,-49,-9,-39,-17);
    line(L,-34,3,-29,-7,-22,-11);
    poly(K,-23,-2,-11,-11,-15,-4,4,-12,15,-12,4,-8,-13,3);
    poly(M,-15,-9,-3,-15,10,-17,-2,-13,-9,-8);
    line(L,-15,-1,2,-10,15,-12,23,-12);
    poly(F,18,-24,30,-21,39,-14,31,-15,25,-12,11,-10);
    line(M,18,-26,29,-23,36,-17);
    line(L,19,-16,29,-18,33,-16);
    // Fused flecks of terracotta porcelain across the ridgeline.
    poly(S,-24,-23,-13,-28,-5,-27,-3,-24,-9,-22,-15,-23,-21,-21);
    poly(A,-24,-23,-14,-27,-6,-27,-4,-25,-10,-23,-15,-24,-21,-22);
    poly(B,-18,-26,-12,-28,-8,-27,-11,-26);
    for(const [x,y,w,h] of [[-36,-19,3,1],[-29,-22,4,2],[-25,-20,2,2],[-21,-18,4,1],[-13,-20,2,2],[-3,-23,4,2],[0,-28,3,2],[5,-26,4,3],[10,-25,2,1],[12,-21,3,2],[19,-22,2,1],[-46,-14,2,1]]){
      dot(A,x,y,w,h);dot(B,x,y,w>2?2:1)
    }
    for(const [x,y] of [[-44,-4],[-39,-13],[-24,-5],[-5,-10],[3,-17],[11,-16],[26,-17],[34,-13]]){dot(L,x,y,2);dot(K,x-2,y+2)}
    c.restore()
  }else if(body==='plate'){
    // Staggered spikes and overlapping scutes, over a glowing ventral grille.
    for(let j=0;j<4;j++){
      let x=-43+j*20,y=-13-[5,12,13,6][j],len=[18,25,20,13][j];
      poly(I,x-6,y+9,x-8,y-7,x-16,y-len,x-7,y-len+5,x+11,y+2);
      poly(K,x-5,y+5,x-8,y-12,x-13,y-len+4,x-3,y-len+12,x+6,y+4);
      poly(F,x-13,y-len+3,x-7,y-len+8,x+4,y,x-5,y-7);
      line(L,x-12,y-len+5,x-7,y-len+9,x+1,y-2)
    }
    poly(I,-65,-3,-43,-17,31,-18,45,-8,44,2,31,5,21,12,-21,13,-42,7,-66,10);
    for(let j=0;j<8;j++){
      let x=-40+j*10,y=7+sin(j*.51)*4;
      poly(S,x,-3,x+7,-4,x+5,y-3,x+1,y);
      poly(A,x+1,-1,x+5,-1,x+3,y-3,x+1,y-1);
      if(sin(rate+j*.7)>-.5)dot(B,x+1,y-6,2,3)
    }
    for(let j=0;j<5;j++){
      const x=[-48,-27,-5,17,35][j],y=[-17,-27,-33,-30,-23][j]+r(sin(rate-1.6*j)*.6),wid=[1.05,1,1.08,.94,.62][j];
      c.save();c.translate(x,y);c.scale(wid,1);
      const n=-y+4;
      poly(I,-26,n+2,-18,10,-16,6,-6,0,2,-1,12,4,17,12,15,n-6,0,n-4,-9,n-6,-20,n);
      poly(D,-23,n,-15,9,-5,3,3,2,13,8,14,n-8,4,n-5,-10,n-8);
      poly(K,-21,n-2,-14,7,-6,2,2,1,11,6,9,10,-4,11,-14,n-8);
      poly(M,-18,n-7,-14,7,-7,3,0,1,10,6,-5,9,-11,14);
      poly(F,-16,12,-13,6,-6,2,2,1,6,4,-4,5,-11,9);
      line(L,-16,13,-13,7,-5,3,1,2);
      poly(M,-8,14,7,10,1,14,-5,n-10,-12,n-8);
      line(I,-14,n-6,-8,n-10,3,n-11,7,n-13);
      poly(S,-17,n,-10,n-6,4,n-4,9,n-6,6,n-3,-8,n-3);
      line(A,-17,n,-10,n-5,-2,n-4);dot(G,-11,n-6,2,1);
      for(let k=0;k<4;k++)line(D,k*2-3,12,k*2-7,17);
      dot(W,-11,6,2);dot(L,-8,9);dot(G,0,6,2);c.restore()
    }
  }else if(body==='sail'){
    // Flight pennants flex at the leading edge and ripple farther aft.
    for(let j=0;j<5;j++){
      const x=[-109,-91,-84,-73,-55][j],y=[23,10,-12,-37,-54][j]+sin(rate+j*.73)*3,ry=-4-4*j;
      const xx=-36+10*j,edge=(x+xx)*.5;
      poly(I,xx-5,ry+12,edge-5,(y+ry)*.5+6,x,y,x+13,y+1,edge,(y+ry)*.5-2,xx+9,ry-3);
      poly(j%2?K:S,xx-6,ry+9,edge-4,(y+ry)*.5+4,x+4,y+1,edge,(y+ry)*.5,xx+4,ry-1);
      line(j%2?L:B,x+4,y+1,edge,(y+ry)*.5,xx+5,ry);
      line(j%2?M:A,edge-7,(y+ry)*.5+1,xx-3,ry+4)
    }
    poly(I,-87,0,-41,-13,-19,-19,15,-18,37,-12,46,-6,39,6,18,11,3,12,-28,8,-55,2);
    poly(M,-79,-1,-44,-11,-13,-17,17,-16,38,-9,43,-5,17,-3,7,6,-21,4,-48,0);
    poly(F,-61,-5,-24,-15,4,-16,34,-10,12,-9,-16,-4,-29,-7);
    line(W,-63,-5,-33,-13,-15,-16,12,-16,30,-11);
    for(let j=0;j<7;j++){
      let x=-39+11*j, y=-8-r(5*sin(j*.47)),height=8+4*sin(j*.5);
      poly(K,x-11,y+height+6,x+6,y-2,x+9,y,x+2,y+height-2);
      poly(j%2?S:D,x-9,y+height+4,x+5,y,x+7,y+1,x,y+height-3);
      poly(j%2?A:L,x-9,y+height+4,x+4,y+2,x+3,y+5,x-2,y+height-2);
      line(G,x-11,y+height+6,x-3,y+6,x+3,y+1);dot(W,x+3,y+1,2)
    }
    poly(I,-41,12,-31,6,-7,3,12,-2,31,-3,5,8,-18,9);
    line(B,-35,10,-29,7,-9,5,11,0,19,0);
    for(let j=0;j<6;j++){
      let x=-13+j*8, y=-14+Math.abs(j-2)*1.3,tip=x-[27,33,30,22,18,13][j],top=-[38,43,39,32,26,21][j]+sin(rate+j)*1.2;
      poly(I,x-9,y+1,x-16,y-7,tip,top,x-1,y-9,x+5,y+1);
      poly(S,x-8,y,x-14,y-7,tip+4,top+4,x-2,y-8,x+3,y);
      poly(A,x-7,y-4,tip+5,top+5,x-1,y-5);
      line(B,tip+4,top+4,x-4,y-8,x+1,y);
      dot(G,x-8,y-7,3);dot(W,x-6,y-7)
    }
  }else{
    // Transparent bladder with branching light tubes and a translucent outer rind.
    c.save();c.translate(-8,-11);c.scale(1-.017*breath,1+.03*breath);
    function oval(C,x,y,rx,ry,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,6.284);c.fillStyle=C;c.fill()}
    oval(I,0,-6,50,40,-.11);
    oval(D,0,-6,48,38,-.11);
    oval(K,0,-10,47,34,-.11);
    oval(M,-3,-15,44,29,-.11);
    oval(F,-9,-19,37,24,-.11);
    oval(L,-13,-22,32,20,-.11);
    oval(M,-3,-10,42,30,-.11);
    oval(K,1,-6,39,28,-.11);
    for(let j=-2;j<=2;j++){
      const x=j*14,y=r(-12+.55*j*j+sin(rate+j)*1.5),hh=16-j*j,sh=sin(rate*1.8+j*.9);
      oval(D,x,y,8+j%2,hh+3,j*.12);
      oval(S,x-1,y-2,7,hh,j*.15);
      oval(A,x-2,y-3,5,hh*.81+sh,j*.13);
      oval(B,x-3,y-5,3,hh*.55+sh,j*.13);
      line(G,x,y-6,x+1,y+7,x*.75,7,x*.3,19);
      glaze(.6+.35*sh,()=>{oval(Y,x-3,y-5,2,hh*.38+sh,j*.13);dot(W,x-5,y-6,2,3);dot(B,x+2,y+8,2)});
      line(K,x-7,y-13,x-8,y+7,x*.54,19);
    }
    glaze(.23,()=>{oval(F,-2,-13,44,29,-.12);poly(L,-42,-17,-14,-17,31,-25,40,-18,-16,-4,-43,-5)});
    for(let k=-2;k<=2;k++){
      let x=k*15;
      c.beginPath();c.moveTo(0,-43);c.bezierCurveTo(x*1.5,-39,x*1.8,7,1,25);c.strokeStyle=k<0?L:D;c.stroke()
    }
    poly(W,-40,-23,-34,-32,-25,-37,-12,-40,-20,-36,-26,-32,-32,-27);
    oval(W,-17,-33,5,2,-.4);oval(W,-36,-20,3,2,-.8);dot(W,-32,-18,2,2);
    for(let j=0;j<6;j++)dot(L,23+j*2,-32+j*j*.5,2,2);
    for(let j=-3;j<=3;j++){
      const x=j*11,y=25-j*j*1.14;
      poly(I,x-9,y-5,x,y-2,x+8,y-6,x+5,y+4,x,y+7,x-5,y+4);
      poly(K,x-7,y-4,x,y,x+6,y-4,x+4,y+3,x,y+5);
      line(F,x-7,y-4,x,y-1,x+4,y-3)
    }
    c.restore();
    poly(K,28,9,36,-12,44,-9,45,2,40,8);
    line(M,33,2,37,-9,40,-8)
  }
  c.restore()
}
