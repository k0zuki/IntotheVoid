/* Into the Void · offline expedition export */
globalThis.saveParties=(()=>{
 const anims=[{name:'idle',row:0,fps:4},{name:'walk',row:1,fps:10}];
 const canvas=(w,h)=>Object.assign(document.createElement("canvas"),{width:w,height:h});
 const png=c=>new Promise((resolve,reject)=>c.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG export failed')),'image/png'));
 function sheet(s){
  const out=canvas(512,128),c=out.getContext('2d');
  for(const a of anims)for(let f=0;f<8;f++){
   c.setTransform(1,0,0,1,64*f,64*a.row);
   globalThis.drawAkhuSprite(c,s,a.name,f);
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
 function save(blob,filename){
  const a=document.createElement('a');a.download=filename;a.href=URL.createObjectURL(blob);
  a.hidden=true;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 const readme=`Into the Void · Akhu expeditions

Expedition-01 contains the upper row. Expedition-02 contains the lower row.
Each folder holds six characters in the order shown, from left to right.
The parties.json manifest records their names, traits, numerical selections,
tools and folder paths. Indices start at zero.

Each transparent sprites.png is 512 × 128 pixels. Read each row left to right.
The top row has eight 64 × 64 idle frames at 4 fps.
The lower row has eight 64 × 64 walking frames at 10 fps.
Each loop faces right. Mirror each frame horizontally to face left.

Godot 4
Copy each character folder into your project with Akhu.tres beside sprites.png.
After import, assign Akhu.tres to the Sprite Frames property of AnimatedSprite2D.
Set Texture Filter to Nearest and use integer scaling. Play idle or walk.
`;
 return async function saveParties(top,bottom){
  const {fields,roles,implementsList}=globalThis.Parties;
  // Freeze both rows before the first asynchronous PNG encode.
  const parties=[top,bottom].map((row,r)=>row.map((s,i)=>{
   const role=roles[s.tool],toolName=implementsList[s.tool];
   const safe=String(s.name).replace(/[^a-zA-Z0-9_-]+/g,'-');
   const folder='Expedition-0'+(r+1)+'/0'+(i+1)+'-'+safe+'-'+role;
   const traits=Object.fromEntries(Object.entries(fields).map(([field,values])=>[field,values[s[field]]]));
   return {...s,role,toolName,traits,folder}
  }));
  const manifest={version:1,source:'Into the Void / Akhu Expeditions',
   sprite:{file:'sprites.png',resource:'Akhu.tres',frameWidth:64,frameHeight:64,
    framesPerRow:8,baselineY:60,facing:'right',loop:true,animations:anims},parties};
  const files={'README.txt':readme,'parties.json':JSON.stringify(manifest,null,2)+'\n'};
  const resource=godot();
  for(const row of parties)for(const person of row){
   files[person.folder+'/sprites.png']=await png(sheet(person));
   files[person.folder+'/Akhu.tres']=resource;
  }
  save(await zip(files),'Akhu-Expeditions.zip')
 };
})();
