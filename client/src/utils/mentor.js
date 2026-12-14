export const sources = [
 {name:'TNEA',url:'https://www.tneaonline.org/',terms:['tnea','engineering','cutoff','cse','பொறியியல்','கல்லூரி']},
 {name:'MCC',url:'https://mcc.nic.in/',terms:['neet','mbbs','medical','மருத்துவம்','நீட்']},
 {name:'TNPSC',url:'https://www.tnpsc.gov.in/',terms:['tnpsc','group','குரூப்','அரசு','தேர்வு']},
 {name:'TRB',url:'https://www.trb.tn.gov.in/',terms:['trb','tet','teacher','ஆசிரியர்','டெட்']}
];
export function matchSources(question) {
 const q=question.toLowerCase();
 return sources.filter(s=>s.terms.some(t=>q.includes(t)));
}
export async function retrieve(question, fetcher=fetch) {
 const matched=matchSources(question);
 const url=import.meta.env?.VITE_SUPABASE_URL;
 const key=import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY;
 if (!url || !key || !matched.length) return {matched,records:[],status:'unavailable'};
 const endpoint=new URL('/rest/v1/edunav_knowledge',url);
 endpoint.searchParams.set('select','authority,title,excerpt,source_url,retrieved_at');
 endpoint.searchParams.set('authority','in.('+matched.map(s=>s.name).join(',')+')');
 endpoint.searchParams.set('order','retrieved_at.desc');
 endpoint.searchParams.set('limit','30');
 try {
 const r=await fetcher(endpoint,{headers:{apikey:key},signal:AbortSignal.timeout(8000)});
 if(!r.ok) throw Error('Retrieval failed');
 const rows=await r.json();
 const words=question.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)||[];
 const records=rows.filter(x=>matched.some(s=>s.name===x.authority && new URL(x.source_url).origin===new URL(s.url).origin))
 .map(x=>({...x,score:words.filter(w=>w.length>2 && (x.title+' '+x.excerpt).toLowerCase().includes(w)).length}))
 .filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
 return {matched,records,status:'ok'};
 } catch {return {matched,records:[],status:'unavailable'};}
}
