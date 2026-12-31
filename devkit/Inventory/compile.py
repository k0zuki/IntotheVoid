"""Build the single-volume handover from the local Markdown and field notes."""
from pathlib import Path
import re, posixpath, sys
root=Path(__file__).resolve().parents[1]
sections=[
('I · Creative direction',[
('Docs/Direction.md','The game and its direction'),
('Docs/People.md','The Akhu, their masks and their tools'),
('Docs/Generation.md','Generating worlds and encounters'),
('Docs/Production.md','Visual language and production plan'),
('Art/README.md','Art register and visual references')]),
('II · The playable campaign',[
('Docs/Crossings/README.md','Crossings and the consequences of a choice'),
('Docs/Crossings/Rules.md','Rules, economy, progression and saved state'),
('Docs/Crossings/City.md','The city, its people and its districts'),
('Docs/Crossings/Encounter-index.md','Worlds, gifts and encounter index'),
('Docs/Crossings/01-Red-Thread.md','Red Thread'),
('Docs/Crossings/02-The-Ninth-Kiln.md','The Ninth Kiln'),
('Docs/Crossings/03-The-Nail-Sea.md','The Nail Sea'),
('Docs/Crossings/04-Honeydark.md','Honeydark'),
('Docs/Crossings/05-Saffron-Bridge.md','Saffron Bridge'),
('Docs/Crossings/06-The-Second-Sea.md','The Second Sea')]),
('III · Working assets and original technical notes',[
('Source/Crossings/README.md','Building the campaign'),
('Source/Grand-Void/README.md','The fixed Grand Void, motion cues and Godot scenes'),
('Source/Grand-Void/reference/Buildings.md','Original building proposals'),
('Source/Modular/README.md','The modular workshop and animation sheets'),
('Source/Akhu-E/README.md','Akhu Studio, plate E and portraits'),
('Source/Akhu-F/README.txt','Akhu field kit, plate F and sprites'),
('Source/Supplement/README.md','Additional production sources and rebuilds')]),
('IV · Earlier city and world experiments',[
('Docs/Explorations/README.md','What the earlier prototypes explored'),
('Docs/Explorations/Construction.md','Construction, building families and the city over time'),
('Docs/Explorations/Field-Guide.md','Foreign species, anatomy and four eras'),
('Docs/Explorations/Tideways.md','Tideways and the floating nursery'),
('Docs/Explorations/Landfall.md','Landfall and its generated encounters'),
('Docs/Explorations/Weighhouse.md','The Vey, winter and the original six stories')]),
('V · Design history and preservation',[
('Docs/Creative-Briefs.md','Original creative briefs in order'),
('Docs/Prehistory.md','The Hollow Saint, Second Bell, Votive and NAVE'),
('History/Ships/Shipyard/Readme.md','Votive orbital shipyard notes'),
('History/Ships/Nave-Godot/README.md','NAVE asset test in Godot'),
('History/Gate/README.md','How the three gate revisions differ'),
('History/Gate/First/README.md','Historical cue sheet · first crossing'),
('History/Gate/Wide/README.md','Historical cue sheet · wide crossing'),
('Inventory/README.md','Source inventory, restoration and checks')])]
chapters=[k for _,group in sections for k,_ in group]
N={name:f'{i:02}' for i,name in enumerate(chapters,1)}
def tag(name):
    return 'chapter-'+N[name]
intro="""# Into the Void

**Game design, world, art and engineering handover**  ·  31 December 2026

**Lif Khuf  /  The Weighhouse  /  The Akhu  /  The Grand Void**

A city of thousands rests on two sides of an opening. A pair of travelers steps through. One hand on a sinking bowl can determine whether a new neighborhood eats.

## Read this first

The working game is [Crossings](Play/Into-the-Void-Crossings.html). Choose **My city** for the campaign. For a short introduction, watch [the tour](Film/Into-the-Void-Tour.mp4). For visual development, open [the full-resolution gallery](Art/index.html), [the fixed gate](Play/Into-the-Void-Fixed.html) and [the expedition generator](Play/Akhu-Expeditions.html).

This volume is readable on its own. Its chapter and story links stay inside this document. For artwork, films, source files and playable links, extract the companion ZIP and open the copy of this Markdown file at its root. The [quick guide](START-HERE.md) points to individual files if your reader struggles with a long document. The campaign chapters and earlier stories contain full spoilers.

| State | What it means for the next person |
| --- | --- |
| **Current direction** | Build the Weighhouse outward, preserve the fixed Grand Void and connect both sides by the Stair. Give the humanoid Akhu individual masks, void-split clothing and tools that show their work. |
| **Playable** | Crossings runs the colony from 8,000 residents, sends an ordered pair from five delegates and remembers decisions across six illustrated destinations. The reference covers 192 scenes, 89 decision points, 283 choices and 103 outcomes. |
| **Separate experiments** | Six-role recruit generation, open-ended building, body-driven architecture, changing eras and Godot art tests each work in their own projects. |
| **Proposed** | A common simulation, a persistent generated roster, campaign-wide procedural worlds and the sound pass are future work. Recommendations in the design chapters are marked as such. |
| **Historical** | The Vey, the winter refuge, the war shrine and both earlier gate motions are retained for context. Their names and rules belong to those editions. |

The edition brings together the creative briefs, a synthesis of the design discussions, original project manuals, a navigable transcription of game writing and an asset inventory. Original runtime files preserve additional interface strings and visual behavior. Where a manual and a prototype differ, use the prototype to establish what that build does and the current design chapters to decide what to carry forward.

## Contents"""
toc=[]
for group,entries in sections:
    toc.append('### '+group+'\n\n'+'\n'.join('- ['+N[src]+' · '+title+'](#'+tag(src)+')' for src,title in entries))
out=[intro,*toc]
linkpat=re.compile(r'\]\(([^)]+)\)')
for i,(src,title) in enumerate(p for _,g in sections for p in g):
    data=(root/src).read_text(encoding='utf-8-sig').strip()
    if src.endswith('.txt'):
        data=re.sub(r'^(ARTWORK|GODOT 4|APPEARANCE)$',lambda m:'## '+dict(ARTWORK='Artwork',APPEARANCE='Appearance').get(m[1],'Godot 4'),data,flags=re.M)
        data=data.replace('node source/build.cjs Akhu-Expeditions.html','```sh\nnode source/build.cjs Akhu-Expeditions.html\n```')
    section=tag(src)
    def relink(m):
        url=m[1]
        if '://' in url or url.startswith('mailto:'):return m[0]
        path,_,frag=url.partition('#')
        dest=posixpath.normpath(posixpath.join(posixpath.dirname(src),path)) if path else src
        if dest in N:
            target='#'+tag(dest)+('-'+frag if frag else '')
        else:
            target=dest+('/' if path.endswith('/') else '')+('#'+frag if frag else '')
        return ']('+target+')'
    data=linkpat.sub(relink,data)
    data=re.sub(r'<a id="([^"]+)"></a>',lambda m:'<a id="'+section+'-'+m[1]+'"></a>',data)
    def heading(m):
        depth=min(len(m[1])+1,6)
        text=m[2]
        return '#'*depth+' '+text
    data=re.sub(r'^(#{1,6}) (.*)$',heading,data,flags=re.M)
    data=re.sub(r'^## .*?\n+','',data,count=1)
    lead='<a id="'+section+'"></a>\n\n## '+N[src]+' · '+title
    trail='[Contents](#contents)  ·  [Individual file]('+src+')'
    if i+1<len(chapters):
        trail+='  ·  [Next chapter](#'+tag(chapters[i+1])+')'
    out.append('---\n\n'+lead+'\n\n'+data+'\n\n'+trail)
body='\n\n'.join(out)+'\n'
required=set(re.findall(r'\]\(#([^)]*)\)',body))
anchors=set(re.findall(r'<a id="([^"]+)"></a>',body))
def slug(text):
    return re.sub(r'[^a-z0-9 -]','',text.lower()).strip().replace(' ','-')
def section_anchors(text):
    result=[]; start=None
    for line in text.splitlines():
        mark=re.fullmatch('<a id="(chapter-[0-9]+)"></a>',line)
        if mark:start=mark[1]
        title=re.match(r'^#{2,6} (.*)',line)
        if title and start:
            key=start+'-'+slug(title[1])
            if key in required and key not in anchors:
                result.extend(['<a id="'+key+'"></a>',''])
                anchors.add(key)
        result.append(line)
    return '\n'.join(result)+'\n'
body=section_anchors(body)
if required-anchors-{'contents'}:
    raise ValueError('Unresolved chapter links: '+str(required-anchors-{'contents'}))
if len(sys.argv)!=2:
    raise SystemExit('Choose a new file, e.g. python3 Inventory/compile.py ../Revised-Handover.md')
with Path(sys.argv[1]).open('x',encoding='utf-8',newline='\n') as f:
    f.write(body)
print(len(chapters),'chapters,',len(body.split()),'tokens separated by whitespace,',len(anchors),'anchors')
