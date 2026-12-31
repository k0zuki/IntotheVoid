"""Verify the collection, or restore a single source kit to a NEW directory."""
import argparse, csv, hashlib, shutil
from pathlib import Path, PurePosixPath
from collections import Counter

root = Path(__file__).resolve().parent.parent

def rows(name):
    with (root / 'Inventory' / name).open(encoding='utf-8-sig',newline='') as f:
        return list(csv.DictReader(f))

def child(base, raw):
    rel = PurePosixPath(raw)
    if not rel.parts or rel.is_absolute() or '..' in rel.parts or '\\' in raw or ':' in raw:
        raise ValueError('Unsafe relative path in inventory')
    file = base.joinpath(*rel.parts)
    if base not in file.resolve().parents:
        raise ValueError('Path leaves package')
    return file

def checked(base, raw, expected, size=None):
    f = child(base,raw)
    if size is not None and f.stat().st_size != int(size):
        raise ValueError('Unexpected length for ' + raw)
    h = hashlib.sha256()
    with f.open('rb') as s:
        for chunk in iter(lambda:s.read(1024*1024),b''):
            h.update(chunk)
    if h.hexdigest() != expected:
        raise ValueError('File has changed or is damaged: ' + raw)
    return f

def verify():
    sources = [r for r in rows('Originals.csv') if r['representation']=='Original']
    for r in sources:
        checked(root,r['path'],r['original_sha256'],r['original_bytes'])
    for r in members:
        checked(root,r['path'],r['sha256'],r['bytes'])
    print('Original releases verified:',len(sources),'  Source members verified:',len(members))
    sums = (root/'Inventory'/'SHA256SUMS').read_text(encoding='utf-8').splitlines()
    for line in sums:
        digest, raw = line.split('  ',1)
        checked(root,raw,digest)
    print('Verified all',len(sums),'checksummed files.')

def restore(name,directory):
    chosen = [r for r in members if r['bundle']==name]
    if not chosen:
        raise ValueError('Use the exact original bundle name, including .zip')
    dest = Path(directory).expanduser().resolve()
    if dest.exists():
        raise FileExistsError('Choose a new destination. Nothing was written.')
    plan=[]
    for r in chosen:
        src=checked(root,r['path'],r['sha256'],r['bytes'])
        out=child(dest,r['original_member'])
        plan.append((src,out))
    if len(set(p[1] for p in plan))!=len(plan):
        raise ValueError('Repeated destination in inventory')
    dest.mkdir(parents=True,exist_ok=False)
    for src,out in plan:
        out.parent.mkdir(parents=True,exist_ok=True)
        with src.open('rb') as s,out.open('xb') as f:
            shutil.copyfileobj(s,f)
    for r in chosen:
        checked(dest,r['original_member'],r['sha256'],r['bytes'])
    print('Restored and verified',len(chosen),'files in',dest)

if __name__=='__main__':
    members=rows('Archive-members.csv')
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--verify',action='store_true')
    parser.add_argument('bundle',nargs='?')
    parser.add_argument('destination',nargs='?')
    a=parser.parse_args()
    if a.verify:
        verify()
    elif a.bundle and a.destination:
        restore(a.bundle,a.destination)
    elif a.bundle or a.destination:
        parser.error('Supply both a bundle name and a new destination.')
    else:
        for k,n in Counter(r['bundle'] for r in members).items():
            print(k,n,'files')
