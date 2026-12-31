/* Lif Khuf | Live orthographic city plate. All coordinates in the 1672 by 941 painting.
 * Construction stays outside the stationary pair of basalt pylons. */
(function(host){
'use strict';
const W=1672,H=941,TAU=Math.PI*2;
const table={
 arch:['structure',27,141,459,169],truss:['structure',538,152,460,158],corbel:['structure',1050,152,460,158],
 homes:['structure',25,455,462,188],workshop:['structure',537,455,462,188],stacks:['structure',1050,455,461,188],
 slate:['structure',25,774,463,173],barley:['structure',537,791,463,156],pears:['structure',1051,806,460,141],
 glasshouse:['founding',18,156,468,284],orchard:['founding',511,193,458,247],foundry:['founding',1002,84,519,357],
 watch:['founding',71,532,250,415],archive:['founding',378,632,584,315],infirmary:['founding',995,612,506,335],
 granary:['expansion',21,51,490,413],ballast:['expansion',551,70,517,394],listening:['expansion',1131,16,377,447],
 guest:['expansion',10,600,508,363],graft:['expansion',535,569,488,392],tide:['expansion',1050,623,465,338],
 wheel:['fittings',76,73,380,391],weight:['fittings',604,88,329,377],cage:['fittings',1108,35,336,431],
 stair:['fittings',40,574,446,390],bridge:['fittings',545,686,452,175],shaft:['fittings',1065,528,422,445]
};
const anchors={glasshouse:[241,556,188,94],orchard:[432,566,165,84],foundry:[1030,520,206,130],watch:[1315,505,90,145]};
const front=[
 [100,639,159,631,160,624,171,618,177,618,177,611,183,611,183,618,197,618,207,603,226,603,228,597,238,597,238,610,248,620,249,593,281,565,282,557,288,557,289,564,393,564,395,560,400,560,400,566,430,594,430,617,439,612,441,599,461,597,466,585,471,585,472,591,481,591,482,585,487,585,488,591,496,591,503,600,514,583,536,583,537,579,542,579,543,583,550,583,550,577,561,577,562,587,575,602,581,595,592,596,594,582,601,582,602,596,636,596,636,588,646,588,646,601,654,618,671,614,683,628,680,632,686,632,690,638,710,639,710,657,100,657],
 [962,639,979,636,979,613,976,613,994,595,1006,595,1006,584,1015,584,1015,595,1029,611,1028,618,1033,618,1033,625,1059,625,1063,616,1074,616,1082,606,1098,606,1100,599,1098,593,1108,587,1108,522,1128,522,1128,579,1148,564,1170,564,1176,560,1237,596,1232,609,1232,619,1238,619,1238,607,1254,591,1279,591,1280,583,1290,583,1290,593,1300,606,1315,606,1327,619,1328,584,1324,580,1325,546,1350,537,1364,535,1388,547,1382,579,1386,593,1386,620,1397,609,1418,608,1427,597,1452,597,1470,612,1477,606,1481,618,1496,612,1506,621,1529,621,1533,630,1559,633,1584,641,1584,656,962,656]
];
const rnd=n=>{let v=Math.sin(n*134.3531+271.32)*7394.335;return v-Math.floor(v)};
const fit=(v,a,b)=>Math.max(a,Math.min(v,b));
function make(c,w,h){
 let n;
 if(typeof document!=='undefined')n=document.createElement('canvas');
 else if(typeof OffscreenCanvas!=='undefined')n=new OffscreenCanvas(w,h);
 else n=new c.canvas.constructor(w,h);
 n.width=w;n.height=h;return n;
}
const circle=(g,x,y,r,color)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=color;g.fill()};
function line(g,x,y,x1,y1,w,color){g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.strokeStyle=color;g.lineWidth=w;g.stroke()}
function path(g,p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath()}
function poly(g,p,c){path(g,p);g.fillStyle=c;g.fill()}
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function beam(g,x,y,w,h,top,btm){let l=g.createLinearGradient(x,y,x,y+h);l.addColorStop(0,top);l.addColorStop(1,btm);box(g,x,y,w,h,l)}
function drawSprite(g,im,id,x,y,w,h=0,flip=false,brightness=1){
 const [sheet,sx,sy,sw,sh]=table[id];if(!im[sheet])return;
 if(!h)h=w*sh/sw;
 g.save();g.translate(Math.round(x),Math.round(y));if(flip)g.scale(-1,1);
 if(brightness<1)g.globalAlpha*=brightness;
 if(im.mini&&w<=sw*.17&&h<=sh*.25)im=im.mini;
 const a=im.scale||1;
 g.drawImage(im[sheet],sx*a,sy*a,sw*a,sh*a,-w*.5,-h,w,h);
 g.restore();
}
function person(g,x,y,h,s=0,dir=1){
 x=Math.round(x);y=Math.round(y);const k=h/12;
 g.save();g.translate(x,y);g.scale(k*dir,k);
 const ink='#201923';
 line(g,-.9,-4,-1.15-s*1.1,0,1.52,ink);line(g,.7,-4,.95+s*1.16,0,1.56,ink);
 poly(g,[-1.6,-9,-3,-3,-.6,-2.5,2.4,-3,1.6,-9],ink);
 circle(g,.1,-10,1.66,ink);
 line(g,.6,-11,1.8,-10,.68,'#fee6a1');
 line(g,-1.9,-8,-2.7,-5,.82,'#a04f32');
 g.restore()
}
let bank,bankSource;
function paintMaterials(g,images){
 if(bank&&bankSource===images.structure)return bank;
 // Cache the small working sizes once per source. Avoid repeatedly filtering
 // large atlas textures for the far-away homes and moving cage details.
 const layers=[{}, {}, {}];
 for(let tone of layers){tone.scale=.5;tone.mini={scale:.125}}
 for(let name of ['structure','fittings','founding','expansion']){
   const img=images[name];if(!img)continue;
   for(let scale of [.5,.125]){
     let w=Math.round(img.width*scale),h=Math.round(img.height*scale);
     for(let i=0;i<3;i++){
       let target=scale===.5?layers[i]:layers[i].mini;
       const s=make(g,w,h),gc=s.getContext('2d');
       if(i===0){gc.imageSmoothingQuality='high';gc.drawImage(scale===.5?img:layers[0][name],0,0,w,h)}
       else{
         gc.drawImage(scale===.5?layers[0][name]:layers[0].mini[name],0,0);
         gc.globalCompositeOperation='source-atop';gc.fillStyle=i===1?'rgba(26,22,44,.19)':'rgba(34,30,51,.42)';gc.fillRect(0,0,w,h)
       }
       target[name]=s
     }
   }
 }
 bank=layers;bankSource=images.structure;return layers
}
function build(c,images,rows){
 const plate=make(c,W,H),g=plate.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low';
 const rects=[],walks=[],lifts=[],pulses=[],pennants=[],falls=[],balancers=[],plumes=[];
 const [clear,dark,haze]=rows.length===4&&rows.every(r=>r.level===1)?[images,images,images]:paintMaterials(g,images);
 g.drawImage(images['lif-khuf']||images.foundation,0,0,W,H);
 const addHit=(r,x,y,w,h)=>rects.push({id:r.id,x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)});
 for(let side of ['west','east']){
   const east=side==='east',X=x=>east?W-x:x,S=east?-1:1;
   const list=rows.filter(r=>r.side===side&&r.level>0),p=list.reduce((n,r)=>n+r.level,0);
   const get=id=>list.find(r=>r.id===id);
   const a=get(east?'watch':'glasshouse'),b=get(east?'foundry':'orchard');
   const [u,v,z,t]=list.filter(r=>!anchors[r.id]);
   const ar=a?.level||1,br=b?.level||1,ur=u?.level||0,vr=v?.level||0,zr=z?.level||0,tr=t?.level||0;
   const stamp=(id,x,y,w,h,tone=0,flip=false)=>drawSprite(g,tone===1?dark:tone===2?haze:clear,id,x,y,w,h,flip);
   const walk=(x1,x2,y,h,count,seed=0)=>{if(x2-x1<21)return;for(let i=0;i<count;i++)walks.push([X(x1),S*(x2-x1),y,h*(.78+rnd(i+seed)*.35),rnd(i*8+seed),.025+rnd(i*23+seed)*.07])};
   const light=(x,y,r,pow=.26)=>pulses.push([X(x),y,r,pow]);
   const pen=(x,y,h)=>{
     line(g,x,y,x,y-h,3,'#211d26');line(g,x+1,y,x+1,y-h,1,'#da9a45');circle(g,x,y-h,2,'#fcc86e');
     pennants.push([X(x),y-h+2,h*.75,S])
   };
   const balcony=(l,r,y,h=12)=>{
     box(g,l,y,r-l,h,'#171624');box(g,l,y,r-l,2,'#ffda80');box(g,l,y+2,r-l,2,'#a8754a');box(g,l,y+5,r-l,h*.33,'#554446');
     for(let i=l+5;i<r-2;i+=13){box(g,i,y+2,1,6,'#28202a');box(g,i+1,y+2,1,6,'#a98553')}
     for(let i=l+3;i<r-5;i+=57){
       box(g,i,y+2,7,h-2,'#46303a');box(g,i+1,y+1,5,7,'#c38b44');box(g,i+2,y+2,3,4,'#4e3439')
     }
   };
   const parapet=(l,r,y)=>{
     for(let i=l;i<=r;i+=11){line(g,i,y-8,i,y,2,'#443037');circle(g,i,y-8,1.3,'#ebbb68')}
     line(g,l,y-6,r,y-6,1.5,'#4e3436');line(g,l,y-7,r,y-7,.63,'#fedb90');
   };
   const banner=(x,y,h)=>{
     const w=Math.min(8,h*.16);
     poly(g,[x-w-2,y,x+w+2,y,x+w+2,y+h+3,x,y+h-4,x-w-2,y+h+3],'#231b28');
     poly(g,[x-w,y,x+w,y,x+w,y+h,x,y+h-6,x-w,y+h],'#c38d44');
     poly(g,[x-w+1,y,x+w-1,y,x+w-1,y+h-3,x,y+h-8,x-w+1,y+h-3],'#772e29');
     poly(g,[x,y+h*.32,x+w*.53,y+h*.45,x,y+h*.59,x-w*.53,y+h*.45],'#e8c46c');
   };
   const row=(x,y,w,h,n,type='homes',tone=1)=>{
     let width=w/n;
     for(let i=0;i<n;i++)stamp(type,x-w/2+(i+.5)*width,y,width+1.6,h,tone,i%2);
   };
   const village=(x,y,w,stories,seed,tone=1)=>{
     let h=Math.round(w*(.26+.09*rnd(seed+5)));
     for(let i=0;i<stories;i++)stamp('homes',x,y-i*(h-2),w,h,tone,i%2);
     let top=y-stories*(h-2);stamp('slate',x,top+2,w+1,w*.26,tone,seed%2);
     if(seed%4===0)pen(x+1,top-w*.16,w*.33)
   };
   const clusters=(l,y,n,w,max,seed,tone=1)=>{
     for(let i=0;i<n;i++){
       let size=w*(.78+.22*rnd(i*23+seed)),ct=1+Math.floor(max*rnd(i+seed));
       village(l+(i+.5)*w,y,size,ct,seed+i,tone);
     }
   };
   const lift=(x,y1,y2,width)=>{
     let span=y2-y1;
     box(g,x-width*.34,y1,width*.68,span,'#15141c');
     for(let i=y1+5;i<y2;i+=17)line(g,x-width*.33,i,x+width*.34,i+12,1.2,'#433239');
     stamp('shaft',x,y2,width,span,1);line(g,x,y1,x,y2,1.3,'#bd8440');
     lifts.push([X(x),y1+width*.4,y2,width*.57,1.9*rnd(y1+x)])
   };
   const cover=(x,y,w,h,mode,seed=0)=>{
     if(h<8)return;
     // Vaults are cut into a deep shadow plane. Start the back wall behind the piers.
     box(g,x-w/2+3,y,w-6,h,'#211b25');
     const by=y+h;
     if(h>60&&mode!=='pen'){
       const units=w>181?2:1,depth=Math.round(h*.38);
       row(x,by,w-8,depth,units,mode==='kiln'?'workshop':'homes',2);
       row(x,by-depth+2,w-9,h-depth,units,mode==='hall'?'stacks':'homes',1)
     }else {
       row(x,by,w-5,h,w>180?2:1,mode==='kiln'?'workshop':mode==='hall'?'stacks':'homes',1)
     }
     if(mode==='arches')row(x,by,w+4,h,w>190?2:1,'arch',1);
     if(mode==='hall'||mode==='kiln')stamp('corbel',x,by,w+4,h,1);
     beam(g,x-w/2+4,y,w-8,h*.54,'rgba(9,8,22,.86)','rgba(9,8,22,0)');
     balcony(x-w/2-3,x+w/2+3,y,10);
     if(h>60){banner(x-w/2+13,y+8,Math.min(49,h*.46))}
   };
   const strut=(x,y1,y2,w,bright=true)=>{
     const h=y2-y1;
     box(g,x-w/2-2,y1,w+4,h,'#18131e');box(g,x-w/2,y1,w,h,'#4a3e45');box(g,x-w/2+2,y1,w*.56,h,'#312a37');
     box(g,x+w/2-2,y1,1,h,'#d49448');
     if(bright)for(let y=y1+12;y<y2-10;y+=13)box(g,x-w/2+3,y,Math.max(w*.36,2),1.2,'#655357')
   };
   const rig=(x,y,w,h)=>{
     stamp('truss',x,y,w,h,1);balcony(x-w*.5,x+w*.5,y-h+1,9)
   };
   const prop=(r,x,y,w)=>{
     const [,a,b,sw,sh]=table[r.id];
     const h=w*sh/sw;
     g.save();
     g.shadowBlur=3;g.shadowColor='#140e1ae6';g.shadowOffsetX=0;g.shadowOffsetY=3;
     stamp(r.id,x,y,w,h,r.staffed?0:1,r.id==='listening');
     g.restore();
     if(r.staffed||['graft','tide','granary','listening','guest'].includes(r.id)){light(x,y-h*.39,w*.37,.12);light(x+w*.11,y-h*.27,w*.16,.115)}
     addHit(r,X(x)-w/2,y-h,w,h)
   };
   const tall=p>=14&&(!!z||!!t);
   g.save();if(east){g.translate(W,0);g.scale(-1,1)}
   if(p>2){
     const yA=491-(ar-1)*7-(east?6:0),yB=458-(br-1)*10-(east?12:0);
     const yC=yA-157-(ur-1)*10-(east?6:0), yD=yB-174-(vr-1)*12-(east?9:0);
     const ax=322+(east?9:0),bx=580-(east?14:0),cx=304+(east?18:0),dx=578;
     if(east&&(z||v||br>=2)&&images.foundation){
       g.save();g.scale(-1,1);
       g.drawImage(images.foundation,976,315,696,321,-696,315,696,321);
       g.restore()
     }
     if(p>6) {
       // A little service lane on the less sunny side of the lift shafts.
       let deckTop=495-Math.min(95,p*4);
       strut(456,deckTop,642,25);
       if(v){clusters(417,deckTop+52,2,37,2,34,2);stamp('bridge',463,deckTop+60,57,22,1)}
       row(457,628,70,95,1,'stacks',2);
       clusters(415,545,2,42,2,64,1)
     }
     if(tall){
       let arY=fit(258-(p-12)*6.5,130,259);
       // The balance arms rise above the outer districts. Counterweights stay outside the street.
       if(z||t){
         strut(178,arY+20,624,24);
         strut(205,arY+95,612,13);
         row(193,595,57,145,1,'stacks',2);
         row(193,482,58,77,1,'homes',1);
         banner(181,arY+175,73);
         strut(222,arY,Math.max(yC,arY+72),32);
         box(g,214,arY+10,9,Math.max(31,yC-arY-5),'#16151e');
         stamp('arch',251,Math.max(yC+70,arY+160),174,Math.max(yC+70-arY,160),1);
         stamp('arch',425,Math.max(yC+94,arY+174),195,Math.max(yC+94-arY,174),1);
         rig(260,arY+33,412,32);
         stamp('corbel',122,arY+66,136,65,1);
         balcony(47,475,arY,14);
         parapet(53,472,arY);
         banner(165,arY+10,77);banner(337,arY+10,68);
         for(let j=0;j<3;j++){
           const wx=68+28*j,wy=arY+[331,264,210][j] + (east?16:0);
           line(g,101+j*5,arY+18,wx-6,wy,5,'#171422');line(g,101+j*5,arY+18,wx-6,wy,1.1,'#aa8044');
           line(g,111+j*5,arY+20,wx+6,wy,4,'#171422');line(g,111+j*5,arY+20,wx+6,wy,1,'#79543a');
           stamp('weight',wx,wy+66,31,86,1)
         }
         stamp('wheel',107,arY+47,42,42,1);stamp('wheel',137,arY+36,23,23,0);
         balcony(49,477,arY,13);walk(64,211,arY,8,6,9);
         if(p>17){
           clusters(205,arY+1,6,40,3,east?7:13,2);
           if(p>23){
             rig(258,arY-8,119,19);row(253,arY+3,113,26,2,'homes',1);
             clusters(213,arY-24,3,32,2,east?26:9,1);
             pen(203,arY-24,29)
           }
         }
       }
     }
     if(z||t){
       // A succession of roofs, service galleries and bridges behind the readable district facades.
       strut(cx-103,yC+4,yA+21,19);
       strut(cx-75,yC+4,yA+26,32);
       const peak=t?yD:yC;
       const back=Math.max(150,peak-33);
       cover(481,back+24,139,560-back,'hall',3);
       clusters(415,back+25,3,44,3,east?29:19,2);
       const steps=Math.min(6,Math.floor(p/3));
       for(let j=0;j<steps;j++){
         const x=377+j*37,yy=Math.max(123,back+80-j*16);
         strut(x,yy,458,26);village(x,yy+1,39,2+j%2,3+j*3,2)
       }
       if(t){
         const leh=yD+47;
         if(p>17){
           const width=192,roofline=fit(yD-46,105,207);
           strut(589,roofline,458,119);
           row(583,yD+4,width,Math.max(32,yD-roofline),2,'homes',2);
           clusters(496,roofline+4,4,43,3,east?2:8,2);
           pen(546,roofline-14,31)
         }
         stamp('arch',573,yB+52,229,yB-leh+50,2);
         cover(538,yD-5,171,Math.max(50,yB-yD-22),'arches',4);
         lift(697,yD-6,yB+4,41);
         rig(582,yD+22,250,24);walk(477,629,yD,8,6,9);
         pen(665,yD,47);
         stamp('bridge',455,yD+17,98,28,1);
         if(tr>=3){clusters(505,yD+1,3,52,4,east?18:26,2)}
         prop(t,dx,yD+2,Math.min(177+tr*4,160*table[t.id][3]/table[t.id][4]));
       }
       if(z){
         const ey=yC+5;
         cover(cx,ey,206,yA-ey,'arches',3);
         if(t) {
           strut(445,yD,505,19);
           stamp('arch',439,yA,152,yA-yC,1);
           stamp('stair',445,yC+4,89,yC-yD+5,1);
           banner(409,yC+8,58);
           lift(421,yC+2,yA,39)
         }
         if(zr>=2){
           clusters(cx-87,yC,4,43,3,east?8:2,2);
           pen(cx-84,yC,50)
         }
         rig(cx,yC+23,225,22);walk(cx-104,cx+104,yC,9,5,4);
         prop(z,cx,yC+3,Math.min(174+zr*5,147*table[z.id][3]/table[z.id][4]));
         if(p>14){
           const wheelX=east?457:428,wheelY=yC+49;
           line(g,wheelX-22,wheelY,wheelX-22,yA,2,'#261e22');line(g,wheelX+22,wheelY,wheelX+22,yA,2,'#261e22');
           balancers.push([X(wheelX),wheelY,57,S])
         }
       }
     }
     if(v||br>=2){
       const y=v?yB:yB+51;
       cover(bx,y,199,648-y,east?'kiln':'hall');
       if(v){lift(691,y-4,639,38);stamp('bridge',664,y+9,57,20);pen(693,y-4,39)}
       if(br>=2){
         const yy=y+Math.max(40,(600-y)*.51);
         row(bx,642,176,642-yy,2,east?'workshop':'stacks',1);
         rig(bx,yy+11,190,17);
         light(bx,yy+23,42,.22);
         if(br>=3)clusters(545,yy-3,3,41,2,6,1);
         stamp(east?'workshop':'pears',bx,yy-4,144,38,1);
         walk(bx-82,bx+84,yy-5,9,8,19)
       }
       if(!t&&v&&vr>1)clusters(bx-91,y,3,60,Math.min(vr,4),13+vr,2);
       rig(bx,y+21,207,21);
       if(v)prop(v,bx,y+2,Math.min(168+vr*6,151*table[v.id][3]/table[v.id][4]));
       else {
         village(bx+21,y+2,82,2,19);
         stamp(east?'foundry':'orchard',bx-23,y,142,0,1,!!east)
       }
       if(br>=4&&!east){
         falls.push([X(bx+70),y+9,633,S]);
         stamp('bridge',668,y+13,60,22)
       }
       walk(bx-97,bx+97,y,10,5,42);
       if(east&&br>=3){
         const top=Math.max(54,(t?yD:z?yC-25:v?yB:y)-(z?114:82));
         for(let i=0;i<2;i++){
           const x=bx-76-i*18,sy=top-i*16;
           strut(x,sy,y+7,15);box(g,x-9,sy-4,18,8,'#2c2731');box(g,x-8,sy-4,17,1.5,'#ffaa44');
           plumes.push([X(x),sy-4,i]);
         }
       }
     }
     if(u||ar>=2){
       const y=u?yA:yA+3;
       cover(ax,y,202,648-y,'arches');
       if(v||z){
         const top=v?yB:yC;
         if(v)stamp('stair',451,y+5,78,y-yB+11,0);
         else stamp('bridge',448,y+18,100,32,1);
       }
       if(ar>=2){
         const yy=y+55;
         row(ax,645,200,645-yy,2,'homes',1);
         stamp('corbel',ax,640,211,640-yy,1);
         if(ar>=3){stamp(east?'workshop':'barley',ax,yy+1,149,43,1);light(ax,yy-8,58,.21)}
         balcony(ax-97,ax+97,yy,9);walk(ax-93,ax+95,yy,8,6,23)
       }
       const stairL=117,stairR=235;
       stamp('stair',(stairL+stairR)/2,646,stairR-stairL,646-y+2,0);
       lift(445,y-3,641,46);
       rig(ax,y+18,226,19);
       stamp('bridge',427,y+10,67,22);
       if(ur>1&&!z)clusters(ax-91,y+1,4,46,3,17+ur,2);
       if(u)prop(u,ax,y+1,Math.min(168+ur*5,138*table[u.id][3]/table[u.id][4]));
       else {village(ax-41,y,71,2,8,1);stamp(east?'watch':'glasshouse',ax+15,y,east?70:166)}
       pen(ax+97,y-1,39);walk(ax-105,ax+101,y,9,6,15)
     }
     if(!u&&v)stamp('stair',417,640,136,645-yB);
     if(u&&br>1&&!v)stamp('stair',481,Math.max(yA,yB+51)+9,62,Math.abs(yA-(yB+51))+21,1,yA<yB+51);
     if(u&&!v&&br===1){
       stamp('bridge',476,yA+19,88,31,1);
       strut(499,yA+18,611,14);
       stamp('stair',539,590,77,594-yA,1,true);
       clusters(492,570,2,41,1,46,2)
     }
     if(p>7){
       // A stepped service street, each house supported by the gallery below.
       // The outside stairs are short enough to leave the four founding
       // district silhouettes readable even with a fully occupied city.
       const k=p<14?2:3;
       for(let j=0;j<k;j++){
         const x=147+j*34,top=579-j*23;
         strut(x,top,642,27,false);
         stamp(j%2?'workshop':'stacks',x,628,40,633-top,2);
         village(x,top+7,43,1,10+j)
       }
       balcony(131,220,597,7);
       stamp('stair',180,595,64,43,1);
       if(p>11){
         let hubY=z?yC:624-Math.min(354,p*11+60);
         lift(178,hubY,576,39);stamp('wheel',178,hubY+16,31,31);
         balcony(164,231,hubY,8);
         stamp('stair',201,572,54,75,1);stamp('bridge',202,hubY+19,55,18,1)
       }
     }
     if(p>=16){
       if(z){
         // Two small street markets brace the exterior of the upper lift.
         let mid=yC+86;
         cover(185,mid+14,59,101,'hall');
         stamp('corbel',187,mid+120,69,105,1);
         village(194,mid+16,48,1,13,1);
         stamp(east?'barley':'pears',177,mid+16,68,25,0);
         balcony(133,222,mid+16,9);walk(142,213,mid+16,8,2,79);
         pen(156,mid+13,19);
         stamp('stair',172,mid+84,77,64,1);
         banner(196,mid+20,50);
         if(p>20){
           // Diagonal stone galleries in the lee of the balance arm.
           let upper=yC-62;
           strut(205,upper,mid+14,19,false);
           stamp('arch',182,mid+12,77,mid+12-upper,2);
           village(188,upper+6,53,1,8,1);
           balcony(139,216,upper+4,10);
           stamp('stair',176,upper+73,77,69,0);
           stamp('pears',171,mid+13,63,25,1);
           walk(145,204,upper+4,7,3,118);
           banner(146,upper+12,52);
           light(181,upper-4,38,.22)
         }
       }
       if(p>21){
         let roof=490;
         rig(422,roof+23,87,20);
         village(431,roof+4,41,2,51,1);stamp('stair',472,537,49,56,1,true)
       }
     }
     if(p>=19){
       const lower=(k,ty,locals)=>{
         const l=k-68,r=k+68;
         line(g,l,ty,k-33,684,3,'#201925');line(g,r,ty,k+33,684,3,'#201925');
         line(g,l+1,ty,k-32,684,1,'#ae8050');line(g,r-1,ty,k+32,684,1,'#ae8050');
         balcony(k-89,k+89,ty,9);
         for(const s of [-1,1]){
           const xx=k+s*84;
           line(g,xx,ty+48,k+s*45,ty+10,9,'#29202b');
           line(g,xx,ty+46,k+s*45,ty+8,2,'#947045');
           line(g,xx,ty+9,xx,ty+52,7,'#3b3040');
           box(g,xx-3,ty+7,6,6,'#a76d3e')
         }
         stamp('corbel',k,ty+31,177,28,1);
         for(let j=0;j<locals;j++){
           village(k-38+j*36,ty+1,37,1,7+j,1)
         }
         parapet(k-75,k+75,ty-1);
         banner(k+52,ty+7,41);
         walk(k-61,k+67,ty-1,8,4,284);
         light(k-18,ty-8,43,.23)
       };
       lower(east?317:316,744,3);
       if(p>=25)lower(east?531:521,723,2);
     }
     // Reproject only the roofs and original public street above the new supports.
     g.restore();
     g.save();path(g,front[+east]);g.clip();g.drawImage(images['lif-khuf'],0,0,W,H);g.restore();
     if(east){
       line(g,1041,569,1041,631,12,'#27202a');line(g,1046,571,1046,631,2,'#d69450');
       line(g,1030,571,1093,548,11,'#211c25');line(g,1030,568,1093,545,3,'#edb75c');
       line(g,1088,549,1088,583,1.8,'#161420');drawSprite(g,dark,'weight',1088,595,14,16);
       line(g,1359,540,1359,503,2,'#42222a');pennants.push([1359,506,34,1]);
       for(let j=0;j<3;j++)line(g,1486+28*j,596-j*14,1486+28*j,636,3,'#4d3025');
       line(g,1485,593,1544,585,4,'#88552b');
     }
   }else g.restore();
   for(const base of [a,b])if(base)addHit(base,...anchors[base.id]);
   if(a?.staffed)light(X(328),612,63,.095);
   if(b?.staffed)light(X(east?503:529),619,49,.16);
   walk(274,640,651,15,p>=8?8:3,east?129:46);
 }
 return {plate,clear,rects,walks,lifts,pulses,pennants,falls,balancers,plumes}
}
function lights(g,x,y,r,alpha){
 if(alpha<=.005)return;
 const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,168,59,'+alpha+')');gr.addColorStop(.28,'rgba(255,125,27,'+alpha*.47+')');gr.addColorStop(1,'rgba(254,131,32,0)');
 box(g,x-r,y-r,2*r,2*r,gr);
}
function moving(g,im,m,t){
 for(const [x,y,i] of m.plumes){
   g.save();
   const drift=(t*.69+i*.54)%1;
   for(let j=18;j>=0;j--){
     const f=(j+drift)/19,xx=x+182*f,yy=y-90*Math.sqrt(f)+3*Math.sin(f*12+t);
     const w=5+14*f,a=fit((1-f)*.42,0,.52);
     g.globalAlpha=a;
     for(let b=0;b<3;b++){
       const v=j*32+b*8+27;
       const px=xx+Math.sin(21*f+b*8)*w*.55,py=yy+Math.sin(f*37+b*4)*w*.59;
       circle(g,px,py,w*(.67+.34*rnd(v+4)),'#40313b');
       circle(g,px-2,py-2,w*(.43+.32*rnd(v+1)),'#5d4851')
     }
   }
   g.restore();
 }
 for(const [x,y1,y2,w,p] of m.lifts){
   let a=(t*.13+p)%2,a2=fit(((a<1?a:2-a)-.15)/.7,0,1),v=a2*a2*(3-2*a2);
   let y=y1+(y2-y1)*v;
   drawSprite(g,im,'cage',x,y,w,w*1.23)
 }
 for(const [x,y,w,S] of m.balancers){
   g.save();g.translate(x,y);g.rotate(S*t*.73);drawSprite(g,im,'wheel',0,w*.5,w,w);g.restore();
 }
 for(const [x,y0,y1,d] of m.falls){
   beam(g,x-4,y0,7,y1-y0,'rgba(187,218,204,.7)','rgba(144,184,199,.24)');
   for(let j=0;j<12;j++){let v=((t*1.5+rnd(j))%1);box(g,x-4+j%7,y0+v*v*(y1-y0-7),1,7,'#e1ead9')}
 }
 for(const [x,y,w,d] of m.pennants){
   const h=w*.34;g.save();g.translate(x,y);g.scale(d,1);
   const sway=Math.sin(t*2.7+x*.136)*w*.045;
   poly(g,[0,0,w*.24,1,w*.65,sway+4,w,sway+4,w*.66,h*.72+sway+4,w*.32,h+sway,0,h],'#81291e');
   poly(g,[0,0,w*.25,1,w*.58,sway+3,w*.72,sway+3,w*.52,h*.5+sway,w*.23,h*.7,0,h*.8],'#bc4e23');
   line(g,0,0,w*.55,sway+3,1.1,'#e79034');g.restore()
 }
 for(let [x,span,y,h,offset,speed] of m.walks){
   const a=(t*speed+offset)%2,pos=a<1?a:2-a;
   person(g,x+pos*span,y,h,Math.sin(t*7+x+offset*4),Math.sign(span)*(a<1?1:-1))
 }
 g.save();g.globalCompositeOperation='lighter';
 for(const [x,y,r,a] of m.pulses)lights(g,x,y,r,a*(.8+.2*Math.sin(t*2.2+x*7.33)));
 lights(g,1171,622,38,.22+.08*Math.sin(10.21*t)+.06*Math.sin(17.5*t));
 lights(g,836,590,129,.085+.034*Math.sin(t*1.5));
 g.restore()
}
let cache,signature;
host.paintCity=function paintCity(c,images,rows,time=0){
 const key=rows.map(r=>r.id+'/'+r.level+'/'+r.side+'/'+Number(!!r.staffed)).join('|');
 if(!cache||signature!==key||cache.img!==images['lif-khuf']){
   cache=build(c,images,rows);cache.img=images['lif-khuf'];signature=key
 }
 c.save();c.scale(c.canvas.width/W,c.canvas.height/H);
 c.drawImage(cache.plate,0,0,W,H);
 moving(c,cache.clear,cache,time);c.restore();
 return cache.rects
}
})(typeof window==='undefined'?globalThis:window);
