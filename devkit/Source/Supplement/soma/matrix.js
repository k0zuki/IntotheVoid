() => {
 const panel=document.createElement('canvas');
 panel.width=2980;panel.height=1700;
 const c=panel.getContext('2d',{alpha:false});
 const gold='#e6b778',text='#fff0d6',quiet='#c4beb0',line='#50483d';
 const fill=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
 const say=(txt,x,y,size,col,ff='Georgia,serif')=>{c.font=size+'px '+ff;c.fillStyle=col;c.fillText(txt,x,y)};
 const note=(txt,x,y,size,col)=>say(txt,x,y,size,col,'monospace');
 fill(0,0,2980,1700,'#141517');
 fill(45,115,2890,2,line);
 say('The Weighhouse',45,82,61,text);
 note('A L I E N   F I E L D   G U I D E',507,77,24,gold);
 c.textAlign='right';note('ANATOMY   ×   CIVILIZATION     /     01',2934,77,26,quiet);c.textAlign='left';
 const ways=['Tidal channels','Ceiling routes','Air corridors','Spiral ramps'];
 for(let i=0;i<4;i++){
  const x=339+i*652,y=188+i*371;
  note('0'+(i+1),x+1,166,28,gold);say(eras[i],x+60,166,39,text);
  fill(45,y+1,255,1,line);
  c.save();c.translate(i===3?181:168,y+101);c.scale(.88,.88);animal(c,preset(i),i===2?.22:1.55,false);c.restore();
  say(species[i],45,y+220,39,text);
  note(parts[1][i],45,y+267,24,quiet);
  note(ways[i],45,y+301,24,gold);
  for(let j=0;j<4;j++){
   c.save();c.translate(339+j*652,y);c.beginPath();c.rect(0,0,640,360);c.clip();scene(c,imgs,preset(i,j),i===2?.23:1.6,false);c.restore()
  }
 }
 document.body.innerHTML='';document.body.style.cssText='padding:0;margin:0;display:block';document.body.appendChild(panel);
 panel.style.cssText='display:block;width:2980px;height:1700px';
}
