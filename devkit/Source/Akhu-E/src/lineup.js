/* A printable comparison plate with a separate native-resolution animation pass. */
window.AkhuPlate=function AkhuPlate(people){
 const art=window.AkhuArt,cols=people.length;
 const W=Math.max(2,cols)*480,H=1220,front=art.make(W,H),g=front.getContext('2d');
 const x0=i=>(W-480*cols)/2+240+i*480;
 const roles=['Reader','Scout','Mason','Medic','Warden','Citizen'];
 const font="Georgia, 'Times New Roman', serif";
 g.fillStyle='#ffe2bd';g.fillRect(0,0,W,H);
 g.globalAlpha=.82;g.drawImage(art.images.terrace,0,65,W,940);g.globalAlpha=1;
 const fade=g.createLinearGradient(0,806,0,991);
 fade.addColorStop(0,'#ffebc900');fade.addColorStop(.8,'#ffebc9db');fade.addColorStop(1,'#ffebc9');
 g.fillStyle=fade;g.fillRect(0,806,W,213);
 g.fillStyle='#191920';g.fillRect(0,0,W,68);g.fillRect(0,1004,W,216);
 g.fillStyle='#e7b365';g.fillRect(0,65,W,3);g.fillRect(0,1004,W,2);
 g.beginPath();
 for(const dir of [-1,1]){
  g.moveTo(54+dir*3,11);g.lineTo(54+dir*11,16);g.lineTo(54+dir*13,37);
  g.lineTo(54+dir*19,46);g.lineTo(54+dir*19,53);g.lineTo(54+dir*3,53);g.closePath()
 }
 g.fill();g.fillStyle='#ffebcb';g.font='600 35px '+font;g.textAlign='left';g.fillText('THE AKHU',98,46);
 g.textAlign='right';g.font='30px '+font;g.fillText('LIF KHUF    /    INTO THE VOID',W-38,44);
 g.textAlign='center';
 const sheets=people.map((s,i)=>{
  const fig=art.render(s),x=x0(i);
  g.save();g.translate(x-340*.974,93);g.scale(.974,.974);
  art.ground(g,fig,680,850);g.restore();
  g.fillStyle='#271e1d';g.font='600 39px '+font;g.fillText(s.name,x,945,434);
  g.fillStyle='#73482c';g.font='500 24px '+font;g.fillText(roles[s.tool],x,979);
  return window.AkhuExport.sheet(s)
 });
 function animate(idleFrame,walkFrame){
  g.imageSmoothingEnabled=false;
  g.fillStyle='#191920';g.fillRect(0,1006,W,H-1006);
  for(let i=0;i<cols;i++){
   const x=x0(i);
   const sh=(xx,frame,row)=>{
    g.fillStyle='#5e5346';g.fillRect(xx-69,1188,138,2);
    g.drawImage(sheets[i],frame*64,row*64,64,64,xx-96,1007,192,192)
   };
   sh(x-93,idleFrame,0);sh(x+93,walkFrame,1);
   if(i){g.fillStyle='#433c35';g.fillRect(x-240,1043,2,146)}
  }
 }
 animate(0,0);
 return {canvas:front,animate}
}
