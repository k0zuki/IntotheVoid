<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>The Weighhouse</title>
<style>
*{box-sizing:border-box}
:root{color-scheme:dark;--bg:#111212;--near:#1c1c1c;--line:#393734;--paper:#f0e9da;--soft:#beb7a9;--muted:#a19a8c;--gold:#e5ba7a;--dull:#866945;--red:#e69073;--mint:#9fc6b2;--mono:'SFMono-Regular',Consolas,'Liberation Mono',monospace;--face:'Iowan Old Style','Palatino Linotype',Georgia,serif}
html{background:#0d0e0e}
body{margin:0;color:var(--paper);font:15px/1.45 var(--face);background:radial-gradient(ellipse at 42% 0,#26231e,#101111 68%);min-height:100vh}
body,button{-webkit-tap-highlight-color:transparent}
button{color:inherit;background:none;border:0;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;transition:background .16s,border-color .16s}
button:hover:not(:disabled){background-color:#37302a;border-color:var(--gold);color:#fff3dc}
button:focus-visible{outline:2px solid #ffdfa4;outline-offset:3px}
button:disabled{opacity:.52;cursor:default}
button svg{flex-shrink:0}svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
header{height:80px;background:#141515;border-bottom:1px solid #534939}
.shell{max-width:1800px;margin:0 auto}
.top,.row,.between,.stat,.brand,.controls,.mini,.balance,.tools,.gain,.seal,.deck,.crewButton,.portrait,.tabs,.tags{display:flex;align-items:center}
.between,.top{justify-content:space-between}
.top{height:100%;padding:0 2.45vw;gap:12px}
.brand{gap:16px;flex-shrink:0}
.brand svg{height:44px;width:40px;color:var(--gold);stroke-width:1.15}
.brand b{font:normal clamp(17px,1.53vw,26px)/1.1 var(--face);letter-spacing:.11em;text-transform:uppercase}
.mini,.tiny,.stat span,.chip,.label,.ward b,.code,.gain,.tab,.meta,.back,.sml,.action .req{font:11px/1.35 var(--mono);letter-spacing:.093em;text-transform:uppercase}
.mini,.tiny,.label,.sml{color:var(--muted)}
.mini{gap:8px}
.mini.gold,.gold,.cost strong{color:var(--gold)}
.stat{gap:10px}
.stat svg{color:#c6a579;height:23px;width:23px}
.stat span{font-size:10px;display:block;color:var(--muted)}
.stat b{font:normal 18px/1.3 var(--mono)}
.stats{display:flex;justify-content:space-between;align-items:center;flex:0 1 660px;padding:0 2vw;gap:12px}
.tools{gap:8px}
.square,.minor,.back{border:1px solid #45413b;color:#d9cebb}
.square{height:38px;width:38px}.minor{height:38px;padding:0 13px;font:13px var(--mono)}
.square svg,.minor svg{width:17px}
main{display:grid;grid-template-columns:minmax(0,1fr) clamp(350px,29vw,453px);align-items:stretch}
.scene{min-width:0;display:flex;flex-direction:column;justify-content:center;position:relative;background:#0d0f0f}
.landscape{position:relative;overflow:hidden;isolation:isolate;width:100%;margin:auto 0}
.home{aspect-ratio:3/2}
.homeArt,.picture,.look{position:absolute;inset:0;z-index:-1;background-repeat:no-repeat;display:block}
.homeArt{background-size:100% 100%}
.homeArt:after,.picture:after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 58px #0e101242}
.closed{position:absolute;z-index:0;pointer-events:none;background:linear-gradient(180deg,#141718cc,#12161acc 70%,#1a1b1ebd);width:32.6%;height:19.1%;left:10.1%;top:12%;clip-path:polygon(5% 0,95% 0,100% 100%,0 100%);backdrop-filter:grayscale(1) brightness(.6)}
.ward{position:absolute;transform:translate(-50%,-50%);border:1px solid #938268;background:#131414ee;color:#f1dec0;white-space:nowrap;gap:9px;min-height:39px;padding:5px 13px 5px 10px;box-shadow:0 3px 14px #0006;isolation:isolate}
.ward b{font-size:11px;letter-spacing:.065em}.ward svg{width:17px;height:17px;color:var(--gold)}
.ward.locked{border:1px dashed #b6a58b;background:#141618cc;color:#d7c6ae}
.ward.selected{color:white;border-color:#ffc575;background:#423525;box-shadow:0 0 0 2px #3e301e,0 0 0 3px #ffd69a}
.lamp{background:#706c60;display:inline-block;width:6px;height:6px;transform:rotate(45deg);margin:2px}.lamp.on{background:#ffd287;box-shadow:0 0 6px #ffae42}
.gate{position:absolute;top:66%;left:50%;width:46px;height:46px;transform:translate(-50%,-50%) rotate(45deg);border:1px solid #ffe6ad;color:#ffdd9b;background:#251c15ed;box-shadow:0 0 0 3px #27171288,0 0 24px #ffd09477}
.gate svg,.spot svg{transform:rotate(-45deg)}
.gate svg{width:30px;height:30px}
.scene .clean{position:absolute;bottom:15px;left:15px;background:#111314cb;border-color:#b4a28199;z-index:3}
.bare .ward,.bare .gate,.bare .closed,.bare .spot{display:none}
.statusbar{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:74px;padding:13px 2vw;border-top:1px solid #534939;background:linear-gradient(90deg,#181916,#131515)}
.statusbar .mini{margin-bottom:5px;font-size:10px}
.statusbar .brief{color:#d1c9bd;font-size:15px;line-height:1.3}
.statusbar .minor{white-space:nowrap}
aside{background:linear-gradient(145deg,#222220,#151617 64%);border-left:1px solid #514738;min-width:0;display:flex;flex-direction:column;padding:clamp(22px,2.1vw,36px);position:relative}
aside>*{flex-shrink:0}
h1,h2,h3,p{margin:0}
h1,h2,h3{font-weight:normal}
h1{font-size:clamp(29px,2.65vw,44px);line-height:1.06;letter-spacing:-.03em;margin:15px 0}
h2{font-size:24px;line-height:1.2}
h3{font-size:18px}
p{color:#d2ccbf;line-height:1.53;font-size:clamp(15px,1.17vw,18px)}
.note{font-size:14px;color:#b8b2a7;line-height:1.48}
.muted{color:var(--muted)}
.rule{height:1px;background:var(--line);margin:21px 0;flex-shrink:0}
.mt{margin-top:16px}
.mb{margin-bottom:12px}
.grow{flex-grow:1}
.cta{border:1px solid #f1d29a;background:#e6bc7e;color:#211b13;font:600 16px/1.25 var(--face);padding:14px 16px;width:100%;min-height:51px;justify-content:space-between}
.cta:hover:not(:disabled){background:#fad495;color:#23190b}
.cta svg{width:21px;height:21px}
.balance{gap:10px;color:var(--gold);font:12px var(--mono)}
.balance span{flex:1;display:flex;gap:4px}
.balance span:first-child{justify-content:flex-end}
.balance i{width:14%;height:6px;background:#43403b}
.balance i.active{background:#c9a771}
.balance svg{width:28px;height:28px}
.meters{display:flex;justify-content:space-between;font:11px var(--mono);color:var(--soft);margin-top:7px}
.up{color:var(--mint)}.down,.alert{color:var(--red)}
.gain{gap:6px;letter-spacing:0;font:14px var(--mono);white-space:nowrap;text-transform:none}
.gain svg{height:16px;width:16px;color:var(--gold)}
.tags{flex-wrap:wrap;gap:12px 17px}
.goal{display:flex;gap:13px;align-items:center;border-top:1px solid var(--line);padding:11px 0 0;margin-top:12px;font-size:14px;color:var(--soft)}
.goal .q{margin-left:auto;font:12px var(--mono)}
.goal i{flex-shrink:0;transform:rotate(45deg);width:8px;height:8px;border:1px solid var(--gold);margin-left:3px}.goal i.done{background:var(--gold)}
.back{border:0;align-self:flex-start;color:var(--gold);min-height:25px;padding:2px 6px 2px 0}
.back svg{height:15px}
.btn,.crewButton,.action{border:1px solid #4b4842;width:100%;padding:11px 12px;min-height:46px;background:#1a1b1a}
.btn,.action{justify-content:space-between;gap:9px;text-align:left}
.btn{font-size:15px;color:#dbd4c6}
.btn svg,.action svg{color:var(--gold);width:17px}
.btn + .btn,.action + .action{margin-top:8px}
.smalltxt{font:12px/1.4 var(--mono);color:var(--soft)}
.crewButton{justify-content:flex-start;gap:12px;padding:7px 10px;text-align:left;margin-bottom:6px;position:relative}
.crewButton.active{background:#352e24;border-color:#b59768}
.crewButton .desc{font-size:12px;color:#bdb8ad;display:block;line-height:1.3}
.crewButton .named{font-size:16px;color:#efe9dd;display:block}
.crewButton .named i{font:10px var(--mono);color:var(--gold);margin-left:4px;letter-spacing:.06em}
.portrait{width:39px;height:45px;flex-shrink:0;justify-content:center}
.portrait svg{width:100%;height:100%}
.crewButton .state{margin-left:auto;color:var(--gold)}
select{color:var(--paper);font:16px var(--face);background:#191a19;width:100%;border:1px solid #746347;height:42px;padding:0 9px;margin:6px 0}
select:focus{outline-color:var(--gold)}
.picture{background-size:100% 201%;background-position:center top}
.picture.low{background-position:center bottom}
.outside{aspect-ratio:2/1}
.foreign{align-self:stretch;background:linear-gradient(#0f1214,#171919)}
.foreign .landscape{margin:0}
.survey{padding:clamp(16px,2vw,32px);width:100%;margin-bottom:auto}
.survey p{font-size:15px}
.spot{position:absolute;transform:translate(-50%,-50%) rotate(45deg);width:31px;height:31px;background:#161c1cd9;border:1px solid #ffe3b4;color:#fed697;box-shadow:0 0 0 3px #0005,0 0 19px #25150780}
.spot:after{content:'';position:absolute;inset:-9px;border:1px solid #ffefce88;animation:mark 3.6s ease infinite}
.spot.seen:after{display:none}.spot.seen{color:#2c2313;background:#edce9d}
.spot svg{width:17px}
@keyframes mark{0%,100%{opacity:0;scale:.77}50%{opacity:1;scale:1}}
.observations{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
.lookcloser{background:#1b1e1f;border:1px solid #43413d;padding:13px;display:block;text-align:left;white-space:normal}
.lookcloser .mini{font-size:10px;color:var(--gold);margin-bottom:7px}
.lookcloser span+span{font-size:14px;line-height:1.35;color:#e2d9cb;display:block}
.lookcloser.done{border-color:#776a50}
.observations.single{grid-template-columns:auto}
.action{display:flex;min-height:54px;background:#20211f;color:#f3ecdf}
.action .req{display:block;color:#cca874;letter-spacing:.05em;font-size:10px;margin-top:4px}
.action .ordinal{font:11px var(--mono);color:var(--gold);margin-right:4px}
.action .atext{flex:1;line-height:1.28}
.roster{display:flex;gap:10px;align-items:center}
.roster .portrait{width:32px;height:39px}.roster .who{margin-right:7px;font-size:14px}
.force{margin-left:auto;display:inline-flex;align-items:center;gap:6px}
.outset{border-left:2px solid #a68e60;padding:2px 0 2px 14px;margin:18px 0 0}
.outset p{font-size:14px}
.subtle{border-bottom:1px solid #9a8b71;font-size:14px;color:#d6c6ab;align-self:flex-start}
.log{padding:16px 0;border-top:1px solid var(--line);margin-top:11px}
.log p{font-size:15px;margin-top:8px}
.log .mini{font-size:11px}
.log h3{margin-top:6px;font-size:20px}
.log .tags{margin-top:12px}
dialog{background:#191a19;border:1px solid #675738;width:min(94vw,670px);max-width:96vw;color:var(--paper);padding:0;max-height:90dvh;overflow:auto;scrollbar-color:#62594e #1e1d1b}
dialog::backdrop{background:#070807d9;backdrop-filter:blur(4px)}
.dhead{padding:16px 24px;position:sticky;top:0;z-index:2;background:#181918;border-bottom:1px solid #3d3b34}
.dbody{padding:20px 24px 26px}.dbody p{font-size:15px}.dbody h3{color:var(--gold);margin:16px 0 6px}.dbody h3:first-child{margin-top:0}
.ending{padding:15px;border:1px solid var(--dull);background:#2d261d}.ending h3{color:var(--gold);margin:0 0 6px}
.ending p{font-size:15px}
#toast{position:fixed;left:50%;bottom:22px;z-index:5;transform:translateX(-50%);background:#141617;border:1px solid #978362;box-shadow:0 10px 24px #0007;padding:12px 20px;max-width:90%;font-size:15px;pointer-events:none}
[hidden]{display:none!important}
@media(min-width:1200px){main{min-height:calc(100dvh - 80px)}.scene{min-height:100%}.homeScene{justify-content:center}.homeScene .landscape{margin:auto 0}.homeScene .statusbar{flex-shrink:0}}
@media(max-width:1180px){header{height:67px}main{grid-template-columns:minmax(0,1fr) 340px}.top{padding:0 18px}.stats{padding:0 1vw}.brand{gap:9px}.brand b{font-size:17px}.brand svg{width:32px}.stat{gap:6px}.stat svg{width:19px}.stat b{font-size:16px}.stat span{font-size:9px}.ward{min-height:33px;padding:5px 8px;gap:6px}.ward b{font-size:10px}.ward svg{width:15px}.gate{width:36px;height:36px}aside{padding:22px}.rule{margin:16px 0}.statusbar{gap:12px}.statusbar .brief{font-size:14px}.minor{padding:0 9px;font-size:12px}.tools .minor span{display:none}#journal{width:38px;padding:0}.crewButton{min-height:49px}.portrait{width:34px;height:40px}}
@media(max-width:950px){.stat svg{display:none}.stat{padding:0 4px}main{grid-template-columns:minmax(0,1fr) 315px}aside{padding:18px}.ward b{font-size:9px}.ward{padding:4px 6px;gap:5px}.ward .lamp{display:none}.observations{grid-template-columns:1fr}.statusbar{flex-direction:column;align-items:flex-start}.statusbar .minor{align-self:stretch}.scene{justify-content:flex-start}.homeScene .home{margin:0}.homeScene{background:linear-gradient(180deg,#0f1010,#171817)}.statusbar{min-height:0}.mini,.tiny{font-size:10px}}
@media(max-width:800px){header{height:auto}.top{flex-wrap:wrap;gap:0;padding:12px 16px 11px}.brand b{font-size:17px}.brand svg{height:35px}.tools,.brand{order:1}.tools .square,.tools #journal{height:33px;width:33px}.stats{flex-basis:100%;order:2;padding:11px 0 0;margin-top:10px;border-top:1px solid #3f3c35;gap:4px}.stat{padding:0}.stat span{font-size:9px}.stat b{font-size:15px}.stat svg{display:block}main{display:flex;flex-direction:column}.scene{width:100%}aside{padding:22px 19px 24px;border:0;border-top:1px solid #4e4639}.statusbar{flex-direction:row;align-items:center;padding:11px 16px}.statusbar .minor{align-self:center}.scene .clean{bottom:9px;left:9px;width:31px;height:31px}.observations{grid-template-columns:repeat(2,minmax(0,1fr))}.survey{padding:16px 18px}.survey .roster{display:none}.gate{width:30px;height:30px}.gate svg{width:21px}.ward{min-height:30px}.ward b{font-size:10px}.ward .lamp{display:inline-block}.crewButton .desc{font-size:13px}.lookcloser{padding:10px}.spot{width:27px;height:27px}.spot:after{inset:-5px}.foreign .clean{display:none}aside .balance{margin-top:8px}h1{font-size:30px;margin:10px 0}p{font-size:16px}.rule{margin:16px 0}}
@media(max-width:560px){.ward{min-height:26px;gap:4px;padding:4px 5px}.ward b{font-size:9px;letter-spacing:0}.ward svg{width:13px;height:13px}.ward .lamp{width:4px;height:4px}.gate{width:25px;height:25px}.gate svg{width:18px;height:18px}.tools{gap:5px}.statusbar .brief{font-size:13px}.statusbar .minor svg{display:none}.statusbar .minor{font-size:11px}.observations{gap:7px}.lookcloser span+span{font-size:13px}.lookcloser .mini{letter-spacing:.035em;font-size:10px}.lookcloser .mini svg{display:none}.brand{gap:5px}.brand b{font-size:15px;letter-spacing:.07em}.brand svg{width:26px}.stat svg{display:none}.stat b{font-size:14px}.stat span{letter-spacing:.055em}.survey{padding:12px 15px}.dhead{padding:13px 16px}.dbody{padding:16px}.spot svg{width:15px;height:15px}.spot{width:24px;height:24px}.outside .spot{top:clamp(14px,var(--y),calc(100% - 14px))!important}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 
.closed{height:20.9%;width:32.6%;background:linear-gradient(180deg,#1214194a 0%,#1214199c 55%,#11131aae);backdrop-filter:grayscale(.85) brightness(.53);mask-image:linear-gradient(0deg,#000 85%,transparent)}
.gate:not(:hover){animation:glow 5s ease-in-out infinite alternate}
@keyframes glow{to{box-shadow:0 0 0 3px #27171288,0 0 36px 12px #fff3bd89}}
@media(min-width:1200px) and (max-height:820px){
 header{height:68px}main{min-height:calc(100dvh - 68px)}
 aside{padding:21px 26px}.rule{margin:15px 0}.mt{margin-top:12px}.mb{margin-bottom:10px}.goal{margin-top:9px;padding-top:9px}
 .statusbar{min-height:64px;padding:10px 24px}h1{font-size:33px;margin:12px 0}.survey{padding:18px 24px}.lookcloser{padding:11px 12px}.cta{min-height:47px;padding:12px 15px}
}
@media(min-width:951px) and (max-width:1199px){.statusbar{min-height:72px}.homeScene{justify-content:space-between}.statusbar{margin-top:auto}}
@media(max-width:800px){.stats{min-width:0}.statusbar .mini{display:block;letter-spacing:.025em}.statusbar .brief{line-height:1.45}.tools button{min-width:32px}.crewButton .desc{font-size:14px}.ward{min-height:30px}}
@media(max-width:380px){.top{padding-left:12px;padding-right:12px}.brand b{font-size:14px}.stat b{font-size:13px}.ward{min-height:27px}.goal{font-size:13px}.goal .q{font-size:10px}}
@media(prefers-reduced-motion:reduce){.gate{animation:none!important}}
/*ART*/
</style></head>
<body>
<div class="shell">
<header><div class="top"><div class="brand"><svg viewBox="0 0 42 46" aria-hidden="true"><path d="M5 6H37 M9 10V32L14 38H28L33 32V10 M15 28V12H10 M27 28V12H32 M17 33H25 M19 29H23 M8 16L3 28H13L8 16 M34 16L29 28H39L34 16 M4 31H12 M30 31H38 M21 2V24 M18 7L21 11L24 7" /></svg><b>The Weighhouse</b></div><div class="stats" id="stats"></div><div class="tools" id="tools"></div></div></header>
<main id="main"></main></div>
<dialog id="dialog"></dialog><div id="toast" hidden role="status"></div>
<script>/*JS*/</script></body></html>
