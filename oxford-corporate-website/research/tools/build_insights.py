"""Convert scraped Oxford insights (posts.json from posts.py) into the site's data files.
Usage: python3 build_insights.py <posts.json> <img-map.json> <project-root>"""
import json, sys, html, re, os
posts=json.load(open(sys.argv[1])); imgmap=json.load(open(sys.argv[2])); root=sys.argv[3]
imgmap={k.replace('oxfordcorp.com//','oxfordcorp.com/'):v for k,v in imgmap.items()}
TYPES={'case-study':'Case Study','blog':'Blog','news-events':'News & Events','industry-commentary':'Industry Commentary','white-papers':'White Paper','webinar':'Webinar'}
def tags(kw):
    out=[]
    for k in kw:
        for t in html.unescape(k).split(';'):
            t=t.strip().replace('Consumer and Industrial','Consumer & Industrial').replace('Technology & Communications','Technologies')
            if t and t not in out: out.append(t)
    return out
def clean(t): return html.unescape(t).replace(' ',' ').strip()
index=[]
for p in posts:
    if p.get('error'): continue
    img=imgmap.get(p['image'].replace('oxfordcorp.com//','oxfordcorp.com/')) if p['image'] else None
    blocks=[]
    for b in p['blocks']:
        if b['t']=='img':
            src=imgmap.get((b.get('src') or '').replace('oxfordcorp.com//','oxfordcorp.com/'))
            if src and src!=img: blocks.append({'t':'img','src':src,'alt':clean(b.get('alt',''))})
            continue
        if 'x' in b: b={**b,'x':clean(b['x'])}
        if 'items' in b: b={**b,'items':[clean(i) for i in b['items']]}
        if b['t']=='p' and re.match(r'^(Originally published|Back to Insights)',b['x']): continue
        blocks.append(b)
    # drop leading paragraphs that duplicate facts values
    fv={clean(v) for vs in p['facts'].values() for v in vs}
    while blocks and blocks[0]['t']=='p' and blocks[0]['x'] in fv: blocks.pop(0)
    facts={k:[clean(v) for v in vs] for k,vs in p['facts'].items() if vs}
    words=sum(len((b.get('x') or ' '.join(b.get('items',[]))).split()) for b in blocks)
    entry={'slug':p['slug'],'type':p['type'],'typeLabel':TYPES[p['type']],'title':clean(p['title']),
           'excerpt':clean(p['excerpt']),'date':p['published'][:10],'tags':tags(p['keywords']),
           'image':img,'imageAlt':clean(p.get('imageAlt','')),'readMins':max(1,-(-words//200)),'sourceUrl':p['url']}
    index.append({k:v for k,v in entry.items() if k not in('typeLabel','sourceUrl')})
    json.dump({**entry,'facts':facts,'blocks':blocks},open(os.path.join(root,'src/data/insights/posts',p['slug']+'.json'),'w'),ensure_ascii=False,separators=(',',':'))
index.sort(key=lambda e:e['date'],reverse=True)
json.dump(index,open(os.path.join(root,'src/data/insights/index.json'),'w'),ensure_ascii=False,separators=(',',':'))
print(len(index),'insights; no image:',sum(1 for e in index if not e['image']))
