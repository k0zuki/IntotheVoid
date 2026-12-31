() => {
 const w=2000,h=1704,cv=stage(w,h),c=cv.getContext('2d',{alpha:false}),t=1.6;
 const ink='#141517',gold='#ecbe7e',type='#fff1db',quiet='#cdc6bb';
 const fill=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
 const title=(txt,x,y,size,color,ff='Georgia,serif')=>{c.font=size+'px '+ff;c.fillStyle=color;c.fillText(txt,x,y)};
 const note=(txt,x,y,size,color)=>title(txt,x,y,size,color,'monospace');
 const block=(q,x,y,detail,k=1)=>{
  const cc=stage(),cx=cc.getContext('2d');
  if(detail)approach(cx,q,q.s,t);else overview(cx,q,t);
  c.imageSmoothingEnabled=false;c.drawImage(cc,x,y,960*k,540*k)
 };
 fill(0,0,w,h,ink);
 title('The Weighhouse',32,69,55,type);
 note('L A N D F A L L',452,65,25,gold);
 c.textAlign='right';note('KESSARA     /     SEED 02578',1967,63,24,quiet);c.textAlign='left';
 fill(32,94,w-64,1,'#615543');
 function hd(txt,x,y,sub){
   title(txt,x,y,35,type);c.textAlign='right';note(sub,x+960,y-2,21,gold);c.textAlign='left'
 }
 hd('Arrival',32,146,'TIDAL REACH');hd('First contact',1008,146,'SHOAL STRIDER');
 block(rendered[1],32,165,false);block(rendered[1],1008,165,true);
 const size=472;
 for(let a=0;a<4;a++){
   let x=32+a*488;title(eras[a],x,768,32,type);c.textAlign='right';note(rendered[a].z.units+' BAYS',x+size,764,20,gold);c.textAlign='left';
   block(rendered[a],x,788,false,size/960)
 }
 hd('Exploring the drowned tide clock',32,1112,'KESSARA');hd('Discovering the cloud lotus',1008,1112,'WILDERNESS');
 let ruin=rendered[1];
 at(c,32,1132,1,1,()=>{c.beginPath();c.rect(0,0,CW,CH);c.clip();approach(c,ruin,minor(ruin.s),t)});
 const other={...preset(2,0),seed:38871,kind:'wild'};
 let q=prepare(other,imgs);block(q,1008,1132,true);
 const reduced=stage(1100,937);reduced.getContext('2d').drawImage(cv,0,0,1100,937);
 return [cv.toDataURL(),reduced.toDataURL()]
}
