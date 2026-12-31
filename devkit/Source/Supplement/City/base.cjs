const fs=require('fs'); process.chdir(__dirname+'/Into-the-Void');
const atlas=JSON.parse(fs.readFileSync('regions.json'));
const parts=['glasshouse','orchard','foundry','watch','archive','infirmary','homes','slate','truss','arch','stacks','stair','barley','bridge','corbel','workshop','shaft','cage'];
const header=['[gd_scene load_steps='+(parts.length+3)+' format=3]','',
    '[ext_resource type="Script" path="res://settlement.gd" id="1_actions"]',
    '[ext_resource type="Texture2D" path="res://art/foundation.png" id="2_city"]'];
for(let id of parts)header.push('[ext_resource type="Texture2D" path="res://pieces/'+id+'.tres" id="p_'+id+'"]');
const layers=[],render=[];
layers.push('','[node name="Weighhouse" type="Node2D"]','texture_filter = 2','script = ExtResource("1_actions")','','[node name="LifKhuf" type="Sprite2D" parent="."]','texture = ExtResource("2_city")','position = Vector2(832, 468)','scale = Vector2(0.9952153, 0.9946865)','metadata/_edit_lock_ = true','','[node name="Districts" type="Node2D" parent="."]','scale = Vector2(0.9952153, 0.9946865)');
let section,ax;
function group(id,x,visible=true){
 section=id;ax=x;
 layers.push('','[node name="'+id+'" type="Node2D" parent="Districts"]','position = Vector2('+x+', 647)','metadata/_edit_group_ = true');
 if(!visible)layers.push('visible = false')
}
function add(name,id,x,y,w,h,mirror=false,dark=false){
 let [, ,a,b]=atlas[id].region;
 h=h||Math.round(w*b/a);
 render.push({name,id,x,y,w,h,mirror,dark,section});
 layers.push('','[node name="'+name+'" type="Sprite2D" parent="Districts/'+section+'"]','position = Vector2('+(x-ax)+', '+(y-647)+')','texture = ExtResource("p_'+id+'")','scale = Vector2('+(w/a).toFixed(7)+', '+(h/b).toFixed(7)+')','offset = Vector2(0, '+(-b*.5)+')');
 if(mirror)layers.push('flip_h = true');
 if(dark)layers.push('self_modulate = Color(0.78, 0.76, 0.80, 1)')
}
function cottage(id,x,y,w,h,shade=false,flip=false){
 add(id+'Level','homes',x,y,w,Math.round(h*.58),flip,shade);
 add(id+'Roof','slate',x,y-Math.round(h*.58)+2,w+2,Math.round(h*.42)+2,flip,shade)
}
function level(id,x,mir){
 const l=mir?-1:1;
 group(id==='archive'?'Archive':'Infirmary',x,false);
 add('UpperHomes','homes',x,646,229,86,false,true);
 add('StackRoom','stacks',x,562,229,76,false,true);
 add('Cap','truss',x,504,242,30);
 add('Tower','shaft',x+142*l,645,64,178,false,true);
 add('Car','cage',x+142*l,536,36,47);
 add('Hall',id,x,478,218);
 add('Landing','bridge',x+128*l,481,87,28);
 add('ServiceStair','stair',x-180*l,643,144,167,mir);
}
level('archive',371,false);level('infirmary',1321,true);
group('Glasshouse',335);
cottage('WestCourt',238,641,84,66,true,true);
cottage('WestHouse',188,645,64,50);
cottage('WestDorm',229,646,57,38,true);
add('GrainHouse','glasshouse',335,648,180);
group('Orchard',510);
cottage('Growers',551,642,88,81,true,true);
cottage('Gardeners',602,644,95,67);
cottage('Lodge',648,645,68,46,false,true);
add('PearTerrace','orchard',507,648,156);
group('Foundry',1177);
cottage('Workers',1075,643,101,64,true,true);
cottage('RailHouse',1019,644,73,53);
cottage('Lodge',1066,646,65,41,false,true);
add('IronHall','foundry',1177,648,193);
group('Watch',1360);
cottage('Garrison',1312,642,75,63,true);
cottage('EastCourt',1418,643,99,66,true,true);
cottage('EastHouse',1464,645,72,48);
add('Lookout','watch',1360,648,84);
add('Lift','shaft',1506,646,55,80);
add('Car','cage',1506,645,28,36);
let scene=header.filter(x=>!x.includes('id="p_')||render.some(v=>x.endsWith('"p_'+v.id+'"]'))).join('\n')+'\n'+layers.join('\n')+'\n';
scene=scene.replace(/load_steps=\d+/, 'load_steps='+(scene.split('[ext_resource').length));
fs.writeFileSync('Weighhouse.tscn',scene);
fs.writeFileSync('../street.json',JSON.stringify(render));
const {loadImage,createCanvas}=require('@napi-rs/canvas');
(async()=>{
let imgs={};for(const sheet of ['foundation','structure','founding','fittings'])imgs[sheet]=await loadImage('art/'+sheet+'.png');
for(const expanded of [0,1]){
const c=createCanvas(1672,941),g=c.getContext('2d');g.drawImage(imgs.foundation,0,0);
for(const v of render){
 if(!expanded&&['Infirmary','Archive'].includes(v.section))continue;
 const {sheet,region}=atlas[v.id];
 g.save();g.translate(v.x,v.y);if(v.mirror)g.scale(-1,1);
 if(v.dark)g.filter='brightness(.78)';
 g.drawImage(imgs[sheet],...region,-v.w/2,-v.h,v.w,v.h);g.restore()
}
fs.writeFileSync('../base'+expanded+'.png',c.toBuffer('image/png'));
}
})();
