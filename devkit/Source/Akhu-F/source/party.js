/* A seeded draw uses the same skill slots on every crossing. Names and
   appearance belong to individuals and are stored with them. */
globalThis.Parties=(()=>{
 const fields={
  body:['Slender','Wiry','Heavy','Rounded','Broad','Lithe'],
  height:['Very short','Short','Medium','Tall','Very tall'],
  mask:['A · Drop','B · Fourfold','C · Flare','D · Sixfold','E · Arch','F · Crest','G · Disc','H · Pendants','I · Span','J · Notch','K · Strata','L · Fork','M · Petals'],
  outfit:['Stole','Ridges','Mantle','Double fold','Cascade','Pleats'],
  dye:['Slate','Cinder','Ochre','Lichen','Plum','Verdigris','Saffron','Oxblood']
 };
 const roles=['Reader','Scout','Mason','Medic','Warden','Envoy'];
 const implementsList=['Echo panes','Drift weights','Seam clamp','Living veil','Anchor fins','Paired chimes'];
 const tools=[0,1,2,3,5,4];
 const assemble=(name,body,height,mask,outfit,dye,i,seed)=>({name,body,height,mask,outfit,dye,tool:tools[i],seed});
 const examples=[
 [['Ilo',0,4,0,0,0],['Kes',1,0,2,1,1],['Orra',2,3,4,2,2],['Ven',3,1,3,3,3],['Siv',5,2,5,4,4],['Tal',4,4,12,5,7]],
 [['Neli',2,1,4,2,4],['Ulo',5,3,6,0,3],['Keth',0,4,7,5,0],['Oru',4,3,8,4,1],['Tevu',1,0,9,1,6],['Aru',3,2,10,3,5]]
 ].map((team,n)=>team.map((a,i)=>assemble(...a,i,17*(n+1)+i)));
 const names='Iri Tesh Sen Arni Oti Lum Eso Suvi Len Niru Dos Ruun Enna Iku Tuu Akur Hen Ossa Lio Asha Tana Enu Ushi Im Veth Yru Soh Sesh Seki Ril Khu Oshi Uri Tur Isha Ul Ushe Ne Vora Uzu Erra Orin Ish Tha Iro Veya Evi Um Tol Iru Em Uhe'.split(' ');
 function random(seed){
  let x=seed>>>0;
  return ()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296)
 }
 function roll(previous,locked,seed){
  const next=random(seed), take=list=>list.splice(Math.floor(next()*list.length),1)[0];
  const fresh=previous.map((p,i)=>locked.has(i)?{...p}:{tool:tools[i],seed:seed+i});
  const free=previous.map((_,i)=>i).filter(i=>!locked.has(i));
  const options=names.filter(name=>!previous.some(p=>p.name===name));
  for(const i of free)fresh[i].name=take(options);
  // Weight low-frequency traits higher. Avoid a collision of masks and avoid
  // repeating an unlocked recruit's last set of physical attributes.
  for(const [key,values] of Object.entries(fields)){
   const count=values.map(()=>0);
   previous.forEach((p,i)=>{if(locked.has(i))count[p[key]]++});
   for(const i of free){
    let best=-1,choice;
    values.forEach((v,n)=>{
     if(n===previous[i][key] || (key==='mask' && count[n]))return;
     const score=next()/(1+count[n]*(key==='dye'?7:2.4));
     if(score>best){best=score;choice=n}
    });
    fresh[i][key]=choice;count[choice]++;
   }
  }
  return fresh
 }
 return {fields,tools,roles,implementsList,examples,roll,random}
})();
