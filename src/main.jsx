import React, {useState, useEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, ArrowRight, ArrowDown, Download, Github, Linkedin, Mail, MapPin, Cloud, Terminal, Layers3, Workflow, Sparkles, ChartNoAxesCombined, Activity, ChevronDown, Check, CheckCircle2, Copy, Menu, X, GitBranch, Box, ShieldCheck, Code2, Cpu, Clock, Award, ExternalLink, CircleDot} from 'lucide-react';
import {profile, projects, skillGroups, certs} from './data';
import './styles.css';

const icons = {cloud:Cloud, layers:Layers3, workflow:Workflow, sparkles:Sparkles, chart:ChartNoAxesCombined, activity:Activity, terminal:Terminal};
const nav = [['About','about'],['Experience','experience'],['Projects','projects'],['Skills','skills'],['Certifications','certifications']];
const resume = import.meta.env.BASE_URL + 'Artham-Nikhil-Resume.pdf';
const commands = [
  {cmd:'whoami', lines:[['name','Artham Nikhil'],['role','Cloud DevOps Engineer'],['location','Hyderabad, India']]},
  {cmd:'cat stack.yaml', lines:[['cloud','AWS · Azure'],['iac','Terraform · Ansible'],['ci_cd','Jenkins · GitHub Actions'],['containers','Docker · Kubernetes']]},
  {cmd:'terraform impact', lines:[['environments','10+ AWS environments'],['deployments','6+ enterprise applications'],['cost_savings','~$500 / month']]}
];
const pipeline = [
 {label:'Source', icon:GitBranch, detail:'Git-based changes and infrastructure requirements.'},
 {label:'Validate', icon:ShieldCheck, detail:'Standardized modules, checks and Terraform plans.'},
 {label:'Deploy', icon:Cloud, detail:'Automated delivery into AWS environments.'},
 {label:'Observe', icon:Activity, detail:'CloudWatch, dashboards, alarms and incident response.'}
];
function Icon({name,size=22,...props}){const Component=icons[name]||Box;return <Component size={size} {...props}/>}

function App(){
 const [menu,setMenu]=useState(false), [active,setActive]=useState(''), [command,setCommand]=useState(0), [step,setStep]=useState(0), [expanded,setExpanded]=useState(null), [skill,setSkill]=useState('All'), [copied,setCopied]=useState(false);
 const timer=useRef(null);
 useEffect(()=>{let observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id);});},{rootMargin:'-21% 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(x=>observer.observe(x));return ()=>{observer.disconnect();clearTimeout(timer.current)}},[]);
 const copyEmail=async()=>{try{await navigator.clipboard.writeText(profile.email);setCopied(true);clearTimeout(timer.current);timer.current=setTimeout(()=>setCopied(false),2500);}catch{window.location.href='mailto:'+profile.email}};
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <header className="header"><div className="nav shell">
  <a href="#top" className="brand" aria-label="Artham Nikhil home"><span className="brand-icon"><Terminal size={20}/></span><span>nikhil<span className="blue">.infra</span></span></a>
  <nav className={menu?'navlinks open':'navlinks'} aria-label="Main navigation">{nav.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)} className={active===id?'active':''}>{label}</a>)}<a className="mobile-contact" href="#contact" onClick={()=>setMenu(false)}>Contact</a></nav>
  <a className="nav-contact" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
  <button className="menu-button" onClick={()=>setMenu(!menu)} aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu}>{menu?<X/>:<Menu/>}</button>
 </div></header>
 <main id="main">
 <section id="top" className="hero shell">
  <div className="hero-copy">
    <div className="eyebrow"><span className="status-dot"/> CLOUD &amp; DEVOPS ENGINEER</div>
    <h1>Building reliable<br/>cloud <span>infrastructure.</span></h1>
    <p className="intro">I'm <strong>Artham Nikhil</strong> — a DevOps engineer at Accenture, turning complex infrastructure into scalable, automated, production-ready systems.</p>
    <div className="hero-actions"><a href="#projects" className="button primary">Explore my work <ArrowRight size={18}/></a><a href={resume} download className="button secondary"><Download size={17}/> Resume</a></div>
    <div className="hero-meta"><span><MapPin size={16}/> Hyderabad, India</span><span className="meta-divider"/><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a><a href={'mailto:'+profile.email} aria-label="Email"><Mail size={19}/></a></div>
  </div>
  <div className="hero-visual">
   <div className="infra-canvas">
    <div className="canvas-grid"/><div className="canvas-glow"/>
    <div className="canvas-label"><span className="status-dot"/> INFRASTRUCTURE WORKFLOW</div>
    <div className="cloud-core"><Cloud size={42} strokeWidth={1.5}/><span>Cloud infrastructure</span></div>
    <div className="branches"><i/><i/><i/><i/></div>
    <div className="pipeline" aria-label="Illustrative infrastructure workflow">{pipeline.map((p,i)=><button key={p.label} className={'pipe '+(step===i?'selected':'')} onClick={()=>setStep(i)} aria-pressed={step===i}><p.icon size={23} strokeWidth={1.7}/><span>{p.label}</span></button>)}</div>
    <div className="pipeline-detail" aria-live="polite"><CircleDot size={14}/>{pipeline[step].detail}</div>
   </div>
   <div className="terminal-panel">
    <div className="terminal-header"><span className="terminal-dots"><i/><i/><i/></span><span>nikhil@infra ~</span><Terminal size={13}/></div>
    <div className="terminal-body"><div className="terminal-prompt"><span>$</span> {commands[command].cmd}<span className="cursor"/></div>
    <div className="terminal-lines" aria-live="polite">{commands[command].lines.map(([k,v])=><div key={k}><span>{k}:</span> {v}</div>)}</div></div>
    <div className="terminal-controls">{commands.map((c,i)=><button className={i===command?'selected':''} key={c.cmd} aria-pressed={i===command} onClick={()=>setCommand(i)}>{c.cmd}</button>)}</div>
   </div>
  </div>
 </section>
 <div className="metrics shell">
  {[['2.9+','Years of DevOps experience','Since February 2024'],['10+','AWS environments','AI-assisted provisioning'],['6+','Enterprise applications','Production deployments'],['~$500','Monthly savings','Resource scheduling']].map(([n,label,detail])=><div className="metric" key={label}><strong>{n}</strong><span>{label}</span><small>{detail}</small></div>)}
 </div>
 <section id="about" className="section shell about">
  <div><div className="eyebrow"><span/> ABOUT ME</div><h2>Automation first.<br/>Reliability always.</h2></div>
  <div className="about-text"><p>I specialize in AWS infrastructure, Infrastructure as Code, and CI/CD. I build reusable modules and architecture-driven workflows that make provisioning more consistent, reduce manual work, and help teams deliver confidently.</p><p>At Accenture, I work across development, QA and production, combining Terraform, orchestration, monitoring and AI-assisted tooling to improve delivery and operational reliability.</p><div className="about-education"><Award size={20}/><div><strong>Bachelor of Technology</strong><span>CMR Institute of Technology · 2019 – 2023</span></div></div></div>
 </section>
 <section id="experience" className="section shell">
  <SectionHeading overline="CAREER" title="Experience" subtitle="Practical engineering across infrastructure, delivery and cloud operations."/>
  <div className="experience-card"><div className="experience-header"><div className="company-icon"><span>accenture</span><span className="accenture-chevron">›</span></div><div><h3>Cloud DevOps Engineer</h3><span className="muted">Accenture · Hyderabad, India</span></div><span className="date-pill"><Clock size={14}/> Feb 2024 – Present</span></div>
  <div className="experience-grid">
  {[['Infrastructure engineering','Designed and delivered AWS infrastructure with reusable Terraform modules, standardized templates and secure VPC configurations.',Layers3],['AI-assisted provisioning','Automated infrastructure generation and validation using AI agents, golden modules, helper scripts and REST APIs.',Sparkles],['Reliable delivery','Built CI/CD pipelines for application releases, database deployments and Airflow DAG synchronization.',Workflow],['Cloud operations','Implemented CloudWatch dashboards and alarms, led root cause analysis, and automated corrective measures.',Activity]].map(([t,d,I])=><div className="experience-item" key={t}><I size={21}/><div><h4>{t}</h4><p>{d}</p></div></div>)}
  </div></div>
 </section>
 <section id="projects" className="section shell">
  <SectionHeading overline="SELECTED WORK" title="Engineering in practice." subtitle="A selection of professional initiatives and their impact. Public summaries, not proprietary source code."/>
  <div className="projects-grid">{projects.map((p,i)=><article className={'project-card '+(i===0?'featured':'')} key={p.id}>
    <div className="project-top"><div className="project-icon"><Icon name={p.icon}/></div><span>{p.category}</span></div>
    <h3>{p.title}</h3><p>{p.description}</p>
    <div className="mini-flow" aria-label={p.steps.join(' to ')}>{p.steps.map((s,j)=><React.Fragment key={s}><span>{s}</span>{j!==p.steps.length-1&&<ArrowRight size={13}/>}</React.Fragment>)}</div>
    <div className="project-metric"><CheckCircle2 size={17}/>{p.metric}</div>
    <div className="tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    <button className="detail-button" onClick={()=>setExpanded(expanded===p.id?null:p.id)} aria-expanded={expanded===p.id} aria-controls={'detail-'+p.id}>{expanded===p.id?'Hide details':'View case study'}<ChevronDown size={16} className={expanded===p.id?'rotated':''}/></button>
    {expanded===p.id&&<div className="project-detail" id={'detail-'+p.id}><p>{p.details}</p><strong>{p.outcome}</strong></div>}
  </article>)}</div>
 </section>
 <section id="skills" className="section shell">
  <SectionHeading overline="TOOLKIT" title="Built with the right tools." subtitle="Technologies I work with across the infrastructure and delivery lifecycle."/>
  <div className="skill-filters" aria-label="Filter skills">{['All',...skillGroups.map(g=>g.name)].map(n=><button key={n} className={skill===n?'selected':''} onClick={()=>setSkill(n)} aria-pressed={skill===n}>{n}</button>)}</div>
  <div className="skills-grid">{skillGroups.filter(g=>skill==='All'||skill===g.name).map(g=><article key={g.name} className="skill-card"><div className="skill-title"><Icon name={g.icon}/><h3>{g.name}</h3></div><div className="tags">{g.skills.map(s=><span key={s}>{s}</span>)}</div></article>)}</div>
 </section>
 <section id="certifications" className="section shell">
  <SectionHeading overline="CREDENTIALS" title="Certifications" subtitle="Cloud architecture and infrastructure as code."/>
  <div className="cert-grid">{certs.map(c=><article className="cert-card" key={c.name}><div className="cert-mark">{c.mark==='AWS'?<Cloud size={25}/>:<Layers3 size={25}/>}<span>{c.mark}</span></div><div><span className="cert-issuer">{c.issuer}</span><h3>{c.name}</h3><span className="muted">{c.code}</span></div></article>)}</div>
 </section>
 <section id="contact" className="section shell contact"><div className="contact-box"><div className="contact-copy"><div className="eyebrow"><span className="status-dot"/> GET IN TOUCH</div><h2>Let's build something<br/><span className="blue">that scales.</span></h2><p>Let's talk cloud infrastructure, automation, and engineering opportunities.</p><div className="hero-actions"><a href={'mailto:'+profile.email} className="button primary"><Mail size={17}/> Get in touch <ArrowUpRight size={16}/></a><button className="button secondary" onClick={copyEmail}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?'Email copied':'Copy email'}</button></div><a className="contact-email" href={'mailto:'+profile.email}>{profile.email}</a></div>
  <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github/><div><strong>GitHub</strong><small>@NikhilArtham</small></div><ArrowUpRight size={18}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><div><strong>LinkedIn</strong><small>Artham Nikhil</small></div><ArrowUpRight size={18}/></a><a href={resume} download><Download/><div><strong>Resume</strong><small>Download PDF</small></div><ArrowDown size={18}/></a></div></div></section>
 </main>
 <footer className="shell footer"><a href="#top" className="brand"><span className="brand-icon"><Terminal size={18}/></span>nikhil<span className="blue">.infra</span></a><span>© {new Date().getFullYear()} Artham Nikhil</span><a href="#top">Back to top ↑</a></footer>
 </>;
}
function SectionHeading({overline,title,subtitle}){return <div className="section-heading"><div className="eyebrow"><span/>{overline}</div><h2>{title}</h2><p>{subtitle}</p></div>}
createRoot(document.getElementById('root')).render(<App/>);
