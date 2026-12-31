from pathlib import Path
from base64 import b64encode
src=Path('source.html').read_text(encoding='utf-8')
img=art('ba71d973')
art='data:image/png;base64,'+b64encode(img.read_bytes()).decode()
js='\n'.join(Path(n+'.js').read_text(encoding='utf-8')for n in ['rules','raft','net','viewer'])
p=(output/'Tideways.html')
p.write_bytes((src.replace('ARTWORK',art).replace('CODE_SECTION',js)).encode('utf-8'))
print(p.stat().st_size)
