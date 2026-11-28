"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { whatsappLink } from "@/lib/site";

function RequestContent() {
  const params = useSearchParams();
  const type = params.get("type") || "general";
  const initialTopic = type === "cv" ? "CV / Resume support" : type === "proxy" ? "Proxy inquiry" : type === "project" ? "Project guidance" : "General inquiry";
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [country,setCountry]=useState("");
  const [topic,setTopic]=useState(initialTopic); const [details,setDetails]=useState(""); const [file,setFile]=useState<File|null>(null);
  const [busy,setBusy]=useState(false); const [status,setStatus]=useState("");
  const isCv = type === "cv";
  const submit = async (e:React.FormEvent) => {
    e.preventDefault(); setBusy(true); setStatus("");
    let filePath:string|null=null;
    try {
      if(!supabase || !isSupabaseConfigured) throw new Error("The request system is not configured yet. Please contact us through WhatsApp.");
      if(file){
        const ext=file.name.split(".").pop()?.toLowerCase() || "";
        if(!["pdf","doc","docx"].includes(ext)) throw new Error("Please upload a PDF, DOC or DOCX file.");
        if(file.size>5*1024*1024) throw new Error("Your file must be 5 MB or smaller.");
        const safeName=`${crypto.randomUUID()}.${ext}`;
        const uploaded=await supabase.storage.from("cv-uploads").upload(safeName,file,{contentType:file.type,upsert:false});
        if(uploaded.error) throw uploaded.error;
        filePath=uploaded.data.path;
      }
      const inserted=await supabase.from("inquiries").insert({name,email:email||null,country:country||null,topic,details,file_path:filePath});
      if(inserted.error) throw inserted.error;
      setStatus("Your request has been submitted. You can also send us a WhatsApp message for follow-up.");
      setTimeout(()=>window.open(whatsappLink(`Hello AI.XPO, I just submitted a ${topic} request on your website. My name is ${name}.`),"_blank","noopener,noreferrer"),300);
      setName("");setEmail("");setCountry("");setDetails("");setFile(null);
    } catch(err) { setStatus(err instanceof Error?err.message:"Something went wrong. Please try again."); }
    finally { setBusy(false); }
  };
  return <main className="admin-page"><div className="wrap"><Link href="/" className="brand"><span className="brand-mark">A<i>.</i></span><span>AI<span style={{color:"#7357e8"}}>.XPO</span></span></Link>
    <form className="request-form" onSubmit={submit}><div className="eyebrow">AI.XPO SUPPORT REQUEST</div><h1>{isCv?"Request CV support":type==="proxy"?"Proxy inquiry":type==="project"?"Project guidance":"Send an inquiry"}</h1><p>Share only the information needed to understand your request. Do not upload passports, identity cards, passwords or one-time codes.</p>
      <div className="two-col"><div><label>Your name *</label><input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name"/></div><div><label>Email (optional)</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></div></div>
      <div className="two-col"><div><label>Country (optional)</label><input value={country} onChange={e=>setCountry(e.target.value)} placeholder="Your country"/></div><div><label>Request type</label><select value={topic} onChange={e=>setTopic(e.target.value)}><option>CV / Resume support</option><option>Proxy inquiry</option><option>Project guidance</option><option>General inquiry</option></select></div></div>
      <label>Tell us what you need *</label><textarea required rows={5} value={details} onChange={e=>setDetails(e.target.value)} placeholder="Add relevant details about your request..."/>
      {isCv&&<><label>Attach your current CV (PDF, DOC or DOCX; max 5 MB)</label><input type="file" accept=".pdf,.doc,.docx" onChange={e=>setFile(e.target.files?.[0]||null)}/><p className="small-muted">Your CV is stored in a private file bucket after setup. Only authorized administrators can access submitted files. Remove sensitive personal details that are not necessary.</p></>}
      <button className="btn primary" type="submit" disabled={busy}>{busy?"Submitting...":"Submit request →"}</button>
      {status&&<p className="status">{status}</p>}
      {!isSupabaseConfigured&&<p className="small-muted">The online request database is not connected yet. Configure Supabase using the setup guide, or use WhatsApp below.</p>}
      <p className="small-muted">Prefer WhatsApp? <a style={{color:"#7357e8",fontWeight:800}} href={whatsappLink(`Hello AI.XPO, I need help with ${initialTopic}.`)} target="_blank" rel="noopener noreferrer">Message us directly ↗</a></p>
      <Link href="/" style={{fontSize:11,color:"#7357e8",fontWeight:800}}>← Back to AI.XPO</Link>
    </form></div></main>;
}
export default function RequestPage(){return <Suspense fallback={<div className="request-form">Loading request form…</div>}><RequestContent/></Suspense>}
