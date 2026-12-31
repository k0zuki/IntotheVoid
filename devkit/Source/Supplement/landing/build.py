from pathlib import Path
import base64
def r(name):return Path(name+'.js').read_text(encoding='utf-8')
def getsrc():
 return '\n'.join([*[r('../turn/'+n) for n in ('bone','kiln','loom','folk')],r('../turn/base').split('const families=')[0],'function rng'+r('../turn/base').split('function rng')[1].split('function plan')[0],*[r('../soma/'+n) for n in ('body','sense','gait','traits')],r('../soma/drawing').split('function backdrop')[0],*[r(n) for n in ('model','land','facades','crests','features','architecture','scene')]])
ims=[art(name)for name in ['73baa0df','bd233f7d']]
src=getsrc()
if Path('ui.js').exists():
 html=Path('main.html').read_text(encoding='utf-8').replace('SCRIPTS_HERE',src+'\n'+r('narrative')+'\n'+r('ui'))
 html=html.replace('ART_IMAGES',str(['data:image/png;base64,'+base64.b64encode(j.read_bytes()).decode()for j in ims]))
 out=(output/'Weighhouse-Landfall.html');out.write_bytes((html).encode('utf-8'))
print(out.stat().st_size)
