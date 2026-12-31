from pathlib import Path
import base64
src='\n'.join(Path(n+'.js').read_text(encoding='utf-8')for n in ('body','sense','gait','traits','drawing','ui'))
for part,key in [('IMG_LEFT','de381923'),('IMG_RIGHT','5ca1ff5c')]:
 image=art(key)
 src=src.replace(part,'data:image/png;base64,'+base64.b64encode(image.read_bytes()).decode())
assert '</script' not in src
out=(output/'Weighhouse-Field-Guide.html')
out.write_bytes((Path('main.html').read_text(encoding='utf-8').replace('APP_SOURCE',src)).encode('utf-8'))
print(out,out.stat().st_size)
