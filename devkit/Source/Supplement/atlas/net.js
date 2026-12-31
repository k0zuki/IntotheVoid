function fishery(style,amount) {
  // Local coordinates run from the waterline up to the pennant finial.
  const [ink,shade,oak,edge,rope,flag,steel] = [
    ['#35231a','#68422d','#a96b40','#ffe1a0','#d3a067','#b94122','#6d8990'],
    ['#172428','#293539','#705540','#c3ae80','#ab8b5a','#db7c31','#536d74'],
    ['#251e1d','#453437','#775142','#da9260','#bc7948','#952f21','#645250'],
    ['#131f32','#263550','#606c82','#ebdfce','#a7b3b6','#ba5931','#698bb2']
  ][style];
  const path=(d,c='none',s=ink,w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const stroke=(d,s,w=1)=>path(d,'none',s,w);
  const el=(x,y,r,h,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const place=(x,y,inside,rot=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+k+')">'+inside+'</g>';
  const plated=style===2||style===3;
  const post=(x,y,rot)=>place(x,-13,
    path('M-3 0L-2 '+y+'h4L3 0Z',shade)+
    stroke('M-1 -1L-1 '+(y+1),oak,1.8)+stroke('M-2 -2V'+(y+2),edge,.7)+
    [y+8,-7].map(t=>place(0,t,path('M-4 -3H4V3H-4Z',plated?steel:oak)+
      stroke('M-3 -2L3 -1M-3 0L3 1',rope,.8)+stroke('M-3 1L0 2',edge,.8))).join('')+
    (style===3?path('M-2 0Q-6 -5 0 -12Q6 -4 2 0Z',edge):style===2?path('M-4 0V-4H4V0Z',steel):el(0,y,2.4,1,edge,ink,.65)).replace('d="M-','transform="translate(0 '+y+')" d="M-'),rot);
  const catchFish=(shine)=>path('M0 0L4 -2L2 3Q7 11 1 17Q-5 15 -2 4L-4 -2Z',steel,ink,.8)+
    path('M0 3Q3 10 1 16Q6 10 0 3Z',shine?'#fff5cd':'#bcc6b9','none')+
    stroke('M-1 6L-1 10M0 5L1 11',shine?'#d9e8e5':'#859ba5',.9)+el(.1,13,.75,.75,ink);
  const creel=(x,y,k)=>place(x,y,
    path('M-14 -20Q-11 -7 -8 -2Q-1 0 9 -2L14 -20Z',oak)+
    path('M-1 -19L-2 -2L9 -2L14 -20Z',shade,'none')+
    repeat(8,i=>stroke('M'+(-12+i*3.4)+' -19L'+(-8+i*2.35)+' -2',ink,.65))+
    repeat(6,i=>{let a=13-i*.8;return stroke('M-'+a+' '+(-18+i*2.7)+'q'+a+' 3 '+(a*2)+' 0',i%2?edge:rope,.72)})+
    el(0,-20,14,3.8,ink,ink,2)+el(0,-20,13.3,3.6,'none',rope,1.5)+
    repeat(4,i=>place(-9+i*5,-29-(i*7%5),catchFish(i===2),i*18-27,.57))+
    stroke('M-13 -19Q0 -14 13 -19',rope,2)+stroke('M-12 -19Q-8 -17 -4 -17.5',edge),0,k);
  let net=path('M-55 -64Q-19 -37 14 -54L11 -17Q-19 -9 -52 -16Z',shade);
  net='<g opacity=".23">'+net+'</g>'+repeat(13,i=>{
    const f=i/12,px=-55+f*69,py=-64+54*f-44*f*f;
    return stroke('M'+px+' '+py+'Q'+(px-2)+' -29 '+(-52+63*f)+' -16',shade,.84)
  })+repeat(7,i=>{
    const t=i/7;
    return stroke('M'+(-55+3*t)+' '+(-64+t*48)+'q33 '+(27-16*t)+' '+(69-6*t)+' '+(10-11*t),i%2?ink:oak,.85)
  });
  const rig='M-56 -64Q-19 -37 14 -54Q35 -45 57 -62';
  return '<g stroke-linejoin="round" stroke-linecap="round">'+
    stroke('M-78 -9L-55 -66M77 -8L57 -64',ink,1.6)+
    path('M-79 -12L-65 -20L61 -20L80 -11L74 -4L-70 -4Z',oak,ink,1.6)+
    stroke('M-70 -16H62M-55 -18H-19',shade,1.1)+
    post(-52,-60,-4)+post(12,-49,2)+post(53,-58,4)+
    net+stroke(rig,ink,2.5)+stroke(rig,rope,.92)+
    stroke('M-55 -68Q-5 -58 57 -66',shade,1.1)+
    path('M-56 -72Q-66 -74 -77 -68L-71 -68L-78 -63Q-68 -68 -56 -66Z',flag,ink,.75)+
    stroke('M-58 -71L-69 -70',edge,.65)+
    repeat(amount*4,i=>{const x=-46+6*i,f=(x+55)/69,y=-64+54*f-44*f*f;
      return stroke('M'+x+' '+y+'v6',ink,.85)+place(x,y+5,catchFish(i%3===0),i%2?7:-9,.76+i%3*.08)})+
    (amount>0?creel(33,-11,1.06):'')+(amount>1?creel(-19,-11,.92):'')+
    path('M-81 -12L80 -12L74 -3L61 -1L-62 -1L-75 -3Z',shade,ink,1.75)+
    stroke('M-78 -10H78M-72 -6H73',oak,2.1)+stroke('M-79 -11.5H10M21 -11.5H58',edge,1)+
    repeat(8,i=>place(-70+20*i,-7,path('M-2 -6H2L3 5H-2Z',plated?steel:rope,ink,.95)+stroke('M-1 -5V1',edge,.75)+el(0,2,.75,.78,ink)))+
    stroke('M-70 -2H-44M25 -3H46M-1 -4H7',rope,.55)+'</g>';
}
