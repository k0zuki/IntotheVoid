const fs=require('fs'),{PNG}=require('pngjs');
process.chdir(__dirname+'/Into-the-Void');
const atlas={};
function parts(sheet,names,cols=3,rows=names.length/cols,custom=[]){
 const {width:w,height:h,data}=PNG.sync.read(fs.readFileSync('art/'+sheet+'.png'));
 console.log(sheet,w,h);
 names.forEach((name,i)=>{
 const [x0,y0,x1,y1]=custom[i]||[Math.round(i%cols*w/cols),Math.round(Math.floor(i/cols)*h/rows),Math.round((i%cols+1)*w/cols),Math.round((Math.floor(i/cols)+1)*h/rows)];
 let xMin=w, xMax=0,yMin=h,yMax=0,n=0,border=0;
 for(let y=y0;y<y1;++y)for(let x=x0;x<x1;++x){
 const a=data[4*(y*w+x)+3];if(a<50)continue;
 if(x===x0||x===x1-1||y===y0||y===y1-1)border++;
 xMin=Math.min(xMin,x);xMax=Math.max(xMax,x);yMin=Math.min(yMin,y);yMax=Math.max(yMax,y);n++;
 }
 let x=xMin-1,y=yMin-1,width=xMax-xMin+3,height=yMax-yMin+3;
 console.log(name,x,y,width,height,Math.round(100*n/width/height)+'%',border?'border '+border:'');
 atlas[name]={sheet,region:[x,y,width,height]};
 fs.writeFileSync('pieces/'+name+'.tres','[gd_resource type="AtlasTexture" load_steps=2 format=3]\n\n[ext_resource type="Texture2D" path="res://art/'+sheet+'.png" id="1_page"]\n\n[resource]\natlas = ExtResource("1_page")\nregion = Rect2('+[x,y,width,height].join(', ')+')\nfilter_clip = true\n');
 })
}
parts('structure','arch truss corbel homes workshop stacks slate barley pears'.split(' '));
parts("founding","glasshouse orchard foundry watch archive infirmary".split(" "),3,2,[[0,0,500,500],[500,0,985,500],[985,0,1536,500],[0,500,345,1024],[345,500,979,1024],[979,500,1536,1024]]);
parts("expansion","granary ballast listening guest graft tide".split(" "),3,2,[[0,0,530,500],[530,0,1100,500],[1100,0,1536,500],[0,500,526,1024],[526,500,1036,1024],[1036,500,1536,1024]]);
parts("fittings","wheel weight cage stair bridge shaft".split(" "),3,2);
fs.writeFileSync('regions.json',JSON.stringify(atlas,null,2))
