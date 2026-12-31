function ledge(c,s,site,minor){
 const {R,P,L,D}=paint(c);
 const {x,y,ratio}=site;
 const w=ratio*213;
 if(s.m===2){crag(c,s,x,y,w,minor?68:122,86,true,true);return}
 if(s.m===0){D('#13486099',x,y+5,w*.66,6);R('#ecfcc4',x-w*.54,y+6,w*1.1);return}
 crag(c,s,x,y,w,minor?88:115,86,false,true)
}
function longView(s,images){
 const base=stage(),c=base.getContext('2d'),p=culture(s),z=surveyPlan(s),alone=s.kind!=='city',site=alone?z.main:z.minorSite;
 landscape(c,s,images);farHills(c,s,z);
 if(!alone)mount(c,s,z,p);
 else{
   const {R,P,L,D}=paint(c),[I,U,K,M,F,H,G,A,B]=rockPal[s.m];
   for(let j=0;j<5;j++){
    const x=(j<3?158+j*105:854+(j-3)*90)+pick(s,'bank'+j,42),y=[422,421,349,420][s.m]-pick(s,'spur'+j,s.m===2?93:28);
    let sz=78+pick(s,'size'+j,68),h=18+pick(s,'column'+j,92);
    crag(c,s,x,y,sz,s.m===2?97:88,83+j,s.m===2,true);
    if(s.kind==='ruin'){
      at(c,x,y,.86,h/64,()=>familiesByM[s.m](c,'post',p,0,j%4));beam(c,p,x-32,y-h,64,0,0);
      if(j%2===0){R(U,x-5,y-h-23,9,24);R(F,x-4,y-h-22,3,21);R(G,x-5,y-h-4,9,2)}
      if(j===0)arc(c,p.ink,x,y-h+6,x+90,y+11,24,2)
    }else{
      for(let f=0;f<6;f++){
       let z=x-28+f*10,m=h*pick(s,'shard'+f+j,72)*.007,k=pick(s,'dig'+j+f,16)-8;
       P(U,z-8,y,z+k,y-m,z+7,y-1);P(f%2?K:G,z-6,y,z+k,y-m,z,y-1);L(A,2,z-6,y-2,z+k,y-m);
       if(s.m===0||s.m===2){D(G,z+k,y-m,7,9);D(A,z+k-2,y-m-3,4);D(B,z+k-3,y-m-4,2)}
      }
    }
   }
 }
 ledge(c,s,site,!alone);
 return {s,z,p,base,site}
}
function overview(c,q,t,party=true,condition=''){
 const {s,z,p,base,site}=q,side=s.kind==='city'?minor(s):s;
 c.imageSmoothingEnabled=false;c.drawImage(base,0,0);
 surface(c,s,t,base);
 if(s.kind==='city')skyLife(c,s,t,p,z);
 if(condition!=="hidden") at(c,site.x,site.y,site.ratio,site.ratio,()=>landmark(c,{...side,condition},p,t));
 specks(c,s,t);
 if(party)shore(c,s,t)
}
function approach(c,q,s,t,enter=1,act=''){
 const {p,z}=q,{m}=s,{R,P,L,D,shine}=paint(c);
 const [I,U,K,M,F,H,G,A,B]=rockPal[m],city=s.kind==='city';
 c.save();c.imageSmoothingEnabled=false;
 const back=q.distance;
 c.drawImage(back,0,0,CW,CH);
 if(city)at(c,q.site.x,q.site.y,q.site.ratio,q.site.ratio,()=>landmark(c,minor(s),p,t));
 R(['#f8deb559','#db735242','#c4eff952','#f9d1c55f'][m],0,0,CW,CH);
 let grad=c.createLinearGradient(0,115,0,446);
 grad.addColorStop(0,'#1c112500');grad.addColorStop(1,'#2115306e');R(grad,0,115,CW,425);
 specks(c,s,t);
 // A delegation always arrives from the left on the same spur visible on the horizon.
 if(city){
  if(m===1){
   at(c,0,0,1,-1,()=>crag(c,s,742,-103,487,144,31,false,false));
   for(let j=0;j<7;j++){
    let x=526+j*64;
    at(c,x,103,.92,.89,()=>kitKiln(c,'post',p,t,j%4))
   }
   beam(c,p,487,103,480,s.age);beam(c,p,520,115,440,s.age)
  }
  if(m!==2&&m!==1){
    crag(c,s,724,425,570,150,14,false,false);
    for(let i=0;i<6;i++)at(c,518+i*84,516,1.42,1.5,()=>familiesByM[m](c,'post',p,t,i%4));
    beam(c,p,457,421,511,s.age);beam(c,p,451,413,518,s.age)
  }
  if(m===2){crag(c,s,497,395,137,156,38,true,true);beam(c,p,431,391,123,s.age)}
  let sc=1.48,X=m>1?716:735,Y=[413-sc*87,125+sc*79,274,413-sc*42][m],where=X-(s.g===0?153:s.g===1?150:143)*sc,py=Y+sc*[32,32,40,4][m];
  if(m===0||m===3)D('#1f1b3388',X,414,142,8);
  at(c,where,py,-sc,sc,()=>station(c,s,t));
  at(c,X,Y,-sc,sc,()=>animal(c,s,t,false));
  if(act==='signal'||act==='reconcile'||act==='show'){
    for(let i=0;i<5;i++){
     let u=(t*.64+i*.2)%1,k=330+(where-330)*u,h=308+(py-308)*u-55*Math.sin(u*3.1416);
     D(p.glow,k,h,2.5-u);shine(p.glow,k,h,9)
    }
  }
 }else{
   const x=662,y=429;
   crag(c,s,x,y,444,167,38,false,true);
   at(c,x,y,1.58,1.58,()=>landmark(c,s,p,t));
   if(act==='sample'||act==='repair')for(let j=0;j<12;j++){
    let a=(t*.35+j/12)%1;R(p.glow,x-130-48*a+Math.sin(j)*23,y-a*150,2,3)
   }
 }
 crag(c,s,159,444,479,157,72,false,false);
 crag(c,s,398,473,79,98,83,false,true);
 crag(c,s,437,504,79,61,24,false,true);
 crag(c,s,4,451,139,112,38,false,true);
 visitors(c,s,t,443,238,127,(1-enter)*220);
 if(act==='gift'||act==='sample'||act==='repair'){
  let x=379,y=415;R(I,x-17,y,34,29);R(M,x-15,y+2,30,24);R(G,x-14,y+3,28,5);R(A,x-2,y,4,26);R(B,x-4,y+11,8,7);shine(p.glow,x,y+11,13)
 }
 c.restore()
}
function prepare(s,images){
 const q=longView(s,images),cv=stage(672,378),c=cv.getContext('2d');
 c.save();c.scale(.7,.7);
 if(s.kind==='city')overview(c,q,1.42,false,"hidden");else c.drawImage(q.base,0,0);
 c.restore();q.distance=cv;
 return q
}
