/* Into the Void · offline PNG, JSON and Godot export */
window.AkhuExport=(()=>{
 const anims=[{name:'idle',row:0,fps:4},{name:'walk',row:1,fps:10}];
 const canvas=(w,h)=>window.AkhuArt.make(w,h);
 const png=c=>new Promise((resolve,reject)=>c.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG export failed')),'image/png'));
 function sheet(s){
  const out=canvas(512,128),c=out.getContext('2d');
  for(const a of anims)for(let f=0;f<8;f++){
   c.setTransform(1,0,0,1,64*f,64*a.row);
   window.drawAkhuSprite(c,s,a.name,f);
  }
  c.resetTransform();return out
 }
 function godot(){
  const resource=['[gd_resource type="SpriteFrames" load_steps=18 format=3]',
   '[ext_resource type="Texture2D" path="sprites.png" id="1_sheet"]'];
  const loops=anims.map(({name,row,fps})=>{
   const frames=[];
   for(let f=0;f<8;f++){
    const id='AtlasTexture_'+name+f;
    resource.push('[sub_resource type="AtlasTexture" id="'+id+'"]\natlas = ExtResource("1_sheet")\nregion = Rect2('+64*f+', '+64*row+', 64, 64)');
    frames.push('{"duration": 1.0, "texture": SubResource("'+id+'")}');
   }
   return '{"frames": ['+frames.join(',\n')+'], "loop": true, "name": &"'+name+'", "speed": '+fps+'.0}'
  });
  resource.push('[resource]\nanimations = ['+loops.join(',\n')+']\n');
  return resource.join('\n\n')
 }

 // ZIP store mode keeps the PNGs intact, with no external compressor or service.
 const crcTable=Uint32Array.from({length:256},(_,c)=>{
  for(let n=0;n<8;n++)c=c&1?0xedb88320^(c>>>1):c>>>1;
  return c
 });
 function header(len,signature){
  const v=new DataView(new ArrayBuffer(len));v.setUint32(0,signature,true);
  return v
 }
 async function zip(files){
  const body=[],index=[],encoder=new TextEncoder();let offset=0,size=0;
  for(const [name,file] of Object.entries(files)){
   const path=encoder.encode(name);
   const data=typeof file==='string'?encoder.encode(file):new Uint8Array(await file.arrayBuffer());
   let crc=0xffffffff;
   for(const b of data)crc=crcTable[(crc^b)&255]^(crc>>>8);
   const local=header(30,0x04034b50),central=header(46,0x02014b50);
   local.setUint16(4,20,true);local.setUint16(12,33,true);
   local.setUint32(14,~crc,true);local.setUint32(18,data.length,true);local.setUint32(22,data.length,true);
   local.setUint16(26,path.length,true);
   central.setUint16(4,20,true);central.setUint32(42,offset,true);
   new Uint8Array(central.buffer).set(new Uint8Array(local.buffer,4,26),6);
   body.push(local,path,data);index.push(central,path);
   offset+=30+path.length+data.length;size+=46+path.length;
  }
  const end=header(22,0x06054b50);
  end.setUint16(8,index.length/2,true);end.setUint16(10,index.length/2,true);
  end.setUint32(12,size,true);end.setUint32(16,offset,true);
  return new Blob([...body,...index,end],{type:'application/zip'})
 }
 const readme=`Into the Void • The Akhu

character.png is the full transparent figure. idle.png is the first idle frame.
sprites.png has two rows of eight 64 × 64 frames, ordered left to right.
Loop the top row at 4 fps for idle and the bottom row at 10 fps for walking.
The figure faces right. Mirror each frame to face left.
Keep the pixels sharp with nearest filtering and integer magnification.
akhu.json records the character choices and animation settings.

Godot 4
Place sprites.png and Akhu.tres together in a new folder inside your project.
After import, assign Akhu.tres to the Sprite Frames property of an AnimatedSprite2D.
Set the texture filter to Nearest. Play idle or walk.
`;
 async function pack(s){
  const {name,body,mask,outfit,tool,dye,mood}=s;
  const meta={name,body,mask,outfit,tool,dye,mood,version:1,source:'Into the Void / Akhu Generator',
   sprite:{file:'sprites.png',frameWidth:64,frameHeight:64,framesPerRow:8,baselineY:60,facing:'right',loop:true,animations:anims}};
  const strip=sheet(meta),idle=canvas(64,64);idle.getContext('2d').drawImage(strip,0,0);
  const [big,small,still]=await Promise.all([png(window.AkhuArt.render(meta)),png(strip),png(idle)]);
  return zip({'character.png':big,'sprites.png':small,'idle.png':still,'akhu.json':JSON.stringify(meta,null,2)+'\n','Akhu.tres':godot(),'README.txt':readme})
 }
 function save(blob,filename){
  const a=document.createElement('a');a.download=filename;a.href=URL.createObjectURL(blob);
  a.hidden=true;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 return {sheet,pack,save};
})();
