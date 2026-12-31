// Three families of actors. World-space origin is the point between the feet.
// The low- and mid-resolution puppets have separately drawn pixel silhouettes.
function drawFolk(c,x,y,h,species,t=0,walk,dir,style,variant=0){
  if(!(h>0) || !Number.isFinite(h+t))return;
  c.save();
  const v=variant&3, w=species===1, bug=species===2,
    clock=t*(w?5:bug?9.5:7.5)+v*1.72, s=walk?Math.sin(clock):0,
    lift=walk?Math.cos(clock):0, breath=Math.sin(t*2.7+v*1.4),
    wind=Math.sin(t*3.6+v), pole=!w&&!bug&&v===3, flip=dir<0?-1:1;
  const col={
    k:'#101318',d:'#26252a',m:'#464041',p:'#645854',l:'#a88972',
    f:'#fef0c9',b:'#d8ba91',r:['#bf4e2c','#a43b21','#d57235','#bc4228'][v],
    g:'#f3b558',a:'#7f392e',o:['#d26835','#c65027','#e7743a','#b6512f'][v],
    z:'#542e29',q:'#fff6db',c:'#8e6860',u:'#f5d2ac',e:'#ffdb73'
  };
  if(style!==2){
    const tr=c.getTransform(), scale=Math.hypot(tr.a,tr.b)||1, H=Math.max(3,Math.round(h*scale));
    c.translate((Math.round(x*scale+tr.e)-tr.e)/scale,(Math.round(y*scale+tr.f)-tr.f)/scale);
    c.scale(flip/scale,1/scale);
    const unit=(id,X,Y,W=1,L=1)=>{c.fillStyle=col[id];c.fillRect(X,Y,W,L)};
    if(H<=6){
      const offset=walk?Math.round(s):0;
      if(w){
        unit('k',0,-H+1,1,H-1);unit('k',-1,-1,1,1);
        unit('b',-1,-H,2,1);unit('f',1,-H,1,1);unit('q',-1,-3,2,Math.max(1,H-4));
        if(H>=5)unit('r',-1,-2);unit('d',Math.max(0,offset),-1)
      }else if(bug){
        unit('k',-1,-H+1,3,H-2);unit('o',-2,-H+1,2,H-2);
        unit('g',-1,-H,2);unit('f',1,-H+1);
        unit('k',-1-offset,-1);unit('k',1+offset,-1)
      }else{
        unit('k',-1,-H+1,2,H-2);unit('k',-1-offset,-1);unit('d',offset,-1);
        unit('q',0,-H);if(H>4)unit('r',-1,-H+2,2);
        if(pole){unit('m',2,-H-1,1,H+1);unit('r',-1,-H-2,4,1)}
      }
      c.restore();return
    }
    const small=H<15,N=small?11:20;
    // Snap both edges after rescaling, maintaining one-pixel minimum for fine accents.
    const S=a=>Math.round(a*H/N);
    const rect=(id,a,b,d=1,e=1)=>{
      const x0=S(a),y0=S(b);
      unit(id,x0,y0,Math.max(1,S(a+d)-x0),Math.max(1,S(b+e)-y0))
    };
    const stamp=(ax,ay,rows)=>{
      for(let j=0;j<rows.length;j++){
        const y0=S(ay+j),y1=S(ay+j+1);if(y0===y1)continue;
        const row=rows[j];
        for(let i=0;i<row.length;){
          let a=i++,l=row[a];while(i<row.length&&l===row[i])i++;
          if(l==='.')continue;
          let x0=S(ax+a),x1=S(ax+i);
          if(x1>x0)unit(l,x0,y0,x1-x0,y1-y0)
        }
      }
    };
    const line=(id,a,b,d,e)=>{
      let x0=S(a),y0=S(b),x1=S(d),y1=S(e),dx=Math.abs(x1-x0),sx=x1>x0?1:-1,dy=-Math.abs(y1-y0),sy=y1>y0?1:-1,k=dx+dy;
      for(;;){
        unit(id,x0,y0);if(x0===x1&&y0===y1)break;
        const k2=2*k;if(k2>=dy){k+=dy;x0+=sx}if(k2<=dx){k+=dx;y0+=sy}
      }
    };
    let nod=walk&&Math.abs(lift)>.83?1:!walk&&breath<-.85?1:0;
    if(w){
      for(let j=-1;j<2;j++){
        const a=j*(small?1:1.75), foot=a+(j===0?-s:s)*(small?1.5:2.2);
        const yy=-1-(j===0?lift>.4:lift<-.4)*(small?1:2);
        line(j===1?'d':'k',a,small?-4:-8,foot,yy);
        rect('k',foot,yy,small?1:2)
      }
      if(small){
        stamp(-3,-8,['...uk..','...ck..','..bqk..','.fqubd.','ufrcd..','fbd....','b......']);
        stamp(-1,-11+nod,['.roo.','ocuqf','..cb.','..ck.']);
        if(H<10)unit('q',1,-H+1)
      }else{
        stamp(-5,-15,['......cbk..','......cdk..','......ck...','......bck..','....bbubck.','...fqqbbcd.','..uqqfubgk.','.bfffrbggk.','.urruccgkd.','uffbcmdgk..','ufbcdk.k...','bbcd.......','uc.........','c..........']);
        stamp(-2,-20+nod,['..bbfo...','.ggoorak.','grrrbuufk','rcacqkqfb','c.ckbfqbk','..kcb.bb.','..kbc.b..','..kcb....']);
        if(v===2)line('r',3,-10,5,-5+wind)
      }
    }else if(bug){
      for(let j=-1;j<2;j++){
        const start=j*(small?2:3), flex=(j===0?-1:1), foot=start+s*flex*(small?1:2);
        const yy=-1-(lift*flex>.4?1:0);
        line('k',start,small?-4:-7,start+1,small?-2:-3);line('k',start+1,small?-2:-3,foot,yy);
        rect('k',foot,yy,small?1:2)
      }
      if(small){
        stamp(-4,-10,['..gook..','.ogookk.','gookadkk','rokzdkek','rokzdkzk','aaokddk.','kaakkkk.','.kk..kk.']);
        line('k',1,-8,3,-11+nod);rect('e',2,-7)
      }else{
        stamp(-8,-18,['....gggrrk.....','...gggooorak...','..guoooorkkkk..','.ggooorakkmdkk.','.gorrrakakddde.','gorrrrakkdekkk.','gooorakkddkeek.','ooorrazkkdkak..','roooakakkdkddk.','rooakzakkmgkkk.','rrkzzakkad....','.akazzakkkk....','.kzzkk.k.k.....','..kk...........']);
        line('k',3,-14,6,-20+nod);line('k',1,-15,2,-19+nod);
        rect('g',6,-20+nod);rect('e',3,-13,2);
        line('d',2,-10,5,-7-s);line('k',5,-7-s,7,-9-s)
      }
    }else{
      if(pole){
        const xx=small?3:6, yy=small?-15:-27, len=small?9:17;
        rect('d',xx,yy,1,-yy);rect('g',xx,yy-1);
        for(let j=0;j<len;j++){
          const a=Math.sin(t*4-j*.42),Y=yy+1+Math.round(a*j/len*(small?1.3:2));
          rect(j%6===5?'a':'r',xx-j,Y,1,j<len*.6?(small?2:3):1)
        }
        rect('g',xx-1,yy+1,1,small?2:3)
      }
      const spread=small?1:2;
      for(let j=-1;j<2;j+=2){
        let X=j*(spread+s*(small?1:2))-(j===1?1:0);
        rect('k',X,small?-3:-5,small?1:2,(small?3:5)-(j*lift>.5?1:0))
      }
      if(small){
        stamp(-3,-8,['..pmk.','.ldddk','.drgak','.mddkk','.mdmkk','pmkdkk','kkdkkk']);
        stamp(-2,-11+nod,['.pmk','kfqk','kfbk','.bk.']);
        if(H<10)unit('q',0,-H+1);
        if(v===2)line('r',-2,-6,-3,-3+wind)
      }else{
        stamp(-5,-15,['...blmdk...','..plmmddk..','.pmrddamdk.','.mkaragkdk.','.dkmgddkdk.','.dkmrrakdk.','.kkdgmdkbk.','.pkddmdkk..','pkmmkdmdk..','pmdmkdmdkk.','mdmmkddmkk.','dmdmkdddmk.','mkdmkdddmkk','kkkkkkkkkkk']);
        stamp(-3,-20+nod,['.pmlmk','mbffbk','kfqfbk','kdkqkk','kfubdk','.kfbk.','..bb..']);
        if(walk)rect('k',1,-17+nod,1,2);
        if(v===2)line('r',-3,-11,-6,-7+wind);
        if(v===1)rect('g',-3,-12,1,2)
      }
    }
    c.restore();return
  }
  // Faceted ink version. All dimensions below are in 24ths of body height.
  c.translate(x,y);c.scale(flip*h/24,h/24);
  c.lineCap='butt';c.lineJoin='round';
  function path(a){
    c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  }
  function block(id,...a){path(a);c.closePath();c.fillStyle=col[id];c.fill()}
  function stroke(id,n,...a){path(a);c.strokeStyle=col[id];c.lineWidth=n;c.stroke()}
  const bob=walk?-Math.abs(lift)*.7:breath*.32;
  if(w){
    for(let i=-1;i<=1;i++){
      const bend=(i===0?-1:1)*s*3,j=i*1.65,k=j+bend*.55-.75;
      const foot=-.35-Math.max(0,(i===0?-1:1)*lift*1.9);
      stroke('k',.8,j,-10,k,-5.7,j+bend,foot,j+bend+1.5,foot);
      stroke('c',.4,k-.5,-6,k+.5,-6)
    }
    c.translate(0,bob);
    block('k',-6,-1,-5,-9,-3,-14,.2,-15,3.8,-13.7,3.4,-8,.5,-5,-1,-6,-2,-3,-2,-5);
    block('c',-6,-1,-5,-8,-3,-13,3,-13,1,-9,-4,-2,-3,-5);
    block('q',-6,-3,-4,-11,-1,-14.5,2,-13,0,-10,-4,-5,-3,-8);
    block('u',-5,-7,1,-13,-2,-8,-4,-6,-2,-9);
    stroke('r',.8,-4.5,-9,-1,-10.6,1,-12.5);
    stroke('b',.5,-1,-14,2,-12,3.5,-13);stroke('g',.6,0,-12.6,2,-10,3,-11);
    stroke('r',.5,2,-11,2.4+wind,-7);
    const neck=breath*.5+s*.65;
    block('d',0,-14,1,-16,.1+neck,-20.4,2+neck,-22,4+neck,-21.5,2.1+neck,-19,3.6,-14,2,-12.8);
    block('b',.3,-14,1.4,-16,.5+neck,-20.1,2.1+neck,-21,1.3+neck,-18.7,3,-14,2.2,-13.5);
    c.translate(neck,breath*.32);
    block('k',-2.6,-18,-2,-21.8,1,-24,4.7,-23.9,6.7,-21.2,5.7,-19.8,5.1,-17,3.8,-18,2,-20,-1,-19);
    block('o',-2.4,-19,-1.7,-21.5,1.4,-23.8,4.25,-23.5,5.5,-22,2.5,-21,-1,-20);
    for(let i=0;i<4;i++)stroke('b',.45,-1.8+i*1.75,-21-i%2*1.4,3.2,-20.6);
    block('q',3,-20,4,-21.5,5,-21.6,6.2,-20.4,5,-17.5,3.5,-18.8);
    stroke('k',.45,5.2,-20.3,5.8,-20.5);
    stroke('r',.45,-1,-20,-1+wind*.7,-16.2);
  }else if(bug){
    for(let j=-1;j<=1;j++){
      const foot=j*3.6+(j===0?-1:1)*s*2.3,fy=-.5-Math.max(0,(j===0?-1:1)*lift)*1.6;
      stroke('k',1.45,j*3,-8,j*3.8+1.3,-4,foot,fy,foot+1.6,fy);
      stroke('o',.72,j*3.8+.65,-4.6,j*3.8+1.9,-4.4)
    }
    c.translate(0,bob);
    stroke('k',.85,3,-17,5,-21,4+s,-23.5);stroke('k',.9,5,-17,8,-20+breath,9+s,-24+breath);
    stroke('g',1.2,9+s,-24+breath,9+s,-22.9+breath);
    block('k',-8,-4,-9,-12,-6,-19,-2,-22,3,-21,6,-18,7.5,-14,5,-12,3,-11,5,-7,3,-5,-3,-5);
    block('m',2,-18,5,-18,7,-15.5,4,-16,2,-15);
    block('e',4,-15.6,6.8,-15.4,6,-14.1,4.3,-14.5);
    block('r',-3,-16,1,-12,1,-8,-3,-6);
    block('z',-8.5,-5,-9,-12,-6.5,-19,-2,-21.6,1,-21.3,3,-19,-1,-10,-6,-6);
    block('o',-8.3,-6,-8.6,-12,-6,-18.7,-2,-21,1,-20.5,2.4,-19,-1.7,-13,-2,-15,-5,-9,-5,-12);
    block('g',-8.5,-11,-5.9,-18.6,-2,-20.8,.2,-20.5,-4.6,-17);
    stroke('a',.7,-5,-16,-2,-14,1,-14.5);
    stroke('k',1.5,2,-11,6,-8+s,9,-11+s);
    stroke('o',.65,2,-11.6,6,-8.8+s)
  }else{
    for(let i=-1;i<=1;i+=2){
      const foot=i*(2+s*2.6),fy=-.65-Math.max(0,i*lift)*1.3;
      stroke('k',1.7,i*1.5,-6,foot,fy,foot+1,fy);
      stroke('p',.5,foot-.65,fy-1.6,foot+.6,fy-1.6)
    }
    if(pole){
      stroke('k',1,6.7,0,6.7,-32.8);
      stroke('g',.65,6.3,-30,6.3,-33.5);
      const points=[];
      for(let i=0;i<=21;i++)points.push(6.6-i,-31.2+i*.11+Math.sin(t*4-i*.38)*i*.078);
      const a=points.slice();
      for(let i=18;i>=0;i--)a.push(points[2*i],points[2*i+1]+4-i*.14);
      block('r',...a);stroke('g',.55,...points);stroke('g',.7,4.5,-31,4.5,-27.2);
    }
    c.translate(0,bob);
    const edge=-5.4+wind*.7-Math.abs(s);
    block('k',edge,-2.5,-3.6,-10,-5.8,-9,-5.3,-14.7,-4,-17.3,-1,-19.3,2,-19.6,4.5,-17,5.6,-10,4,-9.6,5.1,-3.6,3,-2,1,-1.7,-1,-2.7,-3.8,-2);
    block('m',edge+.75,-3.6,-3.2,-10,-1.1,-12,-2.8,-5.6,-2.5,-9,-4,-4.2);
    block('d',-1.7,-3,.1,-11,3.5,-10.3,4.5,-3.5,2,-6,1.9,-4.2,.1,-5.8);
    block('m',-4.9,-10,-5,-14.3,-3.7,-17.2,-.8,-18.6,3.8,-17.5,4.6,-15.1,.2,-14.5,-3.4,-15.3);
    block('p',-5,-14.4,-3.4,-17.4,-.4,-18.6,2.8,-18.3,-3,-16.6);
    stroke('r',1.25,-3.6,-16.2,.4,-13.3,3.8,-15.6);
    stroke('g',.68,-3,-12,2,-11.4,3.7,-12.1);
    stroke('g',.8,.35,-14.5,.4,-12.8);
    stroke('k',1.5,3.3,-15,4.4,-11.5,pole?6.6:2+s*1.5,-12.4);
    if(pole)stroke('b',1.3,6.1,-12.5,7.4,-12.6);
    if(v===2)block('r',-3.5,-16,-6.6,-13,-9+wind,-10,-7,-13.8);
    c.translate(walk?1.05:breath*.3,breath*.3);
    block('k',-3,-17.1,-2.8,-22.4,-1.5,-24,1.6,-24,3,-22,2.4,-17.8,.6,-16.2);
    block('b',-2.1,-22.2,-.8,-23.5,1.5,-23.2,2.3,-21.8,1.9,-19.1,.2,-16.8,-1.7,-19.4);
    block('q',-2.1,-22.3,-.6,-23.5,.7,-23.4,.15,-17.8,-1.7,-19.4);
    stroke('k',.84,-1.75,-21.6,-.4,-20.9);stroke('k',.84,.85,-20.9,2.26,-21.5);
    stroke('c',.4,.3,-20.4,.25,-18.3)
  }
  c.restore()
}
