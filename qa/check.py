import re,glob,json,os,html
pages=sorted(glob.glob('dist/**/*.html',recursive=True))
routes=set()
for p in pages:
    r=p[4:].replace('.html','')
    r='/' if r=='/index' else r
    routes.add(r)
routes |= {'/llms.txt','/sitemap-index.xml','/robots.txt','/favicon.svg','/og.jpg'}
metas={}; bad=[]
for p in pages:
    s=open(p).read()
    t=re.search(r'<title>(.*?)</title>',s).group(1); t=html.unescape(t)
    d=html.unescape(re.search(r'<meta name="description" content="(.*?)"',s).group(1))
    h1=len(re.findall(r'<h1[\s>]',s))
    if len(t)>60: bad.append((p,'title',len(t),t))
    if not 140<=len(d)<=160: bad.append((p,'meta',len(d)))
    if h1!=1: bad.append((p,'h1',h1))
    if d in metas: bad.append((p,'dupmeta',metas[d]))
    metas[d]=p
    for ld in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s): json.loads(ld)
    for href in re.findall(r'href="(/[^"#?]*)"',s):
        if href.startswith('/_astro'): continue
        if href.rstrip('/') not in routes and href not in routes: bad.append((p,'link',href))
    for img in re.findall(r'<img [^>]*>',s):
        if 'alt=' not in img: bad.append((p,'noalt'))
print(len(pages),'pages')
for x in sorted(set(map(str,bad))): print(x)
