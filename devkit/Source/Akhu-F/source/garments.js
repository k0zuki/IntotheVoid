/* Lif Khuf • mantles. Draw the body below the arms, then the far end of
   the shoulder folds over the nearer sleeve. Integer surface ridges carry
   the same thin honey-coloured reflected light as the mask ceramics. */
globalThis.drawGarment=function drawGarment(o){
 const {front,pix,rect,line,path,poly,x,sy,waist,hip,sh,chest,l,r,top,left,right,bottom,hem,sw,ww,hw,trail,outfit,A,K,F}=o;
 const {round}=Math,d=outfit,y=sy,q=bottom,m=waist,p=hip;
 const back=left-[1,2,2,0,1,3][d],t=top,e=chest-2;
 const a=x+round(hw*.32),b=a+round(trail*.45);
 const Z=d===3?K:A;
 // Fold the cloth over the near arm. The fall is short for the light mantle
 // and broader with a second layer over the heavy work garment.
 if(front){
   const u=back,v=y+[5,4,5,3,7,5][d];
   if(d===2){
    poly(A[1],u-1,v+2,u+1,v-3,t+4,y,t+5,y+5,t+3,v+4,u+2,v+3);
    poly(A[4],u-1,v+2,u+2,v-2,t+4,y+1,t+3,v+2);
    path(A[6],u-1,v+2,u+1,v-1,t+4,y+1);
    line(u,v+2,t+3,v+2,A[5]);pix(u,v+1,A[8]);
   }
   if(d===4){
    poly(A[1],u-1,v+4,u-1,v+2,t,v-1,t+4,y+1,t+4,v-1);
    poly(A[4],u-1,v+3,u+2,v-1,t+3,y+3,t+2,v-1);
    path(A[7],u-1,v+3,t,v-1,t+2,v-2);
   }
   const peak=y-2-(d===1?1:0), nose=d===3?e-3:e-1;
   const lip=t+Math.floor(sw*.49), k=d===5?y+2:v-2;
   poly(A[0],u-1,v+1,u,y+1,t+2,peak,nose,y+2,lip,k+1,t-1,v+1);
   poly(A[3],u-1,v,u,y,t+2,peak,nose,y+1,lip,k,t-1,v);
   poly(A[5],u-1,v,t-1,y,t+2,peak,nose-1,y,lip,y+1,t-2,y+2);
   path(A[6],u-1,v,t-1,y,t+2,peak,nose-1,y+1);
   path(A[7],u-1,v,u,y+1,t,peak+1,t+2,peak);
   path(A[5],t-1,v,lip,k,nose,y+1);
   if(d===2||d===3||d===5){
    path(A[6],u,v,t-1,v,lip,k);
    if(d===5)path(A[5],t-1,y+1,lip,y,nose,y+1);
    if(d===2)line(t-1,v-1,lip-1,k-1,A[4]);
   }
   if(d===4||d===1)path(A[6],u-1,v,lip,k,nose,y+1);
   pix(u,y+1,A[8]);pix(t,peak+1,A[8]);
   return;
 }
 const w=x-ww;
 const stop=q-[3,3,1,3,4,2][d];
 const rightEdge=r+(d===2?2:1);
 // Underwoven core. A second panel on the far side catches the reflected sky.
 poly(A[1],left,y,sh,y-3,right,y,rightEdge,p,a,p+2,l,p+1,w,m);
 poly(A[3],left,y-1,chest,y,a,p-3,b,q-3,hem,q-1,l,p-1,w,m);
 poly(A[2],chest,y-1,right,y-1,rightEdge,p-1,rightEdge,q-4,b+1,stop,a,m);
 poly(Z[d===3?4:3],chest,y-1,right-1,y,rightEdge-1,p,rightEdge,q-5,b+2,stop);
 line(right,y+1,rightEdge,p,A[1]);
 line(b+2,stop,rightEdge,q-4,Z[d===3?6:5]);
 // A narrow tapered fabric facet with an undercut shadow.
 function fold(u,v,h,k,i,j,c=3){
   poly(A[1],u,v+1,h,k+1,i,j+1);
   poly(A[c],u,v,h,k,i,j);
   path(A[c+2],u,v,h,k);
   line(u,v,i,j,A[c+1]);pix(u,v,A[c+3]);
 }
 switch(d){
 case 0:{
   // Long stole, flaring open at one side, with a folded warm lining.
   poly(A[2],w,m,a-1,y+3,b-1,q-4,hem,q+1,l-1,p);
   poly(A[4],w,m+1,x-1,y+5,l,p+3,hem,q+1,l-1,p);
   path(A[7],l-1,p,hem,q+1,hem+1,q+1);
   poly(A[1],hem,q,hem+2,q-3,b-1,q-7,b-1,q-4);
   path(A[6],hem,q+1,hem+2,q-2,b-2,q-6);
   poly(K[3],hem,q+1,hem+2,q-2,hem+4,q-3,hem+3,q+3);
   path(K[6],hem,q+1,hem+2,q-2,hem+4,q-3);
   path(A[5],b-3,q-6,a-3,m-3,x,m);
   fold(l-2,p+2,a-2,m+1,l,p-3);
   path(A[4],rightEdge-1,p-2,rightEdge-1,q-6,b+2,q-4);
   break;
 }
 case 1:{
   // Short, wind-pulled ridges leave both legs free.
   poly(A[2],l,p-4,b,p-5,b,stop,hem,q,hem-2,q-2);
   poly(A[4],hem-2,q-2,l,p-5,a-1,m-1,b-2,q-4,l+1,q-4);
   path(A[7],hem-2,q-2,l,q-4,b-2,q-4);
   line(l+1,q-5,a-3,m-1,A[3]);
   line(l+1,q-5,x-1,p-2,A[5]);
   fold(hem-2,p,a-2,m-2,w,m-1,4);
   fold(w-2,m,a-2,y+4,w,y+4,3);
   path(A[5],right,m+1,r+2,q-2,b+2,p);
   break;
 }
 case 2:{
   // Dense blunt apron, stepped at the hip with a warm reverse.
   poly(A[2],l-2,m+1,a-2,y+5,b,q,l-2,q-2);
   poly(A[4],l-2,m+1,a-3,m-2,a-3,p-1,l-3,p+2);
   path(A[6],l-3,p+2,a-3,p-1,a-3,m-3);
   poly(A[4],l-2,p+4,a-3,p,a-3,q-1,l-3,q-2);
   line(l-2,p+4,l-3,q-2,A[7]);
   path(A[5],l-3,q-2,x-3,q-2,a-3,q-1);
   line(x-3,p+3,x-3,q-3,A[3]);
   line(l-1,p+4,l+2,p+3,A[5]);
   line(a-4,p+1,a-4,q-2,A[3]);
   poly(A[2],b+1,p-1,r+1,p,r+1,q-2,b+1,q);
   path(A[5],r+1,p,r+1,q-2,b+1,q);
   path(K[4],rightEdge-1,p-2,b+2,p-1,b+2,m+2);
   fold(l-2,p-2,a-2,m-3,w,m);
   break;
 }
 case 3:{
   // Double-turned mantle with a cream inside edge.
   poly(A[2],w,m-1,a,p-6,b,q,l-1,q-2,hem,p+6);
   for(let j=l+1;j<a-2;j+=3)line(j-1,p+4,j-2,q-2,A[4]);
   poly(A[5],w,m+1,a-2,m-2,b-1,q-5,l-1,q-3,hem,p+6);
   poly(A[2],w,m-3,a-2,m-2,x-2,p,l,p+4,hem,p+3);
   path(A[7],w,m-1,hem,p+3,l,p+4,x-2,p,a-2,m-2);
   line(hem,p+4,l-1,q-3,A[6]);line(l-1,q-3,b-2,q-5,A[7]);
   poly(K[4],chest,y+2,right,m,rightEdge,p+4,b+2,q-2);
   poly(K[6],chest+2,m-1,r-2,p+5,b+2,q-3);
   path(K[7],b+2,q-2,rightEdge,p+4,rightEdge,p);
   break;
 }
 case 4:{
   // Asymmetrical, cascading long panels.
   poly(A[2],w,m,a-1,m-2,b,q-3,hem,q,l-1,p);
   poly(F[2],hem-1,q-3,l,p+1,l+3,p,l+1,q-1);
   line(hem-1,q-3,l,p+1,F[4]);
   fold(hem,q-3,b-1,q-6,a-3,p-3);
   fold(hem-1,q-6,a-2,p-3,w,m+1,4);
   fold(hem-1,p,a-2,m-4,w,m-2,3);
   fold(w-2,m,a-1,y+3,w,y+2,4);
   path(K[4],rightEdge,q-5,b+2,q-4,b+2,p);
   break;
 }
 case 5:{
   // Wide pavilion shoulders above upright, pleated front panels.
   poly(A[2],w,m,a-1,m-2,b,q-1,l-1,q,hem,q-4);
   for(let i=l;i<a-3;i+=4)line(i,p,i-1,q-2,A[3]);
   path(A[5],l-1,q,b-1,q-1,b-1,p+1);
   poly(A[3],w,m-1,a-2,y+3,a-2,p-1,hem,q-5,l-2,p);
   poly(A[1],l,p+1,a-2,m-3,a-2,m,l,p+4);
   path(A[6],hem,q-5,l-1,p+3,a-2,m);
   path(A[4],hem,q-5,a-2,p-1,a-2,m+2);
   path(A[4],l,p,w,m,x,m-4);
   line(x,m-2,a-3,m-3,A[5]);
   line(l-2,p,hem,q-5,A[5]);
   path(A[5],rightEdge,p+2,b+2,p-1,b+2,m);
   line(r,q-4,r-1,p+3,A[4]);
   break;
 }
 }
 // Rear raised fold catches the last strip of daylight.
 const crest=y-[6,4,5,4,5,7][d];
 poly(A[1],back,y+1,top-1,crest,sh,crest+2,right-1,y-4,right+1,y+3,chest,y+5);
 poly(A[4],back,y,top-1,crest,top+3,crest+1,chest,y+1,top+2,y+3);
 path(A[6],back,y,top-1,crest,top+3,crest+1,chest,y+1);
 path(A[7],back,y-1,top-1,crest,top+1,crest+1);
 path(Z[d===3?7:5],chest+1,y+2,right-1,y-3,right+1,y+2);
 if(d===5)path(A[5],top,y-2,top,y-4,sh,crest+1);
 if(d===2)path(A[7],top,y-2,sh,y-4,chest,y-1);
 // Recessed void. Edges close slightly at the waist, then drift with the hem.
 const dark='#080610';
 for(let j=y-2;j<=stop;j++){
    const c=round(j<=m?chest+(a-chest)*(j-y)/(m-y):a+(b-a)*(j-m)/(stop-m));
    const wid=(j===stop||j<y?1:j<m-2||j>=p&&d!==1?3:2);
    const i=c-(wid===3?1:0);
    rect(i,j,wid,1,dark);
    pix(i-1,j,j<=y+2||j===p?F[6]:j<m?F[5]:j<=p?F[4]:K[3]);
    pix(i+wid,j,j<=y+3?F[5]:j<m?F[3]:j<=p?F[2]:K[2]);
 }
};
