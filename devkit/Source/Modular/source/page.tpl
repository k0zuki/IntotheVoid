<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>The Weighhouse · Construction workshop</title>
<style>
*{box-sizing:border-box}
:root{color-scheme:dark;--base:#121416;--bar:#191b1d;--gold:#e5b878;--ink:#f1e7d5;--quiet:#c0b9ab;--line:#39393a;--dull:#969593;--mono:'SFMono-Regular',Consolas,'Liberation Mono',monospace;--face:'Iowan Old Style',Georgia,serif}
html{background:#101112}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;color:var(--ink);font:16px/1.35 var(--face);background:repeating-linear-gradient(45deg,#e4cb9403 0px 1px,transparent 1px 5px),#101112}
button{color:inherit;cursor:pointer;background:transparent;border:1px solid transparent;display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;padding:0;touch-action:manipulation;user-select:none;transition:background .12s,border-color .12s,color .12s}
button:disabled{opacity:.35;cursor:default}
button:focus-visible,canvas:focus-visible{outline:2px solid #ffdc93;outline-offset:-2px}
@media (hover:hover){button:hover:enabled{color:var(--ink);border-color:#83735c;background-color:#3a3128}}
button[aria-pressed=true]:enabled{color:var(--gold);border-color:#9c794a;background-color:#342d24}
button svg{flex-shrink:0}
svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
.small,.label,.brand,.head,.flex,nav,#stylebar,.acts,.line,.row,.foot,.left,.rack,.zoomer,.tabs,.swatches,.caption,.right{display:flex;align-items:center}
.small,.label,.index,.tag{font:11px/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase}
.label{color:var(--quiet);gap:8px}
.small{color:var(--dull)}
.flex,.foot,.line,header,.row,.caption{justify-content:space-between}
#app{--rail:clamp(256px,20.2vw,322px);width:min(100%,max(1160px,calc((100svh - 138px) * 1.7778 + var(--rail))),1940px);background:var(--base);box-shadow:0 12px 72px #0005;border:1px solid #343333}
header{height:66px;padding:0 18px 0 23px;gap:10px;border-bottom:1px solid #52483b;display:grid;align-items:stretch;grid-template-columns:1fr auto 1fr}
.brand{gap:13px;font-size:clamp(18px,1.56vw,25px);text-transform:uppercase;letter-spacing:.099em;white-space:nowrap}
.brand svg{height:41px;width:34px;color:var(--gold);stroke-width:1.3}
.acts{gap:9px;justify-content:flex-end}
.square,.minor,.zoomer button,.swatches button{height:36px;font:12px var(--mono);border-color:#494849;color:var(--quiet)}
.square,.zoomer button{width:36px}.minor{padding:0 12px}
nav{height:100%;gap:6px;justify-content:center}
nav button{height:100%;padding:0 clamp(12px,1.6vw,32px);font-size:16px;gap:10px;color:var(--quiet);position:relative}
nav button[aria-pressed=true]:enabled{background:linear-gradient(0deg,#a6783033,#a6783000);border-color:transparent;color:var(--gold)}
nav button[aria-pressed=true]:after{content:'';position:absolute;bottom:-1px;height:2px;background:var(--gold);width:100%}
main{display:grid;grid-template-columns:minmax(0,1fr) var(--rail)}
#stage{aspect-ratio:16/9;width:100%;position:relative;overflow:hidden;background:#272530}
#viewport{display:block;width:100%;height:100%;image-rendering:pixelated;touch-action:none;user-select:none;cursor:grab}
#viewport.ink{image-rendering:auto}
#viewport.drawing{cursor:crosshair}#viewport.dragging{cursor:grabbing}
#viewport.paint{cursor:copy}
.zoomer{position:absolute;bottom:15px;left:16px;background:#131417f5;box-shadow:0 1px 8px #0004}
.zoomer button{border-left:0;border-color:#635c50;color:#efe6d3}.zoomer button:first-child{border-left:1px solid #635c50}
.zoomer svg{width:17px}
#fit{width:56px;color:var(--gold)}
.history{left:auto;right:16px}
#toast{font:12px/1.45 var(--mono);padding:8px 13px;color:#ffe9bf;border:1px solid #b6986b;background:#141618f5;max-width:60%;text-align:center;position:absolute;top:15px;left:50%;transform:translateX(-50%);pointer-events:none;opacity:0;transition:opacity .15s}
#toast.show{opacity:1}
.foot{height:70px;padding:0 clamp(12px,1.4vw,25px);gap:12px;flex-wrap:wrap;border-top:1px solid var(--line);background:#181a1b}
#stylebar,.right{gap:7px}.right{gap:10px}
#stylebar button{height:37px;font:13px var(--mono);padding:0 13px;color:var(--quiet)}
#stylebar .label{margin-right:7px}.right .minor{border-color:var(--line)}
#shelf{border-left:1px solid #48433c;display:flex;flex-direction:column;background:#191b1e;padding:clamp(12px,1.38vw,22px);gap:clamp(10px,1vw,17px)}
h1,h2,p{margin:0;font-weight:400}h1{font-size:clamp(22px,1.96vw,31px);letter-spacing:-.02em}
#count{font:12px var(--mono);color:var(--gold)}
.tabs{gap:0;display:grid;grid-template-columns:1fr 1fr}
.tabs button{height:35px;font:13px var(--mono);border-color:var(--line);color:var(--quiet)}
.tabs button+button{border-left:0}.tabs button+button[aria-pressed=true]{border-left:1px solid #9c794a}
#items{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(4,1fr);gap:6px;flex:1}
.tile{border:1px solid #414142;flex-direction:column;position:relative;gap:3px;padding:4px 2px 6px;background:linear-gradient(160deg,#292a2b,#1e2022);color:#e8dfd0;font:14px var(--face);min-height:64px}
.tile canvas{height:clamp(32px,3vw,54px);max-width:90%;display:block;image-rendering:pixelated}
.tile .key{position:absolute;top:5px;left:7px;color:#858482;font:10px var(--mono)}
.tile[aria-pressed=true]:enabled{background:linear-gradient(145deg,#524233,#28231c);border-color:var(--gold);color:#ffdaa4}
.tile[aria-pressed=true] .key{color:var(--gold)}
.tile .tag{font-size:9px;opacity:.7;letter-spacing:0;position:absolute;right:5px;top:5px}
#items.groups{grid-template-rows:repeat(3,1fr)}
.rack{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.rack button{flex-direction:column;color:var(--quiet);gap:4px;font:11px var(--mono);height:46px;border:1px solid #424346}
.rack button svg{height:17px}.rack button[aria-pressed=true]{border-color:#ac8b54;color:var(--gold)}
.rack #erase[aria-pressed=true]{color:#ffba97;border-color:#ab654a;background:#3d2824}
.color{padding-top:12px;border-top:1px solid #444343}
#palname{font:14px var(--face);color:var(--quiet)}
.swatches{margin-top:10px;display:grid;grid-template-columns:repeat(5,1fr);gap:7px}
.swatches button{height:29px;padding:3px;position:relative}
.swatches button[aria-pressed=true]:enabled{border-color:#ffdc95}
.swatches button i{height:100%;width:100%;display:block}
#tip{color:var(--quiet);font:13px/1.36 var(--face);min-height:36px}
#tip strong{font-weight:400;color:#ffe2b1}
#shelf .ap{font:12px var(--mono);color:var(--gold);gap:6px;padding:3px 4px 3px 1px}
#shelf .ap svg{width:14px;height:14px}
dialog{background:var(--bar);color:var(--ink);border:1px solid #8b714e;padding:24px;width:min(510px,94vw);box-shadow:0 20px 85px #0009}
dialog::backdrop{background:#08090bc9}
dialog .line{margin-bottom:20px}dialog h2{font-size:26px}
dialog p{margin-bottom:13px;color:#d7d0c3;font-size:16px}dialog strong{color:var(--gold);font-weight:normal}
dialog .small{padding-top:13px;border-top:1px solid var(--line);line-height:1.6}
#app.clean{width:min(100%,177.777svh);border:none;box-shadow:none}
#app.clean main{display:block}#app.clean header,#app.clean #shelf,#app.clean .foot,#app.clean .zoomer{display:none}
#back{display:none;position:absolute;right:12px;bottom:12px;color:#e3ddcf;background:#151515ba}
#app.clean #back{display:flex;opacity:.45}#app.clean #back:hover{opacity:1}
@media(max-width:1190px){#app{--rail:237px}#shelf{gap:9px;padding:12px}
.brand{letter-spacing:.07em;font-size:17px;gap:8px}.brand svg{width:28px}nav button{font-size:15px;padding:0 13px}header{padding:0 14px;gap:6px;height:58px}.tile{min-height:59px;font-size:13px}.tile canvas{height:30px}
#stylebar .label{display:none}#stylebar button,.right button{padding:0 9px;font-size:12px;gap:6px}.foot{height:65px}
.rack button{height:42px;font-size:10px}.color{padding-top:9px}.swatches{margin-top:5px}
}
@media(min-width:951px) and (max-width:1090px){#app{--rail:214px}#shelf{padding:9px;gap:6px}.tile{min-height:50px;padding:3px}
.tile canvas{height:27px}.tile .tag{display:none}#items{gap:4px}#count{font-size:11px}h1{font-size:20px}
#tip{font-size:12px;min-height:33px}#stylebar button{padding:0 7px}.tabs button{font-size:12px}.foot{height:62px}nav button{padding:0 10px}.rack{gap:3px}
}
@media(max-width:950px){
body{align-items:flex-start}#app{border:none;max-width:100%}main{display:block}#shelf{border:0;border-top:1px solid #454543;gap:11px;padding:14px}
header{grid-template-columns:1fr auto;grid-template-rows:54px 40px;height:auto;gap:0;padding:0 14px}
nav{grid-column:1/3;grid-row:2;display:grid;grid-template-columns:repeat(3,1fr);gap:0}nav button{padding:0 3px;font-size:15px;gap:7px}
.foot{height:55px;gap:4px;padding:0 13px}#stylebar,.right{gap:6px}
#items,#items.groups{grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr)}.tile canvas{height:38px}.tile{min-height:67px}
#shelf{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(205px,1fr)}
#shelf .caption{grid-column:2;grid-row:1}#items{grid-row:2/5;grid-column:1}.rack{grid-column:2;grid-row:2}.color{grid-column:2;grid-row:3}#tip{grid-column:2;grid-row:4}
#stylebar button,.right button{font-size:12px}
}
@media(max-width:640px){
#shelf{display:flex;gap:9px;padding:10px 12px 15px}.tile canvas{height:32px}.tile{min-height:58px;gap:1px;font-size:13px;padding:4px 1px}
#items .tile .key,#items .tile .tag,.acts button span,.caption h1,.caption #count{display:none}
#shelf .caption{display:none}.brand{font-size:16px}.brand svg{width:25px;height:33px}header{grid-template-rows:50px 38px;padding:0 9px}
.acts{gap:6px}.acts button{height:32px;width:32px;padding:0;font-size:0}.acts button svg{width:16px}nav svg{display:none}nav button{font-size:14px}
#stylebar button svg,.right button svg{display:none}.foot{padding:0 7px;height:45px}
#stylebar,.right{gap:3px}#stylebar button,.right .minor{padding:0 6px;height:31px;font-size:11px}#stylebar button{letter-spacing:-.02em}
.zoomer{bottom:7px;left:7px}.zoomer button{width:31px;height:31px}.zoomer #fit{width:44px;font-size:11px}.history{left:auto;right:7px}
.rack{gap:6px}.rack button{flex-direction:row;font-size:12px;height:36px}
.color{display:grid;grid-template-columns:1fr 1.45fr;gap:10px;align-items:center}
#palname{font-size:12px}.swatches{margin:0;gap:4px}.swatches button{height:33px}#tip{font-size:14px;min-height:auto}
#toast{top:5px;font-size:11px;padding:5px 10px}.small{font-size:10px}.desk{display:none}
}
@media(max-width:390px){.brand{font-size:14px}.foot{padding:0 5px}.right .minor,#stylebar button{padding:0 4px;font-size:10px}.color{gap:6px}.rack button{font-size:11px}.tile{font-size:12px}#palname{display:none}#shelf .ap{font-size:12px}#stylebar,.right{gap:2px}}
#stylebar button[aria-pressed=true]:enabled{color:var(--gold)}
@media(max-width:640px) and (min-height:750px){
 .tile{min-height:70px;font-size:14px;gap:4px}.tile canvas{height:36px}.rack button{height:39px}
 #shelf{gap:11px;padding-top:12px}.tabs button{height:39px}#stylebar button,.right .minor{height:34px}
}
</style></head>
<body>
<div id="app">
<header>
<div class="brand"><svg viewBox="0 0 40 44"><path d="M2 5H38M8 5V34L15 41H25L32 34V5M20 1V30M12 33H28M15 29H25M18 25H22M7 10L1 24H13ZM33 10L27 24H39ZM2 27H12M28 27H38"/></svg>The Weighhouse</div>
<nav id="places" aria-label="Scenes"></nav>
<div class="acts">
<button id="pause" class="square" title="Pause motion (Space)"></button>
<button id="png" class="minor" title="Download the scene as a PNG" aria-label="Save PNG"></button>
<button id="help" class="square" aria-label="Instructions" title="How to build"></button>
</div></header>
<main><div class="view">
<div id="stage">
<canvas id="viewport" tabindex="0" aria-label="Editable side view of the colony. Choose a part then tap an edge or use arrow keys and Enter."></canvas>
<div class="zoomer"><button id="minus" aria-label="Zoom out" title="Zoom out"></button><button id="fit" title="Fit the construction in view"></button><button id="plus" aria-label="Zoom in" title="Zoom in"></button></div>
<div class="zoomer history"><button id="undo" aria-label="Undo" title="Undo (Ctrl Z)"></button><button id="redo" aria-label="Redo" title="Redo (Ctrl Shift Z)"></button><button id="hide" aria-label="Hide controls" title="View artwork (H)"></button></div>
<button id="back" class="square" title="Return to workshop" aria-label="Return to workshop"></button>
<div id="toast" role="status"></div>
</div>
<div class="foot">
<div id="stylebar" aria-label="Drawing style"></div>
<div class="right"><button class="minor" id="empty"></button><button class="minor" id="reset" title="Restore the original construction"></button></div>
</div></div>
<aside id="shelf">
<div class="caption"><h1>Build kit</h1><span id="count"></span></div>
<div class="tabs"><button id="parts">Parts</button><button id="groups">Assemblies</button></div>
<div id="items"></div>
<div class="rack">
<button id="move" title="Move one piece (M)"></button>
<button id="flip" title="Mirror the selected part (F)"></button>
<button id="little" title="Use a one-cell piece (S)"></button>
<button id="erase" title="Remove a piece (E)"></button>
</div>
<div class="color"><div class="line"><span id="palname"></span><button class="ap" id="apply" title="Recolor all pieces"></button></div><div class="swatches" id="swatches"></div></div>
<div id="tip" aria-live="polite"></div>
</aside>
</main>
</div>
<dialog id="manual"><div class="line"><h2>Construction workshop</h2><button class="square" id="close" aria-label="Close"></button></div>
<p><strong>Build.</strong> Choose a part and tap beside a wall, above a roof, beneath an overhang or on the ground. Each assembly breaks down into editable parts. Only the Stair stays fixed on the mountain.</p>
<p><strong>Reshape.</strong> Tap Move and pick up a piece, then tap to place it. Tap the active tool again to let go. Use Flip to mirror a part and 1×1 to make a smaller version. Removing supports leaves the construction standing.</p>
<p><strong>Recolor.</strong> Pick a swatch, then tap pieces to paint them. New pieces inherit that material. Paint all changes the whole structure.</p>
<p><strong>Explore.</strong> Drag to pan. Pinch or scroll to zoom. The percentage button fits the build in view. Each landscape keeps its own layout. Use Bare core or Clear to start fresh. Undo also restores a cleared build.</p>
<p id="storage"></p>
<div class="small">1–8 select · M move · F flip · S small · E erase · H art view · Space pause · Esc cancel · arrows aim · Enter place</div>
</dialog><script>APP_SOURCE</script>
</body></html>
