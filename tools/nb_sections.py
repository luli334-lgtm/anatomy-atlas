# Helpers for building chapter sections in the notebook structure (see DESIGN_SYSTEM.md).
# Reads originals from /tmp/ch/orig/<id>.js (copy of the chapter before rebuilding).
# Helper for rebuilding chapters in the notebook section structure (design v6).
import re,json,os
from PIL import Image
R='/home/claude/anatomy-atlas/'
_slm=open(R+'data/slide-strips.js',encoding='utf8').read()
SLM=json.loads(_slm[_slm.index('['):_slm.rindex(']')+1])
def dims(name):
    p=R+'img/'+re.sub(r'\.(jpe?g|png)$','',name)+'.webp'
    return Image.open(p).size
def slide_no(name):
    m=re.search(r'-(\d{3})-',name);return int(m.group(1)) if m else None
class Ch:
    def __init__(s,cid,chno):
        s.cid=cid;s.n=0;s.chno=chno;s.used=set()
    def real(s,name,cap,deck,slide=None):
        s.n+=1;w,h=dims(name);src='img/'+re.sub(r'\.(jpe?g|png)$','',name)+'.webp'
        sl=slide if slide is not None else slide_no(name)
        s.used.add(name)
        srcl=f'מקור: מצגת "{deck}"'+(f', שקופית {sl}' if sl else '')
        return f'<figure class="nbs-fig nbs-real" data-src="{src}" data-cap="איור {s.chno}.{s.n} — {cap}"><img loading="lazy" src="{src}" width="{w}" height="{h}" alt="{cap}"><figcaption><b>איור {s.chno}.{s.n} — {cap}</b><span>{srcl}</span></figcaption></figure>'
    def ill(s,inner,cap,sub='ציור להמחשה'):
        s.n+=1
        return f'<figure class="nbs-fig nbs-ill"><div class="nbs-art">{inner}</div><figcaption><b>איור {s.chno}.{s.n} — {cap}</b><span>{sub}</span></figcaption></figure>'
MISS='<span class="nbs-miss">לא מופיע במצגת ובסיכומים</span>'
def pts(rows):
    return '<dl class="nbs-pts">'+''.join(f'<div><dt>{k}</dt><dd>{v if v else MISS}</dd></div>' for k,v in rows)+'</dl>'
def li(*a):return '<ul>'+''.join(f'<li>{x}</li>' for x in a)+'</ul>'
def dot(*a):return ' · '.join(a)
def L4(role=None,sign=None,ex=None,sport=None,extra=()):
    rows=[('תפקיד',role),('סימן מזהה',sign),('דוגמאות',ex),('בספורטתרפיה',sport)]+list(extra)
    return pts(rows)
def traps(*a):
    if not a: return '<aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span>'+MISS+'</aside>'
    return '<aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul>'+''.join(f'<li>{x}</li>' for x in a)+'</ul></aside>'
def hand(title,text):return f'<aside class="nbs-hand"><span>{title}</span>{text}</aside>'
def sec(h,summary,figs,body,note='',attrs='',extra=''):
    cls=' many' if figs.split('</div><div class="nbs-figs')[0].count('<figure class="nbs-fig')>=3 else ''
    if figs.startswith('<!--wide-->'): cls=' wide'
    figs_html=f'<div class="nbs-figs{cls}">{figs}</div>' if figs else ''
    return f'''
  <div class="panel nbs"{attrs}>
    <h3>{h}</h3>
    <p class="nbs-sum">{summary}</p>
    {figs_html}
    {note}{body}{extra}
  </div>'''
def write(cid,head,body,orig_header):
    assert '`' not in body and '${' not in body, 'bad chars'
    open(R+f'data/chapters/{cid}.js','w',encoding='utf8').write(orig_header+'ATLAS.d.HTML_'+cid+'=`'+head+body+'`;\n')
def load_traps():
    import subprocess
    out=subprocess.run(['node','-e',"global.ATLAS={d:{}};require('%sdata/traps.js');require('%sdata/traps-chapters.js');console.log(JSON.stringify([ATLAS.d.TRAPS,ATLAS.d.TRCH]))"%(R,R)],capture_output=True,text=True).stdout
    return json.loads(out)
def orig(cid):
    return open(f'/tmp/ch/orig/{cid}.js',encoding='utf8').read()
def header(cid):
    o=orig(cid);return o[:o.index('ATLAS.d.HTML_')]
def panels(cid):
    o=orig(cid);body=o[o.index('=`')+2:o.rindex('`;')]
    return body
def grab(text,start,end_marker=None,count=1):
    """return substring from start (inclusive) through the balanced closing tag of the element that starts at start"""
    i=text.index(start)
    m=re.match(r'<(\w+)',text[i:]);tag=m.group(1)
    depth=0;j=i
    pat=re.compile(r'<(/?)'+tag+r'\b[^>]*>')
    for mm in pat.finditer(text,i):
        if mm.group(0).endswith('/>'):continue
        depth+= -1 if mm.group(1) else 1
        if depth==0: return text[i:mm.end()]
    raise ValueError('unbalanced '+start)
def check_slm(ch,cid):
    need={x[0] for r in SLM if r[0]==cid for x in r[2]}
    miss=need-ch.used
    if miss: print('WARNING unused slide images in',cid,miss)
def split_panels(body):
    """split chapter body into list of (kind, html) where kind is 'head','panel','other'"""
    out=[];i=0
    while True:
        j=body.find('<div class="panel',i)
        if j<0: out.append(('other',body[i:]));break
        if j>i: out.append(('other',body[i:j]))
        el=grab(body[j:],body[j:body.index('>',j)+1]) if False else None
        # balanced grab starting at j
        depth=0
        for mm in re.finditer(r'<(/?)div\b[^>]*>',body[j:]):
            depth+= -1 if mm.group(1) else 1
            if depth==0: end=j+mm.end();break
        out.append(('panel',body[j:end]));i=end
    return out
def light(cid,chno,deck_default,S,TR=None,NOTE=None,skip=()):
    """S: {h3-substring: summary}. TR: {h3-substring:[trap idx or html]}. Inserts summary, slide figures, traps."""
    T_,C_=load_traps()
    B=panels(cid);c=Ch(cid,chno)
    parts=split_panels(B)
    rows=[r for r in SLM if r[0]==cid]
    res=''
    for kind,html in parts:
        if kind!='panel' or 'data-mini=' in html or '<h3>' not in html and '<h3 ' not in html:
            res+=html;continue
        m=re.search(r'<h3[^>]*>(.*?)</h3>',html,flags=re.S);h=re.sub('<[^>]+>','',m.group(1))
        key=next((k for k in S if k in h),None)
        if key is None or any(k in h for k in skip):
            res+=html;continue
        figs=''
        for r in rows:
            a=r[1]
            allh=' | '.join(re.sub('<[^>]+>','',x) for x in re.findall(r'<h3[^>]*>(.*?)</h3>',html,flags=re.S))
            hit=(a.startswith('h:') and a[2:] in allh) or (a.startswith('#') and ('id="'+a[1:]+'"') in html)
            if hit:
                for (n,cap,dk,*_) in r[2]:
                    if n in c.used: continue
                    figs+=c.real(n,cap,dk)
        cls=' many' if figs.count('<figure')>=3 else ''
        ins=f'\n    <p class="nbs-sum">{S[key]}</p>'+(f'\n    <div class="nbs-figs{cls}">{figs}</div>' if figs else '')
        if NOTE and key in NOTE: ins+=hand(*NOTE[key])
        tr=traps()
        if TR and key in TR:
            items=[T_[x] if isinstance(x,int) else x for x in TR[key]]
            tr=traps(*items)
        html2=html[:m.end()]+ins+html[m.end():]
        k=html2.rindex('</div>');html2=html2[:k]+tr+'\n  '+html2[k:]
        html2=html2.replace('<div class="panel','<div class="panel nbs',1).replace('class="panel nbs"','class="panel nbs"',1)
        res+=html2
    return res,c
def write_light(cid,body,c):
    o=orig(cid);hdr=o[:o.index('ATLAS.d.HTML_')]
    assert '`' not in body and '${' not in body
    open(R+f'data/chapters/{cid}.js','w',encoding='utf8').write(hdr+'ATLAS.d.HTML_'+cid+'=`'+body+'`;\n')
    check_slm(c,cid)
def _more_slm():
    import subprocess
    out=subprocess.run(['node','-e',"global.ATLAS={d:{}};require('%sdata/abdpel.js');require('%sdata/anat-a.js');console.log(JSON.stringify([...(ATLAS.d.SLM_ABDPEL||[]),...(ATLAS.d.SLM_A||[])]))"%(R,R)],capture_output=True,text=True).stdout
    return json.loads(out)
try:
    SLM.extend(_more_slm());SLM.extend(json.load(open('/tmp/ch/slm_inline.json')))
except Exception as e: print('slm load',e)
def tgroups():
    import subprocess
    out=subprocess.run(['node','-e',"global.ATLAS={d:{}};require('%sdata/traps.js');console.log(JSON.stringify({BM:ATLAS.d.TRAPS_BONE_MUSCLE,J:ATLAS.d.TRAPS_JOINTS,S:ATLAS.d.TRAPS_SPINE}))"%R],capture_output=True,text=True).stdout
    return json.loads(out)
