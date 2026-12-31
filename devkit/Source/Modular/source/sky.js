function drawSky(c,world,style){
  c.save();
  const cut=style===2,big=style===0,k=big?.5:1;
  let seed=54733+world*731;
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const mix=(A,B,t)=>'#'+[1,3,5].map(i=>{
    let a=parseInt(A.slice(i,i+2),16),b=parseInt(B.slice(i,i+2),16);
    return Math.max(0,Math.min(255,Math.round(a+(b-a)*t))).toString(16).padStart(2,'0')
  }).join('');
  function box(col,x,y,w,h){
    c.fillStyle=col;
    if(cut)c.fillRect(x,y,w,h);
    else c.fillRect(Math.round(x*k)/k,Math.round(y*k)/k,Math.max(1,Math.round(w*k))/k,Math.max(1,Math.round(h*k))/k);
  }
  function path(a){
    c.beginPath();c.moveTo(a[0],a[1]);
    for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
    c.closePath()
  }
  // Rasterise flat silhouettes at the actual sprite resolution.
  function shape(col,a){
    c.fillStyle=col;
    if(cut){path(a);c.fill();return}
    let lo=360,hi=0;
    for(let i=1;i<a.length;i+=2){lo=Math.min(lo,a[i]);hi=Math.max(hi,a[i])}
    const limit=Math.min(360*k,Math.ceil(hi*k));
    for(let j=Math.max(0,Math.floor(lo*k));j<limit;j++){
      const xs=[],y=(j+.5)/k;
      for(let m=0,n=a.length-2;m<a.length;n=m,m+=2)
        if((a[m+1]>y)!==(a[n+1]>y))xs.push(Math.round(k*(a[m]+(y-a[m+1])*(a[n]-a[m])/(a[n+1]-a[m+1]))));
      xs.sort((a,b)=>a-b);
      for(let i=0;i<xs.length-1;i+=2)if(xs[i+1]>xs[i])c.fillRect(xs[i]/k,j/k,(xs[i+1]-xs[i])/k,1/k);
    }
  }
  function disc(col,x,y,rad){
    if(cut){c.fillStyle=col;c.beginPath();c.arc(x,y,rad,0,Math.PI*2);c.fill();return}
    for(let a=0;a<Math.round(rad*k);a++){
      const f=Math.round(Math.sqrt(Math.max(0,rad**2-((a+.5)/k)**2))*k)/k;
      box(col,x-f,y+a/k,f*2,1);box(col,x-f,y-(a+1)/k,f*2,1)
    }
  }
  function etch(col,a,angle=1,gap=2.8){
    if(!cut)return;
    const x=a.filter((_,i)=>!(i%2)),y=a.filter((_,i)=>i%2);
    const l=Math.min(...x),w=Math.max(...x)-l,y0=Math.min(...y),h=Math.max(...y)-y0;
    c.save();path(a);c.clip();c.beginPath();
    for(let i=l-h;i<l+w+h;i+=gap){c.moveTo(i,y0);c.lineTo(i+h*angle,y0+h)}
    c.strokeStyle=col;c.lineWidth=.47;c.stroke();c.restore()
  }
  function wash(A,B,y0,y1,bands=12){
    for(let i=0;i<bands;i++){
      const q=mix(A,B,i/(bands-1)),y=y0+(y1-y0)*i/bands;
      box(q,0,y,640,(y1-y0)/bands+2);
      if(!cut&&!big&&i){
        for(let x=0;x<640;x+=2)if((x+i)%23<14)box(q,x,-1+y,1,1);
      }
    }
  }
  const sea=world===1,fire=world===2;
  const [zen,mid,haze,sun,cloud,lit,shade]=[
    ['#ac7965','#f8c587','#fff2c6','#fffbe1','#e6ac79','#ffe7a7','#af7770'],
    ['#182639','#488184','#ace0c1','#fff5ca','#4b8a8b','#a1d9bf','#35586a'],
    ['#7f302c','#e76e3d','#ffc174','#fff5a6','#bf4c2b','#ffa357','#883228']
  ][world];
  wash(zen,mid,0,111,big?7:13);wash(mid,haze,111,225,big?7:13);box(haze,0,225,640,136);
  const [sx,sy,sz]=[[320,130,61],[91,56,30],[551,63,38]][world];
  c.save();
  for(let i=6;i>0;i--){
    c.globalAlpha=fire?.125:sea?.075:.1;
    disc(fire?'#ff8b21':sun,sx,sy,sz*(1.015+i*.22))
  }
  c.restore();
  if(sea||fire){
    for(let i=0;i<78;i++){
      let x=Math.floor(r()*640),y=Math.floor(r()**1.5*85);
      if(big&&i>21)continue;
      box(i%7===0?sun:mix(zen,lit,.55),x,y,1,1);
      if(i%18===0&&!big)shape(lit,[x-2,y+.5,x,y,x+.5,y-3,x+1,y,x+3,y+.5,x+1,y+1,x+.5,y+4,x,y+1]);
    }
  }
  disc(sun,sx,sy,sz);
  if(fire){
    disc('#ffd268',sx,sy-1,sz-.65);disc('#241c27',sx,sy-1.6,sz-2);
    shape(sun,[sx-61,sy+sz-1,sx,sy+sz-3,sx+45,sy+sz-1,sx,sy+sz+1]);
    shape('#fffcdc',[sx-10,sy+sz-1,sx-1,sy+sz-2,sx,sy+sz-9,sx+1,sy+sz-2,sx+10,sy+sz-1,sx+1,sy+sz,sx,sy+sz+13,sx-1,sy+sz])
  }
  function plume(x,y,w,h,A,B,C){
    const l=(col,...a)=>shape(col,a.map((v,i)=>i%2?y+v*h:x+v*w));
    l(A,-.08,.82,.08,.54,.27,.54,.31,.3,.38,.32,.49,-.1,.55,-.15,.62,-.52,.71,-.43,.78,-.67,.9,-.72,.95,-.42,1,-.38,1.14,.36,1.23,.42,1.29,.56,.88,.54,.84,.71,.67,.67,.56,.88,.38,.75);
    l(B,.18,.52,.33,.23,.37,.26,.48,-.17,.54,-.22,.61,-.58,.71,-.5,.78,-.74,.91,-.76,.97,-.43,1,-.4,1.08,-.03,.96,-.3,.91,-.3,.86,-.56,.75,-.42,.68,-.27,.61,-.39,.58,.02,.47,.03,.35,.42);
    l(C,.54,.72,.68,.44,.74,.38,.79,.07,.87,.4,.96,.48,.84,.49,.79,.63);
    l(B,-.02,1.17,.37,1.01,.44,1.12,.33,1.22);
    l(A,.28,1.25,.84,1.22,.7,1.4,.48,1.43)
  }
  if(sea){plume(126,65,136,9,cloud,lit,shade);plume(70,80,-126,11,cloud,lit,shade);plume(443,76,145,15,cloud,lit,shade)}
  else if(fire){plume(517,86,111,10,cloud,lit,shade);plume(138,48,-161,14,cloud,lit,shade);plume(202,77,222,10,cloud,lit,shade)}
  else {plume(127,33,-173,15,cloud,lit,shade);plume(465,47,194,19,cloud,lit,shade);plume(367,71,150,7,mid,lit,cloud);plume(243,89,-183,11,mid,lit,cloud)}
  // Distant lace of peaks.
  function ridge(y,amp,base){
    let a=[-6,367,-6,y],x=-6;
    while(x<654){
      x+=10+r()*28;
      const yy=y-amp*(.3+.7*Math.abs(x-320)/320)*(.2+.8*r());
      a.push(x-9,yy+11,x-7,yy+10,x,yy,x+4,yy+2,x+10,yy+10)
    }
    shape(base,[...a,x+10,369])
  }
  ridge(198,107,mix(haze,cloud,.39));ridge(231,112,mix(haze,shade,.32));
  // Local coordinates are always measured inward from the edge of the frame.
  function flank(right,xx,yy,u=1,v=u){
    const X=x=>right?640-xx-x*u:xx+x*u,Y=y=>yy+y*v;
    const A=a=>a.map((e,i)=>i%2?Y(e):X(e));
    return [(col,...a)=>shape(col,A(a)),(col,...a)=>etch(col,A(a),right?-.65:.65,2.4),X,Y]
  }
  if(world===0){
    function mountain(right,x,y,u,v,a,b,d,e){
      const [p,h]=flank(right,x,y,u,v);
      p(a,-94,165,-49,71,-41,72,-24,36,-15,31,-13,22,-9,24,0,0,8,7,19,37,28,44,32,63,42,66,61,97,65,96,79,122,84,120,105,143,130,194,178,356,-94,356);
      p(b,-71,139,-42,90,-32,82,-21,52,-13,51,-8,32,-3,26,0,0,8,7,19,37,28,44,32,63,42,66,61,97,77,132,34,84,18,70,23,88,-2,56,-17,83,-14,61);
      p(d,0,0,8,7,19,37,28,44,32,63,42,66,61,97,47,81,39,80,25,61,17,59,12,39,6,36,11,53,4,43);
      p(d,-35,115,-24,93,-10,79,-4,45,2,63,-7,91,-19,101);
      p(d,45,112,29,101,7,67,37,101,57,112,63,104,75,129,83,127,99,151,72,131,82,150,55,125);
      p(b,-58,159,-23,109,-16,109,0,93,9,77,30,125,17,111,21,138,1,106);
      p(e,-14,25,-9,24,0,0,8,7,17,32,10,24,4,14,6,26,1,22,-2,13,-8,31,-8,26,-18,37);
      p(e,24,46,28,44,32,63,42,66,53,86,37,70,30,69);
      p(e,-3,64,1,57,0,68,-7,82);
      h(b,-58,140,-29,76,-14,55,-24,89);
      h(d,-19,107,-7,91,9,83,4,91,-14,128);
      h(b,-38,76,-21,56,-17,63,-29,84);
      h(b,-28,148,4,117,43,168,33,178);
      h(a,15,41,31,66,40,69,60,101,31,80,19,60);
      h(d,11,115,31,125,47,151,21,135)
    }
    for(const side of [false,true]){
      mountain(side,side?147:111,side?83:108,side?.62:.87,side?.74:.67,'#d7a47f','#e9b880','#f8d397','#ffe8b5');
      mountain(side,side?56:19,side?121:69,side?1.27:1.04,side?1.08:1.4,'#a16b61','#c68967','#e9af76','#ffe7a5');
      mountain(side,side?4:-41,side?162:142,1.2,1.1,'#674d52','#966260','#c28a69','#e9b480')
    }
    plume(222,198,-119,12,'#efc998','#ffe6b1','#dcaf89');
    plume(440,215,164,9,'#efc998','#ffe6b1','#dcaf89');
    ridge(294,88,'#b58673');
    for(let i=0;i<9;i++){
      const x=-126+101*i;
      plume(x,258+10*Math.sin(i*1.5),166,24,'#edc399','#ffe0ab','#dbab8f')
    }
    wash('#edc399','#fff2c6',274,362,7);
    for(const side of [false,true]){
      const [p,h]=flank(side,0,side?237:222,side?.89:1);
      p('#56414b',-4,2,9,7,24,35,31,39,46,60,56,62,69,90,90,100,92,107,111,111,134,167,-4,167);
      p('#896061',-2,0,9,7,24,35,31,39,46,60,56,62,69,90,90,100,92,107,111,111,121,133,98,118,86,117,65,100,54,94,32,60,16,45);
      p('#daa277',-1,0,9,7,24,35,31,39,46,60,56,62,65,83,50,67,43,66,26,42,17,37);
      h('#b7846a',1,21,36,66,57,95,14,62)
    }
  }
  if(sea){
    function stack(side,x,y,u,v,a,b,d,e){
      const [p,h]=flank(side,x,y,u,v);
      p(a,-31,194,-25,137,-19,126,-16,75,-12,69,-9,24,-6,22,-4,4,0,0,5,4,8,7,9,38,12,42,12,57,17,64,18,119,23,126,26,156,41,194);
      p(b,-24,172,-12,127,-10,73,-5,57,-5,30,1,1,8,7,9,38,12,42,12,57,17,64,18,119,23,126,26,156,40,194,12,190,3,121,-2,89,-1,162,-5,135);
      p(d,0,1,5,4,8,7,9,38,12,42,12,57,17,64,18,119,11,101,8,54,4,84,5,36,2,31,2,19);
      p(d,-16,106,-10,84,-10,105,-19,128);
      p(d,13,137,19,121,26,156,24,163);
      p(e,-12,10,-7,7,-4,1,-1,2,0,-1,9,0,11,4,13,5,8,9,1,8,-4,13,-3,9,-7,13,-7,19,-9,13);
      p(e,-22,73,-18,71,-16,67,-11,68,-7,65,-5,68,-13,75,-14,81,-17,77,-19,83,-19,74);
      p(e,10,57,16,56,17,53,24,52,22,55,18,57,17,63,15,62,14,67);
      h(d,-9,107,-8,64,1,32,-3,97);
      h(a,8,128,15,104,17,113,13,155)
    }
    for(const side of [true,false]){
      for(let i=0;i<8;i++){
        const x=i*27+24+r()*17,y=r()*65+114;
        stack(side,x,y,.45+r()*.86,(280-y)/190,'#629392','#76a89b','#87b8a2','#699d8d');
      }
      stack(side,side?50:9,side?53:112,1.38,1.33,'#2e5562','#387077','#508c84','#315e5c');
      stack(side,side?104:80,side?126:147,.93,1.1,'#426d78','#508686','#76aea0','#3d7671');
    }
    plume(218,202,-173,8,'#7db0a4','#ace0c1','#699e96');
    plume(372,222,230,8,'#7db0a4','#ace0c1','#699e96');
    wash('#83baa9','#5c9894',248,259,3);
    wash('#629f99','#213a4b',259,363,11);
    for(let i=0;i<233;i++){
      const x=r()*640,y=260+r()*102;
      const d=Math.min(Math.abs(92-x),Math.abs(586-x));
      const q=mix('#5f9a93','#18354b',(y-259)*.01);
      box(mix(q,d<33&&r()>.2?'#bbedd1':'#213f51',.4),x,y,3+r()*33,1);
    }
    for(let i=0;i<61;i++){
      const y=260+r()*92, x=90+(r()-.5)*(39+(y-260)*.48);
      if(big&&i>23)continue;
      box(i%5===0?'#fff5ca':'#8accb6',x,y,2+r()*13,1)
    }
    // Arching reeds and pod-like luminous seed heads.
    for(const side of [true,false]){
      const [p,h,X,Y]=flank(side,0,0);
      p('#142636',-4,279,13,290,43,296,49,304,58,306,69,317,77,318,90,337,108,341,121,348,143,354,151,363,-4,363);
      p('#24424a',-3,274,13,290,42,296,49,304,58,306,69,317,77,318,85,333,73,325,61,321,42,311,23,318,-3,305);
      h('#4d806a',-3,274,13,290,43,296,66,317,45,312,11,301);
      for(let i=0;i<17;i++){
        const x=(i/18)*100-8, y=292+Math.max(0,x-27)*.73,
              f=r()*80+37,dx=r()*.75-.25,x1=x+f*dx;
        const col=i%3===0?'#315654':'#16343e';
        p(col,x-2,y+7,x+dx*f*.3-2,y-f*.52,x1-(big?1.2:.66),y-f-2,x1+(big?1.2:.66),y-f-2,x+dx*f*.3+1,y-f*.52,x+2,y+7);
        p(col,x,y+12,x+11,y-f*.24,x+26,y-f*.44,x+18,y-f*.18,x+5,y+10);
        p(col,x,y+4,x-16,y-f*.22,x-25,y-f*.45,x-13,y-f*.34,x+2,y-2);
        if(i%3===1||i===6){
          p('#28444b',x1-4,y-f+4,x1+dx*18,y-f-21,x1+5,y-f-3,x1+2,y-f+6);
          p('#ffc06e',x1-2,y-f-2,x1+dx*18,y-f-21,x1+3,y-f-5,x1,y-f);
          p('#ffedac',x1,y-f-4,x1+dx*18,y-f-21,x1+1,y-f-6)
        }
      }
    }
  }
  if(fire){
    function mesa(side,x,y,u,v,a,b,d,e){
      const [p,h]=flank(side,x,y,u,v);
      p(a,-68,230,-66,46,-46,42,-42,27,-32,23,-31,7,-36,4,-35,0,15,0,16,8,11,11,13,43,16,46,17,52,13,55,17,78,22,80,23,105,49,147,58,148,95,229);
      p(b,-52,94,-37,74,-32,23,-31,7,-36,4,-35,0,15,0,16,8,11,11,13,43,16,46,17,52,13,55,17,78,22,80,23,105,49,147,-5,125,-20,93,-10,78,-22,49,-29,42,-27,64);
      p(d,-35,0,15,0,16,8,-29,7,-35,4);
      p(d,1,9,11,9,13,42,7,43,5,52);
      p(d,-16,45,13,43,16,46,17,52,-7,49);
      p(d,6,56,13,55,17,78,22,80,23,105,49,147,25,127,7,93,13,91,9,81);
      p(e,-34,0,15,0,16,3,4,1,-3,3,-8,1,-33,2);
      p(e,11,55,13,55,17,78,14,74);
      p(a,-31,7,11,10,0,12,-24,12,-22,41,-29,28);
      p(a,1,17,2,29,-1,42);
      p(a,-18,51,14,52,-10,55,-12,69);
      p(a,-2,74,6,90,4,96,-16,85);
      h(a,-17,12,0,12,-3,40,-12,44);
      h(d,-24,87,-2,76,15,98,-33,144);
      h(a,3,57,5,76,-4,79,-10,61);
      h(b,11,102,19,93,30,122)
    }
    for(const side of [true,false]){
      mesa(side,143,side?141:96,1.15,1,'#af5039','#ce633b','#ed8c46','#ffbd5b');
      mesa(side,72,side?163:128,.48,1,'#813738','#923335','#df6531','#ff9747');
      mesa(side,1,side?119:79,2,1.03,'#773038','#9b3a31','#e0632e','#ff9e43');
    }
    plume(472,190,172,9,'#d36737','#f6934b','#ac432e');plume(123,216,-138,7,'#d36737','#f6934b','#ac432e');
    ridge(249,51,'#aa4b34');
    ridge(263,52,'#883531');
    wash('#883531','#5f2b34',261,359,9);
    plume(376,254,168,12,'#ac452e','#ce633b','#9c422f');
    plume(202,249,-129,9,'#ac452e','#ce633b','#9c422f');
    plume(110,281,163,14,'#923832','#aa4634','#79302b');
    plume(537,297,-146,11,'#823132','#973930','#692733');
    for(const side of [true,false]){
      const [p,h]=flank(side,0,side?204:225,side?.88:1);
      p('#462630',-2,-7,26,-4,31,7,15,12,19,39,34,41,49,62,48,70,97,76,108,94,105,99,115,126,149,128,185,170,182,188,-3,188);
      p('#7d3030',-1,-7,26,-4,31,7,15,12,19,39,34,41,49,62,48,70,97,76,108,94,80,89,75,97,53,95,33,66,20,71,7,43,2,14);
      p('#ca4d26',-1,-7,26,-4,29,1,13,-2,0,1);
      p('#c44725',20,39,34,41,49,62,30,49);
      p('#b84c29',41,72,97,76,103,84,55,77);
      h('#d35b2d',15,70,77,78,77,97,48,91)
    }
  }
  c.restore();
}
