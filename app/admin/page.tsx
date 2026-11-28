"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

type Tab="inquiries"|"projects"|"updates"|"proxies"|"testimonials";
type Row=Record<string, any>;

export default function AdminPage(){
 const [session,setSession]=useState<any>(null); const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
 const [tab,setTab]=useState<Tab>("inquiries"); const [rows,setRows]=useState<Row[]>([]); const [status,setStatus]=useState(""); const [busy,setBusy]=useState(false);
 const [form,setForm]=useState({name:"",category:"",description:"",url:"",title:"",body:"",link:"",price:"",details:"",role:"",quote:""});
 useEffect(()=>{if(!supabase)return;supabase.auth.getSession().then(({data})=>setSession(data.session));const {data}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s));return()=>data.subscription.unsubscribe()},[]);
 const load=async(t:Tab=tab)=>{
  if(!supabase)return;setBusy(true);setStatus("");
  const table=t==="inquiries"?"inquiries":t==="projects"?"projects":t==="updates"?"updates":t==="proxies"?"proxy_packages":"testimonials";
  const result=await supabase.from(table).select("*").order("created_at",{ascending:false}).limit(100);
  if(result.error)setStatus(result.error.message);else setRows(result.data||[]);
  setBusy(false);
 };
 useEffect(()=>{if(session)load(tab)},[session,tab]);
 const login=async(e:React.FormEvent)=>{e.preventDefault();if(!supabase)return;setBusy(true);const {error}=await supabase.auth.signInWithPassword({email,password});setStatus(error?error.message:"");setBusy(false)};
 const logout=async()=>{await supabase?.auth.signOut();setRows([]);setSession(null)};
 const updateField=(k:string,v:string)=>setForm(old=>({...old,[k]:v}));
 const add=async(e:React.FormEvent)=>{
  e.preventDefault();if(!supabase)return;setBusy(true);setStatus("");
  let table="";let payload:Row={};
  if(tab==="projects"){table="projects";payload={name:form.name,category:form.category,description:form.description,url:form.url,published:true}}
  if(tab==="updates"){table="updates";payload={title:form.title,body:form.body,link:form.link||null,published:true}}
  if(tab==="proxies"){table="proxy_packages";payload={name:form.name,category:form.category,price:form.price,details:form.details,published:true}}
  if(tab==="testimonials"){table="testimonials";payload={name:form.name,role:form.role,quote:form.quote,published:true}}
  const {error}=await supabase.from(table).insert(payload);
  setStatus(error?error.message:"Published successfully.");if(!error){setForm({name:"",category:"",description:"",url:"",title:"",body:"",link:"",price:"",details:"",role:"",quote:""});load(tab)}
  setBusy(false);
 };
 const remove=async(id:string)=>{if(!supabase||!confirm("Delete this item?"))return;const table=tab==="inquiries"?"inquiries":tab==="projects"?"projects":tab==="updates"?"updates":tab==="proxies"?"proxy_packages":"testimonials";const {error}=await supabase.from(table).delete().eq("id",id);setStatus(error?error.message:"Deleted.");load(tab)};
 const signedFile=async(path:string)=>{if(!supabase)return;const {data,error}=await supabase.storage.from("cv-uploads").createSignedUrl(path,60);if(error)setStatus(error.message);else window.open(data.signedUrl,"_blank","noopener,noreferrer")};
 if(!isSupabaseConfigured)return <main className="admin-page"><div className="auth-box"><h1>AI<span style={{color:"#7357e8"}}>.XPO</span> Admin</h1><p>Connect Supabase first. Follow the setup instructions in README.md and add your environment variables.</p><Link href="/" style={{color:"#7357e8"}}>Back to website</Link></div></main>;
 if(!session)return <main className="admin-page"><form className="auth-box" onSubmit={login}><div className="brand"><span className="brand-mark">A<i>.</i></span>AI<span style={{color:"#7357e8"}}>.XPO</span></div><h1 style={{marginTop:22}}>Admin sign in</h1><p>Sign in using the administrator account created in Supabase Authentication. Public sign-up is not available here.</p><label>Email</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/><label>Password</label><input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/><button className="btn primary" style={{width:"100%",marginTop:18}} disabled={busy}>{busy?"Signing in...":"Sign in"}</button>{status&&<p className="status error">{status}</p>}<p><Link href="/" style={{color:"#7357e8"}}>← Back to website</Link></p></form></main>;
 const tabs:Tab[]=["inquiries","projects","updates","proxies","testimonials"];
 return <main className="admin-page"><div className="admin-wrap"><div className="admin-top"><div><div className="admin-title">AI<span>.XPO</span> Admin</div><div className="small-muted">Manage inquiries, resources and website content</div></div><div><button className="admin-btn" onClick={logout}>Sign out</button> <Link href="/" className="admin-btn" style={{background:"#e9eaf1",color:"#394357"}}>View site</Link></div></div>
 <div className="admin-card"><div style={{display:"flex",gap:7,flexWrap:"wrap"}}>{tabs.map(t=><button key={t} onClick={()=>setTab(t)} style={{background:tab===t?"#7357e8":"#eef0f6",color:tab===t?"white":"#4b5568",textTransform:"capitalize"}}>{t}</button>)}</div><p className="status">{status||`${rows.length} ${tab} records loaded.`}</p></div>
 {tab!=="inquiries"&&<form className="admin-card" onSubmit={add}><h2>Add / publish {tab.slice(0,-1)}</h2>
 {tab==="projects"&&<><div className="admin-grid"><input required placeholder="Project/platform name" value={form.name} onChange={e=>updateField("name",e.target.value)}/><input required placeholder="Category" value={form.category} onChange={e=>updateField("category",e.target.value)}/><input required placeholder="Official URL (https://...)" type="url" value={form.url} onChange={e=>updateField("url",e.target.value)}/></div><textarea required placeholder="Short description" value={form.description} onChange={e=>updateField("description",e.target.value)}/></>}
 {tab==="updates"&&<><input required placeholder="Update title" value={form.title} onChange={e=>updateField("title",e.target.value)}/><textarea required placeholder="Update details" value={form.body} onChange={e=>updateField("body",e.target.value)}/><input type="url" placeholder="Optional link" value={form.link} onChange={e=>updateField("link",e.target.value)}/></>}
 {tab==="proxies"&&<><div className="admin-grid"><input required placeholder="Package / product name" value={form.name} onChange={e=>updateField("name",e.target.value)}/><input required placeholder="Proxy type" value={form.category} onChange={e=>updateField("category",e.target.value)}/><input required placeholder="Price e.g. Contact for price" value={form.price} onChange={e=>updateField("price",e.target.value)}/></div><textarea required placeholder="Package details, limits and acceptable-use notes" value={form.details} onChange={e=>updateField("details",e.target.value)}/></>}
 {tab==="testimonials"&&<><div className="admin-grid"><input required placeholder="Customer name (with consent)" value={form.name} onChange={e=>updateField("name",e.target.value)}/><input placeholder="Role / context" value={form.role} onChange={e=>updateField("role",e.target.value)}/></div><textarea required placeholder="Exact feedback shared with permission" value={form.quote} onChange={e=>updateField("quote",e.target.value)}/></>}
 <button disabled={busy} style={{marginTop:12}}>Publish</button></form>}
 <div className="admin-card"><h2>{tab[0].toUpperCase()+tab.slice(1)}</h2>{busy?<p className="status">Loading…</p>:rows.length===0?<p className="status">No records yet.</p>:tab==="inquiries"?<div style={{overflowX:"auto"}}><table className="admin-table"><thead><tr><th>Received</th><th>Name / email</th><th>Topic & details</th><th>CV file</th><th></th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{new Date(r.created_at).toLocaleString()}</td><td>{r.name}<br/>{r.email}</td><td>{r.topic}<br/>{r.details}</td><td>{r.file_path?<button className="secondary-admin" onClick={()=>signedFile(r.file_path)}>Open CV</button>:"—"}</td><td><button className="danger" onClick={()=>remove(r.id)}>Delete</button></td></tr>)}</tbody></table></div>:<div className="admin-list">{rows.map(r=><div className="admin-row" key={r.id}><div><b>{r.name||r.title}</b><small>{r.category||r.role||r.price||r.body||r.quote||r.description}</small></div><button className="danger" onClick={()=>remove(r.id)}>Delete</button></div>)}</div>}</div>
 <p className="small-muted">Only authenticated users explicitly granted admin access in the database can manage this dashboard. Keep your Supabase service-role key private; it must never be added to this website.</p>
 </div></main>;
}
