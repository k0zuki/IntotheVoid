/* The Archive · hand-placed ceramic face tiles in head-space.
   Offsets are measured from the crown of the wrapped head. */
(function(host){
'use strict';
const glaze={
 w:'#fff9e8',h:'#ffedc5',p:'#f9d29f',c:'#deaa7a',t:'#bb7956',d:'#84433b',v:'#492537',
 a:'#ffda66',g:'#f69827',r:'#a44a25',x:'#0d0a15',o:'#54201b'
};
const archive=[
 // A · Slender drop with a mended crown
 [-1,-1,[
 '      whhw',
 '    whhhagh',
 '   whhpgrph',
 '  whhpgpppht',
 ' whhpgppppct',
 ' whphaargpcc',
 ' hhpppppcrpc',
 ' hppxxppccxt',
 ' cpccxopcxxc',
 '  cpcpxccxh',
 '  tcccpctct',
 '   tccpccc',
 '    ccpct',
 '    ccpct',
 '     cht',
 '     ct',
 '     d']],
 // B · Four eyes in a rounded square
 [-1,0,[
 '     whhhh',
 '   whhpppph',
 '  whpppppppc',
 ' whppppppppt',
 ' hpppccppccc',
 ' hppxxxpcxxt',
 ' cpchwpcchcd',
 ' tppccccccct',
 ' tcpoxxccxxc',
 '  grphpccct',
 '  rgtcccct',
 '    rdttd']],
 // C · Upswept horns of one flared plate
 [-7,-2,[
 ' w                 h',
 ' wh               ph',
 ' whh             hpt',
 '  hpww         whpc',
 '  whpphwwhhhwhhppct',
 '   hpccppphpppcctd',
 '    cppttpphccctc',
 '     hhppcphttpc',
 '      hxxphphxxc',
 '      tcxoxpcxot',
 '       dtxchcxt',
 '         cpccc',
 '         ctpt',
 '          cct',
 '          ct',
 '           t']],
 // D · Six shallow apertures
 [-1,-1,[
 '     whhha',
 '   whhpppgg',
 '  whhpppgrpp',
 ' whhppppppppt',
 ' hppxxxppxxpc',
 ' hpphhppcppct',
 ' hpppccppccct',
 ' cppxxxppxxct',
 ' ccphpppcppct',
 '  cppccppcct',
 '  cpxxxccxxt',
 '   tchpccpt',
 '    tccccc',
 '     tttd']],
 // E · Broad arch with recessed four-eye keystone
 [-8,0,[
 '       whwhwhhh',
 '     whhhppppppwh',
 '   whhppcccrhppppp',
 '  whppccchhhaahhpcct',
 ' whppchhphtppggphppcc',
 ' hppchpctthhpppppttcc',
 'whpctcpcttxxpcxxptdpct',
 'hpcctcdvdtxophxoptvdtc',
 'hctdcv   thppppcpt  dt',
 'cttd     thxxpcxxt   d',
 'ct        cxocpxoc',
 'd         cchppccd',
 '          dtttttd']],
 // F · A long swept-back porcelain crest
 [-9,-1,[
 '   whhwwhhhh',
 ' whhpphpppppph',
 'whpppppagppppph',
 ' dddtcprhcppppph',
 '     dtpprhpppppc',
 '       dccrppxxppc',
 '         dcppoxxpc',
 '          tcpcpxppc',
 '           tpcxxppc',
 '            tcpxxpc',
 '             tcpxtc',
 '               tccc',
 '                tct',
 '                 td',
 '                  d']],
 // G · Round, tilted, deliberately off-axis
 [0,1,[
 '    whhhh',
 '  whhpppph',
 ' whhpppppcc',
 ' hhpppppxxc',
 'whpppppcoxc',
 'hpppccccpct',
 'cpppcxxccct',
 'tpppcoxccct',
 ' cccccccct',
 '  gacccct',
 '   grdtt']],
 // H · Long uneven drops, divided at the brow
 [-1,-1,[
 '     whh wh',
 '   whhpp phh',
 '  whhppp ppc',
 ' whhpppc ppc',
 ' hhpchpc ppct',
 ' hpppxpc pcct',
 ' hppxxpc cxc',
 ' cppxxpc cxc',
 ' tcpoxpc coc',
 '  cpccpc cct',
 '  tcpccc ct',
 '   cccpc t',
 '    agct',
 '    grct',
 '    rtct',
 '     tct',
 '     td']],
 // I · A low horizontal span
 [-10,2,[
 '        whwhwhhhhh',
 '     whhhppppppppphh',
 '   whhhppppppppppppph',
 '  whppppppccccpccpppphc',
 ' whppxxxcxxxcxxxcxxxcpct',
 'whpppccccccpcccccccpcpct',
 'hcpcccttctcccccccttccctt',
 'tctdd   dttcccttd    dtd',
 'dd         dttd        d',
 '             d']],
 // J · Asymmetric eclipse
 [-1,0,[
 '     whhh',
 '   whhphhh',
 '  whppppagph',
 ' whhppppprpc',
 ' hpttcpcpcxxc',
 ' td  tcpcpoxt',
 '      cppccct',
 '      tpcpcxx',
 '      cpxppxo',
 '     dtpxxcct',
 '    dpcpxcct',
 '    ragccct',
 '     gdctt',
 '       dd']],
 // K · Float three terraced fragments over a shadow
 [-4,0,[
 '       whhwhhh',
 '     whhppppppg',
 '   whhpppppcctgg',
 '  whppppccxxxxrpt',
 ' hpppccxxxxpphppc',
 ' cpctxxxphhhppctd',
 ' dtxxphhppccxxxx',
 '  hhhppccxxxpppt',
 ' whpccxxxphhpctd',
 ' hcxxxxphpcttd',
 ' txxphpcctd',
 '   tpcctd',
 '    ttd']],
 // L · A fork split high above the eyes
 [-2,-2,[
 '   w      hp',
 '  wh      ph',
 '  wp      ppc',
 ' whp     hppt',
 ' hpch    cpct',
 ' ahppcccpppct',
 ' gghppcpccpcc',
 ' rppxxppccxpt',
 '  tpcxcpccxct',
 '  tcccppcpct',
 '   cpxxpcxct',
 '   tccxccxt',
 '    cpcccct',
 '     cpcct',
 '      cct',
 '       t']],
 // M · Plate F, sixth delegate, asymmetric unfurling petals
 [-2,-1,[
 '           hh',
 '   whh   whpph',
 '  whhp  whppxp',
 ' whpxp  hppxxc',
 ' hpoxp whppxpc',
 ' hppxp hppppct',
 ' cpccp cpppcc',
 '  tccp tpcct',
 '  tccp cccc',
 '   tcc ccct',
 '    cp cct',
 '    tc ct',
 '     c t',
 '     t']]
];
const tiles=archive.map(([dx,dy,pattern])=>{
 const points=[],bevel=[];
 const used=new Set();
 pattern.forEach((row,j)=>{
  for(let i=0;i<row.length;i++){
   const k=row[i]; if(k===' ') continue;
   const x=i+dx,y=j+dy;
   points.push([x,y,glaze[k]]); used.add(x+64*y);
  }
 });
 for(const [x,y] of points){
  for(const [xx,yy] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){
   const id=xx+64*yy;
   if(!used.has(id)) { bevel.push([xx,yy]); used.add(id) }
  }
 }
 return [points,bevel]
});
host.drawArchiveMask=function({pix,ink,headX,headY,mask=0}){
 const [tile,rim]=tiles[mask]||tiles[0];
 for(const [x,y] of rim)pix(headX+x,headY+y,ink);
 for(const [x,y,c] of tile)pix(headX+x,headY+y,c)
};
})(globalThis);
