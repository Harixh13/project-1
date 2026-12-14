"""Fetch public official HTML pages, stage short link descriptions for review."""
import hashlib, json, os, re, sys
from datetime import datetime, timezone
from html.parser import HTMLParser
from urllib.request import Request, urlopen, build_opener, HTTPRedirectHandler
from urllib.parse import urljoin, urlsplit
from urllib.robotparser import RobotFileParser

SOURCES = {"TNEA":"https://www.tneaonline.org/","MCC":"https://mcc.nic.in/","TNPSC":"https://www.tnpsc.gov.in/","TRB":"https://www.trb.tn.gov.in/"}
AGENT = "EduNavResearchBot/1.0"
class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None
def fetch(url):
    with build_opener(NoRedirect()).open(Request(url,headers={"User-Agent":AGENT}),timeout=20) as r:
        data=r.read(2_000_001)
        if len(data)>2_000_000: raise ValueError("response too large")
        return data.decode(r.headers.get_content_charset() or "utf-8",errors="replace")
class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.href=None; self.parts=[]; self.links=[]
    def handle_starttag(self,tag,attrs):
        if tag=="a": self.href=dict(attrs).get("href"); self.parts=[]
    def handle_data(self,data):
        if self.href is not None: self.parts.append(data)
    def handle_endtag(self,tag):
        if tag=="a" and self.href is not None:
            self.links.append((self.href," ".join(" ".join(self.parts).split())))
            self.href=None
def extract(html,base):
    p=Links(); p.feed(html); rows={}
    for href,title in p.links:
        url=urljoin(base,href).split("#")[0]
        u,b=urlsplit(url),urlsplit(base)
        if u.scheme!="https" or u.netloc!=b.netloc or url==base: continue
        if not re.search(r"counsell|admission|notification|syllabus|exam|planner|cutoff|neet|tet|தேர்வு",title,re.I): continue
        if not 8<=len(title)<=500: continue
        rows.setdefault(url, title)
    return sorted(rows.items())[:40]
def digest(title):
    return hashlib.sha256(title.encode()).hexdigest()
def db(path,body):
    base=os.environ["SUPABASE_URL"].rstrip("/")
    if urlsplit(base).scheme!="https" or not urlsplit(base).hostname.endswith(".supabase.co"): raise ValueError("invalid database URL")
    key=os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    req=Request(base+"/rest/v1/"+path,data=json.dumps(body).encode(),headers={"apikey":key,"Authorization":"Bearer "+key,"Content-Type":"application/json"},method="POST")
    with urlopen(req,timeout=20) as r: return r.read()
def main():
    failed=0
    for authority,base in SOURCES.items():
        try:
            robots=RobotFileParser(); robots.parse(fetch(urljoin(base,"/robots.txt")).splitlines())
            if not robots.can_fetch(AGENT,base): raise ValueError("robots disallows fetch")
            rows=extract(fetch(base),base)
            if not rows: raise ValueError("no matching HTML links; JS/PDF parser may be needed")
            for url,title in rows:
                db("rpc/edunav_stage_link",{"p_authority":authority,"p_url":url,"p_title":title,"p_hash":digest(title)})
            print(authority,"staged",len(rows))
        except Exception as e:
            failed+=1; print(authority,"FAILED",type(e).__name__,str(e)[:200],file=sys.stderr)
    return int(failed>0)
if __name__=="__main__": sys.exit(main())
