import os,re,json,sys,hashlib,urllib.request,urllib.parse,concurrent.futures as cf
from PIL import Image
UA="Mozilla/5.0 (Macintosh) Chrome/130"
P=sys.argv[1]
def norm(u): return u.replace('oxfordcorp.com//','oxfordcorp.com/').strip()
site=set(norm(l) for l in open('page-imgs.txt') if l.strip())
for v in json.load(open('page-bgs.json')).values():
    for s,u in v: site.add(norm(u))
for v in json.load(open('hero-bgs.json')).values():
    if isinstance(v,list): site.update(norm(u) for u in v)
site={u for u in site if not re.search(r'(line|watermark|overlay|litelines|gravatar)',u,re.I)}
posts=set(norm(l) for l in open('post-imgs.txt') if l.strip()) - site
site.add('https://www.oxfordcorp.com/wp-content/uploads/2024/07/ogr_logo_448x143-1.svg')
def local(u,kind):
    b=urllib.parse.unquote(u.split('/')[-1].split('?')[0]); stem,ext=os.path.splitext(b)
    stem=re.sub(r'[^A-Za-z0-9_-]+','-',stem).strip('-').lower()[:70]
    ym='-'.join(u.split('/uploads/')[1].split('/')[:2]) if '/uploads/' in u else 'x'
    ext=ext.lower()
    out_ext='.svg' if ext=='.svg' else ('.gif' if ext=='.gif' else '.webp')
    return f'{kind}/{ym}-{stem}{out_ext}'
def job(a):
    u,kind=a; rel=local(u,kind); dst=os.path.join(P,rel)
    if os.path.exists(dst): return u,'/images/'+rel,None
    cache='imgcache/'+hashlib.md5(u.encode()).hexdigest()
    try:
        if not os.path.exists(cache):
            data=urllib.request.urlopen(urllib.request.Request(urllib.parse.quote(u,safe=':/%?=&'),headers={'User-Agent':UA}),timeout=60).read()
            open(cache,'wb').write(data)
        if rel.endswith(('.svg','.gif')):
            open(dst,'wb').write(open(cache,'rb').read()); return u,'/images/'+rel,None
        im=Image.open(cache); im.load()
        maxw=1920 if kind=='site' else 1200
        if im.width>maxw: im=im.resize((maxw,int(im.height*maxw/im.width)),Image.LANCZOS)
        if im.mode not in('RGB','RGBA'): im=im.convert('RGBA' if 'transparency' in im.info or im.mode in('LA','P') else 'RGB')
        im.save(dst,'WEBP',quality=78,method=6)
        return u,'/images/'+rel,[im.width,im.height]
    except Exception as e: return u,None,str(e)[:80]
jobs=[(u,'site') for u in site]+[(u,'insights') for u in posts]
m={}; errs=[]
with cf.ThreadPoolExecutor(8) as ex:
    for u,l,info in ex.map(job,jobs):
        if l: m[u]=l
        else: errs.append((u,info))
json.dump(m,open('img-map.json','w'),indent=0)
print('site',len(site),'posts',len(posts),'mapped',len(m),'errors',len(errs))
for e in errs[:20]: print(e)
