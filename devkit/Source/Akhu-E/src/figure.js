/* The Akhu · full-size outfit, faceplate and tool renderer.
   Coordinates below are in the two original atlas coordinate systems. */
window.AkhuArt=(()=>{
const make=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
const images={},dressCache=new Map(),W=680,H=850,feet=816;
const bounds=[0,397,768,1175,1553,1962];
// Centre of skull, crown, palm x/y and a local cut for each garment.
const cut=[
 [184,11,346,280,[1,.94,.98,.98,1,1]],
 [563,80,717,309,[1,1,1.02,1.02,1,1]],
 [944,59,1132,300,[1,.87,.84,.83,.86,.92]],
 [1329,78,1497,302,[1,.99,.96,.91,.94,1]],
 [1722,14,1913,289,[1,.84,.87,.92,.9,.95]]
];
// Height, then relative widths at the neckline, shoulder, ribs, hips, leg and foot.
const builds=[
 [771,[.99,.92,.88,.88,.88,.96]],
 [642,[.97,.94,.91,.90,.86,.88]],
 [692,[1.06,1.31,1.34,1.32,1.23,1.13]],
 [683,[1.01,1.02,1.07,1.23,1.14,1.01]],
 [793,[1.04,1.28,1.19,1.09,1.11,1.13]]
];
const masks=[
 [97,36,230,336,81,118,[[.78,.09],[.772,.24],[.715,.46],[.619,.69],[.465,.943]]],
 [429,55,327,307,111,101,[[.498,.159],[.545,.28],[.588,.47],[.631,.645],[.655,.752]]],
 [819,54,332,301,112,101,[[.558,.07],[.564,.31],[.564,.68],[.565,.919]]],
 [1234,53,298,315,99,104,[[.552,.078],[.591,.168],[.63,.37],[.645,.56],[.632,.706]]],
 [1608,59,332,315,118,112,[[.54,.07],[.54,.53],[.532,.935]]]
];
const tools=[[60,389,286,375],[457,391,248,382],[765,490,412,237],[1193,490,379,217],[1615,400,318,362]];
const colors=[[0,0,0],[59,77,105],[171,62,28],[170,110,47],[93,111,88],[97,59,83]];
const clamp=(a,b,c)=>Math.max(a,Math.min(b,c));
const mix=(a,b,c)=>a+(b-a)*c;
const ease=x=>x*x*(3-2*x);
async function load(src){
 await Promise.all(Object.entries(src).map(async([name,data])=>{
 const i=new Image();i.src=data;await i.decode();images[name]=i
 }));
}
function take(c,img,box,x,y,w,h){c.drawImage(img,box[0],box[1],box[2],box[3],x,y,w,h)}
function getCut(o,dye){
 const hash=o*10+dye;
 if(dressCache.has(hash))return dressCache.get(hash);
 const x=bounds[o],w=bounds[o+1]-x,h=801,can=make(w,h),c=can.getContext('2d',{willReadFrequently:true});
 c.drawImage(images.wear,x,0,w,h,0,0,w,h);
 // Preserve highlight grain, glove leather, ivory fasteners and amber pleats.
 const p=c.getImageData(0,0,w,h),a=p.data;
 const tint=colors[dye],ty=.26*tint[0]+.59*tint[1]+.15*tint[2];
 for(let y=0;y<h;y++)for(let j=0;j<w;j++){
  const i=4*(w*y+j),alpha=a[i+3];
  if(alpha<18){a[i+3]=0;continue}
  if(!dye||y<cut[o][1]+72||y>699)continue;
  const r=a[i],g=a[i+1],b=a[i+2],l=.26*r+.59*g+.15*b;
  let m=clamp(0,(l-23)/24,1)*clamp(0,(216-l)/44,1)*clamp(0,(r-b-168)/(-35),1);
  m*=clamp(0,(y-cut[o][1]-72)/23,1)*clamp(0,(699-y)/37,1);
  if(!m)continue;
  const lum=l*(.79+ty/380);
  for(let k=0;k<3;k++){
   let v=lum*(.13+.87*tint[k]/ty);
   v=mix(v,l+([18,0,-12][k]),.53*clamp(0,(l-91)/88,1));
   a[i+k]=mix(a[i+k],v,m*.93)
  }
 }
 c.putImageData(p,0,0);if(dressCache.size>=9)dressCache.delete(dressCache.keys().next().value);
 dressCache.set(hash,can);return can
}
// Each outfit has its own neckline, sleeve and finger anchors. The six widths are
// interpolated down the figure. Head size is independent of shoulder and hip size.
function body(c,s){
 const o=s.outfit,[h,profile]=builds[s.body],[x,t,hx,hy,factors]=cut[o];
 const src=getCut(o,s.dye),top=feet-h,mid=s.tool===5?340:309;
 const skull=[.98,.96,1.04,1,1.035][s.body];
 const neck=104*skull,original=774-t;
 const v=y=>y<=104?y*skull:neck+(y-104)*(h-neck)/(original-104);
 const knots=[0,.18,.27,.54,.79,1];
 function sx(y){
  if(y<=104)return skull;
  const u=clamp(0,(y-104)/(original-104),1);
  let i=0;while(i<4&&u>knots[i+1])i++;
  return mix(profile[i]*factors[i],profile[i+1]*factors[i+1],ease((u-knots[i])/(knots[i+1]-knots[i])))
 }
 const delta=x-bounds[o];
 // Sample at the destination row centres to avoid hairlines between scaled strips.
 const start=top-t*skull;
 for(let row=Math.max(0,Math.floor(start));row<feet+7;row++){
  const yy=row+.5-top;
  const local=yy<=neck?yy/skull:104+(yy-neck)*(original-104)/(h-neck);
  const a=sx(local),sy=local+t-.5;
  if(sy>=0&&sy<800)c.drawImage(src,0,sy,src.width,1,mid-delta*a,row,src.width*a,1);
 }
 return {face:[mid+15*skull,top+57*skull,skull],palm:[mid+(hx-x)*sx(hy-t),top+v(hy-t)]}
}
function mask(c,index,cx,cy,scale=1,mood=0){
 const m=masks[index],w=m[4]*scale,h=m[5]*scale,open=mood===1,shut=mood===2;
 c.save();c.translate(cx,cy);
 c.rotate((open?[-4,-8,3,7,-2][index]:shut?[4,6,6,-3,2][index]:0)*Math.PI/180);
 c.translate(-w/2,-h/2);
 const path=m[6].map(([x,y])=>[x*w,y*h]);
 const full=()=>take(c,images.gear,m,0,0,w,h);
 function seam(){
  c.beginPath();path.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));
 }
 if(open){
  const a=path[0],z=path.at(-1),d=[3,5,2,4,4][index]*scale;
  c.lineCap='butt';seam();c.strokeStyle='#8c3d12';c.lineWidth=d*1.48;c.stroke();
  function half(i){
   c.save();c.translate(i*d*.6,index===1&&i===1?-6*scale:0);
   if(index===3){c.translate(...a);c.rotate(-i*.032);c.translate(-a[0],-a[1])}
   seam();
   c.lineTo(z[0],h);c.lineTo(i<0?0:w,h);c.lineTo(i<0?0:w,0);c.lineTo(a[0],0);c.closePath();c.clip();full();c.restore()
  }
  half(-1);half(1);
  c.save();seam();const g=c.createLinearGradient(0,a[1],0,z[1]);g.addColorStop(0,'#b45512');g.addColorStop(.31,'#ffb03d');g.addColorStop(.83,'#ffcc6d');g.addColorStop(1,'#ff9022');c.strokeStyle=g;c.shadowColor='#ff8b16';c.shadowBlur=scale*10;c.lineWidth=d*1.47;c.stroke();
  const light=c.createLinearGradient(0,a[1],0,z[1]);light.addColorStop(0,'#ffe98510');light.addColorStop(.69,'#fffada');light.addColorStop(1,'#fff1c978');c.strokeStyle=light;c.lineWidth=d*.64;c.stroke();c.restore();
 }else{
  full();
  if(shut){
   seam();c.lineCap='butt';c.lineJoin='round';c.lineWidth=(index===4?4.3:3.3)*scale;c.strokeStyle='#985f40';c.stroke();c.lineWidth=1.4*scale;c.strokeStyle='#281817';c.stroke()
  }
 }
 c.restore()
}
function item(c,id,x,y,ratio=1){
 if(id===5)return;
 const t=tools[id],w=[117,100,147,132,129][id]*ratio,h=w*t[3]/t[2];c.save();
 c.translate(x,y);
 if(id===1){
  // The three weights hang free outside the hand.
  c.translate(w*.77,0);c.scale(-1,1);take(c,images.gear,t,0,-h*.19,w,h)
 }else{
  c.rotate(-.048);
  take(c,images.gear,t,-w*[.417,.5,.5,.5,.48][id],-h*[.917,.2,.91,.86,.916][id],w,h)
 }
 c.restore()
}
function render(s){
 const a=make(W,H),c=a.getContext('2d');c.imageSmoothingQuality='low';
 const {face,palm}=body(c,s);
 c.save();c.shadowColor='#130e11aa';c.shadowOffsetY=3;c.shadowBlur=5;
 mask(c,s.mask,...face,s.mood);c.restore();
 item(c,s.tool,...palm);return a
}
function contain(c,img,x,y,w,h){
 const q=Math.min(w/img.width,h/img.height);c.drawImage(img,x+(w-img.width*q)/2,y+(h-img.height*q)/2,img.width*q,img.height*q)
}
function thumb(c,type,j){
 const w=c.canvas.width,h=c.canvas.height;c.clearRect(0,0,w,h);c.imageSmoothingQuality='high';
 if(type==='mask'){mask(c,j,w/2,h*.50,h*.0076);return}
 if(type==='tool'){
  if(j===5)return;
  const a=tools[j],q=Math.min(w*.8/a[2],h*.82/a[3]);take(c,images.gear,a,(w-q*a[2])/2,(h-q*a[3])/2,q*a[2],q*a[3]);return
 }
 const a=make(W,H),p=a.getContext('2d');
 if(type==='body'){
  body(p,{outfit:2,body:j,tool:5,dye:0});
  p.globalCompositeOperation='source-in';p.fillStyle='#dbc59f';p.fillRect(0,0,W,H);
  contain(c,a,0,h*.02,w,h*.97);return
 }
 const b=builds[j][0],y=feet-b;
 body(p,{body:j,outfit:j,dye:0,tool:5});
 if(type==='outfit'){
  const box=[318,323,405,374,408][j],sc=w/box;
  c.drawImage(a,320-box*.5,y+106,box,h/sc,0,h*.045,w,h)
 }else{
  mask(p,j,355,y+57,1,0);c.drawImage(a,209,y-9,275,275,0,0,w,h)
 }
}
function ground(c,fig,w,h){
 const scale=Math.min(h/H,w/W),x=(w-W*scale)/2,y=(h-H*scale)*.5;
 c.save();c.translate(x,y);c.scale(scale,scale);
 const shade=(x,y,r,d,alpha)=>{
  c.save();c.translate(x,y);c.scale(r,d);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(61,32,28,'+alpha+')');g.addColorStop(1,'#461d1300');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 };
 shade(359,feet-4,279,17,.42);shade(320,feet-3,161,7,.6);c.imageSmoothingQuality='high';c.drawImage(fig,0,0);c.restore()
}
return {make,images,load,render,mask,thumb,ground,contain,builds,body,tools};
})();
