import React, {useState, useEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, ArrowRight, ArrowDown, Download, Github, Linkedin, Mail, MapPin, Cloud, Terminal, Layers3, Workflow, Sparkles, ChartNoAxesCombined, Activity, ChevronDown, Check, CheckCircle2, Copy, Menu, X, GitBranch, Box, ShieldCheck, Code2, Cpu, Clock, Award, ExternalLink, CircleDot, Search, Server, Container, Network, Database, Wrench, Rocket, ClipboardCheck, Handshake, Trophy, Coins, GitPullRequest} from 'lucide-react';
import {profile, projects, skillGroups, certs, awards} from './data';
import './styles.css';
import './upgrade.css';
import {LazyMotion, domAnimation, m} from 'motion/react';
import Career from './timeline';
import AmbientLighting from './ambient';
import {useMotionPreference,useScrollEffects,useTypedCommand,useCountUp} from './motion';

const icons = {cloud:Cloud, layers:Layers3, workflow:Workflow, sparkles:Sparkles, chart:ChartNoAxesCombined, activity:Activity, terminal:Terminal, server:Server, container:Container, shield:ShieldCheck, network:Network, database:Database, operations:Wrench, rocket:Rocket, clipboard:ClipboardCheck, handshake:Handshake};
const nav = [['Impact','impact'],['Experience','experience'],['Skills','skills'],['Projects','projects']];
const resume = import.meta.env.BASE_URL + 'Artham-Nikhil-Resume.pdf';
const commands = [
  {cmd:'whoami', lines:[['name','Artham Nikhil'],['role','Cloud DevOps Engineer'],['location','Hyderabad, India']]},
  {cmd:'cat stack.yaml', lines:[['cloud','AWS'],['iac','Terraform · Ansible'],['ci_cd','Jenkins · GitHub Actions'],['containers','Docker · Kubernetes']]},
  {cmd:'terraform impact', lines:[['environments','30+ AWS accounts & environments'],['modules','10+ golden modules'],['coverage','25 AWS services'],['effort_saved','~60% manual effort'],['cost_savings','~$500 / month']]}
];
const pipeline = [
 {label:'Source', icon:GitBranch, detail:'Git-based changes and infrastructure requirements.'},
 {label:'Validate', icon:ShieldCheck, detail:'Standardized modules, checks and Terraform plans.'},
 {label:'Deploy', icon:Cloud, detail:'Automated delivery into AWS environments.'},
 {label:'Observe', icon:Activity, detail:'CloudWatch, dashboards, alarms and incident response.'}
];
function Icon({name,size=22,...props}){const Component=icons[name]||Box;return <Component size={size} {...props}/>}

// Keep ordinary anchor semantics as a fallback, without adding fragments on internal navigation.
function cleanPortfolioUrl(){
 const url=new URL(window.location.href);
 url.hash='';
 // ChatGPT and other campaigns can append UTM tracking parameters to shared links.
 for(const key of [...url.searchParams.keys()])if(key.toLowerCase().startsWith('utm_'))url.searchParams.delete(key);
 const clean=url.pathname+url.search;
 if(clean!==window.location.pathname+window.location.search+window.location.hash)window.history.replaceState(window.history.state,'',clean);
}
function scrollToSection(id,behavior,moveFocus=false){
 const section=document.getElementById(id);
 if(!section)return false;
 if(moveFocus){
   if(!section.hasAttribute('tabindex'))section.setAttribute('tabindex','-1');
   section.focus({preventScroll:true});
 }
 if(id==='top')window.scrollTo({top:0,behavior});
 else section.scrollIntoView({block:'start',behavior});
 return true;
}

function MetricValue({value,enabled}){
 const [ref,display]=useCountUp(value,enabled);
 return <strong ref={ref} className="counter-value"><span className="sr-only">{value}</span><span aria-hidden="true">{display}</span></strong>
}
function App(){
 const [menu,setMenu]=useState(false), [active,setActive]=useState(''), [command,setCommand]=useState(0), [step,setStep]=useState(0), [expanded,setExpanded]=useState(null), [copied,setCopied]=useState(false);
 const timer=useRef(null);
 const motion=useMotionPreference();
 const progressRef=useScrollEffects(motion.enabled);
 const typed=useTypedCommand(commands[command].cmd,motion.enabled);
 const menuButton=useRef(null);
 // Retain old shared section links: visit the target before keeping the address clean.
 useEffect(()=>{
   const applyLocation=()=>{
     let id=window.location.hash.slice(1);
     try{id=decodeURIComponent(id)}catch{}
     cleanPortfolioUrl();
     if(id)scrollToSection(id,'instant');
   };
   const frame=requestAnimationFrame(applyLocation);
   window.addEventListener('hashchange',applyLocation);
   return ()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',applyLocation)};
 },[]);
 const navigateSection=event=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const id=event.currentTarget.hash.slice(1);
   if(!document.getElementById(id))return;
   event.preventDefault();
   setMenu(false);
   cleanPortfolioUrl();
   scrollToSection(id,motion.enabled?'smooth':'instant',true);
 };
 useEffect(()=>{
   let frame=0;
   const update=()=>{
     frame=0;
     const sections=[...document.querySelectorAll('main section[id]')];
     const reached=sections.filter(x=>x.getBoundingClientRect().top<=innerHeight*.32).at(-1);
     setActive(reached?.id||'top');
   };
   const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
   update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
   return ()=>{if(frame)cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);clearTimeout(timer.current)};
 },[]);
 useEffect(()=>{
   if(!menu)return;
   const escape=e=>{if(e.key==='Escape'){setMenu(false);menuButton.current?.focus()}};
   window.addEventListener('keydown',escape);
   return ()=>window.removeEventListener('keydown',escape);
 },[menu]);
 const heroMotion=motion.enabled?{initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.65,ease:[.22,1,.36,1]}}:{};
 const copyEmail=async()=>{try{await navigator.clipboard.writeText(profile.email);setCopied(true);clearTimeout(timer.current);timer.current=setTimeout(()=>setCopied(false),2500);}catch{window.location.href='mailto:'+profile.email}};
 return <LazyMotion features={domAnimation} strict>
 <AmbientLighting enabled={motion.enabled}/>
 <a className="skip" href="#main" onClick={navigateSection}>Skip to content</a>
 <header className="header"><div className="nav shell">
  <a href="#top" onClick={navigateSection} className="brand" aria-label="nikhil.infra — Artham Nikhil home"><span className="brand-icon"><Terminal size={20}/></span><span>nikhil<span className="blue">.infra</span></span></a>
  <nav id="main-nav" className={menu?'navlinks open':'navlinks'} aria-label="Main navigation">{nav.map(([label,id])=><a key={id} href={'#'+id} onClick={navigateSection} className={active===id?'active':''} aria-current={active===id?'location':undefined}>{label}</a>)}<a className="mobile-contact" aria-current={active==='contact'?'location':undefined} href="#contact" onClick={navigateSection}>Contact</a></nav>
  <div className="header-actions">
   <a className="nav-contact" aria-current={active==='contact'?'location':undefined} href="#contact" onClick={navigateSection}>Contact <ArrowUpRight size={14}/></a>
  <button ref={menuButton} className="menu-button" aria-controls="main-nav" onClick={()=>setMenu(!menu)} aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu}>{menu?<X/>:<Menu/>}</button>
  </div>
 </div><div className="scroll-track" aria-hidden="true"><div ref={progressRef} className="scroll-progress"/></div></header>
 <main id="main" tabIndex={-1}>
 <section id="top" className="hero shell">
  <m.div className="hero-copy" {...heroMotion}>
    <div className="eyebrow"><span className="status-dot"/> CLOUD &amp; DEVOPS ENGINEER</div>
    <h1>Building reliable<br className="desktop-break"/> cloud <span>infrastructure.</span></h1>
    <p className="intro">I'm <strong>Artham Nikhil</strong> — an AWS Cloud &amp; DevOps Engineer at Accenture, specializing in Terraform, CI/CD, DevSecOps and AI-driven infrastructure automation.</p>
    <div className="hero-actions"><a href="#projects" onClick={navigateSection} className="button primary">Explore my work <ArrowRight size={18}/></a><a href={resume} download className="button secondary"><Download size={17}/> Resume</a></div>
    <div className="hero-meta"><span><MapPin size={16}/> Hyderabad, India</span><span className="meta-divider"/><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a><a href={'mailto:'+profile.email} aria-label="Email"><Mail size={19}/></a></div>
  </m.div>
  <m.div className="hero-visual" {...heroMotion} transition={motion.enabled?{duration:.75,delay:.14,ease:[.22,1,.36,1]}:undefined}>
   <div className="infra-canvas">
    <div className="canvas-grid"/><div className="canvas-glow"/>
    <div className="canvas-label"><span className="status-dot"/> INFRASTRUCTURE WORKFLOW <span className="diagram-caption">AWS · IaC</span></div>
    <div className="cloud-core"><div className="core-rings" aria-hidden="true"/><Cloud size={43} strokeWidth={1.5}/><span>Cloud infrastructure</span></div>
    <div className="branches" key={step} aria-hidden="true"><i/><i/><i/><i/></div>
    <div className="pipeline" aria-label="Illustrative infrastructure workflow">{pipeline.map((p,i)=><button key={p.label} className={'pipe '+(step===i?'selected':'')} onClick={()=>setStep(i)} aria-pressed={step===i}><p.icon size={23} strokeWidth={1.7}/><span>{p.label}</span></button>)}</div>
    <div className="pipeline-detail" aria-live="polite"><CircleDot size={14}/>{pipeline[step].detail}</div>
   </div>
   <div className="terminal-panel">
    <div className="terminal-header"><span className="terminal-dots"><i/><i/><i/></span><span>nikhil@infra ~</span><Terminal size={13}/></div>
    <div className="terminal-body"><div className="terminal-prompt"><span>$</span> <span className="sr-only">{commands[command].cmd}</span><span className="typed-command" aria-hidden="true">{typed||" "}</span><span className="cursor" aria-hidden="true"/></div>
    <div className="terminal-lines" aria-live="polite">{commands[command].lines.map(([k,v])=><div key={k}><span>{k}:</span> {v}</div>)}</div></div>
    <div className="terminal-controls">{commands.map((c,i)=><button className={i===command?'selected':''} key={c.cmd} aria-pressed={i===command} onClick={()=>setCommand(i)}>{c.cmd}</button>)}</div>
   </div>
  </m.div>
 </section>
 <section id="impact" className="section shell impact-section">
 <div className="section-heading"><h2>Engineering impact<span className="heading-dot">.</span></h2><p>Production-scale infrastructure, automation and cloud operations.</p></div>
 <div className="metrics">
  {[['300+','Vulnerabilities remediated','AWS security & DevSecOps',ShieldCheck],['~60%','Manual effort reduced','AI-assisted provisioning',Sparkles],['30+','AWS accounts & environments','Infrastructure management',Cloud],['25','AWS services covered','10+ reusable Terraform golden modules',Layers3],['20+','CI/CD pipelines','Jenkins & GitHub Actions',Workflow],['9–10','Enterprise applications managed','Up to 5 released to production weekly',Box],['30+','Repositories migrated','GitHub Enterprise to Cloud',GitPullRequest],['~$500','Monthly cost savings','Resource scheduling',Coins]].map(([n,label,detail,I],i)=><div className={'metric metric-'+i} key={label}><div className="metric-value"><MetricValue value={n} enabled={motion.enabled}/><span className="metric-icon"><I size={19} aria-hidden="true"/></span></div><span>{label}</span><small>{detail}</small></div>)}
 </div></section>
 <Career enabled={motion.enabled}/>
 <SkillsSection/>
 <section id="projects" className="section shell">
  <SectionHeading title="Engineering in practice." subtitle="A selection of professional initiatives and their impact. Public summaries, not proprietary source code."/>
  <div className="projects-grid">{projects.map((p,i)=><article className={'project-card '+(i===0?'featured':'')} key={p.id}>
    <div className="project-top"><div className="project-icon"><Icon name={p.icon}/></div><span>{p.category}</span></div>
    <h3>{p.title}</h3><p>{p.description}</p>
    <div className="mini-flow" aria-label={p.steps.join(' to ')}>{p.steps.map((s,j)=><React.Fragment key={s}><span>{s}</span>{j!==p.steps.length-1&&<ArrowRight size={13}/>}</React.Fragment>)}</div>
    <div className="project-metric"><CheckCircle2 size={17}/>{p.metric}</div>
    <div className="tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    <button className="detail-button" onClick={()=>setExpanded(expanded===p.id?null:p.id)} aria-expanded={expanded===p.id} aria-controls={'detail-'+p.id}>{expanded===p.id?'Hide details':'View case study'}<ChevronDown size={16} className={expanded===p.id?'rotated':''}/></button>
    <div className="project-detail" id={'detail-'+p.id} hidden={expanded!==p.id}><h4>Approach</h4><p>{p.details}</p><h4>Outcome</h4><strong>{p.outcome}</strong></div>
  </article>)}</div>
 </section>
 <section id="certifications" className="section shell">
  <SectionHeading overline="CREDENTIALS" title="Certifications" subtitle="Cloud architecture and infrastructure as code."/>
  <div className="cert-grid">{certs.map(c=><article className="cert-card" key={c.name}><div className="cert-mark">{c.mark==='AWS'?<Cloud size={25}/>:<Layers3 size={25}/>}<span>{c.mark}</span></div><div><span className="cert-issuer">{c.issuer}</span><h3>{c.name}</h3><span className="muted">{c.code}</span></div></article>)}</div>
 </section>
 <AwardsSection/>
 <section id="about" className="section shell about">
  <div><div className="eyebrow"><span/> ABOUT ME</div><h2>Automation first.<br/>Reliability always.</h2></div>
  <div className="about-text"><p>I specialize in AWS infrastructure, Infrastructure as Code, and CI/CD. I build reusable modules and architecture-driven workflows that make provisioning more consistent, reduce manual work, and help teams deliver confidently.</p><p>At Accenture since February 2024, I support a US healthcare client across development, QA and production, combining Terraform, CI/CD, cloud security, monitoring and AI-assisted automation.</p></div>
 </section>
 <section id="contact" className="section shell contact"><div className="contact-box"><div className="contact-copy"><div className="eyebrow"><span className="status-dot"/> GET IN TOUCH</div><h2>Let's build something<br/><span className="blue">that scales.</span></h2><p>Let's talk cloud infrastructure, automation, and engineering opportunities.</p><div className="hero-actions"><a href={'mailto:'+profile.email} className="button primary"><Mail size={17}/> Get in touch <ArrowUpRight size={16}/></a><button className="button secondary" onClick={copyEmail}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?'Email copied':'Copy email'}</button></div><a className="contact-email" href={'mailto:'+profile.email}>{profile.email}</a></div>
  <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github/><div><strong>GitHub</strong><small>@NikhilArtham</small></div><ArrowUpRight size={18}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><div><strong>LinkedIn</strong><small>Artham Nikhil</small></div><ArrowUpRight size={18}/></a><a href={resume} download><Download/><div><strong>Resume</strong><small>Download PDF</small></div><ArrowDown size={18}/></a></div></div></section>
 </main>
 <footer className="shell footer"><a href="#top" onClick={navigateSection} className="brand"><span className="brand-icon"><Terminal size={18}/></span>nikhil<span className="blue">.infra</span></a><span>© {new Date().getFullYear()} Artham Nikhil</span><a href="#top" onClick={navigateSection}>Back to top ↑</a></footer>
 </LazyMotion>;
}
function AwardsSection(){
 const groups=['All recognitions','Delivery & automation','Team & workflows'];
 const [filter,setFilter]=useState(groups[0]);
 const visible=awards.filter(a=>filter===groups[0]||a.group===filter);
 return <section id="awards" className="section shell">
  <div className="award-heading">
    <SectionHeading overline="RECOGNITION" title="Awards & recognition" subtitle="Recognized at Accenture for engineering impact, innovation and team collaboration."/>
    <span className="award-title-icon" aria-hidden="true"><Trophy size={29} strokeWidth={1.6}/></span>
  </div>
  <div className="award-toolbar"><div className="award-filters" role="group" aria-label="Filter awards">{groups.map(group=><button key={group} type="button" onClick={()=>setFilter(group)} aria-pressed={filter===group} className={filter===group?'selected':''}>{group}</button>)}</div><span className="award-count" role="status">{visible.length} {visible.length===1?'recognition':'recognitions'}</span></div>
  <div className="award-grid">{visible.map(a=><article className="award-card" key={a.name}>
    <div className="award-card-top"><span className="award-icon"><Icon name={a.icon} size={26} strokeWidth={1.7} aria-hidden="true"/></span><span className="award-issuer"><Award size={14} aria-hidden="true"/> Accenture</span></div>
    <h3>{a.name}</h3><p>{a.description}</p>
    <div className="award-category"><span className="award-category-dot" aria-hidden="true"/>{a.category}</div>
  </article>)}</div>
 </section>
}
const coreTechnologies=[
 {name:'AWS', logo:'aws', icon:Cloud, category:'Cloud Services', search:''},
 {name:'Terraform', logo:'terraform', icon:Layers3, category:'Infrastructure as Code', search:'Terraform'},
 {name:'Jenkins', logo:'jenkins', icon:Workflow, category:'CI/CD & DevOps', search:'Jenkins'},
 {name:'GitHub Actions', logo:'githubactions', icon:Github, category:'CI/CD & DevOps', search:'GitHub Actions'},
 {name:'Ansible', logo:'ansible', icon:Terminal, category:'Infrastructure as Code', search:'Ansible'},
 {name:'Docker', logo:'docker', icon:Container, category:'Containers & Orchestration', search:'Docker'},
 {name:'Kubernetes', logo:'kubernetes', icon:Box, category:'Containers & Orchestration', search:'Kubernetes'},
 {name:'DevSecOps', icon:ShieldCheck, category:'Security & Compliance', search:''},
 {name:'AI Automation', icon:Sparkles, category:'AI-Assisted Engineering', search:''}
];
function SkillsSection(){
 const [category,setCategory]=useState('All'), [search,setSearch]=useState(''), [catalogOpen,setCatalogOpen]=useState(false);
 const [selectedTech,setSelectedTech]=useState(null);
 const catalogRef=useRef(null);
 const openCore=(tech)=>{setSelectedTech(tech.name);setCategory(tech.category);setSearch(tech.search);setCatalogOpen(true);};
 useEffect(()=>{if(selectedTech&&catalogOpen&&catalogRef.current?.getBoundingClientRect().top>window.innerHeight*.8)catalogRef.current.scrollIntoView({block:'start'});},[selectedTech,catalogOpen]);
 const toggleCatalog=()=>{if(!catalogOpen){setCategory('All');setSearch('');}setSelectedTech(null);setCatalogOpen(!catalogOpen);};
 const term=search.trim().toLowerCase();
 const visible=skillGroups
   .filter(group=>category==='All'||group.name===category)
   .map(group=>({...group,skills:term?group.skills.filter(skill=>skill.toLowerCase().includes(term)||group.name.toLowerCase().includes(term)):group.skills}))
   .filter(group=>group.skills.length>0);
 const filtering=category!=='All'||term!=='';
 const reset=()=>{setSearch('');setCategory('All');setSelectedTech(null)};
 return <section id="skills" className="section shell">
   <SectionHeading overline="TOOLKIT" title="Technical skills" subtitle="Core technologies I work with across AWS infrastructure, automation and delivery."/>
   <div className="ecosystem"><div className="ecosystem-center"><div className="ecosystem-core"><Cloud size={32} strokeWidth={1.5}/></div><h3>Cloud engineering</h3><p>Select a technology to explore the related skills.</p><div className="ecosystem-connections" aria-hidden="true"><span/><span/><span/></div></div><div className="core-tech-grid" aria-label="Core technologies">
     {coreTechnologies.map(tech=><button className={'core-tech '+(selectedTech===tech.name&&catalogOpen?'selected':'')} key={tech.name} type="button" aria-pressed={selectedTech===tech.name&&catalogOpen} aria-controls="skill-catalog" aria-label={'Explore '+tech.name+' skills'} onClick={()=>openCore(tech)}><span className={'core-tech-icon'+(tech.logo?' brand-tile':'')}>{tech.logo?<img src={import.meta.env.BASE_URL+'logos/'+tech.logo+'.svg'} alt="" width="28" height="28" loading="lazy" decoding="async"/>:<tech.icon size={23} strokeWidth={1.7} aria-hidden="true"/>}</span><strong>{tech.name}</strong><ArrowUpRight className="core-arrow" size={15} aria-hidden="true"/></button>)}
   </div></div>
   <button type="button" className="skill-catalog-toggle" aria-controls="skill-catalog" aria-expanded={catalogOpen} onClick={toggleCatalog}><span><Search size={18} aria-hidden="true"/>{catalogOpen?'Hide complete technical toolkit':'Explore complete technical toolkit'}<small>{skillGroups.length} categories</small></span><ChevronDown size={19} className={catalogOpen?'rotated':''} aria-hidden="true"/></button>
   <div ref={catalogRef} id="skill-catalog" hidden={!catalogOpen}>
   <div className="skills-toolbar">
     <label className="skill-search"><Search size={18} aria-hidden="true"/><input type="search" value={search} placeholder="Search skills, e.g. Terraform or Kubernetes" aria-label="Search technical skills" onChange={event=>{setSearch(event.target.value);setSelectedTech(null)}}/>{search&&<button type="button" aria-label="Clear skill search" onClick={()=>{setSearch('');setSelectedTech(null)}}><X size={17}/></button>}</label>
     <span className="skill-group-count">{skillGroups.length} skill categories</span>
   </div>
   <div className="skill-filters skill-filters-desktop" aria-label="Filter technical skills">{['All',...skillGroups.map(group=>group.name)].map(name=><button type="button" key={name} className={category===name?'selected':''} onClick={()=>{setCategory(name);setSelectedTech(null)}} aria-pressed={category===name}>{name}</button>)}</div>
   <label className="skill-filters-mobile">Category<select value={category} onChange={event=>{setCategory(event.target.value);setSelectedTech(null)}} aria-label="Filter skills by category">{['All',...skillGroups.map(group=>group.name)].map(name=><option key={name} value={name}>{name==='All'?'All categories':name}</option>)}</select></label>
   {filtering&&<div className="skill-results"><span role="status">{visible.length} {visible.length===1?'category':'categories'} matching your filters</span><button type="button" onClick={reset}>Reset filters</button></div>}
   {visible.length===0?<div className="skills-empty"><Search size={24}/><h3>No matching skills</h3><p>Try a different search or clear the category filter.</p><button type="button" className="button secondary" onClick={reset}>Show all skills</button></div>:
     <div className={'skills-grid expanded-skills'+(visible.length===1?' single-skill-group':'')}>
       {visible.map(group=><article key={group.name} className={'skill-card expanded-skill-card'+(group.name==='Cloud Services'?' wide-skill-card':'')}>
         <div className="skill-title"><span className="skill-category-icon"><Icon name={group.icon}/></span><h3>{group.name}</h3><span className="skill-count" aria-label={group.skills.length+' entries'}>{group.skills.length}</span></div>
         <div className="tags skill-tags">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
       </article>)}
     </div>}
   </div>
 </section>
}
function SectionHeading({overline,title,subtitle}){return <div className="section-heading"><h2>{title}</h2><p>{subtitle}</p></div>}
createRoot(document.getElementById('root')).render(<App/>);





