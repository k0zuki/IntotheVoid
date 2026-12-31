/* Into the Void | the first crossing, a silent motion study.
   All times in seconds. Use the same render path for seeking, playback and export. */
function makeCrossing(ctx, home, gate, delta, parts, foundation=home) {
  const C=ctx,W=1672,H=941,X=W/2,Y=470,pi=Math.PI;
  const {min,max,sin,cos,exp,abs,pow,sqrt}=Math;
  const clamp=x=>min(1,max(0,x)), n=(a,b,t)=>clamp((t-a)/(b-a)), sm=f=>f*f*(3-2*f), e=(a,b,t)=>sm(n(a,b,t));
  const ease=(a,b,t)=>{const u=n(a,b,t);return u*u*u*(10+u*(6*u-15))};
  const pulse=(a,b,t)=>{const z=(t-a)/b;return exp(-z*z)};
  const hash=i=>{const r=sin(i*746.28+202.232)*66377.032;return r-Math.floor(r)};
  function rect(x,y,w,h,c){C.fillStyle=c;C.fillRect(x,y,w,h)}
  function line(x,y,x2,y2,c,w=1){C.strokeStyle=c;C.lineWidth=w;C.beginPath();C.moveTo(x,y);C.lineTo(x2,y2);C.stroke()}
  function fill(Q,c){C.beginPath();C.moveTo(Q[0],Q[1]);for(let i=2;i<Q.length;i+=2)C.lineTo(Q[i],Q[i+1]);C.closePath();C.fillStyle=c;C.fill()}
  function ramp(x,y,u,v,p){const g=C.createLinearGradient(x,y,u,v);for(let i=0;i<p.length;i+=2)g.addColorStop(p[i],p[i+1]);return g}
  function additive(a,f){if(a<=0.001)return;C.save();C.globalCompositeOperation='lighter';C.globalAlpha*=clamp(a);f();C.restore()}
  function translucent(a,f){if(a<=0.001)return; C.save();C.globalAlpha*=clamp(a);f();C.restore()}
  function glow(x,y,r,h,colour,alpha){
    if(alpha<.001||r<.01||h<.01)return;
    additive(alpha,()=>{C.translate(x,y);C.scale(r,h);
      const g=C.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,colour);g.addColorStop(.24,colour+'94');g.addColorStop(.56,colour+'32');g.addColorStop(1,colour+'00');rect(-1,-1,2,2,g)});
  }
  function shade(a){
    if(a<=.001)return;
    translucent(a,()=>{const r=C.createRadialGradient(X,Y,260,X,Y,1050);r.addColorStop(0,'#03081b00');r.addColorStop(.7,'#0906185a');r.addColorStop(1,'#060215ca');rect(-50,-50,W+100,H+100,r)});
  }
  function shudder(t,events){let x=0,y=0;
    for(const [start,intensity,damp] of events){let s=t-start;if(s<0)continue;
      let a=intensity*exp(-s*damp);y+=a*(sin(s*42.2)+.32*sin(s*78));x+=a*(.36*sin(s*66.1)-.25*sin(s*34.8))}return [x,y]}
  const weightsOn=[.50,.66];
  function drop(t,idx){
    const u=n(weightsOn[idx],weightsOn[idx]+1.04,t);
    // Accelerate under gravity, then arrest at the brake.
    const j=.78, d=(u<j?u*u/j:1-pow(1-u,2)/(1-j));
    let s=max(0,t-weightsOn[idx]-1.04);
    return 102*d+sin(28*s)*exp(-9*s)*4.0
  }
  // The pylons never move. Each shutter retracts flush with its own inner jamb.
  // Normalized depth 1 is the front of the sliding faces. The deck, stairs,
  // rearmost jamb and water advance at distinct rates as the eye passes them.
  const X0=837.5, impact=5.85, REST=19.2, DEPTH=.031, BACK=1+DEPTH;
  // World-space stops. The full stroke is always contained in the original slot.
  function aperture(t){
    const shut=pow(n(5.20,impact,t),2.3);
    const unlock=.25*e(6.96,7.53,t)+.75*ease(7.23,9.45,t);
    return REST*clamp(1-shut+unlock)
  }
  function paintPath(arr){
    C.beginPath();C.moveTo(arr[0],arr[1]);for(let i=2;i<arr.length;i+=2)C.lineTo(arr[i],arr[i+1]);C.closePath();
  }
  function clip(arr){paintPath(arr);C.clip()}
  function fade(color,a){translucent(a,()=>rect(-5,-5,W+10,H+10,color))}
  function plane(f,z,fn){
    if(f.q+.002>=z)return;
    const k=z/(z-f.q);
    C.save();C.translate(X0,Y-f.d/(z-f.q));C.scale(k,k);C.translate(-X0,-Y);
    fn();C.restore();
  }
  // Coordinates on an inclined, chisel-cut pylon, measured from its inner face.
  const outlines=[
    [0,54,2,54,17,71,26,78,32,84,34,90,64,114,68,120,74,164,80,251,84,257,90,352,98,365,117,505,130,637,0,640],
    [0,56,5,61,29,91,37,96,51,119,52,149,70,168,77,280,85,350,85,369,92,380,119,623,121,640,0,640]
  ];
  const contour=[
    [[8,476,21,461,23,448,53,421,53,400,91,441],[4,327,26,349,26,358,37,369,37,393],[4,193,20,208,20,221,42,247,42,280,98,339],[4,89,13,100,13,143,32,162,32,221]],
    [[8,433,32,409,32,388,56,365,56,349,85,321],[2,293,20,313,20,326,30,338,30,361,65,398],[7,157,24,176,24,193,44,217,44,225,67,251],[6,85,15,96,15,133,30,148,30,175]]
  ];
  const cuts=[[ [9,521,16,513,31,499,31,447,52,426,52,412,74,390,74,375,103,346],
     [37,295,58,272,58,260,83,238], [4,233,12,226,12,202,25,189,25,178,51,152] ],
     [ [9,540,27,522,27,497,34,490,34,427,65,392,65,381,74,370], [8,335,19,322,19,299,45,272,45,230], [12,220,16,213,16,180,27,169,27,143,40,130] ]];
  // Warm bands move along the actual stepped seams, with a bright front and a long tail.
  function vein(v,y,energy,residue){
    if(energy<.001&&residue<.001)return;
    for(let i=2;i<v.length;i+=2){
      const x=v[i-2],a=v[i-1],r=v[i],b=v[i+1];
      const p=energy*pulse(y-(a+b)*.5,108,0),light=min(1,residue+p);
      if(light<.006)continue;
      additive(light,()=>{
        line(x,a,r,b,'#7f3614',4.2);line(x,a,r,b,'#ffe092',1.45);
      });
    }
  }
  function state(t){
    const p=e(2.82,3.55,t)*(1-e(3.64,4.35,t));
    const wave=e(4.09,4.84,t)*(1-e(5.04,5.75,t));
    const seal=pow(n(5.20,impact,t),2.3);
    const still=e(5.56,5.925,t)*(1-e(6.96,7.63,t));
    const wake=e(6.96,7.49,t);
    const spread=ease(7.23,9.45,t);
    const gap=aperture(t);
    // Plot the camera against logarithmic distance to the far sill. The camera
    // slows down close to the gate so the last few metres remain readable.
    const sec=max(0,t-9.80);
    const approach=(sec<.72?sec*sec/1.44:sec-.36)/3.39;
    const dz=BACK*pow(REST/(BACK*X0),approach);
    const q=BACK-dz;
    const d=(104-5.8)*(1-dz/BACK)-8*pulse(10.93,.62,t)*e(9.80,10.48,t);
    const floor=e(0.52,3.27,t), crest=.57*p+.95*wave;
    const dark=min(.78,.385*floor+.16*e(3.5,5.82,t)+.225*still-.14*spread-.092*crest);
    const flash=pulse(7.47,.36,t)+.45*pulse(7.9,.68,t);
    const up=632-632*e(2.73,3.86,t);
    const echo=60+614*e(4.15,5.33,t);
    return {t,p,wave,seal,still,wake,spread,gap,q,d,floor,crest,dark,flash,up,echo}
  }
  function tone(f){
    fade('#101731',f.dark*.92);
    shade(.52*f.floor+.16*f.still);
  }
  function surroundings(f){
    const {q,t}=f;
    if(q>.88)return;
    const swap=e(.01,.4,q);
    if(swap>0)plane(f,1,()=>{
      C.drawImage(foundation,0,0,W,H);
      // Continue the dark foot of the gate behind the approach as the street
      // drops below the camera. The foreground owns all people and roofs.
      if(q>.01)C.drawImage(foundation,0,578,W,56,0,578,W,139);
      tone(f);
    });
    if(q>.77)return;
    plane(f,.864,()=>{
      if(swap>0){
        if(swap<1)translucent(1-swap,()=>{C.drawImage(home,0,0,W,H);tone(f)});
        clip([0,507,310,490,431,524,482,533,...fronts.slice(0,-14),1094,480,1180,386,1335,330,1478,281,1672,278,1672,H,0,H]);
      }
      C.drawImage(home,0,0,W,H);
      // The counterweight wells. Their original rear ledge is hidden by the rotating sheaves.
      if(q<.13)for(let i=0;i<2;i++){
        const left=i===0,x=left?105:1576,sign=left?1:-1,z=drop(t,i),wx=left?97:1583,y=left?698:693;
        C.save();clip([x-21,660,x+20,660,x+20,741,x-21,741]);
        const off=left?44:1612;
        C.drawImage(home,off,650,40,75,x-22,660,43,82);
        C.restore();
        const sway=2.1*(1-exp(-z*.03))*sin(t*3.1+i)*exp(-.55*max(t-1.6,0));
        for(const ox of [-7,7]){
          line(x+ox,652,x+ox+sway,y+z+9,'#17111d',3);
          line(x+ox+.5,652,x+ox+.5+sway,y+z+9,'#db9133',1.25)
        }
        C.save();C.translate(wx,646);C.rotate(-sign*z/9);C.drawImage(parts,76,73,380,391,-9,-9,18,18);C.restore();
        C.drawImage(parts,604,88,329,377,x-16+sway,y+z,32,37);
      }
      tone(f);
      const sun=glow;
      sun(X0,131,568,344,'#f6944d',.13*f.floor+.31*f.crest+.15*f.flash);
      sun(X0,435,805,432,'#db7540',.18*f.crest+.07*f.flash);
    });
  }
  function shore(t,scale,dx,ty){
    const k=scale;
    C.save();C.translate(X+dx,Y*k+ty);C.scale(k,k);C.translate(-X,-Y);
    if(ty>0){
      C.save();C.scale(1,-1);C.drawImage(delta,0,0,W,91,0,-1,W,91);C.restore()
    }
    C.drawImage(delta,0,0,W,H);
    for(let j=0;j<175;j++){
      const f=hash(j*5),y=573+Math.floor(f*345),w=hash(j*3+26);
      let x=Math.floor(551+(hash(j+69)-.5)*(108+320*f));
      const l=.58*pow(max(0,sin(2*pi*hash(j*13+2)+t*(2+3.1*w))),4);
      if(l<=.01)continue;
      additive(l,()=>{rect(x+sin(2*t+j)*4,y,2+w*19,1+f*1.6,'#ffd57c');if(l>.5&&w>.88)rect(x+6,y-2,1.5,6,'#ffef9c')})
    }
    for (let j=0;j<5;j++){
      let a=(t*.42+.38*j)%1;
      const cx=[750,846,944,1022,1092][j];
      translucent(.55*sin(a*pi),()=>{C.strokeStyle='#ffecb6';C.lineWidth=1.2;C.beginPath();C.ellipse(cx,657+sin(j)*3,7+41*a,1.3+4*a,0,.2,pi*.94);C.stroke()});
    }
    glow(696,215,217,220,'#ffb55a',.12+.043*cos(2*t));
    C.restore()
  }
  // Background seen through an opening that is smaller on its far side.
  // The slit has no debris. Its only texture is the world beneath it.
  function mouth(f){
    const {t,q,d,gap,spread,wake,still,crest,flash}=f;
    if(gap<.15)return;
    const k=1/max(.001,1-q),kb=1/max(.001,BACK-q);
    const hw=gap*k,bw=gap*kb;
    const endY=Y+(104-d)*k, backY=Y+(104-d)*kb;
    const crown=Y+(-418-d)*k,startY=max(-2,crown);
    const entrance=e(7.37,8.94,t);
    const approach=e(9.65,14.42,t);
    const scale=.701+.345*approach+.024*e(13,15.77,t);
    const worldY=55-70*e(9.2,13.7,t);
    C.save();
    C.beginPath();C.rect(X0-hw-1,startY,hw*2+2,max(0,backY-startY+1));C.clip();
    rect(-4,-5,W+8,H+10,'#fff7c0');
    if(entrance>0) {
      translucent(entrance,()=>shore(t,scale,-17*e(11.9,15.55,t),worldY));
      // Horizon light tends towards the home sky at the very top of the gap.
      const yup=crown+5;
      if(yup>-270)rect(0,-6,W,max(0,yup+200),ramp(0,yup-4,0,yup+188,[0,'#ffefc0',.36,'#ffecbcc9',1,'#ffdfa400']));
    }
    translucent(.95*still,()=>rect(0,0,W,H,'#15141e'));
    C.restore();
    // Inward-facing fluted stone and bronze reveals, each at its own depth.
    if(spread<.001&&t<7.15)return;
    if(bw<X0+4)for(let dir of [-1,1]){
      C.save();C.translate(X0,0);C.scale(dir,1);
      const dy=Y+(-418-d)*kb;
      clip([bw-1,dy,hw+1,startY,hw+1,endY+2,bw-1,backY+2]);
      rect(bw-1,-5,hw-bw+4,H+10,ramp(bw,0,hw,0,[0,'#ffdd8f',.09,'#c1804c',.41,'#745044',.73,'#352136',1,'#a96533']));
      for(let j=8;j>=0;j--){
        const z=1+DEPTH*j/9,z2=z+DEPTH/9;
        if(z2<q)continue;
        const x1=gap/(z2-q),x2=gap/max(.001,z-q),w=x2-x1;
        if(x1>X0||w<.62)continue;
        const u=(104-d)/(z2-q),h=Y+u;
        translucent(.71,()=>C.drawImage(gate,271+j%4*51,28,30+j%3*13,656,x1,0,w+1,h));
        rect(x1,0,.7+w*.05,H,'#17131d');rect(x1+w*.1,0,w*.04+.65,H,j%3===0?'#ffe689':'#b48459');
        if(j%3===0)rect(x1+w*.17,0,w*.13,H,'#98572f');
        additive(.42,()=>rect(x1+w*.24,0,.7+w*.032,H,'#d79d64'));
      }
      C.restore();
    }
  }
  function shutter(f,side){
    // Two recessed basalt leaves. No drawing or travel beyond either jamb.
    if(f.gap>=REST)return;
    const edge=f.gap<.15?0:f.gap;
    C.save();C.translate(X0,0);C.scale(side,1);
    C.beginPath();C.rect(0,53,REST,522);C.clip();
    C.translate(edge,0);
    rect(-.25,53,REST+1,522,'#10101a');
    C.drawImage(gate,923,2,146,682,.8,53,REST,521);
    translucent(.62+.16*f.still,()=>rect(0,53,REST,522,'#0e1020'));
    for(let z=0;z<4;z++){
      const lineY=104+z*131;
      fill([1,lineY+11,8,lineY+4,8,lineY-2,20,lineY-14,20,lineY-10,10,lineY,10,lineY+5,1,lineY+14],'#0c0e18');
      line(1,lineY+11,8,lineY+4,'#785136',.85);
      line(8,lineY-2,20,lineY-14,'#5b402d',.87);
    }
    rect(1.7,53,.86,522,'#9b6837');
    rect(5.2,53,1.3,522,'#0c0c14');
    rect(12.4,53,.78,522,'#624530');
    const ember=1-f.still;
    additive(ember,()=>rect(0,53,5,522,ramp(0,0,5,0,[0,'#ffb53b',1,'#ff7b1300'])));
    rect(-.25,53,.88,522,'#110f16');
    additive(.32+.68*ember,()=>rect(.37,53,.66,522,'#ffa933'));
    C.restore()
  }
  function wall(f,side){
    const {q,d,t,up,echo,still,crest,floor,seal,spread,wake,flash}=f;
    if(q>=1||REST/(1-q)>X0+8)return;
    const i=side<0?0:1,base=i?856.5:818.4;
    C.save();C.translate(X0+side*REST,0);C.scale(side,1);
    const body=q>.01?[...outlines[i].slice(0,-2),i?131:141,723,0,723]:outlines[i];
    clip(body);
    const rock=q>.01?foundation:home;
    if(i===1)C.drawImage(rock,base,0,154,639,0,0,154,639);
    else {C.save();C.scale(-1,1);C.drawImage(rock,base-155,0,155,639,-155,0,155,639);C.restore()}
    if(q>.01) {
      C.save();
      if(i===1)C.drawImage(rock,base,613,154,22,0,613,154,112);
      else {C.scale(-1,1);C.drawImage(rock,base-155,613,155,22,-155,613,155,112)}
      C.restore();
    }
    // Detail material on the inner ninety metres resolves as the viewer approaches.
    const inset=e(.53,.87,q);
    if(inset>0){
      translucent(inset*.96,()=>{
        const h=405,top=329;
        if(i===1)C.drawImage(gate,853,0,819,686,0,top,178,h);
        else {C.save();C.scale(-1,1);C.drawImage(gate,0,0,819,686,-178,top,178,h);C.restore()}
        rect(0,top,181,53,ramp(0,top,0,top+53,[0,'#241e2a',1,'#241e2a00']));
      });
      translucent(e(.865,.94,q),()=>{
        C.save();C.beginPath();C.rect(0,476,124,170);C.clip();
        if(i===1)C.drawImage(gate,853,0,819,686,0,476,124,170);
        else {C.scale(-1,1);C.drawImage(gate,0,0,819,686,-124,476,124,170)}
        C.restore()
      });
    }
    // Deepen and cool the resting basalt, then let its bronze seams conduct the light.
    rect(0,0,155,728,ramp(0,0,151,0,[0,'#542c1600',.28,'#4826141a',.7,'#1614202a',1,'#28213b69']));
    translucent(min(.93,.26*floor+.62*still+.16*seal-.16*wake),()=>rect(-1,0,156,728,'#101125'));
    if(floor>.01) {
      const w=4+18*crest;
      additive((.47*floor+.36*crest+.31*spread)*(1-still)*(1-.88*e(.7,.95,q)),()=>{
        rect(0,42,w*2+31,587,ramp(0,0,w*2+31,0,[0,'#ffac34',.28,'#fa771e78',1,'#ff6e1900']));
      });
    }
    const p1=e(2.64,3.20,t)*(1-e(3.78,4.24,t)),p2=e(3.92,4.27,t)*(1-e(5.13,5.56,t));
    for(let path of [...contour[i],...cuts[i]]){
      vein(path,up,p1,.14*floor*(1-still)+.28*crest);
      vein(path,echo,p2,0);
    }
    // Sequential cut-stone slides along three inclined locking seats.
    for(let j=0;j<3;j++){
      const sy=[430,302,163][j], u=ease(3.07+.24*j,3.66+.24*j,t);
      const dir=j%2?1:-1;
      const bx=[66,53,32][j], by=sy-u*13;
      const lit=(.7*pulse(3.56+.24*j,.31,t)+.45*f.wave+.07*floor)*(1-still);
      if(t<2.8)continue;
      translucent(e(2.8,3.35,t),()=>{
        rect(bx-1,sy-30,4,35,'#20171b');rect(bx,sy-30,1,35,'#885635');
        fill([bx-2,by-17,bx+4,by-17,bx+4,by,bx+1,by+3,bx-2,by],'#3e2d29');
        line(bx-2,by-16,bx-2,by,'#cf874c',.85);
        additive(lit,()=>rect(bx-2,by-1,6,2,'#ffc554'));
        glow(bx,by,21,24,'#fc8720',lit*.74);
      });
    }
    if(t>2.66){
      const a=(1-e(5.2,5.84,t)+wake)*(1-.8*e(.65,.94,q));
      additive(a*.83,()=>rect(.35,53,1.8,521,'#ffdf95'));
      const h=up-2;
      if(p1+crest>0)additive(.55*p1+.65*crest,()=>rect(.5,Math.min(568,h),2.8,594-min(h,568),'#ffda79'));
    }
    if(q>.32) {
      // Additional inward piers and insert bands give the gate a human-scale coursing.
      for(let j=0;j<8;j++){
        const x=7.8+j*11.42;
        translucent(inset*.83,()=>{
          rect(x,259,1.1,467,'#100e17');
          rect(x+1.2,259,.35,467,'#eeb46b');
          for(let k=0;k<8;k++){
            const y=390+k*23+(j%3)*3;
            rect(x-1,y,2.1,.38,'#f1bd76')
          }
        })
      }
    }
    C.restore();
    // A hard, thin arris on the outside of each profile.
    C.save();C.translate(X0+side*REST,0);C.scale(side,1);
    const p=outlines[i];
    for(let j=2;j<p.length-2;j+=2){
      let ax=p[j-2],ay=p[j-1],bx=p[j],by=p[j+1];
      const a=clamp(.24*(1-still)+.33*crest+.69*(p1*pulse(up,.09*H,by)+p2*pulse(echo,.08*H,by))+.32*flash);
      line(ax,ay,bx,by,'#221924',1.35);
      additive(a,()=>line(ax,ay,bx,by,'#fbc264',1.4));
    }
    C.restore()
  }
  function threshold(f){
    const {q,t,d,gap,crest,wake,still,spread,flash,floor}=f;
    const project=z=>1/max(.001,z-q),at=z=>Y+(104-d)*project(z);
    const near=at(1),back=at(BACK),fa=gap*project(1),ba=gap*project(BACK);
    if(back<H+1&&gap>.15){
      // A landing, viewed from the camera rather than from above. Each course is
      // projected separately, so the scale and the rate of travel agree.
      const track=gap*.32;
      C.save();
      clip([X0-ba-2,back-1,X0+ba+2,back-1,X0+fa+3,near+3,X0-fa-3,near+3]);
      rect(0,back-2,W,H+4,ramp(0,back,0,near+4,[0,'#ffecaf',.28,'#ae8261',1,'#563c34']));
      for(let j=0;j<9;j++){
        const z=BACK-j*DEPTH/9,z2=z-DEPTH/9, k=project(z),k2=project(z2);
        const yy=at(z),y2=at(z2);
        if(yy>H)break;
        const w=4.8*k,w2=4.8*k2,mu=j%2?.5:0;
        translucent(.64,()=>C.drawImage(gate,85+67*hash(j),36+j*60,592,52,X0-5.8*w,yy,11.6*w,y2-yy+1));
        for(let l=-6;l<6;l++){
          const a=X0+(l+mu)*w,b=X0+(l+mu)*w2;
          if((a-X0>ba*6||a>W)||(a+w<0))continue;
          line(a,yy,b,y2,'#170f1c',.064*k);
          line(a+.05*k,yy,b+.05*k2,y2,'#dc9c62',.024*k);
          line(a,yy,a+w,yy,'#ecd18e',min(.055*k,(y2-yy)*.4));
        }
        for(const s of [-1,1]){
          const a=X0+s*track*k,b=X0+s*track*k2;
          line(a,yy,b,y2,'#180f18',.35*k);
          line(a,yy,b,y2,'#b1783b',.255*k);
          line(a,yy,b,y2,'#ffdd8d',.069*k)
        }
      }
      glow(X0,back,min(1380,ba*1.6),min(120,near-back+35),'#ffcb6e',.73*(1-still));
      C.restore();
    }
    const heights=[574,577,581,585,590,596,602,609,617,626,636];
    const tex=[686,706,729,754,783,814,849,889,941];
    for(let i=0;i<10;i++){
      const z=1-.136*i/10,z2=z-.0136, k=project(z),k2=project(z2);
      if(z<=q)continue;
      let y=Y+((heights[i]-Y)*z-d)*k, y2=Y+((heights[i+1]-Y)*z2-d)*k2;
      if(y>H+1||y2<=y)continue;
      let topWidth=(REST+2.5*i)*k, bottomWidth=(REST+2.5*(i+1))*k2;
      const front=(y2-y)*.25;
      let light=e(2.42+(9-i)*.067,2.65+(9-i)*.067,t);
      C.save();clip([X0-topWidth,y-1,X0+topWidth,y-1,X0+bottomWidth,y2+1,X0-bottomWidth,y2+1]);
      rect(0,y-1,W,y2-y+3,'#433039');
      C.drawImage(gate,0,tex[i%8],W,tex[i%8+1]-tex[i%8],X0-bottomWidth,y,2*bottomWidth,y2-y+1);
      const mix=(1-still)*(.48+.48*crest);
      const edge=ramp(X0-topWidth,0,X0+topWidth,0,[0,'#633f30',.3,'#b77540',.5,'#ffcd72',.7,'#b77540',1,'#704438']);
      translucent(1-.8*e(.71,.95,q),()=>rect(X0-bottomWidth,y-1,2*bottomWidth,front+1,edge));
      translucent(still*.88,()=>rect(0,y-1,W,y2-y+3,'#101125'));
      additive(.7*light*(1-still),()=>rect(0,y-.3,W,min(4,.76*k),'#ffd766'));
      for(let l of [-1,1]) {
        const a=X0+l*topWidth*.88,b=X0+l*bottomWidth*.88;
        line(a,y,b,y2,'#9b642d',min(8,1.4*k));
        additive(light*mix,()=>line(a,y,b,y2,'#ffe294',min(4,.82*k)));
      }
      C.restore();
      glow(X0,y,max(topWidth*1.24,34),min(27,4*k),'#ff9b31',mix*(.2+.22*light+.35*crest));
      glow(X0,y,57,9,'#ffb33f',pulse(2.52+(9-i)*.067,.095,t));
    }
  }
  // Re-occlude the slab feet with the original skyline and the deck procession.
  const fronts=[503,564,523,582,532,583,533,575,565,575,581,594,588,588,592,588,594,581,603,581,604,593,627,593,627,587,635,587,636,594,651,610,645,614,671,614,682,624,678,629,680,632,684,632,688,638,731,639,735,632,745,632,749,635,753,632,766,638,773,631,781,631,785,638,831,639,835,632,848,632,855,639,883,638,889,632,909,632,916,638,946,638,950,632,956,632,959,638,967,637,967,625,978,625,978,612,974,612,993,592,1007,592,1007,582,1015,582,1016,592,1024,593,1031,603,1031,576,1028,575,1028,569,1094,544,1097,550,1094,552,1094,581,1098,581,1098,573,1108,573,1109,521,1128,521,1129,544,1162,543,1189,559,1189,677,504,677];
  function deck(f){
    if(f.q>.77)return;
    const {t,q,d,crest,gap,floor,still,spread,flash}=f;
    plane(f,.864,()=>{
      C.save();
      if(q>.01){
        clip([...fronts.slice(0,-4),1189,882,504,882]);
        C.drawImage(home,497,512,702,374,497,512,702,374);
      }else{
        clip(fronts);C.drawImage(home,497,512,702,170,497,512,702,170);
      }
      tone(f);C.restore();
      glow(1169,629,62,54,'#f77a11',(.12+floor*.55)*(.9+.1*sin(t*13.4)));
      glow(X0,646,299,39,'#ff9d33',(.41*floor+.16*spread)*(1-still));
      for(let side of [-1,1]){
        const left=side===-1,wing=left?[97,211,413,616,751]:[1583,1468,1266,1057,920],start=left?1.46:1.60;
        const j=e(start,2.48,t),xb=wing[0]+(X0-wing[0])*j,pre=1-e(5.58,5.95,t)+.33*spread;
        const echo=e(4.5,5.42,t),xEcho=X0+(wing[0]-X0)*echo;
        additive((.63+.32*crest)*j*pre,()=>rect(wing[0],655.5,xb-wing[0],2.65,'#efac52'));
        glow((xb+wing[0])/2,656,abs(xb-wing[0])*.65,23,'#fe9021',j*pre*(.29+.46*crest));
        for(let k=1;k<wing.length;k++){
          const x=wing[k],a=sm(clamp(((xb-x)*(-side)+14)/25)),b=exp(-abs(x-xb)/63),c=pulse(xEcho,130,x)*pre;
          if(k<4) {
            additive((a*.83+c*.4)*pre,()=>{rect(x-5,657,10,9,'#fdac36');rect(x-2,659,5,4,'#ffe7a4')});
            glow(x,662,47,50,'#f8881f',pre*(a*.31+b*.90+c));
          }
        }
        for(let u=0;u<2;u++){
          const x=(wing[u+1]+wing[u+2])*.5;
          additive(.45*(.19+crest+.47*pulse(xEcho,100,x))*j*pre,()=>{
            C.beginPath();C.ellipse(x,735,73,67,0,pi,2*pi);C.strokeStyle='#ffae52';C.lineWidth=1.8;C.stroke()
          });
        }
        glow(xb,654,63,29,'#ffc252',sin(j*pi)*.92);
        glow(xEcho,656,124,39,'#ffb33e',sin(echo*pi)*.96);
        glow(wing[0],646,36,32,'#ff912a',pulse(.50+(left?0:.16),.18,t)*.83);
        glow(left?105:1576,818,52,49,'#ff9922',pulse(1.54+(left?0:.16),.14,t)*.70);
      }
    });
    // The approach is nearer the eye. Texture its treads separately as they pass below.
    if(q>.0001&&q<.63){
      for(let i=0;i<18;i++){
        const y0=665+16*i,y1=y0+16, z=.864-i*.021,z2=z-.021;
        if(q>=z)continue;
        const y=Y+((y0-Y)*z-d)/(z-q),b=Y+((y1-Y)*z2-d)/max(.001,z2-q),k=z/(z-q);
        if(y>H||y>=b)continue;
        const x=X0-X0*k;
        C.save();
        const l=(54+Math.max(0,y0-696)*.325)*k,r=(54+Math.max(0,y1-696)*.325)*z2/(z2-q);
        clip([X0-l,y-.43,X0+l,y-.43,X0+r,b+.43,X0-r,b+.43]);
        C.drawImage(home,0,y0,W,min(16,H-y0),x,y-.35,W*k,b-y+.76);
        translucent(.92*f.dark,()=>rect(0,y,W,b-y,'#101731'));
        C.restore();
      }
    }
  }
  function lighting(f){
    const {t,q,gap,crest,spread,wake,still,flash,up,echo}=f;
    const loss=1-e(.59,.94,q), k=1/max(.001,1-q),g=gap*k;
    if(loss>0){
      const X=X0, y=Y+(104-f.d)*k;
      const stoke=(.12*f.floor+.48*crest+.19*wake+flash*.98)*(1-still);
      glow(X,y,290*k,112*k,'#ffae43',stoke*loss);
      glow(X,348,149*k+g*.37,512*k,'#ffad38',stoke*loss*(1-spread)*.96);
      glow(X,y-81*k,415*k,470*k,'#ffb035',loss*(.25*crest+.54*flash));
      const cap=Y-(417+f.d)*k;
      if(cap>-109){
        const wt=e(0,18,gap)*(1-still)*e(-109,7,cap);
        // A little light carries past the stone tips into the upper sky.
        glow(X,cap+15,2*g+37,111,'#ffcf90',.54*wt);
        glow(X,cap-1,g*1.72+58,62,'#ffdd9e',.58*wt);
      }
      glow(X,cap+12,g+108,151,'#ffbe64',loss*(.64*wake+.5*crest+.44*flash));
      for(let side of [-1,1]){
        const bw=gap/max(.001,BACK-q);
        glow(X+side*g,336,54*sqrt(k),624,'#ffb03f',stoke*loss*.92);
        glow(X+side*bw,366,33*sqrt(k),682,'#ffe39e',loss*(.27*spread+.15*flash));
        if(t>2.7&&t<5.55){
          const l=e(2.7,3.01,t)*(1-e(3.7,3.87,t));
          const m=e(4.12,4.4,t)*(1-e(5.2,5.48,t));
          glow(X+side*(g+32),up,123,128,'#ff8b23',l*.71);
          glow(X+side*(g+49),echo,149,146,'#ffa33f',m*.91);
        }
      }
    }
    const pass=pulse(13.45,.31,t);
    glow(X0,906,1312,815,'#ffe0a2',.35*pass);
    shade(.31*e(.13,.5,q)*(1-e(.72,1.075,q)));
  }
  // Dust is emitted at the moment of contact. The larger chips fall back
  // while a softer haze rides the air displaced along the stepped masonry.
  const sockets=[
    // Distance from centre, height, size, propagation delay, amount of dust
    [61,632,1.07,0,18],[101,635,.85,.043,13],[117,651,.53,.112,10],
    [221,658,.61,.143,9],[422,663,.38,.245,6],
    [112,364,.66,.036,10],[96,252,.44,.112,6],[78,158,.35,.059,5],
    [35,599,.47,.029,9],[65,708,.58,.178,8],[110,793,.44,.233,7]
  ];
  const grit=[], mist=[];
  for(let side of [-1,1])sockets.forEach(([x,y,r,delay,count],j)=>{
    const seed=10000+(side>0?7000:0)+j*527;
    const lag=delay+.046*hash(seed);
    if((j===7&&side>0)||(j===6&&side<0)||(j===10&&side===-1))return;
    for(let i=0;i<count;i++){
      const v=seed+i*20,rand=k=>hash(v+k);
      mist.push({side,x:x+r*(rand(1)-.5)*57,y:y+2-rand(2)*5,
        start:lag+rand(3)*.188,life:.84+rand(4)*1.44,
        vx:r*(19+rand(5)*98),vy:r*(14+rand(6)*71),
        radius:r*(9+rand(7)*18),a:.11+.17*rand(8),spin:(rand(9)-.5)*2,
        hue:['#a28777','#c49f7b','#8b7980','#d3b288','#a89383'][i%5]});
      for(let b=0;b<2;b++){
        const k=10+b*5;
        grit.push({side,x:x+(rand(k)-.5)*54*r,y,sz:(.75+rand(k+1)*1.87)*sqrt(r),
          start:lag+rand(k+2)*.133,vx:r*(-32+rand(k+3)*188),
          vy:(58+rand(k+4)*169)*sqrt(r),color:['#f2dfb6','#b79578','#dfb277','#8c7980'][(i+b)%4]});
      }
    }
  });
  const curl=[-1,.34,-.99,-.10,-.82,-.15,-.79,-.56,-.52,-.65,-.42,-.9,-.08,-.87,.14,-1,.49,-.74,.53,-.42,.78,-.44,.81,-.15,.98,-.10,1,.34,.6,.62,.23,.53,.06,.75,-.53,.61];
  function dust(f){
    const time=f.t-impact;
    if(time<0||time>2.95)return;
    for(const p of mist){
      const a=time-p.start,u=a/p.life;
      if(u<=0||u>=1)continue;
      const drift=(1-exp(-a*3.1))*.45+a*.29, distance=p.x+p.vx*drift;
      const r=p.radius*(.32+.94*(1-exp(-a*3.4))+.33*a);
      const x=X0+p.side*distance+sin(5*a+p.x)*a*5,y=p.y-p.vy*drift;
      const op=p.a*e(0,.14,a)*(1-e(.15,1,u))*e(f.gap+r*.25,f.gap+r+7,distance);
      if(op<.003)continue;
      glow(x,y,r*1.94,r*1.39,'#f1ba86',op*.52);
      translucent(op*.73,()=>{
        C.translate(x,y);C.rotate(p.spin*(.31+a*.75));C.scale(p.side*r,r*(.58+.33*u));
        fill(curl,p.hue);
        fill([-.79,-.56,-.52,-.65,-.42,-.9,-.08,-.87,.14,-1,.49,-.74,.10,-.79,-.29,-.63,-.39,-.66,-.48,-.5],'#f6d393');
      });
    }
    for(const p of grit){
      const a=time-p.start;
      if(a<=0||a>1.3)continue;
      const dist=p.x+a*p.vx/(1+a*.89),x=X0+p.side*dist,y=p.y-a*(p.vy-236*a);
      const h=p.sz;
      const alpha=.86*e(0,.069,a)*(1-e(-5,21,y-p.y))*e(f.gap+2,f.gap+10,dist);
      translucent(alpha,()=>rect(Math.round(x),Math.round(y),h,h*(.78+.38*abs(sin(a*6+p.x))),p.color));
    }
  }
  function draw(t){
    const f=state(t);C.save();C.scale(C.canvas.width/W,C.canvas.height/H);
    C.imageSmoothingEnabled=true;
    const [x,y]=shudder(t,[[1.54,2.4,8],[1.7,3.8,9],[2.46,2.1,10],[3.58,1.8,7],[4.93,2.7,7],[5.85,7.4,6.9],[7.2,3.9,6.8],[9.69,2.9,7.5]]);
    const flutter=sin(38.1*t)*cos(19.2*t)*sin(pi*f.spread);
    const breath=1.015;
    C.translate(X0+x+flutter*.5,Y+y+flutter);C.scale(breath,breath);C.translate(-X0,-Y);
    rect(0,0,W,H,'#211b25');
    surroundings(f);
    mouth(f);
    plane(f,1,()=>{shutter(f,-1);shutter(f,1);wall(f,-1);wall(f,1)});
    threshold(f);
    deck(f);
    lighting(f);
    dust(f);
    C.restore()
  }
  return draw
}
if(typeof module!=='undefined')module.exports=makeCrossing;
