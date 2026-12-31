from pathlib import Path
import re
page=Path('view.html').read_bytes().decode('utf8')
assembled=re.sub(r'%%([0-9a-f]{8})%%',lambda m:embed(m[1]),page)
(output/'Weighhouse-Growth.html').write_bytes(assembled.encode('utf8'))
