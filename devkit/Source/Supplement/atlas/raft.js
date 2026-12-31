function nursery(style, mass) {
  const [ink,shade,mid,top,light,trim]=[
    ['#271c1a','#533627','#936142','#d79b5e','#ffde98','#b4502e'],
    ['#182729','#263d39','#5f5a3d','#ab8451','#ebc184','#b2713a'],
    ['#281e20','#443436','#856054','#c28e66','#ffe2ad','#983b24'],
    ['#111e33','#203452','#5f7392','#b9bec6','#fbefd8','#91764e']
  ][style];
  const many=mass>1, shell=style===3, iron=style===2;
  const path=(d,c='none',w=1,s=ink)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const bar=(x,y,w,h,c,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" '+extra+'/>';
  const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  let g='<g stroke-linejoin="round" stroke-linecap="round">';
  // Split bamboo floats and deep fairleads.
  g+=path('M-74-8 L-62-17 H58 L74-8 L70-2 Q30 1 -68-1Z',ink,1.3);
  g+=path('M-72-9 L-62-16 H57 L71-9Z',mid,.7)+path('M-72-8.5 H72 L68-4 H-69Z',shade,.7);
  g+=path('M-71-8H71 M-65-5 H-31 M10-5H66','none',1,top);
  g+=rep(12,i=>path('M'+(-62+i*11)+'-15 l'+(-6+i)+' 6','none',.55,shade));
  for (const x of [-66,-52,-28,-19,7,17,42,59,68]){
    g+=bar(x-1,-9,3,7,ink)+bar(x,-8.5,1.4,4.7,top);
  }
  g+=path('M-33-15L-42-68M39-14L46-68 M-35-15L34-41 M44-14L-22-40','none',3.3);
  g+=path('M-34-15L-43-68M38-14L45-68 M-35-16L34-42 M44-15L-22-41','none',.9,top);
  // Raised woven chamber with separate beam and rib shadows.
  g+='<g transform="translate(6 0)">';
  const hull=iron?'M-42-69L-40-40L-29-24H28L40-40L42-69Z':'M-44-66Q-46-24-16-22Q7-19 21-23Q42-27 43-66Z';
  g+='<defs><clipPath id="nurseryBody"><path d="'+hull+'"/></clipPath></defs>';
  g+=path(hull,mid,1.8);
  g+='<g clip-path="url(#nurseryBody)">';
  g+=path('M-43-69Q-45-29-17-24Q-27-43-20-62Z',top,0);
  g+=path('M-45-66Q-32-53 4-55 Q16-34 -11-20 L51-18L50-67Z',shade,0);
  g+=path('M18-64Q38-52 8-20L44-23L46-67Z',ink,0);
  g+=rep(iron?4:14,i=>path('M-48 '+(-64+i*(iron?10:3))+'q44 10 96 0','none',iron?1:.6,i%2?shade:ink));
  for(const x of [-40,-31,-19,-10,0,10,19,31,40]){
    const d='M'+x+'-65 Q'+x+'-39 '+x*.53+'-18';
    g+=path(d,'none',iron?3:2,ink)+path(d,'none',iron?1.6:.8,x<2?top:mid);
  }
  g+=path('M-47-62Q0-49 47-62L46-51Q0-38-46-51Z',ink);
  for(let i=0;i<14;i++){
    const x=-39+i*5.7,y=-50-x*x*.004;
    g+=bar(x,y,3.8,5.6,(many?i%5!==1:[2,3,7,12].includes(i))?'#ffb44d':mid);
    if(many||i===3)g+=bar(x+.2,y+.3,1.5,4,'#fff4bb');
  }
  g+=path('M-45-50 Q0-38 45-50','none',1.8,top);
  g+='</g>';
  g+=path('M-29-25Q0-21 29-25L27-20H-29Z',shade,1.4);
  g+=path('M-24-24H19','none',1,top);
  if(shell){
    // Fluted nacre plates spiral around the ridge.
    g+=path('M-45-63C-44-112 12-122 36-83Q45-71 46-58Q19-47-45-63Z',top,1.9);
    g+=path('M-43-63Q-31-100-8-98Q-14-73 16-65L46-58Q25-52-43-63Z',mid,.7);
    g+=path('M-43-64Q-19-78 3-86Q30-82 40-57L-42-61Z',shade,1.3);
    for(let i=0;i<7;i++){
      const x=-36+i*11;
      const d='M'+x+' '+(-72-31*Math.sqrt(1-(x/40)**2))+'Q'+(x+19)+'-76 '+(x+12)+'-60';
      g+=path(d,'none',1.4,mid)+path(d,'none',.65,light);
    }
    g+=path('M-46-62Q-28-86 11-95Q-6-91-8-57Q-36-54-46-62Z',light,1.1);
    g+=path('M-40-60Q-24-80 1-89 M-31-59Q-16-81 2-88 M-22-58Q-13-79 4-89','none',1,mid);
  }else if(iron){
    g+=path('M-43-59L-40-74L-23-90H25L42-72L45-60Z',mid,1.6);
    g+=path('M3-89H24L42-72L45-60L13-58Z',shade,1);
    g+=path('M-43-61L-39-74L-23-90H-10L-27-65Z',top,.8);
    g+=path('M-42-71L41-71L43-65L-44-64Z',trim,1);
    g+=path('M-28-90H27V-86H-28Z M-18-90V-99H16V-90Z',shade,1);
    g+=path('M-29-91H28 M-19-99H15 M-42-73H13','none',1,light);
    g+=rep(7,i=>bar(-15+i*4.4,-97,2,4,ink));
    for (const x of [-38,-15,11,32])g+=bar(x,-73,3,12,ink)+bar(x,-73,1,11,top);
  }else{
    const basket=style===1;
    g+=path(basket?'M-48-61C-44-96-9-89 0-110C8-91 44-95 48-61Q0-51-48-61Z':'M-48-61Q-20-81 0-115Q19-82 48-61Q2-51-48-61Z',top,1.7);
    g+=path('M0-108 Q4-78 29-60 H43Q13-82 0-108Z',shade,.6);
    g+=path('M-8-98 Q-13-74-37-61 H29 Q4-79 0-106Z',mid,.4);
    for(let i=-6;i<=6;i++){
      const x=i*6.4;
      g+=path('M'+x+' -60Q'+(.57*x)+'-81 '+(.17*x)+'-98','none',.9,i<0?light:shade);
    }
    for(let i=0;i<5;i++){
      let x=(basket?42:40)-i*(basket?4:6.5), y=-66-i*6;
      g+=path('M-'+x+' '+y+'q'+x+' 7 '+(x*2)+' 0','none',1.8,shade);
      g+=path('M-'+x+' '+(y-.9)+'q'+x*.45+' 3 '+x+' 3.4','none',.75,light);
    }
    if(basket){
      g+=path('M-40-41L-30-102L0-121L31-102L40-42M-30-102H31','none',2);
      g+=path('M-31-102H30','none',.8,top);
    }
  }
  g+=path('M-49-63Q-1-56 49-63L47-57Q-1-49-47-57Z',ink,.8);
  g+=path('M-49-63Q-3-56 48-63','none',1.15,light);
  g+=path('M-47-59Q0-52 47-59','none',1,trim);
  g+=path('M-9-21V-34Q-3-48 5-34V-21Z',ink,1.2)+path('M-7-22V-34Q-2-42 2-34V-22Z',many?'#ffc472':shade,.5);
  g+=path('M-12-22L-18-13 M6-22L3-13 M-14-19H7 M-15-16H5','none',1.7);
  g+=path('M-1-99V-133','none',1.9)+path('M-1-131Q11-129 25-132L17-126L25-123Q11-120-1-122Z','#b33f25',.8);
  g+=path('M0-131Q11-129 24-132','none',1,'#ffb775');
  g+='</g>';
  // Side cradles and mooring posts.
  for(const x of [-65,58]){
    g+=path('M'+x+'-7v-21','none',3.3)+path('M'+(x-1)+'-9v-18','none',.8,light)+bar(x-2,-28,4,3,trim);
  }
  function chick(x,flip,h){
    return '<g transform="translate('+x+' -11) scale('+(flip*h)+' '+h+')">'+
      path('M-4-1L-3-13 M1-1L0-13','none',1.5)+
      path('M-3-10Q-9-14-4-19C4-23 1-26-1-28Q-4-35 2-35C5-32 8-25 5-21Q7-15 3-11Z','#ddc49e',1.2)+
      path('M-2-20Q-11-18-10-5Q3-10 1-20Z','#f3d9ab',1)+
      path('M-3-27Q-7-34 0-38C7-41 11-32 6-29L3-27Z','#cb9f6b',1.1)+
      path('M3-35Q10-36 8-31L6-26Q0-27 3-35Z','#fff2d6',.8)+bar(5,-33,1.25,1.6,ink)+
      path('M-7-11L-3-15M-3-21L3-20','none',1.2,trim)+'</g>';
  }
  g+=chick(-47,1,1);
  if(many)g+=chick(41,-1,.89);
  g+=path('M-68-10H68','none',1.3,light);
  return g+'</g>';
}
