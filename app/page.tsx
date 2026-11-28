"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X, MessageCircle, FileText, Globe2, Search, AudioLines, ShieldCheck, Star } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { starterProjects, whatsappLink } from "@/lib/site";

type Listing = { id: string; name: string; category: string; description: string; url: string };
type Update = { id: string; title: string; body: string; link: string | null; created_at: string };
type Review = { id: string; name: string; role: string; quote: string };
type ProxyPackage = { id: string; name: string; category: string; price: string; details: string };

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projects, setProjects] = useState<Listing[]>(starterProjects);
  const [updates, setUpdates] = useState<Update[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [proxyPackages, setProxyPackages] = useState<ProxyPackage[]>([]);
  const [form, setForm] = useState({ name: "", topic: "General AI training information", message: "" });

  useEffect(() => {
    if (!supabase) return;
    Promise.all([
      supabase.from("projects").select("id,name,category,description,url").eq("published", true).order("created_at", { ascending: false }),
      supabase.from("updates").select("id,title,body,link,created_at").eq("published", true).order("created_at", { ascending: false }).limit(6),
      supabase.from("testimonials").select("id,name,role,quote").eq("published", true).order("created_at", { ascending: false }).limit(6),
      supabase.from("proxy_packages").select("id,name,category,price,details").eq("published", true).order("created_at", { ascending: false })
    ]).then(([p,u,r,px]) => {
      if (p.data?.length) setProjects(p.data as Listing[]);
      if (u.data) setUpdates(u.data as Update[]);
      if (r.data) setReviews(r.data as Review[]);
      if (px.data) setProxyPackages(px.data as ProxyPackage[]);
    });
  }, []);

  const submitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Calvin! My name is ${form.name}.\nTopic: ${form.topic}\nMessage: ${form.message}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };
  const nav = [["Learn","#learn"],["Projects","#projects"],["Support","#support"],["Updates","#updates"],["FAQs","#faq"]] as const;

  return <><div className="announcement">A clearer starting point for AI training work <span>✦</span></div>
    <header className="header"><div className="wrap header-inner">
      <a className="brand" href="#home"><span className="brand-mark">A<i>.</i></span><span>AI<span style={{color:"#7357e8"}}>.XPO</span></span></a>
      <button className="menu" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
      <nav className={`nav ${menuOpen?"open":""}`}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="nav-button" href="#contact" onClick={()=>setMenuOpen(false)}>Get in touch ↗</a></nav>
    </div></header>
    <main>
      <section className="wrap hero" id="home"><div className="reveal">
        <div className="eyebrow"><span className="pulse"/> YOUR AI WORK STARTING POINT</div>
        <h1>Explore AI training.<br/><em>Find your next step.</em></h1>
        <p className="lead">Understand how AI training projects work, prepare your profile, discover project platforms and get practical support as you get started.</p>
        <div className="actions"><a className="btn primary" href="#learn">Explore the guide <ArrowRight size={15}/></a><a className="btn secondary" href="#projects">Browse projects</a></div>
        <div className="hero-note"><span>✓</span> Clear explanations. Practical resources. Direct support.</div>
      </div><div className="hero-art reveal"><div className="orb-glow"/><div className="orbit a"/><div className="orbit b"/><div className="ai-orb">AI<small>✦</small></div><div className="float-card top"><span className="mini">✳</span><div><b>Learn the process</b><small>One step at a time</small></div></div><div className="float-card bottom"><span className="mini">✓</span><div><b>Get prepared</b><small>Build your confidence</small></div></div></div></section>
      <div className="trust"><div><b>01</b> Understand the work</div><div><b>02</b> Prepare your profile</div><div><b>03</b> Explore opportunities</div><div><b>04</b> Ask for guidance</div></div>
      <section className="section wrap" id="learn"><div className="heading reveal"><div className="eyebrow">START WITH THE BASICS</div><h2>What is <em>AI training work?</em></h2><p>AI companies use human feedback to help make their systems more useful, accurate and safe. Tasks vary by project, but many can be learned with clear instructions and practice.</p></div>
        <div className="learn-grid">
          <article className="learn-card reveal"><div className="tile-icon"><FileText/></div><h3>Writing & evaluation</h3><p>Review AI responses, improve written answers, compare outputs or follow a writing brief.</p></article>
          <article className="learn-card reveal"><div className="tile-icon blue"><Search/></div><h3>Data annotation</h3><p>Label text, images, audio or other data according to a project's guidelines.</p></article>
          <article className="learn-card reveal"><div className="tile-icon orange"><Globe2/></div><h3>Search & research</h3><p>Check information, assess relevance and help evaluate how well systems find answers.</p></article>
          <article className="learn-card reveal"><div className="tile-icon green"><AudioLines/></div><h3>Audio & language</h3><p>Transcribe speech, assess recordings or review language quality when required.</p></article>
        </div>
        <div className="notice"><ShieldCheck size={19}/><div><strong>Every project is different.</strong><br/>Requirements, assessments, pay, availability and accepted countries are set by each platform. Always read the official instructions before applying.</div></div>
      </section>
      <section className="section muted-section" id="projects"><div className="wrap"><div className="heading reveal"><div className="eyebrow">FIND A PLACE TO START</div><h2>Explore <em>project platforms</em></h2><p>Visit official websites to learn about current work and check whether you meet the requirements. Availability can change.</p></div>
        <div className="project-grid">{projects.length?projects.map((p,i)=><article className="project-card reveal" key={p.id}><div className="project-top"><span className="project-logo">{p.name.slice(0,1)}</span><span className="tag">{p.category}</span></div><h3>{p.name}</h3><p>{p.description}</p><a href={p.url} target="_blank" rel="noopener noreferrer">Visit official website <ArrowUpRight size={13}/></a></article>):<div className="empty-note">New project links will be published here.</div>}</div>
        <p className="disclaimer">These are independent third-party platforms. AI.XPO is not affiliated with them and cannot guarantee acceptance, task availability or earnings.</p>
      </div></section>
      <section className="section wrap" id="support"><div className="heading reveal"><div className="eyebrow">PRACTICAL SUPPORT</div><h2>Get ready for your <em>next step</em></h2><p>Choose the kind of support you need. Send a request and continue the conversation directly on WhatsApp.</p></div>
        <div className="service-grid">
          <article className="service-card reveal"><div className="service-no">01 / CV SUPPORT</div><div className="service-symbol"><FileText/></div><h3>Resume / CV support</h3><p>Request a new CV or help tailoring your existing resume for AI training and remote-work applications.</p><a className="text-action" href="/request?type=cv">Request CV support <span>→</span></a></article>
          <article className="service-card featured reveal"><div className="service-no">02 / PROXY INQUIRY</div><div className="service-symbol"><Globe2/></div><h3>Proxy catalogue</h3><p>Review proxy options and ask about compatibility, pricing and permitted use. Platform rules always apply.</p><a className="text-action" href="/request?type=proxy">Explore proxy options <span>→</span></a></article>
          <article className="service-card reveal"><div className="service-no">03 / PROJECT HELP</div><div className="service-symbol"><MessageCircle/></div><h3>Project guidance</h3><p>Ask about a platform, an application, an assessment or a project link you have come across.</p><a className="text-action" href="/request?type=project">Ask a question <span>→</span></a></article>
        </div>
        <div className="honesty"><b>Our promise:</b> AI.XPO provides information and preparation support, not guaranteed jobs or platform approval. Never share passwords, one-time codes or sensitive identity documents in a public inquiry.</div>
        <div style={{marginTop:42}}>
          <div className="heading reveal"><div className="eyebrow">PROXY OPTIONS</div><h2>Browse the <em>proxy catalogue</em></h2><p>Review published options and contact us to confirm compatibility, terms and current availability. Use proxies only where permitted by the relevant service.</p></div>
          <div className="project-grid">{proxyPackages.length?proxyPackages.map(p=><article className="project-card reveal" key={p.id}><div className="project-top"><span className="project-logo">⌁</span><span className="tag">{p.category}</span></div><h3>{p.name}</h3><p>{p.details}</p><div style={{fontWeight:800,fontSize:13,marginTop:15,color:"#172033"}}>{p.price}</div><a href={whatsappLink(`Hello AI.XPO, I am interested in ${p.name} (${p.category}). Please share current availability, terms and compatibility details.`)} target="_blank" rel="noopener noreferrer">Ask about this option <ArrowUpRight size={13}/></a></article>):<div className="empty-note">Proxy options and prices will be listed here when published by the AI.XPO team.</div>}</div>
        </div>
      </section>
      <section className="section muted-section" id="updates"><div className="wrap"><div className="heading reveal"><div className="eyebrow">STAY INFORMED</div><h2>Latest <em>updates</em></h2><p>News, application tips and project notices published by the AI.XPO team.</p></div>
        <div className="updates-grid">{updates.length?updates.map(u=><article className="content-card reveal" key={u.id}><div className="meta">{new Date(u.created_at).toLocaleDateString()}</div><h3>{u.title}</h3><p>{u.body}</p>{u.link&&<a href={u.link} target="_blank" rel="noopener noreferrer">Read more ↗</a>}</article>):<div className="empty-note">Updates and project notices will appear here. Check back soon.</div>}</div>
      </div></section>
      <section className="section wrap" id="testimonials"><div className="heading reveal"><div className="eyebrow">COMMUNITY FEEDBACK</div><h2>Words from the <em>community</em></h2><p>Feedback shared by people who have used our information and support.</p></div>
        <div className="reviews-grid">{reviews.length?reviews.map(r=><article className="content-card reveal" key={r.id}><div style={{color:"#e5a93d",display:"flex",gap:3}}>{[1,2,3,4,5].map(n=><Star key={n} size={12} fill="currentColor"/>)}</div><p>“{r.quote}”</p><h3 style={{marginBottom:3}}>{r.name}</h3><div className="meta">{r.role}</div></article>):<div className="empty-note">Community testimonials will appear here when published by the site administrator.</div>}</div>
      </section>
      <section className="contact" id="contact"><div className="wrap contact-inner"><div className="contact-copy reveal"><div className="eyebrow" style={{color:"#b8aaff"}}>LET'S TALK</div><h2>Have a question?<br/><em>We're one message away.</em></h2><p>Whether you're new to AI training or already exploring projects, tell us what you need help with.</p><a className="btn whatsapp" href={whatsappLink("Hello AI.XPO! I found your website and would like to make an inquiry.")} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Chat on WhatsApp <ArrowUpRight size={15}/></a><small>Opens a direct WhatsApp conversation.</small></div>
        <form className="contact-panel reveal" onSubmit={submitWhatsApp}><div className="panel-label">● SEND A QUICK INQUIRY</div><label>Your name</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/><label>What do you need help with?</label><select value={form.topic} onChange={e=>setForm({...form,topic:e.target.value})}><option>General AI training information</option><option>Resume or CV support</option><option>Proxy inquiry</option><option>Project link or application</option><option>Other question</option></select><label>Your message</label><textarea required rows={3} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us what you need..."/><button className="btn primary" type="submit">Continue to WhatsApp <ArrowRight size={14}/></button><p className="hint">Your message opens in WhatsApp. This form does not store your message.</p></form>
      </div></section>
      <section className="section wrap faq" id="faq"><div className="heading reveal"><div className="eyebrow">GOOD TO KNOW</div><h2>Frequently asked <em>questions</em></h2></div><div className="faq-list">
        <details className="faq-item reveal"><summary>Do I need advanced technical skills? <span>+</span></summary><p>Not always. Some tasks focus on writing, language, research or careful evaluation. Other projects require specialist knowledge. Check each role's requirements.</p></details>
        <details className="faq-item reveal"><summary>Can I work from any country? <span>+</span></summary><p>No single answer applies to every platform. Eligibility depends on the project, location, language, experience and current platform policies.</p></details>
        <details className="faq-item reveal"><summary>Does AI.XPO provide jobs? <span>+</span></summary><p>AI.XPO is an information and support hub. We share official platform links and respond to inquiries, but do not employ users or guarantee project placement.</p></details>
        <details className="faq-item reveal"><summary>Will I definitely earn money? <span>+</span></summary><p>No. Work and payment depend on acceptance, task availability, quality reviews and each platform's terms. Be cautious of guaranteed-income claims.</p></details>
        <details className="faq-item reveal"><summary>Can I upload my CV? <span>+</span></summary><p>Yes. Use the CV request page to submit a support request and attach a PDF or Word document. Uploads are stored privately for administrator review after the backend is configured.</p></details>
      </div></section>
    </main>
    <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">A<i>.</i></span><span>AI<span style={{color:"#b8aaff"}}>.XPO</span></span></a><p>Learn about AI training work. Prepare with confidence.</p><div className="footer-links"><a href="#learn">Learn</a><a href="#projects">Projects</a><a href="#support">Support</a><a href="/admin">Admin</a></div><small>© {new Date().getFullYear()} AI.XPO. Independent information resource.</small></div></footer>
    <a className="float-wa" href={whatsappLink("Hello AI.XPO! I would like some information.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle/></a>
    <script />
    <RevealScript/>
  </>;
}

function RevealScript() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { nodes.forEach(n=>n.classList.add("show")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){entry.target.classList.add("show");observer.unobserve(entry.target);}
    }), {threshold:.12});
    nodes.forEach(n=>observer.observe(n));
    return ()=>observer.disconnect();
  }, []);
  return null;
}
