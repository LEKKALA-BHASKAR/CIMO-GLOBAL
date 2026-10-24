import os, re, json, urllib.request, concurrent.futures as cf, time
from bs4 import BeautifulSoup, NavigableString, Tag
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"
urls=[l.strip() for l in open('post-urls.txt') if l.strip()]
LABELS=('INDUSTRY','INDUSTRIES','SERVICES','SKILLS','SERVICE','TECHNOLOGY','TECHNOLOGIES')
def norm(t): return re.sub(r'\s+',' ',t).strip()
def fetch(u):
    slug=u.rstrip('/').split('/')[-1]; p=f'rawposts/{slug}.html'
    if os.path.exists(p) and os.path.getsize(p)>5000: return open(p,encoding='utf-8').read()
    for i in range(3):
        try:
            h=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=60).read().decode('utf-8','replace')
            open(p,'w',encoding='utf-8').write(h); return h
        except Exception as e: err=e; time.sleep(3)
    raise err
def segs(p):
    """split a <p> by <br> into text lines"""
    lines=[];cur=''
    for c in p.children:
        if isinstance(c,Tag) and c.name=='br': lines.append(cur);cur=''
        else: cur+= c.get_text(' ') if isinstance(c,Tag) else str(c)
    lines.append(cur); return [norm(l) for l in lines if norm(l)]
def proc(u):
    try: h=fetch(u)
    except Exception as e: return {'url':u,'error':str(e)}
    s=BeautifulSoup(h,'html.parser')
    meta=lambda k,a='property': (s.find('meta',attrs={a:k}) or {}).get('content','')
    d={'url':u,'slug':u.rstrip('/').split('/')[-1],'type':u.split('/insights/')[1].split('/')[0],
       'title':norm(meta('og:title')).replace(' | Oxford',''),'excerpt':meta('description','name'),'image':meta('og:image'),
       'imageAlt':'','published':meta('article:published_time'),'modified':meta('article:modified_time'),
       'keywords':[],'sections':[], 'facts':{}, 'blocks':[]}
    for sc in s.find_all('script',type='application/ld+json'):
        try:
            j=json.loads(sc.string)
            for g in j.get('@graph',[]):
                if g.get('@type') in('Article','BlogPosting'): d['keywords']=g.get('keywords',[]); d['sections']=g.get('articleSection',[]); d['wordCount']=g.get('wordCount')
                if g.get('@type')=='ImageObject' and g.get('caption'): d['imageAlt']=g.get('caption')
        except Exception: pass
    pc=s.select_one('.et_pb_post_content')
    if not pc: d['error']='no content'; return d
    for t in pc.select('script,style,noscript,form,iframe'): t.decompose()
    pending=[None]
    def walk(node):
        for e in node.children:
            if not isinstance(e,Tag): 
                t=norm(str(e))
                if not t: continue
                if pending[0]: d['facts'][pending[0]]=[t]; pending[0]=None; continue
                if t in LABELS: pending[0]=t.title(); continue
                m=re.match(r'^(INDUSTRY|SERVICES|SKILLS) (.+)$',t)
                if m: d['facts'][m.group(1).title()]=[m.group(2)]; continue
                if len(t)>2: d['blocks'].append({'t':'p','x':t})
                continue
            n=e.name
            if n in('h1','h2','h3','h4','h5','h6'):
                t=norm(e.get_text(' '))
                if t: d['blocks'].append({'t':'h','l':min(4,max(2,int(n[1]))),'x':t})
            elif n=='p':
                ls=segs(e); strong=e.find(['strong','b'])
                if pending[0] and ls:
                    d['facts'][pending[0]]=ls; pending[0]=None; continue
                if not ls: 
                    im=e.find('img')
                    if im: d['blocks'].append({'t':'img','src':im.get('src'),'alt':im.get('alt','')})
                    continue
                lab=ls[0].rstrip(':').strip()
                m=re.match(r'^(INDUSTRY|SERVICES|SKILLS) (.+)$',ls[0])
                if m and len(ls)==1 and not strong: d['facts'][m.group(1).title()]=[m.group(2)]; continue
                if lab in LABELS and (len(ls)==1 or (strong and norm(strong.get_text()).rstrip(':')==lab)):
                    if len(ls)==1: pending[0]=lab.title()
                    else: d['facts'][lab.title()]=ls[1:]
                    continue
                if strong and len(ls)>1 and norm(strong.get_text())==ls[0] and len(ls[0])<90:
                    d['blocks'].append({'t':'h','l':3,'x':ls[0].rstrip(':')}); d['blocks'].append({'t':'p','x':' '.join(ls[1:])})
                elif strong and len(ls)==1 and norm(strong.get_text())==ls[0] and len(ls[0])<120:
                    d['blocks'].append({'t':'h','l':3,'x':ls[0].rstrip(':')})
                else: d['blocks'].append({'t':'p','x':' '.join(ls)})
            elif n in('ul','ol'):
                items=[norm(li.get_text(' ')) for li in e.find_all('li',recursive=False)]
                items=[i for i in items if i]
                if items: d['blocks'].append({'t':n,'items':items})
            elif n=='blockquote': d['blocks'].append({'t':'quote','x':norm(e.get_text(' '))})
            elif n=='img': d['blocks'].append({'t':'img','src':e.get('src'),'alt':e.get('alt','')})
            elif n=='table':
                rows=[[norm(c.get_text(' ')) for c in r.find_all(['td','th'])] for r in e.find_all('tr')]
                d['blocks'].append({'t':'table','rows':rows})
            elif n in('div','section','span','figure','article','strong','em','a'): walk(e)
    walk(pc)
    return d
out=[]
with cf.ThreadPoolExecutor(5) as ex:
    for d in ex.map(proc,urls): out.append(d)
json.dump(out,open('posts.json','w'),indent=0)
print(len(out),'errors',sum(1 for d in out if d.get('error')))
for d in out:
    if d.get('error'): print(d['url'],d['error'])
