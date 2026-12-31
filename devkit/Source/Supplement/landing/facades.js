// Each bay has the same foundation datum. Roof styles follow movement, entry shells follow body.
function facade(c,s,p,t=0,v=0,cap=false){
 c.save();
 c.beginPath();c.rect(-34,cap?-54:-49,68,cap?54:49);c.clip();
 // Keep the central mount at full height, even on work bays.
 if(!cap && (v&4)) p={...p,face:p.mid,mid:p.dark,dark:p.deep,light:p.face,rim:p.light};
 const {ink:I,deep:D,dark:K,mid:M,face:F,light:L,rim:W,trim:G,shade:S,accent:A,bright:B,glow:Y}=p;
 const {age:k,m,b}=s,modern=k>=2,space=k===3;
 const glass=space?B:Y;
 const r=Math.round,pi=Math.PI;
 const R=(col,x,y,w=1,h=1)=>{c.fillStyle=col;c.fillRect(r(x),r(y),r(w),r(h))};
 const P=(col,...v)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(r(v[j]),r(v[j+1]));c.closePath();c.fill()};
 const line=(col,n,...v)=>{c.strokeStyle=col;c.lineWidth=n;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(r(v[j])+.5,r(v[j+1])+.5);c.stroke()};
 const E=(col,x,y,w,h=w)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fill()};
 const pair=fn=>{for(let dir of [-1,1]){c.save();c.scale(dir,1);fn(dir);c.restore()}};
 function cornice(x,y,w,tone=F,h=4){
   R(I,x,y,w,h);R(K,x+1,y+1,w-2,h-2);R(tone,x+1,y+1,w-2);R(L,x+2,y+1,r(w*.38));R(W,x+3,y+1,2);
   if(h>=5)for(let j=3;j<w-2;j+=6){R(M,x+j,y+2,2,h-3);R(G,x+j,y+2)}
 }
 function windowBand(x,y,w,h,step=5){
    R(I,x,y,w,h);R(D,x+1,y+1,w-2,h-2);
    for(let n=2;n<w-step+2;n+=step){
      let z=(n*43-x+v*3)%11,lamp=z%5!==2;
      R(lamp?(space?S:G):M,x+n,y+1,step-1,h-2);
      R(lamp?(space?A:glass):F,x+n,y+2,step-2,h-3);
      R(lamp?Y:L,x+n,y+2,1,h-3);
      if(h>=6)R(lamp?(space?B:G):K,x+n,y+3,step-2)
    }
    R(M,x+1,y+h,w-2);R(F,x+2,y+h,Math.max(1,w*.52))
 }
 function spiral(x,y,rad,lit){
   // A nacre shell or copper induction coil built around a common turn.
   let p=[];
   for(let j=0;j<=41;j++){let a=.25+j*.244,rr=rad*(1-j/49);p.push(x+rr*Math.cos(a),y+rr*Math.sin(a))}
   line(I,4,...p);line(lit?B:G,2,...p);line(lit?Y:L,1,...p.slice(12,56));E(Y,x-1,y,1.5)
 }
 function hatch(){
   // Door apertures are cut procedurally so the entire lintel changes with body width.
   let H=[12,15,16,19][b]+(cap?2:0),half=[11,8,6,9][b]+(cap?2:0);
   let rim=space?L:k===0?F:G;
   for(let row=0;row<H;row++){
     let f=row/H;
     let radius=b===0?half-(row<2?4:row<4?2:row>H-4?3:0):
       b===1?half-(row===0?1:0):
       b===2?(f<.23?half-2:f<.62?half+3:half-1):
       Math.max(3,r(half*Math.sqrt(Math.max(0,1-(f*1.35-1)**2))));
     let y=row-H-2;
     R(I,-radius-2,y,radius*2+4);
     R(row<2?L:rim,-radius-1,y,radius*2+2);R(row<2?G:M,radius,y);
     if(row===0)continue;
     R(I,-radius+1,y,radius*2-2);
     if(row<3)continue;
     R(D,-radius+2,y,radius*2-4);
     if(row>=4&&radius>4) {
       R(modern?S:G,-radius+3,y,2*radius-6);
       if(row>=5){
         R(modern?glass:Y,-radius+3,y,2*radius-7);
         R(row<H-3?K:D,-1,y,2);
         if(!cap&&v%3===0)R(M,2,y,radius-4)
       }
     }
   }
   if(b===1){
     cornice(-half-3,-H-4,2*half+6,cap?G:F);
     for(let q of [-1,1]){R(I,q*half-2,-H,4,H);R(rim,q*half-1,-H+1,2,H-2);R(q===1?M:L,q*half,-H+1,1,H-2)}
   }else if(b===3){
     pair(q=>{R(I,half-2,-11,4,3);R(q<0?L:G,half-2,-10,3)})
   }else if(b===2){R(L,-half-3,-H+2,4);R(G,half,-H+2,4)}
   cornice(-half-2,-4,half*2+4,modern?L:G);R(k>1?glass:L,-half+2,-2,2*half-4)
 }
 if(m===3){
   // A shell whose inner turns are retained as the outer vault is rebuilt.
   let a=k===0?26:k===1?28:31,cy=k===0?-14:-18,hh=k===0?21:27;
   E(I,0,cy,a+1,hh);E(K,0,cy,a-1,hh-1);E(F,-1,cy-2,a-3,hh-4);
   E(L,-4,cy-4,a-6,hh-6);E(M,3,cy,a-7,hh-5);E(K,2,cy+3,a-10,hh-5);
   for(let n=1;n<14;n++){
     let ang=pi+n*pi/14,cs=Math.cos(ang),sn=Math.sin(ang);
     let x=a*cs,y=cy+hh*sn;
     line(I,2,x,y,x-cs*8+sn*3,y-sn*8-cs*3);
     line(n%3?L:W,1,x+1,y+1,x-cs*6+sn*3+1,y-sn*6-cs*3+1);
     if(modern){R(n%2?B:A,x-cs*3-1,y-sn*3,2,2)}
   }
   if(k===1||space){
     pair(d=>{
       P(I,18,-8,27,-26,32,-27,34,-8,32,-1,17,-1);
       P(d<0?F:M,19,-7,28,-25,31,-25,32,-8,30,-3,19,-3);
       P(d<0?L:K,22,-7,30,-18,28,-7);
       R(G,27,-13,5);R(I,28,-11,2,5);
       R(modern?B:L,28,-9,1,3)
     })
   }
   if(modern){
     windowBand(-22,-29,44,7,5);cornice(-27,-22,54,space?A:L)
   }
   if(k===1||space){
     P(I,-10,-36,-3,-47,5,-47,12,-36,8,-31,-7,-31);P(space?L:A,-8,-36,-2,-45,4,-45,10,-36,7,-33,-5,-33);
     R(I,-3,-42,7,7);R(space?B:G,-2,-41,5,5);R(Y,-1,-40,2,3)
   }
   R(I,-23,-10,46,10);R(K,-22,-9,44,8);cornice(-27,-5,54,F,5);
   let flip=(v&1)?-1:1;
   pair(d=>{
     let y=modern?-13:-15,rad=d*flip>0?8:6;
     E(I,18,y,rad+2);E(d<0?M:K,18,y,rad+1);
     spiral(18,y,rad,modern);
   });
   if(!modern){
     E(I,0,-23,10,9);E(M,0,-23,9,8);spiral(0,-23,7,false);
     if(k===1)cornice(-13,-31,26,G)
   }
 }else if(k===0){
   // Stone field huts, stepped vent kilns and reed-roofed nests.
   let top=[-28,-31,-23][m]+(v%3)-1;
   P(I,-31,-1,-28,-14,-21,top,21,top,28,-14,31,-1);
   P(K,-29,-2,-26,-14,-20,top+1,20,top+1,27,-14,29,-2);
   P(F,-28,-5,-25,-14,-20,top+1,0,top+1,1,-5);
   P(M,0,-5,0,top+1,14,top+1,22,-13,23,-5);
   for(let row=0;row<4;row++){
      let y=-7-row*5,w=(25-row*2);
      R(D,-w,y,w*2);
      for(let x=-w;x<w-5;x+=9){
       let u=x+(row%2)*3;
       R(x<-9?L:x<4?F:K,u,y-4,5,1);
       R(x<0?K:D,u+5,y-4,1,4)
      }
   }
   pair(q=>{
     P(I,20,-1,24,-15,28,-17,32,-1);
     P(q<0?L:M,22,-3,25,-14,27,-15,30,-3);
     R(K,24,-7,6);R(G,25,-6,4);
     if(m!==2){R(I,14,-16,5,9);R(S,15,-14,3,6);R(Y,16,-14,1,5)}
   });
   if(m===0){
     P(I,-28,top+5,-20,top-5,-9,top-10,7,top-10,20,top-5,28,top+5);
     P(M,-26,top+3,-19,top-4,-9,top-8,6,top-8,18,top-5,25,top+3);
     P(L,-24,top+2,-18,top-4,-9,top-8,4,top-8,-10,top-4,-15,top+2);
     P(W,-20,top-2,-10,top-8,3,top-8,-13,top-5);
     for(let j=-2;j<3;j++){line(K,1,j*4,top-6,j*8,top+2)}
     cornice(-28,top+2,56);R(I,-8,top-10,16,3);R(F,-7,top-9,14)
   }else if(m===1){
     for(let j=-1;j<2;j++){
       let x=j*14,y=j===0?-42:top-4-v%3*2;
       R(I,x-6,y,12,16);R(M,x-5,y+1,10,13);R(L,x-4,y+2,3,12);
       R(I,x-2,y+4,5,8);R(A,x-1,y+6,3,5);R(Y,x-1,y+8,1,3);cornice(x-7,y,14)
     }
     cornice(-25,top+3,50,L,6);cornice(-29,top+8,58);
     for(let j=-22;j<23;j+=7)R(G,j,top+8,3,2)
   }else{
     P(I,-33,-18,-22,-31,-4,-39,3,-40,23,-31,33,-18,18,-16,-18,-16);
     for(let j=-8;j<8;j++){
       let x=j*4,y=-19-(j+v)%2,cx=x*.23,yy=-37+Math.abs(j)*.7;
       P(j<0?j%3===0?L:F:j%3===1?K:M,cx,yy,cx+2,yy,x+4,y,x,y+1);
       line(j<0?W:G,1,cx+1,yy+1,x+1,y-2);
       if(j%3===0)R(K,x,y,2,3)
     }
     R(I,-5,-40,10,4);R(G,-4,-39,8,2);
     for(let n=-2;n<3;n++)line(n===0?I:K,2,n*2,-45+n%2,n,-37);
     R(I,-27,-22,55);R(G,-24,-21,48)
   }
   if(v&1){R(S,-17,-24,5,13);R(A,-16,-24,3,9);R(G,-16,-17,3)}
   cornice(-28,-4,56)
 }else if(k===1){
   // Retain the exact old workshop constructions in the guild period.
   [kitBone,kitKiln,kitLoom][m](c,'home',p,t,cap?2:v%4);
   if(v>=4||cap)pair(q=>{
     let x=m===0?16:21;
     let y=m===1?-31:m===0?-27:-24;
     P(I,x-4,y,x+4,y,x+4,y+14,x,y+11,x-4,y+14);
     P(q<0?A:S,x-3,y+1,x+3,y+1,x+3,y+12,x,y+9,x-3,y+12);
     R(G,x-3,y+2,6);R(L,x-1,y+3,2,5);R(G,x-2,y+5,4)
   })
 }else{
   // Mass transit era, then hull-grade skins with optical plenums.
   const skin=space?L:F,edge=space?B:G,lamp=space?Y:B;
   let y=-36-((v%3)*2);
   if(m===0){
     if(space){
       pair(d=>{
         P(I,12,-3,15,-23,29,-46,32,-43,32,-22,26,-6,22,-2);
         P(d<0?W:F,14,-4,17,-22,29,-43,31,-42,30,-24,25,-7,22,-3);
         P(K,22,-10,25,-29,30,-41,28,-24);
         line(B,1,27,-24,29,-30)
       })
     }
     if(space)y=-41;
     P(I,-31,-6,-31,-26,-19,y,-12,y-3,12,y-3,19,y,31,-26,31,-6,22,-1,-22,-1);
     P(M,-29,-7,-29,-25,-18,y+1,-11,y-1,12,y-1,18,y+1,29,-25,29,-7,23,-3,-23,-3);
     P(skin,-29,-24,-18,y+1,-11,y-1,12,y-1,18,y+1,29,-24,21,-24,14,y+5,-14,y+5,-22,-24);
     P(W,-26,-26,-18,y+1,-11,y-1,9,y-1,-14,y+3);
     P(D,-23,-25,-13,y+4,13,y+4,23,-25,23,-9,-23,-9);
     if(space){
       P(I,-22,-25,-14,-39,14,-39,22,-25);
       P(S,-20,-26,-13,-37,13,-37,20,-26);
       P(A,-18,-27,-12,-36,12,-36,18,-27);
       P(B,-17,-27,-12,-36,1,-36,-8,-27);
       for(let j=-2;j<3;j++)line(I,1,j*5,-38,j*7,-26);
       R(Y,-15,-30,29);R(B,-17,-28,34)
     }else windowBand(-18,y+6,36,6,4);
     cornice(-26,-24,52,edge);
     pair(d=>{
       P(I,17,-6,19,-23,27,-23,29,-9,23,-4);
       P(d<0?L:F,18,-7,20,-22,26,-22,27,-10,23,-6);
       R(M,21,-19,4,10);R(I,21,-19,3,8);R(lamp,22,-18,1,6);
       if(space){R(B,18,-22,8,2);R(Y,21,-22,3)}
     })
   }else if(m===1){
     for(let i=-1;i<=1;i++){
       let x=i*18,top=i===0?-44:y;
       cornice(x-8,top,16,skin,6);R(I,x-7,top+5,14,13);R(M,x-5,top+5,10,11);
       R(L,x-5,top+5,2,11);R(K,x+2,top+5,3,10);
       for(let j=0;j<3;j++){R(I,x-3,top+6+j*3,8,2);R(j===1?edge:G,x-2,top+6+j*3,5)}
     }
     if(space){
       pair(d=>{
         P(I,9,-21,8,-33,17,-44,27,-44,32,-35,32,-24);
         P(d<0?L:F,10,-22,10,-33,18,-42,27,-42,30,-35,30,-24);
         R(D,17,-40,9,10);R(S,18,-39,7,8);
         R(A,19,-38,5,7);R(B,20,-38,3,7);R(Y,20,-37,1,6)
       })
     }
     R(I,-30,-30,60,28);R(M,-29,-28,58,25);R(K,0,-28,28,25);
     R(D,-15,-24,30,20);cornice(-32,-32,64,skin,5);windowBand(-16,-28,32,5,5);
     pair(d=>{
       R(I,27,-29,6,24);R(d<0?L:M,28,-27,3,20);R(G,28,-24,4,2);
       E(I,21,-16,10);E(d<0?L:F,21,-16,8.5);E(K,21,-16,7);E(I,21,-16,5);
       for(let j=0;j<6;j++){
         let a=j*pi/3+v;line(space?B:G,2,21+3*Math.cos(a),-16+3*Math.sin(a),21+6*Math.cos(a+.4),-16+6*Math.sin(a+.4))
       }
       if(space){ E(I,21,-16,7);E(B,21,-16,6);E(S,21,-16,4.7);E(A,21,-16,3.8) }
       E(lamp,21,-16,2.5);R(Y,20,-17,2,2);
       if(space){R(B,31,-19,1,10);R(Y,31,-18,1,4)}
     })
   }else{
     P(I,-27,-24,-17,-42,17,-42,27,-24,19,-4,12,0,-12,0,-19,-4);
     P(K,-25,-24,-16,-40,16,-40,25,-24,18,-5,-18,-5);
     P(skin,-24,-24,-16,-40,12,-40,3,-27,-10,-8,-17,-8);
     P(D,-20,-24,-13,-37,13,-37,20,-24,14,-6,-14,-6);
     windowBand(-15,-34,30,8,4);cornice(-14,-42,28,edge);
     pair(d=>{
       let y=space?-49:v%2?-36:-32;
       P(I,8,-5,13,-23,24,-31,33,y,31,-24,26,-14,22,-8);
       P(d<0?L:F,10,-7,14,-22,24,-29,31,y+4,29,-24,25,-15,21,-10);
       P(d<0?W:M,11,-8,15,-21,28,y+9,22,-18);
       P(I,19,-13,25,-24,29,-26,25,-17);
       line(edge,2,19,-17,27,-25);R(Y,25,-25,2,2);
       if(space){
         P(I,14,-31,17,-45,22,-34,19,-24);P(A,15,-32,17,-42,21,-34,19,-26);
         line(B,1,17,-41,18,-32);
         line(A,1,24,-30,30,-39)
       }
     })
   }
   if(space){
     cornice(-12,-47,24,L,5);
     R(I,-8,-46,16,3);R(B,-7,-45,14);R(Y,-5,-45,6);
     for(let a of [-15,15]){R(A,a-1,-7,4,2);R(Y,a,-7,2)}
   }
   cornice(-24,-5,48,skin,5)
 }
 // The harder edge of a service bay breaks up long runs of matching rooms.
 if(!cap && modern && (v&2)){
    c.save();if(v&1)c.scale(-1,1);
    let x=m===2?15:19;
    P(I,x-4,-4,x-4,-21,x,-25,x+9,-25,x+12,-21,x+12,-4);
    P(M,x-3,-5,x-3,-21,x,-24,x+9,-24,x+11,-21,x+11,-5);
    R(F,x-2,-21,3,14);R(L,x-2,-20,1,10);
    if(space){
      R(I,x+1,-22,8,13);R(S,x+2,-21,6,11);
      for(let j=0;j<3;j++){R(B,x+2,-20+j*3,6,2);R(Y,x+2,-20+j*3,2)}
    }else{
      windowBand(x,-21,10,5,4);windowBand(x,-14,10,5,4)
    }
    cornice(x-4,-8,17,space?A:G);
    c.restore()
 }
 if(!cap && !(v&2) && (v&4)){
   let y=[-27,-27,-29,-30][m];
   if(k===0 || k===1 && m===2)y=-23;
   let a=modern?B:G;
   P(I,-14,y,14,y,18,y+6,-18,y+6);
   P(S,-13,y+1,13,y+1,16,y+5,-16,y+5);
   for(let j=-2;j<=2;j++){
     let x=5*j;
     P(j%2===0?A:a,x-2,y+1,x+1,y+1,x+2+j,y+5,x-1+j,y+5);
     R(j%2===0?a:B,x+j-1,y+4,3);
   }
   R(L,-13,y+1,26)
 }
 // Civic arches carry the founding colors even after the surrounding bay is refitted.
 if(cap){
   pair(q=>{
     let x=m===0?21:25;
     P(I,x-4,-3,x-4,-21,x,-29,x+4,-21,x+4,-3);
     P(q<0?L:G,x-3,-4,x-3,-21,x,-26,x+3,-21,x+3,-4);
     R(I,x-2,-20,4,15);R(space?B:A,x-1,-19,2,12);R(Y,x-1,-19,1,5);R(G,x-3,-9,6)
   });
   P(I,-14,-33,-9,-46,9,-46,14,-33);P(F,-12,-34,-8,-45,8,-45,12,-34);R(G,-10,-35,20,2);
   cornice(-13,-50,26,G,5);R(I,-9,-45,18,10);R(A,-7,-45,14,8);R(S,-5,-44,3,5);R(G,-1,-44,2,5);R(Y,-1,-43,2);
 }
 hatch();
 c.restore()
}
