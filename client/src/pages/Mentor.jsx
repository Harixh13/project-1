import React,{useState} from 'react';
import {retrieve,sources} from '../utils/mentor';
export default function Mentor(){
 const [lang,setLang]=useState('en'),[question,setQuestion]=useState(''),[messages,setMessages]=useState([]),[busy,setBusy]=useState(false);
 const ta=lang==='ta';
 async function submit(e){e.preventDefault();const q=question.trim();if(!q||busy)return;setBusy(true);setQuestion('');
 try{const result=await retrieve(q);setMessages(old=>[...old,{q,...result}]);}finally{setBusy(false);}}
 return <main className="max-w-3xl mx-auto p-4 md:p-8 space-y-5">
 <header className="rounded-3xl bg-blue-700 text-white p-6"><h1 className="text-3xl font-bold">EduNav AI Mentor</h1><p>{ta?'அதிகாரப்பூர்வ தகவல் தேடல்':'Official-source retrieval assistant (non-generative)'}</p><button className="mt-3 underline" onClick={()=>setLang(ta?'en':'ta')}>{ta?'English':'தமிழ்'}</button></header>
 <p className="text-sm">{ta?'தனிப்பட்ட தகவல்களை உள்ளிட வேண்டாம்.':'Do not enter personal information. Source excerpts may be in their original language.'}</p>
 <section aria-live="polite" className="space-y-4">{messages.map((m,i)=><article key={i} className="rounded-2xl border border-slate-300 p-4 space-y-3"><p className="font-bold">{m.q}</p><p>{m.records.length?(ta?'தொடர்புடைய ஆதாரங்கள்; நேரடி பதில் அல்ல.':'Related source excerpts, not a verified direct answer.'):(ta?'போதுமான சரிபார்க்கப்பட்ட தகவல் இல்லை.':'Insufficient verified information. Check the official portals.')}</p>{m.records.map(r=><div key={r.source_url} className="border-t pt-2"><a className="underline text-blue-600" href={r.source_url} target="_blank" rel="noreferrer">{r.title}</a><p>{r.excerpt}</p><small>Retrieved: {r.retrieved_at}</small></div>)}{(m.matched.length?m.matched:sources).map(s=><a key={s.name} className="inline-block mr-4 underline text-blue-600" href={s.url} target="_blank" rel="noreferrer">{s.name}</a>)}</article>)}</section>
 <form onSubmit={submit} className="flex gap-2"><input aria-label={ta?'கேள்வி':'Question'} maxLength={500} className="min-w-0 flex-1 rounded-xl border p-3" value={question} onChange={e=>setQuestion(e.target.value)} placeholder={ta?'உங்கள் கேள்வி':'Ask about TNEA, NEET, TNPSC or TRB'}/><button disabled={busy||!question.trim()} className="rounded-xl bg-blue-600 text-white px-4 disabled:opacity-50">{busy?'…':ta?'கேள்':'Ask'}</button></form></main>;
}
