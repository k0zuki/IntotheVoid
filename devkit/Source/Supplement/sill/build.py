from pathlib import Path
import base64
src=Path('page.tpl').read_text(encoding='utf-8')
scripts='\n'.join(Path(f+'.js').read_text(encoding='utf-8')for f in ['model','people','wilds','wonders','game','home','ui'])
def img(code):
 path=getart(code)
 return 'url(data:image/png;base64,'+base64.b64encode(path.read_bytes()).decode('ascii')+')'
getart=art
art=''.join(selector+'{background-image:'+img(code)+'}' for selector,code in [('.homeArt','bd2a0411'),('.reed,.kiln','680837b0'),('.salt,.lung','d026e8bd'),('.scale,.veil','b33fb82b')])
out=(output/'Weighhouse.html')
out.write_bytes((src.replace('/*ART*/',art).replace('/*JS*/',scripts)).encode('utf-8'))
print(out.resolve(),out.stat().st_size)
