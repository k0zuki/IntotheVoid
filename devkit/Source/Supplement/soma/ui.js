const el=(id)=>document.getElementById(id);
const view=el("frame"), ctx=view.getContext('2d',{alpha:false});
let state=preset(0),mode=0,clock=1.6,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,ready=false;
const imgs=['IMG_LEFT','IMG_RIGHT'].map(src=>{let img=new Image();img.src=src;return img});
const icon=(d)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const btn=(parent,cl,act)=>{let b=document.createElement('button');b.className=cl;b.onclick=act;el(parent).append(b);return b};
const chosen=(b,v)=>b.setAttribute('aria-pressed',String(v));
const sceneTitles=['Tidal flats','Basalt vaults','Sky islands','Salt desert'];
const faces=species.map((name,i)=>{
 const b=btn('families','choose',()=>{state=preset(i,state.age);update()});
 b.innerHTML='<canvas aria-hidden="true" width="300" height="191"></canvas><span><strong>'+name+'</strong><small>'+sceneTitles[i]+'</small></span>';
 const c=b.firstChild.getContext('2d');c.translate(i===3?164:153,[92,101,99,111][i]);animal(c,preset(i),i===2?.22:1.55,false);return b
});
const epochs=eras.map((name,i)=>{
 const b=btn('epochs','epoch',()=>{state.age=i;if(mode===3)mode=0;update()});
 b.innerHTML='<canvas aria-hidden="true" width="640" height="360"></canvas><span><i>0'+(i+1)+'</i>'+name+'</span>';return b
});
const toggles=Array.from(el('views').children);
toggles.forEach((b,i)=>b.onclick=()=>{mode=i;update()});
const options=traits.map((name,i)=>{
 let l=document.createElement('label'),q=document.createElement('select');
 for(let j=0;j<4;j++)q.add(new Option(parts[i][j],String(j)));
 l.textContent=name;l.appendChild(q);el('parts').appendChild(l);
 q.setAttribute('aria-label',name);
 q.onchange=()=>{state[tkeys[i]]=+q.value;if(mode===2||(mode===1&&i===3))mode=0;update()};return q
});
const swatches=themes.map((p,j)=>{
 let b=btn('paints','swatch',()=>{state.p=j;if(mode===2)mode=0;update()});
 b.title=p.name;b.setAttribute('aria-label',p.name);
 b.style.background='linear-gradient(135deg,'+p.light+' 0 17%,'+p.face+' 17% 52%,'+p.mid+' 52% 72%,'+p.accent+' 72% 100%)';return b
});
el('mix').onclick=()=>{
 const pick=n=>Math.floor(Math.random()*n);
 let random={age:state.age,p:pick(themes.length)};
 tkeys.forEach(k=>random[k]=pick(4));state=random;if(mode===2)mode=0;update()
};
const notes=['m','b','h','g'];
const glyphs={
 b:['M2 19V9L6 4H18L22 9V19M4 19V11H7V7H17V11H20V19M1 20H23','M2 18V4H22V18M6 17V8H18V17M2 17H22V20H2ZM5 20V22M19 20V22','M2 20V10L8 4H16L22 10V20M4 12H9V7H15V12H20V15H15V20H9V15H4Z','M3 20V11A9 9 0 0 1 21 11V20M6 20V12A6 6 0 0 1 18 12V20M2 20H22'],
 m:['M2 10H22M5 10V5H19V10M8 10V16M16 10V16M2 17Q5 15 8 17T14 17T20 17M2 21Q5 19 8 21T14 21T20 21','M2 3H22M4 6H20M8 6V12M16 6V12M6 12H18V17L12 21L6 17Z','M12 21V10L7 5L2 4L4 10L10 15M12 10L17 5L22 4L20 10L14 15M6 21H18','M4 17L18 13Q22 12 20 9L17 6M4 17Q1 14 5 12L17 9M6 20L20 16M5 9Q2 7 6 5L13 3'],
 h:['M2 12Q12 -2 22 12Q12 26 2 12ZM8 12A4 4 0 1 0 16 12A4 4 0 1 0 8 12','M12 21V14L6 10V7M12 14L18 10V7M3 5A3 3 0 1 0 9 5A3 3 0 1 0 3 5M15 5A3 3 0 1 0 21 5A3 3 0 1 0 15 5','M12 21V13L5 5M12 13L19 5M2 6Q1 2 6 2M18 2Q23 2 22 6M8 21H16','M2 10V14M6 6V18M10 3V21M14 8V16M18 6V18M22 10V14'],
 g:['M3 10A7 7 0 1 0 17 10A7 7 0 1 0 3 10M6 10A4 4 0 1 0 14 10A4 4 0 1 0 6 10M15 15L21 21M17 13L23 19','M21 5L11 7L5 11H2M21 19L11 17L5 13H2M9 10L20 8M9 14L20 16','M3 19V10H7V19M10 19V4H14V19M17 19V7H21V19M2 20H22','M2 10Q12 2 22 10Q12 18 2 10M2 10V15Q12 23 22 15V10M7 10H17']
};
function draw(){
 if(!ready)return;
 let multi=mode===3;
 if(view.width!==(multi?2:1)*W){view.width=multi?2*W:W;view.height=multi?2*H:H}
 if(multi){
  for(let j=0;j<4;j++){
   ctx.save();ctx.translate((j%2)*W,(j>>1)*H);ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
   scene(ctx,imgs,{...state,age:j},clock,false);
   ctx.font='bold 23px monospace';let tag=eras[j].toUpperCase(),len=Math.ceil(ctx.measureText(tag).width);
   ctx.fillStyle='#11131ae6';ctx.fillRect(0,0,len+42,47);ctx.fillStyle='#ebbc79';ctx.fillRect(0,0,6,47);
   ctx.fillStyle='#fff0d6';ctx.fillText(tag,22,32);ctx.restore()
  }
  ctx.fillStyle='#101115';ctx.fillRect(0,H-3,2*W,6);ctx.fillRect(W-3,0,6,2*H);
 }else scene(ctx,imgs,state,clock,mode===1,mode===2);
}
function update(){
 const s=state;
 faces.forEach((b,i)=>chosen(b,isPure(s)&&s.m===i));
 epochs.forEach((b,i)=>{
  chosen(b,s.age===i);b.title=titles[s.m][i];
  if(ready)backdrop(b.firstChild.getContext('2d'),imgs[s.m>>1],s.m,i)
 });
 toggles.forEach((b,i)=>chosen(b,mode===i));
 swatches.forEach((b,i)=>chosen(b,s.p===i));
 options.forEach((q,i)=>q.value=String(s[tkeys[i]]));
 el('creature').textContent=creatureName(s);
 el('city').textContent=mode===3?'Four eras':titles[s.m][s.age];
 el('dye').textContent=themes[s.p].name;
 el('noteEra').textContent=eras[s.age];
 el('findings').innerHTML=notes.map(k=>{
  let row=knowledge[k][s[k]];
  return '<div class="finding">'+icon(glyphs[k][s[k]])+'<div><strong>'+row[0]+'</strong><p>'+row[s.age+1]+'</p></div></div>'
 }).join('');
 view.classList.toggle('inspect',mode===3);
 view.setAttribute('aria-label',(mode===3?'Four eras':eras[s.age])+', '+creatureName(s)+', '+sceneTitles[s.m]);
 draw()
}
view.onclick=e=>{
 if(mode!==3)return;
 let r=view.getBoundingClientRect();state.age=(e.clientX-r.left>r.width/2?1:0)+(e.clientY-r.top>r.height/2?2:0);mode=0;update()
};
function pauseLabel(){
 let txt=paused?'Play':'Pause',b=el('pause');
 b.innerHTML=icon(paused?'M6 3L20 12L6 21Z':'M6 4H9V20H6ZM15 4H18V20H15Z')+'<span>'+txt+'</span>';b.title=txt;b.setAttribute('aria-label',txt)
}
el('pause').onclick=()=>{paused=!paused;pauseLabel()};
el('save').onclick=()=>{
 if(!ready)return;draw();const out=document.createElement('canvas');out.width=2560;out.height=1440;
 const c=out.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(view,0,0,out.width,out.height);
 out.toBlob(blob=>{
  if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;
  a.download=('Weighhouse-'+creatureName(state)+'-'+(mode===3?'Four-eras':eras[state.age])).replaceAll(' ','-')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
 })
};
let last=0;
function tick(now){
 if(!paused&&mode!==2&&!document.hidden&&now-last>=(mode===3?65:41)){
  clock+=Math.min(.08,(now-last)/1000);last=now;draw()
 }else if(paused||mode===2)last=now;
 requestAnimationFrame(tick)
}
pauseLabel();update();
Promise.all(imgs.map(im=>im.decode())).then(()=>{ready=true;update();requestAnimationFrame(tick)}).catch(()=>{el('city').textContent='Reopen this file in a browser to load the artwork.'});
