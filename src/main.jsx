import React, {useState, useEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, ArrowRight, ArrowDown, Download, Github, Linkedin, Mail, MapPin, Cloud, Terminal, Layers3, Workflow, Sparkles, ChartNoAxesCombined, Activity, ChevronDown, Check, CheckCircle2, Copy, Menu, X, GitBranch, Box, ShieldCheck, Code2, Cpu, Clock, Award, ExternalLink, CircleDot, Search, Server, Container, Network, Database, Wrench, Rocket, ClipboardCheck, Handshake, Trophy, Coins, GitPullRequest, Palette, Pause, Play} from 'lucide-react';
import {profile, projects, skillGroups, certs, awards} from './data';
import './styles.css';
import {useMotionPreference,useTheme,useScrollEffects,useTypedCommand,useCountUp} from './motion';

const icons = {cloud:Cloud, layers:Layers3, workflow:Workflow, sparkles:Sparkles, chart:ChartNoAxesCombined, activity:Activity, terminal:Terminal, server:Server, container:Container, shield:ShieldCheck, network:Network, database:Database, operations:Wrench, rocket:Rocket, clipboard:ClipboardCheck, handshake:Handshake};
const nav = [['Skills','skills'],['Experience','experience'],['Projects','projects'],['Certifications','certifications'],['Awards','awards'],['About','about']];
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

function MetricValue({value,enabled}){
 const [ref,display]=useCountUp(value,enabled);
 return <strong ref={ref} className="counter-value"><span className="sr-only">{value}</span><span aria-hidden="true">{display}</span></strong>
}
function App(){
 const [menu,setMenu]=useState(false), [active,setActive]=useState(''), [command,setCommand]=useState(0), [step,setStep]=useState(0), [expanded,setExpanded]=useState(null), [copied,setCopied]=useState(false);
 const timer=useRef(null);
 const motion=useMotionPreference();
 const [theme,setTheme]=useTheme();
 const progressRef=useScrollEffects(motion.enabled);
 const typed=useTypedCommand(commands[command].cmd,motion.enabled);
 useEffect(()=>{let observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id);});},{rootMargin:'-21% 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(x=>observer.observe(x));return ()=>{observer.disconnect();clearTimeout(timer.current)}},[]);
 const copyEmail=async()=>{try{await navigator.clipboard.writeText(profile.email);setCopied(true);clearTimeout(timer.current);timer.current=setTimeout(()=>setCopied(false),2500);}catch{window.location.href='mailto:'+profile.email}};
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <header className="header"><div className="nav shell">
  <a href="#top" className="brand" aria-label="Artham Nikhil home"><span className="brand-icon"><Terminal size={20}/></span><span>nikhil<span className="blue">.infra</span></span></a>
  <nav className={menu?'navlinks open':'navlinks'} aria-label="Main navigation">{nav.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)} className={active===id?'active':''}>{label}</a>)}<a className="mobile-contact" href="#contact" onClick={()=>setMenu(false)}>Contact</a></nav>
  <div className="header-actions">
   <label className="theme-control"><Palette size={16} aria-hidden="true"/><select aria-label="Portfolio colour theme" value={theme} onChange={event=>setTheme(event.target.value)}><option value="emerald">Emerald</option><option value="navy">Navy</option></select><ChevronDown size={13} aria-hidden="true"/></label>
   <button type="button" className="motion-control" onClick={motion.toggle} aria-label={motion.enabled?'Pause motion':'Enable motion'} aria-pressed={!motion.enabled} disabled={motion.reduced} title={motion.reduced?'Motion disabled by your device settings':motion.enabled?'Pause motion':'Enable motion'}>{motion.enabled?<Pause size={15} aria-hidden="true"/>:<Play size={15} aria-hidden="true"/>}</button>
   <a className="nav-contact" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
  <button className="menu-button" onClick={()=>setMenu(!menu)} aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu}>{menu?<X/>:<Menu/>}</button>
  </div>
 </div><div className="scroll-track" aria-hidden="true"><div ref={progressRef} className="scroll-progress"/></div></header>
 <main id="main">
 <section id="top" className="hero shell">
  <div className="hero-copy">
    <div className="eyebrow"><span className="status-dot"/> CLOUD &amp; DEVOPS ENGINEER</div>
    <h1>Building reliable<br/>cloud <span>infrastructure.</span></h1>
    <p className="intro">I'm <strong>Artham Nikhil</strong> — an AWS Cloud &amp; DevOps Engineer at Accenture, specializing in Terraform, CI/CD, DevSecOps and AI-driven infrastructure automation.</p>
    <div className="hero-actions"><a href="#skills" className="button primary">Explore my skills <ArrowRight size={18}/></a><a href={resume} download className="button secondary"><Download size={17}/> Resume</a></div>
    <div className="hero-meta"><span><MapPin size={16}/> Hyderabad, India</span><span className="meta-divider"/><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a><a href={'mailto:'+profile.email} aria-label="Email"><Mail size={19}/></a></div>
  </div>
  <div className="hero-visual">
   <div className="infra-canvas">
    <div className="canvas-grid"/><div className="canvas-glow"/>
    <div className="canvas-label"><span className="status-dot"/> INFRASTRUCTURE WORKFLOW</div>
    <div className="cloud-core"><Cloud size={42} strokeWidth={1.5}/><span>Cloud infrastructure</span></div>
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
  </div>
 </section>
 <div className="metrics shell">
  {[['30+','AWS accounts & environments','Infrastructure management',Cloud],['25','AWS services covered','10+ reusable Terraform golden modules',Layers3],['20+','CI/CD pipelines','Jenkins & GitHub Actions',Workflow],['9–10','Enterprise applications managed','Up to 5 released to production weekly',Box],['300+','Vulnerabilities remediated','AWS security & DevSecOps',ShieldCheck],['30+','Repositories migrated','GitHub Enterprise to Cloud',GitPullRequest],['~60%','Manual effort reduced','AI-assisted provisioning',Sparkles],['~$500','Monthly cost savings','Resource scheduling',Coins]].map(([n,label,detail,I])=><div className="metric" key={label}><div className="metric-value"><MetricValue value={n} enabled={motion.enabled}/><span className="metric-icon"><I size={19} aria-hidden="true"/></span></div><span>{label}</span><small>{detail}</small></div>)}
 </div>
 <SkillsSection/>
 <section id="experience" className="section shell">
  <SectionHeading overline="CAREER" title="Experience" subtitle="Practical engineering across infrastructure, delivery and cloud operations."/>
  <div className="experience-card"><div className="experience-header"><div className="company-icon"><span>accenture</span><span className="accenture-chevron">›</span></div><div><h3>Cloud DevOps Engineer</h3><span className="muted">Accenture · Hyderabad, India</span></div><span className="date-pill"><Clock size={14}/> Feb 2024 – Present</span></div>
  <div className="experience-grid">
  {[['Infrastructure engineering','Developed 10+ reusable Terraform golden modules and standardized templates covering 25 AWS services; managed infrastructure across 30+ AWS accounts and environments.',Layers3],['AI-assisted provisioning','Automated infrastructure generation and validation across 10+ AWS environments using Kiro, reusable modules, helper scripts and REST APIs; reduced estimated manual effort by 60%.',Sparkles],['Reliable delivery','Manage 20+ Jenkins and GitHub Actions pipelines across 9–10 enterprise applications, coordinating production releases for up to 5 applications per week.',Workflow],['DevSecOps','Remediated 300+ security vulnerabilities across AWS infrastructure and configuration baselines.',ShieldCheck],['Cloud platform modernization','Supported 30+ GitHub Cloud repository migrations, an Amazon Linux 2023 migration, and the MWAA 2.5.1 to 2.10.3 upgrade.',GitBranch],['Cloud operations','Implemented CloudWatch dashboards, alarms and log monitoring; collaborated on troubleshooting and root cause analysis. Automated resource scheduling, saving about $500 per month.',Activity]].map(([t,d,I])=><div className="experience-item" key={t}><I size={21}/><div><h4>{t}</h4><p>{d}</p></div></div>)}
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
 <section id="certifications" className="section shell">
  <SectionHeading overline="CREDENTIALS" title="Certifications" subtitle="Cloud architecture and infrastructure as code."/>
  <div className="cert-grid">{certs.map(c=><article className="cert-card" key={c.name}><div className="cert-mark">{c.mark==='AWS'?<Cloud size={25}/>:<Layers3 size={25}/>}<span>{c.mark}</span></div><div><span className="cert-issuer">{c.issuer}</span><h3>{c.name}</h3><span className="muted">{c.code}</span></div></article>)}</div>
 </section>
 <AwardsSection/>
 <section id="about" className="section shell about">
  <div><div className="eyebrow"><span/> ABOUT ME</div><h2>Automation first.<br/>Reliability always.</h2></div>
  <div className="about-text"><p>I specialize in AWS infrastructure, Infrastructure as Code, and CI/CD. I build reusable modules and architecture-driven workflows that make provisioning more consistent, reduce manual work, and help teams deliver confidently.</p><p>At Accenture since February 2024, I support a US healthcare client across development, QA and production, combining Terraform, CI/CD, cloud security, monitoring and AI-assisted automation.</p><div className="about-education"><Award size={20}/><div><strong>Bachelor of Technology</strong><span>CMR Institute of Technology · 2019 – 2023</span></div></div></div>
 </section>
 <section id="contact" className="section shell contact"><div className="contact-box"><div className="contact-copy"><div className="eyebrow"><span className="status-dot"/> GET IN TOUCH</div><h2>Let's build something<br/><span className="blue">that scales.</span></h2><p>Let's talk cloud infrastructure, automation, and engineering opportunities.</p><div className="hero-actions"><a href={'mailto:'+profile.email} className="button primary"><Mail size={17}/> Get in touch <ArrowUpRight size={16}/></a><button className="button secondary" onClick={copyEmail}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?'Email copied':'Copy email'}</button></div><a className="contact-email" href={'mailto:'+profile.email}>{profile.email}</a></div>
  <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github/><div><strong>GitHub</strong><small>@NikhilArtham</small></div><ArrowUpRight size={18}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><div><strong>LinkedIn</strong><small>Artham Nikhil</small></div><ArrowUpRight size={18}/></a><a href={resume} download><Download/><div><strong>Resume</strong><small>Download PDF</small></div><ArrowDown size={18}/></a></div></div></section>
 </main>
 <footer className="shell footer"><a href="#top" className="brand"><span className="brand-icon"><Terminal size={18}/></span>nikhil<span className="blue">.infra</span></a><span>© {new Date().getFullYear()} Artham Nikhil</span><a href="#top">Back to top ↑</a></footer>
 </>;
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
 const openCore=(tech)=>{setCategory(tech.category);setSearch(tech.search);setCatalogOpen(true);};
 const toggleCatalog=()=>{if(!catalogOpen){setCategory('All');setSearch('');}setCatalogOpen(!catalogOpen);};
 const term=search.trim().toLowerCase();
 const visible=skillGroups
   .filter(group=>category==='All'||group.name===category)
   .map(group=>({...group,skills:term?group.skills.filter(skill=>skill.toLowerCase().includes(term)||group.name.toLowerCase().includes(term)):group.skills}))
   .filter(group=>group.skills.length>0);
 const filtering=category!=='All'||term!=='';
 const reset=()=>{setSearch('');setCategory('All')};
 return <section id="skills" className="section shell">
   <SectionHeading overline="TOOLKIT" title="Technical skills" subtitle="Core technologies I work with across AWS infrastructure, automation and delivery."/>
   <div className="core-tech-grid" aria-label="Core technologies">
     {coreTechnologies.map(tech=><button className="core-tech" key={tech.name} type="button" aria-controls="skill-catalog" aria-label={'Explore '+tech.name+' skills'} onClick={()=>openCore(tech)}><span className={'core-tech-icon'+(tech.logo?' brand-tile':'')}>{tech.logo?<img src={import.meta.env.BASE_URL+'logos/'+tech.logo+'.svg'} alt="" width="28" height="28" loading="eager" decoding="async"/>:<tech.icon size={23} strokeWidth={1.7} aria-hidden="true"/>}</span><strong>{tech.name}</strong><ArrowUpRight className="core-arrow" size={15} aria-hidden="true"/></button>)}
   </div>
   <button type="button" className="skill-catalog-toggle" aria-controls="skill-catalog" aria-expanded={catalogOpen} onClick={toggleCatalog}><span><Search size={18} aria-hidden="true"/>{catalogOpen?'Hide complete technical toolkit':'Explore complete technical toolkit'}<small>{skillGroups.length} categories</small></span><ChevronDown size={19} className={catalogOpen?'rotated':''} aria-hidden="true"/></button>
   <div id="skill-catalog" hidden={!catalogOpen}>
   <div className="skills-toolbar">
     <label className="skill-search"><Search size={18} aria-hidden="true"/><input type="search" value={search} placeholder="Search skills, e.g. Terraform or Kubernetes" aria-label="Search technical skills" onChange={event=>setSearch(event.target.value)}/>{search&&<button type="button" aria-label="Clear skill search" onClick={()=>setSearch('')}><X size={17}/></button>}</label>
     <span className="skill-group-count">{skillGroups.length} skill categories</span>
   </div>
   <div className="skill-filters skill-filters-desktop" aria-label="Filter technical skills">{['All',...skillGroups.map(group=>group.name)].map(name=><button type="button" key={name} className={category===name?'selected':''} onClick={()=>setCategory(name)} aria-pressed={category===name}>{name}</button>)}</div>
   <label className="skill-filters-mobile">Category<select value={category} onChange={event=>setCategory(event.target.value)} aria-label="Filter skills by category">{['All',...skillGroups.map(group=>group.name)].map(name=><option key={name} value={name}>{name==='All'?'All categories':name}</option>)}</select></label>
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
function SectionHeading({overline,title,subtitle}){return <div className="section-heading"><div className="eyebrow"><span/>{overline}</div><h2>{title}</h2><p>{subtitle}</p></div>}
createRoot(document.getElementById('root')).render(<App/>);



