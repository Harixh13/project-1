"""Bounded official document extraction; no OCR or automatic publication."""
import hashlib, io, subprocess, tempfile
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urljoin
from urllib.request import Request, build_opener
from urllib.robotparser import RobotFileParser
from ingest_official import SOURCES, AGENT, NoRedirect, fetch, db
class Text(HTMLParser):
    def __init__(self):
        super().__init__(); self.parts=[]; self.skip=0
    def handle_starttag(self,tag,attrs):
        if tag in ('script','style','noscript'): self.skip+=1
    def handle_endtag(self,tag):
        if tag in ('script','style','noscript'): self.skip=max(0,self.skip-1)
    def handle_data(self,data):
        if not self.skip: self.parts.append(data)
def extract_bytes(raw,kind):
    if kind=='application/pdf':
        if not raw.startswith(b'%PDF-'): raise ValueError('invalid PDF')
        with tempfile.TemporaryDirectory() as tmp:
            path=Path(tmp)/'document.pdf'; path.write_bytes(raw)
            result=subprocess.run(['pdftotext','-f','1','-l','20',str(path),'-'],capture_output=True,timeout=20,check=True)
            text=result.stdout.decode('utf-8',errors='replace')
    elif kind=='text/html':
        parser=Text(); parser.feed(raw.decode('utf-8',errors='replace')); text=' '.join(parser.parts)
    else: raise ValueError('unsupported content type')
    text=' '.join(text.split())
    if len(text)<40: raise ValueError('insufficient extractable text')
    return text[:2000],hashlib.sha256(raw).hexdigest()
def stage(authority,url,title):
    base=SOURCES[authority]
    u,b=urlsplit(url),urlsplit(base)
    if u.scheme!='https' or u.netloc!=b.netloc: raise ValueError('off-origin URL')
    robots=RobotFileParser(); robots.parse(fetch(urljoin(base,'/robots.txt')).splitlines())
    if not robots.can_fetch(AGENT,url): raise ValueError('robots disallows document')
    with build_opener(NoRedirect()).open(Request(url,headers={'User-Agent':AGENT}),timeout=20) as response:
        raw=response.read(8_000_001)
        if len(raw)>8_000_000: raise ValueError('document too large')
        excerpt,digest=extract_bytes(raw,response.headers.get_content_type())
    db('rpc/edunav_stage_document',dict(p_authority=authority,p_url=url,p_title=title,p_excerpt=excerpt,p_hash=digest))
if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser(); p.add_argument('authority',choices=SOURCES); p.add_argument('url'); p.add_argument('title'); a=p.parse_args()
    stage(a.authority,a.url,a.title)
