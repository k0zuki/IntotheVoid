"""Reassemble eight standalone prototypes from their original text and PNG plates.
This script uses only the Python 3 standard library. Run on a trusted checkout.
"""
import base64, hashlib, json, os, runpy, sys
from pathlib import Path
src=Path(__file__).resolve().parent
root=src.parents[1]
output=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else src/'Rebuilt'
output.mkdir(exist_ok=True,parents=True)
artroot=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else root/'Art'
info=json.loads((src/'bindings.json').read_text(encoding='utf-8'))
digest=lambda data:hashlib.sha256(data).hexdigest()
wanted={it['size'] for it in info['png'].values()}
origins={}
for path in artroot.rglob('*'):
 if path.suffix.lower()=='.png' and path.is_file() and path.stat().st_size in wanted:
  origins[digest(path.read_bytes())]=path
def art(stem):
 sha=info['png'][stem]['sha256']
 if sha not in origins:raise FileNotFoundError('Missing original plate '+stem+' in '+str(artroot))
 return origins[sha]
def embed(stem):
 return 'data:image/png;base64,'+base64.b64encode(art(stem).read_bytes()).decode('ascii')
for sub in ['atlas','sill','turn','soma','landing','weighsteps','nave','ink']:
 os.chdir(src/sub)
 runpy.run_path('build.py',init_globals={'art':art,'embed':embed,'output':output})
for filename,expected in info['output'].items():
 actual=digest((output/filename).read_bytes())
 print(('ORIGINAL  ' if expected==actual else 'CHANGED   ')+filename)
