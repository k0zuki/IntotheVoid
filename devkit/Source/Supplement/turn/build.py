from pathlib import Path
from base64 import b64encode
art=art('bd233f7d')
s='\n'.join(Path(n+'.js').read_text(encoding='utf-8')for n in ('bone','loom','kiln','base','folk','paint','ui'))
html=Path('main.html').read_text(encoding='utf-8').replace('MAIN_SCRIPT',s).replace('EMBED_PLATES','data:image/png;base64,'+b64encode(art.read_bytes()).decode())
f=(output/'Weighhouse-World-Kits.html')
f.write_bytes((html).encode('utf-8'))
print(f.stat().st_size)
