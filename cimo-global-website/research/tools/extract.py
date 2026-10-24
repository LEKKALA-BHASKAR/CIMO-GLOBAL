import sys, os, re, json, hashlib, urllib.request, concurrent.futures as cf
from bs4 import BeautifulSoup, NavigableString
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"
OUT=sys.argv[1]; urls=[l.strip() for l in open(sys.argv[2]) if l.strip()]
os.makedirs(OUT,exist_ok=True); os.makedirs('raw',exist_ok=True)
def slug(u): return re.sub(r'[^a-z0-9]+','_',u.replace('https://www.oxfordcorp.com','').lower()).strip('_') or 'home'
def fetch(u):
    p='raw/'+slug(u)+'.html'
    if os.path.exists(p): return open(p,encoding='utf-8').read()
    r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=40)
    h=r.read().decode('utf-8','replace'); open(p,'w',encoding='utf-8').write(h); return h
def txt(e): return re.sub(r'\s+',' ',e.get_text(' ',strip=True)).strip()
def process(u):
    try: h=fetch(u)
    except Exception as ex: return u,'ERR '+str(ex)
    s=BeautifulSoup(h,'html.parser')
    title=s.title.get_text(strip=True) if s.title else ''
    md=s.find('meta',attrs={'name':'description'}); md=md['content'] if md else ''
    og=s.find('meta',attrs={'property':'og:image'}); og=og['content'] if og else ''
    main=s.find(id='main-content') or s.body
    for bad in main.select('script,style,noscript,form,.et_social_inline,#comment-wrap,.et_pb_blog_grid_wrapper .post-meta'): bad.decompose()
    lines=[f'URL: {u}',f'TITLE: {title}',f'META: {md}',f'OG_IMAGE: {og}','']
    seen=set()
    for e in main.find_all(['h1','h2','h3','h4','h5','h6','p','li','img','a','blockquote','td']):
        if e.name=='img':
            src=e.get('src') or e.get('data-src') or ''
            if src and 'data:image' not in src: lines.append(f'[IMG {src} alt="{e.get("alt","")}"]')
            continue
        if e.name=='a':
            cls=' '.join(e.get('class',[]))
            if 'button' in cls or 'et_pb_button' in cls or 'more-link' in cls:
                t=txt(e); 
                if t: lines.append(f'[BTN "{t}" -> {e.get("href")}]')
            continue
        if e.name in('p','li','td') and e.find_parent(['li']) and e.name!='li': continue
        if e.name=='p' and e.find_parent('blockquote'): continue
        t=txt(e)
        if not t or len(t)<2: continue
        k=(e.name,t)
        if k in seen: continue
        seen.add(k)
        if e.name.startswith('h'): lines.append('\n'+'#'*int(e.name[1])+' '+t)
        elif e.name=='li': lines.append('- '+t)
        elif e.name=='blockquote': lines.append('> '+t)
        else: lines.append(t)
    open(os.path.join(OUT,slug(u)+'.md'),'w').write('\n'.join(lines))
    return u,'ok %d lines'%len(lines)
with cf.ThreadPoolExecutor(6) as ex:
    for u,r in ex.map(process,urls): print(r,u)
